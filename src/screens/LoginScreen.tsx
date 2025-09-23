import React from 'react';
import { View, Text, ImageBackground, StatusBar } from 'react-native';
import { Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useApp } from '../context/AppContext';
import { User } from '../types';

const LoginScreen: React.FC = () => {
  const { login } = useApp();

  const handleGoogleLogin = (): void => {
    const mockUser: User = {
      id: 1,
      name: "Demo User",
      email: "demo@smarttravel.com",
      avatar: "https://via.placeholder.com/150"
    };
    login(mockUser);
  };

  return (
    <View className="flex-1">
      <StatusBar barStyle="light-content" backgroundColor="#6200ea" />
      <LinearGradient
        colors={['#6200ea', '#3700b3', '#1a237e']}
        className="flex-1 justify-center items-center px-6"
      >
        <View className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 w-full max-w-sm shadow-2xl">
          <View className="items-center mb-8">
            <View className="bg-primary/10 rounded-full p-4 mb-4">
              <Text className="text-4xl">🚀</Text>
            </View>
            <Text className="text-3xl font-bold text-gray-800 mb-2">Smart Travel</Text>
            <Text className="text-base text-gray-600 text-center mb-1">
              AI-Powered Travel Data Collection
            </Text>
            <Text className="text-sm text-gray-500 text-center">
              Demo Version • OpenStreetMap Integration
            </Text>
          </View>
          
          <Button
            mode="contained"
            onPress={handleGoogleLogin}
            className="w-full mb-4"
            contentStyle={{ height: 56, backgroundColor: '#6200ea' }}
            icon="google"
          >
            Continue with Google (Demo)
          </Button>
          
          <Text className="text-xs text-gray-500 text-center italic">
            Free maps powered by OpenStreetMap community 🗺️
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
};

export default LoginScreen;