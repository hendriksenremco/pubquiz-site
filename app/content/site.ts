// Alle teksten van de site, per taal. Kort en bondig: de site laat zien wat de app is, de uitleg komt
// later in een handleiding. Nederlands: "je", korte zinnen, gewone werkwoorden.
// De app is er sinds 0.2.0 in het Nederlands en het Engels.

// De versie van de nieuwste release; app-release.yml zet hem na elke release.
import release from './release.json'
// Welke screenshots er ook in het Engels zijn (public/screens/en); scripts/update-screens.sh zet dit.
import screens from './screens.json'

export type Locale = 'nl' | 'en'

/** Het Engelse screenshot als dat er is, anders het Nederlandse. */
function enShot(name: string): string {
  return (screens.en as string[]).includes(name)
    ? `/screens/en/${name}.webp`
    : `/screens/${name}.webp`
}

export interface Shot {
  src: string
  alt: string
}

export interface SiteContent {
  meta: { title: string; description: string }
  skip: string
  nav: {
    ai: string
    rounds: string
    show: string
    print: string
    download: string
    language: string
  }
  cta: { download: string; downloadShort: string }
  hero: {
    eyebrow: string
    title: string
    lead: string
    facts: string[]
    laptop: Shot
    beamer: Shot
    beamerLabel: string
  }
  steps: { title: string; items: { title: string; text: string }[] }
  ai: { eyebrow: string; title: string; prompt: string; text: string; shot: Shot }
  rounds: {
    eyebrow: string
    title: string
    lead: string
    items: { title: string; text: string; shot: Shot; beamer?: Shot }[]
  }
  show: { eyebrow: string; title: string; lead: string; keys: { keys: string[]; label: string }[] }
  print: { eyebrow: string; title: string; shot: Shot; items: { title: string; text: string }[] }
  download: {
    eyebrow: string
    title: string
    lead: string
    button: string
    pending: string
    terms: string
    termsLink: string
    installTitle: string
    install: string[]
  }
  footer: { madeBy: string; privacy: string; terms: string; contact: string }
  notFound: { title: string; text: string; home: string; error: string }
}

export const site: Record<Locale, SiteContent> = {
  nl: {
    meta: {
      title: 'QuizNote · pubquiz maken en presenteren op je Mac',
      description:
        'Maak je pubquiz met QuizNote en speel hem af vanaf één Mac: vragen, muziekrondes en antwoorden op de beamer, en antwoordformulieren om te printen. Gratis.'
    },
    skip: 'Naar de inhoud',
    nav: {
      ai: 'Met je AI',
      rounds: 'Rondes',
      show: 'Tijdens de show',
      print: 'Afdrukken',
      download: 'Download',
      language: 'Taal'
    },
    cta: { download: 'Download voor Mac', downloadShort: 'Download' },
    hero: {
      eyebrow: 'Voor quizmasters met een Mac',
      title: 'Jouw pubquiz, groot in beeld',
      lead: 'Maak je pubquiz en speel hem af met een paar toetsen: vragen, muziek en antwoorden.',
      facts: ['Voor macOS', 'Werkt offline', 'Eén map per quiz'],
      laptop: {
        src: '/screens/muziek.webp',
        alt: 'QuizNote tijdens de show: de muziekronde loopt, met het beeld op de beamer en de fragmenten.'
      },
      beamer: {
        src: '/screens/muziek-beamer.webp',
        alt: 'Op de beamer: de titelslide van ronde 2, muziek, met het nummer van het eerste fragment.'
      },
      beamerLabel: 'Op de beamer'
    },
    steps: {
      title: 'Klaar in drie stappen',
      items: [
        { title: 'Maak je quiz', text: 'Zelf, of met je AI.' },
        { title: 'Sluit de beamer aan', text: 'Of een tv.' },
        { title: 'Speel af', text: 'Met een paar toetsen.' }
      ]
    },
    ai: {
      eyebrow: 'Met je AI',
      title: 'Laat je AI de quiz maken',
      prompt: 'Maak een pubquiz over Italië, met een muziekronde en een vlaggenronde.',
      text: "De quiz staat daarna in QuizNote, met vragen en antwoorden. Werkt met Claude Desktop en andere AI-apps met MCP. Liedjes en foto's komen uit je eigen mappen.",
      shot: {
        src: '/screens/ai-quiz.webp',
        alt: 'Een quiz over Italië die een AI heeft gemaakt, in de editor van QuizNote: vijf rondes, waaronder muziek en vlaggen.'
      }
    },
    rounds: {
      eyebrow: 'Rondes',
      title: 'Alle soorten rondes',
      lead: 'Vragen, muziekfragmenten, plaatjes en antwoorden. Zo ziet de zaal het op de beamer.',
      items: [
        {
          title: 'Vragen',
          text: 'Een vraag, een afbeelding of alleen het nummer in beeld.',
          shot: {
            src: '/screens/vragen.webp',
            alt: 'Een vragenronde tijdens de show: vraag 2 staat op de beamer, de slides staan eronder.'
          },
          beamer: {
            src: '/screens/vragen-beamer.webp',
            alt: 'Op de beamer: vraag 2, welke kleur krijg je als je blauw en geel mengt?'
          }
        },
        {
          title: 'Muziek',
          text: 'Fragmenten op de toetsen 1 tot en met 9, of na elkaar als reeks.',
          shot: {
            src: '/screens/editor.webp',
            alt: 'De muziekronde in de editor: de titelslide en de fragmenten met hun lengte.'
          },
          beamer: {
            src: '/screens/muziek-beamer.webp',
            alt: 'Op de beamer: de titel van de muziekronde, met het nummer van het fragment.'
          }
        },
        {
          title: 'Plaatjes',
          text: "Een hele map foto's in één keer, genummerd in beeld.",
          shot: {
            src: '/screens/vlaggen.webp',
            alt: 'Een afbeeldingenronde met vlaggen: op de beamer staat een genummerde vlag.'
          },
          beamer: {
            src: '/screens/vlaggen-beamer.webp',
            alt: 'Op de beamer: een genummerde vlag.'
          }
        },
        {
          title: 'Antwoorden',
          text: 'Eerst de vraag, dan het antwoord groot in beeld.',
          shot: {
            src: '/screens/antwoorden.webp',
            alt: 'De antwoordenronde tijdens de show, met per vraag de vraag en het antwoord.'
          },
          beamer: {
            src: '/screens/antwoorden-beamer.webp',
            alt: 'Op de beamer: het antwoord op vraag 2, groen.'
          }
        }
      ]
    },
    show: {
      eyebrow: 'Tijdens de show',
      title: 'Een paar toetsen, de hele avond',
      lead: 'Een presenter-clicker werkt ook.',
      keys: [
        { keys: ['Enter'], label: 'Volgende ronde' },
        { keys: ['E'], label: 'Einde ronde' },
        { keys: ['R'], label: 'Ronde opnieuw' },
        { keys: ['←', '→'], label: 'Vorige, volgende' },
        { keys: ['1–9'], label: 'Fragment spelen' },
        { keys: ['Spatie'], label: 'Fragment stoppen' },
        { keys: ['A'], label: 'Reeks starten' },
        { keys: ['T'], label: 'Aftellen' },
        { keys: ['B'], label: 'Beeld op zwart' },
        { keys: ['M'], label: 'Geluid uit' }
      ]
    },
    print: {
      eyebrow: 'Afdrukken',
      title: 'Ook op papier',
      shot: {
        src: '/screens/afdrukken.webp',
        alt: 'Het scherm Afdrukken: kies de rondes en maak een antwoordformulier, een nakijkformulier of vragenkaarten.'
      },
      items: [
        { title: 'Antwoordformulier', text: 'Voor de teams.' },
        { title: 'Nakijkformulier', text: 'Met de antwoorden erop.' },
        { title: 'Vragenkaarten', text: 'Voor jezelf, op ansichtkaartformaat.' }
      ]
    },
    download: {
      eyebrow: 'Download',
      title: 'QuizNote voor je Mac',
      lead: `Versie ${release.version}, voor Macs met Apple Silicon en Intel. In het Nederlands en het Engels.`,
      button: 'Download voor Mac',
      pending: 'De downloadlink volgt.',
      terms: 'Gratis, met deze',
      termsLink: 'voorwaarden',
      installTitle: 'De eerste keer openen',
      install: [
        "Sleep QuizNote naar Programma's.",
        'Open de app en begin met de rondleiding op het dashboard.'
      ]
    },
    notFound: {
      title: 'Deze pagina bestaat niet',
      text: 'Misschien is de link oud of zit er een typfout in.',
      home: 'Naar de voorpagina',
      error: 'Er ging iets mis'
    },
    footer: {
      madeBy: 'QuizNote is gemaakt door Remco Hendriksen.',
      privacy: 'Privacy',
      terms: 'Voorwaarden',
      contact: 'Contact'
    }
  },

  en: {
    meta: {
      title: 'QuizNote · make and run your pub quiz on a Mac',
      description:
        'Make your pub quiz with QuizNote and run it from one Mac: questions, music rounds and answers on the projector, plus answer sheets to print. Free.'
    },
    skip: 'Skip to content',
    nav: {
      ai: 'With your AI',
      rounds: 'Rounds',
      show: 'During the show',
      print: 'Printing',
      download: 'Download',
      language: 'Language'
    },
    cta: { download: 'Download for Mac', downloadShort: 'Download' },
    hero: {
      eyebrow: 'For quizmasters with a Mac',
      title: 'Your pub quiz, big on screen',
      lead: 'Make your pub quiz and run it with a few keys: questions, music and answers.',
      facts: ['For macOS', 'Works offline', 'One folder per quiz'],
      laptop: {
        src: enShot('muziek'),
        alt: 'QuizNote during the show: the music round is on, with the picture on the projector and the clips.'
      },
      beamer: {
        src: enShot('muziek-beamer'),
        alt: 'On the projector: the title slide of round 2, music, with the number of the first clip.'
      },
      beamerLabel: 'On the projector'
    },
    steps: {
      title: 'Ready in three steps',
      items: [
        { title: 'Make your quiz', text: 'Yourself, or with your AI.' },
        { title: 'Connect the projector', text: 'Or a TV.' },
        { title: 'Play', text: 'With a few keys.' }
      ]
    },
    ai: {
      eyebrow: 'With your AI',
      title: 'Let your AI make the quiz',
      prompt: 'Make a pub quiz about Italy, with a music round and a flags round.',
      text: 'The quiz then appears in QuizNote, with questions and answers. Works with Claude Desktop and other AI apps that support MCP. Songs and photos come from your own folders.',
      shot: {
        src: enShot('ai-quiz'),
        alt: 'A quiz about Italy made by an AI, in the QuizNote editor: five rounds, including music and flags.'
      }
    },
    rounds: {
      eyebrow: 'Rounds',
      title: 'Every kind of round',
      lead: 'Questions, music clips, pictures and answers. This is what the room sees on the projector.',
      items: [
        {
          title: 'Questions',
          text: 'A question, a picture or just the number on screen.',
          shot: {
            src: enShot('vragen'),
            alt: 'A question round during the show: question 2 is on the projector, the slides are below.'
          },
          beamer: {
            src: enShot('vragen-beamer'),
            alt: 'On the projector: question 2, which colour do you get when you mix blue and yellow?'
          }
        },
        {
          title: 'Music',
          text: 'Clips on the keys 1 to 9, or one after another.',
          shot: {
            src: enShot('editor'),
            alt: 'The music round in the editor: the title slide and the clips with their length.'
          },
          beamer: {
            src: enShot('muziek-beamer'),
            alt: 'On the projector: the title of the music round, with the clip number.'
          }
        },
        {
          title: 'Pictures',
          text: 'A whole folder of photos at once, numbered on screen.',
          shot: {
            src: enShot('vlaggen'),
            alt: 'A picture round with flags: the projector shows a numbered flag.'
          },
          beamer: {
            src: enShot('vlaggen-beamer'),
            alt: 'On the projector: a numbered flag.'
          }
        },
        {
          title: 'Answers',
          text: 'First the question, then the answer, big on screen.',
          shot: {
            src: enShot('antwoorden'),
            alt: 'The answer round during the show, with the question and the answer for each item.'
          },
          beamer: {
            src: enShot('antwoorden-beamer'),
            alt: 'On the projector: the answer to question 2, green.'
          }
        }
      ]
    },
    show: {
      eyebrow: 'During the show',
      title: 'A few keys, all night',
      lead: 'Works with a presenter clicker too.',
      keys: [
        { keys: ['Enter'], label: 'Next round' },
        { keys: ['E'], label: 'End the round' },
        { keys: ['R'], label: 'Restart round' },
        { keys: ['←', '→'], label: 'Back, forward' },
        { keys: ['1–9'], label: 'Play a clip' },
        { keys: ['Space'], label: 'Stop the clip' },
        { keys: ['A'], label: 'Start the sequence' },
        { keys: ['T'], label: 'Countdown' },
        { keys: ['B'], label: 'Screens to black' },
        { keys: ['M'], label: 'Sound off' }
      ]
    },
    print: {
      eyebrow: 'Printing',
      title: 'On paper too',
      shot: {
        src: enShot('afdrukken'),
        alt: 'The print screen: choose the rounds and make an answer sheet, a marking sheet or question cards.'
      },
      items: [
        { title: 'Answer sheet', text: 'For the teams.' },
        { title: 'Marking sheet', text: 'With the answers on it.' },
        { title: 'Question cards', text: 'For you, postcard size.' }
      ]
    },
    download: {
      eyebrow: 'Download',
      title: 'QuizNote for your Mac',
      lead: `Version ${release.version}, for Macs with Apple Silicon and Intel. In English and Dutch.`,
      button: 'Download for Mac',
      pending: 'The download link is coming.',
      terms: 'Free, under these',
      termsLink: 'terms',
      installTitle: 'Opening it the first time',
      install: [
        'Drag QuizNote to Applications.',
        'Open the app and start with the tour on the dashboard.'
      ]
    },
    notFound: {
      title: "This page doesn't exist",
      text: 'The link may be old or have a typo.',
      home: 'Go to the home page',
      error: 'Something went wrong'
    },
    footer: {
      madeBy: 'QuizNote is made by Remco Hendriksen.',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact'
    }
  }
}
