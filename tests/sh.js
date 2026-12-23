await p.evaluate(()=>{window.requestAnimationFrame=()=>0});await start();await run(.5);
const n=await ev(()=>{G.vb=G.vb||{};const L=vpages();for(const e of L)G.vb[e[0]]=1;for(const k in G.npc)G.npc[k].met=1;G.flags.book=1;UI.length=0;openUI('vbook');return L.map(e=>[e[0],JSON.stringify(e).length])});
console.log(JSON.stringify(n));
for(const i of [0,4,8,14,20,26,32]){await ev(i=>{UI[UI.length-1].i=i},i);await shot('sh'+i)}
await ev(()=>{UI.length=0;openUI('talk',{L:EV.find(e=>e.id==='seokyeong6').s.filter(q=>q[2]&&q[2].startsWith&&q[2].startsWith('제 발표')),i:0,c:999})});await shot('sha');
await ev(()=>{UI.length=0;openUI('talk',{L:EV.find(e=>e.id==='be').s.filter(q=>q[0]==='q'),i:0,c:999})});await shot('shb');
await ev(()=>{UI.length=0;openUI('talk',{L:EV.find(e=>e.id==='seokyeong6').s.filter(q=>typeof q[2]==='string'&&q[2].startsWith('제 발표')),i:0,c:999});UI[0].c=999});await shot('sha');
await ev(()=>{UI.length=0;const c=CHAP[5];openUI('talk',{L:[['black',c[2]]],i:0,c:999});UI[0].c=999});await shot('sh0');
