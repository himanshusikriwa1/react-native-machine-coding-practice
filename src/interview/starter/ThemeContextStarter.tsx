/**
 * DRILL: Context API: theme switcher without prop drilling   (Easy · 20 min)
 * Grade it with:  npm run test:starter -- themeContext
 *
 * Export from THIS file:
 *   ThemeProvider: holds mode ('light' | 'dark') and toggleTheme
 *   useAppTheme(): returns { mode, palette, toggleTheme }; throws if used outside the provider
 *   default component: ThemeProvider wrapping a screen that shows
 *     - "Current theme: light|dark"
 *     - a button "Switch to dark mode" / "Switch to light mode" nested 2+ levels deep
 *     - root View testID "themed-screen" whose backgroundColor = palette.background
 * Use PALETTES below. No theme props may be passed between components.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type ThemeMode = 'light' | 'dark';

export const PALETTES = {
  light: { background: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', accent: '#2563EB' },
  dark: { background: '#0F172A', surface: '#1E293B', text: '#F8FAFC', accent: '#60A5FA' },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // TODO: createContext + state + memoised value
  return <>{children}</>;
}

export function useAppTheme(): { mode: ThemeMode; palette: typeof PALETTES.light; toggleTheme: () => void } {
  // TODO: useContext, and throw a helpful error outside the provider
  throw new Error('TODO: implement useAppTheme');
}

export default function ThemeContextStarter() {
  return (
    <View testID="themed-screen" style={styles.screen}>
      <Text>TODO: Current theme: light</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
});
