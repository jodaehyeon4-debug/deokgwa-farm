// ===== 편의 기능: 길 안내, 정리, 건너뛰기, 스스로 저장 =====
let SHQ=1,SHONE=0,FSORT=0;const MAPHELP='얼굴이나 장소를 누르면 길을 안내해요';
// 물건 막대에 가방의 다음 줄을 꺼낸다
function nextRow(){G.inv=G.inv.slice(12).concat(G.inv.slice(0,12));sfx('tab')}
function bagBtns(x,y){btn('정리하기',x,y,72,20,()=>{dropGrab();sortBag(G.inv,12);sfx('tab')},{f:'s'});if(!GRAB||isTool(GRAB.k))btn('줄 바꾸기',x,y+23,72,20,()=>{dropGrab();nextRow()},{f:'s'});if(!GRAB)btn('상자로 보내기',x,y+46,72,20,()=>sendNear(),{f:'s'});if(GRAB&&!isTool(GRAB.k))btn(kept(GRAB.k)?'잠금 풀기':'잠그기',x,y+23,72,20,()=>{G.keep=G.keep||{};if(kept(GRAB.k))delete G.keep[GRAB.k];else G.keep[GRAB.k]=1;sfx('ok');toast(j(ITEMS[GRAB.k].n,'을/를')+(kept(GRAB.k)?' 잠갔어요. 정리하거나 상자로 보낼 때 그대로 남아요.':' 풀었어요.'))},{f:'s'});if(GRAB){if(GRAB.n>1)btn('절반 내려놓기',x,y+46,72,20,()=>{const i=G.inv.indexOf(null);if(i<0){sfx('no');toast('빈칸이 없어요.');return}const a=GRAB.n>>1;G.inv[i]={k:GRAB.k,n:a,q:GRAB.q};GRAB.n-=a;sfx('tab')},{f:'s'});const I=ITEMS[GRAB.k];if(I.t!=='tool'&&I.t!=='key')btn('버리기',x,y+69,72,20,()=>{const g=GRAB;openUI('ask',{x:j(I.n,'을/를')+' '+g.n+'개 버릴까요? 다시 찾을 수 없어요.',esc:0,o:[['그대로 두기',()=>{}],['버리기',()=>{if(GRAB===g)GRAB=null;sfx('close')}]]})},{f:'s'})}}
// 만들기와 요리는 열 칸 안에 있는 상자의 재료도 함께 쓴다
const inHome=()=>M&&M.id==='home',chCount=k=>nearChests().reduce((t,c)=>t+c.A.reduce((a,s)=>a+(s&&s.k===k?s.n:0),0),0);
const kcount=k=>count(k)+chCount(k);
function ktake(k,n){const a=Math.min(n,count(k));if(a)take(k,a);n-=a;for(const{A:C}of nearChests())for(let i=0;i<C.length&&n>0;i++){const s=C[i];if(!s||s.k!==k)continue;const q=Math.min(n,s.n);s.n-=q;n-=q;if(!s.n)C[i]=null}}
function friendList(){const K=Object.keys(NPC);if(!FSORT)return K;const m=k=>G.npc[k].met?0:1;if(FSORT===1)return K.sort((a,b)=>m(a)-m(b)||G.npc[b].p-G.npc[a].p);const now=G.season*DAYS+G.day,d=k=>(NPC[k].bd[0]*DAYS+NPC[k].bd[1]-now+4*DAYS)%(4*DAYS);return K.sort((a,b)=>m(a)-m(b)||d(a)-d(b))}
// ---- 길 안내 ----
const trkName=t=>t.n?NPC[t.n].n:MAPNAME[t.m];
function track(t){if(G.trk&&G.trk.n===t.n&&G.trk.m===t.m){G.trk=null;sfx('close');toast('길 안내를 껐어요.');return}if(t.m&&t.m===M.id){sfx('no');toast('지금 있는 곳이에요.');return}G.trk=t;sfx('ok');dropGrab();closeAll();toast(trkName(t)+' 쪽으로 화살표를 따라가요.')}
{const _g=guideT;guideT=function(){const t=G.trk;if(!t)return _g();let d=null;if(t.n){const n=NS[t.n];if(!n||n.hide||(t.n==='noeul'&&noeulAway())){G.trk=null;toast(j(trkName(t),'은/는')+' 지금 집에서 쉬고 있어요. 길 안내를 마칠게요.');return null}d=[n.map,n.x,n.y-44];if(n.map===M.id&&Math.hypot(n.x-P.x,n.y-P.y)<34){G.trk=null;sfx('note');return null}}else{if(M.id===t.m){G.trk=null;sfx('note');toast(j(trkName(t),'이에요/예요')+'. 다 왔어요!');return null}d=[t.m,0,0]}
 if(d[0]===M.id)return[d[1],d[2]];const r=mapRoute(M.id,d[0]);if(!r)return null;const w=M.warps.filter(w=>w.to===r[1]),v=w.find(w=>w.tx==='door_lobby'||w.tx==='d_lobby')||w[0];return v?[(v.x+v.w/2)*16,(v.y+v.h/2)*16-(M.inside?-4:26)]:null}}
// 안내 중임을 알리고 끌 수 있는 단추
function trackBar(){if(!G.trk)return;const t='길 안내: '+trkName(G.trk)+'  ✕',w=tw(t)+16;btn(t,UW-6-w,102,w,20,()=>{G.trk=null;sfx('close')},{inv:1,near:1})}
// ---- 대화 건너뛰기: 고를 말이 나오거나 끝날 때까지 ----
let SKIPT=0;{const _s=sfx;sfx=function(...a){if(!SKIPT)return _s(...a)}}
function skipTalk(u){SKIPT=1;try{let n=0;while(n++<300&&UI[UI.length-1]===u&&u.i<u.L.length&&!u.q){u.c=9999;nextTalk(u)}}finally{SKIPT=0}sfx('next')}
// ---- 저장 ----
function saveNow(){if(mode!=='play'||!G||fadeCb||P.lock)return;const u=UI[UI.length-1];if(u&&['talk','ask','night','make','page','finale'].includes(u.k))return;if(UI.some(u=>u.k==='talk'))return;save()}
addEventListener('pagehide',saveNow);
{const _g=gameTick;let t=0;gameTick=function(dt){_g(dt);if((t+=dt)>60&&!UI.length){t=0;saveNow()}
 if(!UI.length&&G.min>=1320&&!G.today.late&&!P.lock){G.today.late=1;toast('밤 열 시예요. 자정이 되기 전에 집에 가서 자요.')}}}
// ===== 코어키퍼처럼: 가까운 상자, 한꺼번에 만들기, 물건 잠그기, 도구 폭 =====
let CRQ=1,NCH=null;const NEAR=10*16;
// 열 칸 안에 있는 상자를 가까운 차례로. 집에서는 집 상자도 들어간다
function nearChests(){if(NCH&&NCH.t===T0&&NCH.m===M.id&&NCH.G===G)return NCH.L;const L=[];if(inHome())L.push({A:G.chest.home,d:0,x:0,y:0});const O=G.put[M.id]||{};for(const q in O){const o=O[q];if(o.k!=='chest'||!G.chest[o.id])continue;const[x,y]=q.split(',').map(Number),d=Math.hypot(x*16+8-P.x,y*16+8-P.y);if(d<=NEAR)L.push({A:G.chest[o.id],d,x,y})}L.sort((a,b)=>a.d-b.d);NCH={t:T0,m:M.id,G,L};return L}
// 재료가 되는 만큼 n개까지 만든다. 가방에 다 안 들어가면 들어가는 만큼만 만들고 재료는 그대로 둔다
function makeMany(k,need,n){for(const q in need)n=Math.min(n,Math.floor(kcount(q)/need[q]));if(n<1)return 0;
 const C=nearChests().map(c=>c.A),back=[G.inv,...C].map(A=>[A,A.map(s=>s&&{...s})]);
 const undo=()=>back.forEach(([A,B])=>{for(let i=0;i<A.length;i++)A[i]=B[i]&&{...B[i]}});
 while(n>0){for(const q in need)ktake(q,need[q]*n);const r=roomFor(k,0);if(r>=n){give(k,n);return n}undo();n=Math.min(r,n-1)}
 sfx('no');toast('가방이 가득 찼어요. 자리를 비우고 다시 해 봐요.');return 0}
// 잠근 물건은 정리할 때 자리를 지키고, 한꺼번에 옮길 때 빠진다
const kept=k=>!!(G.keep&&G.keep[k]);
function lockMark(x,y){R(x+14,y+2,5,3,'#4a2318');R(x+15,y+3,3,2,'#f7d798');R(x+13,y+5,7,5,'#4a2318');R(x+14,y+6,5,3,'#f0b43c')}
{const _s=sortBag;sortBag=function(A,from){if(A!==G.inv)return _s(A,from);const free=[],L=[];for(let i=from;i<A.length;i++)if(!(A[i]&&kept(A[i].k))){free.push(i);L.push(A[i])}_s(L,0);free.forEach((i,n)=>A[i]=L[n])}}
// 가까운 상자 가운데 같은 물건이 든 상자로 나눠 넣는다
function sendNear(){if(P.lock||FI)return;const L=nearChests();if(!L.length){sfx('no');toast('열 칸 안에 상자가 없어요.');return}const K={},hit=new Set;let full=0;
 G.inv.forEach((s,i)=>{if(!s||isTool(s.k)||kept(s.k)||(i<12&&ITEMS[s.k].t==='seed'))return;const n=s.n,D=L.filter(c=>c.A.some(t=>t&&t.k===s.k));if(!D.length)return;for(const c of D){const b=s.n;if(b&&mergeTo(c.A,s)){const e=c.A.indexOf(null);if(e>=0){c.A[e]={...s};s.n=0}}if(s.n<b)hit.add(c)}if(s.n<n)K[s.k]=1;if(s.n)full=1;else G.inv[i]=null});
 const n=Object.keys(K).length;if(!n){sfx('no');toast(full?'상자가 가득 찼어요.':'같은 물건이 든 상자가 가까이에 없어요.');return}sfx('place');hit.forEach(c=>{if(c.d||c.x)burst(c.x*16+8,c.y*16+4,['#ffe08a','#fff6c8'],8)});toast(n+'가지를 상자 '+hit.size+'개에 나눠 넣었어요.'+(full?' 자리가 모자라 남은 것도 있어요.':''))}
// 상자 위에 가장 많이 든 물건을 띄워, 열지 않고도 알아본다
function chestMark(){if(UI.length||P.lock)return;for(const c of nearChests()){if(!c.x&&!c.y||c.d>88)continue;const m={};let b=null;for(const s of c.A)if(s){m[s.k]=(m[s.k]||0)+s.n;if(!b||m[s.k]>m[b])b=s.k}if(!b)continue;const x=Math.round((c.x*16+8-camx)*Z/U)-10,y=Math.round((c.y*16-6-camy)*Z/U)-20;R(x,y,20,20,'rgba(50,22,24,.72)');R(x+8,y+20,4,2,'rgba(50,22,24,.72)');img(itemCv(b),x+2,y+2)}}
{const _h=hint;hint=function(){chestMark();_h()}}
// 튼튼해진 괭이와 물뿌리개는 한 번에 쓸 칸 수를 고를 수 있다
const toolW=k=>Math.min(1+(G.lv[k]||0)*2,(G.tw&&G.tw[k])||9);
function turnW(){const h=held();if(!h||(h.k!=='t_hoe'&&h.k!=='t_can')||!(G.lv[h.k]>0))return;const m=1+G.lv[h.k]*2,n=toolW(h.k);G.tw=G.tw||{};G.tw[h.k]=n>=m?1:n+2>=m?9:n+2;sfx('tab')}
function widthBtn(x,y){const h=held();if(!h||(h.k!=='t_hoe'&&h.k!=='t_can')||!(G.lv[h.k]>0))return;btn(toolW(h.k)+'칸씩',x,y,44,18,turnW,{inv:1,near:1,f:'s'})}
// ===== 꾹 눌러서 이어 하기 =====
// 누른 채로 있으면 앞 칸(마우스와 손가락은 누른 칸)에 할 일이 있을 때만 되풀이한다. 말 걸기, 먹기, 문 열기는 되풀이하지 않는다
let HDP=0,HDT=0,HSRC='k',HLAST=null;
{const _u=useKey;useKey=function(){HDP=1;HDT=0;HSRC='k';HLAST=null;_u()}}
{const _w=worldClick;worldClick=function(){HDP=1;HDT=0;HSRC='m';HLAST=null;_w()}}
function againAt(x,y){const q=key(x,y),pl=plot(M.id),t=pl&&pl[q],o=G.put[M.id]&&G.put[M.id][q],h=held(),deb=M.id==='farm'&&G.deb[q];
 if(t&&t.c&&t.st===4&&!(h&&h.k==='t_lens'))return CROPS[t.c].secret?null:()=>{anim('pick',.22);harvest(M.id,x,y)};
 if(G.forage[M.id]&&G.forage[M.id][q]&&!npcNear()&&!(CAT.map===M.id&&Math.hypot(CAT.x-(x*16+8),CAT.y-(y*16+10))<18)&&!HENS.some(n=>n.map===M.id&&Math.hypot(n.x-(x*16+8),n.y-(y*16+10))<14))return doAction;
 if(!h||o&&!RUGC[o.k]&&!PATHS[o.k]||actAt(x,y))return null;const I=ITEMS[h.k],use=()=>useTool(h.k,x,y);
 if(M.id==='cave'&&CV.R[q])return h.k==='t_pick'?use:null;
 if(h.k==='t_hoe')return pl&&tillable(M,x,y)&&!t&&!deb&&!o||G.dig&&G.dig[M.id]&&G.dig[M.id][q]?use:null;
 if(h.k==='t_can')return t&&!t.w?use:null;
 if(h.k==='t_axe')return deb==='wood'||deb==='weed'?use:null;
 if(h.k==='t_pick')return deb==='stone'||deb==='weed'?use:null;
 if(h.k==='t_sickle')return deb==='weed'?use:null;
 if(I.t==='seed')return t&&!t.c&&!o&&canGrow(M.id,I.crop)&&!CROPS[I.crop].secret?()=>sow(h.k,x,y):null;
 if(h.k==='compost')return t&&t.n<3?()=>fert(x,y):null;
 if((PATHS[h.k]||h.k==='fence')&&G.put[M.id]&&!o&&!deb&&!t&&M.ok(x,y)&&M.gt(x,y)!==T.WATER&&!M.warps.some(w=>x>=w.x-1&&x<=w.x+w.w&&y>=w.y-1&&y<=w.y+w.h)&&!(M.inside&&M.id!=='home'&&M.id!=='green')&&(PATHS[h.k]||Math.floor(P.x/16)!==x||Math.floor(P.y/16)!==y))return()=>place(h.k,x,y);
 return null}
function holdTick(dt){if(!IN.hold||UI.length){HDP=0;return}if(!HDP)return;HDT+=dt;if(HDT<.3||P.lock||P.act>0||HIT||P.slide||FI||fadeCb||P.auto)return;
 let x,y;if(HSRC==='m'){x=Math.floor((IN.mx/Z+camx)/16);y=Math.floor((IN.my/Z+camy)/16);const cx=Math.floor(P.x/16),cy=Math.floor((P.y-2)/16);if(Math.abs(x-cx)>1||Math.abs(y-cy)>1||x===cx&&y===cy)return}else{IN.mact=0;[x,y]=facing()}
 const f=againAt(x,y);if(!f)return;
 // 방금 한 일이 그대로 남아 있으면(가방이 찼거나 힘과 물이 떨어졌거나) 손을 뗄 때까지 멈춘다
 const rock=M.id==='cave'&&CV.R[key(x,y)],pt=plot(M.id)&&plot(M.id)[key(x,y)],id=M.id+key(x,y)+(held()?held().k:'')+(pt&&pt.c?pt.st===4?'r':'c':'');if(HLAST===id&&(!rock||G.en<=0)&&!(held()&&held().k==='compost')){HDP=0;return}HLAST=id;
 if(HSRC==='m'){faceTo(x*16+8,y*16+8);IN.mouse=1;IN.mact=1}f();IN.mact=0}
{const _g=gameTick;gameTick=function(dt){_g(dt);holdTick(dt)}}
