await p.reload();await p.waitForTimeout(400);await p.evaluate(()=>{window.requestAnimationFrame=()=>0});
await start();await run(.5);let n=0;const S=async()=>{await shot('fd'+n++)};
await ev(()=>{runScene(SCENES.meet,()=>{give('s_potato',6);give('s_lettuce',4)});G.flags.met=1;G.npc.halmeoni.met=1;questHit('hello');UI[0].c=99});await S();
await ev(()=>{UI.length=0;enter('farm','home' in getMap('farm').spots?'home':[37,15],0);title2=null});await run(1.5);await S();
await ev(()=>{enter('farm',[6,20],1);P.x=6*16+8;P.y=20*16+8;title2=null});await run(1);await S();
await ev(()=>{G.day=2;G.min=370;const r=dayReport?0:0}).catch(()=>{});
await ev(()=>{sleep()});await run(2);await S();
