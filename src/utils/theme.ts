export type Theme = 'light' | 'dark';
export type ThemePref = Theme | 'system';

const STORAGE_KEY = 'ac-theme';
const META_THEME_LIGHT = '#0F2A47';
const META_THEME_DARK = '#08152A';

export function getStoredPref(): ThemePref {
  const v = localStorage.getItem(STORAGE_KEY);
  if (v === 'light' || v === 'dark' || v === 'system') return v;
  return 'system';
}

export function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveTheme(pref: ThemePref): Theme {
  return pref === 'system' ? systemTheme() : pref;
}

export function applyTheme(theme: Theme): void {
  const html = document.documentElement;
  html.dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? META_THEME_DARK : META_THEME_LIGHT;
}

export function setThemePref(pref: ThemePref): void {
  if (pref === 'system') {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, pref);
  }
  const theme = resolveTheme(pref);
  applyTheme(theme);
  document.dispatchEvent(new CustomEvent('themechange', { detail: { theme, pref } }));
}

export function currentPref(): ThemePref {
  return getStoredPref();
}

export function currentTheme(): Theme {
  return (document.documentElement.dataset.theme as Theme) ?? resolveTheme(getStoredPref());
}

export function initTheme(): void {
  applyTheme(resolveTheme(getStoredPref()));

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getStoredPref() === 'system') {
      const theme = systemTheme();
      applyTheme(theme);
      document.dispatchEvent(new CustomEvent('themechange', { detail: { theme, pref: 'system' } }));
    }
  });
}
