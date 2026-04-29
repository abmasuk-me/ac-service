import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;
function ensureRegistered(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function reveal(
  selector: string,
  opts: { y?: number; stagger?: number; duration?: number; root?: ParentNode } = {}
): void {
  ensureRegistered();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = (opts.root ?? document).querySelectorAll(selector);
  if (targets.length === 0) return;

  if (reduce) {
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

export function countUp(el: HTMLElement, target: number, duration = 1.4): void {
  ensureRegistered();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isArabic = document.documentElement.lang === 'ar';
  const arNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const format = (n: number): string => {
    const s = Math.floor(n).toString();
    return isArabic ? s.replace(/\d/g, (d) => arNumerals[Number(d)]) : s;
  };

  if (reduce) {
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
