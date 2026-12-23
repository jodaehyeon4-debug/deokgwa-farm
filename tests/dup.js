console.log(await ev(()=>{const c={};for(const k in SONGS)(c[SONGS[k].n]=c[SONGS[k].n]||[]).push(k);return JSON.stringify(Object.values(c).filter(a=>a.length>1))}));
await shot('q0');
await start();await run(1);await shot('q1');
const go=async(m,s,t,o={})=>{await ev(([m,s,t,o])=>{UI.length=0;Object.assign(G,o);G.min=t;resetNPC();for(const k in NS)for(let i=0;i<3;i++);const M2=getMap(m);enter(m,typeof s==='string'?M2.spots[s]:s,0);title2=null},[m,s,t,o]);await run(1.5)};
await go('village','lane',720);await shot('q2');await go('village',[24,33],720);await shot('q3');await go('village',[12,34],720,{day:5});await shot('q4');await go('river',[30,18],1050);await shot('q5');await go('beach',[40,20],660);await shot('q6');await go('cafe','in',720);await shot('q7');await go('campus','deck',500);await shot('q8');
await ev(()=>{for(const k in G.npc){G.npc[k].met=1;G.npc[k].p=600}UI.length=0});await go('postoff','in',720);await shot('q9');await ev(()=>{G.letters=[{w:'halmeoni',t:'밥은 먹었니. 상추가 많이 자랐단다. 저녁에 같이 뜯자꾸나. 그리고 오늘은 날이 차니 겉옷을 꼭 챙겨 입고 나가거라.',d:3,s:1,y:1}];openUI('letters')});await shot('q10');await ev(()=>{UI.length=0});await go('cave',[17,13],720);await shot('q11');
