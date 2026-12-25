await start();
const st=()=>ev(()=>({m:M.id,x:+(P.x/16).toFixed(2),y:+(P.y/16).toFixed(2),ok:canStand(P.x,P.y),l:!!P.lock,sl:!!P.slide}));
const go=(id,x,y,d)=>ev(([id,x,y,d])=>{UI.length=0;P.lock=0;P.slide=null;G.min=600;enter(id,[x,y,d],d)},[id,x,y,d]);
for(const k of['science','care','g6','g1']){const a=await ev(k=>getMap('school').R[k][0],k);await go('school',a+1,16,0);await run(.3);await ev(()=>doAction());await run(.5);await p.screenshot({path:'/tmp/sl_'+k+'.png'});await run(3);console.log(k,JSON.stringify(await st()))}
await go('school',29,10,2);await ev(()=>doAction());await run(4);console.log('loft',JSON.stringify(await st()));
for(const s of['sd_w','sd_e']){const w=await ev(s=>{const w=getMap('campus').warps.find(w=>w.tx===s||w.sp===s||JSON.stringify(w).includes(s));return w},s);console.log(JSON.stringify(w));await go('campus',w.x,w.y+1,2);await ev(()=>{IN.k=IN.k||{}});await ev(w=>goWarp(w),w);await run(2);console.log(s,JSON.stringify(await st()));const v=await ev(s=>getMap('school').warps.find(w=>JSON.stringify(w).includes(s)),s);await ev(w=>{P.lock=0;goWarp(w)},v);await run(2);console.log(' back',JSON.stringify(await st()))}
console.log(await ev(()=>{const m=getMap('school');return [[17,13],[20,13],[22,12],[24,13],[34,9],[34,10],[36,10],[36,11],[37,9],[37,10],[39,9],[39,10],[40,10],[40,11],[41,12],[71,8],[72,7]].filter(([x,y])=>m.sol[y*m.w+x]).join(' | ')}));
