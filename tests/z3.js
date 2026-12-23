const F=(process.env.F||'4,5,6,7,8,9').split(',').map(Number);
const SP={4:['forest',[30,33]],5:['village',[50,43]],6:['campus',[46,38]],7:['village',[50,43]],8:['campus',[46,38]],9:['village',[52,48]]};
for(const i of F){const f=await ev(i=>{const f=FEST.find(f=>f.i===i);return[f.s,f.d,f.t[0]]},i);await start({season:f[0],day:f[1],money:500});
await ev(([i,h,m,s])=>{G.min=h*60+30;for(const k in G.npc)G.npc[k].met=1;resetNPC();UI.length=0;enter(m,[...s,2],0);resetNPC()},[i,f[2],...SP[i]]);await run(1.6);await shot('f'+i+'a');await run(2.5);
await ev(()=>{let n=0;while(UI.length&&UI[0].k==='talk'&&n++<60){const u=UI[UI.length-1];if(u.q){step(.03);HOT.filter(h=>!h.inv)[0].fn()}else{u.c=9999;nextTalk(u)}step(.03)}});await run(1.2);await shot('f'+i+'b');
if(i===5||i===6){for(let k=0;k<90;k++){await ev(i=>{const u=UI[UI.length-1];if(!u)return;if(i===5&&Math.sin(u.p)<-.9||i===6&&(()=>{const m=u.m<.5?u.m*2:2-u.m*2;return m>.65&&m<.75})()){const h=HOT.filter(h=>!h.inv&&!h.esc);const b=h[h.length-1];if(b&&!u.end)b.fn()}},i);await run(.16)}await shot('f'+i+'c')}
if(i===4){await run(3);await shot('f4c');console.log(await ev(()=>JSON.stringify(HUNT)))}
if(i===7||i===8){await ev(i=>{const u=UI[0];if(!u)return;if(i===7){u.s=3;u.c=1}else{u.v=[3,0,0,1,3];u.cv=null}},i);await run(.2);await shot('f'+i+'c')}
}
if(F.includes(9)){await ev(()=>{DALJIP=T0-10;G.min=1200});await run(1);await shot('f9c');}
