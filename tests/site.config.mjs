// Site settings for the Sola web tests. Edit here, then run `npm run build`.
export default {
  /** Public origin without a trailing slash, e.g. "https://solaapp.health". Empty skips canonical/og:url and sitemap. */
  siteUrl: 'https://www.sola-app.health',
  /** Path the tests live under on that origin. */
  basePath: '/tests',

  appStore: {
    url: 'https://apps.apple.com/app/id6805098957',
    /** App Store Connect provider token (Analytics → Campaigns → "Generate link"). Without it `ct` is not attributed. */
    providerToken: '129359238',
    /** Campaign token prefix; the test id is appended, e.g. "web-phq-9". */
    campaignPrefix: 'web-',
    /** iOS Safari Smart App Banner on every page. Its installs are not attributed to a `ct` campaign. */
    smartBanner: true,
  },

  /** Link shown in the cookie banner, e.g. the Sola privacy policy page. Empty hides the link. */
  privacyUrl: '/privacy',

  /**
   * PostHog project key. Empty disables analytics entirely (no script is loaded).
   * Consent mode ('on_reject'): cookieless until the visitor clicks Accept in the banner, full cookies + GeoIP after.
   * Requires PostHog → Settings → Project → Web analytics → "Enable cookieless tracking", otherwise
   * events from visitors who did not accept are dropped. Can be overridden with the POSTHOG_KEY env var.
   */
  // Shared with the app's project (free plan = one project). host = the landing's managed reverse proxy (fewer ad-blocker losses). Web events carry source='web-tests' and $host www.sola-app.health.
  posthog: { key: 'phc_tKSroaUjk5zMaNUVP4cTg7ENLXdND9yncQauNxnsDJDR', host: 'https://k.sola-app.health', uiHost: 'https://eu.posthog.com' },

  /**
   * Tests that are built. ISI and PSS-10 are left out until their licences for commercial
   * use are confirmed (ISI: Mapi Research Trust; PSS: check with the author / Mind Garden).
   */
  enabled: ['phq-9', 'gad-7', 'pcl-5', 'rse', 'swls', 'scoff', 'wsas'],

  /**
   * Extra languages. English uses `enabled` and `seo` above and lives at basePath; each locale here
   * lives at basePath + path, with its own data in data/<lang>/ and content in data/content/<lang>/.
   * Test items must come from an official, validated translation (see translationSource in the data).
   */
  locales: {
    es: {
      /** Feature flag: false removes the Spanish pages, the language switcher, hreflang and sitemap entries. Toggle: npm run lang es on|off */
      on: false,
      path: '/es',
      enabled: ['phq-9', 'gad-7'],
      seo: {
        'phq-9': {
          slug: 'test-de-depresion-phq-9',
          name: 'Test de depresión (PHQ-9)',
          title: 'Test de depresión gratis (PHQ-9) — Autoevaluación en línea',
          description:
            'Haz el test de depresión PHQ-9 gratis en línea. 9 preguntas, unos 3 minutos y resultado inmediato con lo que significa tu puntuación. Sin registro.',
        },
        'gad-7': {
          slug: 'test-de-ansiedad-gad-7',
          name: 'Test de ansiedad (GAD-7)',
          title: 'Test de ansiedad gratis (GAD-7) — Autoevaluación en línea',
          description:
            'Haz el test de ansiedad GAD-7 gratis en línea. 7 preguntas, unos 2 minutos y resultado inmediato con lo que significa tu puntuación. Sin registro.',
        },
      },
    },
  },

  /** Search-facing names per test id. */
  seo: {
    'phq-9': {
      name: 'Depression Test (PHQ-9)',
      title: 'Free Depression Test (PHQ-9) — Online Self-Assessment',
      description:
        'Take the PHQ-9 depression test online for free. 9 questions, about 3 minutes, instant result with what your score means. No sign-up.',
    },
    'gad-7': {
      name: 'Anxiety Test (GAD-7)',
      title: 'Free Anxiety Test (GAD-7) — Online Self-Assessment',
      description:
        'Take the GAD-7 anxiety test online for free. 7 questions, about 2 minutes, instant result with what your score means. No sign-up.',
    },
    'pss-10': {
      name: 'Stress Test (PSS-10)',
      title: 'Free Stress Test (Perceived Stress Scale, PSS-10)',
      description:
        'Measure your stress level with the Perceived Stress Scale (PSS-10). 10 questions, instant result. No sign-up.',
    },
    isi: {
      name: 'Insomnia Test (ISI)',
      title: 'Free Insomnia Test (Insomnia Severity Index)',
      description:
        'Check how severe your sleep problems are with the Insomnia Severity Index. 7 questions, instant result. No sign-up.',
    },
    scoff: {
      name: 'Eating Disorder Screening (SCOFF)',
      title: 'Free Eating Disorder Screening Test (SCOFF)',
      description:
        'Take the 5-question SCOFF eating disorder screening online. Takes about a minute, instant result. No sign-up.',
    },
    rse: {
      name: 'Self-Esteem Test (Rosenberg)',
      title: 'Free Self-Esteem Test (Rosenberg Self-Esteem Scale)',
      description:
        'Take the Rosenberg Self-Esteem Scale online. 10 statements, about 3 minutes, instant result and tips. No sign-up.',
    },
    swls: {
      name: 'Life Satisfaction Test (SWLS)',
      title: 'Free Life Satisfaction Test (Satisfaction With Life Scale)',
      description:
        'How satisfied are you with your life? Take the 5-question Satisfaction With Life Scale online. Instant result. No sign-up.',
    },
    'pcl-5': {
      name: 'PTSD Test (PCL-5)',
      title: 'Free PTSD Test (PCL-5) — Online Self-Assessment',
      description:
        'Take the PCL-5 PTSD checklist online for free. 20 questions, about 7 minutes, instant result with what your score means. No sign-up.',
    },
    wsas: {
      name: 'Work and Social Adjustment Test (WSAS)',
      title: 'Free Work and Social Adjustment Scale (WSAS) Test',
      description:
        'See how much your difficulties affect work, home and relationships with the 5-question WSAS. Instant result. No sign-up.',
    },
  },
};
