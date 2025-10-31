import { useCallback, useEffect, useState } from 'react';
import type { Locale } from '@/i18n.config';

const LANGUAGE_KEY = 'souqspaces_language';

export function useLanguage() {
  const [locale, setLocale] = useState<Locale>('en');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem(LANGUAGE_KEY) as Locale | null;
    if (saved && (saved === 'en' || saved === 'ar')) {
      setLocale(saved);
      document.documentElement.lang = saved;
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
    }
    setIsLoaded(true);
  }, []);

  const switchLanguage = useCallback((newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem(LANGUAGE_KEY, newLocale);
    document.documentElement.lang = newLocale;
    document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr';
  }, []);

  return { locale, switchLanguage, isLoaded };
}

export function getTranslation(locale: Locale, key: string, defaultValue: string = ''): string {
  try {
    const keys = key.split('.');
    let value: any = translations[locale];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || defaultValue;
  } catch {
    return defaultValue;
  }
}

// Import translations
import en from '@/messages/en.json';
import ar from '@/messages/ar.json';

const translations: Record<Locale, any> = {
  en,
  ar,
};

export function useTranslation(locale: Locale) {
  return (key: string, defaultValue?: string) => {
    return getTranslation(locale, key, defaultValue);
  };
}
