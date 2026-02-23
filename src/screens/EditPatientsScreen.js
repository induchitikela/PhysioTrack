import React, { useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { TextField } from '../components/TextField';
import { getScheme, themeFor } from '../utils/theme';
import { usePatient } from '../context/PatientContext';
import { useWorkouts } from '../context/WorkoutContext';

export function EditPatientsScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const {
    patients,
    selectedPatientId,
    setSelectedPatientId,
    selectedPatient,
    updatePatientWorkouts,
    addReminder,
  } =
    usePatient();
  const { workouts } = useWorkouts();

  const [reminderText, setReminderText] = useState('');

  const assignedSet = useMemo(() => new Set(selectedPatient?.assignedWorkouts || []), [selectedPatient]);

  const toggleWorkout = workoutId => {
    const next = new Set(assignedSet);
    if (next.has(workoutId)) next.delete(workoutId);
    else next.add(workoutId);
    updatePatientWorkouts(selectedPatient.id, Array.from(next));
  };

  const saveReminder = () => {
    if (!reminderText.trim()) {
      Alert.alert('Validation', 'Enter a reminder message.');
      return;
    }
    // Mock-only: stored in Context state.
    addReminder(selectedPatient.id, reminderText.trim(), '18:00');
    Alert.alert('Reminder set', 'It will show on the patient Home screen.');
    setReminderText('');
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme} style={styles.card}>
        <SectionHeader
          scheme={scheme}
          title="Edit patients"
          subtitle="Assign workouts and set reminders"
        />
        <Text style={[styles.label, { color: t.mutedText }]}>Selected patient</Text>
        <View style={styles.pickerRow}>
          <FlatList
            data={patients}
            horizontal
            keyExtractor={p => p.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
            renderItem={({ item }) => {
              const active = item.id === selectedPatientId;
              return (
                <Text
                  onPress={() => setSelectedPatientId(item.id)}
                  style={[
                    styles.chip,
                    {
                      color: active ? t.primaryText : t.primary,
                      backgroundColor: active ? t.primary : t.primarySoft,
                      borderColor: t.border,
                    },
                  ]}
                >
                  {item.name.split(' ')[0]}
                </Text>
              );
            }}
          />
        </View>
      </Card>

      <Card scheme={scheme} style={styles.card}>
        <SectionHeader scheme={scheme} title="Modify workouts" subtitle="Tap to assign/unassign" />
        <FlatList
          data={workouts}
          keyExtractor={w => w.id}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const active = assignedSet.has(item.id);
            return (
              <Text
                onPress={() => toggleWorkout(item.id)}
                style={[
                  styles.workoutRow,
                  {
                    color: active ? t.primaryText : t.text,
                    backgroundColor: active ? t.primary : t.surface,
                    borderColor: t.border,
                  },
                ]}
              >
                {item.name} • {item.sets}x{item.reps}
              </Text>
            );
          }}
        />
      </Card>

      <Card scheme={scheme} style={styles.card}>
        <SectionHeader scheme={scheme} title="Set reminders" subtitle="Mock reminder system" />
        <TextField
          scheme={scheme}
          label="Reminder message"
          value={reminderText}
          onChangeText={setReminderText}
          placeholder="e.g., Evening stretch at 6:30 PM"
        />
        <PrimaryButton scheme={scheme} title="Save reminder" onPress={saveReminder} />
        <Text style={[styles.note, { color: t.mutedText }]}>
          Note: reminders are mocked (in-memory).
        </Text>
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
  label: {
    fontSize: 12,
    fontWeight: '800',
  },
  pickerRow: {},
  chips: {
    gap: 10,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    fontSize: 12,
    fontWeight: '900',
    overflow: 'hidden',
  },
  list: {
    gap: 10,
  },
  workoutRow: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    fontSize: 12,
    fontWeight: '900',
    overflow: 'hidden',
  },
  note: {
    fontSize: 11,
    textAlign: 'center',
  },
});

