import React from 'react';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App(): React.ReactElement {
  const theme = {
    ...MD3LightTheme,
    colors: {
      ...MD3LightTheme.colors,
      primary: '#6200ea',
      secondary: '#3700b3',
      background: '#f6f7fb',
      surface: '#ffffff',
      onPrimary: '#ffffff',
      outline: '#e5e7eb'
    },
    roundness: 12,
  } as const;
  return (
    <PaperProvider theme={theme}
    >
      <AppProvider>
        <AppNavigator />
      </AppProvider>
    </PaperProvider>
  );
}


