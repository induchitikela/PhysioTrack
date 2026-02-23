import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { DoctorDashboardScreen } from '../screens/DoctorDashboardScreen';
import { EditPatientsScreen } from '../screens/EditPatientsScreen';
import { PatientProfileScreen } from '../screens/PatientProfileScreen';
import { PatientProgressScreen } from '../screens/PatientProgressScreen';

const Stack = createNativeStackNavigator();

export function DoctorStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="DoctorDashboard"
        component={DoctorDashboardScreen}
        options={{ title: 'Doctor Dashboard' }}
      />
      <Stack.Screen
        name="EditPatients"
        component={EditPatientsScreen}
        options={{ title: 'Edit Patients' }}
      />
      <Stack.Screen
        name="DoctorPatientProfile"
        component={PatientProfileScreen}
        options={{ title: 'Patient Profile' }}
      />
      <Stack.Screen
        name="DoctorPatientProgress"
        component={PatientProgressScreen}
        options={{ title: 'Patient Progress' }}
      />
    </Stack.Navigator>
  );
}

