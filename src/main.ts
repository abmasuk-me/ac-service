import './styles/tailwind.css';
import './styles/main.css';
import { initI18n, applyTranslations, t } from './i18n';
import { createLangToggle } from './components/lang-toggle';
import { runPreloader } from './components/preloader';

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
      <section class="section" id="home">
        <div class="container-x text-center">
          <span class="eyebrow" data-i18n="hero.eyebrow"></span>
          <h1 class="heading-display mt-4" data-i18n="brand.slogan"></h1>
          <p class="mt-6 text-lg text-[color:var(--color-ink-muted)] max-w-2xl mx-auto" data-i18n="hero.subheadline"></p>
        </div>
      </section>
    </main>
  `;

  document.getElementById('lang-slot')?.appendChild(createLangToggle());
  applyTranslations();
  document.title = t('meta.title');
}

bootstrap();
