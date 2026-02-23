import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getMonthMatrix, toYMD } from '../utils/date';
import { radius, themeFor } from '../utils/theme';

const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function CalendarMonth({
  scheme = 'light',
  year,
  monthIndex,
  completedYmdSet,
  onSelectDay,
}) {
  const t = themeFor(scheme);
  const matrix = useMemo(() => getMonthMatrix(year, monthIndex), [year, monthIndex]);
  const monthName = useMemo(() => {
    const d = new Date(year, monthIndex, 1);
    return d.toLocaleString(undefined, { month: 'long', year: 'numeric' });
  }, [year, monthIndex]);

  return (
    <View style={[styles.wrap, { borderColor: t.border, backgroundColor: t.card }]}>
      <Text style={[styles.monthTitle, { color: t.text }]}>{monthName}</Text>
      <View style={styles.headerRow}>
        {weekDays.map(w => (
          <Text key={w} style={[styles.weekday, { color: t.mutedText }]}>
            {w}
          </Text>
        ))}
      </View>
      {matrix.map((row, rowIdx) => (
        <View key={`row-${rowIdx}`} style={styles.row}>
          {row.map(d => {
            const ymd = toYMD(d);
            const isCompleted = completedYmdSet?.has(ymd);
            const isThisMonth = d.getMonth() === monthIndex;

            return (
              <Pressable
                key={ymd}
                onPress={() => onSelectDay?.(d)}
                style={({ pressed }) => [
                  styles.cell,
                  {
                    backgroundColor: isCompleted ? t.success : 'transparent',
                    opacity: isThisMonth ? (pressed ? 0.7 : 1) : 0.35,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    { color: isCompleted ? '#FFFFFF' : t.text },
                  ]}
                >
                  {d.getDate()}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: 12,
    gap: 10,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  headerRow: {
    flexDirection: 'row',
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    aspectRatio: 1,
    margin: 3,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '800',
  },
});

