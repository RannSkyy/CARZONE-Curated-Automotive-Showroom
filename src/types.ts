export type FuelType =
  | 'Gasoline'
  | 'Diesel'
  | 'Plug-in Hybrid'
  | 'Hybrid'
  | 'LPG'
  | 'Electric'
  | 'Hydrogen';

export type BrandName =
  | 'Mercedes'
  | 'BMW'
  | 'Volkswagen'
  | 'Hyundai'
  | 'Nissan'
  | 'Chevrolet'
  | 'Toyota'
  | 'Mazda'
  | 'Peugeot'
  | 'Land Rover';

export type SortOption =
  | 'popular'
  | 'price-asc'
  | 'price-desc'
  | 'acceleration-asc'
  | 'speed-desc';

export type ViewMode = 'grid' | 'list';

export type Locale = 'en' | 'id';

export type CurrencyCode = 'USD' | 'IDR';

export interface Car {
  id: string;
  brand: BrandName;
  model: string;
  fuelTypes: FuelType[];
  price: number;
  maxTorqueNm: number;
  accelerationSec: number;
  topSpeedKmh: number;
  image: string;
  year: number;
  mileageKm: number;
  drivetrain: string;
  transmission: string;
  colorName: string;
  featured?: boolean;
  popularityScore: number;
  description: string;
}

export interface FilterState {
  search: string;
  fuelTypes: FuelType[];
  brands: BrandName[];
  priceMin: number;
  priceMax: number;
  sortBy: SortOption;
  viewMode: ViewMode;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  vehicle: string;
  rating: number;
  before: string;
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type InquiryType =
  | 'Test Drive'
  | 'Financing Quote'
  | 'Trade-In Appraisal'
  | 'General Question';

export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone: string;
  preferredVehicleId: string;
  inquiryType: InquiryType;
  preferredDate: string;
  message: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export interface InquiryRecord extends ContactFormPayload {
  id: string;
  submittedAt: string;
  vehicleLabel: string;
}
