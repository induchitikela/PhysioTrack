import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { PieChart } from '../components/PieChart';
import { getScheme, themeFor } from '../utils/theme';
import { usePatient } from '../context/PatientContext';
import { useWorkouts } from '../context/WorkoutContext';
import { averageAccuracy } from '../services/stats';

export function PatientProgressScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { selectedPatient } = usePatient();
  const { sessions } = useWorkouts();

  const overall = useMemo(() => averageAccuracy(sessions), [sessions]);
  const completedCount = useMemo(
    () => sessions.filter(s => s.completedAt).length,
    [sessions],
  );

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme} style={styles.card}>
        <SectionHeader
          scheme={scheme}
          title={selectedPatient?.name || 'Patient'}
          subtitle="Progress"
        />
        <View style={styles.row}>
          <PieChart scheme={scheme} value={overall} label="Accuracy" />
          <View style={styles.stats}>
            <Text style={[styles.big, { color: t.text }]}>
              {Math.round(overall * 100)}%
            </Text>
            <Text style={[styles.small, { color: t.mutedText }]}>
              Completed sessions: {completedCount}
            </Text>
          </View>
        </View>
      </Card>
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

