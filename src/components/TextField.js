import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { radius, spacing, themeFor } from '../utils/theme';

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  scheme = 'light',
  keyboardType,
  secureTextEntry,
  autoCapitalize = 'none',
  error,
}) {
  const t = themeFor(scheme);

  return (
    <View style={styles.wrap}>
      {label ? (
        <Text style={[styles.label, { color: t.mutedText }]}>{label}</Text>
      ) : null}
      <View
        style={[
          styles.inputWrap,
          { backgroundColor: t.surface, borderColor: error ? t.danger : t.border },
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={t.mutedText}
          style={[styles.input, { color: t.text }]}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
      </View>
      {error ? <Text style={[styles.error, { color: t.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  inputWrap: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: 2,
  },
  input: {
    height: 44,
    fontSize: 14,
  },
  error: {
    fontSize: 12,
  },
});

