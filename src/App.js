import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { enableScreens } from 'react-native-screens';

import { AppNavigator } from './navigation/AppNavigator';
import { AppProviders } from './context/AppProviders';

enableScreens(true);

export default function App() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.root}>
        <AppProviders>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </AppProviders>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = {
  root: { flex: 1 },
};

