export function averageAccuracy(sessions) {
  const completed = sessions.filter(s => s.completedAt && typeof s.accuracy === 'number');
  if (completed.length === 0) return 0;
  const sum = completed.reduce((acc, s) => acc + s.accuracy, 0);
  return sum / completed.length;
}

export function accuracyByWorkout(sessions, workouts) {
  const map = new Map();
  sessions
    .filter(s => s.completedAt && typeof s.accuracy === 'number')
    .forEach(s => {
      const item = map.get(s.workoutId) || { count: 0, sum: 0 };
      item.count += 1;
      item.sum += s.accuracy;
      map.set(s.workoutId, item);
    });

  return workouts.map(w => {
    const item = map.get(w.id);
    const avg = item ? item.sum / item.count : 0;
    return { workout: w, accuracy: avg, sessions: item ? item.count : 0 };
  });
}

