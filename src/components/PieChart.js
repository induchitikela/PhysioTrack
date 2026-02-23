import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radius, themeFor } from '../utils/theme';

// Two-slice "pie" (donut) using a circular progress technique without external libs.
export function PieChart({
  value = 0, // 0..1
  scheme = 'light',
  size = 130,
  label,
}) {
  const t = themeFor(scheme);
  const clamped = Math.max(0, Math.min(1, value));
  const deg = clamped * 360;

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: t.surface,
            borderColor: t.border,
          },
        ]}
      >
        <View style={[styles.halfWrap, { width: size / 2, height: size }]}>
          <View
            style={[
              styles.half,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: t.primary,
                transform: [{ rotateZ: `${Math.min(180, deg)}deg` }],
              },
            ]}
          />
        </View>

        {deg > 180 ? (
          <View style={[styles.halfWrap, { width: size / 2, height: size }]}>
            <View
              style={[
                styles.half,
                {
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  backgroundColor: t.primary,
                  transform: [{ rotateZ: `${deg - 180}deg` }],
                },
              ]}
            />
          </View>
        ) : null}

        <View
          style={[
            styles.center,
            {
              width: size * 0.68,
              height: size * 0.68,
              borderRadius: (size * 0.68) / 2,
              backgroundColor: t.background,
              borderColor: t.border,
            },
          ]}
        >
          <Text style={[styles.value, { color: t.text }]}>
            {Math.round(clamped * 100)}%
          </Text>
          {label ? (
            <Text style={[styles.label, { color: t.mutedText }]}>{label}</Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  halfWrap: {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'hidden',
  },
  half: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.xl,
    gap: 2,
  },
  value: {
    fontSize: 22,
    fontWeight: '900',
  },
  label: {
    fontSize: 11,
  },
});

