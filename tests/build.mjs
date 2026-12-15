// Builds static pages for the Sola web tests into dist/.
// English data: data/tests.json (questions, copied from the app) + data/evaluations.json + data/content/<id>.mjs.
// Other languages (config.locales): data/<lang>/tests.json + data/<lang>/evaluations.json + data/content/<lang>/<id>.mjs.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import QRCode from 'qrcode';
import config from './site.config.mjs';

if (process.env.SITE_URL !== undefined) config.siteUrl = process.env.SITE_URL.replace(/\/$/, '');
const root = dirname(fileURLToPath(import.meta.url));
// OUT_DIR: write into an existing site build (the landing's dist/) instead of tests/dist/.
const out = process.env.OUT_DIR ? resolve(process.env.OUT_DIR) : join(root, 'dist');
const intoSite = Boolean(process.env.OUT_DIR);
const base = config.basePath.replace(/\/$/, '');
const assets = `${base}/assets`;
const posthogKey = process.env.POSTHOG_KEY ?? config.posthog.key;

const readJson = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const importIfExists = async (p) => {
  const file = join(root, p);
  return existsSync(file) ? (await import(pathToFileURL(file).href)).default : null;
};
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const shortTitle = (title) => title.replace(/\s*\([^)]*\)\s*$/, '').trim();
const minutes = (label) => label.replace(/\s*for execution\s*$/i, '');
const abs = (path) => (config.siteUrl ? `${config.siteUrl}${path}` : '');
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
const safeJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Condition each scale screens for; feeds MedicalWebPage.about. */
const CONDITIONS = {
  en: {
    'phq-9': 'Depression',
    'gad-7': 'Generalized anxiety disorder',
    'pcl-5': 'Post-traumatic stress disorder',
    scoff: 'Eating disorder',
    isi: 'Insomnia',
  },
  es: { 'phq-9': 'Depresión', 'gad-7': 'Trastorno de ansiedad generalizada' },
};

const organization = () => ({
  '@type': 'Organization',
  '@id': abs('/#organization') || undefined,
  name: 'Sola',
  url: config.siteUrl || undefined,
  logo: abs(`${assets}/img/logo.svg`) || undefined,
  sameAs: [config.appStore.url],
});

function appStoreLink(token) {
  const url = new URL(config.appStore.url);
  if (config.appStore.providerToken) url.searchParams.set('pt', config.appStore.providerToken);
  url.searchParams.set('ct', `${config.appStore.campaignPrefix}${token}`);
  url.searchParams.set('mt', '8');
  return url.toString();
}

/** QR code (inline SVG) for desktop visitors; separate campaign token so scans show up apart from taps. */
async function qrSvg(token, label) {
  const svg = await QRCode.toString(appStoreLink(`${token}-qr`), {
    type: 'svg',
    margin: 0,
    errorCorrectionLevel: 'M',
    color: { dark: '#292929', light: '#ffffff' },
  });
  return svg.replace('<svg ', `<svg class="qr" role="img" aria-label="${esc(label)}" `);
}

function qrCard(svg, title, text) {
  return `<div class="qr-card">
  ${svg}
  <div><p class="qr-title">${esc(title)}</p><p class="qr-text">${esc(text)}</p></div>
</div>`;
}

function validate(test, evaluation, lang) {
  if (!evaluation) throw new Error(`[${lang}] No evaluation texts for ${test.code}`);
  const values = test.questions.map((q) => q.answers.map((a) => a.value));
  const min = values.reduce((s, v) => s + Math.min(...v), 0);
  const max = values.reduce((s, v) => s + Math.max(...v), 0);
  const r = evaluation.ranges;
  const contiguous = r.every((x, i) => i === 0 || r[i - 1].to + 1 === x.from);
  if (r[0].from !== min || r.at(-1).to !== max || !contiguous) {
    throw new Error(`[${lang}] ${test.code}: score ranges do not cover ${min}–${max}`);
  }
}

// ---- Load every locale ----------------------------------------------------------------------
// A locale is built when its `on` flag is true (toggle with `npm run lang <lang> on|off`).
// LOCALES env overrides the flags for one build: LOCALES=es builds English + Spanish, LOCALES= builds English only.
const envLocales = process.env.LOCALES !== undefined
  ? process.env.LOCALES.split(',').map((s) => s.trim()).filter(Boolean)
  : null;
for (const lang of envLocales ?? []) {
  if (!config.locales?.[lang]) throw new Error(`LOCALES: unknown language "${lang}"`);
}
const isOn = (lang, l) => (envLocales ? envLocales.includes(lang) : l.on !== false);
const localeDefs = [
  { lang: 'en', path: '', enabled: config.enabled, seo: config.seo, dataDir: 'data', contentDir: 'data/content' },
  ...Object.entries(config.locales ?? {}).filter(([lang, l]) => isOn(lang, l)).map(([lang, l]) => ({
    lang,
    path: l.path,
    enabled: l.enabled,
    seo: l.seo,
    dataDir: `data/${lang}`,
    contentDir: `data/content/${lang}`,
  })),
];

const locales = [];
for (const def of localeDefs) {
  const t = await importIfExists(`src/i18n/${def.lang}.mjs`);
  if (!t) throw new Error(`Missing src/i18n/${def.lang}.mjs`);
  const tests = readJson(`${def.dataDir}/tests.json`);
  const evaluations = readJson(`${def.dataDir}/evaluations.json`);
  const home = `${base}${def.path}/`;
  const pages = [];
  for (const id of def.enabled) {
    const test = tests.find((x) => x.intro.id === id);
    if (!test) throw new Error(`[${def.lang}] Unknown test id: ${id}`);
    const evaluation = evaluations[test.code];
    validate(test, evaluation, def.lang);
    const seo = def.seo?.[id] ?? { name: shortTitle(test.intro.title), title: test.intro.title, description: test.intro.description };
    const slug = seo.slug ?? id;
    const ogName = def.lang === 'en' ? `${id}.png` : `${def.lang}-${id}.png`;
    pages.push({
      id,
      test,
      evaluation,
      seo,
      content: await importIfExists(`${def.contentDir}/${id}.mjs`),
      og: existsSync(join(root, 'src/assets/og', ogName)) ? `${assets}/og/${ogName}` : '',
      token: def.lang === 'en' ? id : `${def.lang}-${id}`,
      path: `${home}${slug}/`,
    });
  }
  locales.push({ ...def, t, home, pages });
}

/** hreflang alternates for a test id (or the index when id is null). */
function alternates(id) {
  const links = [];
  for (const l of locales) {
    const path = id === null ? l.home : l.pages.find((p) => p.id === id)?.path;
    if (path) links.push({ lang: l.lang, path });
  }
  return links.length > 1 ? links : [];
}

// ---- Shared page parts ------------------------------------------------------------------------
function analyticsSnippet() {
  if (!posthogKey) return '';
  // Only page and funnel events; answers never leave the browser.
  // Until the visitor accepts cookies (or after Decline) PostHog runs cookieless: no cookies or
  // storage, no IP. After Accept it uses cookies and normal GeoIP. Timezone and browser language
  // go with every event as a rough country hint for the cookieless part.
  // run_id is a random id per page load, so a funnel can follow one test run even when the visitor
  // clicks Accept mid-test and PostHog switches from the cookieless id to a cookie id.
  return `<script>
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify reset register opt_in_capturing opt_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
(function(){var tz='',lang='',run='';try{run=(crypto.randomUUID&&crypto.randomUUID())||''}catch(e){}if(!run)run=Date.now().toString(36)+Math.random().toString(36).slice(2);try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}lang=navigator.language||'';
posthog.init(${JSON.stringify(posthogKey)},{api_host:${JSON.stringify(config.posthog.host)},${config.posthog.uiHost ? `ui_host:${JSON.stringify(config.posthog.uiHost)},` : ''}cookieless_mode:'on_reject',opt_out_capturing_by_default:true,person_profiles:'never',autocapture:false,disable_session_recording:true,disable_surveys:true,capture_performance:false,capture_heatmaps:false,capture_dead_clicks:false,capture_exceptions:false,
before_send:function(ev){if(ev&&ev.properties){ev.properties.source='web-tests';ev.properties.run_id=run;ev.properties.tz=tz;ev.properties.browser_language=lang;ev.properties.page_language=document.documentElement.lang;}return ev;}});})();
</script>`;
}

function consentBanner(t) {
  if (!posthogKey) return '';
  const policy = config.privacyUrl ? ` <a href="${esc(config.privacyUrl)}">${esc(t.consent.policy)}</a>` : '';
  return `<div class="consent" id="consent" role="dialog" aria-label="${esc(t.consent.label)}" hidden>
  <p>${esc(t.consent.text)}${policy}</p>
  <div class="consent-actions">
    <button type="button" class="consent-btn consent-decline" data-consent="declined">${esc(t.consent.decline)}</button>
    <button type="button" class="consent-btn consent-accept" data-consent="accepted">${esc(t.consent.accept)}</button>
  </div>
</div>`;
}

// iOS Safari Smart App Banner (native "Open/Get" bar at the top). Turn off with appStore.smartBanner: false.
const appId = config.appStore.url.match(/id(\d+)/)?.[1];
const smartBanner = config.appStore.smartBanner !== false && appId ? `<meta name="apple-itunes-app" content="app-id=${appId}">` : '';

function layout(locale, { title, description, path, body, scripts = '', head = '', ogImage = '', alt = [] }) {
  const { t } = locale;
  const canonical = abs(path);
  const hreflang = alt
    .map((a) => (config.siteUrl ? `<link rel="alternate" hreflang="${a.lang}" href="${esc(abs(a.path))}">` : ''))
    .concat(config.siteUrl && alt.length ? [`<link rel="alternate" hreflang="x-default" href="${esc(abs(alt.find((a) => a.lang === 'en')?.path ?? alt[0].path))}">`] : [])
    .filter(Boolean)
    .join('\n');
  const switcher = alt
    .filter((a) => a.lang !== locale.lang)
    .map((a) => {
      const other = locales.find((l) => l.lang === a.lang);
      return `<a class="lang-link" href="${a.path}" hreflang="${a.lang}" lang="${a.lang}">${esc(other.t.languageName)}</a>`;
    })
    .join('');
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${smartBanner}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">\n<meta property="og:url" content="${esc(canonical)}">` : ''}
${hreflang}
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:site_name" content="Sola">
${ogImage && config.siteUrl ? `<meta property="og:image" content="${esc(abs(ogImage))}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
${head}
<link rel="icon" href="${assets}/img/logo.svg" type="image/svg+xml">
<link rel="preload" href="${assets}/fonts/Manrope-VariableFont.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets}/app.css">
${analyticsSnippet()}
</head>
<body>
<header class="site-header">
  <a class="brand" href="/"><img src="${assets}/img/logo.svg" alt="" width="28" height="28"><span>Sola</span></a>
  <nav class="site-nav" aria-label="Main">
    <a href="/#for">${esc(t.header.nav.for)}</a>
    <a href="/#how">${esc(t.header.nav.how)}</a>
    <a href="/#why">${esc(t.header.nav.why)}</a>
    <a href="${locale.home}"${path === locale.home ? ' aria-current="page"' : ''}>${esc(t.header.nav.tests)}</a>
    <a href="/#faq">${esc(t.header.nav.faq)}</a>
  </nav>
  <div class="header-actions">
    ${switcher}
    <a class="header-link" href="${esc(appStoreLink(locale.lang === 'en' ? 'header' : `${locale.lang}-header`))}" target="_blank" rel="noopener" data-store="ios" data-placement="header">${esc(t.header.getApp)}</a>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  ${t.footer.map((p) => `<p>${p}</p>`).join('\n  ')}
</footer>
${consentBanner(t)}
${scripts}
<script src="${assets}/app.js" defer></script>
</body>
</html>
`;
}

function rangesTable(t, evaluation) {
  return `<table class="ranges">
  <thead><tr><th>${esc(t.test.rangeScore)}</th><th>${esc(t.test.rangeMeaning)}</th></tr></thead>
  <tbody>${evaluation.ranges
    .map((r) => `<tr><td>${r.from}–${r.to}</td><td>${esc(r.title)}</td></tr>`)
    .join('')}</tbody>
</table>`;
}

function sourcesList(test, evaluation, extra = []) {
  const seen = new Set();
  const items = [...(test.sources ?? []), ...evaluation.sources, ...extra].filter((s) => {
    if (!s.url || seen.has(s.url)) return false;
    seen.add(s.url);
    return true;
  });
  return `<ul class="sources">${items
    .map((s) => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.title ? `${s.label}. ${s.title}` : s.label)}</a></li>`)
    .join('')}</ul>`;
}

// ---- Pages ------------------------------------------------------------------------------------
function testPage(locale, page, qr) {
  const { t } = locale;
  const { id, test, evaluation, seo, content, og, token, path } = page;
  const questions = test.questions
    .map(
      (q, i) => `<fieldset class="question" data-question="${esc(q.id)}">
  <legend><span class="q-num">${i + 1}/${test.questions.length}</span>${esc(q.text)}</legend>
  <div class="options${q.answers.length > 5 ? ' options-scale' : ''}">
    ${q.answers
      .map(
        (a) => `<label class="option"><input type="radio" name="${esc(q.id)}" value="${a.value}" required><span>${esc(a.label)}</span></label>`,
      )
      .join('\n    ')}
  </div>
</fieldset>`,
    )
    .join('\n');

  const others = locale.pages
    .filter((p) => p.id !== id)
    .map((p) => `<li><a href="${p.path}">${esc(p.seo.name)}</a></li>`)
    .join('');

  const pageData = {
    id,
    lang: t.lang,
    code: test.code,
    questionCount: test.questions.length,
    ranges: evaluation.ranges,
    retake: evaluation.retake,
    selfHarmQuestion: test.code === 'PHQ-9' ? 'q9' : null,
    appStore: appStoreLink(token),
    t: t.runtime,
  };

  const updated = content?.lastUpdated
    ? `<p class="page-meta">${esc(t.test.updated)} ${esc(
        new Date(`${content.lastUpdated}T00:00:00Z`).toLocaleDateString(t.dateLocale, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          timeZone: 'UTC',
        }),
      )}${content.reviewedBy ? ` · ${esc(t.test.reviewed)} ${esc(content.reviewedBy.name)}, ${esc(content.reviewedBy.credentials)}` : ''}</p>`
    : '';

  const othersBlock = others ? `<h2>${esc(t.test.others)}</h2><ul class="other-tests">${others}</ul>` : '';
  const about = content
    ? `<section class="about article">
    ${content.sections
      .map(
        (s) => `<h2 id="${esc(s.id)}">${esc(s.title)}</h2>
    ${s.html}
    ${s.rangesTable ? rangesTable(t, evaluation) : ''}`,
      )
      .join('\n    ')}
    <h2 id="faq">${esc(t.test.faq)}</h2>
    <div class="faq">${content.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n')}</div>
    <h2 id="sources">${esc(t.test.sources)}</h2>
    ${sourcesList(test, evaluation, content.extraSources)}
    ${updated}
    ${othersBlock}
  </section>`
    : `<section class="about">
    <h2>${esc(t.test.scoredTitle(test.code))}</h2>
    <p>${esc(t.test.scoredText)}</p>
    ${rangesTable(t, evaluation)}
    <h2>${esc(t.test.sources)}</h2>
    ${sourcesList(test, evaluation)}
    ${othersBlock}
  </section>`;

  const condition = CONDITIONS[locale.lang]?.[id];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'MedicalWebPage',
        name: seo.title,
        description: seo.description,
        url: abs(path) || undefined,
        inLanguage: t.lang,
        publisher: { '@type': 'Organization', name: 'Sola' },
        about: condition ? { '@type': 'MedicalCondition', name: condition } : undefined,
        audience: { '@type': 'PeopleAudience', audienceType: 'Patient' },
        dateModified: content?.lastUpdated,
        lastReviewed: content?.reviewedBy ? content.lastUpdated : undefined,
        reviewedBy: content?.reviewedBy ? { '@type': 'Person', name: content.reviewedBy.name } : undefined,
        citation: [...(test.sources ?? []), ...(content?.extraSources ?? [])].map((s) => s.url),
      },
      config.siteUrl && {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.header.home, item: abs(locale.home) },
          { '@type': 'ListItem', position: 2, name: seo.name, item: abs(path) },
        ],
      },
      content && {
        '@type': 'FAQPage',
        mainEntity: content.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ].filter(Boolean),
  };

  const body = `<article class="test test-page">
  <section class="hero">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${locale.home}">${esc(t.header.home)}</a><span aria-hidden="true">›</span><span>${esc(test.code)}</span></nav>
    <h1>${esc(seo.name)}</h1>
    <p class="lead">${esc(content?.intro ?? test.intro.description)}</p>
    <ul class="chips">
      <li>${esc(t.test.questions(test.questions.length))}</li>
      <li>${esc(minutes(test.intro.durationLabel))}</li>
      <li>${esc(t.test.noSignup)}</li>
    </ul>
  </section>

  <div class="test-layout">
  <div class="test-main">
  <form id="test-form" class="card" novalidate>
    <p class="prompt">${esc(test.prompt)}</p>
    <p class="hint">${esc(test.hint)}</p>
    ${questions}
    <div class="submit-bar">
      <div class="progress" aria-hidden="true"><span id="progress-fill"></span></div>
      <p id="progress-text" class="progress-text">${esc(t.test.answered(0, test.questions.length))}</p>
      <button type="submit" class="btn-primary" id="submit" disabled>${esc(t.test.submit)}</button>
    </div>
  </form>

  <section id="result" class="card result" hidden tabindex="-1" aria-live="polite"></section>
  </div>

  <aside class="test-aside" aria-label="${esc(t.test.asideAbout)}">
    <div class="aside-card">
      <p class="aside-label">${esc(t.test.progress)}</p>
      <p class="aside-progress" id="aside-progress">${esc(t.test.answered(0, test.questions.length))}</p>
      <div class="progress" aria-hidden="true"><span id="aside-fill"></span></div>
    </div>
    <div class="aside-card">
      <p class="aside-label">${esc(t.test.scoring)}</p>
      <ul class="aside-ranges">${evaluation.ranges
        .map((r) => `<li><span>${r.from}–${r.to}</span>${esc(r.title)}</li>`)
        .join('')}</ul>
    </div>
    <div class="aside-card aside-qr">${qrCard(qr, t.test.qrAsideTitle, t.test.qrAsideText)}</div>
    <p class="aside-note">${esc(t.test.asideNote)}</p>
  </aside>
  </div>

  ${about}
</article>`;

  return layout(locale, {
    title: seo.title,
    description: seo.description,
    path,
    body,
    head: jsonLd(ld),
    ogImage: og,
    alt: alternates(id),
    scripts: `<template id="qr-template">${qrCard(qr, t.test.qrResultTitle, t.test.qrResultText)}</template>
<script type="application/json" id="test-data">${safeJson(pageData)}</script>
`,
  });
}

function indexPage(locale) {
  const { t } = locale;
  const cards = locale.pages
    .map(
      ({ test, seo, path }) => `<li><a class="test-card" href="${path}">
  <span class="eyebrow">${esc(test.code)}</span>
  <span class="test-card-title">${esc(seo.name)}</span>
  <span class="test-card-meta">${esc(t.test.questions(test.questions.length))} · ${esc(minutes(test.intro.durationLabel))}</span>
</a></li>`,
    )
    .join('\n');
  return layout(locale, {
    title: t.index.title,
    description: t.index.description,
    path: locale.home,
    head: jsonLd({ '@context': 'https://schema.org', ...organization() }),
    alt: alternates(null),
    body: `<section class="hero">
  <p class="eyebrow">${esc(t.index.eyebrow)}</p>
  <h1>${esc(t.index.h1)}</h1>
  <p class="lead">${esc(t.index.lead)}</p>
</section>
<ul class="test-grid">
${cards}
</ul>`,
  });
}

// ---- Write ------------------------------------------------------------------------------------
const outBase = join(out, base);
// Inside the landing build only our own folder is cleared, never the landing's files.
rmSync(intoSite ? outBase : out, { recursive: true, force: true });
mkdirSync(outBase, { recursive: true });
// Skip social images of languages that are switched off (og/<lang>-<id>.png).
const offLangs = Object.entries(config.locales ?? {}).filter(([l]) => !locales.some((x) => x.lang === l)).map(([l]) => l);
cpSync(join(root, 'src/assets'), join(outBase, 'assets'), {
  recursive: true,
  filter: (src) => !offLangs.some((l) => new RegExp(`[\\\\/]og[\\\\/]${l}-[^\\\\/]+\\.png$`).test(src)),
});

const sitemapUrls = [];
let pageCount = 0;
for (const locale of locales) {
  const homeDir = join(out, locale.home);
  mkdirSync(homeDir, { recursive: true });
  writeFileSync(join(homeDir, 'index.html'), indexPage(locale));
  sitemapUrls.push({ path: locale.home, alt: alternates(null) });
  for (const page of locale.pages) {
    const dir = join(out, page.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), testPage(locale, page, await qrSvg(page.token, locale.t.test.qrLabel)));
    sitemapUrls.push({ path: page.path, lastmod: page.content?.lastUpdated, alt: alternates(page.id) });
    pageCount++;
  }
}

if (config.siteUrl) {
  writeFileSync(
    join(outBase, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls
  .map(
    (u) =>
      `  <url><loc>${abs(u.path)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${u.alt
        .map((a) => `<xhtml:link rel="alternate" hreflang="${a.lang}" href="${abs(a.path)}"/>`)
        .join('')}</url>`,
  )
  .join('\n')}
</urlset>
`,
  );
}
// robots.txt belongs to the domain root. The landing ships its own (public/robots.txt) with our Sitemap line.
if (!intoSite) writeFileSync(
  join(out, 'robots.txt'),
  `User-agent: *\nAllow: /\n${config.siteUrl ? `\nSitemap: ${config.siteUrl}${base}/sitemap.xml\n` : ''}`,
);
console.log(`Built ${pageCount} test pages in ${locales.length} languages into ${outBase}`);
