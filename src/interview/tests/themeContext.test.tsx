import { fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation } from '../../test-utils/render';
import * as solution from '../solutions/theme-context/ThemeContext';
import ThemeContextSolution from '../solutions/theme-context/ThemeContextSolution';
import * as starter from '../starter/ThemeContextStarter';
import ThemeContextStarter from '../starter/ThemeContextStarter';

const ThemeScreen = pickImplementation(ThemeContextSolution, ThemeContextStarter);
const { useAppTheme, PALETTES } = pickImplementation(
  { useAppTheme: solution.useAppTheme, PALETTES: solution.PALETTES },
  { useAppTheme: starter.useAppTheme, PALETTES: starter.PALETTES },
);

describe('Drill: Theme context', () => {
  it('toggles the theme for deeply nested consumers', async () => {
    await render(<ThemeScreen />);
    expect(screen.getByText('Current theme: light')).toBeOnTheScreen();
    expect(screen.getByTestId('themed-screen')).toHaveStyle({ backgroundColor: PALETTES.light.background });

    await fireEvent.press(screen.getByText('Switch to dark mode'));

    expect(screen.getByText('Current theme: dark')).toBeOnTheScreen();
    expect(screen.getByText('Switch to light mode')).toBeOnTheScreen();
    expect(screen.getByTestId('themed-screen')).toHaveStyle({ backgroundColor: PALETTES.dark.background });
  });

  it('throws a helpful error when used outside the provider', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(renderHook(() => useAppTheme())).rejects.toThrow(/ThemeProvider/);
    consoleError.mockRestore();
  });
});
