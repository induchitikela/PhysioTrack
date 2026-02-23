import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { getScheme, themeFor } from '../utils/theme';
import { formatDate, formatTime } from '../utils/date';
import { useWorkouts } from '../context/WorkoutContext';

export function WorkoutHistoryScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { sessions, workouts } = useWorkouts();

  const completed = useMemo(
    () => sessions.filter(s => s.completedAt).slice(0, 30),
    [sessions],
  );

  const workoutName = useMemo(() => {
    const map = new Map(workouts.map(w => [w.id, w.name]));
    return id => map.get(id) || 'Workout';
  }, [workouts]);

  return (
    <Screen contentContainerStyle={styles.content}>
      <FlatList
        data={completed}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: t.mutedText }]}>
            No completed workouts yet.
          </Text>
        }
        renderItem={({ item }) => (
          <Card scheme={scheme} style={styles.card}>
            <View style={styles.row}>
              <View style={styles.left}>
                <Text style={[styles.title, { color: t.text }]}>
                  {workoutName(item.workoutId)}
                </Text>
                <Text style={[styles.meta, { color: t.mutedText }]}>
                  {formatDate(item.completedAt)} • {formatTime(item.completedAt)}
                </Text>
              </View>
              <View style={styles.right}>
                <Text style={[styles.score, { color: t.text }]}>
                  {Math.round((item.accuracy || 0) * 100)}%
                </Text>
                <Text style={[styles.meta, { color: t.mutedText }]}>
                  {item.reps} reps
                </Text>
              </View>
            </View>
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
  list: {
    gap: 12,
  },
  card: {
    padding: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  left: {
    flex: 1,
    gap: 4,
  },
  right: {
    alignItems: 'flex-end',
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '900',
  },
  meta: {
    fontSize: 12,
  },
  score: {
    fontSize: 16,
    fontWeight: '900',
  },
  empty: {
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: 12,
  },
});

