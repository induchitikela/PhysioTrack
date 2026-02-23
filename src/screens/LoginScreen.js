import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextField } from '../components/TextField';
import { getScheme, themeFor } from '../utils/theme';
import { isValidEmail, minLength, required } from '../utils/validators';
import { useAuth } from '../context/AuthContext';
import { doctors, patients } from '../data/mockData';

export function LoginScreen({ navigation }) {
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { loginAsPatient, loginAsDoctor } = useAuth();

  const [role, setRole] = useState('patient'); // 'patient' | 'doctor'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const demoHint = useMemo(() => {
    const p = patients[0];
    const d = doctors[0];
    return {
      patient: `${p.email} / ${p.password}`,
      doctor: `${d.email} / ${d.password}`,
    };
  }, []);

  const validate = () => {
    const next = {};
    if (!required(email)) next.email = 'Email is required';
    else if (!isValidEmail(email)) next.email = 'Enter a valid email';

    if (!required(password)) next.password = 'Password is required';
    else if (!minLength(password, 4)) next.password = 'Min 4 characters';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;

    if (role === 'patient') {
      const user = patients.find(p => p.email.toLowerCase() === email.trim().toLowerCase());
      if (!user || user.password !== password) {
        Alert.alert('Login failed', 'Invalid patient credentials.');
        return;
      }
      loginAsPatient(user.id);
      navigation.replace('PatientTabs');
      return;
    }

    const user = doctors.find(d => d.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || user.password !== password) {
      Alert.alert('Login failed', 'Invalid doctor credentials.');
      return;
    }
    loginAsDoctor(user.id);
    navigation.replace('DoctorStack');
  };

  return (
    <Screen scroll={false} contentContainerStyle={styles.center}>
      <View style={styles.header}>
        <Text style={[styles.appTitle, { color: t.text }]}>PhysioTrack</Text>
        <Text style={[styles.subtitle, { color: t.mutedText }]}>
          Sign in to continue as Patient or Doctor.
        </Text>
      </View>

      <Card scheme={scheme} style={styles.card}>
        <Text style={[styles.label, { color: t.mutedText }]}>Role</Text>
        <View style={styles.roleRow}>
          <PrimaryButton
            scheme={scheme}
            title="Patient"
            variant={role === 'patient' ? 'primary' : 'secondary'}
            onPress={() => setRole('patient')}
            style={styles.roleBtn}
          />
          <PrimaryButton
            scheme={scheme}
            title="Doctor"
            variant={role === 'doctor' ? 'primary' : 'secondary'}
            onPress={() => setRole('doctor')}
            style={styles.roleBtn}
          />
        </View>

        <View style={styles.form}>
          <TextField
            scheme={scheme}
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder={role === 'patient' ? patients[0].email : doctors[0].email}
            keyboardType="email-address"
            error={errors.email}
          />
          <TextField
            scheme={scheme}
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder={role === 'patient' ? patients[0].password : doctors[0].password}
            secureTextEntry
            error={errors.password}
          />

          <PrimaryButton scheme={scheme} title="Login" onPress={handleLogin} />
          <Text style={[styles.hint, { color: t.mutedText }]}>
            Demo: {role === 'patient' ? demoHint.patient : demoHint.doctor}
          </Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 18,
  },
  header: {
    gap: 6,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  card: {
    gap: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  roleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  roleBtn: {
    flex: 1,
  },
  form: {
    gap: 12,
    paddingTop: 4,
  },
  hint: {
    fontSize: 11,
    textAlign: 'center',
  },
});

