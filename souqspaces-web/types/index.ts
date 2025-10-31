export interface User {
  id: number;
  email: string;
  phone?: string;
  role: 'USER' | 'ADMIN' | 'SELLER';
  locale?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Listing {
  id: number;
  title: string;
  description?: string;
  price: number;
  currency: string;
  category: ListingCategory;
  status: ListingStatus;
  userId: number;
  user: User;
  media: Media[];
  createdAt: string;
  updatedAt: string;
}

export interface Media {
  id: number;
  url: string;
  filename: string;
  mimetype: string;
  width?: number;
  height?: number;
  order: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  phone?: string;
}

export interface CreateListingRequest {
  title: string;
  description?: string;
  price: number;
  category: ListingCategory;
  media?: File[];
}

export interface PaymentIntent {
  id: string;
  clientSecret: string;
}

export interface CreatePaymentRequest {
  listingId: number;
}

export enum ListingCategory {
  REAL_ESTATE = 'real_estate',
  VEHICLES = 'vehicles',
  SERVICES = 'services',
  JOBS = 'jobs',
  ELECTRONICS = 'electronics',
}

export enum ListingStatus {
  ACTIVE = 'active',
  SOLD = 'sold',
  INACTIVE = 'inactive',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}
