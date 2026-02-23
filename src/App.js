import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './navigation/AppNavigator';
import { AppProviders } from './context/AppProviders';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProviders>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </AppProviders>
    </SafeAreaProvider>
  );
}

