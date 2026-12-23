for(let s=0;s<4;s++){await start({season:s,day:12});await ev(s=>{for(const k in G.npc)G.npc[k].met=1;G.wx=0;const f=festToday();G.min=f.t[0]*60+30;resetNPC();enter(f.map,s===1?[33,34]:s===3?[73,10]:[46,36],0);give('potato',2,2);},s);await run(1);await shot('f'+s+'a');await run(2);await shot('f'+s+'b')}
await start({season:3,day:4,wx:2});await ev(()=>{enter('farm','yard',0)});await run(2);await shot('g1');
await start({season:2,day:4});await ev(()=>{enter('forest','tree2',0)});await run(2);await shot('g2');
await start({season:1,day:4,wx:1});await ev(()=>{G.min=800;enter('campus','stairs',0)});await run(2);await shot('g3');
await start({season:2,day:4});await ev(()=>{G.min=1000;enter('village','paddy',0)});await run(2);await shot('g4');
await start();await ev(()=>{G.flags.green=1;G.flags.coop=1;G.hens=[{n:'콩이',age:5,love:20,egg:1},{n:'팥이',age:1,love:0,egg:0}];enter('coop','in',2)});await run(2);await shot('g5');await ev(()=>{enter('green','in',2);G.till.green['4,8']={n:2,w:1,c:'watermelon',g:11,st:4}});await run(2);await shot('g6');await ev(()=>enter('workshop','in',2));await run(2);await shot('g7');await ev(()=>{G.min=1200;enter('gym','stage',0)});await run(2);await shot('g8');
