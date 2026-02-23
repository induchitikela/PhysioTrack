import React from 'react';
import { StyleSheet, View } from 'react-native';

import { radius, shadow, themeFor } from '../utils/theme';

export function Card({ scheme = 'light', style, children }) {
  const t = themeFor(scheme);
  return (
    <View
      style={[
        styles.base,
        shadow.card,
        { backgroundColor: t.card, borderColor: t.border },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: 14,
  },
});

