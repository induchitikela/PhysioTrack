import { hospitals } from '../data/mockData';
import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { getScheme, themeFor } from '../utils/theme';
import { useAuth } from '../context/AuthContext';
import { usePatient } from '../context/PatientContext';

export function DoctorDashboardScreen({ navigation }) {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { user: doctor, logout } = useAuth();
  const { patients, setSelectedPatientId } = usePatient();

  const hospitalMap = useMemo(() => {
  const map = {};
  hospitals.forEach(h => {
    map[h.id] = h.name;
  });
  return map;
}, []);

  const myPatients = useMemo(() => {
    if (!doctor?.id) return patients;
    return patients.filter(p => p.doctorId === doctor.id);
  }, [patients, doctor?.id]);

  const viewProfile = patientId => {
    setSelectedPatientId(patientId);
    navigation.navigate('DoctorPatientProfile');
  };

  const viewProgress = patientId => {
    setSelectedPatientId(patientId);
    navigation.navigate('DoctorPatientProgress');
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <Card scheme={scheme} style={styles.headerCard}>
        <SectionHeader
          scheme={scheme}
          title={doctor?.name || 'Doctor'}
          subtitle="Dashboard"
          right={
            <Text
              style={[styles.link, { color: t.primary }]}
              onPress={() => {
                logout();
                navigation.replace('Login');
              }}
            >
              Logout
            </Text>
          }
        />
        <PrimaryButton
          scheme={scheme}
          title="Edit patients"
          variant="secondary"
          onPress={() => navigation.navigate('EditPatients')}
        />
      </Card>

      <Card scheme={scheme}>
        <SectionHeader
          scheme={scheme}
          title="Patients"
          subtitle={`${myPatients.length} assigned`}
        />
        <FlatList
          data={myPatients}
          keyExtractor={p => p.id}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.patientRow}>
              <View style={styles.patientLeft}>
                <Text style={[styles.patientName, { color: t.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.patientHospital, { color: t.mutedText }]}>
                  Hospital:{hospitalMap[item.hospitalId] || 'Unknown Hospital'}
                </Text>
                <Text style={[styles.patientMeta, { color: t.mutedText }]}>
                  {item.injuries?.[0] || '—'}
                </Text>
              </View>
              <View style={styles.patientActions}>
                <Text
                  style={[styles.actionLink, { color: t.primary }]}
                  onPress={() => viewProfile(item.id)}
                >
                  Profile
                </Text>
                <Text
                  style={[styles.actionLink, { color: t.primary }]}
                  onPress={() => viewProgress(item.id)}
                >
                  Progress
                </Text>
              </View>
            </View>
          )}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  headerCard: {
    gap: 12,
  },
  link: {
    fontSize: 12,
    fontWeight: '900',
  },
  list: {
    paddingTop: 10,
    gap: 10,
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  patientLeft: {
    flex: 1,
    gap: 2,
  },
  patientName: {
    fontSize: 13,
    fontWeight: '900',
  },
  patientHospital: {
  fontSize: 11,
  fontWeight: '700',
  paddingVertical: 2,
},
  patientMeta: {
    fontSize: 11,
  },
  patientActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionLink: {
    fontSize: 12,
    fontWeight: '900',
  },
});

