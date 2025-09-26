import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const palette = {
  primary: '#6750A4',
  primaryDark: '#4F378B',
  secondary: '#7D5260',
  background: '#F6F7FB',
  surface: '#FFFFFF',
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',
  muted: '#9AA3AF',
  outline: '#E5E7EB',
} as const;

export const appTheme = {
  ...DefaultTheme,
  roundness: 14,
  colors: {
    ...DefaultTheme.colors,
    primary: palette.primary,
    secondary: palette.secondary,
    background: palette.background,
    surface: palette.surface,
    outline: palette.outline,
  },
} as const;

export type AppTheme = typeof appTheme;



