import React from 'react';

import { AuthProvider } from './AuthContext';
import { PatientProvider } from './PatientContext';
import { WorkoutProvider } from './WorkoutContext';

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <PatientProvider>
        <WorkoutProvider>{children}</WorkoutProvider>
      </PatientProvider>
    </AuthProvider>
  );
}

