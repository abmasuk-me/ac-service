import './styles/tailwind.css';
import './styles/main.css';
import { initI18n, applyTranslations, t } from './i18n';
import { createLangToggle } from './components/lang-toggle';
import { runPreloader } from './components/preloader';
import { renderHero, initHero } from './components/hero';
import { renderAbout, initAbout } from './components/about';
import { renderServices, initServices } from './components/services';
import { renderProjects, initProjects } from './components/projects';
import { renderWhyUs, initWhyUs } from './components/why-us';
import { renderForm, initForm } from './components/form';
import { renderTestimonials, initTestimonials } from './components/testimonials';
import { renderLocation, initLocation } from './components/location';
import { renderContact, initContact } from './components/contact';

async function bootstrap(): Promise<void> {
  await initI18n();
  void runPreloader();

  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <header class="sticky top-0 z-40 glass border-b border-white/40">
      <div class="container-x flex items-center justify-between py-3 px-4 md:px-8">
        <a href="#home" class="flex items-center gap-3">
          <img src="/images/logo.png" alt="" width="40" height="40" class="rounded-md" />
          <span class="font-bold text-[color:var(--color-brand-navy)] hidden sm:inline" data-i18n="brand.short"></span>
        </a>
        <div id="lang-slot"></div>
      </div>
    </header>
    <main class="min-h-dvh">
      ${renderHero()}
      ${renderAbout()}
      ${renderServices()}
      ${renderProjects()}
      ${renderWhyUs()}
      ${renderTestimonials()}
      ${renderForm()}
      ${renderLocation()}
      ${renderContact()}
    </main>
  `;

  document.getElementById('lang-slot')?.appendChild(createLangToggle());
  applyTranslations();
  document.title = t('meta.title');
  initHero();
  initAbout();
  initServices();
  initProjects();
  initWhyUs();
  initTestimonials();
  initForm();
  initLocation();
  initContact();
}

bootstrap();
