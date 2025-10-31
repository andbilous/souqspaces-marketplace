'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/lib/i18n';

export function LanguageInitializer() {
  const { isLoaded } = useLanguage();

  useEffect(() => {
    if (isLoaded) {
      // Language is already initialized in the hook
    }
  }, [isLoaded]);

  return null;
}
