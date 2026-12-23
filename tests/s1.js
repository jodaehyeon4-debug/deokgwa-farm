let n=0;const F=async()=>{await shot('f'+String(n++).padStart(2,'0'))};
await run(1);await F();await start();await run(.6);await F();
await ev(()=>{window._dw=drawWorld;window.S=(s,d)=>{for(let i=0;i<s/(d||.033);i++)step(d||.033)};window.go=(x,y,act)=>{gotoTile(x,y,act);let n=0;while((P.auto||fadeCb||P.lock)&&n++<1500)step(.033);S(.3)};window.act=()=>{IN.mact=0;doAction();S(.45)};window.adv=()=>{const u=UI[UI.length-1];if(!u)return 0;if(u.k==='talk'){if(u.q){step(.033);HOT.find(h=>!h.inv).fn()}else{u.c=999;step(.033);nextTalk(u);if(UI.length&&UI[UI.length-1].k==='talk')UI[UI.length-1].c=999}}else{step(.033);const h=HOT.find(h=>h.esc);h?h.fn():UI.pop()}step(.033);return 1}});
const all=async(m)=>{let k=0;while(k++<40){await F();if(!await ev(()=>adv()))break}};
await ev(()=>go(13,8,1));await all();
await ev(()=>go(6,13));await run(1);await F();await ev(()=>go(4,19));await F();
await ev(()=>{for(const x of[4,5,6]){go(x,19);P.dir=2;G.sel=0;act();G.sel=G.inv.findIndex(s=>s&&s.k==='s_potato');act();G.sel=1;act()}});await F();
console.log(JSON.stringify(await ev(()=>[G.min,G.q,Object.keys(CROPS).map(k=>k+CROPS[k].g.reduce((a,b)=>a+b)+'x'+CROPS[k].p).join()])));
await ev(()=>{enter('home',[4,8],0)});await run(.5);await ev(()=>doAct({t:'bed'}));await run(.3);await F();await ev(()=>{const u=UI[UI.length-1];console.log('#',u&&u.k)});await ev(()=>{HOT.find(h=>!h.inv).fn()});for(let i=0;i<5;i++){await run(.8);await F()}console.log(n);
