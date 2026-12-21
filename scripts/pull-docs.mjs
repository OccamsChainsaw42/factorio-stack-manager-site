// Pulls the reference pages from the FSM repo, so there's only one copy to keep up to date.
// Any problem (a file or section that's gone) stops the build, which leaves the live site as it was.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'BrennanWoodbury/factorio-stack-manager';
const REF = 'main';
const OUT = fileURLToPath(new URL('../src/content/docs/reference/', import.meta.url));

export const PAGES = [
  { slug: 'environment-variables', file: 'README.md', section: 'Environment variables', title: 'Environment variables', description: 'Every setting FSM reads when it starts, and what anonymous usage statistics hold.' },
  { slug: 'troubleshooting', file: 'README.md', section: 'Troubleshooting', title: 'Troubleshooting', description: 'Fixes for common connection problems.' },
  { slug: 'image-tags', file: 'UPGRADING.md', section: 'How releases reach you', title: 'Image tags', description: 'What latest, edge, dev, scratch and the version numbers mean, and which to use.' },
  { slug: 'upgrading', file: 'UPGRADING.md', title: 'Upgrading and rolling back', description: 'Image tags, upgrading, rolling back, and what counts as a breaking change.' },
  { slug: 'multiple-fsms', file: 'docs/multiple-fsms.md', title: 'Running more than one FSM', description: 'Run a second FSM on the same machine.' },
  { slug: 'api', file: 'docs/API.md', title: 'HTTP API', description: 'API keys, routes and errors.' },
];

// README sections whose content lives on a page of this site. Other README links go to GitHub.
const README_SECTIONS = {
  '1-forward-a-udp-port-range-on-your-router': '/get-started/connect/#forward-your-game-ports',
  '2-cloudflare-dns-optional': '/get-started/connect/#give-servers-names',
  'lan-discovery-browse-lan-games': '/get-started/connect/#show-up-in-browse-lan-games',
  '3-install-with-docker-compose': '/get-started/docker-compose/',
  '4-or-install-on-unraid': '/get-started/unraid/',
  'the-data-folder': '/get-started/docker-compose/#the-data-folder',
  'environment-variables': '/reference/environment-variables/',
  'anonymous-usage-statistics': '/reference/environment-variables/#anonymous-usage-statistics',
  troubleshooting: '/reference/troubleshooting/',
  'cant-connect-by-domain-name-from-the-same-network-as-the-host':
    '/reference/troubleshooting/#cant-connect-by-domain-name-from-the-same-network-as-the-host',
};

/** Runs fn on the lines outside code fences; fenced lines pass through. */
function outsideFences(markdown, fn) {
  let fence = null;
  return markdown.split('\n').map((line) => {
    const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (mark) {
      if (!fence) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length) fence = null;
      return line;
    }
    return fence ? line : fn(line);
  });
}

/** The text under a "## heading", up to the next one. */
export function extractSection(markdown, heading) {
  const out = [];
  let inside = false;
  let found = false;
  // Fenced lines (a "## comment" in a script) are never headings.
  outsideFences(markdown, (line) => (/^## /.test(line) ? { heading: line.slice(3).trim() } : line)).forEach((line) => {
    if (typeof line === 'object') {
      inside = line.heading === heading;
      found ||= inside;
    } else if (inside) out.push(line);
  });
  if (!found) throw new Error(`Section "${heading}" wasn't found`);
  // On its own page the section's title is the page title, so its headings move up a level.
  return outsideFences(out.join('\n').trim(), (line) => line.replace(/^##(#+ )/, '#$1')).join('\n');
}

/** Where a link in `file` should go on this site. */
export function rewriteLink(target, file) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return target;
  const [rel, hash = ''] = target.split('#');
  const to = rel ? path.posix.normalize(path.posix.join(path.posix.dirname(file), rel)) : file;
  if (to === 'README.md') {
    if (README_SECTIONS[hash]) return README_SECTIONS[hash];
  } else {
    // The page that holds the whole file, not one that shows a section of it.
    const page = PAGES.find((p) => p.file === to && !p.section);
    if (page) return `/reference/${page.slug}/${hash ? `#${hash}` : ''}`;
  }
  return `https://github.com/${REPO}/blob/${REF}/${to}${hash ? `#${hash}` : ''}`;
}

export function renderPage(page, source) {
  const body = page.section ? extractSection(source, page.section) : source.replace(/^# .*\n+/, '').trim();
  const linked = outsideFences(body, (line) =>
    line.replace(/\]\(([^)\s]+)\)/g, (_, target) => `](${rewriteLink(target, page.file)})`),
  ).join('\n');
  const url = `https://github.com/${REPO}/blob/${REF}/${page.file}`;
  return [
    '---',
    `title: ${JSON.stringify(page.title)}`,
    `description: ${JSON.stringify(page.description)}`,
    '---',
    '',
    linked,
    '',
    '---',
    '',
    `This page comes from [${page.file}](${url}) in the FSM repository.`,
    '',
  ].join('\n');
}

async function main() {
  const sources = new Map();
  // FSM_DOCS is a local FSM checkout, to see a change to its docs here before it's merged.
  const local = process.env.FSM_DOCS;
  for (const file of new Set(PAGES.map((p) => p.file))) {
    if (local) {
      sources.set(file, await readFile(path.join(local, file), 'utf8'));
      continue;
    }
    const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${REF}/${file}`);
    if (!res.ok) throw new Error(`Couldn't get ${file}: HTTP ${res.status}`);
    sources.set(file, await res.text());
  }
  // Every page is worked out before any is written, so a failure changes nothing.
  const pages = PAGES.map((p) => [p.slug, renderPage(p, sources.get(p.file))]);
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  for (const [slug, text] of pages) await writeFile(path.join(OUT, `${slug}.md`), text);
  console.log(`Pulled ${pages.length} pages from ${local ?? `${REPO}@${REF}`}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
