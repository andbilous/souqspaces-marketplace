# Internationalization (i18n) Setup

## Overview
SouqSpaces now supports **2 languages**:
- **English (en)** - Default language
- **Arabic (ar)** - Oman's native language with RTL support

## Project Structure

```
souqspaces-web/
├── messages/
│   ├── en.json          # English translations
│   └── ar.json          # Arabic translations
├── i18n.config.ts       # i18n configuration
├── lib/
│   └── i18n.ts          # i18n utilities and hooks
├── components/
│   ├── ui/
│   │   └── language-switcher.tsx    # Language switcher component
│   └── providers/
│       └── language-initializer.tsx # Language initialization
└── app/
    └── layout.tsx       # Root layout with i18n support
```

## How It Works

### 1. Language Switcher
The language switcher is located in the header and allows users to switch between English and Arabic:
- Stores preference in localStorage (`souqspaces_language`)
- Updates `document.documentElement.lang` and `document.documentElement.dir`
- Automatically applies RTL layout for Arabic

### 2. Translation Files
Located in `/messages/`:
- `en.json` - English translations organized by sections (header, footer, home, listings, auth, errors)
- `ar.json` - Arabic translations with the same structure

### 3. Using Translations in Components

```tsx
'use client';

import { useLanguage, useTranslation } from '@/lib/i18n';

export function MyComponent() {
  const { locale, switchLanguage } = useLanguage();
  const t = useTranslation(locale);

  return (
    <div>
      <h1>{t('home.title')}</h1>
      <button onClick={() => switchLanguage('ar')}>
        {t('header.signUp')}
      </button>
    </div>
  );
}
```

### 4. RTL Support
When Arabic is selected:
- `document.documentElement.dir = 'rtl'`
- Cairo font is applied (better for Arabic)
- CSS rules in `globals.css` handle RTL layout adjustments
- All spacing and positioning automatically flips

## Adding New Translations

1. **Add to both translation files** (`messages/en.json` and `messages/ar.json`):
```json
{
  "newSection": {
    "key": "English text",
    "anotherKey": "More text"
  }
}
```

2. **Use in component**:
```tsx
const t = useTranslation(locale);
<p>{t('newSection.key')}</p>
```

## Translation Structure

### Current Sections:
- **header** - Navigation and header text
- **footer** - Footer links and info
- **home** - Homepage content
- **listings** - Listings page content
- **auth** - Authentication pages (login, register)
- **errors** - Error messages

## Browser Support
- Stores language preference in localStorage
- Persists across sessions
- Falls back to English if no preference is set
- Supports dynamic language switching without page reload

## Font Support
- **English**: Inter font (system-ui fallback)
- **Arabic**: Cairo font (better readability for Arabic text)

## RTL Handling
The CSS in `globals.css` includes comprehensive RTL support for:
- Spacing utilities (`space-x-*`)
- Padding utilities (`pl-*`, `pr-*`)
- Margin utilities (`ml-*`, `mr-*`)
- Position utilities (`left-*`, `right-*`)
- Input icons and form elements

## Future Enhancements
- Add more languages (French, Urdu, etc.)
- Server-side i18n with Next.js middleware
- Automatic language detection based on browser locale
- Translation management UI for admins
- Pluralization support
- Date/time localization
