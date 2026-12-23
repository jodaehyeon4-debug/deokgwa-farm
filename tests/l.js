await start({day:3});await ev(()=>{for(const k in G.npc)G.npc[k].met=1;G.q=9;G.min=600;G.xp={farm:60,fish:20,look:12};resetNPC();enter('campus',[44,37],1);BKT=0});await run(1);await shot('l1');
await ev(()=>{TAB='bag';openUI('menu')});await run(.3);await shot('l2');await ev(()=>{closeUI();BALL.x=62*16;BALL.y=37*16;BALL.vx=200});await run(.9);await shot('l3');await run(4);console.log(JSON.stringify(await ev(()=>[BALL.x,BALL.y,G.goal])));
await ev(()=>{G.min=720;enter('school',[73,10],0)});await run(5);await shot('l4');
