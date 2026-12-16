<script setup lang="ts">
import type { PrivacyContent } from '~/content/privacy'

// Een tekstpagina zoals de privacyverklaring en de voorwaarden.
const props = defineProps<{ content: PrivacyContent }>()
const config = useRuntimeConfig()
const { locale } = useI18n()

// Ook hier Open Graph, zodat een gedeelde link een titel en de deelafbeelding krijgt.
// Beschrijving van de deelafbeelding (het logo), voor schermlezers in sociale media.
const ogImageAlt = computed(() =>
  locale.value === 'en' ? 'The QuizNote logo' : 'Het logo van QuizNote'
)

useSeoMeta({
  title: () => `${props.content.title} · QuizNote`,
  description: () => props.content.description,
  ogTitle: () => `${props.content.title} · QuizNote`,
  ogDescription: () => props.content.description,
  ogType: 'website',
  ogSiteName: 'QuizNote',
  ogImage: `${config.public.siteUrl}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/png',
  ogImageAlt: () => ogImageAlt.value,
  twitterCard: 'summary_large_image',
  twitterImageAlt: () => ogImageAlt.value
})

// Gestructureerde gegevens: deze pagina hoort bij de site (dezelfde @id als op de voorpagina),
// met een kruimelpad (QuizNote › Voorwaarden) dat Google in de zoekresultaten kan tonen.
const route = useRoute()
useHead(() => {
  const site = config.public.siteUrl
  const en = locale.value === 'en'
  const pageUrl = `${site}${route.path.replace(/\/$/, '')}`
  return {
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${pageUrl}#webpage`,
              url: pageUrl,
              name: `${props.content.title} · QuizNote`,
              description: props.content.description,
              inLanguage: en ? 'en' : 'nl',
              isPartOf: { '@id': `${site}/#website` },
              breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${pageUrl}#breadcrumb`,
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'QuizNote',
                  item: en ? `${site}/en` : `${site}/`
                },
                { '@type': 'ListItem', position: 2, name: props.content.title, item: pageUrl }
              ]
            }
          ]
        })
      }
    ]
  }
})
</script>

<template>
  <article class="legal wrap">
    <h1>{{ content.title }}</h1>
    <p class="updated">{{ content.updated }}</p>
    <section v-for="s in content.sections" :key="s.title">
      <h2>{{ s.title }}</h2>
      <p v-for="(para, i) in s.paragraphs" :key="i">{{ para }}</p>
    </section>
  </article>
</template>

<style scoped>
.legal {
  max-width: 720px;
  padding-block: 64px 24px;
}

h1 {
  font-size: clamp(2rem, 5vw, 2.8rem);
  margin-bottom: 8px;
}

.updated {
  color: var(--muted);
  margin-bottom: 40px;
}

section + section {
  margin-top: 32px;
}

h2 {
  font-size: 1.25rem;
  margin-bottom: 10px;
}

p + p {
  margin-top: 10px;
}

section p {
  line-height: 1.6;
}
</style>
