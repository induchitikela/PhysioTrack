import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { getScheme, themeFor } from '../utils/theme';
import { usePatient } from '../context/PatientContext';
import { useWorkouts } from '../context/WorkoutContext';

export function WorkoutsListScreen({ navigation }) {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { selectedPatient } = usePatient();
  const { workouts, startSession } = useWorkouts();

  const assigned = useMemo(() => {
    const ids = new Set(selectedPatient?.assignedWorkouts || []);
    return workouts.filter(w => ids.has(w.id));
  }, [selectedPatient?.assignedWorkouts, workouts]);

  const handleStart = workoutId => {
    const session = startSession(workoutId);
    navigation.navigate('WorkoutSession', { sessionId: session.id });
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <Text style={[styles.subtitle, { color: t.mutedText }]}>
        Assigned to {selectedPatient?.name}
      </Text>

      <FlatList
        data={assigned}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card scheme={scheme} style={styles.item}>
            <View style={styles.row}>
              <View style={styles.left}>
                <Text style={[styles.title, { color: t.text }]}>{item.name}</Text>
                <Text style={[styles.meta, { color: t.mutedText }]}>
                  {item.sets} sets • {item.reps} reps • {item.focus}
                </Text>
              </View>
              <PrimaryButton
                scheme={scheme}
                title="Start"
                onPress={() => handleStart(item.id)}
                style={styles.btn}
              />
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
  subtitle: {
    fontSize: 12,
  },
  list: {
    gap: 12,
  },
  item: {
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
  title: {
    fontSize: 15,
    fontWeight: '900',
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
  },
  btn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
});

