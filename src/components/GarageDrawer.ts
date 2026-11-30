import { getStrings } from '../i18n/translations';
import { Car, CurrencyCode, Locale } from '../types';
import { calculateMonthlyEstimate, formatPrice } from '../utils/filters';

export interface GarageDrawerHandlers {
  onRemoveCar: (carId: string) => void;
  onSelectCar: (car: Car) => void;
  onRequestQuote: (cars: Car[]) => void;
}

export class GarageDrawer {
  private container: HTMLElement;
  private handlers: GarageDrawerHandlers;
  private isOpen = false;
  private savedCars: Car[] = [];
  private locale: Locale = 'en';
  private currency: CurrencyCode = 'USD';

  constructor(container: HTMLElement, handlers: GarageDrawerHandlers) {
    this.container = container;
    this.handlers = handlers;

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }

  public setPreferences(locale: Locale, currency: CurrencyCode): void {
    this.locale = locale;
    this.currency = currency;
    if (this.isOpen) {
      this.render();
    }
  }

  public open(
    savedCars: Car[],
    locale: Locale = this.locale,
    currency: CurrencyCode = this.currency
  ): void {
    this.savedCars = savedCars;
    this.locale = locale;
    this.currency = currency;
    this.isOpen = true;
    this.render();
  }

  public updateCars(savedCars: Car[]): void {
    this.savedCars = savedCars;
    if (this.isOpen) {
      this.render();
    }
  }

  public close(): void {
    this.isOpen = false;
    this.container.innerHTML = '';
  }

  private render(): void {
    if (!this.isOpen) return;

    const strings = getStrings(this.locale);
    const t = strings.garage;
    const totalValue = this.savedCars.reduce((sum, car) => sum + car.price, 0);
    const estMonthly = calculateMonthlyEstimate(totalValue, 20, 48, 4.9);

    const itemsHtml =
      this.savedCars.length === 0
        ? `
        <div class="py-14 px-4 text-center space-y-3">
          <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F6F6F7] text-[#71717A]">
            <i class="ri-shopping-bag-3-line text-xl" aria-hidden="true"></i>
          </div>
          <h3 class="text-base font-semibold text-[#111111]">${t.emptyTitle}</h3>
          <p class="text-sm text-[#71717A] max-w-xs mx-auto">
            ${t.emptyDesc}
          </p>
        </div>
      `
        : this.savedCars
            .map(
              (car) => `
          <div class="p-4 rounded-2xl bg-[#F6F6F7] border border-[#ECECEF] flex items-center gap-4">
            <img
              src="${car.image}"
              alt="${car.model}"
              referrerpolicy="no-referrer"
              class="w-24 h-16 object-contain mix-blend-multiply shrink-0"
            />
            <div class="flex-1 min-w-0">
              <button
                type="button"
                data-garage-inspect="${car.id}"
                class="text-sm font-semibold text-[#111111] hover:underline text-left truncate block w-full cursor-pointer"
              >${car.model}</button>
              <p class="text-xs text-[#71717A] mt-0.5 truncate">${car.fuelTypes.map((f) => strings.fuelLabels[f]).join(' · ')}</p>
              <p class="text-sm font-semibold text-[#111111] tabular-nums mt-1">${formatPrice(car.price, this.currency)}</p>
            </div>
            <button
              type="button"
              data-garage-remove="${car.id}"
              aria-label="${car.model} ${t.removeAriaPrefix}"
              class="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E4E4E7] bg-white text-[#71717A] hover:text-[#111111] hover:border-[#111111] transition-colors cursor-pointer shrink-0"
            >
              <i class="ri-delete-bin-line text-sm" aria-hidden="true"></i>
            </button>
          </div>
        `
            )
            .join('');

    this.container.innerHTML = `
      <div
        data-garage-backdrop
        class="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-label="${t.title}"
      >
        <div class="w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl border-l border-[#E4E4E7]">
          <div class="px-6 py-5 border-b border-[#F0F0F2] flex items-center justify-between">
            <div>
              <h2 class="text-lg font-semibold text-[#111111]">${t.title}</h2>
              <p class="text-xs text-[#71717A] tabular-nums">${this.savedCars.length} ${this.savedCars.length === 1 ? t.shortlistedSingular : t.shortlistedPlural}</p>
            </div>
            <button
              type="button"
              data-garage-close
              aria-label="${t.closeAria}"
              class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E4E4E7] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <i class="ri-close-line text-lg" aria-hidden="true"></i>
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-6 space-y-3">
            ${itemsHtml}
          </div>

          ${
            this.savedCars.length > 0
              ? `
            <div class="p-6 border-t border-[#F0F0F2] bg-[#FAFAFB] space-y-4">
              <div class="space-y-1.5 text-sm">
                <div class="flex items-center justify-between text-[#52525B] gap-2">
                  <span>${t.combinedValue}</span>
                  <span class="font-semibold text-[#111111] tabular-nums whitespace-nowrap">${formatPrice(totalValue, this.currency)}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-[#71717A] gap-2">
                  <span>${t.estFinancing}</span>
                  <span class="tabular-nums whitespace-nowrap">${formatPrice(estMonthly, this.currency)} ${t.perMonth}</span>
                </div>
              </div>
              <button
                type="button"
                data-garage-quote
                class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#111111] text-white text-sm font-medium hover:bg-[#27272A] transition-colors cursor-pointer"
              >
                <i class="ri-calendar-check-line text-base" aria-hidden="true"></i>
                <span>${t.scheduleBtn}</span>
              </button>
            </div>
          `
              : ''
          }
        </div>
      </div>
    `;

    this.container
      .querySelector<HTMLElement>('[data-garage-backdrop]')
      ?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) this.close();
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-garage-close]')
      ?.addEventListener('click', () => this.close());

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-garage-remove]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.garageRemove;
          if (id) this.handlers.onRemoveCar(id);
        });
      });

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-garage-inspect]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.garageInspect;
          const car = this.savedCars.find((c) => c.id === id);
          if (car) {
            this.close();
            this.handlers.onSelectCar(car);
          }
        });
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-garage-quote]')
      ?.addEventListener('click', () => {
        const list = [...this.savedCars];
        this.close();
        this.handlers.onRequestQuote(list);
      });
  }
}
