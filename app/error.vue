<script setup lang="ts">
import type { NuxtError } from '#app'

// Eigen foutpagina in de stijl van de site, met een weg terug naar de voorpagina (in plaats van de kale pagina van Nuxt).
const props = defineProps<{ error: NuxtError }>()
const c = useSiteContent()
const localePath = useLocalePath()
const notFound = computed(() => props.error.statusCode === 404)
const title = computed(() => (notFound.value ? c.value.notFound.title : c.value.notFound.error))

useSeoMeta({
  title: () => `${title.value} · QuizNote`,
  robots: 'noindex'
})
</script>

<template>
  <NuxtLayout>
    <section class="error wrap">
      <h1>{{ title }}</h1>
      <p v-if="notFound">{{ c.notFound.text }}</p>
      <NuxtLink class="button primary" :to="localePath('/')" @click="clearError()">{{
        c.notFound.home
      }}</NuxtLink>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  max-width: 720px;
  padding-block: 96px 64px;
}

h1 {
  font-size: clamp(2rem, 5vw, 2.8rem);
  margin-bottom: 12px;
}

p {
  color: var(--muted);
  margin-bottom: 28px;
}
</style>
