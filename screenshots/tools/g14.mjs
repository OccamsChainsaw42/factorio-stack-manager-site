// The pictures the site uses: the same screens with FSM's page kept narrower, so the text is readable in a column.
import {stage,base} from './stage.mjs';const x=await stage();const {p,c,go,crop,panel,btn,part,dlg,id,pack}=x;const A=id('Friday Friends');
const slim=async w=>{await p.addStyleTag({content:`body{max-width:${w}px!important;margin:0!important}`});await p.waitForTimeout(700)};
await c.route(/\/api\/global\/dns$/,async r=>{const res=await r.fetch();const d=await res.json();const s=d.dns??d.settings??d;Object.assign(s,{enabled:true,active:true,configured:true,baseDomain:'example.com',hostRecordName:'factorio-stack-manager.example.com',cloudflareZoneId:'0123456789abcdef0123456789abcdef',cloudflareZoneName:'example.com',hasToken:true});await r.fulfill({response:res,json:d})});
await part('templates',async()=>{await go('/modpacks');await p.getByText(/^Built-in \(/).click();await slim(1740);await crop('site-templates',p.getByRole('heading',{name:'Server Templates'}),p.locator('.server-card').last(),14)});
await x.done();
