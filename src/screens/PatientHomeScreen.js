import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { ReminderPanel } from '../components/ReminderPanel';
import { NavCard } from '../components/NavCard';
import { MiniBarChart } from '../components/MiniBarChart';
import { getScheme, themeFor } from '../utils/theme';
import { usePatient } from '../context/PatientContext';
import { useWorkouts } from '../context/WorkoutContext';

export function PatientHomeScreen({ navigation }) {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { selectedPatient, patientDoctor, getRemindersForPatient } = usePatient();
  const { sessions } = useWorkouts();

  const patientReminders = useMemo(
    () => getRemindersForPatient(selectedPatient?.id),
    [selectedPatient?.id, getRemindersForPatient],
  );

  const lastValues = useMemo(() => {
    const completed = sessions
      .filter(s => s.completedAt && typeof s.accuracy === 'number')
      .slice(0, 8)
      .reverse();
    return completed.map(s => Math.round((s.accuracy || 0) * 100));
  }, [sessions]);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.title, { color: t.text }]}>Welcome</Text>
        <Text style={[styles.subtitle, { color: t.mutedText }]}>
          {selectedPatient?.name} • {patientDoctor?.name || 'Doctor'}
        </Text>
      </View>

      <ReminderPanel
        scheme={scheme}
        title="Reminders"
        items={patientReminders}
      />

      <View style={styles.navGrid}>
        <NavCard
          scheme={scheme}
          title="Workouts"
          subtitle="Start your activity"
          onPress={() => navigation.navigate('WorkoutsList')}
        />
        <NavCard
          scheme={scheme}
          title="Workout History"
          subtitle="See completed sessions"
          onPress={() => navigation.navigate('WorkoutHistory')}
        />
        <NavCard
          scheme={scheme}
          title="Workout Calendar"
          subtitle="Monthly overview"
          onPress={() => navigation.navigate('WorkoutCalendar')}
        />
      </View>

      <Card scheme={scheme}>
        <SectionHeader
          scheme={scheme}
          title="Performance"
          subtitle="Recent accuracy trend"
        />
        <MiniBarChart scheme={scheme} values={lastValues} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
  },
  navGrid: {
    gap: 12,
  },
});

