import { gsap } from 'gsap';
import { currentTheme, setThemePref } from '../utils/theme';

const ICON_SUN = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
const ICON_MOON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`;

export function createThemeToggle(): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className =
    'glass inline-grid place-items-center rounded-full size-11 text-[color:var(--color-ink-strong)] hover:shadow-[var(--shadow-soft)] transition';
  paint(btn);

  btn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      setThemePref(next);
      paint(btn);
      return;
    }

    gsap.fromTo(
      btn,
      { rotate: 0, scale: 1 },
      { rotate: 180, scale: 0.85, duration: 0.18, ease: 'power2.in', onComplete: () => {
        setThemePref(next);
        paint(btn);
        gsap.fromTo(btn, { rotate: -180, scale: 0.85 }, { rotate: 0, scale: 1, duration: 0.28, ease: 'back.out(1.6)' });
      } }
    );
  });

  document.addEventListener('themechange', () => paint(btn));
  return btn;
}

function paint(btn: HTMLButtonElement): void {
  const isDark = currentTheme() === 'dark';
  btn.innerHTML = isDark ? ICON_SUN : ICON_MOON;
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  btn.setAttribute('aria-label', label);
  btn.title = label;
}
