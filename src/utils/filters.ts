import type {
  Car,
  ContactFormPayload,
  ContactValidationErrors,
  CurrencyCode,
  FilterState,
  Locale,
} from '../types';

export const USD_TO_IDR_RATE = 16000;

export function convertUsdToCurrency(priceUsd: number, currency: CurrencyCode): number {
  return currency === 'IDR' ? Math.round(priceUsd * USD_TO_IDR_RATE) : Math.round(priceUsd);
}

export function convertCurrencyToUsd(value: number, currency: CurrencyCode): number {
  return currency === 'IDR' ? Math.round(value / USD_TO_IDR_RATE) : Math.round(value);
}

export function formatPriceSpaced(price: number): string {
  const rounded = Math.round(price);
  return '$' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatPriceNumberSpaced(price: number): string {
  const rounded = Math.round(price);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatPriceNumberDot(price: number): string {
  const rounded = Math.round(price);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatPrice(priceUsd: number, currency: CurrencyCode = 'USD'): string {
  if (currency === 'IDR') {
    const idrAmount = convertUsdToCurrency(priceUsd, 'IDR');
    return 'Rp ' + formatPriceNumberDot(idrAmount);
  }
  return formatPriceSpaced(priceUsd);
}

export function formatPriceInputValue(priceUsd: number, currency: CurrencyCode = 'USD'): string {
  if (currency === 'IDR') {
    return formatPriceNumberDot(convertUsdToCurrency(priceUsd, 'IDR'));
  }
  return formatPriceNumberSpaced(priceUsd);
}

export function formatDecimalComma(value: number): string {
  return value.toFixed(1).replace('.', ',');
}

export function filterAndSortCars(cars: Car[], state: FilterState): Car[] {
  const query = state.search.trim().toLowerCase();

  const filtered = cars.filter((car) => {
    if (query) {
      const searchable = `${car.brand} ${car.model} ${car.fuelTypes.join(' ')} ${car.colorName}`.toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (state.fuelTypes.length > 0) {
      const hasFuelMatch = car.fuelTypes.some((fuel) =>
        state.fuelTypes.includes(fuel)
      );
      if (!hasFuelMatch) {
        return false;
      }
    }

    if (state.brands.length > 0) {
      if (!state.brands.includes(car.brand)) {
        return false;
      }
    }

    if (car.price < state.priceMin || car.price > state.priceMax) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (state.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'acceleration-asc':
      sorted.sort((a, b) => a.accelerationSec - b.accelerationSec);
      break;
    case 'speed-desc':
      sorted.sort((a, b) => b.topSpeedKmh - a.topSpeedKmh);
      break;
    case 'popular':
    default:
      sorted.sort((a, b) => b.popularityScore - a.popularityScore);
      break;
  }

  return sorted;
}

export interface HistogramBin {
  min: number;
  max: number;
  count: number;
  heightPercent: number;
  inSelectedRange: boolean;
}

export function computePriceHistogram(
  cars: Car[],
  minBound: number,
  maxBound: number,
  selectedMin: number,
  selectedMax: number,
  bucketCount = 24
): HistogramBin[] {
  const safeCount = Math.max(1, bucketCount);
  const span = Math.max(1, maxBound - minBound);
  const step = span / safeCount;
  const counts = new Array<number>(safeCount).fill(0);

  for (const car of cars) {
    const rawIdx = Math.floor((car.price - minBound) / step);
    const idx = Math.min(safeCount - 1, Math.max(0, rawIdx));
    counts[idx] += 1;
  }

  const maxCount = Math.max(1, ...counts);

  return counts.map((count, idx) => {
    const binMin = minBound + idx * step;
    const binMax = binMin + step;
    const midpoint = (binMin + binMax) / 2;
    const inSelectedRange = midpoint >= selectedMin && midpoint <= selectedMax;
    const heightPercent = count === 0 ? 18 : Math.max(24, Math.round((count / maxCount) * 100));

    return {
      min: binMin,
      max: binMax,
      count,
      heightPercent,
      inSelectedRange,
    };
  });
}

export function calculateMonthlyEstimate(
  price: number,
  downPaymentPercent = 20,
  months = 48,
  aprPercent = 4.9
): number {
  const clampedDown = Math.min(80, Math.max(0, downPaymentPercent));
  const principal = Math.max(0, price * (1 - clampedDown / 100));
  const termMonths = Math.max(12, months);
  const monthlyRate = aprPercent / 100 / 12;

  if (monthlyRate === 0) {
    return Math.round(principal / termMonths);
  }

  const factor = Math.pow(1 + monthlyRate, termMonths);
  const monthly = (principal * (monthlyRate * factor)) / (factor - 1);
  return Math.round(monthly);
}

export function validateContactForm(
  payload: ContactFormPayload,
  locale: Locale = 'en'
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const isId = locale === 'id';

  if (payload.fullName.trim().length < 2) {
    errors.fullName = isId
      ? 'Masukkan nama lengkap Anda (minimal 2 karakter).'
      : 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(payload.email.trim())) {
    errors.email = isId
      ? 'Masukkan alamat email yang valid.'
      : 'Please enter a valid email address.';
  }

  const digits = payload.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = isId
      ? 'Masukkan nomor telepon yang valid (minimal 7 digit).'
      : 'Please enter a valid phone number (at least 7 digits).';
  }

  if (payload.message.trim().length < 10) {
    errors.message = isId
      ? 'Mohon sertakan catatan singkat (minimal 10 karakter).'
      : 'Please include a short note (at least 10 characters).';
  }

  return errors;
}
