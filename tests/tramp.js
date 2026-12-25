await start();const go=(m,x,y,d)=>ev(a=>{UI.length=0;G.min=600;P.lock=0;enter(a[0],[a[1],a[2],a[3]],a[3])},[m,x,y,d]);
const st=()=>ev(()=>({m:M.id,x:P.x/16,y:P.y/16,ok:canStand(P.x,P.y),l:P.lock,t:!!P.tramp}));
await go('campus',86,22,1);await run(.5);await p.screenshot({path:'/tmp/look_t1.png'});await ev(()=>{const w=M.warps.find(w=>w.to==='tent');goWarp(w)});await run(1.5);console.log(JSON.stringify(await st()));
for(const x of[8,13]){await go('tent',5,x,2);await run(1);await ev(()=>doAction());await run(.35);await p.screenshot({path:'/tmp/look_t'+x+'.png'});await run(5);console.log(JSON.stringify(await st()))}
await ev(()=>goWarp(M.warps[0]));await run(1.5);console.log(JSON.stringify(await st()));
await ev(()=>{G.map='tent';openUI('menu');UI[UI.length-1].tab='map'});await run(.3);
