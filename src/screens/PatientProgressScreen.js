import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { FlatList } from 'react-native';
import { getScheme, themeFor } from '../utils/theme';
import { usePatient } from '../context/PatientContext';
import { useWorkouts } from '../context/WorkoutContext';


export function PatientProgressScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { selectedPatient } = usePatient();
  const { sessions } = useWorkouts();

 // filter sessions for selected patient
const patientSessions = useMemo(() => {
  if (!selectedPatient) return [];
  return sessions.filter(
    s => s.patientId === selectedPatient.id
  );
}, [sessions, selectedPatient?.id]);

// accuracy vs date data
const accuracyTrend = patientSessions.map(s => ({
  date: new Date(s.completedAt).toLocaleDateString(),
  accuracy: Math.round((s.accuracy || 0) * 100),
}));

  return (
  <Screen contentContainerStyle={styles.content}>

    {/* Accuracy Graph */}
    <Card scheme={scheme}>
      <SectionHeader
        scheme={scheme}
        title={selectedPatient?.name || 'Patient'}
        subtitle="Workout Performance"
      />

      {accuracyTrend.map((item, index) => (
        <View key={index} style={{ marginBottom: 10 }}>
          <Text style={{ fontSize: 12 }}>{item.date}</Text>

          <View style={{ height: 8, backgroundColor: '#eee' }}>
            <View
              style={{
                width: `${item.accuracy}%`,
                height: 8,
                backgroundColor: t.primary,
              }}
            />
          </View>

          <Text style={{ fontSize: 11 }}>
            {item.accuracy}%
          </Text>
        </View>
      ))}
    </Card>

    {/* Workout History */}
    <FlatList
      data={patientSessions}
      keyExtractor={item => item.id}
      ListEmptyComponent={
        <Text style={{ marginTop: 20 }}>
          No workout history yet.
        </Text>
      }
      renderItem={({ item }) => (
        <Card scheme={scheme} style={{ marginTop: 10 }}>
          <Text>
            Date: {new Date(item.completedAt).toLocaleDateString()}
          </Text>
          <Text>
            Accuracy: {Math.round((item.accuracy || 0) * 100)}%
          </Text>
          <Text>
            Reps: {item.reps}
          </Text>
        </Card>
      )}
    />

  </Screen>

  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  card: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stats: {
    flex: 1,
    gap: 6,
  },
  big: {
    fontSize: 26,
    fontWeight: '900',
  },
  small: {
    fontSize: 12,
    lineHeight: 16,
  },
});

