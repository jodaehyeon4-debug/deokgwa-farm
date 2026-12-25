await start();await ev(()=>{UI.length=0;G.min=600;enter('campus',[91,22,2],2)});await run(.5);
await ev(()=>doAct({t:'tramp'},{t:'tramp'}));await run(.35);await p.screenshot({path:'/tmp/look_tr.png'});await run(5);console.log(JSON.stringify(await ev(()=>({x:P.x/16,y:P.y/16,ok:canStand(P.x,P.y),l:P.lock,t:!!P.tramp}))));
