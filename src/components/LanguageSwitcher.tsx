'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex items-center p-0.5 rounded-full bg-surface-container border border-surface-container-high text-xs font-semibold shrink-0 whitespace-nowrap shadow-inner"
      aria-label="Language selector"
    >
      <button
        type="button"
        aria-label="عرض باللغة العربية"
        aria-pressed={language === 'ar'}
        className={`cursor-pointer transition-all px-2.5 py-1 rounded-full ${
          language === 'ar'
            ? 'bg-primary text-white font-bold shadow-sm'
            : 'text-tertiary hover:text-on-surface'
        }`}
        onClick={() => setLanguage('ar')}
      >
        العربية
      </button>
      <button
        type="button"
        aria-label="Show in English"
        aria-pressed={language === 'en'}
        className={`cursor-pointer transition-all px-2.5 py-1 rounded-full ${
          language === 'en'
            ? 'bg-primary text-white font-bold shadow-sm'
            : 'text-tertiary hover:text-on-surface'
        }`}
        onClick={() => setLanguage('en')}
      >
        English
      </button>
    </div>
  );
}
