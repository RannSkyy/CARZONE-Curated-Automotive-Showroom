import { animateCardsEnter, bindCardHover } from '../animations/scrollEffects';
import { getStrings } from '../i18n/translations';
import { Car, CurrencyCode, Locale, SortOption, ViewMode } from '../types';
import { formatDecimalComma, formatPrice } from '../utils/filters';

export interface CarGridHandlers {
  onSelectCar: (car: Car) => void;
  onSortChange: (sortBy: SortOption) => void;
  onViewModeChange: (viewMode: ViewMode) => void;
  onResetFilters: () => void;
  onOpenMobileFilters: () => void;
}

export class CarGrid {
  private container: HTMLElement;
  private handlers: CarGridHandlers;
  private sortMenuOpen = false;
  private cars: Car[] = [];
  private sortBy: SortOption = 'popular';
  private viewMode: ViewMode = 'grid';
  private savedIds: Set<string> = new Set();
  private locale: Locale = 'en';
  private currency: CurrencyCode = 'USD';

  constructor(container: HTMLElement, handlers: CarGridHandlers) {
    this.container = container;
    this.handlers = handlers;

    document.addEventListener('click', (e) => {
      if (
        this.sortMenuOpen &&
        !(e.target as HTMLElement)?.closest('[data-sort-dropdown]')
      ) {
        this.sortMenuOpen = false;
        this.updateSortDropdownVisibility();
      }
    });
  }

  public render(
    cars: Car[],
    sortBy: SortOption,
    viewMode: ViewMode,
    savedIds: Set<string>,
    locale: Locale = this.locale,
    currency: CurrencyCode = this.currency
  ): void {
    this.cars = cars;
    this.sortBy = sortBy;
    this.viewMode = viewMode;
    this.savedIds = savedIds;
    this.locale = locale;
    this.currency = currency;
    this.sortMenuOpen = false;

    const t = getStrings(this.locale);

    const sortOptionsHtml = (Object.keys(t.sortLabels) as SortOption[])
      .map((option) => {
        const active = option === this.sortBy;
        return `
          <button
            type="button"
            role="option"
            aria-selected="${active}"
            data-sort-option="${option}"
            class="w-full text-left px-3.5 py-2 text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
              active
                ? 'bg-[#F4F4F5] font-semibold text-[#111111]'
                : 'text-[#52525B] hover:bg-[#F9FAFB] hover:text-[#111111]'
            }"
          >
            <span>${t.sortLabels[option]}</span>
            ${
              active
                ? '<i class="ri-check-line text-sm text-[#111111]" aria-hidden="true"></i>'
                : ''
            }
          </button>
        `;
      })
      .join('');

    const cardsHtml =
      this.cars.length === 0
        ? this.renderEmptyState()
        : this.cars.map((car, idx) => this.renderCarCard(car, idx === 0)).join('');

    this.container.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-baseline gap-2.5">
            <h1 class="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#111111]">
              ${t.grid.inStock}
            </h1>
            <span
              data-stock-count
              class="text-[22px] sm:text-[26px] font-normal text-[#A1A1AA] tabular-nums"
            >(${this.cars.length})</span>
          </div>

          <div class="flex items-center gap-2.5">
            <button
              type="button"
              data-open-mobile-filters
              class="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#111111] hover:border-[#111111] transition-colors"
            >
              <i class="ri-equalizer-line text-sm" aria-hidden="true"></i>
              <span>${t.grid.filtersBtn}</span>
            </button>

            <div class="relative" data-sort-dropdown>
              <button
                type="button"
                data-sort-trigger
                aria-haspopup="listbox"
                aria-expanded="false"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>${t.sortLabels[this.sortBy]}</span>
                <i class="ri-arrow-down-line text-xs text-[#71717A]" aria-hidden="true"></i>
              </button>
              <div
                data-sort-menu
                role="listbox"
                aria-label="${t.grid.sortAria}"
                class="hidden absolute right-0 mt-2 w-48 py-1.5 bg-white border border-[#E4E4E7] rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.08)] z-30"
              >
                ${sortOptionsHtml}
              </div>
            </div>

            <div class="hidden sm:flex items-center gap-1.5" role="group" aria-label="${t.grid.viewModeAria}">
              <button
                type="button"
                data-view-mode="grid"
                aria-label="${t.grid.gridViewAria}"
                aria-pressed="${this.viewMode === 'grid'}"
                class="inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                  this.viewMode === 'grid'
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E4E4E7] bg-white text-[#71717A] hover:text-[#111111]'
                }"
              >
                <i class="ri-layout-grid-fill text-[15px]" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                data-view-mode="list"
                aria-label="${t.grid.listViewAria}"
                aria-pressed="${this.viewMode === 'list'}"
                class="inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                  this.viewMode === 'list'
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E4E4E7] bg-white text-[#71717A] hover:text-[#111111]'
                }"
              >
                <i class="ri-list-check text-[15px]" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </div>

        <div
          data-cars-grid
          class="${
            this.viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
              : 'grid grid-cols-1 gap-4'
          }"
        >
          ${cardsHtml}
        </div>
      </div>
    `;

    this.bindEvents();

    const cardEls = Array.from(
      this.container.querySelectorAll<HTMLElement>('[data-car-card]')
    );
    animateCardsEnter(cardEls);
    cardEls.forEach((card) => bindCardHover(card));
  }

  private renderCarCard(car: Car, isLeadFeatured: boolean): string {
    const t = getStrings(this.locale);
    const isFeaturedCard = isLeadFeatured && car.featured;
    const isSaved = this.savedIds.has(car.id);
    const fuelSubtitle = car.fuelTypes.map((f) => t.fuelLabels[f]).join(' · ');
    const priceLabel = formatPrice(car.price, this.currency);
    const priceTextClass =
      this.currency === 'IDR' ? 'text-[14px] sm:text-[15px]' : 'text-[16px]';

    if (this.viewMode === 'list') {
      return `
        <article
          data-car-card="${car.id}"
          class="${
            isFeaturedCard ? 'car-card-featured' : 'car-card-surface'
          } rounded-[20px] p-5 sm:p-6 border border-[#ECECEF] flex flex-col sm:flex-row items-center gap-6 cursor-pointer transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)]"
        >
          <div class="w-full sm:w-64 shrink-0 flex items-center justify-center">
            <img
              data-car-image
              src="${car.image}"
              alt="${car.model}"
              referrerpolicy="no-referrer"
              class="w-full h-36 object-contain mix-blend-multiply select-none"
            />
          </div>

          <div class="flex-1 w-full flex flex-col justify-between gap-5">
            <div class="flex items-start justify-between gap-4">
              <div>
                <h2 class="text-[17px] font-semibold text-[#111111] leading-snug">${car.model}</h2>
                <p class="text-[12px] text-[#71717A] mt-0.5">${fuelSubtitle}${isSaved ? ` · ${t.grid.savedBadge}` : ''}</p>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <span class="${priceTextClass} font-semibold text-[#111111] tabular-nums whitespace-nowrap">
                  ${priceLabel}
                </span>
                <button
                  type="button"
                  data-car-open="${car.id}"
                  aria-label="${t.grid.viewDetailsPrefix} ${car.model}"
                  class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 bg-white/75 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <i data-car-arrow class="ri-arrow-right-up-line text-base" aria-hidden="true"></i>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-4 pt-3 border-t border-black/6 text-center sm:text-left">
              <div>
                <div class="text-[14px] font-semibold text-[#111111] tabular-nums">${car.maxTorqueNm} Nm</div>
                <div class="text-[11px] text-[#71717A] mt-0.5">${t.grid.maxTorque}</div>
              </div>
              <div>
                <div class="text-[14px] font-semibold text-[#111111] tabular-nums">${formatDecimalComma(car.accelerationSec)} s</div>
                <div class="text-[11px] text-[#71717A] mt-0.5">${t.grid.acceleration}</div>
              </div>
              <div>
                <div class="text-[14px] font-semibold text-[#111111] tabular-nums">${car.topSpeedKmh} km/h</div>
                <div class="text-[11px] text-[#71717A] mt-0.5">${t.grid.topSpeed}</div>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article
        data-car-card="${car.id}"
        class="${
          isFeaturedCard ? 'car-card-featured' : 'car-card-surface'
        } rounded-[20px] p-5 sm:p-6 border border-[#ECECEF] flex flex-col justify-between min-h-[340px] cursor-pointer transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)]"
      >
        <div class="flex items-start justify-between gap-2.5">
          <div class="min-w-0">
            <h2 class="text-[16px] sm:text-[17px] font-semibold text-[#111111] leading-snug truncate">
              ${car.model}
            </h2>
            <p class="text-[12px] text-[#71717A] mt-0.5 truncate">
              ${fuelSubtitle}${isSaved ? ` · ${t.grid.savedBadge}` : ''}
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <span class="${priceTextClass} font-semibold text-[#111111] tabular-nums whitespace-nowrap">
              ${priceLabel}
            </span>
            <button
              type="button"
              data-car-open="${car.id}"
              aria-label="${t.grid.viewDetailsPrefix} ${car.model}"
              class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 bg-white/75 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <i data-car-arrow class="ri-arrow-right-up-line text-base" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div class="my-4 flex items-center justify-center h-[168px]">
          <img
            data-car-image
            src="${car.image}"
            alt="${car.model} studio photograph"
            referrerpolicy="no-referrer"
            class="max-h-full w-auto max-w-[92%] object-contain mix-blend-multiply select-none"
          />
        </div>

        <div class="grid grid-cols-3 gap-2 pt-2 text-center">
          <div>
            <div class="text-[14px] font-semibold text-[#111111] tabular-nums">${car.maxTorqueNm} Nm</div>
            <div class="text-[11px] text-[#71717A] mt-0.5">${t.grid.maxTorque}</div>
          </div>
          <div>
            <div class="text-[14px] font-semibold text-[#111111] tabular-nums">${formatDecimalComma(car.accelerationSec)} s</div>
            <div class="text-[11px] text-[#71717A] mt-0.5">${t.grid.acceleration}</div>
          </div>
          <div>
            <div class="text-[14px] font-semibold text-[#111111] tabular-nums">${car.topSpeedKmh} km/h</div>
            <div class="text-[11px] text-[#71717A] mt-0.5">${t.grid.topSpeed}</div>
          </div>
        </div>
      </article>
    `;
  }

  private renderEmptyState(): string {
    const t = getStrings(this.locale).grid;
    return `
      <div class="col-span-full py-16 px-6 rounded-[20px] bg-[#F6F6F7] border border-[#ECECEF] text-center space-y-4">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-[#E4E4E7] text-[#111111]">
          <i class="ri-car-line text-xl" aria-hidden="true"></i>
        </div>
        <div class="space-y-1.5">
          <h3 class="text-base font-semibold text-[#111111]">${t.emptyTitle}</h3>
          <p class="text-sm text-[#71717A] max-w-md mx-auto">
            ${t.emptyDesc}
          </p>
        </div>
        <button
          type="button"
          data-empty-reset
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-sm font-medium hover:bg-[#27272A] transition-colors cursor-pointer"
        >
          <i class="ri-refresh-line text-sm" aria-hidden="true"></i>
          <span>${t.emptyReset}</span>
        </button>
      </div>
    `;
  }

  private updateSortDropdownVisibility(): void {
    const menu = this.container.querySelector<HTMLElement>('[data-sort-menu]');
    const trigger = this.container.querySelector<HTMLButtonElement>('[data-sort-trigger]');
    if (menu) menu.classList.toggle('hidden', !this.sortMenuOpen);
    if (trigger) trigger.setAttribute('aria-expanded', String(this.sortMenuOpen));
  }

  private bindEvents(): void {
    this.container
      .querySelector<HTMLButtonElement>('[data-open-mobile-filters]')
      ?.addEventListener('click', () => this.handlers.onOpenMobileFilters());

    this.container
      .querySelector<HTMLButtonElement>('[data-sort-trigger]')
      ?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.sortMenuOpen = !this.sortMenuOpen;
        this.updateSortDropdownVisibility();
      });

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-sort-option]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextSort = btn.dataset.sortOption as SortOption;
          this.sortMenuOpen = false;
          this.updateSortDropdownVisibility();
          this.handlers.onSortChange(nextSort);
        });
      });

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-view-mode]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.viewMode as ViewMode;
          this.handlers.onViewModeChange(nextMode);
        });
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-empty-reset]')
      ?.addEventListener('click', () => this.handlers.onResetFilters());

    this.container
      .querySelectorAll<HTMLElement>('[data-car-card]')
      .forEach((cardEl) => {
        cardEl.addEventListener('click', () => {
          const id = cardEl.dataset.carCard;
          const car = this.cars.find((c) => c.id === id);
          if (car) this.handlers.onSelectCar(car);
        });
      });
  }
}
