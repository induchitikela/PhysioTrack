import React, { useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { getScheme, themeFor } from '../utils/theme';
import { useWorkouts } from '../context/WorkoutContext';

export function ResumeScreen({ navigation }) {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { sessions, workouts } = useWorkouts();

  const latestActive = useMemo(
    () => sessions.find(s => !s.completedAt),
    [sessions],
  );

  const workout = useMemo(
    () => workouts.find(w => w.id === latestActive?.workoutId),
    [workouts, latestActive?.workoutId],
  );

  const handleResume = () => {
    if (!latestActive) {
      Alert.alert('Nothing to resume', 'Start a workout from the Workouts list.');
      return;
    }
    navigation.navigate('PatientHome', {
      screen: 'WorkoutSession',
      params: { sessionId: latestActive.id },
    });
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme} style={styles.card}>
        <Text style={[styles.title, { color: t.text }]}>Resume</Text>
        <Text style={[styles.subtitle, { color: t.mutedText }]}>
          Continue your most recent in-progress session.
        </Text>
        <View style={styles.block}>
          <Text style={[styles.label, { color: t.mutedText }]}>Session</Text>
          <Text style={[styles.value, { color: t.text }]}>
            {latestActive ? workout?.name || 'Workout' : 'No active session'}
          </Text>
        </View>
        <PrimaryButton scheme={scheme} title="Resume session" onPress={handleResume} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  card: {
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '900',
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
  },
  block: {
    gap: 4,
    paddingVertical: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
  },
  value: {
    fontSize: 14,
    fontWeight: '900',
  },
});

