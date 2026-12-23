console.log(await ev(()=>Object.keys(CRAFT).length+' '+Object.keys(MACH).length+' miss:'+Object.keys(CRAFT).filter(k=>Object.keys(CRAFT[k].need).some(q=>!ITEMS[q])||!ITEMART[k])));
await start({money:5000,flags:{r_sprinkler:1}});
await ev(()=>{for(const k in ITEMS)if(/wood|stone|paper|cloth|candle|glass/.test(k))give(k,50,0,1);UI.length=0;TAB='craft';openUI('menu')});for(let c=0;c<8;c++){await ev(c=>{CC=c;PG=0},c);await run(.1);await shot('q'+c)}
await ev(()=>{UI.length=0;const K=Object.keys(CRAFT).filter(k=>DECOART[k]);G.deb={};G.put.farm={};K.forEach((k,i)=>G.put.farm[key(20+i%14*2,18+(i/14|0)*3)]={k});Object.keys(PATHS).forEach((k,i)=>{G.put.farm[key(30+i,44)]={k}});enter('farm','field',0)});await run(.4);await ev(()=>{camT=()=>[19*16,15*16];camSnap()});await run(.1);await shot('q8');
