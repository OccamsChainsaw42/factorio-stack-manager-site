import {stage,base} from './stage.mjs';const x=await stage({flags:{updates:true}});const {p,c,go,full,crop,panel,btn,part,dlg,id}=x;
await part('dash',async()=>{await go('/servers');await full('dashboard');await crop('dashboard',p.locator('header').first(),p.locator('.server-group').last(),28)});
await part('summary',async()=>{await go(`/servers/${id('Friday Friends')}`);await crop('server-page-top',p.getByRole('heading',{name:'Friday Friends'}).locator('xpath=ancestor::*[contains(@class,"panel") or contains(@class,"card")][1]'))});
await part('restarts',async()=>{await go('/config');const a=p.getByText('Auto-restart on settings change').first(),z=p.getByText('Auto-restart for game updates').first();await crop('config-restarts',p.locator('*:has(> *:text-is("Restarts"))').last(),z,14).catch(()=>{});});
await x.done();
