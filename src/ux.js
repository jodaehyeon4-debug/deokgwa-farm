// ===== 편의 기능: 길 안내, 정리, 건너뛰기, 스스로 저장 =====
let SHQ=1,SHONE=0,FSORT=0;const MAPHELP='얼굴이나 장소를 누르면 길을 안내해요';
// 물건 막대에 가방의 다음 줄을 꺼낸다
function nextRow(){G.inv=G.inv.slice(12).concat(G.inv.slice(0,12));sfx('tab')}
function bagBtns(x,y){btn('정리하기',x,y,72,20,()=>{dropGrab();sortBag(G.inv,12);sfx('tab')},{f:'s'});btn('줄 바꾸기',x,y+23,72,20,()=>{dropGrab();nextRow()},{f:'s'});if(GRAB){if(GRAB.n>1)btn('절반 내려놓기',x,y+46,72,20,()=>{const i=G.inv.indexOf(null);if(i<0){sfx('no');toast('빈칸이 없어요.');return}const a=GRAB.n>>1;G.inv[i]={k:GRAB.k,n:a,q:GRAB.q};GRAB.n-=a;sfx('tab')},{f:'s'});const I=ITEMS[GRAB.k];if(I.t!=='tool'&&I.t!=='key')btn('버리기',x,y+69,72,20,()=>{const g=GRAB;openUI('ask',{x:j(I.n,'을/를')+' '+g.n+'개 버릴까요? 다시 찾을 수 없어요.',esc:0,o:[['그대로 두기',()=>{}],['버리기',()=>{if(GRAB===g)GRAB=null;sfx('close')}]]})},{f:'s'})}}
// 부엌에서는 집 상자에 든 재료도 함께 쓴다
const inHome=()=>M&&M.id==='home',chCount=k=>inHome()?G.chest.home.reduce((a,s)=>a+(s&&s.k===k?s.n:0),0):0;
const kcount=k=>count(k)+chCount(k);
function ktake(k,n){const a=Math.min(n,count(k));if(a)take(k,a);n-=a;const C=G.chest.home;for(let i=0;i<C.length&&n>0;i++){const s=C[i];if(!s||s.k!==k)continue;const q=Math.min(n,s.n);s.n-=q;n-=q;if(!s.n)C[i]=null}}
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
