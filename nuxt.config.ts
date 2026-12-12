import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { site } from './app/content/site'

// De site wordt statisch gebouwd (`pnpm generate`), zodat hij op elke host kan; die keuze komt later.
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://quiznote.app'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n'],
  css: ['@fontsource-variable/bricolage-grotesque', '~/assets/css/main.css'],

  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#0f1420' },
        { name: 'color-scheme', content: 'dark' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  runtimeConfig: {
    public: {
      siteUrl,
      // Altijd de nieuwste release op GitHub (gesigneerd en genotariseerd). Leeg = de site toont een melding in plaats van de knop.
      downloadUrl: 'https://github.com/hendriksenremco/pubquiz/releases/latest/download/QuizNote.dmg',
      // PostHog (EU). De sleutel is niet geheim: hij komt toch in de JavaScript van de site.
      // Leeg (NUXT_PUBLIC_POSTHOG_KEY='') = geen analytics.
      posthogKey: 'phc_rGB9TQNdexJ5szAgvnfGbFJkH5CDxNWHA8H3JLoUrYfL',
      posthogHost: 'https://eu.i.posthog.com'
    }
  },

  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'nl',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'nl', language: 'nl-NL', name: 'Nederlands' },
      { code: 'en', language: 'en', name: 'English' }
    ]
  },

  hooks: {
    // Nuxt zet voor elke dynamische import een prefetch in de HTML. Dan haalt de browser posthog-js
    // (~100 KB gzip) en de foutpagina's meteen op, terwijl de plug-in PostHog juist pas laadt als de pagina klaar is.
    'build:manifest'(manifest) {
      for (const chunk of Object.values(manifest)) chunk.prefetch = false
    }
  },

  nitro: {
    prerender: { routes: ['/', '/en'], crawlLinks: true },
    hooks: {
      // De algemene css (letter en tokens, een paar KB) staat als <style> in de html in plaats van als
      // los bestand: dan hoeft de browser er niet op te wachten voor hij iets tekent (sneller eerste beeld).
      'prerender:generate'(route, nitro) {
        if (typeof route.contents !== 'string' || !route.fileName?.endsWith('.html')) return
        // 404.html en 200.html zijn lege SPA-schillen die Nuxt pas in de browser vult. Geef ze vooraf een
        // taal, een titel en noindex, zodat crawlers en trage telefoons meteen een echte foutpagina zien.
        if (route.route === '/404.html' || route.route === '/200.html') {
          const title = `${site.nl.notFound.title} · QuizNote`
          route.contents = route.contents
            .replace(/<html>/, '<html lang="nl">')
            .replace(
              /<meta charset="utf-8">/,
              `$&<title>${title}</title><meta name="robots" content="noindex">`
            )
        }
        route.contents = route.contents.replace(
          /<link rel="stylesheet" href="(\/_nuxt\/entry\.[\w-]+\.css)"[^>]*>/,
          (tag, href: string) => {
            // Tijdens het prerenderen staat het bestand nog bij de client-build, niet al in .output/public.
            const file = nitro.options.publicAssets
              .map((asset) => {
                const base = (asset.baseURL || '/').replace(/\/$/, '') + '/'
                return href.startsWith(base) ? join(asset.dir, href.slice(base.length)) : ''
              })
              .find((path) => path && existsSync(path))
            if (!file) return tag
            const css = readFileSync(file, 'utf8').replace(/url\(\.\//g, 'url(/_nuxt/')
            return `<style>${css}</style>`
          }
        )
      }
    }
  }
})
