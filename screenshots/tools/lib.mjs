import { chromium } from 'playwright';
export const base='http://127.0.0.1:34395';
const priv=/^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\./;
const v4=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
export const mask=s=>s.replaceAll(process.env.FSM_DATA_DIR,'/opt/factorio-tools-manager').replace(v4,m=>m==='127.0.0.1'?m:priv.test(m)?'192.168.1.50':'203.0.113.10');
/** Throws if any address other than the made-up ones is on the page. */
export async function safe(p){const t=await p.evaluate(()=>document.body.innerText+[...document.querySelectorAll('input')].map(i=>i.value).join(' ')+' '+[...document.querySelectorAll('[title],[aria-label],[href]')].map(e=>[e.title,e.getAttribute('aria-label'),e.getAttribute('href')].join(' ')).join(' '));const bad=[...new Set(t.match(v4)||[])].filter(x=>!['203.0.113.10','192.168.1.50','127.0.0.1'].includes(x));if(bad.length||new RegExp(process.env.HIDE_NAME,'i').test(t))throw new Error('address on page')}
export async function open(opts={}){
  const b=await chromium.launch();const c=await b.newContext({viewport:{width:1100,height:760},deviceScaleFactor:2,colorScheme:'dark',...opts});
  const r=await c.request.post(base+'/api/auth/login',{data:{password:process.env.ADMIN_PASSWORD}});if(!r.ok())throw new Error('login');
  // The real public IP and this PC's LAN addresses never reach the page.
  await c.route('**/api/**',async route=>{if(route.request().method()!=='GET'||/stream|download/.test(route.request().url()))return route.continue();try{const res=await route.fetch();let t=await res.body();const ct=res.headers()['content-type']||'';if(/json/.test(ct)){let s=t.toString();t=mask(s)}await route.fulfill({response:res,body:t})}catch{await route.abort().catch(()=>{})}});
  const p=await c.newPage();return{b,c,p};
}
