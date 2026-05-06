<template>
  <header class="app-header">
    <NuxtLink class="app-header__brand" to="/" aria-label="Dion home">
      <img class="app-header__logo" src="/logo.jpg" alt="Dion" width="44" height="44" />
    </NuxtLink>

    <Button
      class="app-header__theme-toggle"
      :aria-label="themeToggleLabel"
      :icon="themeToggleIcon"
      rounded
      text
      type="button"
      @click="toggleTheme"
    />
  </header>
</template>

<script setup lang="ts">
const { themeToggleIcon, themeToggleLabel, toggleTheme } = useTheme();
</script>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--app-header-height);
  padding: 8px clamp(16px, 4vw, 32px);
  border-bottom: 1px solid var(--app-border);
  background: color-mix(in srgb, var(--app-surface) 94%, transparent);
  backdrop-filter: blur(14px);
}

.app-header__brand {
  display: inline-flex;
  align-items: center;
  border-radius: 8px;
  color: inherit;
  line-height: 0;
}

.app-header__brand:focus-visible {
  outline: 2px solid var(--app-focus);
  outline-offset: 4px;
}

.app-header__logo {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  object-fit: cover;
}

.app-header__theme-toggle {
  flex: 0 0 auto;
}

@media (max-width: 640px) {
  .app-header {
    padding: 8px 16px;
  }
}
</style>
