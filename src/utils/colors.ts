export type ColorSchemeName = 'light' | 'dark';

const light = {
  background: '#FFFFFF',
  surface: '#F6F7FB',
  text: '#0B1220',
  mutedText: '#5B677A',
  primary: '#2563EB',
  primaryText: '#FFFFFF',
  border: '#E3E7EF',
};

const dark = {
  background: '#0B1220',
  surface: '#121B2E',
  text: '#EAF0FF',
  mutedText: '#A8B3CC',
  primary: '#60A5FA',
  primaryText: '#0B1220',
  border: '#223252',
};

export const colors = { light, dark } as const;

