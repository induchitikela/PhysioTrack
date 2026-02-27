export const hospitals = [
  {
    id: 'hosp-1',
    name: 'City Ortho Care',
    address: '21 Healthway Road',
    doctors: [
      {
        id: 'doc-1',
        name: 'Dr. Maya Rao',
        specialization: 'Sports Physiotherapist',
        email: 'maya.rao@cityorthocare.com',
        password: 'doctor123',
      },
      {
        id: 'doc-2',
        name: 'Dr. Arjun Mehta',
        specialization: 'Orthopedic Surgeon',
        email: 'arjun.mehta@cityorthocare.com',
        password: 'doctor123',
      },
    ],
  },
];

export const patients = [
  {
    id: 'pat-1',
    name: 'Alex Johnson',
    phone: '+1 555 201 3322',
    email: 'alex.johnson@example.com',
    password: 'patient123',
    age: 32,
    doctorId: 'doc-1',
    hospitalId: 'hosp-1',
    heightCm: 178,
    weightKg: 74,
    injuries: ['Right ACL reconstruction', 'Patellar tendinopathy'],
    bloodGroup: 'O+',
    assignedWorkouts: ['w1', 'w2', 'w3'],
  },
  {
    id: 'pat-2',
    name: 'Priya Sharma',
    phone: '+1 555 889 1200',
    email: 'priya.sharma@example.com',
    password: 'patient123',
    age: 27,
    doctorId: 'doc-1',
    hospitalId: 'hosp-1',
    heightCm: 164,
    weightKg: 60,
    injuries: ['Rotator cuff strain'],
    bloodGroup: 'A+',
    assignedWorkouts: ['w1', 'w2'],
  },
];

export const doctors = hospitals.flatMap(h => h.doctors);

export const workouts = [
  {
    id: 'w1',
    name: 'Quad Sets',
    focus: 'Knee stability',
    reps: 12,
    sets: 3,
  },
  {
    id: 'w2',
    name: 'Straight Leg Raises',
    focus: 'Hip and knee control',
    reps: 10,
    sets: 3,
  },
  {
    id: 'w3',
    name: 'Mini Squats',
    focus: 'Functional strength',
    reps: 8,
    sets: 3,
  },
];


export const workoutSessions = [
  {
    id: 'session-1',
    patientId: 'pat-1',   // ⭐ ADD THIS
    workoutId: 'w1',
    startedAt: '2026-02-18T08:00:00.000Z',
    completedAt: '2026-02-18T08:12:00.000Z',
    durationSeconds: 720,
    reps: 36,
    accuracy: 0.71,
  },
  {
    id: 'session-2',
    patientId: 'pat-1',   // ⭐ ADD THIS
    workoutId: 'w2',
    startedAt: '2026-02-19T08:00:00.000Z',
    completedAt: '2026-02-19T08:10:00.000Z',
    durationSeconds: 600,
    reps: 30,
    accuracy: 0.9,
  },
  {
    id: 'session-3',
    patientId: 'pat-2',   // ⭐ Different patient example
    workoutId: 'w3',
    startedAt: '2026-02-21T08:00:00.000Z',
    completedAt: '2026-02-21T08:14:00.000Z',
    durationSeconds: 840,
    reps: 24,
    accuracy: 0.4,
  },
];

export const reminders = [
  {
    id: 'rem-1',
    patientId: 'pat-1',
    message: 'Morning knee stability session due',
    time: '08:00',
  },
  {
    id: 'rem-2',
    patientId: 'pat-1',
    message: 'Ice and stretch after long walks',
    time: '18:30',
  },
];

