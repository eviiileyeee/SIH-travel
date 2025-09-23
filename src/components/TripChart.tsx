import React from 'react';
import { View, Text } from 'react-native';
import { Trip } from '../types';

interface TripChartProps {
  trips: Trip[];
  type: 'line' | 'bar' | 'pie';
}

const TripChart: React.FC<TripChartProps> = ({ trips, type }) => {
  return (
    <View className="mx-4 mb-4 p-6 bg-white rounded-2xl shadow-lg items-center">
      <Text className="text-gray-800 font-bold mb-2">{type.toUpperCase()} Chart</Text>
      <Text className="text-gray-600 text-sm">Trips: {trips.length}</Text>
      {/* Stub: Replace with react-native-chart-kit implementation if desired */}
    </View>
  );
};

export default TripChart;


