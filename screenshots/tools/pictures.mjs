// Every picture of FSM the site uses, by its file name in src/assets/. How to run it: ../AGENTS.md.
//   node pictures.mjs                    all of them
//   node pictures.mjs saves restore      only these
import { stage, base, safe } from './stage.mjs';

const only = process.argv.slice(2);
const x = await stage();
const { p, c, go, crop, panel, btn, part, dlg, id, pack, raw } = x;
const A = id('Friday Friends');
const F = id('Family World');

// Keeps FSM's page narrower than the 1920 screen, so its text is still readable in the site's column.
const slim = async (w) => {
  await p.addStyleTag({ content: `body{max-width:${w}px!important;margin:0!important}` });
  await p.waitForTimeout(700);
};
const tab = async (name) => { await p.getByText(name, { exact: typeof name === 'string' }).first().click(); await p.waitForTimeout(600); };
const waitFor = async (re, secs = 50) => { for (let i = 0; i < secs && !re.test(await p.innerText('body')); i++) await p.waitForTimeout(1000); await p.waitForTimeout(600); };
const drawn = async () => { for (let i = 0; i < 60 && /Drawing…/.test(await p.innerText('body')); i++) await p.waitForTimeout(1000); await p.waitForTimeout(1500); };
/** Part of a long panel, at the panel's full width: from the heading `from` down to just above `to`, or to the panel's end. */
const rows = async (n, from, to) => {
  await p.setViewportSize({ width: 1920, height: 4000 }); await p.waitForTimeout(600);
  const f = await from.boundingBox();
  const w = await from.locator('xpath=ancestor::*[contains(concat(" ",@class," ")," panel ")][1]').boundingBox();
  const end = to ? (await to.boundingBox()).y - 24 : w.y + w.height;
  await safe(p); await p.screenshot({ path: `out/${n}.png`, clip: { x: w.x, y: f.y - 14, width: w.width, height: end - f.y + 14 } });
};
const text = (s) => p.getByText(s, { exact: true });
/** Throws away the unfinished servers a picture made. */
const discardDrafts = async () => {
  for (const s of (await raw('/servers/draft')).drafts ?? []) await c.request.delete(`${base}/api/servers/draft/${s.id}`);
};
const settings = async (page, w) => { await go('/settings#settings/' + page); await p.waitForTimeout(700); await slim(w); };
/** Answers a GET with FSM's own answer, changed by fn. */
const answer = (re, fn) => c.route(re, async (r) => {
  if (r.request().method() !== 'GET') return r.continue();
  const res = await r.fetch();
  const d = await res.json();
  await r.fulfill({ response: res, json: fn(d) ?? d });
});

/** A template whose mods have downloaded, which needs a Factorio.com account: see ../AGENTS.md. Shown as Big Mod Pack. */
const modded = async () => {
  const m = (await raw('/modpacks')).modpacks.find((x) => x.name === 'Mod Settings Example')?.id;
  if (!m) throw new Error('make a template called Mod Settings Example, with AAI Loaders among its mods');
  await answer(new RegExp(`/api/modpacks/${m}$`), (d) => { d.pack.name = 'Big Mod Pack'; });
  return m;
};

const PICTURES = {
  // Server Dashboard
  dashboard: async (n) => {
    await go('/servers'); await slim(1600);
    let low; let m = 0;
    for (const g of await p.locator('.server-group').all()) { const b = await g.boundingBox(); if (b.y + b.height > m) { m = b.y + b.height; low = g; } }
    await crop(n, p.locator('header').first(), low, 20);
  },
  'server-card': async (n) => { await go('/servers'); await crop(n, p.locator('.server-card', { hasText: 'Friday Friends' }).last(), undefined, 5); },
  players: async (n) => { await go(`/servers/${A}?tab=players`); await slim(1000); await crop(n, p.getByRole('region', { name: /^Players/ }), undefined, 6); },
  'add-player': async (n) => {
    await go(`/servers/${A}?tab=players`); await btn('Add Player').click(); await dlg().getByLabel('Factorio username').fill('lava_lamp');
    await dlg().getByRole('radio', { name: /^Whitelist/ }).click(); await p.waitForTimeout(400); await crop(n, dlg(), undefined, 0);
  },

  // World map
  world: async (n) => {
    // Factorio reveals land only for people who play, so this needs a save someone has played: see ../AGENTS.md.
    const fs = await import('node:fs');
    const save = new URL('explored.zip', import.meta.url);
    if (!fs.existsSync(save)) throw new Error('put a played save at screenshots/tools/explored.zip');
    const up = await c.request.post(`${base}/api/servers/${id('Solo')}/restore-points/upload`, {
      multipart: { file: { name: 'explored.zip', mimeType: 'application/zip', buffer: fs.readFileSync(save) }, switch: 'true', reason: 'An explored world' },
    });
    // Taken before: Solo plays it already.
    if (!up.ok() && !/already exists/.test(await up.text())) throw new Error('upload: ' + (await up.text()).slice(0, 200));
    await go('/servers'); await slim(1250);
    await p.locator('.server-card', { hasText: 'Solo' }).last().getByRole('button', { name: 'World', exact: true }).click();
    await p.locator('.world-map').waitFor({ timeout: 120e3 }); await btn('Refresh').waitFor({ timeout: 120e3 });
    // The map is as tall as the screen allows; a shorter one fits the page better.
    await p.addStyleTag({ content: '.world-map{height:700px!important}' }); await p.waitForTimeout(500);
    await btn('Show everything revealed').click(); await p.waitForTimeout(2000);
    await crop(n, btn('Back to Servers'), p.locator('.world-map'), 14);
    // Switching to the save started Solo, which the other pictures show stopped.
    await c.request.post(`${base}/api/servers/${id('Solo')}/stop`, { timeout: 60e3 });
  },

  // Creating servers
  'new-server': async (n) => { await go('/servers/new'); await slim(1100); await crop(n, p.locator('.panel').first(), undefined, 6); },
  'test-passed': async (n) => {
    await go('/servers/new'); await btn(/Quick start/).click(); await p.waitForTimeout(2000); await slim(1100);
    await p.locator('input:not([type]),input[type=text]').first().fill('Friday Friends 2'); await p.waitForTimeout(900);
    await btn('Test server').click(); await waitFor(/Your server works/);
    await crop(n, p.locator('.panel', { hasText: 'Your server works' }).last(), undefined, 6);
    await btn('Stop test').click().catch(() => {}); await p.waitForTimeout(1500); await discardDrafts();
  },
  'bring-a-save-world': async (n) => {
    const f = await c.request.get(`${base}/api/servers/${A}/saves/starting-world/download`);
    await go('/servers/new'); await btn(/Bring a save/).click(); await p.waitForTimeout(1500);
    await p.setInputFiles('input[type=file]', { name: 'our-old-world.zip', mimeType: 'application/zip', buffer: await f.body() });
    await p.getByText(/Uploaded/).first().waitFor(); await btn('Next').click(); await p.waitForTimeout(1500); await slim(1200);
    await p.locator('input:not([type]),input[type=text]').first().fill('Our old world');
    // The example save has no mods, so show the count a modded one would.
    await p.evaluate(() => { const w = document.createTreeWalker(document.body, 4); let t; while ((t = w.nextNode())) if (/^0 besides/.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace('0', '9'); });
    await crop(n, p.locator('.panel', { hasText: 'Last saved in' }).first(), undefined, 6); await discardDrafts();
  },

  // Maps and world generation
  'custom-world': async (n) => {
    await go('/servers/new'); await btn(/^Custom/).click(); await p.waitForTimeout(1500); await slim(1500); await btn('Next').click(); await p.waitForTimeout(3000);
    await p.setViewportSize({ width: 1920, height: 1700 }); await drawn();
    const w = await p.locator('.panel', { hasText: 'Map seed' }).first().boundingBox();
    const [first, last] = await Promise.all(['Nauvis', 'Fulgora'].map((q) => p.getByAltText('Map preview of ' + q).boundingBox()));
    const s = await p.getByText('Map seed').first().boundingBox();
    await p.screenshot({ path: `out/${n}.png`, clip: { x: first.x - 20, y: s.y - 34, width: w.x + w.width - first.x + 14, height: last.y + last.height + 34 - s.y + 34 } });
    await discardDrafts();
  },
  'map-sliders': async (n) => {
    await go('/servers/new'); await btn(/^Custom/).click(); await p.waitForTimeout(1500); await slim(1250); await btn('Next').click(); await p.waitForTimeout(3000);
    await text('Nauvis').last().click(); await p.waitForTimeout(1000); await p.setViewportSize({ width: 1920, height: 3200 }); await drawn();
    const w = await p.locator('.panel', { hasText: 'Map seed' }).first().boundingBox();
    const top = await text('Nauvis').last().boundingBox();
    await safe(p); await p.screenshot({ path: `out/${n}.png`, clip: { x: top.x - 40, y: top.y - 16, width: w.x + w.width - top.x + 26, height: 366 } });
    await discardDrafts();
  },
  'world-gen-presets': async (n) => { await go(`/modpacks/${pack}?tab=templates`); await slim(1100); await crop(n, panel('Built-in ('), undefined, 6); },

  // Server Templates
  templates: async (n) => { await go('/modpacks'); await p.getByText(/^Built-in \(/).click(); await slim(1740); await crop(n, p.getByRole('heading', { name: 'Server Templates' }), p.locator('.server-card').last(), 14); },
  'draft-tested': async (n) => {
    await c.request.post(`${base}/api/modpacks`, { data: { name: 'Big Mod Pack 2', description: 'The big one. Bring snacks.' } });
    const d = (await raw('/modpacks')).modpacks.find((m) => m.name === 'Big Mod Pack 2').id;
    try {
      await go('/modpacks/' + d); await slim(1100); await btn('Test mods').click(); await waitFor(/The mods work/);
      await crop(n, p.locator('.panel', { hasText: 'The mods work' }).first(), undefined, 6);
    } finally { await c.request.delete(`${base}/api/modpacks/${d}/test`); await c.request.delete(`${base}/api/modpacks/${d}`); }
  },

  // Mods
  'mod-queued': async (n) => {
    await go('/modpacks/new'); await slim(1520); await tab('Mods'); await tab('Add Mods');
    await p.getByPlaceholder(/Search the mod portal/).fill('krastorio'); await p.waitForTimeout(4000);
    await p.getByRole('button', { name: 'Queue Krastorio 2', exact: true }).click(); await p.waitForTimeout(5000);
    await dlg().getByRole('button').last().click(); await p.waitForTimeout(2000);
    await crop(n, p.locator('.panel', { hasText: 'Find mods' }).first(), undefined, 6);
  },
  'mod-updates-flag': async (n) => { await go(`/modpacks/${pack}`); await slim(900); await crop(n, p.locator('.mod-updates-flag').first(), undefined, 6); },
  'custom-mods': async (n) => {
    // A real upload into a template of its own: seed.mjs makes the mod file.
    await c.request.post(`${base}/api/modpacks`, { data: { name: 'House Rules', description: '' } });
    const d = (await raw('/modpacks')).modpacks.find((m) => m.name === 'House Rules').id;
    try {
      const fs = await import('node:fs');
      const up = await c.request.post(`${base}/api/modpacks/${d}/mods/upload`, { multipart: { file: { name: 'house-rules_1.0.0.zip', mimeType: 'application/zip', buffer: fs.readFileSync(new URL('house-rules_1.0.0.zip', import.meta.url)) } } });
      if (!up.ok()) throw new Error('upload: ' + (await up.text()).slice(0, 200));
      await go('/modpacks/' + d); await tab('Mods'); await tab(/^Custom Mods/); await slim(1100);
      await crop(n, p.locator('.panel', { hasText: 'Upload mods' }).last(), undefined, 6);
    } finally { await c.request.delete(`${base}/api/modpacks/${d}`); }
  },
  'mod-settings-button': async (n) => {
    const m = await modded(); await go(`/modpacks/${m}?tab=mods`); await slim(1200);
    // The whole list is long; the buttons and the first mods are enough.
    const list = p.locator('.panel', { hasText: 'Current mods' }).last();
    await crop(n, list, list.locator('.mod-item:visible').nth(1), 6);
  },
  'mod-settings': async (n) => {
    const m = await modded(); await go(`/modpacks/${m}/mod-settings`); await slim(1250);
    // Changed on the page only, never saved.
    await p.getByLabel('Operation mode').selectOption({ label: 'expensive' });
    await crop(n, btn(/^Back to/), p.getByRole('group', { name: 'AAI Loaders' }), 14);
  },
  'bookmarked-mods': async (n) => {
    const d = (await raw('/modpacks')).modpacks.find((m) => /^Bookmarked Mods/.test(m.name)).id;
    await answer(/\/api\/modpacks\/[^/]+\/bookmarks$/, () => ({ check: { checkedAt: new Date(Date.now() - 12 * 60e3).toISOString(), bookmarks: 14, skipped: [], unchecked: [], error: null, changes: null } }));
    await go('/modpacks/' + d); await slim(1100); await crop(n, panel('Check bookmarks now'), undefined, 6);
  },
  'built-in-mods': async (n) => { await go('/modpacks/new'); await tab('Mods'); await tab(/^Built-in Mods/); await slim(1000); await crop(n, p.locator('.panel', { hasText: 'Elevated Rails' }).first(), undefined, 6); },

  // Updates and restarts
  'factorio-version': async (n) => { await go('/modpacks/new'); await slim(1100); await crop(n, p.getByText('Factorio version', { exact: true }).last(), p.getByText('Experimental', { exact: false }).last(), 9); },
  'config-restarts': async (n) => { await go('/config'); await slim(1100); await rows(n, text('Restarts').last(), text('Advanced').last()); },
  'restart-countdown': async (n) => {
    await c.request.post(`${base}/api/restarts/${F}/countdown`); await go('/servers');
    await crop(n, p.locator('.server-card', { hasText: 'Family World' }).first(), undefined, 5);
    await c.request.post(`${base}/api/restarts/${F}/cancel`);
  },

  // Saves and timelines
  saves: async (n) => { await go(`/servers/${A}?tab=saves`); await slim(1250); await crop(n, panel('Current world'), panel('Branch settings'), 6); },
  'autosave-details': async (n) => { await go(`/servers/${A}?tab=saves`); await p.getByText(/^\s*Autosave\s+#\d+/).nth(2).click(); await p.waitForTimeout(700); await crop(n, dlg(), undefined, 0); },
  restore: async (n) => {
    await go(`/servers/${A}?tab=saves`); await p.getByText(/^\s*Autosave\s+#\d+/).nth(2).click(); await p.waitForTimeout(700); await btn('Restore…').click(); await p.waitForTimeout(700);
    await dlg().locator('input,textarea').first().fill('Trains deadlocked at the main station'); await crop(n, dlg(), undefined, 0);
  },
  'add-timeline': async (n) => { await go(`/servers/${A}?tab=saves`); await btn('Add timeline').click(); await p.waitForTimeout(700); await crop(n, dlg(), undefined, 0); },

  // Console, logs and history
  console: async (n) => {
    await go(`/servers/${A}?tab=console`); await slim(1200); const i = p.getByRole('textbox').first();
    for (const m of ['/version', '/evolution', '/seed', 'Back in five, grabbing snacks']) { await i.fill(m); await btn('Send').click(); await p.waitForTimeout(900); }
    await i.fill('/save before-the-big-rebuild');
    await crop(n, p.locator('.panel').filter({ has: p.locator('.console') }).first(), panel('Container logs'), 6);
  },
  'server-history': async (n) => { await go(`/servers/${A}?tab=history`); await slim(1100); await crop(n, p.locator('.panel').last(), undefined, 6); },

  // Server settings
  'config-players': async (n) => { await go(`/servers/${F}?tab=config`); await slim(1100); await rows(n, text('Players').last(), text('Gameplay').last()); },
  'ban-list': async (n) => {
    await answer(/\/api\/global\/banlist$/, () => ({ banlist: [{ name: 'lootgoblin', reason: 'Griefing' }, { name: 'spamlord', reason: 'Advertising in chat' }] }));
    await go('/config'); await slim(1100);
    await rows(n, text('Ban list').last(), text('Restarts').last());
  },

  // Networking
  'dns-domain': async (n) => {
    await answer(/\/api\/global\/dns$/, (d) => { Object.assign(d.dns ?? d.settings ?? d, { enabled: true, active: true, configured: true, baseDomain: 'example.com', hostRecordName: 'factorio-stack-manager.example.com', cloudflareZoneId: '0123456789abcdef0123456789abcdef', cloudflareZoneName: 'example.com', hasToken: true }); });
    await settings('dns', 1000); await crop(n, p.getByText('Server domain').first(), p.getByText('via SRV').first(), 18);
  },

  // Managing FSM
  'api-keys': async (n) => {
    const at = (d) => new Date(Date.now() - d * 864e5).toISOString();
    await answer(/\/api\/system\/api-keys$/, () => ({ keys: [{ id: '5c1d7b52-0000-4000-8000-000000000001', name: 'Discord bot', access: 'write', createdAt: at(12) }, { id: '9e40aa17-0000-4000-8000-000000000002', name: 'Status page', access: 'read', createdAt: at(40) }] }));
    await settings('api-keys', 1100); await crop(n, p.locator('.panel').first(), undefined, 6);
  },
  'notification-history': async (n) => {
    const at = (m) => new Date(Date.now() - m * 60e3).toISOString();
    const said = [['success', 'Saved as before-aquilo', 4], ['success', 'Friday Friends restarted', 26], ['error', 'DNS sync finished with errors', 95], ['success', 'DNS records synced', 97], ['success', 'Template cloned', 190]];
    await answer(/\/api\/system\/notifications$/, (d) => ({ notifications: said.map(([kind, message, m], i) => ({ ...(d.notifications[0] ?? {}), id: String(100 - i), kind, message, by: 'Admin', at: at(m) })) }));
    await settings('notifications', 1100); await p.getByText('Notification History', { exact: true }).first().click(); await p.waitForTimeout(700);
    await crop(n, p.locator('.panel').last(), undefined, 6);
  },
  'fsm-logs': async (n) => { await settings('logs', 1200); await crop(n, panel('Debug logging'), panel('Active log'), 6); },
  schedules: async (n) => { await settings('advanced', 1100); await rows(n, text('Schedules').last(), text('Public IP').last()); },
};

const unknown = only.filter((n) => !PICTURES[n]);
if (unknown.length) throw new Error(`No picture called ${unknown.join(', ')}. There are: ${Object.keys(PICTURES).join(', ')}`);
await discardDrafts();
for (const [name, take] of Object.entries(PICTURES)) if (!only.length || only.includes(name)) await part(name, () => take(name));
await x.done();
