import React from 'react';
import { View, I18nManager } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppTheme } from '../context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import { useTranslation } from 'react-i18next';

export default function HeaderIcons() {
  const { mode, toggleTheme } = useAppTheme();
  const { i18n } = useTranslation();

  const toggleLanguage = async () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    await AsyncStorage.setItem('lang', newLang);
    await i18n.changeLanguage(newLang);

    const shouldBeRTL = newLang === 'ar';
    if (I18nManager.isRTL !== shouldBeRTL) {
      I18nManager.forceRTL(shouldBeRTL);
      RNRestart.Restart();
    }
  };

  return (
    <View style={{ flexDirection: 'row' }}>
      <Icon
        name={mode === 'light' ? 'moon' : 'sunny'}
        size={24}
        color={mode === 'light' ? '#333' : '#fff'}
        style={{ marginHorizontal: 10 }}
        onPress={toggleTheme}
      />
      <Icon
        name="language"
        size={24}
        color={mode === 'light' ? '#333' : '#fff'}
        style={{ marginHorizontal: 10 }}
        onPress={toggleLanguage}
      />
    </View>
  );
}
