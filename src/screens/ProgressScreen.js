import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { PieChart } from '../components/PieChart';
import { getScheme, themeFor } from '../utils/theme';
import { useWorkouts } from '../context/WorkoutContext';
import { accuracyByWorkout, averageAccuracy } from '../services/stats';

export function ProgressScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { sessions, workouts } = useWorkouts();

  const overall = useMemo(() => averageAccuracy(sessions), [sessions]);
  const byWorkout = useMemo(
    () => accuracyByWorkout(sessions, workouts).sort((a, b) => b.accuracy - a.accuracy),
    [sessions, workouts],
  );

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme} style={styles.hero}>
        <SectionHeader
          scheme={scheme}
          title="Accuracy score"
          subtitle="Average across completed sessions"
        />
        <View style={styles.heroRow}>
          <PieChart scheme={scheme} value={overall} label="Overall" />
          <View style={styles.heroStats}>
            <Text style={[styles.big, { color: t.text }]}>
              {Math.round(overall * 100)}%
            </Text>
            <Text style={[styles.small, { color: t.mutedText }]}>
              Consistency improves with daily practice.
            </Text>
          </View>
        </View>
      </Card>

      <Card scheme={scheme}>
        <SectionHeader
          scheme={scheme}
          title="Accuracy per workout"
          subtitle="Based on your history"
        />
        <FlatList
          data={byWorkout}
          keyExtractor={item => item.workout.id}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.left}>
                <Text style={[styles.name, { color: t.text }]}>{item.workout.name}</Text>
                <Text style={[styles.meta, { color: t.mutedText }]}>
                  {item.sessions} session(s)
                </Text>
              </View>
              <Text style={[styles.score, { color: t.text }]}>
                {Math.round(item.accuracy * 100)}%
              </Text>
            </View>
          )}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  hero: {
    gap: 14,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroStats: {
    flex: 1,
    gap: 6,
  },
  big: {
    fontSize: 28,
    fontWeight: '900',
  },
  small: {
    fontSize: 12,
    lineHeight: 16,
  },
  list: {
    paddingTop: 10,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  left: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 13,
    fontWeight: '900',
  },
  meta: {
    fontSize: 11,
  },
  score: {
    fontSize: 14,
    fontWeight: '900',
  },
});

