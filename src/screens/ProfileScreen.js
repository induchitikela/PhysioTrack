import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { PrimaryButton } from '../components/PrimaryButton';
import { getScheme, themeFor } from '../utils/theme';
import { useAuth } from '../context/AuthContext';
import { usePatient } from '../context/PatientContext';

export function ProfileScreen({ navigation }) {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { logout } = useAuth();
  const { selectedPatient, patientDoctor, hospitals } = usePatient();

  const hospital = useMemo(() => {
    return hospitals.find(h => h.id === selectedPatient?.hospitalId) || null;
  }, [hospitals, selectedPatient?.hospitalId]);

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme}>
        <SectionHeader
          scheme={scheme}
          title="Personal info"
          subtitle="Patient profile"
        />
        <InfoRow scheme={scheme} label="Name" value={selectedPatient?.name} />
        <InfoRow scheme={scheme} label="Phone" value={selectedPatient?.phone} />
        <InfoRow scheme={scheme} label="Email" value={selectedPatient?.email} />
        <InfoRow scheme={scheme} label="Age" value={String(selectedPatient?.age ?? '')} />
      </Card>

      <Card scheme={scheme}>
        <SectionHeader
          scheme={scheme}
          title="Medical info"
          subtitle="Mock hospital database"
        />
        <InfoRow scheme={scheme} label="Doctor" value={patientDoctor?.name} />
        <InfoRow scheme={scheme} label="Hospital" value={hospital?.name} />
        <InfoRow
          scheme={scheme}
          label="Height"
          value={
            selectedPatient?.heightCm ? `${selectedPatient.heightCm} cm` : ''
          }
        />
        <InfoRow
          scheme={scheme}
          label="Weight"
          value={
            selectedPatient?.weightKg ? `${selectedPatient.weightKg} kg` : ''
          }
        />
        <InfoRow
          scheme={scheme}
          label="Blood group"
          value={selectedPatient?.bloodGroup}
        />
        <InfoRow
          scheme={scheme}
          label="Injuries"
          value={(selectedPatient?.injuries || []).join(', ')}
          multiline
        />
      </Card>

      <PrimaryButton
        scheme={scheme}
        title="Logout"
        variant="secondary"
        onPress={handleLogout}
      />
      <Text style={[styles.note, { color: t.mutedText }]}>
        Data is mocked locally (no network).
      </Text>
    </Screen>
  );
}

function InfoRow({ scheme, label, value, multiline }) {
  const t = themeFor(scheme);
  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: t.mutedText }]}>{label}</Text>
      <Text
        style={[styles.value, { color: t.text }]}
        numberOfLines={multiline ? 0 : 1}
      >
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
  note: {
    fontSize: 11,
    textAlign: 'center',
  },
});

