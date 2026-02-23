import React from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';

import { getScheme, spacing, themeFor } from '../utils/theme';

export function Screen({
  children,
  style,
  contentContainerStyle,
  scroll = true,
  scheme,
}) {
  const activeScheme = scheme || getScheme();
  const t = themeFor(activeScheme);

  const barStyle = activeScheme === 'dark' ? 'light-content' : 'dark-content';

  if (!scroll) {
    return (
      <View style={[styles.root, { backgroundColor: t.background }, style]}>
        <StatusBar barStyle={barStyle} />
        <View style={[styles.content, contentContainerStyle]}>{children}</View>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: t.background }, style]}>
      <StatusBar barStyle={barStyle} />
      <ScrollView
        contentContainerStyle={[styles.content, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: 28,
  },
});

