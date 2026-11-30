import { getStrings } from '../i18n/translations';
import {
  Car,
  ContactFormPayload,
  CurrencyCode,
  InquiryRecord,
  InquiryType,
  Locale,
} from '../types';
import { formatPrice, validateContactForm } from '../utils/filters';
import { NavSectionId } from './Navbar';

export class FaqSection {
  private container: HTMLElement;
  private openId: string | null = 'faq-1';
  private locale: Locale = 'en';

  constructor(container: HTMLElement, locale: Locale = 'en') {
    this.container = container;
    this.locale = locale;
    this.render();
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.render();
  }

  private render(): void {
    const t = getStrings(this.locale).faq;

    const itemsHtml = t.items
      .map((item) => {
        const isOpen = this.openId === item.id;
        return `
        <div class="border-b border-[#ECECEF] last:border-b-0">
          <button
            type="button"
            data-faq-btn="${item.id}"
            aria-expanded="${isOpen}"
            class="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <span class="text-[15px] sm:text-base font-semibold text-[#111111] group-hover:text-[#52525B] transition-colors">
              ${item.question}
            </span>
            <span class="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E4E4E7] shrink-0 text-[#111111] group-hover:border-[#111111] transition-colors">
              <i class="${isOpen ? 'ri-subtract-line' : 'ri-add-line'} text-sm" aria-hidden="true"></i>
            </span>
          </button>
          <div class="${isOpen ? 'pb-5 pr-10' : 'hidden'}">
            <p class="text-sm text-[#52525B] leading-relaxed">${item.answer}</p>
          </div>
        </div>
      `;
      })
      .join('');

    this.container.innerHTML = `
      <section id="faq" class="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 border-t border-[#F0F0F2]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div class="lg:col-span-4 space-y-3">
            <p class="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717A]">${t.eyebrow}</p>
            <h2
              data-word-reveal
              class="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] leading-[1.16] text-balance"
            >
              ${t.heading}
            </h2>
            <p class="text-sm text-[#52525B] leading-relaxed">
              ${t.subtitle}
            </p>
          </div>

          <div class="lg:col-span-8 bg-[#F6F6F7] rounded-[20px] px-6 sm:px-8 py-2 border border-[#ECECEF]" data-scroll-fade>
            ${itemsHtml}
          </div>
        </div>
      </section>
    `;

    this.container
      .querySelectorAll<HTMLButtonElement>('[data-faq-btn]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.faqBtn ?? null;
          this.openId = this.openId === id ? null : id;
          this.render();
        });
      });
  }
}

export interface ContactSectionHandlers {
  onSubmitInquiry: (record: InquiryRecord) => void;
}

export class ContactSection {
  private container: HTMLElement;
  private cars: Car[];
  private handlers: ContactSectionHandlers;
  private selectedVehicleId: string;
  private selectedInquiryType: InquiryType = 'Test Drive';
  private lastSubmitted: InquiryRecord | null = null;
  private locale: Locale = 'en';
  private currency: CurrencyCode = 'USD';

  constructor(
    container: HTMLElement,
    cars: Car[],
    handlers: ContactSectionHandlers,
    locale: Locale = 'en',
    currency: CurrencyCode = 'USD'
  ) {
    this.container = container;
    this.cars = cars;
    this.handlers = handlers;
    this.selectedVehicleId = cars[0]?.id ?? '';
    this.locale = locale;
    this.currency = currency;
    this.render();
  }

  public setPreferences(locale: Locale, currency: CurrencyCode): void {
    this.locale = locale;
    this.currency = currency;
    this.render();
  }

  public prefillVehicle(
    carId: string,
    inquiryType: InquiryType = 'Test Drive',
    customMessage?: string
  ): void {
    this.selectedVehicleId = carId;
    this.selectedInquiryType = inquiryType;
    this.lastSubmitted = null;
    this.render();

    if (customMessage) {
      const messageField =
        this.container.querySelector<HTMLTextAreaElement>('#contact-message');
      if (messageField) {
        messageField.value = customMessage;
      }
    }

    const nameField =
      this.container.querySelector<HTMLInputElement>('#contact-name');
    nameField?.focus({ preventScroll: true });
  }

  private render(): void {
    const strings = getStrings(this.locale);
    const t = strings.contact;

    const vehicleOptions = this.cars
      .map(
        (car) => `
      <option value="${car.id}" ${car.id === this.selectedVehicleId ? 'selected' : ''}>
        ${car.model} — ${formatPrice(car.price, this.currency)}
      </option>
    `
      )
      .join('');

    const inquiryTypes: InquiryType[] = [
      'Test Drive',
      'Financing Quote',
      'Trade-In Appraisal',
      'General Question',
    ];

    const inquiryOptions = inquiryTypes
      .map(
        (typeKey) =>
          `<option value="${typeKey}" ${typeKey === this.selectedInquiryType ? 'selected' : ''}>${strings.inquiryTypeLabels[typeKey]}</option>`
      )
      .join('');

    const defaultDate = new Date(Date.now() + 86400000 * 2)
      .toISOString()
      .split('T')[0];

    this.container.innerHTML = `
      <section id="contact" class="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 border-t border-[#F0F0F2]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-5 space-y-6">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717A]">
                ${t.eyebrow}
              </p>
              <h2
                data-word-reveal
                class="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111111] leading-[1.16] text-balance"
              >
                ${t.heading}
              </h2>
              <p class="text-sm sm:text-base text-[#52525B] leading-relaxed">
                ${t.subtitle}
              </p>
            </div>

            <div class="space-y-4 pt-2 text-sm text-[#52525B]" data-scroll-fade>
              <div class="flex items-start gap-3.5">
                <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F6F6F7] border border-[#ECECEF] text-[#111111] shrink-0">
                  <i class="ri-map-pin-line text-base" aria-hidden="true"></i>
                </span>
                <div>
                  <div class="font-semibold text-[#111111]">${t.studioTitle}</div>
                  <div class="text-xs text-[#71717A] mt-0.5">${t.studioAddress}</div>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F6F6F7] border border-[#ECECEF] text-[#111111] shrink-0">
                  <i class="ri-time-line text-base" aria-hidden="true"></i>
                </span>
                <div>
                  <div class="font-semibold text-[#111111]">${t.hoursTitle}</div>
                  <div class="text-xs text-[#71717A] mt-0.5">${t.hoursValue}</div>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F6F6F7] border border-[#ECECEF] text-[#111111] shrink-0">
                  <i class="ri-phone-line text-base" aria-hidden="true"></i>
                </span>
                <div>
                  <div class="font-semibold text-[#111111]">${t.directTitle}</div>
                  <div class="text-xs text-[#71717A] mt-0.5">${t.directValue}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            ${
              this.lastSubmitted
                ? this.renderConfirmation(this.lastSubmitted)
                : `
              <form
                id="carzone-contact-form"
                novalidate
                class="bg-[#F6F6F7] rounded-[24px] p-6 sm:p-8 border border-[#ECECEF] space-y-5"
                data-scroll-fade
              >
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="contact-name" class="block text-xs font-medium text-[#111111]">
                      ${t.fullName}
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#111111]"
                    />
                    <p data-error="fullName" class="hidden text-xs text-red-600"></p>
                  </div>

                  <div class="space-y-1.5">
                    <label for="contact-email" class="block text-xs font-medium text-[#111111]">
                      ${t.email}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@domain.com"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#111111]"
                    />
                    <p data-error="email" class="hidden text-xs text-red-600"></p>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="contact-phone" class="block text-xs font-medium text-[#111111]">
                      ${t.phone}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+62 812 3456 7890"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#111111]"
                    />
                    <p data-error="phone" class="hidden text-xs text-red-600"></p>
                  </div>

                  <div class="space-y-1.5">
                    <label for="contact-date" class="block text-xs font-medium text-[#111111]">
                      ${t.preferredDate}
                    </label>
                    <input
                      id="contact-date"
                      name="preferredDate"
                      type="date"
                      value="${defaultDate}"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="contact-vehicle" class="block text-xs font-medium text-[#111111]">
                      ${t.vehicleOfInterest}
                    </label>
                    <select
                      id="contact-vehicle"
                      name="preferredVehicleId"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      ${vehicleOptions}
                    </select>
                  </div>

                  <div class="space-y-1.5">
                    <label for="contact-type" class="block text-xs font-medium text-[#111111]">
                      ${t.requestType}
                    </label>
                    <select
                      id="contact-type"
                      name="inquiryType"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      ${inquiryOptions}
                    </select>
                  </div>
                </div>

                <div class="space-y-1.5">
                  <label for="contact-message" class="block text-xs font-medium text-[#111111]">
                    ${t.notes}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="3"
                    required
                    placeholder="${t.notesPlaceholder}"
                    class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4E7] text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#111111] resize-none"
                  ></textarea>
                  <p data-error="message" class="hidden text-xs text-red-600"></p>
                </div>

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p class="text-xs text-[#71717A]">
                    ${t.guaranteeNote}
                  </p>
                  <button
                    type="submit"
                    data-contact-submit
                    class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-sm font-medium hover:bg-[#27272A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>${t.sendRequest}</span>
                    <i class="ri-arrow-right-up-line text-base" aria-hidden="true"></i>
                  </button>
                </div>
              </form>
            `
            }
          </div>
        </div>
      </section>
    `;

    this.bindFormEvents();
  }

  private renderConfirmation(record: InquiryRecord): string {
    const strings = getStrings(this.locale);
    const t = strings.contact;
    const typeLabel =
      strings.inquiryTypeLabels[record.inquiryType] ?? record.inquiryType;

    return `
      <div
        data-contact-confirmation
        class="bg-[#F6F6F7] rounded-[24px] p-7 sm:p-9 border border-[#ECECEF] space-y-5"
      >
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D1FAE5] text-[#065F46] text-xs font-semibold">
          <i class="ri-check-line text-sm" aria-hidden="true"></i>
          <span>${t.confirmedBadge}</span>
        </div>

        <div class="space-y-2">
          <h3 class="text-xl font-semibold text-[#111111]">
            ${t.thankYouPrefix} ${escapeHtml(record.fullName)}
          </h3>
          <p class="text-sm text-[#52525B] leading-relaxed">
            ${t.confirmedLine1} <strong>${escapeHtml(typeLabel)}</strong> ${t.confirmedLine2}
            <strong>${escapeHtml(record.vehicleLabel)}</strong> ${t.confirmedLine3}
            <span class="tabular-nums">${escapeHtml(record.preferredDate)}</span>. ${t.confirmedLine4}
            <strong>${escapeHtml(record.email)}</strong>.
          </p>
        </div>

        <div class="p-4 rounded-2xl bg-white border border-[#ECECEF] text-xs text-[#52525B] space-y-1">
          <div><span class="font-semibold text-[#111111]">${t.referenceLabel}</span> ${escapeHtml(record.id)}</div>
          <div><span class="font-semibold text-[#111111]">${t.phoneLabel}</span> ${escapeHtml(record.phone)}</div>
        </div>

        <button
          type="button"
          data-contact-another
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#111111] text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
        >
          <span>${t.submitAnother}</span>
        </button>
      </div>
    `;
  }

  private bindFormEvents(): void {
    const strings = getStrings(this.locale);

    this.container
      .querySelector<HTMLButtonElement>('[data-contact-another]')
      ?.addEventListener('click', () => {
        this.lastSubmitted = null;
        this.render();
      });

    const form = this.container.querySelector<HTMLFormElement>('#carzone-contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload: ContactFormPayload = {
        fullName: String(formData.get('fullName') ?? ''),
        email: String(formData.get('email') ?? ''),
        phone: String(formData.get('phone') ?? ''),
        preferredVehicleId: String(formData.get('preferredVehicleId') ?? ''),
        inquiryType: (formData.get('inquiryType') as InquiryType) ?? 'Test Drive',
        preferredDate: String(formData.get('preferredDate') ?? ''),
        message: String(formData.get('message') ?? ''),
      };

      const errors = validateContactForm(payload, this.locale);
      const errorFields: (keyof typeof errors)[] = [
        'fullName',
        'email',
        'phone',
        'message',
      ];

      errorFields.forEach((field) => {
        const errorEl = form.querySelector<HTMLElement>(`[data-error="${field}"]`);
        const msg = errors[field];
        if (errorEl) {
          errorEl.textContent = msg ?? '';
          errorEl.classList.toggle('hidden', !msg);
        }
      });

      if (Object.keys(errors).length > 0) {
        return;
      }

      const vehicle = this.cars.find((c) => c.id === payload.preferredVehicleId);
      const record: InquiryRecord = {
        ...payload,
        id: `CZ-${Math.floor(1000 + Math.random() * 9000)}`,
        submittedAt: new Date().toLocaleDateString(
          this.locale === 'id' ? 'id-ID' : 'en-US',
          {
            month: 'short',
            day: 'numeric',
          }
        ),
        vehicleLabel: vehicle
          ? vehicle.model
          : strings.contact.showroomInquiryFallback,
      };

      this.lastSubmitted = record;
      this.handlers.onSubmitInquiry(record);
      this.render();
    });
  }
}

export function renderFooter(
  container: HTMLElement,
  onNavigate: (id: NavSectionId) => void,
  locale: Locale = 'en'
): void {
  const strings = getStrings(locale);
  const links: { id: NavSectionId; label: string }[] = [
    { id: 'home', label: strings.nav.home },
    { id: 'cars', label: strings.nav.cars },
    { id: 'about', label: strings.nav.about },
    { id: 'faq', label: strings.nav.faq },
    { id: 'contact', label: strings.nav.contact },
  ];

  container.innerHTML = `
    <footer class="px-5 sm:px-8 lg:px-10 py-8 border-t border-[#F0F0F2] bg-[#FAFAFB] flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <span class="text-xs font-semibold tracking-[0.26em] text-[#111111] uppercase">CARZONE</span>
        <span class="text-xs text-[#71717A]">${strings.footer.copyright}</span>
      </div>
      <nav aria-label="Footer navigation" class="flex flex-wrap items-center justify-center gap-5">
        ${links
          .map(
            (link) =>
              `<a href="#${link.id}" data-footer-nav="${link.id}" class="text-xs font-medium text-[#71717A] hover:text-[#111111] transition-colors">${link.label}</a>`
          )
          .join('')}
      </nav>
    </footer>
  `;

  container
    .querySelectorAll<HTMLAnchorElement>('[data-footer-nav]')
    .forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        onNavigate(link.dataset.footerNav as NavSectionId);
      });
    });
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
