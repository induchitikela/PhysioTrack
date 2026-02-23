import React from 'react';
import { Alert, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../components/ActionButton';
import { colors, type ColorSchemeName } from '../utils/colors';

export function HomeScreen() {
  const scheme: ColorSchemeName = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.safeArea, { backgroundColor: palette.background }]}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>
            PhysioTrack
          </Text>
          <Text style={[styles.subtitle, { color: palette.mutedText }]}>
            Simple tracking for your rehab routine.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>
            Today
          </Text>
          <View style={styles.cards}>
            <ActionButton
              scheme={scheme}
              title="Start a session"
              subtitle="Log pain, sets, reps, and notes"
              onPress={() => Alert.alert('Coming soon', 'Session logging is next.')}
            />
            <ActionButton
              scheme={scheme}
              title="Exercises"
              subtitle="Build your program and presets"
              onPress={() =>
                Alert.alert('Coming soon', 'Exercise library is next.')
              }
            />
            <ActionButton
              scheme={scheme}
              title="Progress"
              subtitle="See streaks and trends over time"
              onPress={() => Alert.alert('Coming soon', 'Progress charts are next.')}
            />
          </View>
        </View>

        <View
          style={[
            styles.footer,
            { borderTopColor: palette.border, backgroundColor: palette.background },
          ]}
        >
          <Text style={[styles.footerText, { color: palette.mutedText }]}>
            Tip: keep it consistent—short daily sessions beat occasional long ones.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    paddingVertical: 12,
    gap: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    flex: 1,
    gap: 10,
    paddingTop: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  cards: {
    gap: 12,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingVertical: 12,
  },
  footerText: {
    fontSize: 12,
    lineHeight: 16,
  },
});

