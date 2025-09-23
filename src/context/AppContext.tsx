import React, { createContext, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockTrips, mockDiaryEntries, mockGuardians } from '../data/mockData';
import { AppContextType, DiaryEntry, Trip, User, Guardian } from '../types';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [trips, setTrips] = useState<Trip[]>(mockTrips);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(mockDiaryEntries);
  const [guardians, setGuardians] = useState<Guardian[]>(mockGuardians);
  const [isGuardianMode, setIsGuardianMode] = useState<boolean>(false);
  const [emergencyActive, setEmergencyActive] = useState<boolean>(false);

  const login = async (userData: User): Promise<void> => {
    setUser(userData);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = async (): Promise<void> => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  const confirmTrip = (tripId: number): void => {
    setTrips(prev => prev.map(trip => 
      trip.id === tripId ? { ...trip, status: 'confirmed' } : trip
    ));
  };

  const addDiaryEntry = (entry: DiaryEntry): void => {
    setDiaryEntries(prev => [...prev, entry]);
  };

  const toggleGuardianMode = (): void => {
    setIsGuardianMode(prev => {
      const next = !prev;
      if (!prev && next) {
        setTimeout(() => {
          setEmergencyActive(current => {
            if (next) {
              const newState = true;
              setTimeout(() => setEmergencyActive(false), 5000);
              return newState;
            }
            return current;
          });
        }, 10000);
      }
      return next;
    });
  };

  const triggerPanic = (): void => {
    setEmergencyActive(true);
    setTimeout(() => setEmergencyActive(false), 5000);
  };

  const value: AppContextType = {
    user,
    trips,
    diaryEntries,
    guardians,
    isGuardianMode,
    emergencyActive,
    login,
    logout,
    confirmTrip,
    addDiaryEntry,
    toggleGuardianMode,
    triggerPanic
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};


