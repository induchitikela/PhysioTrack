import React from 'react';
import { StyleSheet, View } from 'react-native';

import { radius, themeFor } from '../utils/theme';

export function MiniBarChart({ values = [], scheme = 'light', height = 70 }) {
  const t = themeFor(scheme);
  const max = Math.max(1, ...values);

  return (
    <View style={[styles.wrap, { height }]}>
      {values.map((v, idx) => {
        const h = Math.max(4, (v / max) * height);
        return (
          <View
            key={`${idx}`}
            style={[
              styles.bar,
              {
                height: h,
                backgroundColor: t.primary,
                opacity: 0.2 + (idx / Math.max(1, values.length - 1)) * 0.8,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    paddingTop: 6,
  },
  bar: {
    flex: 1,
    borderRadius: radius.sm,
  },
});

