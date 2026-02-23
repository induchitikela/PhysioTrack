import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { radius, spacing, themeFor } from '../utils/theme';

export function PrimaryButton({
  title,
  onPress,
  scheme = 'light',
  disabled = false,
  variant = 'primary', // 'primary' | 'secondary'
  style,
}) {
  const t = themeFor(scheme);
  const isSecondary = variant === 'secondary';

  const backgroundColor = isSecondary ? t.primarySoft : t.primary;
  const textColor = isSecondary ? t.primary : t.primaryText || '#fff';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor,
          opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});

