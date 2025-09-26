import React, { useEffect } from 'react';
import { PaperProvider } from 'react-native-paper';
import { appTheme } from './src/theme';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from "react-native-safe-area-context";
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';


export default function App(): React.ReactElement {
  useEffect(() => {
    // Ensure vector icon fonts are available as early as possible
    // @ts-ignore
    if (typeof MCIcon.loadFont === 'function') {
      // @ts-ignore
      MCIcon.loadFont();
    }
  }, []);
  return (
    <SafeAreaProvider>
      <PaperProvider theme={appTheme}
      >
        <AppProvider>
          <AppNavigator />
        </AppProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );


}


