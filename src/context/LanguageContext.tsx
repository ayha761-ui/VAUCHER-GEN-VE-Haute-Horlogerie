import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LanguageCode, Watch } from '../types';
import {
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  TranslationBundle,
  LanguageOption,
} from '../i18n/translations';
import { getLocalizedWatch } from '../i18n/watchTranslations';

interface LanguageContextType {
  language: LanguageCode;
  languageInfo: LanguageOption;
  allLanguages: LanguageOption[];
  setLanguage: (code: LanguageCode) => void;
  t: TranslationBundle;
  locale: string;
  localizeWatch: (watch: Watch) => Watch;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'vg_boutique_lang';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && ['ca', 'es', 'en', 'fr'].includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'ca';
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);

  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage write errors
    }
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS.ca;
  const languageInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.metaTitle;
  }, [language, t.metaTitle]);

  const localizeWatch = (watch: Watch) => getLocalizedWatch(watch, language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        languageInfo,
        allLanguages: SUPPORTED_LANGUAGES,
        setLanguage,
        t,
        locale: languageInfo.locale,
        localizeWatch,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
