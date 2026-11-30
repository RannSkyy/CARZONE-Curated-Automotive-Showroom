import { getStrings } from '../i18n/translations';
import { Locale } from '../types';

export function renderAboutSection(
  container: HTMLElement,
  locale: Locale = 'en'
): void {
  const t = getStrings(locale).about;

  const metricsHtml = t.metrics
    .map(
      (item) => `
      <div class="p-5 sm:p-6 rounded-2xl bg-[#F6F6F7] border border-[#ECECEF]" data-scroll-fade>
        <div class="text-xl sm:text-2xl font-semibold text-[#111111] tabular-nums">${item.value}</div>
        <div class="text-xs sm:text-sm text-[#71717A] mt-1">${item.label}</div>
      </div>
    `
    )
    .join('');

  const pillarsHtml = t.pillars
    .map(
      (pillar) => `
      <div class="p-6 rounded-2xl bg-white border border-[#ECECEF] flex flex-col justify-between gap-4" data-scroll-fade>
        <div class="space-y-2.5">
          <div class="flex items-center justify-between text-xs text-[#71717A]">
            <span class="font-mono font-medium text-[#111111]">${pillar.index}</span>
            <span>${pillar.metric}</span>
          </div>
          <h3 class="text-lg font-semibold text-[#111111]">${pillar.title}</h3>
          <p class="text-sm text-[#52525B] leading-relaxed">${pillar.description}</p>
        </div>
      </div>
    `
    )
    .join('');

  container.innerHTML = `
    <section id="about" class="px-5 sm:px-8 lg:px-10 py-14 sm:py-20 border-t border-[#F0F0F2]">
      <div class="max-w-3xl space-y-3 mb-10">
        <p class="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717A]">${t.eyebrow}</p>
        <h2
          data-word-reveal
          class="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111111] leading-[1.16] text-balance"
        >
          ${t.heading}
        </h2>
        <p class="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
          ${t.subtitle}
        </p>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        ${metricsHtml}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        ${pillarsHtml}
      </div>
    </section>
  `;
}

export class TestimonialsSection {
  private container: HTMLElement;
  private onNavigateHorizontal: (direction: -1 | 1) => void;
  private onModeChange: (expandedAll: boolean) => void;
  private showAll = false;
  private locale: Locale = 'en';

  constructor(
    container: HTMLElement,
    onNavigateHorizontal: (direction: -1 | 1) => void,
    onModeChange: (expandedAll: boolean) => void,
    locale: Locale = 'en'
  ) {
    this.container = container;
    this.onNavigateHorizontal = onNavigateHorizontal;
    this.onModeChange = onModeChange;
    this.locale = locale;
    this.render();
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.render();
    this.onModeChange(this.showAll);
  }

  private render(): void {
    const t = getStrings(this.locale).testimonials;

    const cardsHtml = t.items
      .map(
        (item) => `
      <article
        class="snap-start rounded-[20px] p-5 sm:p-6 bg-[#F6F6F7] border border-[#ECECEF] flex flex-col justify-between gap-5 min-h-[270px]"
      >
        <div class="space-y-3.5">
          <div class="flex items-center justify-between gap-2 text-xs text-[#71717A]">
            <span class="font-medium text-[#111111] truncate">${item.vehicle}</span>
            <span class="flex items-center gap-0.5 text-[#111111] shrink-0" aria-label="${item.rating} ${t.outOf5Suffix}">
              ${'<i class="ri-star-fill text-xs" aria-hidden="true"></i>'.repeat(item.rating)}
            </span>
          </div>

          <p class="text-[14px] sm:text-[15px] text-[#111111] leading-relaxed font-normal">
            “${item.quote}”
          </p>
        </div>

        <div class="space-y-2.5 pt-3.5 border-t border-black/6">
          <div class="text-xs text-[#52525B] space-y-1">
            <p><span class="font-semibold text-[#111111]">${t.challengeLabel}</span> ${item.before}</p>
            <p><span class="font-semibold text-[#111111]">${t.outcomeLabel}</span> ${item.outcome}</p>
          </div>
          <div class="pt-0.5">
            <div class="text-sm font-semibold text-[#111111]">${item.name}</div>
            <div class="text-xs text-[#71717A]">${item.role} · ${item.city}</div>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    this.container.innerHTML = `
      <section id="testimonials" class="border-t border-[#F0F0F2] bg-white">
        <div id="testimonials-pin" class="px-5 sm:px-8 lg:px-10 py-12 sm:py-16 overflow-hidden">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-7">
            <div class="max-w-2xl space-y-2">
              <p class="text-xs font-semibold uppercase tracking-[0.08em] text-[#71717A]">
                ${t.eyebrow}
              </p>
              <h2
                data-word-reveal
                class="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111111] leading-[1.16] text-balance"
              >
                ${t.heading}
              </h2>
            </div>

            <div class="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                data-testimonial-toggle-all
                aria-pressed="${this.showAll}"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E4E4E7] bg-white text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap"
              >
                <i class="${this.showAll ? 'ri-slideshow-line' : 'ri-layout-grid-line'} text-sm" aria-hidden="true"></i>
                <span>${this.showAll ? t.horizontalScroll : `${t.showAllPrefix} (${t.items.length})`}</span>
              </button>

              ${
                this.showAll
                  ? ''
                  : `
                <button
                  type="button"
                  data-testimonial-prev
                  aria-label="${t.prevAria}"
                  class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E4E4E7] bg-white text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  <i class="ri-arrow-left-line text-base" aria-hidden="true"></i>
                </button>
                <button
                  type="button"
                  data-testimonial-next
                  aria-label="${t.nextAria}"
                  class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E4E4E7] bg-white text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  <i class="ri-arrow-right-line text-base" aria-hidden="true"></i>
                </button>
              `
              }
            </div>
          </div>

          <div
            id="testimonials-viewport"
            class="${
              this.showAll
                ? 'w-full'
                : 'w-full overflow-x-auto lg:overflow-hidden no-scrollbar snap-x snap-mandatory'
            }"
          >
            <div
              id="testimonials-track"
              class="${
                this.showAll
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full'
                  : 'grid grid-flow-col auto-cols-[100%] sm:auto-cols-[calc((100%-20px)/2)] lg:auto-cols-[calc((100%-40px)/3)] gap-5 w-full will-change-transform'
              }"
            >
              ${cardsHtml}
            </div>
          </div>

          ${
            this.showAll
              ? ''
              : `
            <div class="mt-6 flex items-center gap-4">
              <div class="flex-1 h-[2px] bg-[#ECECEF] rounded-full overflow-hidden">
                <div
                  id="testimonials-progress"
                  class="h-full bg-[#111111] origin-left transition-transform duration-150"
                  style="transform: scaleX(0.16)"
                ></div>
              </div>
              <span class="text-xs text-[#71717A] whitespace-nowrap">${t.scrollHintPrefix} ${t.items.length}</span>
            </div>
          `
          }
        </div>
      </section>
    `;

    this.container
      .querySelector<HTMLButtonElement>('[data-testimonial-toggle-all]')
      ?.addEventListener('click', () => {
        this.showAll = !this.showAll;
        this.render();
        this.onModeChange(this.showAll);
      });

    this.container
      .querySelector<HTMLButtonElement>('[data-testimonial-prev]')
      ?.addEventListener('click', () => this.onNavigateHorizontal(-1));
    this.container
      .querySelector<HTMLButtonElement>('[data-testimonial-next]')
      ?.addEventListener('click', () => this.onNavigateHorizontal(1));
  }
}
