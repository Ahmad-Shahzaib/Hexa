'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label-technical text-label-technical shrink-0 whitespace-nowrap"
      aria-label="Language selector"
    >
      <button
        type="button"
        aria-label="العربية"
        aria-pressed={language === 'ar'}
        className={`cursor-pointer transition-colors ${
          language === 'ar' ? 'text-primary font-bold' : 'text-tertiary hover:text-on-surface'
        }`}
        onClick={() => setLanguage('ar')}
      >
        AR
      </button>
      <span className="text-tertiary">|</span>
      <button
        type="button"
        aria-label="English"
        aria-pressed={language === 'en'}
        className={`cursor-pointer transition-colors ${
          language === 'en' ? 'text-primary font-bold' : 'text-tertiary hover:text-on-surface'
        }`}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
    </div>
  );
}
