await run(1);await shot('s1');
await p.evaluate(()=>openUI('make',{slot:1}));await run(.2);await shot('s2');
await ev(()=>{closeUI();nameEl().style.display='none'});await start();await run(1.5);await shot('s3');
await ev(()=>{enter('farm','beds',2)});await run(1);await shot('s4');
