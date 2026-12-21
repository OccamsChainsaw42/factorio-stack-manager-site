import {stage,base} from './stage.mjs';const x=await stage();const {p,c,go,full,crop,panel,btn,part,dlg,raw,id}=x;
await c.route(/\/api\/global\/dns$/,async r=>{if(r.request().method()!=='GET')return r.continue();const res=await r.fetch();const d=await res.json();const s=d.dns??d.settings??d;Object.assign(s,{enabled:true,active:true,baseDomain:'example.com',hostRecordName:'factorio-stack-manager.example.com',cloudflareZoneId:'0123456789abcdef0123456789abcdef',cloudflareZoneName:'example.com',hasToken:true,configured:true});await r.fulfill({response:res,json:d})});
await part('dnson',async()=>{await go('/settings#settings/dns');await p.waitForTimeout(800);await full('settings-dns-on');await crop('settings-dns-on',p.locator('.panel').first())});
await part('world',async()=>{await go('/servers/new');await btn(/^Custom/).click();await p.waitForTimeout(1500);await btn('Next').click();await p.waitForTimeout(3000);await p.setViewportSize({width:1920,height:1700});
 for(let i=0;i<60;i++){if(!/Drawing…/.test(await p.innerText('body')))break;await p.waitForTimeout(1000)}await p.waitForTimeout(1500);
 const w=p.locator('.panel',{hasText:'Map seed'}).first();await crop('custom-world',w);
 const im=p.locator('.panel img');console.log('previews',await im.count());
 const boxes=await im.evaluateAll(l=>l.map(i=>{const r=i.getBoundingClientRect();return[Math.round(r.x),Math.round(r.y),Math.round(r.width),i.alt]}));console.log(JSON.stringify(boxes));
 // The pictures themselves, as FSM drew them.
 const fs=await import('node:fs');const srcs=await im.evaluateAll(async l=>Promise.all(l.map(async i=>{const b=await (await fetch(i.src)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})})));
 const names=['nauvis','vulcanus','gleba','fulgora','aquilo'];srcs.forEach((s,k)=>names[k]&&fs.writeFileSync(`lib/planet-${names[k]}.png`,Buffer.from(s.split(',')[1],'base64')));
 await p.getByText('Nauvis',{exact:true}).last().click();await p.waitForTimeout(1000);await crop('custom-world-sliders',w)});
await x.done();
