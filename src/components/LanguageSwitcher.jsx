import React from 'react';
import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export default function LanguageSwitcher({ className = '' }) {
  const { i18n } = useTranslation();

  return (
    <div className={`inline-flex items-center rounded-lg bg-surface-soft p-0.5 ${className}`}>
      {LANGS.map(({ code, label }) => {
        const active = i18n.language === code;
        return (
          <button
            key={code}
            onClick={() => i18n.changeLanguage(code)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
              active ? 'bg-white text-ink shadow-sm' : 'text-ink-medium hover:text-ink'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
