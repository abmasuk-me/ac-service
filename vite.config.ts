import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap'],
          lottie: ['@lottiefiles/lottie-player'],
          i18n: ['i18next'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
