/**
 * Market Templates for Quick Setup
 * Each template defines default configuration for a region/country
 */

export const MARKET_TEMPLATES = {
  'middle-east': {
    name: 'Middle East Marketplace',
    currency: 'AED',
    languages: ['en', 'ar'],
    timezone: 'Asia/Dubai',
    categories: ['property', 'vehicles', 'electronics', 'services'],
    features: {
      auctions: false,
      escrow: true,
      shipping: true,
      reviews: true,
      messaging: true,
      analytics: true,
      socialLogin: true,
      multiLanguage: true,
    },
    regulations: {
      requireIdVerification: false,
      allowAnonymousPosting: true,
      taxRequired: false,
      escrowRequired: false,
    },
    integrations: {
      payments: ['stripe', 'paypal'],
      shipping: ['aramex', 'dhl'],
      sms: ['twilio'],
    },
  },

  'middle-east-2': {
    name: 'UAE Marketplace',
    currency: 'AED',
    languages: ['en', 'ar'],
    timezone: 'Asia/Dubai',
    categories: ['property', 'vehicles', 'electronics', 'services'],
    features: {
      auctions: false,
      escrow: true,
      shipping: true,
      reviews: true,
      messaging: true,
      analytics: true,
      socialLogin: true,
      multiLanguage: true,
    },
    regulations: {
      requireIdVerification: true,
      allowAnonymousPosting: false,
      taxRequired: true,
      escrowRequired: true,
    },
    integrations: {
      payments: ['stripe', 'paypal'],
      shipping: ['aramex', 'dhl', 'fedex'],
      sms: ['twilio'],
    },
  },

  'western-europe': {
    name: 'Western Europe Marketplace',
    currency: 'EUR',
    languages: ['en', 'de', 'fr'],
    timezone: 'Europe/Berlin',
    categories: ['property', 'vehicles', 'electronics', 'fashion', 'services'],
    features: {
      auctions: true,
      escrow: true,
      shipping: true,
      reviews: true,
      messaging: true,
      analytics: true,
      socialLogin: true,
      multiLanguage: true,
    },
    regulations: {
      requireIdVerification: true,
      allowAnonymousPosting: false,
      taxRequired: true,
      escrowRequired: true,
    },
    integrations: {
      payments: ['stripe', 'paypal', 'sepa'],
      shipping: ['dhl', 'ups', 'fedex'],
      sms: ['twilio'],
    },
  },

  'south-asia': {
    name: 'South Asia Marketplace',
    currency: 'PKR',
    languages: ['en', 'ur'],
    timezone: 'Asia/Karachi',
    categories: ['property', 'vehicles', 'electronics', 'services'],
    features: {
      auctions: false,
      escrow: true,
      shipping: true,
      reviews: true,
      messaging: true,
      analytics: true,
      socialLogin: true,
      multiLanguage: true,
    },
    regulations: {
      requireIdVerification: false,
      allowAnonymousPosting: true,
      taxRequired: false,
      escrowRequired: false,
    },
    integrations: {
      payments: ['stripe', 'paypal', 'jazz_cash'],
      shipping: ['tcs', 'leopards'],
      sms: ['twilio'],
    },
  },
};

/**
 * Category Definitions for Different Markets
 */
export const CATEGORY_DEFINITIONS = {
  property: {
    name: 'Property',
    slug: 'property',
    description: 'Real estate listings - apartments, villas, land',
    icon: 'home',
    fields: [
      {
        name: 'propertyType',
        label: 'Property Type',
        type: 'select',
        required: true,
        options: ['apartment', 'villa', 'townhouse', 'land', 'commercial'],
      },
      {
        name: 'bedrooms',
        label: 'Bedrooms',
        type: 'number',
        required: false,
        validation: { min: 0, max: 20 },
      },
      {
        name: 'bathrooms',
        label: 'Bathrooms',
        type: 'number',
        required: false,
        validation: { min: 0, max: 20 },
      },
      {
        name: 'area',
        label: 'Area (sqm)',
        type: 'number',
        required: false,
        validation: { min: 0, max: 100000 },
      },
      {
        name: 'furnished',
        label: 'Furnished',
        type: 'select',
        required: false,
        options: ['unfurnished', 'semi-furnished', 'furnished'],
      },
      {
        name: 'parking',
        label: 'Parking',
        type: 'boolean',
        required: false,
      },
    ],
  },

  vehicles: {
    name: 'Vehicles',
    slug: 'vehicles',
    description: 'Cars, motorcycles, trucks, and other vehicles',
    icon: 'car',
    fields: [
      {
        name: 'make',
        label: 'Make',
        type: 'text',
        required: true,
      },
      {
        name: 'model',
        label: 'Model',
        type: 'text',
        required: true,
      },
      {
        name: 'year',
        label: 'Year',
        type: 'number',
        required: true,
        validation: { min: 1900, max: 2100 },
      },
      {
        name: 'km',
        label: 'Kilometers',
        type: 'number',
        required: false,
        validation: { min: 0, max: 10000000 },
      },
      {
        name: 'transmission',
        label: 'Transmission',
        type: 'select',
        required: true,
        options: ['automatic', 'manual'],
      },
      {
        name: 'fuel',
        label: 'Fuel Type',
        type: 'select',
        required: true,
        options: ['petrol', 'diesel', 'electric', 'hybrid', 'other'],
      },
      {
        name: 'condition',
        label: 'Condition',
        type: 'select',
        required: true,
        options: ['new', 'like_new', 'used', 'damaged'],
      },
    ],
  },

  electronics: {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Phones, laptops, tablets, and other electronics',
    icon: 'smartphone',
    fields: [
      {
        name: 'brand',
        label: 'Brand',
        type: 'text',
        required: true,
      },
      {
        name: 'model',
        label: 'Model',
        type: 'text',
        required: true,
      },
      {
        name: 'condition',
        label: 'Condition',
        type: 'select',
        required: true,
        options: ['new', 'like_new', 'used', 'refurbished'],
      },
      {
        name: 'warranty',
        label: 'Warranty',
        type: 'boolean',
        required: false,
      },
      {
        name: 'storage',
        label: 'Storage',
        type: 'text',
        required: false,
      },
    ],
  },

  fashion: {
    name: 'Fashion',
    slug: 'fashion',
    description: 'Clothing, shoes, accessories',
    icon: 'shopping-bag',
    fields: [
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        required: true,
        options: ['mens', 'womens', 'kids', 'accessories'],
      },
      {
        name: 'size',
        label: 'Size',
        type: 'text',
        required: false,
      },
      {
        name: 'brand',
        label: 'Brand',
        type: 'text',
        required: false,
      },
      {
        name: 'condition',
        label: 'Condition',
        type: 'select',
        required: true,
        options: ['new', 'like_new', 'used'],
      },
    ],
  },

  services: {
    name: 'Services',
    slug: 'services',
    description: 'Professional services, repairs, lessons',
    icon: 'briefcase',
    fields: [
      {
        name: 'serviceType',
        label: 'Service Type',
        type: 'text',
        required: true,
      },
      {
        name: 'experience',
        label: 'Years of Experience',
        type: 'number',
        required: false,
        validation: { min: 0, max: 100 },
      },
      {
        name: 'certified',
        label: 'Certified',
        type: 'boolean',
        required: false,
      },
    ],
  },
};

/**
 * Country-Specific Configurations
 */
export const COUNTRY_CONFIGS = {
  OM: {
    name: 'Oman',
    currency: 'OMR',
    languages: ['en', 'ar'],
    timezone: 'Asia/Muscat',
    phonePrefix: '+968',
    template: 'middle-east',
    regulations: {
      requireIdVerification: false,
      allowAnonymousPosting: true,
      taxRequired: false,
      escrowRequired: false,
    },
  },
  AE: {
    name: 'United Arab Emirates',
    currency: 'AED',
    languages: ['en', 'ar'],
    timezone: 'Asia/Dubai',
    phonePrefix: '+971',
    template: 'middle-east',
    regulations: {
      requireIdVerification: true,
      allowAnonymousPosting: false,
      taxRequired: true,
      escrowRequired: true,
    },
  },
  SA: {
    name: 'Saudi Arabia',
    currency: 'SAR',
    languages: ['en', 'ar'],
    timezone: 'Asia/Riyadh',
    phonePrefix: '+966',
    template: 'middle-east',
    regulations: {
      requireIdVerification: true,
      allowAnonymousPosting: false,
      taxRequired: true,
      escrowRequired: true,
    },
  },
  PK: {
    name: 'Pakistan',
    currency: 'PKR',
    languages: ['en', 'ur'],
    timezone: 'Asia/Karachi',
    phonePrefix: '+92',
    template: 'south-asia',
    regulations: {
      requireIdVerification: false,
      allowAnonymousPosting: true,
      taxRequired: false,
      escrowRequired: false,
    },
  },
  DE: {
    name: 'Germany',
    currency: 'EUR',
    languages: ['de', 'en'],
    timezone: 'Europe/Berlin',
    phonePrefix: '+49',
    template: 'western-europe',
    regulations: {
      requireIdVerification: true,
      allowAnonymousPosting: false,
      taxRequired: true,
      escrowRequired: true,
    },
  },
};
