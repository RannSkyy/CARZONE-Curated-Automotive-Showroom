import {
  destroyAnimations,
  initLenisSmoothScroll,
  initSectionRevealAnimations,
  initTestimonialsHorizontalScroll,
  initWordReveals,
  refreshScrollTriggers,
  scrollToTarget,
} from './animations/scrollEffects';
import {
  renderAboutSection,
  TestimonialsSection,
} from './components/AboutAndTestimonials';
import { AccountModal } from './components/AccountModal';
import { CarGrid } from './components/CarGrid';
import { ContactSection, FaqSection, renderFooter } from './components/FaqAndContact';
import { FiltersSidebar } from './components/FiltersSidebar';
import { GarageDrawer } from './components/GarageDrawer';
import { Navbar, NavSectionId } from './components/Navbar';
import { VehicleModal } from './components/VehicleModal';
import { CARS_CATALOG, PRICE_BOUNDS } from './data/cars';
import { getStrings } from './i18n/translations';
import { Car, CurrencyCode, FilterState, InquiryRecord, Locale } from './types';
import { filterAndSortCars } from './utils/filters';

const SAVED_STORAGE_KEY = 'carzone_saved_garage';
const INQUIRIES_STORAGE_KEY = 'carzone_inquiries';
const LOCALE_STORAGE_KEY = 'carzone_locale';
const CURRENCY_STORAGE_KEY = 'carzone_currency';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  fuelTypes: ['Gasoline', 'Diesel'],
  brands: ['BMW'],
  priceMin: PRICE_BOUNDS.defaultMin,
  priceMax: PRICE_BOUNDS.defaultMax,
  sortBy: 'popular',
  viewMode: 'grid',
};

const FULL_RESET_FILTERS: FilterState = {
  search: '',
  fuelTypes: [],
  brands: [],
  priceMin: PRICE_BOUNDS.min,
  priceMax: PRICE_BOUNDS.max,
  sortBy: 'popular',
  viewMode: 'grid',
};

function readSavedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function writeSavedIds(ids: Set<string>): void {
  try {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Ignore storage quota errors
  }
}

function readInquiries(): InquiryRecord[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeInquiries(records: InquiryRecord[]): void {
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

function readLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

function writeLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }
}

function readCurrency(): CurrencyCode {
  try {
    const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return stored === 'IDR' ? 'IDR' : 'USD';
  } catch {
    return 'USD';
  }
}

function writeCurrency(currency: CurrencyCode): void {
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Ignore storage errors
  }
}

class CarzoneApp {
  private filterState: FilterState = { ...DEFAULT_FILTERS };
  private savedIds: Set<string> = readSavedIds();
  private inquiries: InquiryRecord[] = readInquiries();
  private locale: Locale = readLocale();
  private currency: CurrencyCode = readCurrency();

  private navbar!: Navbar;
  private filtersSidebar!: FiltersSidebar;
  private carGrid!: CarGrid;
  private vehicleModal!: VehicleModal;
  private garageDrawer!: GarageDrawer;
  private accountModal!: AccountModal;
  private testimonialsSection!: TestimonialsSection;
  private faqSection!: FaqSection;
  private contactSection!: ContactSection;
  private navigateToSection!: (sectionId: NavSectionId) => void;
  private testimonialsControl!: {
    scrollByCard: (dir: -1 | 1) => void;
    refresh: () => void;
  };
  private mobileFilterOpen = false;

  public mount(): void {
    const root = document.getElementById('root');
    if (!root) return;

    document.documentElement.lang = this.locale;
    const tNav = getStrings(this.locale).nav;

    root.innerHTML = `
      <div id="home" class="min-h-screen px-2 sm:px-5 lg:px-8 py-2 sm:py-6">
        <div class="max-w-[1360px] mx-auto bg-white rounded-[24px] shadow-[0_10px_42px_rgba(0,0,0,0.045)] border border-black/[0.04] overflow-x-clip">
          <div id="navbar-mount"></div>

          <main id="cars" class="px-5 sm:px-8 lg:px-10 pt-7 pb-14">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <aside
                aria-label="Vehicle filters"
                id="filters-desktop-mount"
                class="hidden lg:block lg:col-span-3 lg:sticky lg:top-24"
              ></aside>
              <section
                aria-label="In stock vehicles"
                id="car-grid-mount"
                class="lg:col-span-9"
              ></section>
            </div>
          </main>

          <div id="about-mount"></div>
          <div id="testimonials-mount"></div>
          <div id="faq-mount"></div>
          <div id="contact-mount"></div>
          <div id="footer-mount"></div>
        </div>
      </div>

      <div id="mobile-filter-drawer" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-start" role="dialog" aria-modal="true" aria-label="Vehicle filters">
        <div class="w-full max-w-xs bg-white h-full overflow-y-auto p-6 shadow-2xl">
          <div class="flex items-center justify-between pb-4 mb-5 border-b border-[#F0F0F2]">
            <span id="mobile-filter-title" class="text-sm font-semibold text-[#111111]">${tNav.filterInventoryTitle}</span>
            <button
              type="button"
              id="close-mobile-filters"
              aria-label="${tNav.closeFiltersAria}"
              class="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E4E4E7] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              <i class="ri-close-line text-base" aria-hidden="true"></i>
            </button>
          </div>
          <div id="filters-mobile-mount"></div>
        </div>
      </div>

      <div id="vehicle-modal-mount"></div>
      <div id="garage-drawer-mount"></div>
      <div id="account-modal-mount"></div>

      <button
        type="button"
        id="back-to-top-btn"
        aria-label="${tNav.backToTopAria}"
        class="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium shadow-[0_8px_24px_rgba(0,0,0,0.2)] opacity-0 pointer-events-none translate-y-3 transition-all duration-200 hover:bg-[#27272A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <i class="ri-arrow-up-line text-sm" aria-hidden="true"></i>
        <span id="back-to-top-label" class="hidden sm:inline">${tNav.backToTop}</span>
      </button>
    `;

    this.navigateToSection = (sectionId: NavSectionId) => {
      if (sectionId === 'home') {
        scrollToTarget(0);
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        scrollToTarget(target);
      }
    };

    this.navbar = new Navbar(
      document.getElementById('navbar-mount')!,
      {
        onNavigate: this.navigateToSection,
        onOpenGarage: () =>
          this.garageDrawer.open(
            this.getSavedCars(),
            this.locale,
            this.currency
          ),
        onOpenAccount: () =>
          this.accountModal.open(this.inquiries, this.locale),
        onChangeLocale: (nextLocale) => this.setLocale(nextLocale),
        onChangeCurrency: (nextCurrency) => this.setCurrency(nextCurrency),
      },
      this.locale,
      this.currency
    );
    this.navbar.setCounts(this.savedIds.size, this.inquiries.length);

    this.filtersSidebar = new FiltersSidebar(
      document.getElementById('filters-desktop-mount')!,
      document.getElementById('filters-mobile-mount')!,
      CARS_CATALOG,
      this.filterState,
      {
        onChange: (patch) => {
          this.filterState = { ...this.filterState, ...patch };
          this.syncInventoryUI();
        },
        onReset: () => {
          this.filterState = {
            ...FULL_RESET_FILTERS,
            viewMode: this.filterState.viewMode,
          };
          this.syncInventoryUI();
        },
      },
      this.locale,
      this.currency
    );

    this.carGrid = new CarGrid(document.getElementById('car-grid-mount')!, {
      onSelectCar: (car) =>
        this.vehicleModal.open(
          car,
          this.savedIds.has(car.id),
          this.locale,
          this.currency
        ),
      onSortChange: (sortBy) => {
        this.filterState = { ...this.filterState, sortBy };
        this.syncInventoryUI();
      },
      onViewModeChange: (viewMode) => {
        this.filterState = { ...this.filterState, viewMode };
        this.syncInventoryUI();
      },
      onResetFilters: () => {
        this.filterState = {
          ...FULL_RESET_FILTERS,
          viewMode: this.filterState.viewMode,
        };
        this.syncInventoryUI();
      },
      onOpenMobileFilters: () => this.setMobileFilterOpen(true),
    });

    this.vehicleModal = new VehicleModal(
      document.getElementById('vehicle-modal-mount')!,
      {
        onToggleSave: (carId) => this.toggleSavedCar(carId),
        onBookTestDrive: (car) => {
          const msg = getStrings(this.locale).contact.prefillTestDrive(
            car.model,
            car.year
          );
          this.contactSection.prefillVehicle(car.id, 'Test Drive', msg);
          this.navigateToSection('contact');
        },
      }
    );

    this.garageDrawer = new GarageDrawer(
      document.getElementById('garage-drawer-mount')!,
      {
        onRemoveCar: (carId) => this.toggleSavedCar(carId),
        onSelectCar: (car) =>
          this.vehicleModal.open(
            car,
            this.savedIds.has(car.id),
            this.locale,
            this.currency
          ),
        onRequestQuote: (cars) => {
          const lead = cars[0];
          if (!lead) return;
          const names = cars.map((c) => c.model).join(', ');
          const msg = getStrings(this.locale).contact.prefillQuote(names);
          this.contactSection.prefillVehicle(lead.id, 'Financing Quote', msg);
          this.navigateToSection('contact');
        },
      }
    );

    this.accountModal = new AccountModal(
      document.getElementById('account-modal-mount')!,
      {
        onGoToContact: () => this.navigateToSection('contact'),
        onClearHistory: () => {
          this.inquiries = [];
          writeInquiries(this.inquiries);
          this.navbar.setCounts(this.savedIds.size, 0);
        },
      }
    );

    renderAboutSection(document.getElementById('about-mount')!, this.locale);
    this.testimonialsSection = new TestimonialsSection(
      document.getElementById('testimonials-mount')!,
      (dir) => this.testimonialsControl.scrollByCard(dir),
      (expandedAll) => {
        initWordReveals(document.getElementById('testimonials-mount')!);
        this.testimonialsControl = initTestimonialsHorizontalScroll(expandedAll);
      },
      this.locale
    );
    this.faqSection = new FaqSection(
      document.getElementById('faq-mount')!,
      this.locale
    );
    this.contactSection = new ContactSection(
      document.getElementById('contact-mount')!,
      CARS_CATALOG,
      {
        onSubmitInquiry: (record) => {
          this.inquiries = [record, ...this.inquiries].slice(0, 12);
          writeInquiries(this.inquiries);
          this.navbar.setCounts(this.savedIds.size, this.inquiries.length);
        },
      },
      this.locale,
      this.currency
    );
    renderFooter(
      document.getElementById('footer-mount')!,
      this.navigateToSection,
      this.locale
    );

    this.bindMobileFilterDrawer();
    this.renderCars();
    this.setupMotionAndScroll(root);
  }

  private setLocale(nextLocale: Locale): void {
    this.locale = nextLocale;
    writeLocale(nextLocale);
    document.documentElement.lang = nextLocale;

    const tNav = getStrings(nextLocale).nav;
    const mobileTitle = document.getElementById('mobile-filter-title');
    const closeBtn = document.getElementById('close-mobile-filters');
    const backBtn = document.getElementById('back-to-top-btn');
    const backLabel = document.getElementById('back-to-top-label');
    if (mobileTitle) mobileTitle.textContent = tNav.filterInventoryTitle;
    if (closeBtn) closeBtn.setAttribute('aria-label', tNav.closeFiltersAria);
    if (backBtn) backBtn.setAttribute('aria-label', tNav.backToTopAria);
    if (backLabel) backLabel.textContent = tNav.backToTop;

    this.navbar.setPreferences(this.locale, this.currency);
    this.filtersSidebar.updateState(this.filterState, this.locale, this.currency);
    this.renderCars();
    this.vehicleModal.setPreferences(this.locale, this.currency);
    this.garageDrawer.setPreferences(this.locale, this.currency);
    this.accountModal.setLocale(this.locale);

    const aboutMount = document.getElementById('about-mount')!;
    renderAboutSection(aboutMount, this.locale);
    this.testimonialsSection.setLocale(this.locale);
    this.faqSection.setLocale(this.locale);
    this.contactSection.setPreferences(this.locale, this.currency);
    renderFooter(
      document.getElementById('footer-mount')!,
      this.navigateToSection,
      this.locale
    );

    initWordReveals(document);
    initSectionRevealAnimations(document);
    requestAnimationFrame(() => refreshScrollTriggers());
  }

  private setCurrency(nextCurrency: CurrencyCode): void {
    this.currency = nextCurrency;
    writeCurrency(nextCurrency);

    this.navbar.setPreferences(this.locale, this.currency);
    this.filtersSidebar.updateState(this.filterState, this.locale, this.currency);
    this.renderCars();
    this.vehicleModal.setPreferences(this.locale, this.currency);
    this.garageDrawer.setPreferences(this.locale, this.currency);
    this.contactSection.setPreferences(this.locale, this.currency);
  }

  private getSavedCars(): Car[] {
    return CARS_CATALOG.filter((car) => this.savedIds.has(car.id));
  }

  private toggleSavedCar(carId: string): void {
    if (this.savedIds.has(carId)) {
      this.savedIds.delete(carId);
    } else {
      this.savedIds.add(carId);
    }
    writeSavedIds(this.savedIds);
    this.navbar.setCounts(this.savedIds.size, this.inquiries.length);
    this.vehicleModal.syncSavedState(this.savedIds.has(carId));
    this.garageDrawer.updateCars(this.getSavedCars());
    this.renderCars();
  }

  private syncInventoryUI(): void {
    this.filtersSidebar.updateState(this.filterState, this.locale, this.currency);
    this.renderCars();
    requestAnimationFrame(() => refreshScrollTriggers());
  }

  private renderCars(): void {
    const visibleCars = filterAndSortCars(CARS_CATALOG, this.filterState);
    this.carGrid.render(
      visibleCars,
      this.filterState.sortBy,
      this.filterState.viewMode,
      this.savedIds,
      this.locale,
      this.currency
    );
  }

  private setMobileFilterOpen(open: boolean): void {
    this.mobileFilterOpen = open;
    const drawer = document.getElementById('mobile-filter-drawer');
    if (drawer) {
      drawer.classList.toggle('hidden', !open);
    }
  }

  private bindMobileFilterDrawer(): void {
    const drawer = document.getElementById('mobile-filter-drawer');
    const closeBtn = document.getElementById('close-mobile-filters');
    closeBtn?.addEventListener('click', () => this.setMobileFilterOpen(false));
    drawer?.addEventListener('click', (e) => {
      if (e.target === drawer) this.setMobileFilterOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.mobileFilterOpen) {
        this.setMobileFilterOpen(false);
      }
    });
  }

  private setupMotionAndScroll(root: HTMLElement): void {
    const backToTopBtn = document.getElementById('back-to-top-btn');
    backToTopBtn?.addEventListener('click', () => scrollToTarget(0));

    const updateScrollUi = (scrollY: number) => {
      if (backToTopBtn) {
        const visible = scrollY > 360;
        backToTopBtn.classList.toggle('opacity-0', !visible);
        backToTopBtn.classList.toggle('pointer-events-none', !visible);
        backToTopBtn.classList.toggle('translate-y-3', !visible);
      }

      const sectionOrder: NavSectionId[] = ['contact', 'faq', 'about', 'cars'];
      if (scrollY < 180) {
        this.navbar.setActiveSection('cars');
        return;
      }
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4) {
          this.navbar.setActiveSection(id);
          break;
        }
      }
    };

    initLenisSmoothScroll(updateScrollUi);
    initWordReveals(root);
    initSectionRevealAnimations(root);
    this.testimonialsControl = initTestimonialsHorizontalScroll();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new CarzoneApp();
  app.mount();
});

window.addEventListener('beforeunload', () => {
  destroyAnimations();
});
