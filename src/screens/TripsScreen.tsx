// 🗺️ src/screens/TripsScreen.tsx (Enhanced Beautiful UI)
import React, { useState } from 'react';
import { View, FlatList, Text, TouchableOpacity, ScrollView, StyleSheet, Animated, Dimensions } from 'react-native';
import { Card, Chip, Button, FAB, SegmentedButtons } from 'react-native-paper';
import Icon from '../components/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import TripChart from '../components/TripChart.tsx';
import { useApp } from '../context/AppContext';
import { Trip } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type TripsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

interface TripsScreenProps {
  navigation: TripsScreenNavigationProp;
}

const { width } = Dimensions.get('window');

const TripsScreen: React.FC<TripsScreenProps> = ({ navigation }) => {
  const { trips, confirmTrip } = useApp();
  const [activeChart, setActiveChart] = useState<'line' | 'bar' | 'pie'>('line');
  const fadeAnim = new Animated.Value(1);

  const getModeIcon = (mode: Trip['mode']): string => {
    const icons: Record<Trip['mode'], string> = {
      'Train': 'train',
      'Auto': 'car',
      'Bus': 'bus',
      'Cab': 'taxi',
      'Walk': 'walk',
      'Metro': 'subway',
      'Bike': 'motorbike'
    };
    return icons[mode] || 'map-marker';
  };

  const getModeColor = (mode: Trip['mode']): string => {
    const colors: Record<Trip['mode'], string> = {
      'Train': '#34D399',
      'Auto': '#FBBF24',
      'Bus': '#60A5FA',
      'Cab': '#C084FC',
      'Walk': '#6B7280',
      'Metro': '#22D3EE',
      'Bike': '#F87171'
    };
    return colors[mode] || '#9CA3AF';
  };

  const getStatusColor = (status: Trip['status']): string => {
    const colors = {
      'pending': '#F59E0B',
      'confirmed': '#10B981',
      'completed': '#6B7280'
    };
    return colors[status];
  };

  const handleCardPress = (item: Trip) => {
    Animated.sequence([
      Animated.timing(fadeAnim, { duration: 100, toValue: 0.8, useNativeDriver: true }),
      Animated.timing(fadeAnim, { duration: 100, toValue: 1, useNativeDriver: true })
    ]).start();
    navigation.navigate('TripDetail', { trip: item });
  };

  const renderTripCard = ({ item, index }: { item: Trip; index: number }) => (
    <Animated.View style={[styles.cardWrapper, { opacity: fadeAnim }]}>
      <TouchableOpacity 
        onPress={() => handleCardPress(item)} 
        style={styles.cardTouchable}
        activeOpacity={0.95}
      >
        <LinearGradient 
          colors={['#FFFFFF', '#F8FAFF', '#F0F4FF']} 
          style={styles.card}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
        >
          {/* Decorative accent line */}
          <View style={[styles.accentLine, { backgroundColor: getModeColor(item.mode) }]} />
          
          <View style={styles.cardHeader}>
            <View style={styles.locationContainer}>
              <View style={styles.locationRow}>
                <View style={styles.dotStart} />
                <Text style={styles.originText}>{item.origin}</Text>
              </View>
              
              <View style={styles.routeLine} />
              
              <View style={styles.locationRow}>
                <View style={[styles.dotEnd, { backgroundColor: getModeColor(item.mode) }]} />
                <Text style={styles.destinationText}>{item.destination}</Text>
              </View>
            </View>
            
            <Chip 
              style={[styles.modeChip, { backgroundColor: getModeColor(item.mode) }]} 
              textStyle={styles.modeChipText}
              icon={() => <Icon name={getModeIcon(item.mode)} size={16} color="white" />}
            >
              {item.mode}
            </Chip>
          </View>

          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <View style={styles.infoIconBg}>
                <Icon name="calendar" size={14} color="#6366F1" />
              </View>
              <Text style={styles.infoText}>{item.date}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <View style={styles.infoIconBg}>
                <Icon name="clock" size={14} color="#06B6D4" />
              </View>
              <Text style={styles.infoText}>{item.time.split(' - ')[0]}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <View style={styles.infoIconBg}>
                <Icon name="map-marker-distance" size={14} color="#10B981" />
              </View>
              <Text style={styles.infoText}>{item.distance}</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Chip 
              style={[styles.statusChip, { backgroundColor: getStatusColor(item.status) }]} 
              textStyle={styles.statusChipText}
              icon={() => <Icon name="information" size={12} color="white" />}
            >
              {item.status.toUpperCase()}
            </Chip>
            
            <View style={styles.actionsContainer}>
              {item.status === 'pending' && (
                <TouchableOpacity 
                  onPress={() => confirmTrip(item.id)} 
                  style={[styles.actionButton, styles.confirmButton]}
                  activeOpacity={0.8}
                >
                  <Icon name="check" size={14} color="white" />
                  <Text style={styles.confirmButtonText}>CONFIRM</Text>
                </TouchableOpacity>
              )}
              
              <TouchableOpacity 
                onPress={() => navigation.navigate('Map', { trip: item })} 
                style={[styles.actionButton, styles.mapButton]}
                activeOpacity={0.8}
              >
                <Icon name="map" size={14} color="white" />
                <Text style={styles.mapButtonText}>VIEW MAP</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderStats = () => (
    <View style={styles.statsContainer}>
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        style={styles.statsCard}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
      >
        <Text style={styles.statsTitle}>Trip Overview</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="map-marker-multiple" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>{trips.length}</Text>
            <Text style={styles.statLabel}>Total Trips</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="check-circle" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>
              {trips.filter(t => t.status === 'completed').length}
            </Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="clock" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>
              {trips.filter(t => t.status === 'pending').length}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );

  const renderChartSelector = () => (
    <View style={styles.chartSelectorContainer}>
      <Text style={styles.chartTitle}>Analytics</Text>
      <SegmentedButtons
        value={activeChart}
        onValueChange={(v) => setActiveChart(v as 'line' | 'bar' | 'pie')}
        density="regular"
        style={styles.segmentedButtons}
        buttons={[
          { 
            value: 'line', 
            label: 'Trends', 
            icon: () => <Icon name="chart-line" size={16} color="#6366F1" />,
            style: { borderColor: '#E5E7EB' }
          },
          { 
            value: 'bar', 
            label: 'Compare', 
            icon: () => <Icon name="chart-bar" size={16} color="#6366F1" />,
            style: { borderColor: '#E5E7EB' }
          },
          { 
            value: 'pie', 
            label: 'Distribution', 
            icon: () => <Icon name="chart-pie" size={16} color="#6366F1" />,
            style: { borderColor: '#E5E7EB' }
          },
        ]}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
        bounces={true}
      >
        {renderStats()}
        {renderChartSelector()}
        
        <View style={styles.chartContainer}>
          <TripChart trips={trips} type={activeChart} />
        </View>
        
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Journeys</Text>
          <Text style={styles.sectionSubtitle}>Tap any trip to view details</Text>
        </View>
        
        <FlatList
          data={trips}
          renderItem={renderTripCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.cardSeparator} />}
        />
      </ScrollView>
      
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        style={styles.fab}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
      >
        <FAB
          style={styles.fabInner}
          icon="plus"
          mode="flat"
          onPress={() => {/* Add new trip functionality */}}
        />
      </LinearGradient>
    </View>
  );
};

export default TripsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  
  // Stats Section
  statsContainer: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  statsCard: {
    borderRadius: 20,
    padding: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  statsTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statNumber: {
    color: 'white',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '500',
  },
  
  // Chart Section
  chartSelectorContainer: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  segmentedButtons: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
  },
  chartContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  
  // Section Header
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  // Trip Cards
  cardWrapper: {
    marginHorizontal: 20,
  },
  cardTouchable: {
    borderRadius: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  accentLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  cardSeparator: {
    height: 16,
  },
  
  // Card Header
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  locationContainer: {
    flex: 1,
    marginRight: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotStart: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D1D5DB',
    marginRight: 12,
  },
  dotEnd: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  routeLine: {
    width: 2,
    height: 16,
    backgroundColor: '#E5E7EB',
    marginLeft: 4,
    marginVertical: 6,
  },
  originText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  destinationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
    flex: 1,
  },
  modeChip: {
    elevation: 2,
  },
  modeChipText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  
  // Info Section
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  infoItem: {
    alignItems: 'center',
    flex: 1,
  },
  infoIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
    textAlign: 'center',
  },
  
  // Card Footer
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusChip: {
    elevation: 1,
  },
  statusChipText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginLeft: 8,
    elevation: 2,
  },
  confirmButton: {
    backgroundColor: '#10B981',
  },
  mapButton: {
    backgroundColor: '#6366F1',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  mapButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  
  // FAB
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    borderRadius: 28,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  fabInner: {
    backgroundColor: 'transparent',
    elevation: 0,
    margin: 0,
  },
});