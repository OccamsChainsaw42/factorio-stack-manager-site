import {stage,base} from './stage.mjs';const x=await stage();const {p,c,go,full,crop,panel,btn,part,dlg,raw}=x;
await c.route(/\/api\/global\/dns$/,async r=>{if(r.request().method()!=='GET')return r.continue();const res=await r.fetch();const d=await res.json();const s=d.dns??d.settings??d;Object.assign(s,{enabled:true,baseDomain:'example.com',hostRecordName:'factorio-stack-manager.example.com',cloudflareZoneId:'0123456789abcdef0123456789abcdef',cloudflareZoneName:'example.com',hasToken:true,configured:true});await r.fulfill({response:res,json:d})});
await part('dnson',async()=>{await go('/settings#settings/dns');await p.waitForTimeout(800);await full('settings-dns-on');await crop('settings-dns-on',p.locator('.panel').first())});
await part('start',async()=>{await go('/servers/new');await full('new-server');await crop('new-server',p.locator('.panel').first())});
await part('quick',async()=>{await btn(/Quick start/).click();await p.waitForTimeout(2500);await p.locator('input:not([type]),input[type=text]').first().fill('Blueprint World 2');await p.waitForTimeout(900);await full('quick-start');await crop('quick-start',p.locator('.panel').first(),p.locator('.panel').last());
 await btn('Test server').click();await p.waitForTimeout(1500);await full('quick-start-testing');for(let i=0;i<50;i++){if(/Your server works|passed its test/.test(await p.innerText('body')))break;await p.waitForTimeout(1000)}await p.waitForTimeout(600);await full('quick-start-tested');await crop('test-passed',p.locator('.panel',{hasText:'Your server works'}).last())});
await part('custom',async()=>{await go('/servers/new');await btn(/^Custom/).click();await p.waitForTimeout(1500);await full('custom-template');await btn('Next').click();await p.waitForTimeout(2000);
 for(let i=0;i<45;i++){if(!/Drawing…/.test(await p.innerText('body'))&&i>3)break;await p.waitForTimeout(1000)}await p.waitForTimeout(1200);await full('custom-world');
 await crop('custom-world',p.locator('.panel').first(),p.locator('.panel').last());
 for(const n of ['Vulcanus','Gleba','Fulgora']){await p.getByRole('button',{name:n}).or(p.getByRole('tab',{name:n})).first().click().catch(()=>{});await p.waitForTimeout(3500);await full('custom-world-'+n.toLowerCase())}
 });
await x.done();
