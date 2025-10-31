import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedCategories() {
  console.log('Seeding categories...');
  
  // Get markets
  const omanMarket = await prisma.market.findUnique({ where: { code: 'oman' } });
  const uaeMarket = await prisma.market.findUnique({ where: { code: 'uae' } });

  if (!omanMarket || !uaeMarket) {
    throw new Error('Markets not found. Seed markets first.');
  }

  // ============ OMAN CATEGORIES ============

  // Property Category - Oman
  const omanProperty = await prisma.category.create({
    data: {
      marketId: omanMarket.id,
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
      isActive: true,
      order: 1,
    },
  });

  // Vehicles Category - Oman
  const omanVehicles = await prisma.category.create({
    data: {
      marketId: omanMarket.id,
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
      isActive: true,
      order: 2,
    },
  });

  // Electronics Category - Oman
  const omanElectronics = await prisma.category.create({
    data: {
      marketId: omanMarket.id,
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
      ],
      isActive: true,
      order: 3,
    },
  });

  // ============ UAE CATEGORIES ============

  // Property Category - UAE
  const uaeProperty = await prisma.category.create({
    data: {
      marketId: uaeMarket.id,
      name: 'Property',
      slug: 'property',
      description: 'Apartments, villas, land',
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
      isActive: true,
      order: 1,
    },
  });

  // Vehicles Category - UAE
  const uaeVehicles = await prisma.category.create({
    data: {
      marketId: uaeMarket.id,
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
      isActive: true,
      order: 2,
    },
  });

  // Electronics Category - UAE
  const uaeElectronics = await prisma.category.create({
    data: {
      marketId: uaeMarket.id,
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
      ],
      isActive: true,
      order: 3,
    },
  });

  console.log('Categories seeded successfully!');
  console.log(`Oman: ${omanProperty.id}, ${omanVehicles.id}, ${omanElectronics.id}`);
  console.log(`UAE: ${uaeProperty.id}, ${uaeVehicles.id}, ${uaeElectronics.id}`);
}
