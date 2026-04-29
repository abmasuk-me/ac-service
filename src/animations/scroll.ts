import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;
function ensureRegistered(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

function isReduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isRtl(): boolean {
  return document.documentElement.dir === 'rtl';
}

export function reveal(
  selector: string,
  opts: { y?: number; stagger?: number; duration?: number; root?: ParentNode } = {}
): void {
  ensureRegistered();
  const targets = (opts.root ?? document).querySelectorAll(selector);
  if (targets.length === 0) return;

  if (isReduced()) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return;
  }

  gsap.from(targets, {
    opacity: 0,
    y: opts.y ?? 24,
    duration: opts.duration ?? 0.7,
    ease: 'power2.out',
    stagger: opts.stagger ?? 0.08,
    scrollTrigger: {
      trigger: targets[0],
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
}

export type SlideAxis = 'inline-start' | 'inline-end' | 'alternate';

export function slideReveal(
  selector: string,
  opts: {
    from?: SlideAxis;
    distance?: number;
    stagger?: number;
    duration?: number;
    scale?: number;
    root?: ParentNode;
  } = {}
): void {
  ensureRegistered();
  const targets = Array.from((opts.root ?? document).querySelectorAll<HTMLElement>(selector));
  if (targets.length === 0) return;

  if (isReduced()) {
    gsap.set(targets, { opacity: 1, x: 0, y: 0, scale: 1 });
    return;
  }

  const distance = opts.distance ?? 64;
  const dirSign = isRtl() ? -1 : 1;
  const startSign = -1 * dirSign;
  const endSign = 1 * dirSign;

  targets.forEach((el, i) => {
    let xFrom: number;
    if (opts.from === 'inline-end') xFrom = endSign * distance;
    else if (opts.from === 'alternate') xFrom = (i % 2 === 0 ? startSign : endSign) * distance;
    else xFrom = startSign * distance;

    gsap.from(el, {
      x: xFrom,
      opacity: 0,
      scale: opts.scale ?? 1,
      duration: opts.duration ?? 0.85,
      ease: 'power3.out',
      delay: (opts.stagger ?? 0.08) * i,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });
}

export function scaleReveal(
  selector: string,
  opts: { from?: number; stagger?: number; duration?: number; root?: ParentNode } = {}
): void {
  ensureRegistered();
  const targets = (opts.root ?? document).querySelectorAll(selector);
  if (targets.length === 0) return;

  if (isReduced()) {
    gsap.set(targets, { opacity: 1, scale: 1 });
    return;
  }

  gsap.from(targets, {
    opacity: 0,
    scale: opts.from ?? 0.92,
    duration: opts.duration ?? 0.8,
    ease: 'power3.out',
    stagger: opts.stagger ?? 0.07,
    scrollTrigger: {
      trigger: targets[0],
      start: 'top 88%',
      toggleActions: 'play none none none',
    },
  });
}

export function lineReveal(
  selector: string,
  opts: { stagger?: number; duration?: number; root?: ParentNode } = {}
): void {
  ensureRegistered();
  const targets = (opts.root ?? document).querySelectorAll<HTMLElement>(selector);
  if (targets.length === 0) return;

  targets.forEach((el) => {
    if (el.dataset.lineRevealReady === '1') return;
    const original = el.textContent ?? '';
    const words = original.trim().split(/\s+/);
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="line-reveal__wrap"><span class="line-reveal__inner">${escapeHtml(w)}</span></span>`
      )
      .join(' ');
    el.dataset.lineRevealReady = '1';

    const inners = el.querySelectorAll<HTMLElement>('.line-reveal__inner');

    if (isReduced()) {
      gsap.set(inners, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      inners,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: opts.duration ?? 0.85,
        ease: 'power3.out',
        stagger: opts.stagger ?? 0.06,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

export function maskReveal(selector: string, opts: { duration?: number; root?: ParentNode } = {}): void {
  ensureRegistered();
  const targets = (opts.root ?? document).querySelectorAll<HTMLElement>(selector);
  if (targets.length === 0) return;

  if (isReduced()) {
    gsap.set(targets, { clipPath: 'inset(0 0 0 0)', opacity: 1, y: 0 });
    return;
  }

  targets.forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(0 0 100% 0)', y: 24, opacity: 0 },
      {
        clipPath: 'inset(0 0 0% 0)',
        y: 0,
        opacity: 1,
        duration: opts.duration ?? 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

export function parallax(
  selector: string,
  opts: { y?: number; scrub?: number | boolean; trigger?: Element | string; start?: string; end?: string } = {}
): void {
  ensureRegistered();
  const targets = document.querySelectorAll<HTMLElement>(selector);
  if (targets.length === 0 || isReduced()) return;

  targets.forEach((el) => {
    gsap.to(el, {
      yPercent: opts.y ?? -25,
      ease: 'none',
      scrollTrigger: {
        trigger: opts.trigger ?? el,
        start: opts.start ?? 'top bottom',
        end: opts.end ?? 'bottom top',
        scrub: opts.scrub ?? 0.6,
      },
    });
  });
}

export function countUp(el: HTMLElement, target: number, duration = 1.4): void {
  ensureRegistered();
  const isArabic = document.documentElement.lang === 'ar';
  const arNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const format = (n: number): string => {
    const s = Math.floor(n).toString();
    return isArabic ? s.replace(/\d/g, (d) => arNumerals[Number(d)]) : s;
  };

  if (isReduced()) {
    el.textContent = format(target);
    return;
  }

  const obj = { v: 0 };
  gsap.to(obj, {
    v: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = format(obj.v);
    },
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });
}
