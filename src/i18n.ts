import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from '../locales/en.json';
import ar from '../locales/ar.json';

const LANGUAGES = { en: { translation: en }, ar: { translation: ar } };

const loadLanguage = async () => {
  const savedLang = await AsyncStorage.getItem('lang');
  const defaultLang = savedLang || 'en';

  I18nManager.allowRTL(true);
  I18nManager.forceRTL(defaultLang === 'ar');

  await i18n
    .use(initReactI18next)
    .init({
      compatibilityJSON: 'v3',
      resources: LANGUAGES,
      lng: defaultLang,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
    });
};

loadLanguage(); // Call on app start

export default i18n;
