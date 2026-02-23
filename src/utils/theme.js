import { Appearance } from 'react-native';

export const palette = {
  light: {
    background: '#FFFFFF',
    surface: '#F6F8FC',
    card: '#FFFFFF',
    text: '#0B1220',
    mutedText: '#5B677A',
    primary: '#2B6EF6',
    primarySoft: '#E8F0FF',
    primaryText: '#FFFFFF',
    success: '#16A34A',
    warning: '#F59E0B',
    danger: '#EF4444',
    border: '#E3E7EF',
  },
  dark: {
    background: '#0B1220',
    surface: '#121B2E',
    card: '#121B2E',
    text: '#EAF0FF',
    mutedText: '#A8B3CC',
    primary: '#60A5FA',
    primarySoft: '#0F2544',
    primaryText: '#0B1220',
    success: '#22C55E',
    warning: '#FBBF24',
    danger: '#F87171',
    border: '#223252',
  },
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
};

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
};

export function getScheme() {
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
}

export function themeFor(scheme) {
  return palette[scheme === 'dark' ? 'dark' : 'light'];
}

