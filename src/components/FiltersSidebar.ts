import { BRAND_LIST, FUEL_TYPES, PRICE_BOUNDS } from '../data/cars';
import { getStrings } from '../i18n/translations';
import { BrandName, Car, CurrencyCode, FilterState, FuelType, Locale } from '../types';
import {
  computePriceHistogram,
  convertCurrencyToUsd,
  formatPrice,
  formatPriceInputValue,
} from '../utils/filters';

export interface FiltersSidebarHandlers {
  onChange: (next: Partial<FilterState>) => void;
  onReset: () => void;
}

export class FiltersSidebar {
  private desktopContainer: HTMLElement;
  private mobileDrawerBody: HTMLElement;
  private allCars: Car[];
  private state: FilterState;
  private handlers: FiltersSidebarHandlers;
  private locale: Locale = 'en';
  private currency: CurrencyCode = 'USD';

  constructor(
    desktopContainer: HTMLElement,
    mobileDrawerBody: HTMLElement,
    allCars: Car[],
    initialState: FilterState,
    handlers: FiltersSidebarHandlers,
    locale: Locale = 'en',
    currency: CurrencyCode = 'USD'
  ) {
    this.desktopContainer = desktopContainer;
    this.mobileDrawerBody = mobileDrawerBody;
    this.allCars = allCars;
    this.state = initialState;
    this.handlers = handlers;
    this.locale = locale;
    this.currency = currency;
    this.render();
  }

  public updateState(
    nextState: FilterState,
    locale: Locale = this.locale,
    currency: CurrencyCode = this.currency
  ): void {
    this.state = nextState;
    this.locale = locale;
    this.currency = currency;
    this.render();
  }

  private render(): void {
    this.renderInto(this.desktopContainer, 'desktop');
    this.renderInto(this.mobileDrawerBody, 'mobile');
  }

  private renderInto(root: HTMLElement, scope: 'desktop' | 'mobile'): void {
    const t = getStrings(this.locale);
    const activeSearch =
      root.querySelector<HTMLInputElement>('[data-filter-search]') ===
      document.activeElement;
    const selectionStart =
      root.querySelector<HTMLInputElement>('[data-filter-search]')
        ?.selectionStart ?? null;

    const histogram = computePriceHistogram(
      this.allCars,
      PRICE_BOUNDS.min,
      PRICE_BOUNDS.max,
      this.state.priceMin,
      this.state.priceMax,
      24
    );

    const minPct =
      ((this.state.priceMin - PRICE_BOUNDS.min) /
        (PRICE_BOUNDS.max - PRICE_BOUNDS.min)) *
      100;
    const maxPct =
      ((this.state.priceMax - PRICE_BOUNDS.min) /
        (PRICE_BOUNDS.max - PRICE_BOUNDS.min)) *
      100;

    const fuelButtonsHtml = FUEL_TYPES.map((fuel) => {
      const isActive = this.state.fuelTypes.includes(fuel);
      return `
        <button
          type="button"
          data-fuel-btn="${fuel}"
          aria-pressed="${isActive}"
          class="px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
            isActive
              ? 'bg-[#111111] text-white border border-[#111111]'
              : 'bg-white text-[#52525B] border border-[#E4E4E7] hover:border-[#111111] hover:text-[#111111]'
          }"
        >${t.fuelLabels[fuel]}</button>
      `;
    }).join('');

    const histogramBarsHtml = histogram
      .map(
        (bin) => `
      <div
        class="flex-1 rounded-t-[2px] transition-colors duration-150 ${
          bin.inSelectedRange ? 'bg-[#111111]' : 'bg-[#EAEAEF]'
        }"
        style="height: ${bin.heightPercent}%"
        title="${formatPrice(bin.min, this.currency)} – ${formatPrice(bin.max, this.currency)} (${bin.count})"
      ></div>
    `
      )
      .join('');

    const brandCheckboxesHtml = BRAND_LIST.map((brand) => {
      const isChecked = this.state.brands.includes(brand);
      const count = this.allCars.filter((c) => c.brand === brand).length;
      return `
        <label class="flex items-center justify-between py-1 cursor-pointer group select-none">
          <span class="flex items-center gap-3">
            <input
              type="checkbox"
              data-brand-checkbox="${brand}"
              class="sr-only"
              ${isChecked ? 'checked' : ''}
            />
            <span
              class="w-[18px] h-[18px] rounded-[5px] flex items-center justify-center border transition-colors duration-150 ${
                isChecked
                  ? 'bg-[#111111] border-[#111111] text-white'
                  : 'bg-white border-[#D4D4D8] group-hover:border-[#111111]'
              }"
            >
              ${
                isChecked
                  ? '<i class="ri-check-line text-[12px] leading-none" aria-hidden="true"></i>'
                  : ''
              }
            </span>
            <span class="text-[14px] transition-colors ${
              isChecked
                ? 'font-semibold text-[#111111]'
                : 'font-normal text-[#71717A] group-hover:text-[#111111]'
            }">${brand}</span>
          </span>
          <span class="text-[11px] text-[#A1A1AA] tabular-nums">${count}</span>
        </label>
      `;
    }).join('');

    const hasFilters =
      this.state.search.trim().length > 0 ||
      this.state.fuelTypes.length > 0 ||
      this.state.brands.length > 0 ||
      this.state.priceMin !== PRICE_BOUNDS.min ||
      this.state.priceMax !== PRICE_BOUNDS.max;

    const currencySymbol = t.currencyPrefix[this.currency];
    const inputTextClass =
      this.currency === 'IDR'
        ? 'text-[11.5px] font-medium'
        : 'text-[13px] font-medium';

    root.innerHTML = `
      <div class="space-y-7">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E4E4E7] text-[#111111]">
              <i class="ri-equalizer-line text-sm" aria-hidden="true"></i>
            </span>
            <h2 class="text-[16px] font-semibold text-[#111111]">${t.filters.heading}</h2>
          </div>
          ${
            hasFilters
              ? `<button
                  type="button"
                  data-reset-filters
                  class="text-xs font-medium text-[#71717A] hover:text-[#111111] underline underline-offset-4 transition-colors cursor-pointer"
                >${t.filters.showAll}</button>`
              : ''
          }
        </div>

        <div class="relative">
          <i
            class="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] text-sm pointer-events-none"
            aria-hidden="true"
          ></i>
          <input
            type="search"
            id="car-search-${scope}"
            data-filter-search
            value="${escapeAttr(this.state.search)}"
            placeholder="${t.filters.searchPlaceholder}"
            aria-label="${t.filters.searchAria}"
            class="w-full pl-9 pr-3 py-2.5 text-[13px] text-[#111111] placeholder:text-[#A1A1AA] bg-white border border-[#E4E4E7] rounded-xl focus:outline-none focus:border-[#111111] transition-colors"
          />
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-semibold tracking-[0.06em] text-[#A1A1AA] uppercase">${t.filters.fuelType}</span>
            ${
              this.state.fuelTypes.length > 0
                ? `<button type="button" data-clear-fuels class="text-[11px] font-medium text-[#71717A] hover:text-[#111111] cursor-pointer">${t.filters.clear}</button>`
                : ''
            }
          </div>
          <div class="flex flex-wrap gap-2">
            ${fuelButtonsHtml}
          </div>
        </div>

        <div class="space-y-3">
          <span class="block text-[11px] font-semibold tracking-[0.06em] text-[#A1A1AA] uppercase">${t.filters.price} (${this.currency})</span>

          <div class="pt-1">
            <div class="h-9 flex items-end gap-[3px] px-0.5 mb-0" aria-hidden="true">
              ${histogramBarsHtml}
            </div>

            <div class="relative h-5 flex items-center">
              <div class="w-full h-[3px] bg-[#E4E4E7] rounded-full relative">
                <div
                  class="absolute top-0 h-[3px] bg-[#111111] rounded-full"
                  style="left: ${minPct}%; right: ${100 - maxPct}%"
                ></div>
              </div>
              <input
                type="range"
                data-price-range-min
                min="${PRICE_BOUNDS.min}"
                max="${PRICE_BOUNDS.max}"
                step="${PRICE_BOUNDS.step}"
                value="${this.state.priceMin}"
                aria-label="${t.filters.minSliderAria}"
                class="dual-range-input absolute inset-0 w-full h-5 m-0"
              />
              <input
                type="range"
                data-price-range-max
                min="${PRICE_BOUNDS.min}"
                max="${PRICE_BOUNDS.max}"
                step="${PRICE_BOUNDS.step}"
                value="${this.state.priceMax}"
                aria-label="${t.filters.maxSliderAria}"
                class="dual-range-input absolute inset-0 w-full h-5 m-0"
              />
            </div>
          </div>

          <div class="flex items-center gap-1.5">
            <label class="flex-1 min-w-0 flex items-center gap-1 px-2 py-2 border border-[#E4E4E7] rounded-lg bg-white text-[12px] text-[#111111] tabular-nums focus-within:border-[#111111]">
              <span class="text-[#71717A] shrink-0">${currencySymbol}</span>
              <input
                type="text"
                inputmode="numeric"
                data-price-input-min
                aria-label="${t.filters.minInputAria}"
                value="${formatPriceInputValue(this.state.priceMin, this.currency)}"
                class="w-full min-w-0 bg-transparent ${inputTextClass} text-[#111111] focus:outline-none tabular-nums"
              />
            </label>
            <span class="text-[#A1A1AA] text-xs shrink-0" aria-hidden="true">–</span>
            <label class="flex-1 min-w-0 flex items-center gap-1 px-2 py-2 border border-[#E4E4E7] rounded-lg bg-white text-[12px] text-[#111111] tabular-nums focus-within:border-[#111111]">
              <span class="text-[#71717A] shrink-0">${currencySymbol}</span>
              <input
                type="text"
                inputmode="numeric"
                data-price-input-max
                aria-label="${t.filters.maxInputAria}"
                value="${formatPriceInputValue(this.state.priceMax, this.currency)}"
                class="w-full min-w-0 bg-transparent ${inputTextClass} text-[#111111] focus:outline-none tabular-nums"
              />
            </label>
          </div>
        </div>

        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-semibold tracking-[0.06em] text-[#A1A1AA] uppercase">${t.filters.brands}</span>
            ${
              this.state.brands.length > 0
                ? `<button type="button" data-clear-brands class="text-[11px] font-medium text-[#71717A] hover:text-[#111111] cursor-pointer">${t.filters.allBrands}</button>`
                : ''
            }
          </div>
          <div class="space-y-1">
            ${brandCheckboxesHtml}
          </div>
        </div>
      </div>
    `;

    const searchInput = root.querySelector<HTMLInputElement>('[data-filter-search]');
    if (searchInput) {
      if (activeSearch) {
        searchInput.focus();
        if (selectionStart !== null) {
          searchInput.setSelectionRange(selectionStart, selectionStart);
        }
      }
      searchInput.addEventListener('input', () => {
        this.handlers.onChange({ search: searchInput.value });
      });
    }

    root.querySelector<HTMLButtonElement>('[data-reset-filters]')?.addEventListener(
      'click',
      () => this.handlers.onReset()
    );

    root.querySelector<HTMLButtonElement>('[data-clear-fuels]')?.addEventListener(
      'click',
      () => this.handlers.onChange({ fuelTypes: [] })
    );

    root.querySelector<HTMLButtonElement>('[data-clear-brands]')?.addEventListener(
      'click',
      () => this.handlers.onChange({ brands: [] })
    );

    root.querySelectorAll<HTMLButtonElement>('[data-fuel-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fuel = btn.dataset.fuelBtn as FuelType;
        const exists = this.state.fuelTypes.includes(fuel);
        const nextFuels = exists
          ? this.state.fuelTypes.filter((f) => f !== fuel)
          : [...this.state.fuelTypes, fuel];
        this.handlers.onChange({ fuelTypes: nextFuels });
      });
    });

    root
      .querySelectorAll<HTMLInputElement>('[data-brand-checkbox]')
      .forEach((checkbox) => {
        checkbox.addEventListener('change', () => {
          const brand = checkbox.dataset.brandCheckbox as BrandName;
          const nextBrands = checkbox.checked
            ? [...this.state.brands, brand]
            : this.state.brands.filter((b) => b !== brand);
          this.handlers.onChange({ brands: nextBrands });
        });
      });

    const minSlider = root.querySelector<HTMLInputElement>('[data-price-range-min]');
    const maxSlider = root.querySelector<HTMLInputElement>('[data-price-range-max]');
    const minInput = root.querySelector<HTMLInputElement>('[data-price-input-min]');
    const maxInput = root.querySelector<HTMLInputElement>('[data-price-input-max]');

    minSlider?.addEventListener('input', () => {
      const nextMin = Math.min(Number(minSlider.value), this.state.priceMax - 1000);
      this.handlers.onChange({ priceMin: nextMin });
    });

    maxSlider?.addEventListener('input', () => {
      const nextMax = Math.max(Number(maxSlider.value), this.state.priceMin + 1000);
      this.handlers.onChange({ priceMax: nextMax });
    });

    const commitNumericInput = (input: HTMLInputElement, type: 'min' | 'max') => {
      const rawDigits = input.value.replace(/\D/g, '');
      const parsedRaw = rawDigits ? Number(rawDigits) : null;
      const parsedUsd =
        parsedRaw !== null
          ? convertCurrencyToUsd(parsedRaw, this.currency)
          : PRICE_BOUNDS.min;
      if (type === 'min') {
        const clamped = Math.max(
          PRICE_BOUNDS.min,
          Math.min(parsedUsd, this.state.priceMax - 1000)
        );
        this.handlers.onChange({ priceMin: clamped });
      } else {
        const clamped = Math.min(
          PRICE_BOUNDS.max,
          Math.max(parsedUsd, this.state.priceMin + 1000)
        );
        this.handlers.onChange({ priceMax: clamped });
      }
    };

    minInput?.addEventListener('change', () => commitNumericInput(minInput, 'min'));
    maxInput?.addEventListener('change', () => commitNumericInput(maxInput, 'max'));
  }
}

function escapeAttr(value: string): string {
  return value.replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}
