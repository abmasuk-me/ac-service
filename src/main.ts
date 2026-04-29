import './styles/tailwind.css';
import './styles/main.css';
import { initI18n, applyTranslations, t } from './i18n';
import { initTheme } from './utils/theme';
import { runPreloader } from './components/preloader';
import { renderHeader, initHeader } from './components/header';
import { renderHero, initHero } from './components/hero';
import { renderAbout, initAbout } from './components/about';
import { renderServices, initServices } from './components/services';
import { renderProjects, initProjects } from './components/projects';
import { renderWhyUs, initWhyUs } from './components/why-us';
import { renderForm, initForm } from './components/form';
import { renderTestimonials, initTestimonials } from './components/testimonials';
import { renderLocation, initLocation } from './components/location';
import { renderContact, initContact } from './components/contact';
import { renderFinalCta, initFinalCta } from './components/final-cta';
import { renderFooter, initFooter } from './components/footer';
import { renderStickyCta, initStickyCta } from './components/sticky-cta';
import { injectJsonLd } from './seo/jsonld';
import { initSmoothScroll } from './animations/smooth-scroll';

async function bootstrap(): Promise<void> {
  initTheme();
  await initI18n();
  injectJsonLd();
  void runPreloader();

  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderHeader()}
    <main id="main" class="min-h-dvh">
      ${renderHero()}
      ${renderAbout()}
      ${renderServices()}
      ${renderProjects()}
      ${renderWhyUs()}
      ${renderTestimonials()}
      ${renderForm()}
      ${renderLocation()}
      ${renderContact()}
      ${renderFinalCta()}
    </main>
    ${renderFooter()}
    ${renderStickyCta()}
  `;

  applyTranslations();
  document.title = t('meta.title');
  initHeader();
  initHero();
  initAbout();
  initServices();
  initProjects();
  initWhyUs();
  initTestimonials();
  initForm();
  initLocation();
  initContact();
  initFinalCta();
  initFooter();
  initStickyCta();
  initSmoothScroll();
}

bootstrap();
