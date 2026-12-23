// ===== 뼈대: 상태, 저장, 시간, 농사 =====
const $c=document.getElementById('c'),ctx=$c.getContext('2d');let W=0,H=0,Z=3,VW=0,VH=0;const wc=document.createElement('canvas'),wx=wc.getContext('2d');const lc=document.createElement('canvas'),lx=lc.getContext('2d');
// 휴대폰을 세로로 들면 화면을 옆으로 돌려 그린다 (기기를 눕혀 잡으면 바로 보인다)
let ROT=0,IW=innerWidth,IH=innerHeight;function resize(){const d=Math.max(1,window.devicePixelRatio||1);const ae=document.activeElement;if(!(ae&&ae.tagName==='INPUT'))ROT=innerWidth<innerHeight*.9&&innerWidth<600&&matchMedia('(pointer:coarse)').matches?1:0;IW=ROT?innerHeight:innerWidth;IH=ROT?innerWidth:innerHeight;$c.style.cssText=ROT?'position:fixed;left:0;top:0;width:'+IW+'px;height:'+IH+'px;transform-origin:0 0;transform:translate('+IH+'px,0) rotate(90deg)':'';W=$c.width=Math.max(320,Math.round(IW*d));H=$c.height=Math.max(200,Math.round(IH*d));Z=Math.max(1,Math.floor(Math.min(W/(W<H?250:400),H/212)));if(mode==='title')Z=Math.max(1,Z-1);VW=Math.ceil(W/Z);VH=Math.ceil(H/Z);wc.width=VW;wc.height=VH;lc.width=VW;lc.height=VH;ctx.imageSmoothingEnabled=wx.imageSmoothingEnabled=false}
addEventListener('resize',resize);
let G=null,mode='title',T0=0,tick=0,M=null,Gd=null;const MAPS={};const SK='deokgwa_garden_';
const rnd=Math.random,ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],clamp=(v,a,b)=>v<a?a:v>b?b:v,key=(x,y)=>x+','+y;
let store={},MEMST=0;try{store=window.localStorage;store.setItem(SK+'t','1');store.removeItem(SK+'t')}catch(e){MEMST=1;const m={};store={getItem:k=>m[k]||null,setItem:(k,v)=>{m[k]=v},removeItem:k=>{delete m[k]}}}
const OPT=Object.assign({mus:.6,sfx:.8,spd:1,txt:1},(()=>{try{return JSON.parse(store.getItem(SK+'opt'))||{}}catch(e){return{}}})());const saveOpt=()=>{try{store.setItem(SK+'opt',JSON.stringify(OPT))}catch(e){}};
function getMap(id){return MAPS[id]||(MAPS[id]=MAPDEF[id]())}
const GROUND={};function ground(id,s){const m=getMap(id),k=id+(m.inside?0:s);if(GROUND[k])return GROUND[k];for(const q in GROUND)if(Object.keys(GROUND).length>5)delete GROUND[q];const g=bakeGround(m,m.inside?0:s);for(const f of m.paint)f(g.px,s);const c=g.px.cv();g.px.d=null;g.ty=null;return GROUND[k]={cv:c}}
function newGame(slot,name,look){const g={v:1,slot,name,look,money:80,day:1,season:0,year:1,min:420,en:100,maxen:100,inv:Array(36).fill(null),sel:0,lv:{t_hoe:0,t_can:0,t_rod:0},water:20,till:{farm:{},green:{}},deb:{},put:{farm:{},green:{},home:{},campus:{},forest:{},village:{}},forage:{},npc:{},ev:{},pages:[],draw:{},flags:{},q:0,qn:0,obs:{},col:{},ate:{},ship:[],hist:[],hens:[],mail:[],ask:null,wx:0,wx2:0,chest:{home:Array(24).fill(null)},scope:{},pred:{},map:'home',x:0,y:0,dir:0,rec:{d_salad:1,d_gamjajeon:1,d_miyeok:1,d_corn:1,d_jam:1},buff:0,play:0,today:{}};
  for(const k in NPC)g.npc[k]={p:0,met:0,talk:0,gift:0,gd:0};['t_hoe','t_can','t_sickle','t_axe','t_pick','t_lens'].forEach((k,i)=>g.inv[i]={k,n:1,q:0});
  const m=getMap('farm'),r=mulberry(99);for(let y=20;y<39;y++)for(let x=23;x<47;x++){const t=r();if(t<.5)g.deb[key(x,y)]=t<.26?'weed':t<.38?'wood':'stone'}for(let i=0;i<46;i++){const x=ri(4,60),y=ri(18,46);if(m.gt(x,y)===T.GRASS&&m.ok(x,y)&&!g.deb[key(x,y)])g.deb[key(x,y)]=pick(['weed','weed','wood','stone'])}
  for(let y=17;y<19;y++)for(let x=16;x<19;x++)g.till.farm[key(x,y)]={n:2,w:1,c:'scallion',g:5,st:4,dry:0,idle:0,rep:0,gift:1};const s=getMap('home').spots.wake;g.x=s[0]*16+8;g.y=s[1]*16+12;return g}
let SAVEBAD=0;function save(){if(!G)return;G.qk=QUEST[G.q].k;const S=typeof GRAB!=='undefined'&&GRAB?Object.assign({},G,{lost:(G.lost||[]).concat([GRAB])}):G;try{store.setItem(SK+G.slot,JSON.stringify(S));SAVEBAD=0}catch(e){if(!SAVEBAD){SAVEBAD=1;toast('기록을 저장하지 못했어요. 이 기기의 저장 공간이 부족한지 살펴봐 주세요.')}}}
// 아침마다 하루 전 기록을 한 벌 더 남겨, 기록이 깨졌을 때 되살린다
function backup(){try{const s=store.getItem(SK+G.slot);if(s)store.setItem(SK+G.slot+'_b',s)}catch(e){}}
// 물건 목록에 없는 물건이 든 저장도 열리게 한다
function cleanBag(o){for(const k of Object.keys(o)){const v=o[k];if(!v||typeof v!=='object')continue;if(typeof v.k==='string'&&'n' in v&&'q' in v&&!ITEMS[v.k]){if(Array.isArray(o)){o[k]=null}else delete o[k]}else cleanBag(v)}if(o.col)delete o.col.page_;if(o.ship)o.ship=o.ship.filter(Boolean)}
function load(slot){const s=store.getItem(SK+slot);if(!s)return null;return loadStr(s)||loadStr(store.getItem(SK+slot+'_b'))}
function loadStr(s){try{const g=JSON.parse(s);if(!g||!g.v||!g.inv||!QUEST)return null;const o=['hello','till','sow','water','school','friends','harvest','share','drawer','pages','capsule','plant','free'],k=g.qk||o[g.q];const i=QUEST.findIndex(q=>q.k===(k==='share'?'drawer':k));if(i>=0){if(g.q!==i&&k==='share')g.qn=0;g.q=i}cleanBag(g);return g}catch(e){return null}}
// 가방
const itemMax=99;const isTool=k=>k&&k[1]==='_'&&k[0]==='t';
const roomFor=(k,q)=>{let r=0;for(const s of G.inv)r+=!s?(isTool(k)?1:itemMax):s.k===k&&s.q===q&&!isTool(k)?Math.max(0,itemMax-s.n):0;return r};
// 다 들어갈 때만 넣는다. 들어가지 않으면 아무것도 넣지 않고 n을 돌려준다
function giveTry(k,n,q,quiet){if(!ITEMS[k])return 0;n=n||1;if(roomFor(k,q||0)<n){sfx('no');toast('가방이 가득 찼어요. 자리를 비우고 다시 해 봐요.');return n}return give(k,n,q,quiet)}
// 같은 물건끼리 한 칸에 99개까지 모은다. 남은 개수를 돌려준다
function mergeTo(A,s){if(!isTool(s.k))for(const t of A)if(t&&t!==s&&t.k===s.k&&t.q===s.q){const a=clamp(itemMax-t.n,0,s.n);t.n+=a;s.n-=a;if(!s.n)return 0}return s.n}
const SORTT=['tool','key','seed','crop','forage','fish','bug','animal','dish','mat','gem','place'];
function sortBag(A,from){const L=[];for(let i=from;i<A.length;i++){const s=A[i];if(s&&(mergeTo(L,s)||isTool(s.k)))L.push(s)}const o=s=>{const i=SORTT.indexOf(ITEMS[s.k].t);return i<0?99:i};L.sort((a,b)=>o(a)-o(b)||(a.k<b.k?-1:a.k>b.k?1:b.q-a.q));for(let i=from;i<A.length;i++)A[i]=L[i-from]||null}
// 가방에 다 들어가지 않은 물건은 집 상자로, 거기도 꽉 찼으면 맡아 두었다가 자리가 나면 넣는다
function sendHome(k,n,q){const C=G.chest.home,s={k,n,q};if(!mergeTo(C,s))return;const i=C.indexOf(null);if(i>=0){C[i]=s;return}G.lost=G.lost||[];if(mergeTo(G.lost,s))G.lost.push(s)}
function claimLost(){const L=G.lost;if(!L||!L.length)return;G.lost=[];for(const s of L)if(ITEMS[s.k])sendHome(s.k,s.n,s.q)}
function give(k,n,q,quiet){if(!ITEMS[k])return 0;n=n||1;q=q||0;let left=n;for(const s of G.inv)if(s&&s.k===k&&s.q===q&&!isTool(k)){const a=Math.min(left,Math.max(0,itemMax-s.n));s.n+=a;left-=a;if(!left)break}
  while(left>0){const i=G.inv.indexOf(null);if(i<0)break;const a=isTool(k)?1:Math.min(left,itemMax);G.inv[i]={k,n:a,q};left-=a}
  const got=n-left;if(got>0){if(!G.col[k]&&!isTool(k)&&k[1]!=='_'){G.col[k]=0}if(!isTool(k)&&!(k[0]==='s'&&k[1]==='_'))G.col[k]=(G.col[k]||0)+got;if(!quiet)pop(k,got,q)}
  if(left>0){sendHome(k,left,q);if(!isTool(k)&&!(k[0]==='s'&&k[1]==='_'))G.col[k]=(G.col[k]||0)+left;toast('가방이 가득 차서 '+j(ITEMS[k].n,'을/를')+' 집 상자로 보냈어요.')}return 0}
const count=k=>G.inv.reduce((a,s)=>a+(s&&s.k===k?s.n:0),0);
function take(k,n){n=n||1;const L=G.inv.map((s,i)=>[s,i]).filter(a=>a[0]&&a[0].k===k).sort((a,b)=>a[0].q-b[0].q);for(const[s,i]of L){const a=Math.min(n,s.n);s.n-=a;n-=a;if(!s.n)G.inv[i]=null;if(!n)break}return n===0}
const held=()=>G.inv[G.sel];function useHeld(){const s=held();if(s){s.n--;if(s.n<=0)G.inv[G.sel]=null}}
const priceOf=(k,q)=>Math.round((ITEMS[k].p||0)*[1,1.25,1.5][q||0]);
// 시간
const lit=()=>G.min>=1080+(G.season===1?60:G.season===3?-60:0);const nightF=()=>{const s=1050+(G.season===1?60:G.season===3?-45:0);return clamp((G.min-s)/130,0,1)};
const isWE=()=>((G.day-1)%7)>=5;const festToday=()=>FEST.find(f=>f.s===G.season&&f.d===G.day);const festNow=()=>{const f=festToday();return f&&G.min>=f.t[0]*60&&G.min<f.t[1]*60?f:null};
const outdoors=()=>!M.inside;const plot=id=>id==='green'?G.till.green:id==='farm'?G.till.farm:null;
const tillable=(m,x,y)=>{const t=m.gt(x,y);return(t===T.SOIL||t===T.SOILB)&&m.ok(x,y)};
// 작물 돌보기
function famOf(k){return CROPS[k].fam}
function around(id,x,y,f){let n=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;if(f(x+i,y+j))n++}return n}
function careScore(id,x,y){const P=plot(id),t=P[key(x,y)],c=t.c,R=[];let s=t.n;R.push([['흙의 힘이 약해요','흙의 힘이 보통이에요','흙이 기름져요','흙이 아주 기름져요'][clamp(t.n,0,3)],t.n>=2?1:t.n===0?-1:0]);
  const nb=new Set(),bd=new Set();around(id,x,y,(a,b)=>{const q=P[key(a,b)];if(!q||!q.c)return 0;if(pairOf(GOODP,c,q.c))nb.add(q.c);if(pairOf(BADP,c,q.c))bd.add(q.c)});
  for(const k of nb){s+=.9;R.push([j(CROPS[k].n,'이/가')+' 옆에서 도와줘요',1])}for(const k of bd){s-=1;R.push(['옆의 '+j(CROPS[k].n,'과/와')+' 사이가 나빠요',-1])}
  if(t.rep){s-=1.4;R.push(['같은 '+CROPS[c].fam+'를 이어 심어 흙이 지쳤어요',-1])}
  let bee=0;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const q=P[key(x+i,y+j)];if(q&&q.c&&CROPS[q.c].flower&&q.st>=3)bee=1;const o=(G.put[id]||{})[key(x+i,y+j)];if(o&&o.k==='beehive')bee=2}
  if(bee&&/열매|씨|꽃턱/.test(CROPS[c].part)){s+=.8;R.push([bee===2?'꿀벌이 꽃가루를 옮겨 줘요':'가까운 꽃에 벌이 찾아와요',1])}
  if(t.dry>1){s-=.5;R.push(['목이 마른 날이 있었어요',-1])}if(G.obs[c]&&Object.keys(G.obs[c]).length>=4){s+=.4;R.push(['관찰 일기 덕분에 잘 돌봤어요',1])}return[s,R]}
function stageOf(t){const g=CROPS[t.c].g;let a=0;for(let i=0;i<g.length;i++){a+=g[i];if(t.g<a)return i}return 4}
function canGrow(id,c){return id==='green'||CROPS[c].s.includes(G.season)}
function harvest(id,x,y){const P=plot(id),t=P[key(x,y)],c=t.c,C=CROPS[c];if(C.secret){toast('아직은 그대로 바라보고 싶어요.');return}const[s]=careScore(id,x,y);const v=s+rnd()*.9-.3+skl('farm')*.12+skl('look')*.06;const q=v>=3?2:v>=1.7?1:0;const n=C.y||1,own=!t.gift;delete t.gift;if(giveTry(c,n,q)>0)return;addXP('farm',2);harvFx(c,q,x,y);lg('harv',c,n);questHit('leek');
  G.stat=G.stat||{};G.stat[c]=(G.stat[c]||0)+n;if(own)questHit('harvest');if(C.re){t.g=C.g.reduce((a,b)=>a+b)-C.re;t.st=stageOf(t);t.rep=t.rep}else{t.last=C.fam;t.n=clamp(t.n+(C.fam==='콩과'?1:-1),0,3);if(C.fam==='콩과')floatT(x*16+8,y*16-8,'흙이 기름져졌어요','#8bd45e');delete t.c;delete t.g;delete t.st;t.rep=0;t.dry=0}
  if(q===2)floatT(x*16+8,y*16-10,'최고 품질!','#ffd84a');if(own&&!G.flags.h1){G.flags.h1=1}}
function newDay(first){ // 밤사이 일어나는 일
  const rep={sold:[],sum:0,grow:0,ripe:0,notes:[]};
  // 나눔 상자
  for(const s of G.ship){const v=priceOf(s.k,s.q)*s.n;rep.sum+=v;rep.sold.push([s.k,s.n,s.q,v]);G.flags.shipped=1}if(G.ship.length)0;G.money+=rep.sum;G.hist.push([G.season,G.day,rep.sum,rep.sold.reduce((a,b)=>a+b[1],0)]);if(G.hist.length>56)G.hist.shift();G.ship=[];
  const rain=G.wx===1;
  // 스프링클러
  for(const id of['farm','green']){const O=G.put[id]||{};for(const k in O){const o=O[k];const[x,y]=k.split(',').map(Number);if(o.k==='composter'&&o.full){o.full=0;o.ready=1}
      if(o.k==='beehive'){o.d=(o.d||0)+1;let f=0;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const q=plot(id)[key(x+i,y+j)];if(q&&q.c&&CROPS[q.c].flower&&q.st>=3)f=1}if(o.d>=(f?2:4)&&G.season!==3){o.ready=1;o.d=0}}}}
  const ns=G.day>=DAYS;
  for(const id of['farm','green']){const P=plot(id);for(const k in P){const t=P[k];if(t.c){const wet=t.w||(rain&&id==='farm');if(wet){t.g++;t.dry=0;rep.grow++}else t.dry=(t.dry||0)+1;t.pst=t.st;t.st=stageOf(t);if(t.st===4&&!CROPS[t.c].secret)rep.ripe++}else{t.idle=(t.idle||0)+1;if(t.idle>5&&id==='farm'&&!inBed(k)){delete P[k];continue}}t.w=0}}
  // 다음 날
  G.day++;if(G.day>DAYS){G.day=1;G.season++;if(G.season>3){G.season=0;G.year++}rep.newSeason=1}
  if(rep.newSeason){const P=G.till.farm;let w=0;for(const k in P){const t=P[k];if(t.c&&!canGrow('farm',t.c)&&!CROPS[t.c].secret){t.last=CROPS[t.c].fam;delete t.c;delete t.g;t.st=0;t.n=clamp(t.n+1,0,3);w++}}if(w)rep.notes.push('철이 지난 작물 '+w+'포기가 흙으로 돌아가 거름이 되었어요.');G.forage={}}
  // 날씨
  G.wx=G.wx2;const r=rnd();G.wx2=G.season===3?(r<.32?2:0):r<(G.season===1?.27:.2)?1:0;const nf=FEST.some(f=>f.s===G.season&&f.d===G.day+1);if(nf||G.day+1>DAYS)G.wx2=0;if(festToday())G.wx=0;if(G.year===1&&G.season===0&&G.day<=2)G.wx=0;if(G.year===1&&G.season===0&&G.day===4)G.wx=1;
  if(G.wx===1)for(const k in G.till.farm)G.till.farm[k].w=1;
  for(const id of['farm','green']){const O=G.put[id]||{};for(const k in O)if(O[k].k==='sprinkler'){const[x,y]=k.split(',').map(Number);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const t=plot(id)[key(x+i,y+j)];if(t)t.w=1}}}
  // 새 풀과 채집
  const m=getMap('farm');for(let i=0;i<3;i++){const x=ri(4,60),y=ri(18,46);if([T.GRASS,T.SOIL].includes(m.gt(x,y))&&m.ok(x,y)&&!G.deb[key(x,y)]&&!G.till.farm[key(x,y)]&&!G.put.farm[key(x,y)]&&Math.abs(x-31)>3)G.deb[key(x,y)]=pick(['weed','weed','wood','stone'])}
  spawnForage();spawnDig();
  // 닭
  for(const h of G.hens){h.age++;h.pet=0;if(h.age>=3){h.egg=1}h.love=Math.max(0,h.love)}
  // 친구
  for(const k in NPC){const n=G.npc[k];n.talk=0;n.gd=0;if((G.day-1)%7===0)n.gift=0}G.ate={};G.today={};
  G.en=G.maxen;G.min=360;G.buff=0;if(rep.ripe)rep.notes.push('거둘 작물이 '+rep.ripe+'포기 있어요.');
  if(!G.ask||G.ask.done||G.ask.till<=0){newAsk()}else G.ask.till--;
  mailCheck();return rep}
const inBed=k=>{const[x,y]=k.split(',').map(Number);return y>=15&&y<19&&x>=4&&x<19};
function newAsk(){const c=[];for(const k in CROPS)if(CROPS[k].s.includes(G.season)&&!CROPS[k].secret&&(G.day>3||G.col[k]))c.push(k);for(const k in ITEMS)if(ITEMS[k].t==='forage'&&ITEMS[k].s===G.season)c.push(k,k);const a=pick(ASK),i=pick(c);G.ask={who:a[0],x:a[1],i,rw:Math.round(ITEMS[i].p*2+20),till:4,done:0}}
const askText=()=>G.ask.x.replace(/\{i\}([가-힣]\/[가-힣])?/,(m,p)=>p?j(ITEMS[G.ask.i].n,p.split('/')[0]==='가'?'이/가':p):ITEMS[G.ask.i].n);
function spawnForage(){for(const id of['forest','village','campus','farm']){const L=G.forage[id]=G.forage[id]||{};const c=Object.keys(ITEMS).filter(k=>ITEMS[k].t==='forage'&&ITEMS[k].s===G.season);const max={forest:12,village:4,campus:4,farm:3}[id];const m=getMap(id);for(let t=0;t<60&&Object.keys(L).length<max&&t<60;t++){const x=ri(4,m.w-5),y=ri(5,m.h-5);if(m.gt(x,y)!==T.GRASS||!m.ok(x,y)||L[key(x,y)]||(id==='farm'&&G.deb[key(x,y)]))continue;L[key(x,y)]=pick(c);if(rnd()<.4)break}}}
function mailCheck(){const A=(id,who,t,gift,n)=>{if(G.flags['m_'+id])return;G.flags['m_'+id]=1;G.mail.push({who,t,gift,n})};
  if(G.day===2&&G.year===1&&G.season===0)A('net','sandeul','안녕! 잠자리채가 하나 남아서 보내. 살살 잡고, 다 보면 놓아주기!','t_net',1);
  if(G.day===3)A('rod','yeoul','개울에서 기다릴게. 낚싯대는 내가 쓰던 거야. 찌가 쏙 들어가면 그때 당기면 돼.','t_rod',1);
  if(G.day===5&&G.season===0)A('comp','ijang','퇴비를 조금 보낸다. 갈아 둔 흙에 뿌리고 심으면 된단다. 흙도 밥을 먹어야지.','compost',6);
  for(const f of FEST)if(G.season===f.s&&G.day===f.d-1)A('f'+f.s+(f.i>3?'_'+f.d+'_':'')+G.year,'chaekbo','알립니다. 내일은 「'+f.n+'」입니다. '+f.d2,null);
  if(G.season===1&&G.day===1)A('su','dallae','여름 씨앗이 들어왔어! 대파 씨앗을 조금 넣어 둘게. 토마토 옆에 심어 봐.','s_scallion',4);if(G.season===2&&G.day===1)A('au','onjeong','김장철이 오기 전에 배추를 심어 줄래? 씨앗을 같이 보내!','s_cabbage',4);if(G.season===3&&G.day===1)A('wi','halmeoni','추운데 장갑은 꼈니? 시금치는 추워야 달단다. 심심할 때 심어 보렴.','s_spinach',6);
  for(const k in NPC){const h=hearts(k);if(h>=7)A('h7'+k,k,'네가 이 마을에 와서 참 좋아. 이건 내 마음이야.',({halmeoni:'d_goguma',maru:'d_kimbap',yeoul:'d_salad',bori:'d_jam',noeul:'d_hobakjuk',sandeul:'d_boribap',ijang:'compost',dallae:'s_strawberry',onjeong:'d_bibim',ttukttak:'sprinkler',chaekbo:'lantern'})[k],3)}}
const hearts=k=>Math.min(10,Math.floor(G.npc[k].p/100));
function addP(k,n){if(!G.npc[k])return;const a=hearts(k);G.npc[k].p=clamp(G.npc[k].p+n,0,1000);const b=hearts(k);if(b>a){toast(j(NPC[k].n,'과/와')+' 더 가까워졌어요! ♥'+b);sfx('heart')}}
// 솜씨
const SKL={farm:'농사',forage:'채집',fish:'낚시와 곤충',look:'관찰'},SKE={farm:'작물의 품질이 좋아져요',forage:'하나를 더 줍기도 해요',fish:'낚시 막대가 길어져요',look:'거둔 작물이 더 튼튼해요'};
const xpNeed=l=>12*l*(l+1)/2;const skl=k=>{const x=(G.xp||{})[k]||0;let l=0;while(l<10&&x>=xpNeed(l+1))l++;return l};
function addXP(k,n){G.xp=G.xp||{};const a=skl(k);G.xp[k]=(G.xp[k]||0)+n;const b=skl(k);if(b>a){sfx('level');toast(SKL[k]+' 솜씨가 '+b+'단계가 되었어요! '+SKE[k]+'.');G.maxen=Math.min(160,G.maxen+1)}}
// 할 일
// 오늘 한 일 (잠들기 전 일기에 쓰임)
function lg(k,id,n){const L=G.today.log=G.today.log||{};if(id===undefined){L[k]=(L[k]||0)+(n||1);return}const o=L[k]=L[k]||{};o[id]=(o[id]||0)+(n||1)}
function questHit(k,n){const q=QUEST[G.q];if(!q||q.k!==k)return;G.qn+=(n||1);if(G.qn>=(q.goal||1))questNext()}
function questNext(){const q=QUEST[G.q];if(G.q>=QUEST.length-1)return;G.q++;G.qn=0;sfx('quest');banner('할 일을 마쳤어요!','다음 할 일: '+QUEST[G.q].n);const n=QUEST[G.q];
  if(n.k==='till'){G.qn=Math.min(n.goal,Object.values(G.till.farm).filter(t=>t&&!t.gift).length);if(G.qn>=n.goal){questNext();return}}
  if(n.k==='friends'){let c=0;for(const k of KIDS)if(G.npc[k].met)c++;G.qn=c;if(c>=5)questNext()}if(n.k==='sow'||n.k==='water'){const L=Object.values(G.till.farm).filter(t=>t.c&&(n.k==='sow'||t.w));G.qn=Math.min(n.goal,L.length);if(G.qn>=n.goal)questNext()}else if(n.k==='harvest'&&G.flags.h1)questNext();else if(n.k==='drawer'&&DRAWERS.some(d=>G.flags[d.flag]))questNext();else if(n.k==='pages'){G.qn=pagesN();if(G.qn>=6)questNext()}else if(n.k==='school'&&G.npc.chaekbo.met)questNext()}
const KIDS=['maru','yeoul','bori','noeul','sandeul'];const pagesN=()=>G.pages.filter((v,i)=>v&&i<7).length;
function addPage(i){if(G.pages[i])return;G.pages[i]=1;if(QUEST[G.q].k==='pages'){G.qn=pagesN();if(G.qn>=6)questNext()}}
