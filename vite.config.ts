import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap';
          if (id.includes('node_modules/lottie-web')) return 'lottie';
          if (id.includes('node_modules/i18next')) return 'i18n';
          if (id.includes('node_modules/lenis')) return 'vendor';
          if (id.includes('node_modules/vanilla-tilt')) return 'vendor';
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
