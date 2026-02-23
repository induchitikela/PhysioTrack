import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { hospitals, patients, reminders as baseReminders } from '../data/mockData';
import { useAuth } from './AuthContext';

const PatientContext = createContext(null);

export function PatientProvider({ children }) {
  const { role, user } = useAuth();
  const [patientRecords, setPatientRecords] = useState(patients);
  const [reminderRecords, setReminderRecords] = useState(baseReminders);
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0].id);

  useEffect(() => {
    if (role === 'patient' && user?.id) {
      setSelectedPatientId(user.id);
    }
  }, [role, user?.id]);

  const selectedPatient =
    patientRecords.find(p => p.id === selectedPatientId) || patientRecords[0];

  const patientDoctor = selectedPatient
    ? hospitals
        .flatMap(h => h.doctors)
        .find(d => d.id === selectedPatient.doctorId) || null
    : null;

  const value = useMemo(
    () => ({
      patients: patientRecords,
      hospitals,
      selectedPatient,
      selectedPatientId,
      setSelectedPatientId,
      patientDoctor,
      reminders: reminderRecords,
      getRemindersForPatient: patientId =>
        reminderRecords.filter(r => r.patientId === patientId),
      addReminder: (patientId, message, time = '09:00') => {
        const next = {
          id: `rem-${Date.now()}`,
          patientId,
          message,
          time,
        };
        setReminderRecords(prev => [next, ...prev]);
      },
      removeReminder: reminderId => {
        setReminderRecords(prev => prev.filter(r => r.id !== reminderId));
      },
      updatePatientWorkouts: (patientId, workoutIds) => {
        setPatientRecords(prev =>
          prev.map(p =>
            p.id === patientId ? { ...p, assignedWorkouts: workoutIds } : p,
          ),
        );
      },
    }),
    [patientRecords, reminderRecords, selectedPatient, selectedPatientId, patientDoctor],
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

