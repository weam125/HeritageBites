import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import AuthNavigator from './src/components/AuthNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useAppTheme } from './src/context/ThemeContext';
import { I18nextProvider } from 'react-i18next';
import i18n, { loadLanguage } from './src/i18n/i18n';

const AppContent = () => {
  const { mode } = useAppTheme();
  return (
    <NavigationContainer theme={mode === 'dark' ? NavigationDarkTheme : DefaultTheme}>
      <AuthNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      await loadLanguage();
      setI18nReady(true);
    };
    initialize();
  }, []);

  if (!i18nReady) return null; // or a loader

  return (
    <ThemeProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <I18nextProvider i18n={i18n}>
          <AppContent />
        </I18nextProvider>
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}
