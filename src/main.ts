import './styles/tailwind.css';
import './styles/main.css';

const app = document.getElementById('app');
if (app) {
  app.innerHTML = `
    <main class="min-h-dvh">
      <section class="section">
        <div class="container-x text-center">
          <span class="eyebrow">AB Cooling and Appliance Services</span>
          <h1 class="heading-display mt-4">Comfort You Deserve, Service You Can Trust.</h1>
          <p class="mt-6 text-lg text-[color:var(--color-ink-muted)] max-w-2xl mx-auto">
            Scaffold ready. Sections will land here next — hero, services, testimonials, contact.
          </p>
        </div>
      </section>
    </main>
  `;
}
