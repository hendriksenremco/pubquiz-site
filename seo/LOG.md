# SEO-logboek quiznote.app

Elke nacht één entry: meten, één verbetering, resultaat. Nieuwste onderaan.

## Vaste zoekopdrachten

Houd deze lijst gelijk; voeg alleen toe, met een reden.

1. QuizNote
2. QuizNote app
3. pubquiz app mac
4. pubquiz maken
5. pubquiz software
6. quiz night software mac

Let op: de zoektool van de nachtelijke taak is een webzoekmachine (VS), geen echte Google-ranking. Een echte meting staat in Google Search Console (property `https://quiznote.app/`, geverifieerd, sitemap ingediend op 31 oktober 2026). De nachtelijke taak kan daar niet bij; Claude leest de cijfers in de desktopapp via Claude in Chrome.

---

## 2026-11-01

**PostHog** (project 328999, testaccounts uitgefilterd). Eerste meting: tracking staat sinds 31 oktober aan, dus 24 uur ≈ 7 dagen.

| | 24 uur | 7 dagen |
|---|---|---|
| Bezoekers | 46 | 46 |
| Pageviews | 52 | 52 |
| Bouncerate | 61% | 61% |
| Gem. sessieduur | 53 s | 53 s |
| Bezoekers via Google | 0 | 0 |

Pagina's (7 dagen, bezoekers): `/` 15 · `/en` 13 · `/privacy` 7 · `/en/privacy` 6 · `/200` 6 · `/404` 2.
Verwijzers: direct 40, quiznote.app 4, quiznote-4c3e8.web.app 2. Geen zoekmachines.

**Zoekresultaten:** quiznote.app staat bij geen van de 6 zoekopdrachten in de resultaten. Bij "QuizNote" staan andere producten met (bijna) dezelfde naam bovenaan (QuizNotes AI, een devpost-project, Quiz Notes-nieuwsbrief). De site is pas een paar dagen live en waarschijnlijk nog niet geïndexeerd.

**PageSpeed Insights:** niet bereikbaar vanuit de nachtelijke taak (de URL vraagt om toestemming). Overgeslagen.

**Technische check** (`pnpm generate`, .output/public):
- Titel, meta description, canonical, hreflang (nl, nl-NL, en, x-default), og:url, og:locale, Open Graph-afbeelding 1200×630 en twitter:card: in orde op `/` en `/en`.
- Structured data: `SoftwareApplication` op `/` en `/en`. Geen prijs/offers (nog niet besloten).
- Eén h1 per pagina, h2's logisch. Alle afbeeldingen hebben alt (alleen het decoratieve downloadicoon heeft `alt=""`, terecht).
- robots.txt en sitemap.xml (4 URL's met hreflang) in orde. Geen kapotte interne links.
- Screenshots 52–72 KB (WebP), prima.
- Kleine punten: `og:locale` voor Engels is `en` (zou `en_GB`/`en_US` moeten zijn); `/200` en `/404` geven status 200 (Firebase `cleanUrls`) zonder noindex; de privacypagina's hebben geen og:title/og:image. `quiznote-4c3e8.web.app` is ook bereikbaar, maar heeft canonical naar quiznote.app: in orde.
- Grootste gat: het woord "pubquiz" stond niet in de titel of description, en maar één keer in de tekst. Mensen zoeken op "pubquiz maken" en "pubquiz software", niet op "quizavond".

**Verbetering:** titel en description op `/` en `/en` bevatten nu "pubquiz" / "pub quiz".
- NL: "QuizNote · pubquiz maken en presenteren op je Mac" / "Maak je pubquiz met QuizNote en speel hem af vanaf één Mac: vragen, muziekfragmenten en antwoorden op beamer, tv's en speakers."
- EN: "QuizNote · make and run your pub quiz on a Mac" / "Make your pub quiz with QuizNote and run it from one Mac: questions, music clips and answers on projector, TVs and speakers."

**Volgende ideeën:** Google Search Console (Remco: domein verifiëren, sitemap indienen); og:locale en noindex op /200 en /404; "pubquiz" ook in de lopende tekst.

---

## 2026-11-02

**PostHog** (project 328999). Overzicht met testaccounts uitgefilterd; pagina's en verwijzers zonder filter.

| | 24 uur | 7 dagen | gisteren (7 d) |
|---|---|---|---|
| Bezoekers | 45 | 91 | 46 |
| Pageviews | 61 | 113 | 52 |
| Bouncerate | 62% | 62% | 61% |
| Gem. sessieduur | 19 s | 36 s | 53 s |
| Bezoekers via Google | 0 | 0 | 0 |

Pagina's (7 dagen, bezoekers): `/` 34 · `/en` 29 · `/voorwaarden` 12 (nieuw) · `/privacy` 10 · `/en/voorwaarden` 7 · `/en/privacy` 7 · `/200` 6 · `/404` 2.
Verwijzers (7 dagen): direct 74, quiznote.app 12, quiznote-4c3e8.web.app 4, **bing.com 1** (eerste bezoek via een zoekmachine). Geen Google.

**Zoekresultaten:** quiznote.app staat nog bij geen van de 6 zoekopdrachten. Zelfde beeld als gisteren: bij "QuizNote" en "QuizNote app" staan andere producten (QuizNotes AI, devpost, Quiz Notes-nieuwsbrief); bij "pubquiz software" en "quiz night software mac" vooral Quizado, KwizzBit en lijstjessites ("best pub quiz software"); bij "pubquiz maken" artikelen (id.nl over PowerPoint, AhaSlides, Amnesty).

**PageSpeed Insights:** opnieuw niet bereikbaar (URL vraagt om toestemming die in een nachtelijke run niemand geeft). Overgeslagen.

**Technische check** (`pnpm generate`):
- Titel, description, canonical, hreflang, og:image en `SoftwareApplication` op `/` en `/en`: in orde. Voorwaarden-pagina's (nieuw) hebben titel, description, canonical en hreflang en staan in de sitemap.
- Nog open van gisteren: `og:locale` op Engels is `en` (beter `en_GB`); `/200` en `/404` geven status 200 zonder noindex (oplossing: `X-Robots-Tag: noindex` in `firebase.json`); privacy- en voorwaardenpagina's zonder og:title/og:image.
- Lopende tekst: "pubquiz" kwam op `/` maar 2 keer voor (324 woorden), niet in de h1.

**Verbetering:** de h1 bevat nu het zoekwoord.
- NL: "De hele quizavond vanaf één laptop" → "De hele pubquiz vanaf één laptop".
- EN: "Run the whole quiz night from one laptop" → "Run the whole pub quiz from one laptop".

**Volgende ideeën:** noindex-header op `/200` en `/404` plus `og:locale` `en_GB`; Google Search Console (Remco); vermelding op lijstjes/vergelijkingssites voor backlinks (Remco).

---

## 2026-11-03

**PostHog** (project 328999). Overzicht met testaccounts uitgefilterd; pagina's en verwijzers zonder filter.

| | 24 uur | 7 dagen | gisteren (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 21 | 112 | 45 / 91 |
| Pageviews | 29 | 142 | 61 / 113 |
| Bouncerate | 43% | 58% | 62% / 62% |
| Gem. sessieduur | 127 s | 53 s | 19 s / 36 s |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 46 · `/en` 37 · `/voorwaarden` 13 · `/privacy` 11 · `/en/privacy` 8 · `/en/voorwaarden` 7 · `/200` 6 · `/404` 6.
Verwijzers (7 dagen): direct 95, quiznote.app 12, quiznote-4c3e8.web.app 4, bing.com 1. Geen Google. Minder bezoekers in 24 uur dan gisteren, maar ze blijven langer.

**Zoekresultaten:** quiznote.app staat nog bij geen van de 6 zoekopdrachten. "QuizNote"/"QuizNote app": QuizNotes AI, devpost, Quiz Notes-nieuwsbrief, studie-apps. "pubquiz app mac"/"pubquiz software"/"quiz night software mac": App Store-apps, Quizado, KwizzBit en lijstjessites (gitnux, wifitalents, zipdo, worldmetrics: "best pub quiz software"). "pubquiz maken": id.nl (PowerPoint), AhaSlides, Amnesty-handleiding.

**PageSpeed Insights:** niet bereikbaar (toestemming voor de URL wordt in een nachtelijke run niet gegeven). Overgeslagen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, og:image, `SoftwareApplication` en één h1 op `/` en `/en` in orde; robots.txt en sitemap in orde; screenshots 8–72 KB. Nog open: `og:locale` op Engels is `en` (beter `en_GB`); privacy- en voorwaardenpagina's zonder og:title/og:image.

**Verbetering:** `X-Robots-Tag: noindex` voor `/200` en `/404` (en `.html`) in `firebase.json`. Die pagina's gaven status 200 en konden als lege pagina's in Google komen. Echte 404's (status 404) veranderen niet.

**Volgende ideeën:** `og:locale` `en_GB`; Google Search Console (Remco: domein verifiëren, sitemap indienen) — zonder Search Console blijft de ranking gissen; vermelding op de lijstjessites voor "pub quiz software" (Remco).

---

## 2026-11-05

(Geen entry voor 4 november: die nacht is er niets gelogd. Vergelijking hieronder is met 3 november.)

**PostHog** (project 328999). Overzicht met testaccounts uitgefilterd; pagina's en verwijzers zonder filter.

| | 24 uur | 7 dagen | 3 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 6 | 120 | 21 / 112 |
| Pageviews | 8 | 152 | 29 / 142 |
| Bouncerate | 67% | 58% | 43% / 58% |
| Gem. sessieduur | 8 s | 50 s | 127 s / 53 s |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 54 · `/en` 38 · `/voorwaarden` 13 · `/privacy` 11 · `/en/privacy` 8 · `/en/voorwaarden` 7 · `/200` 6 · `/404` 6.
Verwijzers (7 dagen): direct 103, quiznote.app 12, quiznote-4c3e8.web.app 4, bing.com 1. Geen Google. De eerste drukte na de lancering ebt weg: nog maar 6 bezoekers in 24 uur.

**Zoekresultaten:** quiznote.app staat bij geen van de 6 zoekopdrachten, ook niet bij een losse zoekopdracht op "quiznote.app". Zelfde concurrenten als eerder: QuizNotes AI, devpost/GitHub-projecten "quiznote", Quiz Notes-nieuwsbrief; bij "pubquiz software"/"quiz night software mac" Quizado, KwizzBit, QuizControl, Games Night en lijstjessites (gitnux, wifitalents, zipdo, worldmetrics); bij "pubquiz maken" id.nl, AhaSlides en de Amnesty-handleiding. De site lijkt nog niet geïndexeerd; zonder Search Console (issue #71) is dat niet na te gaan.

**PageSpeed Insights:** niet bereikbaar (toestemming voor de URL wordt in een nachtelijke run niet gegeven). In plaats daarvan Lighthouse 12 lokaal gedraaid op de gebouwde site (mobiel, gesimuleerde throttling; zonder de cache-headers van Firebase):
- vóór: performance 74, toegankelijkheid 100, best practices 100, SEO 100; LCP 4,2 s, TBT 440 ms, 695 KiB.
- grootste punten: het LCP-beeld (laptop-screenshot bovenaan) had geen `fetchpriority`; telefoons laadden de 1600 px-screenshots ("Properly size images", ~300 KiB); ongebruikte JS (~200 KiB in de hoofdbundel, ~30 KiB PostHog-surveys).

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, og:url, og:image en `SoftwareApplication` op `/` en `/en` in orde; één h1 per pagina; alle afbeeldingen met alt; robots.txt en sitemap (6 URL's) in orde. Nog open: `og:locale` op Engels is `en` (beter `en_GB`); privacy- en voorwaardenpagina's zonder og:title/og:image; `SoftwareApplication` zonder `offers` (geen rich result mogelijk zolang de prijs niet vaststaat).

Let op: de lockfile is van pnpm 8; met pnpm 10 faalt `pnpm install`. Gebruik `npx pnpm@8`.

**Verbetering:** snellere screenshots op mobiel.
- Naast elk beeld in `public/screens/` een versie half zo breed (`-sm.webp`, 800 px / beamer 600 px, 3–22 KB); `AppShot` zet ze in `srcset` met `sizes`.
- Het laptop-screenshot bovenaan krijgt `fetchpriority="high"`.
- Lighthouse daarna (2 runs): performance 89–91, LCP 3,2–3,3 s, 451 KiB (was 74, 4,2 s, 695 KiB).

**Volgende ideeën:** Google Search Console (#71, Remco: domein verifiëren) blijft het belangrijkste; `og:locale` `en_GB`; PostHog-surveys niet laden (scheelt ~30 KiB JS, `disable_surveys`); vermelding op lijstjessites voor "pub quiz software" (Remco).

---

## 2026-11-06

**PostHog** (project 328999). Overzicht met testaccounts uitgefilterd; pagina's, verwijzers en landen zonder filter.

| | 24 uur | 7 dagen | 5 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 36 | 156 | 6 / 120 |
| Pageviews | 37 | 189 | 8 / 152 |
| Bouncerate | 61% | 59% | 67% / 58% |
| Gem. sessieduur | 4 s | 39 s | 8 s / 50 s |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 66 · `/en` 49 · `/voorwaarden` 17 · `/en/privacy` 14 · `/privacy` 13 · `/en/voorwaarden` 9 · `/200` 6 · `/404` 6.
Verwijzers (7 dagen): direct 132, quiznote.app 17, quiznote-4c3e8.web.app 6, bing.com 1. Geen Google.
Let op: van de 36 bezoekers in 24 uur komen er 32 uit de VS, met 1 pageview en gemiddeld 4 s. Dat lijken bots of link-previews, geen echte bezoekers; NL had er 4.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": devpost, GitHub-projecten "quiznote", QuizNotes AI, Quiz Notes-nieuwsbrief, studie-apps. "pubquiz app mac": App Store-quizspellen, Quizado. "pubquiz maken": id.nl (PowerPoint), AhaSlides, Amnesty-handleiding. "pubquiz software"/"quiz night software mac": Quizado, KwizzBit, QuizControl, Games Night en lijstjessites (gitnux, wifitalents, zipdo, worldmetrics).

**PageSpeed Insights:** niet bereikbaar (toestemming voor de URL wordt in een nachtelijke run niet gegeven). Overgeslagen; de Lighthouse-meting van 5 november blijft de laatste.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, og:image op `/` en `/en` in orde; één h1 per pagina; alle afbeeldingen met alt; robots.txt en sitemap (6 URL's) in orde. Nog open: `og:locale` op Engels is `en` (beter `en_GB`); privacy- en voorwaardenpagina's zonder og:title/og:image; canonical van de homepage is `https://quiznote.app` en in de sitemap `https://quiznote.app/` (Google ziet die als gelijk, geen probleem).

**Verbetering:** gestructureerde gegevens uitgebreid (`app/pages/index.vue`).
- Nieuw: `WebSite` met naam "QuizNote" en `alternateName` "quiznote.app". Google gebruikt dat voor de sitenaam in de zoekresultaten; nuttig omdat "QuizNote" een drukke naam is (QuizNotes AI, GitHub-projecten).
- `SoftwareApplication` krijgt `softwareVersion` (uit `release.json`, gaat dus mee met een release), `downloadUrl`, `inLanguage` en de URL van de eigen taal (`/en` op Engels; was altijd `/`).
- Gedaan op een branch vanaf `master`, omdat `develop` de nog niet goedgekeurde privacyverklaring bevat.

**Volgende ideeën:** Google Search Console (#71, Remco) blijft het belangrijkste: zonder indexering helpt de rest weinig; `og:locale` `en_GB`; PostHog-surveys niet laden (`disable_surveys`, ~30 KiB JS); vermelding op lijstjessites voor "pub quiz software" (Remco).

---

## 2026-11-07

**PostHog** (project 328999). Overzicht met testaccounts uitgefilterd; pagina's, verwijzers en landen zonder filter.

| | 24 uur | 7 dagen | 6 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 7 | 163 | 36 / 156 |
| Pageviews | 7 | 196 | 37 / 189 |
| Bouncerate | 86% | 60% | 61% / 59% |
| Gem. sessieduur | 1 s | 38 s | 4 s / 39 s |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 67 · `/en` 49 · `/voorwaarden` 17 · `/en/privacy` 14 · `/privacy` 13 · `/404` 10 · `/en/voorwaarden` 9 · `/200` 8.
Verwijzers (7 dagen): direct 139, quiznote.app 17, quiznote-4c3e8.web.app 6, bing.com 1. Geen Google.
Alle 7 bezoekers van de afgelopen 24 uur komen uit de VS, met 1 pageview en ~1 s: vrijwel zeker bots of link-previews. Echte bezoekers uit NL: 0 in 24 uur.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub-projecten "quiznote" (Evavic44, BrainyPad), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, studie-apps. "pubquiz app mac": App Store-quizspellen (Pub Quiz, Millionaire Pub Quiz), Quizado. "pubquiz maken": id.nl (PowerPoint), AhaSlides, Amnesty-handleiding, dagjeweg. "pubquiz software": Quizado ("best pub quiz software"), KwizzBit, AhaSlides, lijstjessites (gitnux, wifitalents, zipdo, worldmetrics). "quiz night software mac": Games Night, QuizControl, Quizado, SourceForge-pagina's.

**PageSpeed Insights:** niet bereikbaar (toestemming voor de URL wordt in een nachtelijke run niet gegeven). Overgeslagen; de Lighthouse-meting van 5 november blijft de laatste.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, og:url, og:image en `WebSite`/`SoftwareApplication` op `/` en `/en` in orde; één h1 per pagina; alle afbeeldingen met alt; robots.txt en sitemap (6 URL's) in orde; screenshots samen 580 KB.

**Verbetering:** Open Graph compleet op alle pagina's.
- Privacy- en voorwaardenpagina's (NL en EN) krijgen og:title, og:description, og:image en een Twitter-kaart (`LegalPage.vue`); een gedeelde link toont nu titel en deelafbeelding.
- `og:locale` op Engels is `en_GB` (was `en`, geen geldig formaat); hreflang blijft `en` voor alle Engelstaligen.
- `og:site_name` "QuizNote" op alle pagina's.
- Weer op een branch vanaf `master`, omdat `develop` de nog niet goedgekeurde privacyverklaring bevat.

**Volgende ideeën:** Google Search Console (#71, Remco) blijft veruit het belangrijkste: na een week staat de site nog nergens en komt er niemand via Google; PostHog-surveys niet laden (`disable_surveys`, ~30 KiB JS); vermelding op lijstjessites voor "pub quiz software" en een link vanaf de GitHub-release naar quiznote.app (Remco).

---

## 2026-11-08

**PostHog** (project 328999). Deze keer met SQL op `$pageview` voor host quiznote (zonder testaccountfilter, dus niet exact vergelijkbaar met de overzichtscijfers van eerdere dagen).

| | 24 uur | 7 dagen | 7 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 11 | 128 | 7 / 163 |
| Pageviews | 11 | 155 | 7 / 196 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 54 · `/en` 37 · `/voorwaarden` 17 · `/en/voorwaarden` 11 · `/404` 8 · `/privacy` 8 · `/en/privacy` 8 · `/200` 6.
Weer alleen losse pageviews van 1 pagina, geen bezoekers uit NL: vrijwel zeker bots of link-previews. De weekcijfers zakken nu de lanceringsdagen uit het venster vallen.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub-projecten (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, studie-apps. "pubquiz app mac": App Store-quizspellen, Quizado. "pubquiz maken": id.nl (PowerPoint), AhaSlides, Amnesty-handleiding, dagjeweg. "pubquiz software": Quizado, KwizzBit, AhaSlides, lijstjessites (gitnux, wifitalents, zipdo, worldmetrics). "quiz night software mac": Games Night, QuizControl, Quizado, SourceForge.

**PageSpeed Insights:** niet bereikbaar (toestemming voor de URL wordt in een nachtelijke run niet gegeven). Overgeslagen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph en gestructureerde gegevens op `/` en `/en` in orde; één h1; alle afbeeldingen met alt (het downloadicoon heeft bewust `alt=""`); robots.txt en sitemap (6 URL's) in orde; `/200` en `/404` krijgen `X-Robots-Tag: noindex`; screenshots 580 KB, JS 792 KB (los geladen chunks).

**Verbetering:** PostHog laadt geen enquêtes meer op de site (`disable_surveys: true` in `app/plugins/posthog.client.ts`). Scheelt een extra script van ~30 KiB per bezoek; er wordt niets anders gemeten dan voorheen. Op een branch vanaf `master`, omdat `develop` de nog niet goedgekeurde privacyverklaring bevat.

**Volgende ideeën:** Google Search Console (#71, Remco) blijft veruit het belangrijkste: na anderhalve week staat de site nog nergens. Verder: een link vanaf de GitHub-release en vermeldingen op lijstjessites voor "pub quiz software" (Remco).

---

## 2026-11-20

Eerste meting sinds 8 november (de taak heeft tussendoor niet gedraaid of niet gelogd).

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 8 november).

| | 24 uur | 7 dagen | 8 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 3 | 21 | 11 / 128 |
| Pageviews | 3 | 21 | 11 / 155 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 20 · `/en` 1. Geen bezoeken meer aan privacy/voorwaarden/404: het verkeer van de lancering is helemaal weg; wat overblijft is losse pageviews (bots, link-previews).

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub-projecten (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen (Millionaire Pub Quiz, Pub Quiz), SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT- en Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, lijstjessites (zipdo, wifitalents, gitnux, worldmetrics), KwizzBit, Quizado. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, SourceForge.

**PageSpeed Insights:** niet geprobeerd (in eerdere nachten nooit bereikbaar). Overgeslagen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph (ook og:url/og:locale) en `WebSite`/`SoftwareApplication`/`Person` op `/` en `/en` in orde; één h1 ("Jouw pubquiz, groot in beeld"); alle afbeeldingen met alt; robots.txt en sitemap (6 URL's) in orde; screenshots ~1,1 MB op schijf maar per bezoek alleen de gebruikte; JS 760 KB. Klein punt: de pagina's noemen hreflang `nl` én `nl-NL`, de sitemap alleen `nl-NL`. Kleine opmerking: `pnpm-lock.yaml` is lockfile 6.0, dus lokaal `pnpm@8` gebruiken (de CI doet dat al).

**Verbetering:** IndexNow. De site meldt zich na elke deploy zelf bij Bing en de andere IndexNow-zoekmachines (Yandex, Seznam, Naver; DuckDuckGo en Ecosia gebruiken Bing).
- Sleutelbestand in `public/` (`<sleutel>.txt`), `scripts/indexnow.sh` stuurt de URL's uit de sitemap, als laatste stap in `deploy-site.yml` (ook na een app-release). Faalt nooit hard.
- Google doet niet mee; daarvoor blijft Search Console (#71, Remco) nodig.

**Volgende ideeën:** Search Console (#71, Remco) blijft het belangrijkste: drie weken live en nog niet in Google. Bing Webmaster Tools kan de verificatie van Search Console overnemen zodra die er is. Sitemap: hreflang `nl` toevoegen zodat hij gelijk loopt met de pagina's.

---

## 2026-11-21

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 20 november).

| | 24 uur | 7 dagen | 20 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 61 | 79 | 3 / 21 |
| Pageviews | 62 | 80 | 3 / 21 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 1 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 30 · `/en` 14 · `/privacy`, `/en/privacy`, `/voorwaarden`, `/en/voorwaarden`, `/404`, `/200` elk 6.
De sprong is geen echt verkeer: vrijwel alles is "direct" uit de VS, steeds precies 6 keer elke pagina (ook `/200` en `/404`), plus doorklikken vanaf `quiznote-4c3e8.web.app`. Dat lijkt op crawlers met JavaScript, waarschijnlijk na de eerste IndexNow-melding van gisteren. Eén bezoek uit NL.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen (Ken's Pub Quiz, Millionaire Pub Quiz), SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT- en Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (zipdo, wifitalents, gitnux, worldmetrics). "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, SourceForge.

**PageSpeed Insights:** niet geprobeerd (in eerdere nachten nooit bereikbaar). Overgeslagen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph en gestructureerde gegevens op `/` en `/en` ongewijzigd in orde; robots.txt in orde; JS 760 KB. Opgemerkt: `quiznote-4c3e8.web.app` (het standaardadres van Firebase) stuurt bezoekers niet door naar quiznote.app; de canonical wijst wel naar quiznote.app, dus dubbele inhoud is geen probleem voor Google.

**Verbetering:** sitemap gelijkgetrokken met de pagina's: elke URL noemt nu hreflang `nl`, `nl-NL`, `en` én `x-default` (privacy en voorwaarden hadden geen `nl` en geen `x-default`). Tegenstrijdige signalen tussen sitemap en pagina kunnen ertoe leiden dat Google de hreflang negeert.

**Volgende ideeën:** Search Console (#71, Remco) blijft het belangrijkste. Verder: `quiznote-4c3e8.web.app` doorsturen naar quiznote.app (Firebase-instelling), en de pagina's één Nederlandse hreflang laten noemen in plaats van `nl` én `nl-NL`.

---

## 2026-11-22

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 21 november).

| | 24 uur | 7 dagen | 21 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 2 | 80 | 61 / 79 |
| Pageviews | 2 | 81 | 62 / 80 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 1 |

Pagina's (7 dagen, bezoekers): `/` 31 · `/en` 14 · `/privacy`, `/en/privacy`, `/voorwaarden`, `/en/voorwaarden`, `/404`, `/200` elk 6. Laatste 24 uur alleen `/` (2). De piek van gisteren (crawlers na IndexNow) is voorbij; de 7-dagencijfers zijn vooral die piek.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen (Ken's Pub Quiz, Millionaire Pub Quiz), SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT- en Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (zipdo, wifitalents, gitnux, worldmetrics). "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, SourceForge.

**PageSpeed Insights:** geprobeerd via WebFetch, geweigerd (toestemming voor de URL niet gegeven in een onbewaakte run). Overgeslagen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph en gestructureerde gegevens op `/` en `/en` in orde; één h1; alle afbeeldingen met alt; robots.txt en sitemap in orde; JS 760 KB, screenshots 1,1 MB op schijf.

**Verbetering:** `SoftwareApplication` heeft nu `screenshot`: de laptop en de beamer uit het openingsbeeld, met hun alt-tekst als bijschrift, per taal (Engels uit `screens/en/`). Zo weet Google hoe de app eruitziet en kan hij de beelden aan QuizNote koppelen in Google Afbeeldingen.

**Volgende ideeën:** Search Console (#71, Remco) blijft veruit het belangrijkste: ruim drie weken live en nog steeds niet in Google. Geen `offers` in de gegevens zolang de prijs niet besloten is (daardoor geen rich result voor software; dat is bewust).

**Search Console** (22 november, met de hand via Claude in Chrome; cijfers 31 okt – 20 nov):
- Prestaties: 0 klikken, 8 vertoningen, gemiddelde positie 6,4, allemaal op de zoekopdracht "quiznote". Google kent de site dus wel; de webzoektool hierboven ziet dat niet.
- Indexering: 5 pagina's geïndexeerd, 1 "Gevonden – momenteel niet geïndexeerd". `/` is geïndexeerd; `/en` was onbekend bij Google, indexering aangevraagd.
- Sitemap `/sitemap.xml`: Succesvol, laatst gelezen 20 november, 6 pagina's gevonden.
- Issue #71 is hiermee klaar.

---

## 2026-11-23

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 22 november).

| | 24 uur | 7 dagen | 22 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 66 | 141 | 2 / 80 |
| Pageviews | 67 | 143 | 2 / 81 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 3 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 61 · `/en` 22 · `/privacy`, `/en/privacy`, `/voorwaarden`, `/en/voorwaarden`, `/404`, `/200` elk 10.
Weer een piek van crawlers: 51 van de 66 "direct" uit de VS, plus doorklikken binnen de site en 3 via bing.com (eerste verwijzingen van Bing). Echt verkeer: 3 bezoekers uit NL, 1 uit CH.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe. (Search Console liet op 22 november wel zien dat Google de site toont op "quiznote", positie ~6.)

**PageSpeed Insights:** niet geprobeerd (WebFetch wordt in een onbewaakte run geweigerd). Overgeslagen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph en gestructureerde gegevens (WebSite, SoftwareApplication met screenshots, Person) op `/` en `/en` in orde; één h1; alle afbeeldingen met alt; robots.txt in orde; JS 760 KB, screenshots 1,1 MB. Sitemap had geen `<lastmod>`.

**Verbetering:** de sitemap krijgt bij elke deploy per pagina een `<lastmod>`, uit de laatste git-commit op de bestanden van die pagina (`scripts/sitemap-lastmod.sh`, stap in `deploy-site.yml`). Google gebruikt lastmod om te kiezen wat hij opnieuw ophaalt, mits de datum klopt; daarom uit git en niet met de hand. Helpt vooral `/en`, dat nog niet geïndexeerd is.

**Volgende ideeën:** in Search Console nagaan of `/en` na de aanvraag van 22 november geïndexeerd is. Eén Nederlandse hreflang (`nl` of `nl-NL`) in pagina's en sitemap. `quiznote-4c3e8.web.app` doorsturen naar quiznote.app.

---

## 2026-11-24

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 23 november).

| | 24 uur | 7 dagen | 23 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 2 | 142 | 66 / 141 |
| Pageviews | 2 | 144 | 67 / 143 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 3 |

Pagina's (7 dagen, bezoekers): `/` 62 · `/en` 22 · `/privacy`, `/en/privacy`, `/voorwaarden`, `/en/voorwaarden`, `/404`, `/200` elk 10. Laatste 24 uur: 2 keer `/`, direct uit de VS en CA. De crawlerpiek van gisteren is weer voorbij; er is nog geen echt verkeer.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe.

**PageSpeed Insights:** niet via WebFetch (wordt in een onbewaakte run geweigerd). In plaats daarvan Lighthouse 12.2.1 lokaal op de gebouwde site (mobiel, gesimuleerde 4G, met compressie via `serve`, 3 runs): prestaties 0,87–0,91, FCP 1,9–2,0 s, LCP 3,2–3,4 s, TBT 80–190 ms, 415 KiB. Toegankelijkheid, best practices en SEO 1,0. Grootste post: posthog-js (~310 KiB, ~100 KiB gzip) werd meteen bij het opstarten geladen.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, og:locale/og:url, twitter:card en gestructureerde gegevens (WebSite, SoftwareApplication met screenshots, Person) op `/` en `/en` in orde; één h1; alle afbeeldingen met alt, hero met `fetchpriority="high"`; robots.txt en sitemap in orde; `/200` en `/404` hebben `X-Robots-Tag: noindex`. Zichtbare tekst op `/` is ~170 woorden: dun voor generieke zoekopdrachten, maar zo gewild (kort en bondig).

**Verbetering:** PostHog laadt nu pas na het `load`-event, als de browser niets te doen heeft (`requestIdleCallback`, uiterlijk na 3 s). Zo concurreert het script niet meer met de eerste weergave. Lighthouse daarna: prestaties 0,89–0,95, LCP 2,6–3,4 s (mediaan 2,7 s, was 3,2 s), FCP 1,7–2,0 s. Pageviews worden nog steeds gemeten (PostHog stuurt de eerste pageview bij init); alleen wie binnen een seconde weer weg is, telt mogelijk niet mee.

**Volgende ideeën:** in Search Console nagaan of `/en` geïndexeerd is (Remco of een sessie met Chrome). Eén Nederlandse hreflang (`nl` of `nl-NL`). Inhoud voor "pubquiz maken"/"pubquiz software" zou een eigen pagina vragen (handleiding of rondebibliotheek, #100); dat is een structuurwijziging en wacht op Remco.

---

## 2026-11-25

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 24 november).

| | 24 uur | 7 dagen | 24 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 23 | 161 | 2 / 142 |
| Pageviews | 23 | 163 | 2 / 144 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 63 · `/en` 27 · `/privacy` 13 · `/en/voorwaarden` 13 · `/200` 13 · `/404` 12 · `/en/privacy` 12 · `/voorwaarden` 10. De 23 van de laatste 24 uur verspreiden zich weer over alle pagina's, ook `/200` en `/404`: opnieuw een crawler, geen echt verkeer.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe.

**PageSpeed Insights:** overgeslagen (WebFetch wordt in een onbewaakte run geweigerd; gisteren lokaal met Lighthouse gemeten, sindsdien niets aan de prestaties veranderd).

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph, h1/h2/h3, alt-teksten, robots.txt en sitemap in orde. Hreflang geeft zowel `nl` als `nl-NL` op dezelfde URL: overbodig maar geldig. De lockfile is van pnpm 8; lokaal installeren lukt alleen met `npx pnpm@8 install`.

**Verbetering:** gestructureerde gegevens krijgen een `Organization` "QuizNote" met logo (het icoon, 180 px), oprichter en `sameAs` naar de repo op GitHub; WebSite en SoftwareApplication verwijzen ernaar als `publisher`. Op "QuizNote" staan nu vooral andere projecten met dezelfde naam; dit helpt Google het merk aan quiznote.app te koppelen (en het logo te tonen).

**Volgende ideeën:** Search Console nagaan voor `/en` en voor vertoningen op "quiznote". Eén Nederlandse hreflang. Een eigen pagina voor "pubquiz maken" wacht op Remco (#100).

---

## 2026-11-26

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 25 november).

| | 24 uur | 7 dagen | 25 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 10 | 167 | 23 / 161 |
| Pageviews | 10 | 169 | 23 / 163 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 67 · `/en` 27 · `/200` 15 · `/privacy` 13 · `/en/voorwaarden` 13 · `/404` 12 · `/en/privacy` 12 · `/voorwaarden` 10. Laatste 24 uur: 8 keer `/`, 2 keer `/200`; nog geen verkeer uit Nederland of via Google.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (zipdo, gitnux, wifitalents). "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe.

**PageSpeed Insights:** overgeslagen (WebFetch wordt in een onbewaakte run geweigerd; prestaties sinds 24 november niet veranderd).

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph, h1/h2/h3, alt-teksten, interne links, robots.txt en sitemap in orde. SoftwareApplication had geen `offers`, terwijl de site bij de download "Gratis" zegt; het commentaar in `index.vue` ("geen prijs, nog niet besloten") was verouderd.

**Verbetering:** SoftwareApplication krijgt `offers` (prijs 0, EUR). Google vraagt om offers bij software-apps; zonder beoordelingen komt er nog geen rich result, maar de gegevens zijn nu volledig en kloppen met de pagina.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote". Een eigen pagina voor "pubquiz maken" wacht op Remco (#100). Vermeldingen op lijstjessites ("best pub quiz software") en in de Mac-hoek van SourceForge/AlternativeTo zouden links en zichtbaarheid geven; dat is iets voor Remco.

---

## 2026-11-27

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 26 november).

| | 24 uur | 7 dagen | 26 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 29 | 193 | 10 / 167 |
| Pageviews | 29 | 195 | 10 / 169 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 73 · `/en` 32 · `/200` 16 · `/voorwaarden` 16 · `/en/privacy` 16 · `/privacy` 15 · `/en/voorwaarden` 15 · `/404` 12. De 29 van de laatste 24 uur verspreiden zich weer over alle pagina's (ook `/voorwaarden` 6 en `/200`): vooral crawlers, nog geen verkeer uit Nederland of via Google.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (zipdo, gitnux, wifitalents, worldmetrics), Kwizzbit. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe.

**PageSpeed Insights:** niet via WebFetch; in plaats daarvan Lighthouse 12.2.1 lokaal (mobiel, gesimuleerd, `serve` met compressie, 3 runs per versie).

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph (ook og:url/og:locale), twitter:card, gestructureerde gegevens (WebSite, Organization, SoftwareApplication met offers en screenshots), één h1, alt-teksten, robots.txt en sitemap in orde op alle zes pagina's. Twee punten in de laadvolgorde: (1) Nuxt zette een `rel="prefetch"` voor posthog-js (~310 KB, ~100 KB gzip) en de foutpagina's in de HTML, waardoor de browser PostHog toch meteen ophaalde, ondanks het uitstel van 24 november; (2) de letter van de koppen (Bricolage, 41 KB) werd pas opgehaald nadat de CSS en alle scripts binnen waren.

**Verbetering:** geen prefetch meer voor dynamische chunks (hook `build:manifest`), en een `preload` voor de Latijnse Bricolage-letter (met vaste `key`, anders zette unhead er in de browser een tweede tag met volledige URL bij en werd de letter twee keer geladen). Lighthouse mobiel op `/`: prestaties 0,91–0,95 → 0,94–0,97, LCP mediaan 2,76 s → 2,33 s, FCP ~1,75 s gelijk. `/en`: 0,95, LCP 2,33 s. PostHog laadt nog steeds na het load-event.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote". Eén Nederlandse hreflang. De lazy beamerbeelden verderop hebben geen `srcset` (telefoons laden 1200 px). Eigen pagina voor "pubquiz maken" wacht op Remco (#100).

---

## 2026-11-28

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 27 november).

| | 24 uur | 7 dagen | 27 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 25 | 157 | 29 / 193 |
| Pageviews | 25 | 158 | 29 / 195 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 69 · `/en` 23 · `/voorwaarden` 12 · `/en/privacy` 12 · `/privacy` 11 · `/en/voorwaarden` 11 · `/404` 10 · `/200` 10. Laatste 24 uur: `/` 9, `/en` 4, `/404` 4, de rest 2 per pagina: weer vooral crawlers. Het 7-dagengetal zakt omdat de crawlerpiek van 21 november uit het venster valt.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (zipdo, wifitalents, gitnux, worldmetrics), Kwizzbit. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe.

**PageSpeed Insights:** overgeslagen (geen WebFetch in deze run). Wel gemeten welke screenshots er geladen worden (headless Chromium, hele pagina gescrold).

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph, gestructureerde gegevens, één h1, alt-teksten, robots.txt en sitemap in orde. De tegels bij Rondes en Afdrukken hadden geen `srcset`: telefoons laadden de beamerbeelden van 1200 px en Afdrukken van 1600 px.

**Verbetering:** `srcset`/`sizes` voor de vijf tegels (de `-sm.webp`-versies bestonden al, ook in het Engels), met per tegel een `sizes` die rekening houdt met `object-fit: cover` (de hoge tegel krijgt een breder beeld). Telefoon (390 px, 2×, en Lighthouse-maat 412 px, 1,75×): alle screenshots samen 71 KB, alleen nog `-sm`-bestanden (tegels waren ~55 KB, nu ~25 KB). Desktop (1440 px, 2×) ongewijzigd: 161 KB, volle beelden. Op 3×-telefoons blijven de volle beelden komen, voor scherpte.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote". Eén Nederlandse hreflang. Vermeldingen op lijstjessites en AlternativeTo (iets voor Remco). Eigen pagina voor "pubquiz maken" wacht op Remco (#100).

---

## 2026-11-29

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 28 november).

| | 24 uur | 7 dagen | 28 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 18 | 173 | 25 / 157 |
| Pageviews | 18 | 174 | 25 / 158 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 1 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 70 · `/en` 28 · `/en/privacy` 16 · `/privacy` 13 · `/en/voorwaarden` 13 · `/404` 12 · `/voorwaarden` 12 · `/200` 10. Laatste 24 uur: `/en` 5, `/en/privacy` 4, `/` 3, de rest 0–2: nog steeds vooral crawlers; voor het eerst één bezoeker uit Nederland.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (zipdo, wifitalents, gitnux, worldmetrics), Kwizzbit, AlternativeTo (QuizWitz). "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** overgeslagen (geen WebFetch; lokale Lighthouse werd in deze run geweigerd). Sinds 28 november niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph, één h1 met h2/h3 in volgorde, alt-teksten, robots.txt en sitemap in orde. Live nagelopen: `/en/` → `/en`, `/index.html` → `/`, www, http en quiznote.nl geven 301 naar de juiste URL; een onbekende pagina geeft 404; `/200` en `/404` hebben `X-Robots-Tag: noindex`. De SoftwareApplication beschreef niet wat de app kan.

**Verbetering:** `featureList` in de SoftwareApplication (beide talen), opgebouwd uit dezelfde teksten als op de pagina: de vier rondesoorten, de AI en de drie formulieren. Geen nieuwe beweringen, en het blijft vanzelf gelijk met de site.

**Let op:** `pnpm install` met pnpm 10 weigert de lockfile (versie 6.0); deze run gebruikte `npx pnpm@8`.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote". Eén Nederlandse hreflang. Vermeldingen op lijstjessites en AlternativeTo (iets voor Remco). Eigen pagina voor "pubquiz maken" wacht op Remco (#100). Met #384 (Pro) moet `offers` later meer dan prijs 0 worden.

---

## 2026-11-30

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 29 november).

| | 24 uur | 7 dagen | 29 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 23 | 130 | 18 / 173 |
| Pageviews | 23 | 130 | 18 / 174 |
| Bezoekers via Google | 1 | 1 | 0 / 0 |
| Bezoekers uit NL (24 u) | 1 | | 1 |

**Eerste bezoeker via Google:** 29 november 12:52 UTC, uit Nederland, op `/` (verwijzer www.google.com, zoekterm onbekend). Pagina's (7 dagen, bezoekers): `/` 41 · `/en` 23 · `/404` 12 · `/200` 12 · `/en/privacy` 12 · `/privacy` 11 · `/voorwaarden` 10 · `/en/voorwaarden` 9. Het 7-dagengetal zakt verder omdat de crawlers minder komen.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. Resultaten vrijwel gelijk aan 29 november (GitHub-projecten en QuizNotes AI op "QuizNote"; App Store-spellen op "pubquiz app mac"; id.nl, AhaSlides en handleidingen op "pubquiz maken"; lijstjessites, Kwizzbit en Quizado op "pubquiz software"; Games Night, QuizControl, Quiz Scribe op "quiz night software mac").

**PageSpeed Insights:** overgeslagen (geen WebFetch in deze run). Niets aan het laden veranderd sinds 27 november.

**Technische check** (`pnpm generate`): titel, description, canonical, Open Graph, gestructureerde gegevens (met featureList), één h1, alt-teksten, robots.txt en sitemap in orde op alle zes pagina's. Wel: elke pagina had twee Nederlandse hreflang-verwijzingen (`nl` en `nl-NL`) naar dezelfde URL, in de HTML en in de sitemap.

**Verbetering:** alleen nog `hreflang="nl"` (geldt voor alle Nederlandstaligen, ook in Vlaanderen), in de HTML (filter in `layouts/default.vue`) en in `public/sitemap.xml`. `lang="nl-NL"` en `og:locale` `nl_NL` blijven. Klein, maar het staat al dagen op de lijst en HTML en sitemap zeggen nu precies hetzelfde.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote" (welke zoekterm bracht de eerste Google-bezoeker?). Vermeldingen op lijstjessites en AlternativeTo (iets voor Remco). Eigen pagina voor "pubquiz maken" wacht op Remco (#100). Met #384 (Pro) moet `offers` later meer dan prijs 0 worden. Geen open site-issue dat zonder Remco kan (#54 eerst-vragen, #55 en #100 vraag, #56 wacht op PostHog in de app en raakt de privacyverklaring).

---

## 2026-12-01

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 30 november).

| | 24 uur | 7 dagen | 30 nov (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 6 | 134 | 23 / 130 |
| Pageviews | 6 | 134 | 23 / 130 |
| Bezoekers via Google | 0 | 1 | 1 / 1 |
| Bezoekers uit NL (24 u) | 0 | | 1 |

Pagina's (7 dagen, bezoekers): `/` 39 · `/en` 24 · `/200` 13 · `/404` 12 · `/privacy` 12 · `/en/privacy` 12 · `/en/voorwaarden` 11 · `/voorwaarden` 11. Laatste 24 uur: `/en/voorwaarden` 2, `/en`, `/privacy`, `/voorwaarden`, `/200` elk 1, `/` 0. Rustigste dag tot nu toe; de Google-bezoeker van 29 november is nog de enige.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites, Kwizzbit, AlternativeTo (QuizWitz). "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** overgeslagen (geen WebFetch in deze run). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang (alleen nog `nl`, `en`, `x-default` in de head), Open Graph, gestructureerde gegevens, één h1, alt-teksten, interne links, robots.txt en sitemap in orde op alle zes pagina's. De deelafbeelding had geen beschrijving en geen type.

**Verbetering:** `og:image:alt` en `twitter:image:alt` ("Het logo van QuizNote" / "The QuizNote logo") en `og:image:type` op alle pagina's. Klein: helpt schermlezers op sociale media en maakt de Open Graph compleet; geen nieuwe beweringen.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote" (welke zoekterm bracht de Google-bezoeker?). Vermeldingen op lijstjessites en AlternativeTo (iets voor Remco). Eigen pagina voor "pubquiz maken" wacht op Remco (#100). Met #384 (Pro) moet `offers` later meer dan prijs 0 worden. Geen open site-issue dat zonder Remco kan (#54 eerst-vragen, #55 en #100 vraag, #56 wacht op PostHog in de app en raakt de privacyverklaring).

---

## 2026-12-02

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 1 december).

| | 24 uur | 7 dagen | 1 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 5 | 116 | 6 / 134 |
| Pageviews | 5 | 116 | 6 / 134 |
| Bezoekers via Google | 0 | 1 | 0 / 1 |
| Bezoekers uit NL (24 u) | 2 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 37 · `/en` 21 · `/voorwaarden` 11 · `/404` 10 · `/200` 10 · `/en/privacy` 10 · `/privacy` 9 · `/en/voorwaarden` 8. Laatste 24 uur: `/` 3, `/en` 2. Het 7-dagengetal zakt verder (minder crawlers); de Google-bezoeker van 29 november is nog de enige.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. Resultaten gelijk aan 1 december: "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl (PowerPoint), AhaSlides, Jotform, PMT/Amnesty-handleidingen, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, lijstjessites (ZipDo, Gitnux, WifiTalents), Kwizzbit, AlternativeTo (QuizWitz). "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** overgeslagen (geen WebFetch in deze run). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang in de head, Open Graph, gestructureerde gegevens, één h1 met h2/h3 in volgorde, alt-teksten, robots.txt en sitemap in orde op alle zes pagina's. Wel: de taalknoppen in de kop zeiden nog `hreflang="nl-NL"`, terwijl head en sitemap sinds 30 november `nl` zeggen. De descriptions van `/voorwaarden` (45 tekens) en `/en/voorwaarden` (29) zijn kort, maar dat zijn geen pagina's om op gevonden te worden.

**Verbetering:** de taalknoppen (`LangSwitch.vue`) gebruiken nu `hreflang="nl"` / `"en"`, gelijk aan de head en de sitemap. Klein; nu zegt de hele pagina overal hetzelfde over de talen.

**Volgende ideeën:** Search Console nagaan voor `/en` en vertoningen op "quiznote" — zonder indexering in Google helpt verder schaven weinig. Vermeldingen op lijstjessites (ZipDo, Gitnux, WifiTalents) en AlternativeTo (iets voor Remco). Eigen pagina voor "pubquiz maken" wacht op Remco (#100). Geen open site-issue dat zonder Remco kan (#54 eerst-vragen, #55 en #100 vraag, #56 wacht op PostHog in de app en raakt de privacyverklaring).

---

## 2026-12-03

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 2 december).

| | 24 uur | 7 dagen | 2 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 19 | 125 | 5 / 116 |
| Pageviews | 19 | 125 | 5 / 116 |
| Bezoekers via Google | 0 | 1 | 0 / 1 |
| Bezoekers uit NL (24 u) | 0 | | 2 |

Pagina's (7 dagen, bezoekers): `/` 33 · `/en` 24 · `/404` 16 · `/voorwaarden` 15 · `/en/voorwaarden` 10 · `/en/privacy` 10 · `/privacy` 9 · `/200` 8. Laatste 24 uur: `/404` 6, `/` 4, `/voorwaarden` 4, `/en` 3, `/en/voorwaarden` 2. De `/404`-bezoeken zijn een crawler die `/404` direct opvraagt (ook op `quiznote-4c3e8.web.app`, het standaardadres van Firebase; die pagina's hebben een canonical naar quiznote.app). De Google-bezoeker van 29 november is nog de enige.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens in de webzoektool. Resultaten gelijk aan 2 december: "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, SourceForge. "pubquiz maken": id.nl, AhaSlides, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, ZipDo/Gitnux/WifiTalents/Worldmetrics, Kwizzbit, AlternativeTo. "quiz night software mac": Games Night, QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** de API gaf 429 (dagquotum van de gedeelde sleutel op). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph, gestructureerde gegevens, één h1, alt-teksten, robots.txt en sitemap in orde op alle zes pagina's. Wel: een onbekende URL gaf de kale foutpagina van Nuxt (witte tekst "404", geen kop, geen weg terug, geen taal). Firebase geeft wel netjes status 404.

**Verbetering:** eigen foutpagina (`app/error.vue`) in de stijl van de site, met kop en footer, "Deze pagina bestaat niet" / "This page doesn't exist", een knop naar de voorpagina in de juiste taal, een titel en `noindex`. Bezoekers via een oude of verkeerde link raken zo niet kwijt.

**Notitie:** de lockfile is v6 (pnpm 8); met pnpm 10 faalt `pnpm install`. Gebruik `npx pnpm@8`.

**Volgende ideeën:** Search Console nagaan voor indexering en `/en` — zonder Google-index helpt verder schaven weinig. Vermeldingen op lijstjessites en AlternativeTo (iets voor Remco). Eigen pagina voor "pubquiz maken" wacht op Remco (#100).

---

## 2026-12-04

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 3 december).

| | 24 uur | 7 dagen | 3 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 30 | 126 | 19 / 125 |
| Pageviews | 30 | 126 | 19 / 125 |
| Bezoekers via Google | 0 | 1 | 0 / 1 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 30 · `/en` 24 · `/404` 17 · `/en/voorwaarden` 12 · `/en/privacy` 12 · `/200` 11 · `/voorwaarden` 11 · `/privacy` 9. Laatste 24 uur: `/` 6, `/en/privacy` 6, `/en` 5, `/en/voorwaarden` 4, `/200` 4. Meer bezoekers dan gisteren, maar niemand uit NL en niemand via Google: vooral crawlers. De Google-bezoeker van 29 november is nog de enige.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen (Ken's Pub Quiz, Millionaire Pub Quiz), SourceForge. "pubquiz maken": id.nl, AhaSlides, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, ZipDo/Gitnux/WifiTalents/Worldmetrics, Kwizzbit, AlternativeTo (QuizWitz). "quiz night software mac": Games Night, Quiz Night (TV), QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** de API gaf weer 429 (dagquotum van de gedeelde sleutel op). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph, één h1 met h2/h3 in volgorde, alt-teksten, `fetchpriority="high"` op het eerste beeld, robots.txt, sitemap en `noindex` op `/200` en `/404` in orde. Wel: in de gestructureerde gegevens stond de app als alleen Nederlands (`inLanguage: "nl-NL"`) op de Nederlandse pagina en alleen Engels op `/en`, terwijl de app sinds 0.2.0 beide talen spreekt; en de WebSite zei `nl-NL` waar hreflang en sitemap `nl` zeggen.

**Verbetering:** `inLanguage: ["nl", "en"]` voor de app (SoftwareApplication) en de site (WebSite), op beide pagina's. Klein; Google ziet nu op beide pagina's dezelfde, kloppende talen van de app.

**Volgende ideeën:** Search Console nagaan voor indexering — al ruim twee weken staat quiznote.app nergens, ook niet op de eigen naam; zonder index helpt schaven weinig (iets voor Remco: URL-inspectie en "Indexering aanvragen" voor `/` en `/en`). Vermeldingen op lijstjessites en AlternativeTo (Remco). Een korte FAQ-sectie (met FAQPage) kan long-tail-zoekopdrachten pakken, maar is een structuurwijziging en wacht op Remco. Eigen pagina voor "pubquiz maken" wacht op Remco (#100).

---

## 2026-12-05

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 4 december).

| | 24 uur | 7 dagen | 4 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 11 | 112 | 30 / 126 |
| Pageviews | 11 | 112 | 30 / 126 |
| Bezoekers via Google | 0 | 1 | 0 / 1 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 28 · `/en` 20 · `/404` 13 · `/200` 13 · `/voorwaarden` 11 · `/en/voorwaarden` 10 · `/en/privacy` 10 · `/privacy` 7. Laatste 24 uur: `/` 7, `/200` 2, `/voorwaarden` 2. Nog steeds vooral crawlers; de Google-bezoeker van 29 november is de enige.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44, quicknote), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, iPhoneAddict, SourceForge. "pubquiz maken": id.nl, AhaSlides, Wikipedia, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, Pub Quizzy, ZipDo/WifiTalents/Gitnux/Worldmetrics, Kwizzbit, AlternativeTo (QuizWitz). "quiz night software mac": Games Night, Quiz Night (TV), QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** overgeslagen (geen WebFetch in deze run). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph (met og:locale en image:alt), gestructureerde gegevens, één h1 met h2/h3 in volgorde, alt-teksten met width/height, robots.txt, sitemap en `X-Robots-Tag: noindex` op `/200` en `/404` in orde. Wel: `<html lang="nl-NL">` op de Nederlandse pagina's, terwijl hreflang, sitemap en gestructureerde gegevens `nl` zeggen.

**Verbetering:** de Nederlandse pagina's hebben nu `<html lang="nl">` (`app/layouts/default.vue`), gelijk aan de rest. Klein; nu zegt de site overal hetzelfde over zijn taal.

**Volgende ideeën:** de technische kant is af; het knelpunt is indexering. Al ruim twee weken staat quiznote.app nergens, ook niet op de eigen naam: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`) en een paar vermeldingen op andere sites (AlternativeTo, lijstjessites) zijn voor Remco. FAQ-sectie en "pubquiz maken"-pagina (#100) wachten op Remco.

---

## 2026-12-06

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 5 december).

| | 24 uur | 7 dagen | 5 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 24 | 118 | 11 / 112 |
| Pageviews | 24 | 118 | 11 / 112 |
| Bezoekers via Google | 0 | 1 | 0 / 1 |
| Bezoekers uit NL (24 u) | 1 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 31 · `/en` 21 · `/200` 17 · `/404` 11 · `/privacy` 11 · `/voorwaarden` 11 · `/en/voorwaarden` 10 · `/en/privacy` 6. Laatste 24 uur: `/` 6, `/en` 6, `/privacy` 6, `/200` 4, `/en/voorwaarden` 2. Nog steeds vooral crawlers; de Google-bezoeker van 29 november is de enige.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44, quicknote), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, iPhoneAddict, pcmacstore, SourceForge. "pubquiz maken": id.nl, AhaSlides, Wikipedia, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, Pub Quizzy, ZipDo/Worldmetrics/WifiTalents/Gitnux, AlternativeTo (QuizWitz), QuizXpress. "quiz night software mac": Games Night, Quiz Night (TV), QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** de API gaf 429 (dagquotum van de gedeelde sleutel op). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, Open Graph (og:url, og:locale, image:alt), Twitter-card, gestructureerde gegevens, één h1 met h2/h3 in volgorde, alt-teksten, robots.txt, sitemap en noindex op `/200` en `/404` in orde; geen kapotte links. Wel: de zichtbare tekst bovenaan zei nergens "pubquiz maken"; alleen de titel en description deden dat.

**Verbetering:** de zin onder de kop is nu "Maak je pubquiz en speel hem af met een paar toetsen: vragen, muziek en antwoorden." (Engels: "Make your pub quiz and run it with a few keys: questions, music and answers."). Zo staat de belangrijkste zoekterm ook in de zichtbare tekst bovenaan, in de stijl van de site.

**Gevonden:** de app-repo `hendriksenremco/pubquiz` is openbaar maar heeft geen website ingesteld (About → Website leeg), en de release-notes linken niet naar quiznote.app. Een link daar helpt Google de site te vinden (iets voor Remco; de app-repo is voor deze taak alleen lezen).

**Volgende ideeën:** indexering blijft het knelpunt: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`), de website-link op de GitHub-repo en vermeldingen op AlternativeTo/lijstjessites (Remco). FAQ-sectie en "pubquiz maken"-pagina (#100) wachten op Remco.

---

## 2026-12-07

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 6 december).

| | 24 uur | 7 dagen | 6 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 23 | 118 | 24 / 118 |
| Pageviews | 23 | 118 | 24 / 118 |
| Bezoekers via Google | 0 | 0 | 0 / 1 |
| Bezoekers uit NL (24 u) | 1 | | 1 |

Pagina's (7 dagen, bezoekers): `/` 36 · `/en` 20 · `/voorwaarden` 13 · `/200` 11 · `/privacy` 11 · `/en/voorwaarden` 10 · `/404` 9 · `/en/privacy` 8. Laatste 24 uur: `/` 10, `/voorwaarden` 4, `/en` 3, `/privacy` 2, `/en/privacy` 2, `/404` 2. De Google-bezoeker van 29 november valt nu buiten de 7 dagen; nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44, quicknote), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in. "pubquiz app mac": App Store-quizspellen, iPhoneAddict, pcmacstore, SourceForge. "pubquiz maken": id.nl, AhaSlides, Wikipedia, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, Pub Quizzy, ZipDo/Worldmetrics/WifiTalents/Gitnux, AlternativeTo (QuizWitz), QuizXpress. "quiz night software mac": Games Night, Quiz Night (TV), QuizControl, Quizado, Quiz Scribe, MyGameShow. Extra controle `site:quiznote.app`: geen enkele pagina van de site (de zoekmachine van deze taak is wel een Amerikaanse; Search Console blijft de echte bron).

**PageSpeed Insights:** de API gaf 429 (dagquotum van de gedeelde sleutel op). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang (nl, en, x-default), Open Graph, gestructureerde gegevens, één h1 met h2/h3 in volgorde, alt-teksten, robots.txt, sitemap en interne links in orde. Wel: de description van de voorwaarden was erg kort (nl 45 tekens, en 29: "The terms for using QuizNote."), zodat Google er zelf een tekst bij verzint.

**Verbetering:** een description van ruim 100 tekens voor `/voorwaarden` en `/en/voorwaarden`, met wat er al op de pagina staat: de app is gratis, ook als je ermee verdient, en je quizzen en bestanden blijven van jou. Klein, maar het is de derde pagina van de site qua bezoek. De privacyverklaring (en: 52 tekens) is niet aangeraakt: die gaat eerst langs Remco.

**Volgende ideeën:** indexering blijft het knelpunt: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`), de website-link op de GitHub-repo en vermeldingen op AlternativeTo/lijstjessites (Remco). FAQ-sectie en "pubquiz maken"-pagina (#100) wachten op Remco. De Engelse voorwaarden staan op `/en/voorwaarden`; `/en/terms` zou netter zijn, maar een andere URL kost een redirect en levert nu weinig op.

---

## 2026-12-08

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 7 december).

| | 24 uur | 7 dagen | 7 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 6 | 118 | 23 / 118 |
| Pageviews | 6 | 118 | 23 / 118 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 1 |

Pagina's (7 dagen, bezoekers): `/` 37 · `/en` 20 · `/voorwaarden` 12 · `/404` 11 · `/200` 10 · `/privacy` 10 · `/en/privacy` 10 · `/en/voorwaarden` 8. Laatste 24 uur: `/404` 2, `/en/privacy` 2, `/` 1, `/en` 1. Rustigste dag tot nu toe; nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44, quicknote), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in, QuickNote. "pubquiz app mac": App Store-quizspellen (Ken's Pub Quiz, Millionaire Pub Quiz), iPhoneAddict, pcmacstore, SourceForge. "pubquiz maken": id.nl, AhaSlides, Wikipedia, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, Pub Quizzy, ZipDo/Worldmetrics/WifiTalents/Gitnux, AlternativeTo (QuizWitz), QuizXpress. "quiz night software mac": Games Night, Quiz Night (TV), QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** niet bereikbaar in deze run (het ophalen van de API-URL kreeg geen toestemming). Niets aan het laden veranderd.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, `<html lang>`, Open Graph, één h1 met h2/h3 in volgorde, alt-teksten met width/height, `fetchpriority="high"` op het eerste screenshot, robots.txt en sitemap in orde. Wel: de gestructureerde gegevens gaven de app op `/` en `/en` hetzelfde `@id` (`https://quiznote.app/#app`), maar met een andere url en beschrijving.

**Verbetering:** de app heeft nu per taal een eigen `@id` (`https://quiznote.app/#app` en `https://quiznote.app/en#app`), passend bij zijn url. Klein; de gestructureerde gegevens spreken zichzelf niet meer tegen.

**Opmerking:** `pnpm install` lukt niet met pnpm 10 (lockfile v6); deze run gebruikte `npx pnpm@8`.

**Volgende ideeën:** indexering blijft het knelpunt: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`), de website-link op de GitHub-repo en vermeldingen op AlternativeTo/lijstjessites (Remco). FAQ-sectie en "pubquiz maken"-pagina (#100) wachten op Remco.

---

## 2026-12-09

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 8 december).

| | 24 uur | 7 dagen | 8 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 28 | 141 | 6 / 118 |
| Pageviews | 28 | 141 | 6 / 118 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 41 · `/en` 22 · `/voorwaarden` 16 · `/404` 15 · `/en/voorwaarden` 14 · `/privacy` 12 · `/en/privacy` 11 · `/200` 10. Laatste 24 uur: `/` 7, `/en/voorwaarden` 6, `/en` 4, `/voorwaarden` 4, `/404` 4. De `/404`- en `/200`-bezoeken zijn die pagina's zelf, direct opgevraagd (crawlers); een paar komen via `quiznote-4c3e8.web.app`, het standaarddomein van Firebase. Dat serveert dezelfde site, maar de canonical wijst naar quiznote.app.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens. "QuizNote"/"QuizNote app": GitHub (BrainyPad, Evavic44, quicknote), devpost, QuizNotes AI, Quiz Notes-nieuwsbrief, Obsidian-plug-in, QuickNote. "pubquiz app mac": App Store-quizspellen (Ken's Pub Quiz, Millionaire Pub Quiz), iPhoneAddict, pcmacstore, SourceForge. "pubquiz maken": id.nl, AhaSlides, Wikipedia, Jotform, PMT/Amnesty, Canva. "pubquiz software": GitHub, Pub Quiz GO, Quizado, Pub Quizzy, ZipDo/Worldmetrics/WifiTalents/Gitnux, AlternativeTo (QuizWitz), QuizXpress. "quiz night software mac": Games Night, Quiz Night (TV), QuizControl, Quizado, Quiz Scribe, MyGameShow.

**PageSpeed Insights:** niet bereikbaar (het ophalen van de API-URL kreeg geen toestemming). In plaats daarvan Lighthouse 12 lokaal op de gebouwde site (mobiel, gesimuleerd): `/` en `/en` performance 97, toegankelijkheid 100, best practices 100, SEO 100; FCP 1,8 s, LCP 2,3 s, TBT 90 ms, CLS 0. Enige echte punt: `entry.css` blokkeerde het eerste beeld (~150 ms).

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, `<html lang>`, Open Graph, Twitter-card, gestructureerde gegevens, één h1 met h2/h3 in volgorde, alt-teksten, robots.txt, sitemap en interne links in orde. De live site geeft 200 op `/` en `/en`.

**Verbetering:** de algemene css (letter en kleuren, 3,7 KB) staat nu als `<style>` in de html in plaats van als los bestand (hook `prerender:generate` in `nuxt.config.ts`). Lokaal daarna: performance 98, FCP 1,6 s, LCP 2,2 s, geen render-blocking bestanden meer. Gecontroleerd met Playwright: letter, kleuren en navigatie naar `/privacy` werken, geen fouten in de console.

**Volgende ideeën:** indexering blijft het knelpunt: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`), de website-link op de GitHub-repo en vermeldingen op AlternativeTo/lijstjessites (Remco). FAQ-sectie en "pubquiz maken"-pagina (#100) wachten op Remco.

---

## 2026-12-10

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 9 december).

| | 24 uur | 7 dagen | 9 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 23 | 145 | 28 / 141 |
| Pageviews | 23 | 145 | 28 / 141 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 41 · `/en` 24 · `/privacy` 16 · `/en/voorwaarden` 16 · `/200` 14 · `/en/privacy` 13 · `/voorwaarden` 12 · `/404` 9. Laatste 24 uur: `/en` 5, `/` 4, `/privacy` 4, `/en/voorwaarden` 4, `/200` 4, `/en/privacy` 2. Nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens; de resultaten zijn gelijk aan 9 december. Extra controle `site:quiznote.app`: geen enkele pagina van de site, alleen andere quiz-apps. De site lijkt dus nog niet geïndexeerd.

**PageSpeed Insights:** niet bereikbaar (het ophalen van de API-URL kreeg geen toestemming). Lighthouse van gisteren (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`): titel, description, canonical, hreflang, og:url en og:locale, Twitter-card, gestructureerde gegevens, één h1 met h2/h3 in volgorde, alt-teksten met width/height, robots.txt en sitemap in orde. `/200` en `/404` krijgen `X-Robots-Tag: noindex` uit firebase.json. Screenshots samen 1,1 MB, grootste 58 KB. De GitHub-repo van de app is openbaar, maar heeft geen website ingevuld (homepage leeg).

**Verbetering:** de app in de gestructureerde gegevens heeft nu `releaseNotes`, een link naar de release op GitHub van dezelfde versie (`v0.2.0`). Klein; de site is technisch af, het knelpunt is indexering.

**Volgende ideeën:** indexering blijft het knelpunt, en dat kan alleen Remco oplossen: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`), quiznote.app als website invullen bij de GitHub-repo `hendriksenremco/pubquiz` (sterkste link die er nu al kan zijn) en vermeldingen op AlternativeTo/lijstjessites. FAQ-sectie en "pubquiz maken"-pagina (#100) wachten op Remco.

---

## 2026-12-11

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 10 december).

| | 24 uur | 7 dagen | 10 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 15 | 130 | 23 / 145 |
| Pageviews | 15 | 130 | 23 / 145 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 42 · `/en` 21 · `/privacy` 16 · `/200` 12 · `/en/voorwaarden` 12 · `/404` 10 · `/voorwaarden` 10 · `/en/privacy` 7. Laatste 24 uur: `/` 7, `/en` 2, `/privacy` 2, `/200` 2, `/404` 2. Nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 10 december. `site:quiznote.app` geeft alleen andere quiz-apps.

**PageSpeed Insights:** niet bereikbaar (het ophalen van de API-URL kreeg geen toestemming). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`): alle zes pagina's hebben titel, description, canonical, hreflang (3), Open Graph en één h1; gestructureerde gegevens, alt-teksten, robots.txt en sitemap in orde. Wel: `404.html` was een lege SPA-schil zonder `lang`, titel en noindex; tekst en titel kwamen pas na JavaScript.

**Verbetering:** `404.html` krijgt bij het bouwen `lang="nl"`, de titel "Deze pagina bestaat niet · QuizNote" en `<meta name="robots" content="noindex">` (hook `prerender:generate` in `nuxt.config.ts`). Gecontroleerd met Playwright: titel, h1 en taal kloppen na het laden, geen fouten in de console; de voorpagina is ongewijzigd.

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console (URL-inspectie, "Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites. FAQ-sectie en #100 wachten op Remco.

---

## 2026-12-12

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 11 december).

| | 24 uur | 7 dagen | 11 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 12 | 131 | 15 / 130 |
| Pageviews | 12 | 131 | 15 / 130 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 39 · `/en` 21 · `/privacy` 16 · `/voorwaarden` 14 · `/200` 12 · `/en/voorwaarden` 12 · `/404` 10 · `/en/privacy` 7. Laatste 24 uur: `/voorwaarden` 6, `/` 4, `/200` 2. Nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 11 december. `site:quiznote.app` geeft alleen andere quiz-apps.

**PageSpeed Insights:** niet geprobeerd via de API (eerdere nachten geen toestemming). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`): alle pagina's hebben titel, description, canonical, hreflang, Open Graph, Twitter-card en één h1; gestructureerde gegevens, alt-teksten met width/height, robots.txt en sitemap in orde. Screenshots samen 1,1 MB. Wel: `200.html` (12 bezoeken deze week, vooral crawlers) was nog een lege SPA-schil zonder `lang`, titel en noindex in de html; alleen de header gaf noindex.

**Verbetering:** `200.html` krijgt bij het bouwen dezelfde behandeling als `404.html`: `lang="nl"`, de titel "Deze pagina bestaat niet · QuizNote" en `<meta name="robots" content="noindex">`. Gecontroleerd met Playwright: titel, h1 en taal kloppen, geen fouten in de console; `/` en `/en` ongewijzigd.

**Volgende ideeën:** ongewijzigd. Technisch is de site af; indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites. FAQ-sectie (#100) en contact (#55) wachten op Remco; de privacyverklaring (#56) ook.

---

## 2026-12-13

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 12 december).

| | 24 uur | 7 dagen | 12 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 4 | 111 | 12 / 131 |
| Pageviews | 4 | 111 | 12 / 131 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 37 · `/en` 15 · `/voorwaarden` 14 · `/privacy` 10 · `/en/voorwaarden` 10 · `/404` 10 · `/200` 8 · `/en/privacy` 7. Laatste 24 uur: alleen `/` (4). Nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 12 december. `site:quiznote.app` geeft alleen andere quiz-apps: de site is nog niet geïndexeerd.

**PageSpeed Insights:** niet geprobeerd via de API (eerdere nachten geen toestemming). Lighthouse van 9 december (97–98) blijft de laatste meting. De live site antwoordt (`/en` HTTP 200).

**Technische check** (`pnpm generate`): alle zes pagina's hebben titel, description, canonical, hreflang, Open Graph (deelafbeelding 1200×630), Twitter-card, `lang` en één h1; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots samen 1,1 MB. Lokaal bouwen met pnpm 10 faalt op de lockfile (v6); met pnpm 8, zoals de CI, gaat het goed.

**Verbetering:** de gestructureerde gegevens van `/` en `/en` hebben nu een `WebPage` per taal, die de losse delen aan elkaar knoopt: `isPartOf` de site, `about`/`mainEntity` de app, met taal en hoofdafbeelding (het screenshot uit de opening).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites. Issue #56 (privacyverklaring) lijkt af: de meting in de app staat al in de live verklaring.

---

## 2026-12-14

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 13 december).

| | 24 uur | 7 dagen | 13 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 32 | 120 | 4 / 111 |
| Pageviews | 32 | 120 | 4 / 111 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 32 · `/en` 22 · `/en/voorwaarden` 17 · `/404` 12 · `/privacy` 10 · `/voorwaarden` 10 · `/en/privacy` 9 · `/200` 8. Laatste 24 uur: `/en` 10, `/en/voorwaarden` 7, `/` 5, `/404` 4, `/en/privacy` 4. Geen bezoek uit Nederland en geen verwijzing van Google: nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 13 december. `site:quiznote.app` geeft alleen andere quiz-apps: de site is nog niet geïndexeerd.

**PageSpeed Insights:** niet geprobeerd via de API (eerdere nachten geen toestemming). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8): alle zes pagina's hebben titel, description, canonical, hreflang, `lang` en één h1; gestructureerde gegevens op `/` en `/en`; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 732 KB. Wel: de meta description van `/` en `/en` was maar ~100 tekens, terwijl Google tot ~155 toont; woorden als "muziekronde", "beamer" en "antwoordformulier" (waarop mensen zoeken) ontbraken.

**Verbetering:** de description van `/` en `/en` is langer (154 en 146 tekens) en noemt muziekrondes, de beamer, antwoordformulieren om te printen en "Gratis" — allemaal al op de pagina. Gaat ook mee in Open Graph en de gestructureerde gegevens.

**Volgende ideeën:** de privacypagina's hebben een korte description (52–67 tekens), maar die staat in `privacy.ts` en gaat eerst langs Remco. Indexering blijft het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-15

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 14 december).

| | 24 uur | 7 dagen | 14 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 25 | 139 | 32 / 120 |
| Pageviews | 25 | 139 | 32 / 120 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 37 · `/en` 27 · `/en/voorwaarden` 17 · `/404` 14 · `/privacy` 13 · `/en/privacy` 11 · `/200` 10 · `/voorwaarden` 10. Laatste 24 uur: `/` 6, `/en` 6, `/404` 4, `/en/privacy` 4, `/privacy` 3, `/200` 2. Geen bezoek uit Nederland en geen verwijzing van Google: nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 14 december. `site:quiznote.app` geeft alleen andere quiz-apps: de site is nog niet geïndexeerd.

**PageSpeed Insights:** geprobeerd via de API; de aanvraag werd geweigerd (geen toestemming voor de URL binnen de tijd). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8): alle zes pagina's hebben titel, description, canonical, hreflang, og:url, og:locale, `lang` en één h1; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 0,5 MB, JS 732 KB. Wel: de `featureList` in de gestructureerde gegevens bevatte zinnen die sinds "Less text" niet meer op de pagina staan ("Fragmenten op de toetsen 1 tot en met 9…"). Google wil geen gestructureerde gegevens die de bezoeker niet ziet.

**Verbetering:** `featureList` gebruikt alleen nog woorden die op de pagina staan: de rondes (Vragen, Muziek, Plaatjes, Antwoorden), "Laat je AI de quiz maken" en de drie formulieren (in de alt-tekst van Afdrukken). Ook in het Engels.

**Volgende ideeën:** ongewijzigd. Technisch is de site af; indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites. De site is erg kort (~165 woorden); meer tekst zou helpen bij Google, maar Remco wil het bondig (#54, eerst vragen).

---

## 2026-12-16

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 15 december).

| | 24 uur | 7 dagen | 15 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 31 | 142 | 25 / 139 |
| Pageviews | 31 | 142 | 25 / 139 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 40 · `/en` 27 · `/privacy` 16 · `/en/voorwaarden` 13 · `/404` 12 · `/200` 12 · `/voorwaarden` 12 · `/en/privacy` 10. Laatste 24 uur: `/` 10, `/voorwaarden` 6, `/privacy` 5, `/en` 4. Geen bezoek uit Nederland en geen verwijzing van Google: nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 15 december. `site:quiznote.app` geeft alleen andere quiz-apps.

**PageSpeed Insights:** geprobeerd via de API; weer geweigerd (geen toestemming voor de URL binnen de tijd). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8): alle zes pagina's hebben titel, description, canonical, hreflang, Open Graph met alt, Twitter-card, `lang` en één h1; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's, met hreflang) in orde; screenshots 1,1 MB, JS 732 KB. Wel: de privacy- en voorwaardenpagina's hadden geen gestructureerde gegevens, alleen `/` en `/en`.

**Verbetering:** `LegalPage` geeft `/privacy`, `/voorwaarden` en hun Engelse versies een `WebPage` (die hoort bij de site, `#website`) en een `BreadcrumbList` (QuizNote › Voorwaarden), zodat Google een kruimelpad kan tonen in plaats van de kale URL. De tekst van de privacyverklaring is niet veranderd.

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-17

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 16 december).

| | 24 uur | 7 dagen | 16 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 12 | 131 | 31 / 142 |
| Pageviews | 12 | 131 | 31 / 142 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 40 · `/en` 22 · `/voorwaarden` 16 · `/404` 12 · `/200` 12 · `/privacy` 12 · `/en/voorwaarden` 9 · `/en/privacy` 8. Laatste 24 uur: `/` 4, `/voorwaarden` 4, `/200` 4. Geen bezoek uit Nederland en geen verwijzing van Google: nog steeds vooral crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 16 december. `site:quiznote.app` geeft alleen andere quiz-apps.

**PageSpeed Insights:** geprobeerd via de API; weer geweigerd (geen toestemming voor de URL binnen de tijd). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8): alle zes pagina's hebben titel, description, canonical, hreflang, Open Graph (alt in de taal van de pagina), Twitter-card, `lang`, één h1 en gestructureerde gegevens; 404 en 200 hebben `noindex`; geen kapotte interne links; geen afbeeldingen zonder alt of zonder breedte/hoogte; hoofdbeeld met `fetchpriority="high"`, koppenletter met preload; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 736 KB. Geen fouten gevonden.

**Verbetering:** geen. Technisch is er niets meer dat merkbaar helpt, en er is geen open site-issue dat Claude zonder vragen mag oppakken (#100 en #55 wachten op een antwoord van Remco, #54 eerst vragen, #56 wacht tot de app meet en op de privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites. Meer tekst op de site (~175 woorden) zou helpen, maar dat is #54 (eerst vragen).

---

## 2026-12-18

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 17 december).

| | 24 uur | 7 dagen | 17 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 0 | 116 | 12 / 131 |
| Pageviews | 0 | 116 | 12 / 131 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |
| Bezoekers uit NL (24 u) | 0 | | 0 |

Pagina's (7 dagen, bezoekers): `/` 33 · `/en` 20 · `/voorwaarden` 16 · `/404` 10 · `/200` 10 · `/privacy` 10 · `/en/voorwaarden` 9 · `/en/privacy` 8. Laatste 24 uur: niets. Het laatste event in het hele project is van 16 december 02:25 UTC.

**Waarom nul:** geen storing. Per uur bekeken komen bijna alle pageviews van de afgelopen dagen binnen tussen 02:00 en 03:00 UTC, uit de VS en met Windows: vlak na de deploy van de nachtelijke taak. Dat is een crawler die de pagina's met JavaScript ophaalt na de IndexNow-melding van de deploy (waarschijnlijk Bing). Op 17 december was er geen deploy, dus ook geen bezoek. De sleutel staat nog in de live site, posthog-js laadt, er is geen quotum bereikt (592 van 1 miljoen events). Conclusie: echte bezoekers zijn er vrijwel niet; de cijfers van eerdere nachten waren vooral deze crawler. Vergelijk voortaan met dat in gedachten.

**Zoekresultaten** (zelfde 6 zoekopdrachten, plus `site:quiznote.app`): quiznote.app staat nog nergens; resultaten gelijk aan 17 december. `site:quiznote.app` geeft alleen andere quiz-apps.

**PageSpeed Insights:** geprobeerd via de API; weer geweigerd (geen toestemming voor de URL binnen de tijd). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8; pnpm 10 weigert de lockfile v6): alle zes pagina's hebben titel, description, canonical, hreflang, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 736 KB. Geen fouten gevonden.

**Verbetering:** geen. Technisch helpt niets meer merkbaar, en de open site-issues wachten op Remco (#100 met PR pubquiz-site#1 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites. De bibliotheek met rondes (#100, PR #1) zou de site meer vindbare pagina's geven.

---

## 2026-12-19

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 18 december).

| | 24 uur | 7 dagen | 18 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 1 | 105 | 0 / 116 |
| Pageviews | 1 | 105 | 0 / 116 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 30 · `/en` 20 · `/404` 10 · `/privacy` 10 · `/voorwaarden` 10 · `/en/voorwaarden` 9 · `/200` 8 · `/en/privacy` 8. Laatste pageview: 18 december 20:37 UTC. Zoals gisteren vastgesteld: vrijwel alleen de crawler na deploys, nog geen echte bezoekers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens; resultaten gelijk aan 18 december (andere apps met QuizNote/QuizNotes in de naam, App Store-quizspellen, artikelen over pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8): `/`, `/en`, `/privacy` en `/voorwaarden` hebben titel, canonical, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 736 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-20

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 19 december).

| | 24 uur | 7 dagen | 19 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 3 | 104 | 1 / 105 |
| Pageviews | 3 | 104 | 1 / 105 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 29 · `/en` 20 · `/404` 10 · `/privacy` 10 · `/voorwaarden` 10 · `/en/voorwaarden` 9 · `/200` 8 · `/en/privacy` 8. Laatste 24 uur: alleen `/` (3). Laatste pageview: 19 december 23:26 UTC. Nog steeds vrijwel geen echte bezoekers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens; resultaten gelijk aan 19 december (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm generate`, met pnpm 8): `/`, `/en`, `/privacy` en `/voorwaarden` hebben titel, canonical, hreflang, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 736 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites (bijvoorbeeld de lijstjes met pubquizsoftware die voor "pubquiz software" bovenaan staan).

---

## 2026-12-21

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 20 december).

| | 24 uur | 7 dagen | 20 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 1 | 73 | 3 / 104 |
| Pageviews | 1 | 73 | 3 / 104 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 25 · `/en` 10 · `/voorwaarden` 10 · `/200` 8 · `/privacy` 8 · `/404` 6 · `/en/privacy` 4 · `/en/voorwaarden` 2. Laatste 24 uur: alleen `/` (1). Laatste pageview: 20 december 09:57 UTC. De daling over 7 dagen past bij minder deploys: de laatste was op 16 december, en vooral de crawler na een deploy telde mee.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API voor `/` en `/en`; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm typecheck` en `pnpm generate`, met pnpm 8): alle zes pagina's hebben titel, description, canonical, hreflang, Open Graph, één h1 en geldige gestructureerde gegevens; geen afbeeldingen zonder alt of afmetingen; geen kapotte interne links; 404 en 200 hebben `noindex`; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 736 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz` (nu leeg), vermeldingen op AlternativeTo/lijstjessites. De bibliotheek met rondes (#100, PR pubquiz-site#1) geeft de site meer vindbare pagina's.

---

## 2026-12-22

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 21 december).

| | 24 uur | 7 dagen | 21 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 2 | 50 | 1 / 73 |
| Pageviews | 2 | 50 | 1 / 73 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 20 · `/voorwaarden` 10 · `/200` 6 · `/privacy` 5 · `/en` 4 · `/404` 2 · `/en/voorwaarden` 2 · `/sitemap-index.xml` 1. Laatste 24 uur: `/` 1 en `/sitemap-index.xml` 1 (een crawler die een sitemap-index zoekt; die bestaat niet, `sitemap.xml` wel). Laatste pageview: 21 december 03:05 UTC. Verdere daling: geen deploy sinds 16 december.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API voor `/`; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm typecheck` en `pnpm generate`, met pnpm 8; pnpm 10 weigert de lockfile): alle zes pagina's hebben titel, description, canonical, hreflang, Open Graph, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 736 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-23

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 22 december).

| | 24 uur | 7 dagen | 22 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 2 | 21 | 2 / 50 |
| Pageviews | 2 | 21 | 2 / 50 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 11 · `/200` 4 · `/voorwaarden` 4 · `/privacy` 1 · `/sitemap-index.xml` 1. Laatste 24 uur: `/` 1 en `/privacy` 1. Laatste pageview: 23 december 00:43 UTC. `/en` had deze week geen bezoek. Verdere daling: geen deploy sinds 16 december, dus ook geen crawler na een deploy.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API voor `/`; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm typecheck` en `pnpm generate`, nu met pnpm 10): alle zes pagina's hebben titel, description, canonical, hreflang, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 620 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-24

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 23 december).

| | 24 uur | 7 dagen | 23 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 1 | 10 | 2 / 21 |
| Pageviews | 1 | 10 | 2 / 21 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 8 · `/privacy` 1 · `/sitemap-index.xml` 1. Laatste 24 uur: `/` 1. Laatste pageview: 24 december 01:41 UTC. `/en` had deze week weer geen bezoek. Nog steeds alleen crawlers, en minder.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API voor `/`; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm typecheck` en `pnpm generate`, pnpm 10): alle zes pagina's hebben titel, description, canonical, hreflang, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 776 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-25

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 24 december).

| | 24 uur | 7 dagen | 24 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 3 | 13 | 1 / 10 |
| Pageviews | 3 | 13 | 1 / 10 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 11 · `/privacy` 1 · `/sitemap-index.xml` 1. Laatste 24 uur: `/` 3. Laatste pageview: 24 december 05:15 UTC. `/en` had deze week weer geen bezoek. Nog steeds alleen crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API voor `/`; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm typecheck` en `pnpm generate`, pnpm 10): alle zes pagina's hebben titel, description, canonical, hreflang, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 660 KB. Geen fouten gevonden.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.

---

## 2026-12-26

**PostHog** (project 328999, SQL op `$pageview` voor host quiznote, zoals op 25 december).

| | 24 uur | 7 dagen | 25 dec (24 u / 7 d) |
|---|---|---|---|
| Bezoekers | 1 | 13 | 3 / 13 |
| Pageviews | 1 | 13 | 3 / 13 |
| Bezoekers via Google | 0 | 0 | 0 / 0 |

Pagina's (7 dagen, bezoekers): `/` 11 · `/privacy` 1 · `/sitemap-index.xml` 1. Laatste 24 uur: `/` 1. Laatste pageview: 26 december 01:56 UTC. `/en` had deze week weer geen bezoek. Nog steeds alleen crawlers.

**Zoekresultaten** (zelfde 6 zoekopdrachten): quiznote.app staat nog nergens (andere QuizNote/QuizNotes-projecten, App Store-quizspellen, lijstjes met pubquizsoftware, artikelen over een pubquiz maken in PowerPoint).

**PageSpeed Insights:** geprobeerd via de API voor `/`; weer geweigerd (toestemming niet op tijd beantwoord). Lighthouse van 9 december (97–98) blijft de laatste meting.

**Technische check** (`pnpm typecheck` en `pnpm generate`): alle zes pagina's hebben titel, description, canonical, hreflang, één h1 en gestructureerde gegevens; geen afbeeldingen zonder alt; robots.txt en sitemap (6 URL's) in orde; screenshots 1,1 MB, JS 620 KB. Geen fouten gevonden. Let op: de lockfile is versie 6.0 (pnpm 8, zoals in de deploy-workflow); met pnpm 10 faalt `pnpm install --frozen-lockfile`. Gebruik lokaal `npx pnpm@8`.

**Verbetering:** geen. Geen release sinds 0.2.0 (`textsFor` = `version`), technisch niets dat merkbaar helpt, en de open site-issues wachten op Remco (#100 en #55: vraag; #54: eerst vragen; #56: privacyverklaring).

**Volgende ideeën:** ongewijzigd. Indexering is het knelpunt en ligt bij Remco: Search Console ("Indexering aanvragen" voor `/` en `/en`), quiznote.app als website bij de GitHub-repo `hendriksenremco/pubquiz`, vermeldingen op AlternativeTo/lijstjessites.
