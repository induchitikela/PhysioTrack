import React, { createContext, useContext, useMemo, useState } from 'react';

import { doctors, patients } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null); // 'patient' | 'doctor'
  const [userId, setUserId] = useState(null);

  const currentUser =
    role === 'patient'
      ? patients.find(p => p.id === userId) || patients[0]
      : role === 'doctor'
      ? doctors.find(d => d.id === userId) || doctors[0]
      : null;

  const value = useMemo(
    () => ({
      role,
      userId,
      user: currentUser,
      loginAsPatient: id => {
        setRole('patient');
        setUserId(id || patients[0].id);
      },
      loginAsDoctor: id => {
        setRole('doctor');
        setUserId(id || doctors[0].id);
      },
      logout: () => {
        setRole(null);
        setUserId(null);
      },
    }),
    [role, userId, currentUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}

