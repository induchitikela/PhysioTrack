export function isValidEmail(email) {
  if (!email) return false;
  const trimmed = String(email).trim();
  // Simple pragmatic email check for demo (not RFC-perfect).
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function required(value) {
  return String(value || '').trim().length > 0;
}

export function minLength(value, len) {
  return String(value || '').trim().length >= len;
}

