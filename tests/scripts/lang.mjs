// Turns a language on or off in site.config.mjs and rebuilds.
// Usage: npm run lang                → show which languages are on
//        npm run lang es off         → hide Spanish (pages, switcher, hreflang, sitemap)
//        npm run lang es on          → bring it back
// Then deploy dist/ as usual.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'site.config.mjs');
const [lang, state] = process.argv.slice(2);

let loads = 0;
const load = async () => (await import(`${pathToFileURL(file).href}?v=${++loads}`)).default;
const show = (config) => {
  console.log('en: on (always)');
  for (const [l, def] of Object.entries(config.locales ?? {})) console.log(`${l}: ${def.on === false ? 'off' : 'on'}`);
};

const config = await load();
if (!lang) {
  show(config);
  process.exit(0);
}
if (!config.locales?.[lang]) {
  console.error(`Unknown language "${lang}". Known: ${Object.keys(config.locales ?? {}).join(', ') || 'none'}`);
  process.exit(1);
}
if (state !== 'on' && state !== 'off') {
  console.error('Usage: npm run lang <lang> on|off');
  process.exit(1);
}

// Rewrite the `on:` line inside this locale's block only.
const src = readFileSync(file, 'utf8');
const block = new RegExp(`(\\n    ${lang}: \\{[\\s\\S]*?\\n      on: )(true|false)`);
if (!block.test(src)) {
  console.error(`Could not find "on: true|false" in locales.${lang} in site.config.mjs`);
  process.exit(1);
}
writeFileSync(file, src.replace(block, `$1${state === 'on'}`));
show(await load());

execFileSync(process.execPath, [join(root, 'build.mjs')], { stdio: 'inherit', cwd: root });
