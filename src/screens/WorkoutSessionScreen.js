import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Modal, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { getScheme, themeFor } from '../utils/theme';
import { useWorkouts } from '../context/WorkoutContext';

function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function WorkoutSessionScreen({ navigation, route }) {
  const { sessionId } = route.params || {};
  const scheme = getScheme();
  const t = themeFor(scheme);
  const { sessions, workouts, updateSession, completeSession } = useWorkouts();

  const session = useMemo(
    () => sessions.find(s => s.id === sessionId),
    [sessions, sessionId],
  );
  const workout = useMemo(
    () => workouts.find(w => w.id === session?.workoutId),
    [workouts, session?.workoutId],
  );

 
  const [isRunning, setIsRunning] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [reps, setReps] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [accuracyScore, setAccuracyScore] = useState(0);
  const tickRef = useRef(null);

  useEffect(() => {
    // Restore in-memory values if we navigated back
    if (session) {
      setElapsed(session.durationSeconds || 0);
      setReps(session.reps || 0);
    }
  }, [sessionId, session]);

  useEffect(() => {
    if (!isRunning) return;
    tickRef.current = setInterval(() => setElapsed(s => s + 1), 1000);
    return () => clearInterval(tickRef.current);
  }, [isRunning]);

  //useEffect(() => {
   // if (!sessionId) return;
    //updateSession(sessionId, { durationSeconds: elapsed, reps });
  //}, [elapsed, reps, sessionId, updateSession]);

  const handleComplete = () => {
    const accuracy = Math.max(0.5, Math.min(0.98, 0.7 + Math.random() * 0.25));
    completeSession(sessionId, {
      durationSeconds: elapsed,
      reps,
      accuracy,
    });
    Alert.alert('Session completed', 'Great work! Your progress has been updated.', [
      { text: 'View Progress', onPress: () => navigation.navigate('Progress') },
      { text: 'OK' },
    ]);
  };

const generateFeedback = () => {
  // temporary mock accuracy
  const accuracy = Math.random() * (0.95 - 0.65) + 0.65;

  let feedback = '';

  if (accuracy > 0.85) {
    feedback =
      'Excellent posture! Your movement alignment was correct. Maintain this consistency.';
  } else if (accuracy > 0.7) {
    feedback =
      'Good effort. Try keeping your knees aligned and control your movement speed.';
  } else {
    feedback =
      'Your posture needs improvement. Keep your back straight and avoid inward knee movement.';
  }

  setAccuracyScore(accuracy);
  setFeedbackText(feedback);
};

  return (
    <Screen contentContainerStyle={styles.content}>
      <SectionHeader
        scheme={scheme}
        title={workout?.name || 'Workout Session'}
        subtitle={workout ? `${workout.sets} sets • ${workout.reps} reps` : '—'}
      />

      <View style={styles.split}>
        <Card scheme={scheme} style={styles.half}>
          <Text style={[styles.placeholderTitle, { color: t.text }]}>Video</Text>
          <View style={[styles.placeholderBox, { borderColor: t.border }]}>
            <Text style={[styles.placeholderText, { color: t.mutedText }]}>
              Workout video placeholder
            </Text>
          </View>
        </Card>

        <Card scheme={scheme} style={styles.half}>
          <Text style={[styles.placeholderTitle, { color: t.text }]}>Camera</Text>
          <View style={[styles.placeholderBox, { borderColor: t.border }]}>
            <Text style={[styles.placeholderText, { color: t.mutedText }]}>
              Camera placeholder
            </Text>
          </View>
        </Card>
      </View>

      <Card scheme={scheme} style={styles.metrics}>
        <View style={styles.metricRow}>
          <View style={styles.metric}>
            <Text style={[styles.metricLabel, { color: t.mutedText }]}>Timer</Text>
            <Text style={[styles.metricValue, { color: t.text }]}>
              {formatTimer(elapsed)}
            </Text>
          </View>
          <View style={styles.metric}>
            <Text style={[styles.metricLabel, { color: t.mutedText }]}>
              Repetitions
            </Text>
            <Text style={[styles.metricValue, { color: t.text }]}>{reps}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <PrimaryButton
            scheme={scheme}
            title={isRunning ? 'Pause' : 'Resume'}
            variant="secondary"
            onPress={() => setIsRunning(r => !r)}
            style={styles.controlBtn}
          />
          <PrimaryButton
            scheme={scheme}
            title="+ Rep"
            onPress={() => setReps(r => r + 1)}
            style={styles.controlBtn}
          />
          <PrimaryButton
            scheme={scheme}
            title="- Rep"
            variant="secondary"
            onPress={() => setReps(r => Math.max(0, r - 1))}
            style={styles.controlBtn}
          />
        </View>
      </Card>

      <PrimaryButton scheme={scheme} title="Complete" onPress={() => {
    generateFeedback();
    setShowFeedback(true);
  }} />

      <Modal visible={showFeedback} transparent animationType="fade">
  <View style={styles.modalOverlay}>
    <View style={styles.modalCard}>
      <Text style={styles.modalTitle}>Workout Feedback</Text>

      <Text style={styles.modalAccuracy}>
        Accuracy: {Math.round(accuracyScore * 100)}%
      </Text>

      <Text style={styles.modalText}>{feedbackText}</Text>

      <PrimaryButton
        title="Done"
        onPress={() => {
          setShowFeedback(false);
          navigation.navigate('PatientTabs');
        }}
      />
    </View>
  </View>
</Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  split: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
    gap: 10,
  },
  placeholderTitle: {
    fontSize: 13,
    fontWeight: '900',
  },
  placeholderBox: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 14,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 12,
  },
  metrics: {
    gap: 12,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metric: {
    flex: 1,
    gap: 4,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '800',
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '900',
  },
  controls: {
    flexDirection: 'row',
    gap: 10,
  },
  controlBtn: {
    flex: 1,
    paddingVertical: 10,
  },
  modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},

modalCard: {
  width: '85%',
  backgroundColor: '#fff',
  padding: 20,
  borderRadius: 16,
},

modalTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 10,
},

modalAccuracy: {
  fontSize: 16,
  marginBottom: 10,
},

modalText: {
  fontSize: 14,
  marginBottom: 20,
},
});

