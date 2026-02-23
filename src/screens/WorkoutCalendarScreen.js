import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { CalendarMonth } from '../components/CalendarMonth';
import { getScheme, themeFor } from '../utils/theme';
import { toYMD } from '../utils/date';
import { useWorkouts } from '../context/WorkoutContext';

export function WorkoutCalendarScreen() {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { sessions } = useWorkouts();

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [monthIndex, setMonthIndex] = useState(now.getMonth());

  const completedSet = useMemo(() => {
    const set = new Set();
    sessions
      .filter(s => s.completedAt)
      .forEach(s => set.add(toYMD(new Date(s.completedAt))));
    return set;
  }, [sessions]);

  const onSelectDay = date => {
    const ymd = toYMD(date);
    const status = completedSet.has(ymd) ? 'Completed workout' : 'No workout';
    Alert.alert(ymd, status);
  };

  // Lightweight month navigation without extra components
  const monthTitle = new Date(year, monthIndex, 1).toLocaleString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const goPrev = () => {
    const d = new Date(year, monthIndex - 1, 1);
    setYear(d.getFullYear());
    setMonthIndex(d.getMonth());
  };

  const goNext = () => {
    const d = new Date(year, monthIndex + 1, 1);
    setYear(d.getFullYear());
    setMonthIndex(d.getMonth());
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.topRow}>
        <Text style={[styles.month, { color: t.text }]}>{monthTitle}</Text>
        <View style={styles.actions}>
          <Text style={[styles.link, { color: t.primary }]} onPress={goPrev}>
            Prev
          </Text>
          <Text style={[styles.link, { color: t.primary }]} onPress={goNext}>
            Next
          </Text>
        </View>
      </View>

      <CalendarMonth
        scheme={scheme}
        year={year}
        monthIndex={monthIndex}
        completedYmdSet={completedSet}
        onSelectDay={onSelectDay}
      />

      <Text style={[styles.legend, { color: t.mutedText }]}>
        Green days indicate completed workouts.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  month: {
    fontSize: 16,
    fontWeight: '900',
  },
  actions: {
    flexDirection: 'row',
    gap: 14,
  },
  link: {
    fontSize: 13,
    fontWeight: '800',
  },
  legend: {
    fontSize: 12,
    textAlign: 'center',
  },
});

