import React, { createContext, useContext, useMemo, useState } from 'react';

import { workouts as baseWorkouts, workoutSessions as baseSessions } from '../data/mockData';

const WorkoutContext = createContext(null);

export function WorkoutProvider({ children }) {
  const [workouts, setWorkouts] = useState(baseWorkouts);
  const [sessions, setSessions] = useState(baseSessions);

  const startSession = workoutId => {
    const newSession = {
      id: `session-${Date.now()}`,
      workoutId,
      startedAt: new Date().toISOString(),
      completedAt: null,
      durationSeconds: 0,
      reps: 0,
      accuracy: null,
    };
    setSessions(prev => [newSession, ...prev]);
    return newSession;
  };

  const completeSession = (sessionId, updates) => {
    setSessions(prev =>
      prev.map(s =>
        s.id === sessionId
          ? {
              ...s,
              completedAt: new Date().toISOString(),
              ...updates,
            }
          : s,
      ),
    );
  };

  const updateSession = (sessionId, updates) => {
    setSessions(prev => prev.map(s => (s.id === sessionId ? { ...s, ...updates } : s)));
  };

  const updateWorkoutPlan = updated => {
    setWorkouts(updated);
  };

  const value = useMemo(
    () => ({
      workouts,
      sessions,
      startSession,
      completeSession,
      updateSession,
      updateWorkoutPlan,
    }),
    [workouts, sessions],
  );

  return (
    <WorkoutContext.Provider value={value}>{children}</WorkoutContext.Provider>
  );
}

export function useWorkouts() {
  const ctx = useContext(WorkoutContext);
  if (!ctx) {
    throw new Error('useWorkouts must be used within WorkoutProvider');
  }
  return ctx;
}

