// 별자리 15개를 진짜 마우스(터치)로 이어 본다. 옛 물건 캐기와 전시장, 솔이 편지도 본다
await start({money:500});let bad=[];await ev(()=>{G.wx=0;G.min=1230});
for(let s=0;s<4;s++){await ev(s=>{G.season=s;UI.length=0;enter('farm',[42,16],1);step(.03);UI.length=0;doAct({t:'stars'})},s);await run(.1);
 const L=await ev(()=>starNow().map(s=>s.k));for(const k of L){const done=await ev(k=>!!G.star[k],k);if(done)continue;await ev(k=>skySet(UI[0],STARS.find(s=>s.k===k)),k);await run(.1);
  const E=await ev(()=>{const u=UI[0],b=u.c.e;return b.map(e=>e.slice())});const pos=async i=>ev(i=>{step(.02);const u=UI[0],h=HOT.filter(h=>!h.inv&&!h.esc&&h.w===18&&h.h===18);const q=h[i];return q?[(q.x+9)*U/(devicePixelRatio||1),(q.y+9)*U/(devicePixelRatio||1)]:null},i).catch(e=>null);
  for(const e of E){for(const i of e){const a=await ev(()=>UI[0].a);if(a===i)continue;const P=await pos(i);if(!P){bad.push(k+' nopos');break}await p.mouse.click(P[0],P[1]);await run(.04)}}
  const r=await ev(k=>[!!G.star[k],UI[0].miss,UI[0].done>0],k);if(!r[0])bad.push(k+JSON.stringify(r));await run(.3)}await shot('k'+s)}
console.log('bad',bad.join(' '),await ev(()=>starN()+' '+G.flags.starall));
await run(2);await shot('k4');
await ev(()=>{UI.length=0;G.relic={};RELIC.slice(0,11).forEach((r,i)=>G.relic[r.k]=[0,i+1]);doAct({t:'museum'})});await run(.5);await shot('k5');
await ev(()=>{UI.length=0;G.mail=[];G.season=1;G.day=3;G.solv=[];solMail();openUI('mail')});await run(.5);await shot('k6');console.log(await ev(()=>JSON.stringify(G.mail).slice(0,200)));
