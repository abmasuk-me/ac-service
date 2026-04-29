import i18next from 'i18next';
import en from './locales/en.json';
import ar from './locales/ar.json';

export type Lang = 'en' | 'ar';
const STORAGE_KEY = 'ac-lang';

export function getInitialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
  if (stored === 'en' || stored === 'ar') return stored;

  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('lang');
  if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl as Lang;

  const browser = navigator.language.toLowerCase();
  if (browser.startsWith('ar')) return 'ar';
  return 'en';
}

export async function initI18n(): Promise<void> {
  const lang = getInitialLang();
  await i18next.init({
    lng: lang,
    fallbackLng: 'en',
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    interpolation: { escapeValue: false },
  });
  applyDocumentLang(lang);
}

export function applyDocumentLang(lang: Lang): void {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = i18next.t('meta.title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', i18next.t('meta.description'));
}

export async function setLang(lang: Lang): Promise<void> {
  await i18next.changeLanguage(lang);
  localStorage.setItem(STORAGE_KEY, lang);
  applyDocumentLang(lang);
  applyTranslations();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function t(key: string, vars?: Record<string, string>): string {
  return i18next.t(key, vars ?? {}) as string;
}

export function tArray(key: string): string[] {
  const v = i18next.t(key, { returnObjects: true });
  return Array.isArray(v) ? (v as string[]) : [];
}

export function currentLang(): Lang {
  return (i18next.language as Lang) ?? 'en';
}

export function applyTranslations(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (key) el.innerHTML = t(key);
  });
  root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.placeholder = t(key);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((el) => {
    const spec = el.dataset.i18nAttr;
    if (!spec) return;
    spec.split(',').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}
