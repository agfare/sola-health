# Sola web tests

Static pages for the Sola self-tests (mobile-first; from 1040px a sticky sidebar with progress, scoring and an App Store QR code; on desktop the result shows a QR instead of the download button, with campaign `ct=web-<id>-qr`): one page per test under `/tests/<id>/`, scored in the browser. No backend; answers never leave the page. One dev dependency: `qrcode` (run `npm install` first).

- `data/tests.json`: questions, copied from sola-angular `public/json/tests.json`.
- `data/evaluations.json`: score ranges and texts, generated from `~/Sola/tests_evaluation_v2.txt` (`npm run parse`).
- `site.config.mjs`: domain, App Store campaign link, PostHog, enabled tests, SEO titles.
- `npm run build`: writes `dist/tests/`. The build fails if a test's ranges don't cover its min–max score.
- `npm run preview`: build + local server on http://localhost:4321/tests/

Analytics: PostHog in consent mode. A banner asks Accept/Decline. Until Accept (and after Decline) tracking is cookieless with no IP, so no country. After Accept it uses cookies and GeoIP. Every event carries `tz` and `browser_language` as a rough country hint. Turn on PostHog → Settings → Project → Web analytics → "Enable cookieless tracking". To try the banner locally: `POSTHOG_KEY=phc_dummy node build.mjs`, then serve `dist/`.

Before going live: set `siteUrl`, `appStore.providerToken`, `posthog.key`, `privacyUrl`; confirm licences for ISI and PSS-10 before adding them to `enabled`.

## SEO
- Long-form content per test lives in `data/content/<id>.mjs`: intro, sections, FAQ, extra sources, `lastUpdated`, `reviewedBy`. All enabled tests have one; ISI and PSS-10 do not yet. Tests without a file get the short generic block.
- Every test page carries JSON-LD: Organization, MedicalWebPage, BreadcrumbList (needs `siteUrl`) and FAQPage (from the content file). Set `reviewedBy` only for a real reviewer who agreed to it.
- Social images: `npm run og` renders `src/assets/og/<id>.png` (1200×630) with local headless Chrome. Re-run it after renaming or adding tests. The og:image tag needs `siteUrl`.
- `dist/robots.txt` is for the domain root; merge its Sitemap line into the landing's robots.txt if it already has one. The sitemap is `dist/tests/sitemap.xml` (needs `siteUrl`).
- To try with a domain locally: `SITE_URL=https://example.com node build.mjs`.

## Languages
- English lives at `/tests/<id>/`. Other languages are listed in `site.config.mjs` → `locales` (now `es` at `/tests/es/<slug>/`, PHQ-9 and GAD-7 only).
- Per language: questions in `data/<lang>/tests.json` (only official, validated translations; note the source in `translationSource`), range texts in `data/<lang>/evaluations.json`, long-form content in `data/content/<lang>/<id>.mjs`, and UI strings in `src/i18n/<lang>.mjs` (including the crisis block with that language's helplines).
- Spanish items are the official Mexico versions from phqscreeners.com (free to reproduce and translate). Crisis lines: Mexico Línea de la Vida 800 911 2000, US 988 (press 2 / text AYUDA), Spain 024. The CTA says the app is English-only for now; change that in `src/i18n/es.mjs` once the app is localized.
- Pages link each other with hreflang (x-default = English) and the sitemap lists the alternates; both need `siteUrl`. `npm run og` also renders `src/assets/og/<lang>-<id>.png`.
- To add a test to a language: put its items and evaluations in `data/<lang>/`, add it to `locales.<lang>.enabled` with a slug/title/description in `locales.<lang>.seo`, and optionally write the content file.
- Feature flag per language: `on: true|false` in `site.config.mjs` → `locales.<lang>`. `npm run lang es off` flips it and rebuilds; `npm run lang es on` brings it back; `npm run lang` shows the state. Off removes that language's pages, the language switcher, hreflang and sitemap entries; deploy `dist/` afterwards. For a one-off build without touching the config: `LOCALES= npm run build` (English only) or `LOCALES=es npm run build`.

## iOS Smart App Banner
Every page has `<meta name="apple-itunes-app" content="app-id=…">` (id taken from `appStore.url`), so iPhone Safari shows the native App Store bar at the top. Off: `appStore.smartBanner: false`. It only appears in Safari on iOS (not Chrome, not desktop), and installs from it are not attributed to a `ct` campaign. Apple shows "Open" instead of "Get" when the app is already installed.
