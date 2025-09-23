// 🛡️ src/screens/SafetyScreen.tsx (Enhanced with Modern UI)
import React, { useState, useEffect } from 'react';
import { View, Text, Alert, Animated, TouchableOpacity } from 'react-native';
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
    <View className="flex-1 bg-background p-4">
      {/* Emergency Status Bar */}
      {emergencyActive && (
        <LinearGradient
          colors={['#f44336', '#d32f2f']}
          className="rounded-2xl p-4 mb-4 shadow-lg"
        >
          <View className="flex-row items-center">
            <Icon name="alert-circle" size={24} color="white" />
            <Text className="text-white font-bold text-lg ml-3 flex-1">
              EMERGENCY ACTIVE
            </Text>
            <View className="bg-white/20 px-3 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">SENDING ALERTS</Text>
            </View>
          </View>
        </LinearGradient>
      )}

      {/* Panic Button */}
      <View className="items-center mb-6">
        <LinearGradient
          colors={emergencyActive ? ['#ef4444', '#b91c1c'] : ['#fb923c', '#ea580c']}
          className="rounded-3xl p-6 shadow-2xl"
        >
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <TouchableOpacity
              onPress={handlePanicPress}
              disabled={emergencyActive}
              className="items-center"
            >
            <View className="bg-white/25 rounded-full p-6 mb-3">
                <Icon 
                  name={emergencyActive ? "shield-alert" : "alert-octagon"} 
                size={52} 
                  color="white" 
                />
              </View>
              <Text className="text-white font-bold text-xl mb-1">
                {emergencyActive ? "EMERGENCY ACTIVE!" : "PANIC BUTTON"}
              </Text>
              <Text className="text-white/80 text-sm text-center max-w-xs">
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
      <LinearGradient
        colors={['#ffffff', '#f8fafc']}
        className="rounded-2xl p-4 mb-4 shadow-lg"
      >
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <View className="flex-row items-center mb-2">
              <Icon name="shield-account" size={24} color="#6200ea" />
              <Text className="text-lg font-bold text-gray-800 ml-3">
                Guardian Angel Mode
              </Text>
            </View>
            <Text className="text-gray-600 text-sm">
              Auto-escalation if no response in 10 seconds
            </Text>
          </View>
          <Switch
            value={isGuardianMode}
            onValueChange={toggleGuardianMode}
            color="#6200ea"
          />
        </View>
        
        {isGuardianMode && (
          <View className="bg-green-50 border border-green-200 rounded-xl p-3 mt-3">
            <View className="flex-row items-center">
              <Icon name="shield-check" size={20} color="#4caf50" />
              <Text className="text-green-800 font-medium ml-2">
                Guardian mode is active - Stay safe!
              </Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {/* Guardian Contacts */}
      <LinearGradient
        colors={['#ffffff', '#f8fafc']}
        className="rounded-2xl p-4 shadow-lg flex-1"
      >
        <View className="flex-row items-center mb-4">
          <Icon name="contacts" size={24} color="#6200ea" />
          <Text className="text-lg font-bold text-gray-800 ml-3">
            Emergency Contacts
          </Text>
          <View className="bg-primary/10 px-2 py-1 rounded-full ml-auto">
            <Text className="text-primary text-xs font-bold">
              {activeGuardians.length} Active
            </Text>
          </View>
        </View>
        
        {activeGuardians.map((guardian) => (
          <View 
            key={guardian.id} 
            className="flex-row items-center p-3 bg-gray-50 rounded-xl mb-2"
          >
            <View className="bg-primary/10 p-2 rounded-full">
              <Icon name="account" size={20} color="#6200ea" />
            </View>
            <View className="flex-1 ml-3">
              <Text className="font-medium text-gray-800">{guardian.name}</Text>
              <Text className="text-sm text-gray-600">{guardian.phone}</Text>
            </View>
            <TouchableOpacity className="bg-green-500 p-2 rounded-full">
              <Icon name="phone" size={16} color="white" />
            </TouchableOpacity>
          </View>
        ))}
        
        {activeGuardians.length === 0 && (
          <View className="items-center py-8">
            <Icon name="account-plus" size={48} color="#ccc" />
            <Text className="text-gray-500 text-center mt-2">
              No active guardians found{'\n'}Add emergency contacts to get started
            </Text>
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