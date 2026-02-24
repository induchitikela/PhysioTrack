import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

import { getScheme, themeFor } from '../utils/theme';
import { useWorkouts } from '../context/WorkoutContext';


export function HistoryScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { sessions, workouts } = useWorkouts();
// completed sessions
const completed = sessions?.filter(s => s.completedAt) || [];

// get workout name
const workoutName = id =>
  workouts.find(w => w.id === id)?.name || 'Workout';

// format helpers
const formatDate = date =>
  new Date(date).toLocaleDateString();

const formatTime = date =>
  new Date(date).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  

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

