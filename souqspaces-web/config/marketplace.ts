// Marketplace configuration - can be changed per deployment
export const marketplaceConfig = {
  name: 'SouqSpaces',
  country: 'Oman',
  countryCode: 'OM',
  domain: 'souqspaces.om',
  description: 'Your trusted marketplace for real estate, vehicles, and services',
  keywords: ['oman', 'marketplace', 'real estate', 'vehicles', 'services', 'buy', 'sell'],
  currency: 'OMR',
  timezone: 'Asia/Muscat',
  languages: ['en', 'ar'],
  defaultLanguage: 'en',
  phonePrefix: '+968',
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
};

export type MarketplaceConfig = typeof marketplaceConfig;
