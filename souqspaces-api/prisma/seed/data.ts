// Enum values
const ListingCategory = {
  PROPERTY: 'PROPERTY',
  VEHICLE: 'VEHICLE',
};

const ListingStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  SOLD: 'SOLD',
};

const PropertyType = {
  APARTMENT: 'APARTMENT',
  VILLA: 'VILLA',
  LAND: 'LAND',
};

const TransmissionType = {
  AUTOMATIC: 'AUTOMATIC',
  MANUAL: 'MANUAL',
  OTHER: 'OTHER',
};

const FuelType = {
  PETROL: 'PETROL',
  DIESEL: 'DIESEL',
  ELECTRIC: 'ELECTRIC',
  HYBRID: 'HYBRID',
  OTHER: 'OTHER',
};


export const listings = [
  {
    title: 'Modern Apartment in Muscat',
    description: 'Stylish 2-bedroom apartment near the beach.',
    price: 120000,
    currency: 'OMR',
    location: 'Qurum',
    city: 'Muscat',
    category: 'PROPERTY' as const,
    status: 'ACTIVE' as const,
    seller: {
      connect: { email: 'agent1@souqspaces.test' },
    },
    property: {
      create: {
        type: 'APARTMENT' as const,
        bedrooms: 2,
        bathrooms: 2,
        area: 120,
        furnished: true,
      },
    },
    media: {
      create: [
        {
          url: 'https://images.souqspaces.test/listings/property-1.jpg',
          width: 1280,
          height: 720,
        },
      ],
    },
    publishedAt: new Date(),
  },
  {
    title: 'Spacious Villa with Garden',
    description: '4-bedroom villa perfect for families in Seeb.',
    price: 450000,
    currency: 'OMR',
    location: 'Seeb',
    city: 'Muscat',
    category: 'PROPERTY' as const,
    status: 'ACTIVE' as const,
    seller: {
      connect: { email: 'agent2@souqspaces.test' },
    },
    property: {
      create: {
        type: 'VILLA' as const,
        bedrooms: 4,
        bathrooms: 3,
        area: 320,
        furnished: false,
      },
    },
    media: {
      create: [
        {
          url: 'https://images.souqspaces.test/listings/property-2.jpg',
          width: 1280,
          height: 720,
        },
      ],
    },
    publishedAt: new Date(),
  },
  {
    title: 'Commercial Land Plot',
    description: 'Prime location land ready for development.',
    price: 600000,
    currency: 'OMR',
    location: 'Bawshar',
    city: 'Muscat',
    category: 'PROPERTY' as const,
    status: 'ACTIVE' as const,
    seller: {
      connect: { email: 'agent1@souqspaces.test' },
    },
    property: {
      create: {
        type: 'LAND' as const,
        area: 1000,
        furnished: false,
      },
    },
    media: {
      create: [
        {
          url: 'https://images.souqspaces.test/listings/property-3.jpg',
          width: 1280,
          height: 720,
        },
      ],
    },
    publishedAt: new Date(),
  },
  {
    title: 'Toyota Land Cruiser 2021',
    description: 'Full option, excellent condition, low mileage.',
    price: 32000,
    currency: 'OMR',
    location: 'Muscat',
    city: 'Muscat',
    category: 'VEHICLE' as const,
    status: 'ACTIVE' as const,
    seller: {
      connect: { email: 'agent2@souqspaces.test' },
    },
    vehicle: {
      create: {
        make: 'Toyota',
        model: 'Land Cruiser',
        year: 2021,
        km: 25000,
        transmission: 'AUTOMATIC' as const,
        fuel: 'PETROL' as const,
      },
    },
    media: {
      create: [
        {
          url: 'https://images.souqspaces.test/listings/vehicle-1.jpg',
          width: 1280,
          height: 720,
        },
      ],
    },
    publishedAt: new Date(),
  },
  {
    title: 'Nissan Patrol 2019',
    description: 'Well-maintained SUV with regular service history.',
    price: 18000,
    currency: 'OMR',
    location: 'Sohar',
    city: 'Sohar',
    category: 'VEHICLE' as const,
    status: 'ACTIVE' as const,
    seller: {
      connect: { email: 'agent1@souqspaces.test' },
    },
    vehicle: {
      create: {
        make: 'Nissan',
        model: 'Patrol',
        year: 2019,
        km: 65000,
        transmission: 'AUTOMATIC' as const,
        fuel: 'PETROL' as const,
      },
    },
    media: {
      create: [
        {
          url: 'https://images.souqspaces.test/listings/vehicle-2.jpg',
          width: 1280,
          height: 720,
        },
      ],
    },
    publishedAt: new Date(),
  },
];
