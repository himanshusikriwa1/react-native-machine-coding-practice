import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface ThemePalette {
  background: string;
  surface: string;
  text: string;
  accent: string;
}

export const PALETTES: Record<ThemeMode, ThemePalette> = {
  light: { background: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', accent: '#2563EB' },
  dark: { background: '#0F172A', surface: '#1E293B', text: '#F8FAFC', accent: '#60A5FA' },
};

interface ThemeContextValue {
  mode: ThemeMode;
  palette: ThemePalette;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children, initialMode = 'light' }: { children: React.ReactNode; initialMode?: ThemeMode }) {
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const toggleTheme = useCallback(() => setMode((current) => (current === 'light' ? 'dark' : 'light')), []);

  // Memoise the value: a new object on every render would re-render every consumer.
  const value = useMemo(() => ({ mode, palette: PALETTES[mode], toggleTheme }), [mode, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useAppTheme must be used inside <ThemeProvider>');
  return context;
}
