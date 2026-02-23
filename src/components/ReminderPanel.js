import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radius, themeFor } from '../utils/theme';

export function ReminderPanel({ scheme = 'light', title, items = [] }) {
  const t = themeFor(scheme);

  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: t.primarySoft, borderColor: t.border },
      ]}
    >
      <Text style={[styles.title, { color: t.primary }]}>{title}</Text>
      {items.length === 0 ? (
        <Text style={[styles.item, { color: t.mutedText }]}>
          No reminders for today.
        </Text>
      ) : (
        items.map(r => (
          <View key={r.id} style={styles.row}>
            <View style={[styles.dot, { backgroundColor: t.primary }]} />
            <Text style={[styles.item, { color: t.text }]}>
              {r.time} — {r.message}
            </Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: 14,
    gap: 8,
  },
  title: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginTop: 6,
  },
  item: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
});

