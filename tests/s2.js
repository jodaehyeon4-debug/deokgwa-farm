await start();await ev(()=>{G.wx=0});
const H=()=>ev(()=>{window.S=(s)=>{for(let i=0;i<s*30;i++)step(.033)}});await H();
await ev(()=>{G.npc.halmeoni.met=1;G.q=1;G.today.log={};enter('farm',[17,19],2);P.dir=2;S(.3);doAction()});
for(let i=0;i<4;i++){await run(i?.12:.06);await p.screenshot({path:'/tmp/u'+i+'.png',clip:{x:420,y:120,width:526,height:320}})}
await run(.5);await ev(()=>{P.x=16*16+8;doAction();S(.6);P.x=18*16+8;doAction();S(.9)});await shot('v0');
await ev(()=>{G.till.farm['5,18']={n:1,w:1,c:'potato',g:4,st:3};G.till.farm['6,18']={n:1,w:1,c:'lettuce',g:0,st:0};lg('sow','potato');lg('sow','lettuce');lg('met','maru');G.npc.maru.met=1;G.ship.push({k:'scallion',n:3,q:1},{k:'naengi',n:2,q:0});G.inv=G.inv.map(s=>s&&s.k==='scallion'?null:s);sleep();S(3)});await shot('v1');
await ev(()=>{HOT.find(h=>h.esc).fn();S(2)});await shot('v2');
await ev(()=>{closeUI();G.season=1;G.day=11;G.wx2=1;G.wx=1;sleep();S(4)});await shot('v3');await ev(()=>{HOT.find(h=>h.esc).fn();S(3)});await shot('v4');await ev(()=>{closeUI();TAB='diary';openUI('menu');S(.2);openUI('mydiary');S(.2)});await shot('v5');
console.log(JSON.stringify(await ev(()=>[G.q,G.qn,G.money])));
