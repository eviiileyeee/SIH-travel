// 🗺️ src/screens/MapScreen.tsx (Enhanced with OpenStreetMap)
import React from 'react';
import { View, Dimensions, Text } from 'react-native';
import { Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../components/Icon';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import OpenStreetMapView from '../components/OpenStreetMapView.tsx';
import { RootStackParamList } from '../navigation/AppNavigator';

const { width, height } = Dimensions.get('window');

type MapScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Map'>;
type MapScreenRouteProp = RouteProp<RootStackParamList, 'Map'>;

interface MapScreenProps {
  navigation: MapScreenNavigationProp;
  route: MapScreenRouteProp;
}

const MapScreen: React.FC<MapScreenProps> = ({ route, navigation }) => {
  const { trip } = route.params;

  return (
    <View className="flex-1 bg-background">
      <OpenStreetMapView 
        trip={trip} 
        style={{ width: width, height: height * 0.75 }}
      />
      
      <LinearGradient
        colors={['#ffffff', '#f8fafc']}
        className="absolute bottom-5 left-4 right-4 rounded-2xl p-4 shadow-2xl"
      >
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-1">
            <Text className="text-lg font-bold text-gray-800 mb-1">
              {trip.origin}
            </Text>
            <View className="flex-row items-center">
              <Icon name="arrow-right" size={16} color="#6200ea" />
              <Text className="text-base text-gray-700 ml-2">
                {trip.destination}
              </Text>
            </View>
          </View>
          <View className="bg-primary/10 px-3 py-2 rounded-xl">
            <Icon name="map-marker-path" size={20} color="#6200ea" />
          </View>
        </View>
        
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <Icon name="car" size={16} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{trip.mode}</Text>
          </View>
          <View className="flex-row items-center">
            <Icon name="map-marker-distance" size={16} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{trip.distance}</Text>
          </View>
          <View className="flex-row items-center">
            <Icon name="clock" size={16} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{trip.time.split(' - ')[0]}</Text>
          </View>
          <View className="flex-row items-center">
            <Icon name="calendar" size={16} color="#666" />
            <Text className="text-sm text-gray-600 ml-1">{trip.date}</Text>
          </View>
        </View>
        
        <Button
          mode="contained"
          onPress={() => navigation.goBack()}
          className="w-full"
          contentStyle={{ backgroundColor: '#6200ea', height: 48 }}
          icon="arrow-left"
        >
          Back to Trips
        </Button>
      </LinearGradient>
    </View>
  );
};

export default MapScreen;