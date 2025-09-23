// 🗺️ src/screens/TripsScreen.tsx (Enhanced with Charts & Modern UI)
import React, { useState } from 'react';
import { View, FlatList, Text, TouchableOpacity, ScrollView } from 'react-native';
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

const TripsScreen: React.FC<TripsScreenProps> = ({ navigation }) => {
  const { trips, confirmTrip } = useApp();
  const [activeChart, setActiveChart] = useState<'line' | 'bar' | 'pie'>('line');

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
      'Train': '#4CAF50',
      'Auto': '#FF9800',
      'Bus': '#2196F3',
      'Cab': '#9C27B0',
      'Walk': '#607D8B',
      'Metro': '#00BCD4',
      'Bike': '#FF5722'
    };
    return colors[mode] || '#757575';
  };

  const getStatusColor = (status: Trip['status']): string => {
    const colors = {
      'pending': '#ff9800',
      'confirmed': '#4caf50',
      'completed': '#757575'
    };
    return colors[status];
  };

  const renderTripCard = ({ item }: { item: Trip }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('TripDetail', { trip: item })}
      className="mx-4 mb-4"
    >
      <LinearGradient
        colors={['#ffffff', '#f0f4ff']}
        className="rounded-2xl p-4 shadow-lg"
      >
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <Text className="text-lg font-bold text-gray-800 mb-1">
              {item.origin}
            </Text>
            <View className="flex-row items-center mb-2">
              <Icon name="arrow-right" size={16} color="#6200ea" />
              <Text className="text-base text-gray-700 ml-2 flex-1">
                {item.destination}
              </Text>
            </View>
          </View>
          <Chip 
            style={{ backgroundColor: getModeColor(item.mode) }}
            textStyle={{ color: 'white', fontSize: 11, fontWeight: 'bold' }}
            icon={() => <Icon name={getModeIcon(item.mode)} size={14} color="white" />}
          >
            {item.mode}
          </Chip>
        </View>
        
        <View className="flex-row justify-between items-center mb-3">
          <View className="flex-row items-center">
            <Icon name="calendar" size={14} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{item.date}</Text>
          </View>
          <View className="flex-row items-center">
            <Icon name="clock" size={14} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{item.time.split(' - ')[0]}</Text>
          </View>
          <View className="flex-row items-center">
            <Icon name="map-marker-distance" size={14} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{item.distance}</Text>
          </View>
        </View>
        
        <View className="flex-row justify-between items-center">
          <Chip 
            style={{ backgroundColor: getStatusColor(item.status) }}
            textStyle={{ color: 'white', fontSize: 10 }}
            icon={() => <Icon name="information" size={14} color="white" />}
          >
            {item.status.toUpperCase()}
          </Chip>
          
          <View className="flex-row gap-2">
            {item.status === 'pending' && (
              <TouchableOpacity
                onPress={() => confirmTrip(item.id)}
                className="bg-green-500 px-3 py-1 rounded-lg"
              >
                <Text className="text-white text-xs font-bold">CONFIRM</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => navigation.navigate('Map', { trip: item })}
              className="bg-primary px-3 py-1 rounded-lg"
            >
              <Text className="text-white text-xs font-bold">MAP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderStats = () => (
    <View className="mx-4 mb-4">
      <LinearGradient
        colors={['#6200ea', '#3700b3']}
        className="rounded-2xl p-4 shadow-lg"
      >
        <Text className="text-white text-lg font-bold mb-3">Trip Statistics</Text>
        <View className="flex-row justify-around">
          <View className="items-center">
            <Text className="text-white text-2xl font-bold">{trips.length}</Text>
            <Text className="text-white/80 text-xs">Total Trips</Text>
          </View>
          <View className="items-center">
            <Text className="text-white text-2xl font-bold">
              {trips.filter(t => t.status === 'completed').length}
            </Text>
            <Text className="text-white/80 text-xs">Completed</Text>
          </View>
          <View className="items-center">
            <Text className="text-white text-2xl font-bold">
              {trips.filter(t => t.status === 'pending').length}
            </Text>
            <Text className="text-white/80 text-xs">Pending</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );

  const renderChartSelector = () => (
    <View className="mx-4 mb-4">
      <SegmentedButtons
        value={activeChart}
        onValueChange={(v) => setActiveChart(v as 'line' | 'bar' | 'pie')}
        density="regular"
        buttons={[
          { value: 'line', label: 'Line', icon: () => <Icon name="chart-line" size={18} color="#6200ea" /> },
          { value: 'bar', label: 'Bar', icon: () => <Icon name="chart-bar" size={18} color="#6200ea" /> },
          { value: 'pie', label: 'Pie', icon: () => <Icon name="chart-pie" size={18} color="#6200ea" /> },
        ]}
      />
    </View>
  );

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {renderStats()}
        {renderChartSelector()}
        <TripChart trips={trips} type={activeChart} />
        
        <View className="px-4 pb-2">
          <Text className="text-xl font-bold text-gray-800 mb-3">Recent Trips</Text>
        </View>
        
        <FlatList
          data={trips}
          renderItem={renderTripCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
        />
      </ScrollView>
      
      <FAB
        style={{ 
          position: 'absolute', 
          margin: 16, 
          right: 0, 
          bottom: 0,
          backgroundColor: '#6200ea'
        }}
        icon="plus"
        onPress={() => {/* Add new trip functionality */}}
      />
    </View>
  );
};

export default TripsScreen;