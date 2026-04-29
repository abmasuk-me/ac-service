import { gsap } from 'gsap';
import i18next from 'i18next';
import { applyTranslations, currentLang } from '../i18n';
import { reveal, lineReveal, scaleReveal } from '../animations/scroll';

type Testimonial = { name: string; city: string; service: string; stars: number; quote: string };

function items(): Testimonial[] {
  const v = i18next.t('testimonials.items', { returnObjects: true });
  return Array.isArray(v) ? (v as Testimonial[]) : [];
}

export function renderTestimonials(): string {
  return `
    <section id="testimonials" class="section relative" data-todo="real-testimonials">
      <div class="container-x">
        <div class="text-center max-w-3xl mx-auto js-testi-head">
          <span class="eyebrow" data-i18n="testimonials.eyebrow"></span>
          <h2 class="heading-section mt-3" data-i18n="testimonials.title"></h2>
        </div>
        <div class="testi-slider mt-10 md:mt-14 js-testi-slider">
          <div class="testi-track" id="testi-track"></div>
          <div class="testi-controls">
            <button type="button" class="testi-btn js-testi-prev" aria-label="Previous">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15,18 9,12 15,6"/></svg>
            </button>
            <div class="testi-dots" id="testi-dots"></div>
            <button type="button" class="testi-btn js-testi-next" aria-label="Next">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

let timer: number | undefined;
let activeIdx = 0;

export function initTestimonials(): void {
  const root = document.getElementById('testimonials');
  if (!root) return;
  applyTranslations(root);
  lineReveal('#testimonials .heading-section', { stagger: 0.08 });
  reveal('.js-testi-head > .eyebrow', { y: 16, root });
  scaleReveal('.js-testi-slider', { from: 0.94, stagger: 0, root });

  rebuild();
  document.addEventListener('langchange', rebuild);
}

function rebuild(): void {
  const track = document.getElementById('testi-track');
  const dots = document.getElementById('testi-dots');
  if (!track || !dots) return;

  const data = items();
  if (data.length === 0) return;

  track.innerHTML = data
    .map((t, i) => {
      const stars = Array.from({ length: 5 }, (_, n) =>
        `<span class="${n < t.stars ? 'star star--on' : 'star'}" aria-hidden="true">★</span>`
      ).join('');
      return `
        <article class="testi-card" data-idx="${i}">
          <div class="testi-card__stars" aria-label="${t.stars} of 5">${stars}</div>
          <p class="testi-card__quote">"${escape(t.quote)}"</p>
          <div class="testi-card__who">
            <strong>${escape(t.name)}</strong>
            <span> · ${escape(t.city)} · ${escape(t.service)}</span>
          </div>
        </article>
      `;
    })
    .join('');

  dots.innerHTML = data
    .map((_, i) => `<button type="button" class="testi-dot${i === 0 ? ' is-active' : ''}" data-idx="${i}" aria-label="Go to ${i + 1}"></button>`)
    .join('');

  activeIdx = 0;
  goTo(0, false);

  document.querySelector('.js-testi-prev')?.addEventListener('click', () => goTo(activeIdx - 1));
  document.querySelector('.js-testi-next')?.addEventListener('click', () => goTo(activeIdx + 1));
  dots.querySelectorAll<HTMLButtonElement>('.testi-dot').forEach((d) => {
    d.addEventListener('click', () => goTo(Number(d.dataset.idx ?? 0)));
  });

  const slider = document.querySelector('.js-testi-slider');
  slider?.addEventListener('mouseenter', stopAuto);
  slider?.addEventListener('mouseleave', startAuto);
  startAuto();
}

function goTo(idx: number, animate = true): void {
  const track = document.getElementById('testi-track');
  const dots = document.querySelectorAll<HTMLButtonElement>('.testi-dot');
  if (!track) return;
  const cards = track.querySelectorAll<HTMLElement>('.testi-card');
  if (cards.length === 0) return;

  const next = ((idx % cards.length) + cards.length) % cards.length;
  activeIdx = next;

  const isRtl = currentLang() === 'ar';
  const offset = next * 100 * (isRtl ? 1 : -1);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (animate && !reduce) {
    gsap.to(track, { xPercent: offset, duration: 0.5, ease: 'power2.out' });
  } else {
    gsap.set(track, { xPercent: offset });
  }

  dots.forEach((d, i) => d.classList.toggle('is-active', i === next));
}

function startAuto(): void {
  stopAuto();
  timer = window.setInterval(() => goTo(activeIdx + 1), 6000);
}
function stopAuto(): void {
  if (timer) {
    window.clearInterval(timer);
    timer = undefined;
  }
}

function escape(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}
