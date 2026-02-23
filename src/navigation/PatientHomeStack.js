import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { PatientHomeScreen } from '../screens/PatientHomeScreen';
import { WorkoutsListScreen } from '../screens/WorkoutsListScreen';
import { WorkoutSessionScreen } from '../screens/WorkoutSessionScreen';
import { WorkoutCalendarScreen } from '../screens/WorkoutCalendarScreen';
import { WorkoutHistoryScreen } from '../screens/WorkoutHistoryScreen';

const Stack = createNativeStackNavigator();

export function PatientHomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="PatientHomeMain"
        component={PatientHomeScreen}
        options={{ title: 'Home' }}
      />
      <Stack.Screen
        name="WorkoutsList"
        component={WorkoutsListScreen}
        options={{ title: 'Workouts' }}
      />
      <Stack.Screen
        name="WorkoutSession"
        component={WorkoutSessionScreen}
        options={{ title: 'Workout Session' }}
      />
      <Stack.Screen
        name="WorkoutCalendar"
        component={WorkoutCalendarScreen}
        options={{ title: 'Workout Calendar' }}
      />
      <Stack.Screen
        name="WorkoutHistory"
        component={WorkoutHistoryScreen}
        options={{ title: 'Workout History' }}
      />
    </Stack.Navigator>
  );
}

