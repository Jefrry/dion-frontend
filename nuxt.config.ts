import Aura from '@primeuix/themes/aura';

const colorModeScript = `
(function () {
  try {
    var storedTheme = window.localStorage.getItem('dion-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = storedTheme === 'dark' || (!storedTheme && prefersDark);

    document.documentElement.classList.toggle('app-dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (_) {}
})();
`;

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      script: [
        {
          innerHTML: colorModeScript,
          tagPosition: 'head',
        },
      ],
    },
  },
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
          darkModeSelector: '.app-dark',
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
