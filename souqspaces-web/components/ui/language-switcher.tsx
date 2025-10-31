'use client';

import { useLanguage } from '@/lib/i18n';
import { Globe } from 'lucide-react';
import { Button } from './button';

export function LanguageSwitcher() {
  const { locale, switchLanguage, isLoaded } = useLanguage();

  if (!isLoaded) {
    return null;
  }

  return (
    <div className="flex items-center space-x-1">
      <Button
        variant={locale === 'en' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => switchLanguage('en')}
        className="text-xs"
      >
        EN
      </Button>
      <Button
        variant={locale === 'ar' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => switchLanguage('ar')}
        className="text-xs"
      >
        العربية
      </Button>
    </div>
  );
}
