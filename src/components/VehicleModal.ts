import { getStrings } from '../i18n/translations';
import { Car, CurrencyCode, Locale } from '../types';
import {
  calculateMonthlyEstimate,
  formatDecimalComma,
  formatPrice,
  formatPriceNumberSpaced,
} from '../utils/filters';

export interface VehicleModalHandlers {
  onToggleSave: (carId: string) => void;
  onBookTestDrive: (car: Car) => void;
}

export class VehicleModal {
  private container: HTMLElement;
  private handlers: VehicleModalHandlers;
  private currentCar: Car | null = null;
  private isSaved = false;
  private downPaymentPct = 20;
  private termMonths = 48;
  private locale: Locale = 'en';
  private currency: CurrencyCode = 'USD';

  constructor(container: HTMLElement, handlers: VehicleModalHandlers) {
    this.container = container;
    this.handlers = handlers;

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.currentCar) {
        this.close();
      }
    });
  }

  public setPreferences(locale: Locale, currency: CurrencyCode): void {
    this.locale = locale;
    this.currency = currency;
    if (this.currentCar) {
      this.render();
    }
  }

  public open(
    car: Car,
    isSaved: boolean,
    locale: Locale = this.locale,
    currency: CurrencyCode = this.currency
  ): void {
    this.currentCar = car;
    this.isSaved = isSaved;
    this.locale = locale;
    this.currency = currency;
    this.render();
  }

  public syncSavedState(isSaved: boolean): void {
    if (!this.currentCar) return;
    this.isSaved = isSaved;
    const t = getStrings(this.locale).modal;
    const btn = this.container.querySelector<HTMLButtonElement>('[data-modal-save]');
    if (btn) {
      btn.setAttribute('aria-pressed', String(isSaved));
      btn.innerHTML = isSaved
        ? `<i class="ri-bookmark-fill text-base" aria-hidden="true"></i><span>${t.savedInGarage}</span>`
        : `<i class="ri-bookmark-line text-base" aria-hidden="true"></i><span>${t.saveToGarage}</span>`;
    }
  }

  public close(): void {
    this.currentCar = null;
    this.container.innerHTML = '';
  }

  private render(): void {
    const car = this.currentCar;
    if (!car) return;

    const strings = getStrings(this.locale);
    const t = strings.modal;
    const g = strings.grid;

    const monthlyUsd = calculateMonthlyEstimate(
      car.price,
      this.downPaymentPct,
      this.termMonths,
      4.9
    );

    const localizedDescription =
      this.locale === 'id' && strings.carDescriptions[car.id]
        ? strings.carDescriptions[car.id]
        : car.description;
    const fuelList = car.fuelTypes.map((f) => strings.fuelLabels[f]).join(' · ');

    this.container.innerHTML = `
      <div
        data-modal-backdrop
        class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-modal-title"
      >
        <div
          data-modal-panel
          class="bg-white w-full max-w-4xl rounded-[24px] shadow-[0_24px_64px_rgba(0,0,0,0.2)] border border-[#E4E4E7] overflow-hidden my-auto"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-6 ${
              car.featured ? 'car-card-featured' : 'bg-[#F6F6F7]'
            } p-6 sm:p-8 flex flex-col justify-between">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <span class="text-xs font-medium text-[#52525B]">${car.brand} · ${car.year}</span>
                  <h2 id="vehicle-modal-title" class="text-2xl font-semibold text-[#111111] mt-1">
                    ${car.model}
                  </h2>
                  <p class="text-xs text-[#71717A] mt-1">${fuelList} · ${car.colorName}</p>
                </div>
                <button
                  type="button"
                  data-modal-close
                  aria-label="${t.closeAria}"
                  class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-black/10 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <i class="ri-close-line text-lg" aria-hidden="true"></i>
                </button>
              </div>

              <div class="my-6 flex items-center justify-center h-52 sm:h-64">
                <img
                  src="${car.image}"
                  alt="${car.model}"
                  referrerpolicy="no-referrer"
                  class="max-h-full w-auto max-w-full object-contain mix-blend-multiply"
                />
              </div>

              <div class="grid grid-cols-3 gap-3 pt-4 border-t border-black/8 text-center">
                <div>
                  <div class="text-base font-semibold text-[#111111] tabular-nums">${car.maxTorqueNm} Nm</div>
                  <div class="text-[11px] text-[#71717A]">${g.maxTorque}</div>
                </div>
                <div>
                  <div class="text-base font-semibold text-[#111111] tabular-nums">${formatDecimalComma(car.accelerationSec)} s</div>
                  <div class="text-[11px] text-[#71717A]">${g.acceleration}</div>
                </div>
                <div>
                  <div class="text-base font-semibold text-[#111111] tabular-nums">${car.topSpeedKmh} km/h</div>
                  <div class="text-[11px] text-[#71717A]">${g.topSpeed}</div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div class="space-y-5">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <span class="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                      ${t.directPrice}
                    </span>
                    <div class="${
                      this.currency === 'IDR' ? 'text-2xl sm:text-[26px]' : 'text-3xl'
                    } font-semibold text-[#111111] tabular-nums mt-0.5">
                      ${formatPrice(car.price, this.currency)}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-modal-close
                    aria-label="${t.closeAria}"
                    class="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E4E4E7] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  >
                    <i class="ri-close-line text-lg" aria-hidden="true"></i>
                  </button>
                </div>

                <p class="text-sm text-[#52525B] leading-relaxed">
                  ${localizedDescription}
                </p>

                <dl class="grid grid-cols-2 gap-x-4 gap-y-3 py-4 border-y border-[#F0F0F2] text-sm">
                  <div>
                    <dt class="text-xs text-[#A1A1AA]">${t.drivetrain}</dt>
                    <dd class="font-medium text-[#111111] mt-0.5">${car.drivetrain}</dd>
                  </div>
                  <div>
                    <dt class="text-xs text-[#A1A1AA]">${t.transmission}</dt>
                    <dd class="font-medium text-[#111111] mt-0.5">${car.transmission}</dd>
                  </div>
                  <div>
                    <dt class="text-xs text-[#A1A1AA]">${t.mileage}</dt>
                    <dd class="font-medium text-[#111111] tabular-nums mt-0.5">${formatPriceNumberSpaced(car.mileageKm)} km</dd>
                  </div>
                  <div>
                    <dt class="text-xs text-[#A1A1AA]">${t.inspection}</dt>
                    <dd class="font-medium text-[#111111] mt-0.5">${t.inspectionValue}</dd>
                  </div>
                </dl>

                <div class="bg-[#F6F6F7] rounded-2xl p-4 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold uppercase tracking-[0.05em] text-[#71717A]">
                      ${t.financeEstimator}
                    </span>
                    <span data-monthly-value class="${
                      this.currency === 'IDR' ? 'text-sm sm:text-base' : 'text-base'
                    } font-semibold text-[#111111] tabular-nums whitespace-nowrap">
                      ${formatPrice(monthlyUsd, this.currency)} ${t.perMonth}
                    </span>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <label class="space-y-1.5">
                      <span class="flex justify-between text-[#52525B]">
                        <span>${t.downPayment}</span>
                        <span data-down-label class="font-semibold text-[#111111] tabular-nums">${this.downPaymentPct}%</span>
                      </span>
                      <input
                        type="range"
                        data-down-slider
                        min="10"
                        max="50"
                        step="5"
                        value="${this.downPaymentPct}"
                        class="w-full accent-[#111111] cursor-pointer"
                      />
                    </label>

                    <label class="space-y-1.5">
                      <span class="flex justify-between text-[#52525B]">
                        <span>${t.termLength}</span>
                        <span data-term-label class="font-semibold text-[#111111] tabular-nums">${this.termMonths} ${t.monthsShort}</span>
                      </span>
                      <input
                        type="range"
                        data-term-slider
                        min="24"
                        max="72"
                        step="12"
                        value="${this.termMonths}"
                        class="w-full accent-[#111111] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  data-modal-save
                  aria-pressed="${this.isSaved}"
                  class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#E4E4E7] bg-white text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  <i class="${this.isSaved ? 'ri-bookmark-fill' : 'ri-bookmark-line'} text-base" aria-hidden="true"></i>
                  <span>${this.isSaved ? t.savedInGarage : t.saveToGarage}</span>
                </button>
                <button
                  type="button"
                  data-modal-book
                  class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#111111] text-white text-sm font-medium hover:bg-[#27272A] transition-colors cursor-pointer"
                >
                  <i class="ri-calendar-check-line text-base" aria-hidden="true"></i>
                  <span>${t.bookTestDrive}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    const t = getStrings(this.locale).modal;
    const backdrop = this.container.querySelector<HTMLElement>('[data-modal-backdrop]');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) this.close();
    });

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-modal-close]')
      .forEach((btn) => btn.addEventListener('click', () => this.close()));

    this.container
      .querySelector<HTMLButtonElement>('[data-modal-save]')
      ?.addEventListener('click', () => {
        if (this.currentCar) this.handlers.onToggleSave(this.currentCar.id);
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-modal-book]')
      ?.addEventListener('click', () => {
        if (!this.currentCar) return;
        const selected = this.currentCar;
        this.close();
        this.handlers.onBookTestDrive(selected);
      });

    const downSlider = this.container.querySelector<HTMLInputElement>('[data-down-slider]');
    const termSlider = this.container.querySelector<HTMLInputElement>('[data-term-slider]');

    const updateEstimate = () => {
      if (!this.currentCar) return;
      const monthly = calculateMonthlyEstimate(
        this.currentCar.price,
        this.downPaymentPct,
        this.termMonths,
        4.9
      );
      const monthlyEl = this.container.querySelector<HTMLElement>('[data-monthly-value]');
      const downLabel = this.container.querySelector<HTMLElement>('[data-down-label]');
      const termLabel = this.container.querySelector<HTMLElement>('[data-term-label]');
      if (monthlyEl) monthlyEl.textContent = `${formatPrice(monthly, this.currency)} ${t.perMonth}`;
      if (downLabel) downLabel.textContent = `${this.downPaymentPct}%`;
      if (termLabel) termLabel.textContent = `${this.termMonths} ${t.monthsShort}`;
    };

    downSlider?.addEventListener('input', () => {
      this.downPaymentPct = Number(downSlider.value);
      updateEstimate();
    });

    termSlider?.addEventListener('input', () => {
      this.termMonths = Number(termSlider.value);
      updateEstimate();
    });
  }
}
