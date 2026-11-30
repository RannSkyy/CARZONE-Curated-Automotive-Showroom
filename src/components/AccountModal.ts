import { getStrings } from '../i18n/translations';
import { InquiryRecord, Locale } from '../types';

export interface AccountModalHandlers {
  onGoToContact: () => void;
  onClearHistory: () => void;
}

export class AccountModal {
  private container: HTMLElement;
  private handlers: AccountModalHandlers;
  private isOpen = false;
  private inquiries: InquiryRecord[] = [];
  private locale: Locale = 'en';

  constructor(container: HTMLElement, handlers: AccountModalHandlers) {
    this.container = container;
    this.handlers = handlers;

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    if (this.isOpen) {
      this.render();
    }
  }

  public open(inquiries: InquiryRecord[], locale: Locale = this.locale): void {
    this.inquiries = inquiries;
    this.locale = locale;
    this.isOpen = true;
    this.render();
  }

  public close(): void {
    this.isOpen = false;
    this.container.innerHTML = '';
  }

  private render(): void {
    if (!this.isOpen) return;

    const strings = getStrings(this.locale);
    const t = strings.account;

    const listHtml =
      this.inquiries.length === 0
        ? `
        <div class="py-10 px-4 text-center rounded-2xl bg-[#F6F6F7] border border-[#ECECEF] space-y-2">
          <i class="ri-mail-check-line text-2xl text-[#71717A]" aria-hidden="true"></i>
          <h3 class="text-sm font-semibold text-[#111111]">${t.emptyTitle}</h3>
          <p class="text-xs text-[#71717A] max-w-xs mx-auto">
            ${t.emptyDesc}
          </p>
        </div>
      `
        : this.inquiries
            .map(
              (item) => `
          <div class="p-4 rounded-2xl bg-[#F6F6F7] border border-[#ECECEF] space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-[#111111]">${escapeHtml(item.vehicleLabel)}</span>
              <span class="text-[11px] text-[#71717A] tabular-nums">${escapeHtml(item.submittedAt)}</span>
            </div>
            <p class="text-xs text-[#52525B]">${escapeHtml(strings.inquiryTypeLabels[item.inquiryType] ?? item.inquiryType)} · ${escapeHtml(item.fullName)}</p>
            <p class="text-xs text-[#71717A] line-clamp-2">${escapeHtml(item.message)}</p>
          </div>
        `
            )
            .join('');

    this.container.innerHTML = `
      <div
        data-account-backdrop
        class="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="${t.title}"
      >
        <div class="bg-white w-full max-w-lg rounded-[24px] border border-[#E4E4E7] shadow-2xl overflow-hidden">
          <div class="px-6 py-5 border-b border-[#F0F0F2] flex items-center justify-between">
            <div>
              <h2 class="text-lg font-semibold text-[#111111]">${t.title}</h2>
              <p class="text-xs text-[#71717A]">${t.subtitle}</p>
            </div>
            <button
              type="button"
              data-account-close
              aria-label="${t.closeAria}"
              class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E4E4E7] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <i class="ri-close-line text-lg" aria-hidden="true"></i>
            </button>
          </div>

          <div class="p-6 max-h-[360px] overflow-y-auto space-y-3">
            ${listHtml}
          </div>

          <div class="px-6 py-4 border-t border-[#F0F0F2] bg-[#FAFAFB] flex items-center justify-between gap-3">
            ${
              this.inquiries.length > 0
                ? `<button type="button" data-account-clear class="text-xs font-medium text-[#71717A] hover:text-[#111111] underline underline-offset-4 cursor-pointer">${t.clearHistory}</button>`
                : '<span></span>'
            }
            <button
              type="button"
              data-account-contact
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-[#27272A] transition-colors cursor-pointer"
            >
              <span>${t.newInquiry}</span>
              <i class="ri-arrow-right-up-line text-sm" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    this.container
      .querySelector<HTMLElement>('[data-account-backdrop]')
      ?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) this.close();
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-account-close]')
      ?.addEventListener('click', () => this.close());

    this.container
      .querySelector<HTMLButtonElement>('[data-account-clear]')
      ?.addEventListener('click', () => {
        this.handlers.onClearHistory();
        this.inquiries = [];
        this.render();
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-account-contact]')
      ?.addEventListener('click', () => {
        this.close();
        this.handlers.onGoToContact();
      });
  }
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
