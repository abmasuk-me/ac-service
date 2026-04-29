import { gsap } from 'gsap';
import { currentPref, setThemePref, type ThemePref } from '../utils/theme';

const ICON_SUN = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
const ICON_MOON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`;
const ICON_SYSTEM = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`;

const ORDER: ThemePref[] = ['system', 'light', 'dark'];
const LABEL: Record<ThemePref, string> = {
  system: 'System theme',
  light: 'Light theme',
  dark: 'Dark theme',
};

export function createThemeToggle(): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className =
    'glass inline-grid place-items-center rounded-full size-11 text-[color:var(--color-ink-strong)] hover:shadow-[var(--shadow-soft)] transition';
  paint(btn);

  btn.addEventListener('click', () => {
    const next = nextPref(currentPref());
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

function nextPref(pref: ThemePref): ThemePref {
  const i = ORDER.indexOf(pref);
  return ORDER[(i + 1) % ORDER.length];
}

function paint(btn: HTMLButtonElement): void {
  const pref = currentPref();
  btn.innerHTML = pref === 'dark' ? ICON_MOON : pref === 'light' ? ICON_SUN : ICON_SYSTEM;
  btn.setAttribute('aria-label', LABEL[pref] + ' (click to change)');
  btn.title = LABEL[pref];
}
