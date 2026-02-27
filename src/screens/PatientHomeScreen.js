import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { ReminderPanel } from '../components/ReminderPanel';
import { NavCard } from '../components/NavCard';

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
    const patientSessions = useMemo(() => {
  if (!selectedPatient) return [];

  return sessions
    .filter(
      s =>
        s.patientId === selectedPatient.id &&
        s.completedAt &&
        typeof s.accuracy === 'number'
    )
    .slice(-5); // show last 5 sessions only
}, [sessions, selectedPatient?.id]);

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
        {patientSessions.length === 0 && (
    <Text style={{ color: t.mutedText }}>
      No completed sessions yet.
    </Text>
  )}

  {patientSessions.map((session, index) => {
    const percent = Math.round((session.accuracy || 0) * 100);

    return (
      <View key={index} style={styles.performanceItem}>
        <Text style={[styles.dateText, { color: t.text }]}>
          {new Date(session.completedAt).toLocaleDateString()}
        </Text>

        <View style={styles.barBackground}>
          <View
            style={[
              styles.barFill,
              {
                width: `${percent}%`,
                backgroundColor: 
        percent >= 85
          ? t.success
          : percent >= 70
          ? t.warning
          : t.danger,
              },
            ]}
          />
        </View>

        <Text style={[styles.percentText, { color: t.mutedText }]}>
          {percent}%
        </Text>
      </View>
    );
  })}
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
  performanceItem: {
  marginBottom: 16,
},

dateText: {
  fontSize: 12,
  marginBottom: 4,
},

barBackground: {
  height: 10,
 backgroundColor:'#eee',
  borderRadius: 6,
  overflow: 'hidden',
},

barFill: {
  height: 10,
  borderRadius: 6,
},

percentText: {
  fontSize: 11,
  marginTop: 4,
},
});

