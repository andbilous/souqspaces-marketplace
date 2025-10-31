import { Injectable } from '@nestjs/common';

@Injectable()
export class I18nService {
  private translations = {
    oman: {
      ar: {
        property: 'عقارات',
        vehicles: 'سيارات',
        electronics: 'إلكترونيات',
        services: 'خدمات',
        bedrooms: 'غرف النوم',
        bathrooms: 'الحمامات',
        area: 'المساحة',
        furnished: 'مفروش',
        parking: 'موقف السيارات',
        make: 'الماركة',
        model: 'الموديل',
        year: 'السنة',
        km: 'الكيلومترات',
        transmission: 'ناقل الحركة',
        fuel: 'الوقود',
        condition: 'الحالة',
        brand: 'العلامة التجارية',
        warranty: 'الضمان',
      },
      en: {
        property: 'Property',
        vehicles: 'Vehicles',
        electronics: 'Electronics',
        services: 'Services',
        bedrooms: 'Bedrooms',
        bathrooms: 'Bathrooms',
        area: 'Area',
        furnished: 'Furnished',
        parking: 'Parking',
        make: 'Make',
        model: 'Model',
        year: 'Year',
        km: 'Kilometers',
        transmission: 'Transmission',
        fuel: 'Fuel',
        condition: 'Condition',
        brand: 'Brand',
        warranty: 'Warranty',
      },
    },
    uae: {
      ar: {
        property: 'عقارات',
        vehicles: 'سيارات',
        electronics: 'إلكترونيات',
        services: 'خدمات',
        bedrooms: 'غرف النوم',
        bathrooms: 'الحمامات',
        area: 'المساحة',
        furnished: 'مفروش',
        parking: 'موقف السيارات',
      },
      en: {
        property: 'Property',
        vehicles: 'Vehicles',
        electronics: 'Electronics',
        services: 'Services',
        bedrooms: 'Bedrooms',
        bathrooms: 'Bathrooms',
        area: 'Area',
        furnished: 'Furnished',
        parking: 'Parking',
      },
    },
  };

  /**
   * Get translation for a key in a specific market and language
   */
  getTranslation(market: string, language: string, key: string): string {
    const marketTranslations = this.translations[market];
    if (!marketTranslations) {
      return key; // Fallback to key if market not found
    }

    const languageTranslations = marketTranslations[language];
    if (!languageTranslations) {
      return key; // Fallback to key if language not found
    }

    return languageTranslations[key] || key; // Fallback to key if translation not found
  }

  /**
   * Get all translations for a market and language
   */
  getMarketTranslations(market: string, language: string): Record<string, string> {
    const marketTranslations = this.translations[market];
    if (!marketTranslations) {
      return {};
    }

    return marketTranslations[language] || {};
  }

  /**
   * Get all languages for a market
   */
  getMarketLanguages(market: string): string[] {
    const marketTranslations = this.translations[market];
    if (!marketTranslations) {
      return [];
    }

    return Object.keys(marketTranslations);
  }

  /**
   * Add or update translation
   */
  setTranslation(market: string, language: string, key: string, value: string): void {
    if (!this.translations[market]) {
      this.translations[market] = {};
    }

    if (!this.translations[market][language]) {
      this.translations[market][language] = {};
    }

    this.translations[market][language][key] = value;
  }

  /**
   * Translate category name
   */
  translateCategoryName(market: string, language: string, categorySlug: string): string {
    return this.getTranslation(market, language, categorySlug);
  }

  /**
   * Translate field label
   */
  translateFieldLabel(market: string, language: string, fieldName: string): string {
    return this.getTranslation(market, language, fieldName);
  }

  /**
   * Bulk translate keys
   */
  translateKeys(market: string, language: string, keys: string[]): Record<string, string> {
    const result: Record<string, string> = {};

    for (const key of keys) {
      result[key] = this.getTranslation(market, language, key);
    }

    return result;
  }
}
