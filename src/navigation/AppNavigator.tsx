 import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '../components/Icon';

import LoginScreen from '../screens/LoginScreen';
import TripsScreen from '../screens/TripsScreen';
import SafetyScreen from '../screens/SafetyScreen';
import DiaryScreen from '../screens/DiaryScreen';
import MapScreen from '../screens/MapScreen';
import TripDetailScreen from '../screens/TripDetailScreen';
import StartScreen from '../screens/StartScreen';
import HomeScreen from '../screens/HomeScreen';

import { useApp } from '../context/AppContext';
import { Trip } from '../types';

export type RootStackParamList = {
  Start: undefined;
  Login: undefined;
  Main: undefined;
  TripDetail: { trip: Trip };
  Map: { trip: Trip };
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        let iconName: string = 'map-marker';
        if (route.name === 'Trips') iconName = 'map-marker-path';
        else if (route.name === 'Safety') iconName = 'shield-account';
        else if (route.name === 'Diary') iconName = 'book-open-page-variant';
        return <Icon name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#6200ea',
      tabBarInactiveTintColor: '#999',
      tabBarStyle: { backgroundColor: '#ffffff', borderTopColor: '#eee', height: 64, paddingBottom: 8 },
      tabBarLabelStyle: { fontWeight: '600' },
      headerStyle: { backgroundColor: '#6200ea' },
      headerTintColor: 'white',
      headerTitle: 'Smart Travel App (Demo)'
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} options={{
      tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color} />,
      headerTitle: 'Home'
    }} />
    <Tab.Screen name="Trips" component={TripsScreen} />
    <Tab.Screen name="Safety" component={SafetyScreen} />
    <Tab.Screen name="Diary" component={DiaryScreen} />
  </Tab.Navigator>
);

export default function AppNavigator(): React.ReactElement {
  const { user } = useApp();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <>
            <Stack.Screen 
              name="Start" 
              component={StartScreen} 
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Login" 
              component={LoginScreen} 
              options={{ headerShown: false }}
            />
          </>
        ) : (
          <>
            <Stack.Screen 
              name="Main" 
              component={TabNavigator} 
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="TripDetail" 
              component={TripDetailScreen}
              options={{ title: 'Trip Details' }}
            />
            <Stack.Screen 
              name="Map" 
              component={MapScreen}
              options={{ title: 'Route Map' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}


