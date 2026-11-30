import { getStrings } from '../i18n/translations';
import { CurrencyCode, Locale } from '../types';

export type NavSectionId = 'home' | 'cars' | 'about' | 'faq' | 'contact';

export interface NavbarHandlers {
  onNavigate: (sectionId: NavSectionId) => void;
  onOpenGarage: () => void;
  onOpenAccount: () => void;
  onChangeLocale: (locale: Locale) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
}

export class Navbar {
  private container: HTMLElement;
  private handlers: NavbarHandlers;
  private activeId: NavSectionId = 'cars';
  private savedCount = 0;
  private inquiryCount = 0;
  private mobileMenuOpen = false;
  private locale: Locale = 'en';
  private currency: CurrencyCode = 'USD';

  constructor(
    container: HTMLElement,
    handlers: NavbarHandlers,
    initialLocale: Locale = 'en',
    initialCurrency: CurrencyCode = 'USD'
  ) {
    this.container = container;
    this.handlers = handlers;
    this.locale = initialLocale;
    this.currency = initialCurrency;
    this.render();
  }

  public setPreferences(locale: Locale, currency: CurrencyCode): void {
    this.locale = locale;
    this.currency = currency;
    this.render();
  }

  public setActiveSection(id: NavSectionId): void {
    if (this.activeId === id) return;
    this.activeId = id;
    this.updateActiveLinks();
  }

  public setCounts(savedCount: number, inquiryCount: number): void {
    this.savedCount = savedCount;
    this.inquiryCount = inquiryCount;
    this.updateBadges();
  }

  private getNavLinks(): { id: NavSectionId; label: string }[] {
    const t = getStrings(this.locale).nav;
    return [
      { id: 'home', label: t.home },
      { id: 'cars', label: t.cars },
      { id: 'about', label: t.about },
      { id: 'faq', label: t.faq },
      { id: 'contact', label: t.contact },
    ];
  }

  private updateActiveLinks(): void {
    const links = this.container.querySelectorAll<HTMLAnchorElement>('[data-nav-id]');
    links.forEach((link) => {
      const id = link.dataset.navId as NavSectionId;
      const isActive = id === this.activeId;
      link.className = isActive
        ? 'text-sm font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150 underline underline-offset-8 decoration-2 decoration-[#111111]'
        : 'text-sm font-medium text-[#71717A] hover:text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150';
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  private updateBadges(): void {
    const bagBadge = this.container.querySelector<HTMLElement>('[data-garage-badge]');
    if (bagBadge) {
      bagBadge.textContent = String(this.savedCount);
      bagBadge.classList.toggle('hidden', this.savedCount === 0);
    }
    const accountBadge = this.container.querySelector<HTMLElement>('[data-account-badge]');
    if (accountBadge) {
      accountBadge.textContent = String(this.inquiryCount);
      accountBadge.classList.toggle('hidden', this.inquiryCount === 0);
    }
  }

  private toggleMobileMenu(open?: boolean): void {
    this.mobileMenuOpen = open ?? !this.mobileMenuOpen;
    const drawer = this.container.querySelector<HTMLElement>('[data-mobile-nav]');
    const btn = this.container.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
    if (drawer) {
      drawer.classList.toggle('hidden', !this.mobileMenuOpen);
    }
    if (btn) {
      btn.setAttribute('aria-expanded', String(this.mobileMenuOpen));
      btn.innerHTML = this.mobileMenuOpen
        ? '<i class="ri-close-line text-xl" aria-hidden="true"></i>'
        : '<i class="ri-menu-line text-xl" aria-hidden="true"></i>';
    }
  }

  private renderPreferenceControls(scope: 'desktop' | 'mobile'): string {
    const t = getStrings(this.locale).nav;

    const langBtn = (code: Locale, label: string) => {
      const active = this.locale === code;
      return `
        <button
          type="button"
          data-locale-opt="${code}"
          data-pref-scope="${scope}"
          aria-pressed="${active}"
          class="px-2 py-1 rounded-full text-[11px] font-semibold leading-none transition-colors cursor-pointer ${
            active
              ? 'bg-[#111111] text-white'
              : 'text-[#71717A] hover:text-[#111111]'
          }"
        >${label}</button>
      `;
    };

    const currBtn = (code: CurrencyCode, label: string) => {
      const active = this.currency === code;
      return `
        <button
          type="button"
          data-currency-opt="${code}"
          data-pref-scope="${scope}"
          aria-pressed="${active}"
          class="px-2 py-1 rounded-full text-[11px] font-semibold leading-none transition-colors cursor-pointer ${
            active
              ? 'bg-[#111111] text-white'
              : 'text-[#71717A] hover:text-[#111111]'
          }"
        >${label}</button>
      `;
    };

    return `
      <div class="flex items-center gap-1.5">
        <div
          role="group"
          aria-label="${t.languageAria}"
          class="inline-flex items-center p-0.5 rounded-full bg-[#F6F6F7] border border-[#E4E4E7]"
        >
          ${langBtn('en', 'EN')}
          ${langBtn('id', 'ID')}
        </div>
        <div
          role="group"
          aria-label="${t.currencyAria}"
          class="inline-flex items-center p-0.5 rounded-full bg-[#F6F6F7] border border-[#E4E4E7]"
        >
          ${currBtn('USD', 'USD')}
          ${currBtn('IDR', 'IDR')}
        </div>
      </div>
    `;
  }

  private render(): void {
    const t = getStrings(this.locale).nav;
    const navLinks = this.getNavLinks();

    const desktopLinks = navLinks
      .map((item) => {
        const isActive = item.id === this.activeId;
        return `
        <a
          href="#${item.id}"
          data-nav-id="${item.id}"
          class="${
            isActive
              ? 'text-sm font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150 underline underline-offset-8 decoration-2 decoration-[#111111]'
              : 'text-sm font-medium text-[#71717A] hover:text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150'
          }"
          ${isActive ? 'aria-current="page"' : ''}
        >${item.label}</a>
      `;
      })
      .join('');

    const mobileLinks = navLinks
      .map(
        (item) => `
      <a
        href="#${item.id}"
        data-mobile-nav-id="${item.id}"
        class="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-[#111111] hover:bg-[#F4F4F5] transition-colors"
      >
        <span>${item.label}</span>
        <i class="ri-arrow-right-up-line text-[#71717A]" aria-hidden="true"></i>
      </a>
    `
      )
      .join('');

    this.container.innerHTML = `
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#F0F0F2]">
        <div class="px-4 sm:px-8 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-6">
          <div class="flex items-center gap-4 lg:gap-7">
            <button
              type="button"
              data-mobile-toggle
              aria-label="${t.toggleMenuAria}"
              aria-expanded="${this.mobileMenuOpen}"
              class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E4E4E7] text-[#111111] hover:bg-[#F4F4F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <i class="${this.mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl" aria-hidden="true"></i>
            </button>

            <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-5 lg:gap-7">
              ${desktopLinks}
            </nav>
          </div>

          <a
            href="#home"
            data-brand-link
            class="text-sm sm:text-base font-semibold tracking-[0.28em] text-[#111111] whitespace-nowrap shrink-0 uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            CARZONE
          </a>

          <div class="flex items-center justify-end gap-1.5 sm:gap-2.5 shrink-0">
            <div class="hidden sm:flex items-center">
              ${this.renderPreferenceControls('desktop')}
            </div>

            <button
              type="button"
              data-open-garage
              aria-label="${t.savedGarageAria}"
              class="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-[#111111] hover:bg-[#F4F4F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <i class="ri-shopping-bag-3-line text-[20px]" aria-hidden="true"></i>
              <span
                data-garage-badge
                class="hidden absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#111111] text-white text-[10px] font-semibold leading-[18px] text-center tabular-nums"
              >0</span>
            </button>

            <button
              type="button"
              data-open-account
              aria-label="${t.conciergeAria}"
              class="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-[#111111] hover:bg-[#F4F4F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <i class="ri-user-3-line text-[20px]" aria-hidden="true"></i>
              <span
                data-account-badge
                class="hidden absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#10B981] text-white text-[10px] font-semibold leading-[18px] text-center tabular-nums"
              >0</span>
            </button>
          </div>
        </div>

        <div class="sm:hidden px-4 py-2 border-t border-[#F4F4F5] flex items-center justify-between bg-[#FAFAFB]">
          <span class="text-[11px] font-medium text-[#71717A]">
            ${this.locale === 'id' ? 'Bahasa & Mata Uang' : 'Language & Currency'}
          </span>
          ${this.renderPreferenceControls('mobile')}
        </div>

        <div
          data-mobile-nav
          class="${this.mobileMenuOpen ? '' : 'hidden '}md:hidden border-t border-[#F0F0F2] bg-white px-4 py-3 space-y-1"
        >
          ${mobileLinks}
        </div>
      </header>
    `;

    this.updateBadges();

    this.container
      .querySelectorAll<HTMLAnchorElement>('[data-nav-id]')
      .forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const id = link.dataset.navId as NavSectionId;
          this.setActiveSection(id);
          this.handlers.onNavigate(id);
        });
      });

    this.container
      .querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-id]')
      .forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const id = link.dataset.mobileNavId as NavSectionId;
          this.toggleMobileMenu(false);
          this.setActiveSection(id);
          this.handlers.onNavigate(id);
        });
      });

    this.container
      .querySelector<HTMLAnchorElement>('[data-brand-link]')
      ?.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleMobileMenu(false);
        this.setActiveSection('home');
        this.handlers.onNavigate('home');
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-mobile-toggle]')
      ?.addEventListener('click', () => this.toggleMobileMenu());

    this.container
      .querySelector<HTMLButtonElement>('[data-open-garage]')
      ?.addEventListener('click', () => {
        this.toggleMobileMenu(false);
        this.handlers.onOpenGarage();
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-open-account]')
      ?.addEventListener('click', () => {
        this.toggleMobileMenu(false);
        this.handlers.onOpenAccount();
      });

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-locale-opt]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextLocale = btn.dataset.localeOpt as Locale;
          if (nextLocale !== this.locale) {
            this.handlers.onChangeLocale(nextLocale);
          }
        });
      });

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-currency-opt]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextCurrency = btn.dataset.currencyOpt as CurrencyCode;
          if (nextCurrency !== this.currency) {
            this.handlers.onChangeCurrency(nextCurrency);
          }
        });
      });
  }
}
