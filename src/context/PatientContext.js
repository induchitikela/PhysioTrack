import React, { createContext, useContext, useMemo, useState } from 'react';

import { hospitals, patients } from '../data/mockData';
import { useAuth } from './AuthContext';

const PatientContext = createContext(null);

export function PatientProvider({ children }) {
  const { role, user } = useAuth();
  const [selectedPatientId, setSelectedPatientId] = useState(
    role === 'patient' && user ? user.id : patients[0].id,
  );

  const selectedPatient =
    patients.find(p => p.id === selectedPatientId) || patients[0];

  const patientDoctor = selectedPatient
    ? hospitals
        .flatMap(h => h.doctors)
        .find(d => d.id === selectedPatient.doctorId) || null
    : null;

  const value = useMemo(
    () => ({
      patients,
      hospitals,
      selectedPatient,
      selectedPatientId,
      setSelectedPatientId,
      patientDoctor,
    }),
    [selectedPatient, selectedPatientId, patientDoctor],
  );

  return (
    <PatientContext.Provider value={value}>{children}</PatientContext.Provider>
  );
}

export function usePatient() {
  const ctx = useContext(PatientContext);
  if (!ctx) {
    throw new Error('usePatient must be used within PatientProvider');
  }
  return ctx;
}

