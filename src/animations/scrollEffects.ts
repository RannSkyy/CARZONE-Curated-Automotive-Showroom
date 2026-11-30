import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, hover, stagger } from 'motion';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let horizontalMm: gsap.MatchMedia | null = null;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function initLenisSmoothScroll(
  onScrollUpdate?: (scrollY: number) => void
): Lenis | null {
  if (lenisInstance) {
    return lenisInstance;
  }

  if (prefersReducedMotion()) {
    window.addEventListener(
      'scroll',
      () => onScrollUpdate?.(window.scrollY),
      { passive: true }
    );
    return null;
  }

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', (event: { scroll: number }) => {
    ScrollTrigger.update();
    onScrollUpdate?.(event.scroll);
  });

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  lenisInstance = lenis;
  return lenis;
}

export function scrollToTarget(target: string | number | HTMLElement): void {
  if (lenisInstance && !prefersReducedMotion()) {
    const offset =
      typeof target === 'number' || target === '#testimonials' ? 0 : -16;
    lenisInstance.scrollTo(target, {
      offset,
      duration: 1.05,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }

  const el =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function initWordReveals(root: ParentNode = document): void {
  const headings = Array.from(
    root.querySelectorAll<HTMLElement>('[data-word-reveal]')
  );

  for (const heading of headings) {
    if (heading.dataset.wordInitialized === 'true') continue;
    heading.dataset.wordInitialized = 'true';

    const originalText = (heading.textContent ?? '').trim();
    if (!originalText) continue;

    heading.setAttribute('aria-label', originalText);
    const words = originalText.split(/\s+/);
    heading.innerHTML = words
      .map(
        (word) =>
          `<span class="word-wrap" aria-hidden="true"><span class="word-inner">${escapeHtml(
            word
          )}</span></span>`
      )
      .join(' ');

    if (prefersReducedMotion()) continue;

    const wordInners = heading.querySelectorAll<HTMLElement>('.word-inner');
    gsap.fromTo(
      wordInners,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.52,
        ease: 'power3.out',
        stagger: 0.032,
        scrollTrigger: {
          trigger: heading,
          start: 'top 94%',
          once: true,
        },
      }
    );
  }
}

export function initSectionRevealAnimations(root: ParentNode = document): void {
  if (prefersReducedMotion()) return;

  const fadeItems = root.querySelectorAll<HTMLElement>('[data-scroll-fade]');
  fadeItems.forEach((item) => {
    if (item.dataset.fadeInitialized === 'true') return;
    item.dataset.fadeInitialized = 'true';

    gsap.fromTo(
      item,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });
}

export function initTestimonialsHorizontalScroll(expandedAll = false): {
  scrollByCard: (direction: -1 | 1) => void;
  refresh: () => void;
} {
  const pinSection = document.getElementById('testimonials-pin');
  const viewport = document.getElementById('testimonials-viewport');
  const track = document.getElementById('testimonials-track');
  const progressBar = document.getElementById('testimonials-progress');

  horizontalMm?.revert();
  horizontalMm = null;

  if (!pinSection || !viewport || !track || expandedAll) {
    if (track) gsap.set(track, { clearProps: 'transform' });
    ScrollTrigger.refresh();
    return {
      scrollByCard: () => {},
      refresh: () => ScrollTrigger.refresh(),
    };
  }

  horizontalMm = gsap.matchMedia();

  if (!prefersReducedMotion()) {
    horizontalMm.add('(min-width: 1024px)', () => {
      const getMaxTranslate = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getMaxTranslate(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinSection,
          start: 'top top',
          end: () => `+=${Math.max(540, getMaxTranslate() * 1.15)}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBar) {
              progressBar.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
            }
          },
        },
      });

      return () => {
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });
  }

  viewport.addEventListener(
    'scroll',
    () => {
      if (window.innerWidth >= 1024 || !progressBar) return;
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const ratio = viewport.scrollLeft / maxScroll;
      progressBar.style.transform = `scaleX(${Math.max(0.12, ratio)})`;
    },
    { passive: true }
  );

  const scrollByCard = (direction: -1 | 1) => {
    if (window.innerWidth < 1024) {
      viewport.scrollBy({
        left: viewport.clientWidth * direction,
        behavior: 'smooth',
      });
      return;
    }

    const trigger = ScrollTrigger.getAll().find(
      (st) => st.trigger === pinSection
    );
    if (!trigger) return;

    const current = window.scrollY;
    const step = (trigger.end - trigger.start) / 3;
    const targetY = Math.min(
      trigger.end,
      Math.max(trigger.start, current + direction * step)
    );
    scrollToTarget(targetY);
  };

  ScrollTrigger.refresh();

  return {
    scrollByCard,
    refresh: () => ScrollTrigger.refresh(),
  };
}

export function animateCardsEnter(cards: HTMLElement[]): void {
  if (cards.length === 0 || prefersReducedMotion()) return;

  animate(
    cards,
    { opacity: [0, 1], y: [18, 0] },
    {
      duration: 0.42,
      delay: stagger(0.045),
      ease: [0.16, 1, 0.3, 1],
    }
  );
}

export function bindCardHover(card: HTMLElement): void {
  if (prefersReducedMotion()) return;

  const img = card.querySelector<HTMLElement>('[data-car-image]');
  const arrow = card.querySelector<HTMLElement>('[data-car-arrow]');

  hover(card, () => {
    animate(
      card,
      { y: -4 },
      { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
    );
    if (img) {
      animate(
        img,
        { scale: 1.035 },
        { duration: 0.32, ease: [0.16, 1, 0.3, 1] }
      );
    }
    if (arrow) {
      animate(
        arrow,
        { scale: 1.08 },
        { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
      );
    }

    return () => {
      animate(
        card,
        { y: 0 },
        { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
      );
      if (img) {
        animate(
          img,
          { scale: 1 },
          { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
        );
      }
      if (arrow) {
        animate(
          arrow,
          { scale: 1 },
          { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
        );
      }
    };
  });
}

export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh();
}

export function destroyAnimations(): void {
  horizontalMm?.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  lenisInstance?.destroy();
  lenisInstance = null;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
