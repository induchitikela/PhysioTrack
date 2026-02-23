import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { themeFor } from '../utils/theme';

export function SectionHeader({ title, subtitle, scheme = 'light', right }) {
  const t = themeFor(scheme);
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={[styles.title, { color: t.text }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: t.mutedText }]}>{subtitle}</Text>
        ) : null}
      </View>
      {right ? <View style={styles.right}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: {
    flex: 1,
    gap: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
  },
});

