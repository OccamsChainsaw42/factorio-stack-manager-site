// The demo FSM with example data on top of its real answers: players, hours played, DNS names, mods.
import { open, base, mask, safe } from './lib.mjs';
import fs from 'node:fs';
export { base, safe };
export const MODS=JSON.parse(fs.readFileSync(new URL('mods.json',import.meta.url),'utf8'));
const sub={'Friday Friends':'friends','Solo':'solo','Blueprint World':'blueprints','Family World':'family','Modded Run':'modded'};
const who={'Friday Friends':['mira','oskar_b','trainwreck'],'Family World':['dad','june'],'Modded Run':['mira'],'Blueprint World':[]};
const hours={'Friday Friends':17.4,'Solo':18.2,'Blueprint World':9.7,'Family World':22.5,'Modded Run':21.6};
const disk={'Friday Friends':1.31e9,'Solo':4.1e8,'Blueprint World':9.6e7,'Family World':3.2e8,'Modded Run':2.05e9};
const upH={'Friday Friends':14,'Blueprint World':126,'Family World':5.2,'Modded Run':29};
// Who has joined, last online (hours ago; 0 is online now) and what they are, for the Players tab.
const own={from:'server'},all={from:'global'};
const joined=[
 {name:'mira',h:0,admin:own,whitelisted:own},{name:'oskar_b',h:0,whitelisted:own},{name:'trainwreck',h:0,whitelisted:own},
 {name:'fern',h:20,admin:all,whitelisted:own},{name:'beltweaver',h:3,whitelisted:own},{name:'coalminer_joe',h:51,whitelisted:own},
 {name:'pixelpump',h:120,whitelisted:own},{name:'biterbait',h:75,banned:{reason:'Blew up the main bus',source:own,waiting:false}},
 {name:'lootgoblin',joined:false,banned:{reason:'Griefing',source:all,waiting:false}},
];
const ago=h=>new Date(Date.now()-h*3600e3).toISOString();
export async function stage(o={}){
 const s=await open({viewport:{width:1920,height:1080},...o});const {c,p}=s;p.setDefaultTimeout(9000);
 const raw=async u=>(await c.request.get(base+'/api'+u)).json();
 const servers=(await raw('/servers')).servers;const id=n=>servers.find(x=>x.name===n)?.id;const name=i=>servers.find(x=>x.id===i)?.name;
 const pack=(await raw('/modpacks')).modpacks.find(m=>m.name==='Big Mod Pack')?.id;
 const flags={dns:true,updates:true,account:true,mods:true,...o.flags};
 const on=(re,fn)=>c.route(re,async r=>{if(r.request().method()!=='GET')return r.continue();try{const res=await r.fetch();if(!/json/.test(res.headers()['content-type']||''))return r.fulfill({response:res});const d=JSON.parse(mask(await res.text()));fn(d,new URL(r.request().url()));await r.fulfill({response:res,json:d})}catch{await r.abort().catch(()=>{})}});
 await on(/\/api\/system\/status$/,d=>{if(flags.dns)d.dns={enabled:true,baseDomain:'example.com',hostRecord:'factorio-stack-manager.example.com'};d.ports.game.range=[34197,34297];if(flags.updates)d.templatesWaiting=1;d.lan={hostNetwork:true,addresses:['192.168.1.50']}});
 await on(/\/api\/servers(\/[0-9a-f]{8})?(\?.*)?$/,d=>{for(const x of d.servers??[d.server??d]){const n=x?.name;if(!sub[n])continue;if(flags.dns){x.subdomain=sub[n];x.connectHost=sub[n]+'.example.com'}x.gamePort=34197+Object.keys(sub).indexOf(n);x.playTime={seconds:hours[n]*3600,at:ago(.05)};x.diskBytes=disk[n];x.hasFactorioCredentials=true;if(n==='Friday Friends')x.hasPassword=true;if(n==='Friday Friends')x.whitelistCount=joined.filter(j=>j.whitelisted).length;if(n==='Solo')x.playersJoined=1;if(n==='Family World')x.whitelistCount=4}});
 await on(/\/api\/servers\/[0-9a-f]{8}\/status$/,(d,u)=>{const n=name(d.id);if(d.running&&who[n]!==undefined){d.players={count:who[n].length,names:who[n]};delete d.playersError;d.startedAt=ago(upH[n])}});
 await on(/\/api\/servers\/[0-9a-f]{8}\/players$/,(d,u)=>{if(name(u.pathname.split('/')[3])!=='Friday Friends')return;Object.assign(d,{running:true,at:ago(0),error:null,whitelistCount:joined.filter(j=>j.whitelisted).length,hasPassword:true,
   players:joined.map(({name,h,joined=true,admin=null,whitelisted=null,banned=null})=>({name,joined,online:h===0,lastOnline:h===undefined?null:ago(h),admin,whitelisted,banned})).sort((a,b)=>a.name.localeCompare(b.name))})});
 const fakeMods=MODS.map(m=>({name:m.name,enabled:true,version:null}));const ups=MODS.filter(m=>m.to).map(m=>({name:m.name,from:m.from,to:m.to}));
 const doPack=x=>{if(!flags.mods||x.id!==pack&&x.draftOf!==pack)return;x.modCount=MODS.length;if(flags.updates&&x.id===pack)x.modUpdates={checkedAt:ago(.2),updates:ups}};
 await on(/\/api\/modpacks(\?.*)?$/,d=>d.modpacks.forEach(doPack));
 await on(/\/api\/modpacks\/[0-9a-f]{8}$/,d=>{doPack(d.pack);if(flags.mods&&(d.pack.id===pack||d.pack.draftOf===pack))d.mods=fakeMods});
 await on(/\/api\/modpacks\/[0-9a-f]{8}\/downloads$/,(d,u)=>{if(flags.mods&&(u.pathname.includes(pack)||flags.draftPack)){d.done=d.total=MODS.length;d.ready=true;d.mods=MODS.map(m=>({name:m.name,state:'downloaded',version:flags.newer?(m.to??m.from):m.from,size:m.size,file:true,needs:[]}))}});
 await on(/\/api\/modpacks\/[0-9a-f]{8}\/mod-updates$/,d=>{d.updates=ups;d.unchecked=[];d.notDownloaded=[]});
 await on(/\/api\/global\/factorio$/,d=>{if(flags.account){const f=d.factorio??d;for(const k of Object.keys(f)){if(typeof f[k]==='boolean')f[k]=true;else if(/user/i.test(k))f[k]='mira'}}});
 // A long-running world: ten minutes between autosaves instead of one.
 await on(/\/api\/servers\/[0-9a-f]{8}\/restore-points$/,d=>{if(!d.autosaves?.length)return;const max=Math.max(...d.autosaves.map(a=>a.serial));const h=s=>(max-s)/6;const tick=s=>Math.round((17.4-h(s))*216000);
   for(const a of d.autosaves){for(const k of ['at','createdAt','modifiedAt'])if(a[k])a[k]=ago(h(a.serial)+.03);a.ticks=tick(a.serial);a.sizeBytes=24.6e6-h(a.serial)*2e5}
   for(const q of d.points){const s=q.after??0;for(const k of ['at','modifiedAt'])q[k]=ago(h(s)+(q.kind==='starting'?30:.02));q.ticks=q.kind==='starting'?0:tick(s);q.sizeBytes=q.kind==='starting'?8.3e5:24.1e6}
   for(const r of d.runs){r.startedAt=ago(r.sourceSerial?h(r.sourceSerial)-.02:30)}
   if(d.world){d.world.modifiedAt=ago(h(max)+.03);d.world.ticks=tick(max);d.world.sizeBytes=24.6e6}d.diskBytes=1.31e9;d.trees.forEach(t=>{t.createdAt=ago(30)})});
 const lib=(n)=>`out/${n}.png`;const taken=[];
 const calm=()=>p.addStyleTag({content:'.toast,.toasts{display:none!important}*{caret-color:transparent!important}'}).catch(()=>{});
 const go=async(u,keep)=>{await p.goto(base+u);await p.waitForTimeout(2200);if(!keep)for(const g of await p.getByRole('button',{name:'Got it'}).all())await g.click().catch(()=>{});await calm();await p.waitForTimeout(400)};
 const clean=()=>p.evaluate(name=>{const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const v=n.nodeValue.replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,m=>['192.168.1.50','127.0.0.1'].includes(m)?m:'203.0.113.10').replace(new RegExp(name,'gi'),'player');if(v!==n.nodeValue)n.nodeValue=v}},process.env.HIDE_NAME);
 const full=async n=>{await p.mouse.move(0,0);await clean();await safe(p);await p.screenshot({path:lib('full-'+n)});taken.push('full-'+n)};
 // One picture from the top of `a` to the bottom of `b`; the screen grows if it runs off the bottom.
 const crop=async(n,a,z=a,pad=14)=>{await p.mouse.move(0,0);let f=await a.boundingBox(),t=await z.boundingBox();const need=t.y+t.height+pad+4+await p.evaluate(()=>scrollY);if(need>1080){await p.evaluate(()=>scrollTo(0,0));await p.setViewportSize({width:1920,height:Math.ceil(need)});await p.waitForTimeout(500);f=await a.boundingBox();t=await z.boundingBox()}
  await clean();await safe(p);const x=Math.max(0,Math.min(f.x,t.x)-pad),y=Math.max(0,f.y-pad);await p.screenshot({path:lib(n),clip:{x,y,width:Math.min(1920-x,Math.max(f.x+f.width,t.x+t.width)+pad-x),height:t.y+t.height+pad-y}});await p.setViewportSize({width:1920,height:1080});taken.push(n)};
 const panel=t=>p.locator('.panel',{hasText:t}).last();const dlg=()=>p.locator('[role=dialog],[role=alertdialog]').last();
 const btn=n=>p.getByRole('button',{name:n}).first();
 // One failed picture doesn't stop the rest.
 const part=async(n,fn)=>{try{await fn()}catch(e){console.log('FAILED',n,e.message.split('\n')[0]);await p.screenshot({path:'out/failed-'+n+'.png'}).catch(()=>{})}await p.setViewportSize({width:1920,height:1080})};
 return {...s,raw,id,pack,go,full,crop,panel,dlg,btn,part,flags,done:async()=>{console.log('taken',taken.join(' '));await s.b.close()}};
}
