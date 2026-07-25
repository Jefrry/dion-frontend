const storageKey = 'dion-theme';

type Theme = 'light' | 'dark';

export function useTheme() {
  const isDark = ref(false);
  let mediaQuery: MediaQueryList | undefined;
  let hasStoredPreference = false;

  const themeToggleIcon = computed(() => (isDark.value ? 'pi pi-sun' : 'pi pi-moon'));
  const themeToggleLabel = computed(() =>
    isDark.value ? 'Switch to light theme' : 'Switch to dark theme',
  );

  const applyTheme = (theme: Theme) => {
    isDark.value = theme === 'dark';
    document.documentElement.classList.toggle('app-dark', isDark.value);
    document.documentElement.style.colorScheme = theme;
  };

  const parseTheme = (theme: string | null): Theme | null => {
    return theme === 'light' || theme === 'dark' ? theme : null;
  };

  const getSystemTheme = (): Theme => (mediaQuery?.matches ? 'dark' : 'light');

  const syncTheme = () => {
    const storedTheme = parseTheme(window.localStorage.getItem(storageKey));
    hasStoredPreference = Boolean(storedTheme);

    applyTheme(storedTheme ?? getSystemTheme());
  };

  const handleSystemThemeChange = () => {
    if (!hasStoredPreference) {
      applyTheme(getSystemTheme());
    }
  };

  const toggleTheme = () => {
    const nextTheme: Theme = isDark.value ? 'light' : 'dark';

    hasStoredPreference = true;
    window.localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
  };

  onMounted(() => {
    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    syncTheme();
    mediaQuery.addEventListener('change', handleSystemThemeChange);
  });

  onBeforeUnmount(() => {
    mediaQuery?.removeEventListener('change', handleSystemThemeChange);
  });

  return {
    isDark: readonly(isDark),
    themeToggleIcon,
    themeToggleLabel,
    toggleTheme,
  };
}
