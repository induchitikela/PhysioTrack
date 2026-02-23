import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../screens/LoginScreen';
import { PatientTabs } from './PatientTabs';
import { DoctorStack } from './DoctorStack';

const RootStack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="PatientTabs" component={PatientTabs} />
      <RootStack.Screen name="DoctorStack" component={DoctorStack} />
    </RootStack.Navigator>
  );
}

