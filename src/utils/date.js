export function formatDate(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (!d || Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString();
}

export function formatTime(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (!d || Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function toYMD(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getMonthMatrix(year, monthIndex) {
  // Returns 6x7 matrix of Date objects (including leading/trailing days)
  const first = new Date(year, monthIndex, 1);
  const firstWeekday = first.getDay(); // 0=Sun
  const start = new Date(year, monthIndex, 1 - firstWeekday);

  const matrix = [];
  for (let week = 0; week < 6; week++) {
    const row = [];
    for (let day = 0; day < 7; day++) {
      const cell = new Date(start);
      cell.setDate(start.getDate() + week * 7 + day);
      row.push(cell);
    }
    matrix.push(row);
  }
  return matrix;
}

