// Lists bold names on the site's pages that the latest FSM release doesn't have.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'BrennanWoodbury/factorio-stack-manager';
const DOCS = fileURLToPath(new URL('../src/content/docs/', import.meta.url));

// Names that belong to Factorio, Cloudflare, Unraid, Portainer or a router, not to FSM.
const OUTSIDE = new Set([
  'UDP', 'Multiplayer', 'Connect to address', 'Browse LAN games',
  'My Profile', 'API Tokens', 'Create Token', 'Custom token', 'Zone Resources', 'Zone ID',
  'Apps', 'Install', 'Apply', 'Factorio Stack Manager', 'Host', 'Bridge',
  'Re-pull image', 'Repository', 'Death world', 'Rail world', 'Ribbon world',
  // FSM's, but not in its strings file as written: a name set in code, and a time in words.
  'Admin', 'Restart in 5 minutes',
  // Only in older versions, for people upgrading from them.
  'Load next',
]);

/** Bold names in a page, with "A → B" split into its parts. Bold text ending in . , ? or ! is prose. */
export function boldNames(markdown) {
  return [...markdown.matchAll(/\*\*([^*\n]+)\*\*/g)]
    .map((m) => m[1].trim().replace(/:$/, ''))
    .filter((name) => !/[.,?!]$/.test(name))
    .flatMap((name) => name.split('→').map((part) => part.trim()));
}

/** Every string in a strings file, however deep. */
export function allStrings(value) {
  return typeof value === 'string' ? [value] : Object.values(value).flatMap(allStrings);
}

/** Whether FSM has this name, leaving out a "(…)" or "…" at the end of its own. A string with a {{value}} in it matches any value there. */
export function hasName(known, name) {
  if (known.has(name)) return true;
  return [...known].some((s) => {
    if (s.replace(/(\s*\([^)]*\)|…)$/, '') === name) return true;
    if (!s.includes('{{') || !/[A-Za-z]{3}/.test(s.replace(/\{\{\w+\}\}/g, ''))) return false;
    const parts = s.split(/\{\{\w+\}\}/).map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return new RegExp(`^${parts.join('\\d+')}$`).test(name);
  });
}

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

async function main() {
  const { tag_name: tag } = JSON.parse(await get(`https://api.github.com/repos/${REPO}/releases/latest`));
  const raw = (file) => get(`https://raw.githubusercontent.com/${REPO}/${tag}/${file}`);
  const [strings, builtins, template] = await Promise.all([raw('frontend/src/i18n/en.json'), raw('backend/src/i18n/en.json'), raw('templates/factorio-stack-manager.xml')]);
  const known = new Set([
    ...allStrings(JSON.parse(strings)),
    ...allStrings(JSON.parse(builtins)),
    ...[...template.matchAll(/<Config Name="([^"]+)"/g)].map((m) => m[1]),
  ]);
  const files = (await readdir(DOCS, { recursive: true })).filter((f) => /\.mdx?$/.test(f));
  let missing = 0;
  for (const file of files.sort()) {
    for (const name of new Set(boldNames(await readFile(path.join(DOCS, file), 'utf8')))) {
      if (hasName(known, name) || OUTSIDE.has(name)) continue;
      missing += 1;
      console.log(`${file}: "${name}" isn't in FSM ${tag}`);
    }
  }
  console.log(missing ? `${missing} to look at` : `Every name matches FSM ${tag}`);
  if (missing) process.exitCode = 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
