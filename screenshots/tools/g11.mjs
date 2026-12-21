import {stage,base} from './stage.mjs';const x=await stage();const {p,go,full,crop,part}=x;
await part('dash',async()=>{await go('/servers');for(let i=0;i<70&&/\d+ running/.test(await p.locator('header').innerText().then(t=>t.split('crash looping')[1]??''));i++)await p.waitForTimeout(1500);await full('dashboard');
 const g=await p.locator('.server-group').all();let low=g[0],m=0;for(const q of g){const b=await q.boundingBox();if(b.y+b.height>m){m=b.y+b.height;low=q}}await crop('dashboard',p.locator('header').first(),low,28);await crop('server-card',p.locator('.server-card',{hasText:'Friday Friends'}).last(),undefined,5)});
await x.done();
