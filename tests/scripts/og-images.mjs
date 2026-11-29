// Renders 1200×630 social images (og:image) for every enabled test in every language into
// src/assets/og/<id>.png (English) and src/assets/og/<lang>-<id>.png (other languages).
// Uses the locally installed Google Chrome in headless mode. Run: npm run og
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import config from '../site.config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = pathToFileURL(join(root, 'src/assets/fonts/Manrope-VariableFont.woff2')).href;
const logo = pathToFileURL(join(root, 'src/assets/img/logo.svg')).href;
const outDir = join(root, 'src/assets/og');
const tmp = mkdtempSync(join(tmpdir(), 'sola-og-'));
mkdirSync(outDir, { recursive: true });

const LABELS = {
  en: { eyebrow: 'Free self-test', questions: (n) => `${n} questions`, instant: 'Instant result', noSignup: 'No sign-up' },
  es: { eyebrow: 'Test gratuito', questions: (n) => `${n} preguntas`, instant: 'Resultado inmediato', noSignup: 'Sin registro' },
};

const locales = [
  { lang: 'en', enabled: config.enabled, seo: config.seo, data: 'data/tests.json' },
  ...Object.entries(config.locales ?? {}).map(([lang, l]) => ({ lang, enabled: l.enabled, seo: l.seo, data: `data/${lang}/tests.json` })),
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

for (const locale of locales) {
  const L = LABELS[locale.lang];
  if (!L) throw new Error(`No og labels for ${locale.lang}`);
  const tests = JSON.parse(readFileSync(join(root, locale.data), 'utf8'));
  for (const id of locale.enabled) {
    const test = tests.find((t) => t.intro.id === id);
    const name = locale.seo?.[id]?.name ?? test.intro.title;
    const html = `<!doctype html><html lang="${locale.lang}"><head><meta charset="utf-8"><style>
@font-face { font-family: Manrope; src: url('${font}'); font-weight: 200 800; }
html, body { margin: 0; width: 1200px; height: 630px; }
body { font-family: Manrope, sans-serif; color: #292929; background: linear-gradient(135deg, #e0fcf5 0%, #ebf0fc 100%); display: flex; flex-direction: column; justify-content: space-between; padding: 72px 80px; box-sizing: border-box; }
.brand img { width: 96px; height: 96px; }
.eyebrow { font-size: 26px; font-weight: 700; color: #2dafb9; letter-spacing: 0.05em; text-transform: uppercase; margin: 0 0 16px; }
h1 { font-size: 76px; line-height: 1.08; margin: 0; font-weight: 800; max-width: 1040px; }
.meta { display: flex; gap: 14px; }
.meta span { background: #fff; border-radius: 999px; padding: 12px 26px; font-size: 26px; font-weight: 600; color: #696969; }
</style></head><body>
<div class="brand"><img src="${logo}" alt="Sola"></div>
<div><p class="eyebrow">${esc(L.eyebrow)} · ${esc(test.code)}</p><h1>${esc(name.replace(/\s*\([^)]*\)$/, ''))}</h1></div>
<div class="meta"><span>${esc(L.questions(test.questions.length))}</span><span>${esc(L.instant)}</span><span>${esc(L.noSignup)}</span></div>
</body></html>`;
    const file = locale.lang === 'en' ? `${id}.png` : `${locale.lang}-${id}.png`;
    const page = join(tmp, file.replace('.png', '.html'));
    writeFileSync(page, html);
    execFileSync(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      '--window-size=1200,630', `--screenshot=${join(outDir, file)}`, pathToFileURL(page).href,
    ], { stdio: 'ignore' });
    console.log(`og: ${file}`);
  }
}
rmSync(tmp, { recursive: true, force: true });
