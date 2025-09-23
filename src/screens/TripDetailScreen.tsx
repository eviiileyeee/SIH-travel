// 📋 src/screens/TripDetailScreen.tsx (Enhanced with Modern UI)
import React from 'react';
import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { Button, Divider } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../components/Icon';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Trip } from '../types';

type TripDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'TripDetail'>;
type TripDetailScreenRouteProp = RouteProp<RootStackParamList, 'TripDetail'>;

interface TripDetailScreenProps {
  navigation: TripDetailScreenNavigationProp;
  route: TripDetailScreenRouteProp;
}

const TripDetailScreen: React.FC<TripDetailScreenProps> = ({ route, navigation }) => {
  const { trip } = route.params;
  const { confirmTrip, diaryEntries } = useApp();
  
  const diaryEntry = diaryEntries.find((entry) => entry.tripId === trip.id);

  const handleConfirm = () => {
    confirmTrip(trip.id);
    navigation.goBack();
  };

  const getModeColor = (mode: Trip['mode']) => {
    const colors: Record<Trip['mode'], string> = {
      'Train': '#4CAF50',
      'Auto': '#FF9800',
      'Bus': '#2196F3',
      'Cab': '#9C27B0',
      'Walk': '#607D8B',
      'Metro': '#00BCD4',
      'Bike': '#FF5722'
    };
    return colors[mode];
  };

  const getStatusColor = (status: Trip['status']) => {
    const colors: Record<Trip['status'], string> = {
      'pending': '#ff9800',
      'confirmed': '#4caf50',
      'completed': '#757575'
    };
    return colors[status];
  };

  return (
    <ScrollView className="flex-1 bg-background">
      {/* Hero Section */}
      <LinearGradient
        colors={['#6a00ff', '#3a00b3']}
        className="p-6 shadow-lg"
      >
        <View className="items-center">
          <Text className="text-white text-2xl font-bold mb-2 text-center">
            {trip.origin}
          </Text>
          <View className="flex-row items-center mb-2">
            <View className="bg-white/20 rounded-full p-2">
              <Icon name="arrow-down" size={20} color="white" />
            </View>
          </View>
          <Text className="text-white text-2xl font-bold text-center">
            {trip.destination}
          </Text>
          
          <View className="flex-row items-center mt-4 bg-white/20 px-4 py-2 rounded-full">
            <Icon name="car" size={18} color="white" />
            <Text className="text-white font-bold ml-2">{trip.mode}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Trip Details Card */}
      <LinearGradient
        colors={['#ffffff', '#f8fafc']}
        className="m-4 rounded-2xl p-4 shadow-lg"
      >
        <Text className="text-xl font-bold text-gray-800 mb-4">Trip Details</Text>
        
        <View className="space-y-3">
          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Icon name="calendar" size={20} color="#6200ea" />
              <Text className="text-gray-600 ml-3">Date</Text>
            </View>
            <Text className="font-medium text-gray-800">{trip.date}</Text>
          </View>
          
          <Divider />
          
          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Icon name="clock" size={20} color="#6200ea" />
              <Text className="text-gray-600 ml-3">Time</Text>
            </View>
            <Text className="font-medium text-gray-800">{trip.time}</Text>
          </View>
          
          <Divider />
          
          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Icon name="map-marker-distance" size={20} color="#6200ea" />
              <Text className="text-gray-600 ml-3">Distance</Text>
            </View>
            <Text className="font-medium text-gray-800">{trip.distance}</Text>
          </View>
          
          <Divider />
          
          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Icon name="information" size={20} color="#6200ea" />
              <Text className="text-gray-600 ml-3">Status</Text>
            </View>
            <View 
              className="px-3 py-1 rounded-full"
              style={{ backgroundColor: getStatusColor(trip.status) }}
            >
              <Text className="text-white font-bold text-xs uppercase">
                {trip.status}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Diary Entry Card */}
      {diaryEntry && (
        <LinearGradient
          colors={['#f3e5f5', '#e1bee7']}
          className="m-4 rounded-2xl p-4 shadow-lg"
        >
          <View className="flex-row items-center mb-3">
            <Icon name="book-open-page-variant" size={24} color="#6200ea" />
            <Text className="text-xl font-bold text-gray-800 ml-3">Travel Journal</Text>
          </View>
          
          <View className="flex-row items-center mb-3">
            <View className="bg-white/50 rounded-full p-3">
              <Text className="text-2xl">{diaryEntry.mood}</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className="text-gray-800 italic text-base">
                "{diaryEntry.note}"
              </Text>
            </View>
          </View>
        </LinearGradient>
      )}

      {/* Action Buttons */}
      <View className="p-4 space-y-3">
        {trip.status === 'pending' && (
          <Button
            mode="contained"
            onPress={handleConfirm}
            className="w-full"
            contentStyle={{ backgroundColor: '#4CAF50', height: 56 }}
            icon="check-circle"
          >
            Confirm Trip
          </Button>
        )}
        
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Map', { trip })}
          className="w-full"
          contentStyle={{ height: 56 }}
          style={{ borderColor: '#6200ea' }}
          icon="map-marker-path"
        >
          View Route on Map
        </Button>
      </View>
    </ScrollView>
  );
};

export default TripDetailScreen;
