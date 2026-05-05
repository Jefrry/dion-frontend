import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  experimental: {
    appManifest: false,
  },
  modules: ['@primevue/nuxt-module'],
  css: ['~/assets/styles/main.css', 'primeicons/primeicons.css'],
  primevue: {
    options: {
      ripple: true,
      inputVariant: 'filled',
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: 'system',
        },
      },
    },
    components: {
      include: ['Button', 'Card'],
    },
  },
  typescript: {
    strict: true,
  },
});
