import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { getScheme, themeFor } from '../utils/theme';
import { usePatient } from '../context/PatientContext';

export function PatientProfileScreen() {
  const scheme = getScheme();
  const { selectedPatient, patientDoctor, hospitals } = usePatient();

  const hospital = useMemo(
    () => hospitals.find(h => h.id === selectedPatient?.hospitalId) || null,
    [hospitals, selectedPatient?.hospitalId],
  );

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme}>
        <SectionHeader
          scheme={scheme}
          title={selectedPatient?.name || 'Patient'}
          subtitle="Profile"
        />
        <InfoRow scheme={scheme} label="Phone" value={selectedPatient?.phone} />
        <InfoRow scheme={scheme} label="Email" value={selectedPatient?.email} />
        <InfoRow scheme={scheme} label="Age" value={String(selectedPatient?.age ?? '')} />
      </Card>

      <Card scheme={scheme}>
        <SectionHeader scheme={scheme} title="Medical info" subtitle="From mock database" />
        <InfoRow scheme={scheme} label="Doctor" value={patientDoctor?.name} />
        <InfoRow scheme={scheme} label="Hospital" value={hospital?.name} />
        <InfoRow
          scheme={scheme}
          label="Injuries"
          value={(selectedPatient?.injuries || []).join(', ')}
          multiline
        />
      </Card>
    </Screen>
  );
}

function InfoRow({ scheme, label, value, multiline }) {
  const t = themeFor(scheme);
  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: t.mutedText }]}>{label}</Text>
      <Text style={[styles.value, { color: t.text }]} numberOfLines={multiline ? 0 : 1}>
        {value || '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  row: {
    paddingTop: 10,
    gap: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  label: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  value: {
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
  },
});

