import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, TRANSLATIONS } from './translations';

type TranslationSet = (typeof TRANSLATIONS)[Language];

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSet;
}

const STORAGE_KEY = 'catsncozy_v2_lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh' || saved === 'bm') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang === 'bm' ? 'ms' : 'en';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
