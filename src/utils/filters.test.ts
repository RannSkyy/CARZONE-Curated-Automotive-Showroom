import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMonthlyEstimate,
  computePriceHistogram,
  convertCurrencyToUsd,
  convertUsdToCurrency,
  filterAndSortCars,
  formatDecimalComma,
  formatPrice,
  formatPriceInputValue,
  formatPriceSpaced,
  validateContactForm,
} from './filters';
import type { Car, FilterState } from '../types';

const SAMPLE_CARS: Car[] = [
  {
    id: 'bmw-x5',
    brand: 'BMW',
    model: 'BMW X5 M.',
    fuelTypes: ['Gasoline', 'Diesel'],
    price: 49500,
    maxTorqueNm: 400,
    accelerationSec: 3.9,
    topSpeedKmh: 220,
    image: 'x5.jpg',
    year: 2025,
    mileageKm: 4200,
    drivetrain: 'AWD',
    transmission: '8-Speed',
    colorName: 'Green',
    popularityScore: 99,
    description: 'Flagship SAV.',
  },
  {
    id: 'bmw-ix2',
    brand: 'BMW',
    model: 'BMW iX2 xDrive30',
    fuelTypes: ['Diesel', 'Gasoline'],
    price: 27000,
    maxTorqueNm: 400,
    accelerationSec: 4.9,
    topSpeedKmh: 190,
    image: 'ix2.jpg',
    year: 2024,
    mileageKm: 8400,
    drivetrain: 'AWD',
    transmission: '8-Speed',
    colorName: 'Grey',
    popularityScore: 94,
    description: 'Compact coupe.',
  },
  {
    id: 'hyundai-ev',
    brand: 'Hyundai',
    model: 'Hyundai IONIQ 5 AWD',
    fuelTypes: ['Electric'],
    price: 37800,
    maxTorqueNm: 605,
    accelerationSec: 5.1,
    topSpeedKmh: 185,
    image: 'ioniq.jpg',
    year: 2025,
    mileageKm: 2900,
    drivetrain: 'AWD',
    transmission: 'Single-Speed',
    colorName: 'Silver',
    popularityScore: 91,
    description: 'Electric SUV.',
  },
  {
    id: 'mercedes-gt',
    brand: 'Mercedes',
    model: 'Mercedes-AMG GT 43',
    fuelTypes: ['Gasoline', 'Hybrid'],
    price: 53900,
    maxTorqueNm: 500,
    accelerationSec: 4.6,
    topSpeedKmh: 270,
    image: 'gt.jpg',
    year: 2025,
    mileageKm: 2800,
    drivetrain: 'AWD',
    transmission: '9-Speed',
    colorName: 'Black',
    popularityScore: 96,
    description: 'Grand tourer.',
  },
];

const BASE_STATE: FilterState = {
  search: '',
  fuelTypes: [],
  brands: [],
  priceMin: 18000,
  priceMax: 68000,
  sortBy: 'popular',
  viewMode: 'grid',
};

test('formatPriceSpaced formats currency with spaces matching reference', () => {
  assert.equal(formatPriceSpaced(49500), '$49 500');
  assert.equal(formatPriceSpaced(27000), '$27 000');
  assert.equal(formatDecimalComma(3.9), '3,9');
});

test('filterAndSortCars filters by brand, fuel type, price, and search', () => {
  const bmwOnly = filterAndSortCars(SAMPLE_CARS, {
    ...BASE_STATE,
    brands: ['BMW'],
  });
  assert.equal(bmwOnly.length, 2);
  assert.equal(bmwOnly[0].id, 'bmw-x5');

  const electricOnly = filterAndSortCars(SAMPLE_CARS, {
    ...BASE_STATE,
    fuelTypes: ['Electric'],
  });
  assert.equal(electricOnly.length, 1);
  assert.equal(electricOnly[0].id, 'hyundai-ev');

  const priceCapped = filterAndSortCars(SAMPLE_CARS, {
    ...BASE_STATE,
    priceMin: 25000,
    priceMax: 40000,
    sortBy: 'price-asc',
  });
  assert.deepEqual(
    priceCapped.map((c) => c.id),
    ['bmw-ix2', 'hyundai-ev']
  );

  const searchQuery = filterAndSortCars(SAMPLE_CARS, {
    ...BASE_STATE,
    search: 'amg',
  });
  assert.equal(searchQuery.length, 1);
  assert.equal(searchQuery[0].id, 'mercedes-gt');
});

test('computePriceHistogram marks bins inside selected price range', () => {
  const bins = computePriceHistogram(SAMPLE_CARS, 20000, 60000, 25000, 50000, 8);
  assert.equal(bins.length, 8);
  assert.equal(bins[0].inSelectedRange, false);
  assert.equal(bins[2].inSelectedRange, true);
  assert.equal(bins[7].inSelectedRange, false);
});

test('calculateMonthlyEstimate computes realistic monthly payments', () => {
  const monthly = calculateMonthlyEstimate(50000, 20, 48, 4.9);
  assert.ok(monthly > 850 && monthly < 1000);
  const zeroApr = calculateMonthlyEstimate(48000, 0, 48, 0);
  assert.equal(zeroApr, 1000);
});

test('validateContactForm rejects invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({
    fullName: 'A',
    email: 'invalid-email',
    phone: '123',
    preferredVehicleId: 'bmw-x5',
    inquiryType: 'Test Drive',
    preferredDate: '2026-12-05',
    message: 'Too short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    fullName: 'Elena Vance',
    email: 'elena@example.com',
    phone: '+49 170 1234567',
    preferredVehicleId: 'bmw-x5',
    inquiryType: 'Test Drive',
    preferredDate: '2026-12-05',
    message: 'I would like to schedule a morning test drive for the BMW X5 M.',
  });
  assert.deepEqual(valid, {});
});

test('formatPrice and conversion helpers support IDR Rupiah cleanly', () => {
  assert.equal(formatPrice(49500, 'USD'), '$49 500');
  assert.equal(formatPrice(49500, 'IDR'), 'Rp 792.000.000');
  assert.equal(formatPriceInputValue(25000, 'IDR'), '400.000.000');
  assert.equal(convertUsdToCurrency(30000, 'IDR'), 480000000);
  assert.equal(convertCurrencyToUsd(480000000, 'IDR'), 30000);
});

test('validateContactForm outputs Indonesian messages when locale is id', () => {
  const invalidId = validateContactForm(
    {
      fullName: 'A',
      email: 'bad',
      phone: '12',
      preferredVehicleId: 'bmw-x5-m',
      inquiryType: 'Test Drive',
      preferredDate: '2026-12-05',
      message: 'pendek',
    },
    'id'
  );
  assert.ok(invalidId.fullName?.includes('nama lengkap'));
  assert.ok(invalidId.email?.includes('email'));
  assert.ok(invalidId.phone?.includes('nomor telepon'));
  assert.ok(invalidId.message?.includes('catatan singkat'));
});
