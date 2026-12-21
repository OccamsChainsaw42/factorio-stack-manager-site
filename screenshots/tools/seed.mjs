const base='http://127.0.0.1:34395/api';const sleep=ms=>new Promise(r=>setTimeout(r,ms));let cookie='';
const call=async(m,p,b,q)=>{const r=await fetch(base+p,{method:m,headers:{cookie,...(b?{'content-type':'application/json'}:{})},body:b?JSON.stringify(b):undefined});if(p==='/auth/login')cookie=r.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');let j;try{j=await r.json()}catch{}if(!r.ok&&!q)console.log(m,p,r.status,JSON.stringify(j).slice(0,200));return {ok:r.ok,...j}};
await call('POST','/auth/login',{password:process.env.ADMIN_PASSWORD});
const packs=async()=>(await call('GET','/modpacks')).modpacks;
const id=async n=>(await packs()).find(p=>p.name===n).id;
const SA=await id('Space Age (Stable)'),BG=await id('Base Game (Stable)');
const mk=async(name,t)=>{const i=(await call('POST','/servers/draft',{source:'generate',name})).draft.id;for(let k=0;k<40;k++){if((await call('PUT',`/servers/draft/${i}/template`,{templateId:t},1)).ok)break;await sleep(3000)}return (await call('POST',`/servers/draft/${i}/finalize`,{start:false})).server.id};
const up=async s=>{await call('POST',`/servers/${s}/start`);for(let i=0;i<40;i++){if((await call('POST',`/servers/${s}/rcon`,{command:'/version'},1)).ok)return;await sleep(1500)}};
const A=await mk('Friday Friends',SA),S=await mk('Solo',SA),B=await mk('Blueprint World',SA),K=await mk('Family World',BG);
await call('POST','/modpacks',{name:'Big Mod Pack',description:'The big one. Bring snacks.'});const M=await id('Big Mod Pack');
await call('POST',`/modpacks/${M}/test`,{});for(let i=0;i<40;i++){await sleep(2000);if((await call('POST',`/modpacks/${M}/test/approve`,{},1)).ok)break}
for(let i=0;i<10;i++){await sleep(1500);if((await call('POST',`/modpacks/${M}/publish`,{note:'First version'},1)).ok)break}
const R=await mk('Modded Run',M);
await call('PATCH',`/servers/${A}/settings`,{settings:{autosave_interval:1,auto_pause:false},fields:['autosave_interval','auto_pause']});
for(const s of [A,B,R,K])await up(s);
const view=()=>call('GET',`/servers/${A}/restore-points`);const autos=async n=>{for(let i=0;i<90;i++){const v=await view();if(v.autosaves.filter(a=>a.available&&a.runId===v.currentRun).length>=n)return v;await sleep(4000)}return view()};
console.log('IDS',A,S,B,K,R,'pack',M);
let v=await autos(3);await call('PATCH',`/servers/${A}/trees/${v.currentTree}`,{name:'Main world'});await call('PATCH',`/servers/${A}/runs/${v.currentRun}`,{name:'First rocket'});
await call('POST',`/servers/${A}/saves/capture`,{name:'before-aquilo'});await call('PATCH',`/servers/${A}/restore-points/before-aquilo`,{note:'Everything running, power stable'});
v=await view();const a=v.autosaves.filter(x=>x.available).sort((x,y)=>x.serial-y.serial)[1];await call('PUT',`/servers/${A}/history/${a.serial}/pinned`,{pinned:true});
await call('POST',`/servers/${A}/restore`,{point:{serial:a.serial},reason:'Biters took the north wall',expected:{tree:v.currentTree,run:v.currentRun}});await up(A);
v=await autos(4);await call('PATCH',`/servers/${A}/runs/${v.currentRun}`,{name:'Stronger walls'});await call('POST',`/servers/${A}/saves/capture`,{name:'fusion-online'});
console.log('SEEDED');
