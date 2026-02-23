import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radius, themeFor } from '../utils/theme';

const glyphs = {
  Home: 'H',
  Progress: 'P',
  Resume: 'R',
  Profile: 'U',
};

export function TabBarIcon({ label, focused }) {
  const scheme = 'light';
  const t = themeFor(scheme);
  const bg = focused ? t.primary : t.surface;
  const fg = focused ? t.primaryText : t.mutedText;
  const glyph = glyphs[label] || label.slice(0, 1).toUpperCase();

  return (
    <View style={[styles.bubble, { backgroundColor: bg, borderColor: t.border }]}>
      <Text style={[styles.text, { color: fg }]}>{glyph}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    width: 30,
    height: 30,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 12,
    fontWeight: '900',
  },
});

