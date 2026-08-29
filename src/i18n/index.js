import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ruCommon from './locales/ru/common.json';
import ruHome from './locales/ru/home.json';
import ruAdmin from './locales/ru/admin.json';
import ruPartner from './locales/ru/partner.json';
import ruCourier from './locales/ru/courier.json';
import ruData from './locales/ru/data.json';

import enCommon from './locales/en/common.json';
import enHome from './locales/en/home.json';
import enAdmin from './locales/en/admin.json';
import enPartner from './locales/en/partner.json';
import enCourier from './locales/en/courier.json';
import enData from './locales/en/data.json';

const STORAGE_KEY = 'ayda-lang';
const savedLang = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;

i18n
  .use(initReactI18next)
  .init({
    lng: savedLang || 'ru',
    fallbackLng: 'ru',
    ns: ['common', 'home', 'admin', 'partner', 'courier', 'data'],
    defaultNS: 'common',
    resources: {
      ru: {
        common: ruCommon,
        home: ruHome,
        admin: ruAdmin,
        partner: ruPartner,
        courier: ruCourier,
        data: ruData,
      },
      en: {
        common: enCommon,
        home: enHome,
        admin: enAdmin,
        partner: enPartner,
        courier: enCourier,
        data: enData,
      },
    },
    interpolation: { escapeValue: false },
  });

i18n.on('languageChanged', (lng) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, lng);
  }
});

export default i18n;
