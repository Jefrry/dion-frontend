<template>
  <main class="page">
    <section class="hero" aria-labelledby="page-title">
      <Card class="hero-card">
        <template #title>
          <h1 id="page-title">Hello World</h1>
        </template>

        <template #content>
          <p>
            Dion frontend is running on Nuxt 3, Vue 3, TypeScript, Vite, and PrimeVue.
          </p>

          <Button
            label="PrimeVue is ready"
            icon="pi pi-check"
            type="button"
            severity="success"
          />
        </template>
      </Card>
    </section>
  </main>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Dion Frontend | Hello World',
  description: 'Hello World page for the Dion frontend Nuxt 3 application.',
  ogTitle: 'Dion Frontend | Hello World',
  ogDescription: 'Nuxt 3 starter page with PrimeVue and example SEO metadata.',
  ogType: 'website',
});
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px;
  background:
    linear-gradient(135deg, rgba(22, 163, 74, 0.12), transparent 34%),
    linear-gradient(315deg, rgba(14, 165, 233, 0.14), transparent 42%),
    #f8fafc;
}

.hero {
  width: min(100%, 720px);
}

.hero-card {
  border-radius: 8px;
}

h1 {
  margin: 0;
  color: #0f172a;
  font-size: 40px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.1;
}

p {
  max-width: 560px;
  margin: 0 0 24px;
  color: #475569;
  font-size: 18px;
  line-height: 1.6;
}

@media (max-width: 640px) {
  .page {
    padding: 20px;
  }

  h1 {
    font-size: 32px;
  }

  p {
    font-size: 16px;
  }
}
</style>
