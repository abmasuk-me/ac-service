import { gsap } from 'gsap';
import { applyTranslations, t } from '../i18n';
import { reveal } from '../animations/scroll';
import { whatsappLink } from '../utils/contact';

const SERVICE_KEYS = [
  'acRepair',
  'acInstallation',
  'gasRefill',
  'refrigerator',
  'wiring',
  'fan',
  'light',
  'tv',
  'emergency',
] as const;

const KSA_PHONE = /^(?:\+?966|0)?5\d{8}$/;

export function renderForm(): string {
  const options = SERVICE_KEYS.map(
    (k) => `<option value="${k}" data-i18n="services.items.${k}.name"></option>`
  ).join('');

  return `
    <section id="book" class="section relative">
      <div class="container-x">
        <div class="form-wrap js-form-wrap">
          <div class="text-center max-w-2xl mx-auto">
            <span class="eyebrow" data-i18n="form.eyebrow"></span>
            <h2 class="heading-section mt-3" data-i18n="form.title"></h2>
            <p class="mt-3 text-[color:var(--color-ink-muted)]" data-i18n="form.subtitle"></p>
          </div>

          <form id="service-form" class="form-card mt-8 md:mt-10" novalidate>
            <div class="form-grid">
              <label class="field">
                <span class="field__label" data-i18n="form.fields.name"></span>
                <input class="field__input" type="text" name="name" required minlength="2" autocomplete="name" data-i18n-placeholder="form.placeholders.name" />
                <span class="field__error" data-error-for="name"></span>
              </label>

              <label class="field">
                <span class="field__label" data-i18n="form.fields.phone"></span>
                <input class="field__input" type="tel" name="phone" required dir="ltr" autocomplete="tel" data-i18n-placeholder="form.placeholders.phone" inputmode="tel" />
                <span class="field__error" data-error-for="phone"></span>
              </label>

              <label class="field">
                <span class="field__label" data-i18n="form.fields.area"></span>
                <input class="field__input" type="text" name="area" required minlength="2" data-i18n-placeholder="form.placeholders.area" />
                <span class="field__error" data-error-for="area"></span>
              </label>

              <label class="field">
                <span class="field__label" data-i18n="form.fields.service"></span>
                <select class="field__input" name="service" required>
                  <option value="" data-i18n="form.placeholders.service"></option>
                  ${options}
                </select>
                <span class="field__error" data-error-for="service"></span>
              </label>

              <label class="field field--full">
                <span class="field__label" data-i18n="form.fields.description"></span>
                <textarea class="field__input" name="description" rows="3" data-i18n-placeholder="form.placeholders.description"></textarea>
              </label>
            </div>

            <button type="submit" class="btn btn-primary form-submit mt-6">
              <span data-i18n="form.submit"></span>
            </button>
          </form>

          <div id="form-success" class="form-success" hidden>
            <div class="form-success__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="5,12 10,17 19,7" class="js-check-path" />
              </svg>
            </div>
            <h3 class="form-success__title" data-i18n="form.success.title"></h3>
            <p class="form-success__msg" data-i18n="form.success.message"></p>
            <a id="form-wa-link" class="btn btn-whatsapp mt-4" href="#" target="_blank" rel="noopener">
              <span data-i18n="form.success.whatsapp"></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initForm(): void {
  const root = document.getElementById('book');
  if (!root) return;
  applyTranslations(root);
  reveal('.js-form-wrap', { y: 24, root });

  const form = root.querySelector<HTMLFormElement>('#service-form');
  if (!form) return;

  form.addEventListener('input', (e) => {
    const target = e.target as HTMLInputElement;
    if (target.name) clearError(target);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;

    const data = collect(form);
    // eslint-disable-next-line no-console
    console.log('[AB Cooling] form submission', data);
    showSuccess(form, data);
  });
}

function collect(form: HTMLFormElement): Record<string, string> {
  const fd = new FormData(form);
  return {
    name: String(fd.get('name') ?? ''),
    phone: String(fd.get('phone') ?? ''),
    area: String(fd.get('area') ?? ''),
    service: String(fd.get('service') ?? ''),
    description: String(fd.get('description') ?? ''),
  };
}

function validate(form: HTMLFormElement): boolean {
  let ok = true;
  const required = ['name', 'phone', 'area', 'service'] as const;
  required.forEach((name) => {
    const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
    if (!el) return;
    const v = (el.value ?? '').trim();
    if (!v) {
      setError(el, t('form.errors.required'));
      ok = false;
    }
  });

  const phone = form.elements.namedItem('phone') as HTMLInputElement | null;
  if (phone && phone.value.trim() && !KSA_PHONE.test(phone.value.replace(/\s|-/g, ''))) {
    setError(phone, t('form.errors.phone'));
    ok = false;
  }
  return ok;
}

function setError(el: HTMLInputElement | HTMLSelectElement, msg: string): void {
  el.setAttribute('aria-invalid', 'true');
  const errEl = el.closest('.field')?.querySelector(`[data-error-for="${el.name}"]`);
  if (errEl) errEl.textContent = msg;
  el.classList.add('field__input--err');
}

function clearError(el: HTMLInputElement): void {
  el.removeAttribute('aria-invalid');
  const errEl = el.closest('.field')?.querySelector(`[data-error-for="${el.name}"]`);
  if (errEl) errEl.textContent = '';
  el.classList.remove('field__input--err');
}

function showSuccess(form: HTMLFormElement, data: Record<string, string>): void {
  const success = document.getElementById('form-success');
  const link = document.getElementById('form-wa-link') as HTMLAnchorElement | null;
  if (!success || !link) return;

  const serviceName = data.service ? t(`services.items.${data.service}.name`) : '';
  const message = t('wa.form', {
    name: data.name,
    area: data.area,
    service: serviceName,
    description: data.description || '—',
  });
  link.href = whatsappLink(message);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    form.hidden = true;
    success.hidden = false;
    return;
  }

  gsap.to(form, {
    opacity: 0,
    y: -10,
    duration: 0.35,
    ease: 'power2.in',
    onComplete: () => {
      form.hidden = true;
      success.hidden = false;
      gsap.fromTo(success, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      const path = success.querySelector<SVGPolylineElement>('.js-check-path');
      if (path) {
        const len = path.getTotalLength?.() ?? 40;
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        gsap.to(path, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', delay: 0.15 });
      }
    },
  });
}
