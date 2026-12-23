await start();await ev(()=>{window.S=(s)=>{for(let i=0;i<s*30;i++)step(.033)};window.C=()=>{closeUI();UI.length=0};S(.5)});
await ev(()=>{digN=0;G.dig={farm:{'30,18':1,'32,18':1}};enter('farm',[30,17],0);P.dir=0;G.sel=G.inv.findIndex(s=>s&&s.k==='t_hoe');S(.5)});await shot('x0');
await ev(()=>{doAction();S(1.4)});await shot('x1');
await ev(()=>{C();RELIC.forEach((r,i)=>{if(i<12)G.relic[r.k]=[0,1]});enter('school','lib',2);S(.4);openUI('museum');UI[0].sel='clapper';S(.2)});await shot('x2');
await ev(()=>{C();G.min=1260;enter('farm',[42,15],2);S(1);doAction();S(.4)});await shot('x3');
await ev(()=>{const u=UI[UI.length-1];u.c.e.forEach((e,i)=>u.on[i]=1);G.star[u.c.k]=1;S(.3)});await shot('x4');
await ev(()=>{C();openUI('cook');S(.2);UI[0].pg=1;UI[0].sel='d_pizza';S(.2)});await shot('x5');
await ev(()=>{C();TAB='dex';openUI('menu');S(.2)});await shot('x6');await ev(()=>{UI[0].g=2;UI[0].sel2=null;S(.2)});await shot('x7');
