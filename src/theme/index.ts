import { MD3LightTheme, type MD3Theme } from 'react-native-paper';

export const theme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 3,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2563EB',
    onPrimary: '#FFFFFF',
    primaryContainer: '#E8EFFF',
    onPrimaryContainer: '#173B83',
    secondary: '#0F766E',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#DDF5EE',
    onSecondaryContainer: '#115E59',
    background: '#F4F7FB',
    surface: '#FFFFFF',
    surfaceVariant: '#EEF2F7',
    onBackground: '#172B4D',
    onSurface: '#172B4D',
    onSurfaceVariant: '#64748B',
    outline: '#DCE3ED',
    outlineVariant: '#EDF0F5',
    error: '#DC2626',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const difficultyColors = {
  Easy: { background: '#DCFCE7', text: '#166534' },
  Medium: { background: '#FEF3C7', text: '#92400E' },
  Hard: { background: '#FEE2E2', text: '#991B1B' },
} as const;
