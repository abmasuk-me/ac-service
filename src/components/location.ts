import { applyTranslations } from '../i18n';
import { reveal } from '../animations/scroll';

const AREAS = [
  { key: 'muhayil', primary: true },
  { key: 'abha' },
  { key: 'khamisMushait' },
  { key: 'bisha' },
  { key: 'tanomah' },
  { key: 'alNamas' },
  { key: 'saratAbidah' },
  { key: 'surrounding' },
];

const AREA_NAMES: Record<string, { en: string; ar: string }> = {
  muhayil: { en: 'Muhayil', ar: 'محايل' },
  abha: { en: 'Abha', ar: 'أبها' },
  khamisMushait: { en: 'Khamis Mushait', ar: 'خميس مشيط' },
  bisha: { en: 'Bisha', ar: 'بيشة' },
  tanomah: { en: 'Tanomah', ar: 'تنومة' },
  alNamas: { en: 'Al Namas', ar: 'النماص' },
  saratAbidah: { en: 'Sarat Abidah', ar: 'سراة عبيدة' },
  surrounding: { en: 'and surrounding cities', ar: 'والمدن المحيطة' },
};

const MAP_QUERY = encodeURIComponent('Muhayil, Asir Province, Saudi Arabia');
const MAP_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;

export function renderLocation(): string {
  const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  const chips = AREAS.map((a) => {
    const name = AREA_NAMES[a.key]?.[lang] ?? AREA_NAMES[a.key]?.en ?? a.key;
    return `<span class="area-chip${a.primary ? ' area-chip--primary' : ''}" data-area-key="${a.key}">${name}</span>`;
  }).join('');

  return `
    <section id="location" class="section relative">
      <div class="container-x">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div class="js-loc-copy">
            <span class="eyebrow" data-i18n="location.eyebrow"></span>
            <h2 class="heading-section mt-3" data-i18n="location.title"></h2>
            <p class="mt-4 text-[color:var(--color-ink-muted)] text-base md:text-lg" data-i18n="location.subtitle"></p>
            <div class="mt-6">
              <div class="text-sm font-bold text-[color:var(--color-brand-navy)] mb-3" data-i18n="location.areasTitle"></div>
              <div id="area-chips" class="flex flex-wrap gap-2">${chips}</div>
            </div>
          </div>
          <div class="map-frame js-loc-map">
            <iframe
              src="${MAP_SRC}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              title="AB Cooling location — Muhayil, Asir"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initLocation(): void {
  const root = document.getElementById('location');
  if (!root) return;
  applyTranslations(root);
  reveal('.js-loc-copy > *, .js-loc-map', { y: 20, root });

  document.addEventListener('langchange', () => {
    const chipsEl = document.getElementById('area-chips');
    if (!chipsEl) return;
    const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    chipsEl.querySelectorAll<HTMLElement>('.area-chip').forEach((el) => {
      const key = el.dataset.areaKey ?? '';
      el.textContent = AREA_NAMES[key]?.[lang] ?? key;
    });
  });
}
