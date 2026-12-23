const Y0=process.env.Y0||2,N0=process.env.N0||60;await ev(([a,b])=>{window.Y0=a;window.N0=b},[Y0,N0]);
// 네 계절을 빠르게 돌며 오류 찾기
await start({money:5000});
const r=await ev(()=>{const D=drawWorld;let dw=0;drawWorld=()=>{if(dw++%40===0)D()};const out=[];const L=x=>{if(out.length<60)out.push(x)};
 const S=(s,d=.05)=>{for(let i=0;i<s/d;i++)step(d)};
 const skip=()=>{let n=0;while(UI.length&&n++<400){const u=UI[UI.length-1];if(u.k==='talk'){if(u.q){step(.03);const h=HOT.filter(h=>!h.inv);h[ri(0,h.length-1)].fn()}else{u.c=9999;nextTalk(u)}}else{step(.03);const h=u.k==='trade'?HOT[0]:u.k==='kimjang'?HOT[HOT.length-1]:u.k==='show'&&!u.r?HOT.find(h=>h.rfn&&0)||HOT.find(h=>h.esc):HOT.find(h=>h.esc)||HOT[0];if(!h){L('no hot '+u.k);UI.pop();continue}h.fn()}step(.03);while(fadeCb||P.lock&&!UI.length&&n++<390)step(.05)}if(n>=390)L('stuck '+UI.map(u=>u.k)+' '+G.season+'/'+G.day)};
 window.skip=skip;const _b=bfs;let miss={};bfs=(m,id,a,b,c,d)=>{const r=_b(m,id,a,b,c,d);if(!r){const k=id+' '+a+','+b+'>'+c+','+d;if(!miss[k]){miss[k]=1;L('bfs '+k)}}return r};
 for(const k in G.npc){G.npc[k].met=1;G.npc[k].p=350}G.year=+Y0;G.season=0;G.day=1;for(const f of['met','coop','bee','green','capsule','capsuleDone','bloomed'])G.flags[f]=1;const GO=new Set();const maps=['farm','campus','school','village','forest','home','shop','river','beach','cafe','clinic','postoff','workshop'];const fests=[];const evs=[];
 for(let day=0;day<+N0;day++){G.en=100;GO.add(storyGoal());if(G.ev.lc&&!G.ev.ld&&day%30===29){give('g_star',1);give('g_quartz',3);give('glass',2)}if(G.flags.book&&day%2)for(const k in NPC)if(!G.vb[k]&&rnd()<.12)G.vb[k]=1;
  // 밭 가꾸기
  for(let x=24;x<34;x++)for(let y=21;y<25;y++){const k=x+','+y;delete G.deb[k];const P2=G.till.farm;if(!P2[k])P2[k]={n:1,w:0};const t=P2[k];if(!t.c){const cs=Object.keys(CROPS).filter(c=>CROPS[c].s.includes(G.season)&&!CROPS[c].secret);t.c=cs[(x+y*3+day)%cs.length];t.g=0;t.st=0;t.dry=0;t.rep=t.last===CROPS[t.c].fam?1:0}t.w=1;if(t.st===4)harvest('farm',x,y)}
  for(const s of G.inv)if(s&&s.n>20&&!isTool(s.k)&&s.k.slice(0,2)!=='s_'){G.ship.push({k:s.k,n:s.n-10,q:s.q});s.n=10}
  if(G.inv.filter(x=>!x).length<8)for(let i=12;i<36;i++)G.inv[i]=null;
  for(let i=0;i<8;i++){const h=8+i*2-(i?0:0);G.min=Math.max(G.min,h*60>1300?1290:h*60);const id=i%2&&festToday()?festToday().map:maps[(i*2+day)%maps.length];const m=getMap(id);const sp=Object.keys(m.spots);enter(id,m.spots[sp[(day*3+i)%sp.length]],0);const before=Object.keys(G.ev).length;S(1.2);if(UI.length){fests.push(UI[0].k);skip();S(.5)}if(Object.keys(G.ev).length>before)evs.push(Object.keys(G.ev).pop()+'@'+G.season+'/'+G.day);
   for(const k in NS)if(NS[k].map===M.id&&!NS[k].hide&&!UI.length&&rnd()<.6){talkTo(k);skip()}
   S(1.5)}
  for(const k in G.npc)G.npc[k].p=Math.min(1000,G.npc[k].p+25);
  if(day===20){for(const d of DRAWERS){G.draw[d.k]=d.need.slice();drawerDone(d);skip()}}
  if(G.season===3&&G.day===10&&!G.flags.capsuleDone){for(let i=0;i<7;i++)G.pages[i]=1;enter('forest','tree',3);S(.5);skip();doAct({t:'giant'});S(1.5);skip();S(1)}
  sleep();S(1.2);skip();if(!G.mail.length){}while(G.mail.length){G.inv[35]=null;G.inv[34]=null;openUI('mail');skip()}
  if(![0,1,2,3].includes(G.season))L('season');
 }
 const till=Object.values(G.till.farm).length;
 return{goals:[...GO],y3:['la','lb','lc','lc2','ld','le','lf','lg','ba','bb','bc','bd','be'].filter(k=>G.ev[k]).join(),book:vbN(),year:G.year,season:G.season,fin:G.flags.theend,out};return{fests:fests.join(' '),evs,season:G.season,day:G.day,year:G.year,money:G.money,pages:G.pages,q:G.q,till,flags:Object.keys(G.flags).join(' '),errsize:JSON.stringify(G).length,hens:G.hens,npc:Object.fromEntries(Object.entries(NS).map(([k,n])=>[k,n.map+':'+(n.x>>4)+','+(n.y>>4)]))}});
console.log(JSON.stringify(r,null,1).slice(0,6000));
