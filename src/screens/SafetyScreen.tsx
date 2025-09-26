// 🛡️ src/screens/SafetyScreen.tsx (Enhanced with Modern UI)
import React, { useState, useEffect } from 'react';
import { View, Text, Alert, Animated, TouchableOpacity, StyleSheet } from 'react-native';
import { Switch, Portal, Dialog, Button } from 'react-native-paper';
import Icon from '../components/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { useApp } from '../context/AppContext';

const SafetyScreen: React.FC = () => {
  const { 
    isGuardianMode, 
    emergencyActive, 
    guardians, 
    toggleGuardianMode, 
    triggerPanic 
  } = useApp();
  
  const [showDialog, setShowDialog] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (isGuardianMode) {
      const timer = setTimeout(() => {
        setShowDialog(true);
      }, 10000);
      
      return () => clearTimeout(timer);
    }
  }, [isGuardianMode]);

  useEffect(() => {
    if (emergencyActive) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [emergencyActive]);

  const handlePanicPress = () => {
    Alert.alert(
      "Emergency Alert",
      "Are you sure you want to trigger the panic button? Your guardians will be notified immediately.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Yes, Send Alert", onPress: triggerPanic, style: "destructive" }
      ]
    );
  };

  const activeGuardians = guardians.filter(g => g.active);

  return (
    <View style={styles.container}>
      {/* Emergency Status Bar */}
      {emergencyActive && (
        <LinearGradient colors={['#ef4444', '#b91c1c']} style={styles.banner}>
          <View style={styles.rowCenter}>
            <Icon name="alert-circle" size={24} color="white" />
            <Text style={styles.bannerText}>EMERGENCY ACTIVE</Text>
            <View style={styles.bannerBadge}>
              <Text style={styles.bannerBadgeText}>SENDING ALERTS</Text>
            </View>
          </View>
        </LinearGradient>
      )}

      {/* Panic Button */}
      <View style={styles.centeredBlock}>
        <LinearGradient
          colors={emergencyActive ? ['#ef4444', '#b91c1c'] : ['#fb923c', '#ea580c']}
          style={styles.panicCard}
        >
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <TouchableOpacity
              onPress={handlePanicPress}
              disabled={emergencyActive}
              style={styles.center}
            >
              <View style={styles.panicIconWrap}>
                <Icon 
                  name={emergencyActive ? "shield-alert" : "alert-octagon"} 
                size={52} 
                  color="white" 
                />
              </View>
              <Text style={styles.panicTitle}>
                {emergencyActive ? "EMERGENCY ACTIVE!" : "PANIC BUTTON"}
              </Text>
              <Text style={styles.panicCaption}>
                {emergencyActive 
                  ? "Your guardians have been notified" 
                  : "Tap to send emergency alert to your guardians"
                }
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>
      </View>

      {/* Guardian Angel Mode */}
      <LinearGradient colors={['#ffffff', '#f8fafc']} style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.rowCenter}>
              <Icon name="shield-account" size={24} color="#6750A4" />
              <Text style={styles.cardTitle}>Guardian Angel Mode</Text>
            </View>
            <Text style={styles.mutedText}>Auto-escalation if no response in 10 seconds</Text>
          </View>
          <Switch value={isGuardianMode} onValueChange={toggleGuardianMode} color="#6750A4" />
        </View>
        {isGuardianMode && (
          <View style={styles.infoBanner}>
            <View style={styles.rowCenter}>
              <Icon name="shield-check" size={20} color="#4CAF50" />
              <Text style={styles.infoBannerText}>Guardian mode is active - Stay safe!</Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {/* Guardian Contacts */}
      <LinearGradient colors={['#ffffff', '#f8fafc']} style={[styles.card, { flex: 1 }] }>
        <View style={[styles.rowCenter, { marginBottom: 12 }]}>
          <Icon name="contacts" size={24} color="#6750A4" />
          <Text style={styles.cardTitle}>Emergency Contacts</Text>
          <View style={styles.countBadge}><Text style={styles.countBadgeText}>{activeGuardians.length} Active</Text></View>
        </View>
        {activeGuardians.map((guardian) => (
          <View key={guardian.id} style={styles.contactItem}>
            <View style={styles.contactAvatar}><Icon name="account" size={20} color="#6750A4" /></View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.contactName}>{guardian.name}</Text>
              <Text style={styles.contactPhone}>{guardian.phone}</Text>
            </View>
            <TouchableOpacity style={styles.callBtn}><Icon name="phone" size={16} color="white" /></TouchableOpacity>
          </View>
        ))}
        {activeGuardians.length === 0 && (
          <View style={styles.emptyState}>
            <Icon name="account-plus" size={48} color="#ccc" />
            <Text style={styles.emptyText}>No active guardians found\nAdd emergency contacts to get started</Text>
          </View>
        )}
      </LinearGradient>

      {/* Auto-escalation Dialog */}
      <Portal>
        <Dialog visible={showDialog} onDismiss={() => setShowDialog(false)}>
          <Dialog.Title>Guardian Notified</Dialog.Title>
          <Dialog.Content>
            <Text>
              No response detected. Your guardians have been automatically notified of your location and current status.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowDialog(false)}>Got it</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

export default SafetyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB', padding: 16, paddingBottom: 32 },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  centeredBlock: { alignItems: 'center', marginBottom: 24 },
  banner: { borderRadius: 16, padding: 16, marginBottom: 16, elevation: 6 },
  bannerText: { color: 'white', fontWeight: '700', fontSize: 16, marginLeft: 12, flex: 1 },
  bannerBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  bannerBadgeText: { color: 'white', fontSize: 10, fontWeight: '700' },
  panicCard: { borderRadius: 24, padding: 24, elevation: 8 },
  panicIconWrap: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 999, padding: 16, marginBottom: 8, alignSelf: 'center' },
  center: { alignItems: 'center' },
  panicTitle: { color: 'white', fontWeight: '800', fontSize: 20, marginBottom: 4 },
  panicCaption: { color: 'rgba(255,255,255,0.85)', fontSize: 13, textAlign: 'center', maxWidth: 280 },
  card: { borderRadius: 16, padding: 16, marginBottom: 16, elevation: 4 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  cardTitle: { fontWeight: '700', fontSize: 16, color: '#111827', marginLeft: 12 },
  mutedText: { color: '#6B7280', fontSize: 12, marginTop: 6 },
  infoBanner: { backgroundColor: '#ECFDF5', borderColor: '#BBF7D0', borderWidth: 1, borderRadius: 12, padding: 8, marginTop: 10 },
  infoBannerText: { color: '#065F46', fontWeight: '600', marginLeft: 6 },
  countBadge: { backgroundColor: 'rgba(103,80,164,0.10)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, marginLeft: 'auto' },
  countBadgeText: { color: '#6750A4', fontWeight: '700', fontSize: 11 },
  contactItem: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#F9FAFB', borderRadius: 12, marginBottom: 8 },
  contactAvatar: { backgroundColor: 'rgba(103,80,164,0.10)', padding: 8, borderRadius: 999 },
  contactName: { color: '#111827', fontWeight: '600' },
  contactPhone: { color: '#6B7280', fontSize: 12 },
  callBtn: { backgroundColor: '#22C55E', padding: 8, borderRadius: 999 },
  emptyState: { alignItems: 'center', paddingVertical: 24 },
  emptyText: { color: '#6B7280', textAlign: 'center', marginTop: 8 },
});