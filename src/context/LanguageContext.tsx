'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isArabic: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'ar',
  setLanguage: () => {},
  toggleLanguage: () => {},
  isArabic: true,
});

export function LanguageProvider({ children, initialLanguage = 'ar' }: { children: React.ReactNode; initialLanguage?: Language }) {
  // The server already knows the visitor's language (cookie / ?lang=), so the first paint is in the right language.
  const [language, setLangState] = useState<Language>(initialLanguage);

  useEffect(() => {
    let saved: Language = 'ar';
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'en' || urlLang === 'ar') {
        saved = urlLang;
      } else {
        const stored = localStorage.getItem('hex-language');
        if (stored === 'en' || stored === 'ar') {
          saved = stored;
        }
      }
    } catch {
      // ignore
    }
    if (saved !== initialLanguage) setLangState(saved);
    applyLanguage(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyLanguage = (lang: Language) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.dataset.locale = lang;
    try {
      localStorage.setItem('hex-language', lang);
    } catch {
      // ignore
    }
    try {
      // the cookie lets the server render this language on the next visit
      document.cookie = `hex-language=${lang}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // ignore
    }
  };

  const setLanguage = (lang: Language) => {
    setLangState(lang);
    applyLanguage(lang);
  };

  const toggleLanguage = () => {
    const next = language === 'ar' ? 'en' : 'ar';
    setLanguage(next);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isArabic: language === 'ar',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
