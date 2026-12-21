// Deletes every server in the throwaway FSM, so their containers go too.
import { open, base } from './lib.mjs';
const { b, c } = await open();
const get = async (u) => (await c.request.get(`${base}/api${u}`)).json();
for (const s of (await get('/servers/draft')).drafts ?? []) await c.request.delete(`${base}/api/servers/draft/${s.id}`);
for (const s of (await get('/servers')).servers) console.log('deleted', s.name, (await c.request.delete(`${base}/api/servers/${s.id}`)).status());
await b.close();
