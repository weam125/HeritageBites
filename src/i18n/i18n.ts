import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from './en.json';
import ar from './ar.json';

const LANGUAGES = { en: { translation: en }, ar: { translation: ar } };

export const loadLanguage = async () => {
  const savedLang = await AsyncStorage.getItem('lang');
  const defaultLang = savedLang || 'en';

  I18nManager.allowRTL(true);
  I18nManager.forceRTL(defaultLang === 'ar');

  await i18n
    .use(initReactI18next)
    .init({
      resources: LANGUAGES,
      lng: defaultLang,
      fallbackLng: 'en',
      compatibilityJSON: 'v4',
      interpolation: { escapeValue: false },
    });
};

export default i18n;
