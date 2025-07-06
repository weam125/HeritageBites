import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LightTheme, DarkTheme } from '../theme';

type ThemeMode = 'light' | 'dark';

const ThemeContext = createContext<{
  theme: typeof LightTheme;
  mode: ThemeMode;
  toggleTheme: () => void;
}>({
  theme: LightTheme,
  mode: 'light',
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>('light');

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const theme = mode === 'dark' ? DarkTheme : LightTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
