// 새 편의 기능과 고친 버그를 하나씩 확인
await start({money:500,day:5});const R=await ev(async()=>{const o=[],ok=(n,c)=>o.push((c?'ok ':'나쁨 ')+n);const S=(s=.1)=>{for(let i=0;i<s*30;i++)step(.033)};const B=t=>{const _b=btn;let f=null;btn=(a,...r)=>{if(a===t)f=r[4];return _b(a,...r)};step(.033);btn=_b;return f};const K=c=>{dispatchEvent(new KeyboardEvent('keydown',{code:c}));dispatchEvent(new KeyboardEvent('keyup',{code:c}))};
G.q=9;for(const k in G.npc)G.npc[k].met=1;S(1);
// 저장 지우기 Esc
save();toTitle();S();openUI('slots');S();B('지우기')();S();K('Escape');S();K('Escape');S();ok('Esc로 저장이 지워지지 않음',!!store.getItem(SK+1)&&!UI.length);contGame(load(1));S(2);
// 선물 창 Esc
give('potato',3);G.sel=G.inv.findIndex(s=>s&&s.k==='potato');NS.halmeoni.hide=0;talkTo('halmeoni');S();const n0=count('potato');K('Escape');S();ok('Esc로 선물이 나가지 않음',count('potato')===n0&&!UI.length);
// 꽉 찬 가방
for(let i=0;i<36;i++)if(!G.inv[i])G.inv[i]={k:'stone',n:99,q:0};give('jar',1);ok('꽉 차면 집 상자로',G.chest.home.some(s=>s&&s.k==='jar'));ok('반만 넣고 공짜로 받지 않음',(()=>{const i=G.inv.findIndex(s=>s&&s.k==='stone');G.inv[i]={k:'wood',n:97,q:0};const r=giveTry('wood',5);return r===5&&G.inv[i].n===97})());
G.chest.home=G.chest.home.map(s=>s||{k:'stone',n:99,q:0});give('photo',1);ok('상자도 차면 맡아 둠',G.lost&&G.lost[0].k==='photo');G.chest.home[3]=null;claimLost();ok('자리가 나면 돌려줌',G.chest.home.some(s=>s&&s.k==='photo')&&!G.lost.length);
// 가게 수량
G.inv=G.inv.map((s,i)=>i<6?s:null);G.money=55;openUI('shop',{who:'dallae'});S();SHQ=10;const h=HOT.find(h=>h.rfn);h.fn();const it=G.inv[6];ok('열 개 사기는 살 수 있는 만큼만 ('+(it&&it.n)+'개, 남은 '+G.money+')',it&&it.n*10+G.money===55);SHQ=1;K('Escape');S();ok('가게 닫기',!UI.length);
// 정리와 줄 바꾸기
G.inv[20]={k:'potato',n:3,q:0};G.inv[30]={k:'potato',n:4,q:0};G.inv[25]={k:'stone',n:9,q:0};TAB='bag';openUI('menu');B('정리하기')();ok('정리하기',count('potato')===7&&G.inv.slice(12).filter(s=>s&&s.k==='potato').length===1&&G.inv[12]);const a=G.inv[12];B('줄 바꾸기')();ok('줄 바꾸기',G.inv[0]===a);nextRow();nextRow();
// 갈피
K('KeyR');ok('R로 다음 갈피',TAB==='craft');K('KeyQ');K('KeyM');ok('M으로 지도',TAB==='map');step(.033);const f=HOT.filter(h=>!h.esc);
// 길 안내
track({n:'maru'});ok('길 안내 켜기',G.trk.n==='maru'&&!UI.length);let hit=0;for(let i=0;i<30&&G.trk;i++){const t=guideT();S(.2);if(!t)break;if(M.id===NS.maru.map){P.x=NS.maru.x+10;P.y=NS.maru.y;S(.2)}else{const r=mapRoute(M.id,NS.maru.map);const w=M.warps.find(w=>w.to===r[1]);enter(r[1],w.tx,0);S(.4);UI.length=0}hit++}ok('마루에게 다다르면 저절로 꺼짐 '+hit,!G.trk);track({m:M.id==='forest'?'river':'forest'});S(.2);ok('장소 안내 화살표',!!guideT());G.trk=null;
// 건너뛰기
UI.length=0;openUI('talk',{L:[['maru',0,'가'],['maru',0,'나'],['flag','zz'],['maru',0,'다'],['maru',0,'라'],['maru',0,'마']],cb:()=>{G.cbok=1}});S();const sk=B('건너뛰기 ▶▶');sk();ok('건너뛰기',!UI.length&&G.flags.zz&&G.cbok);
// 부엌에서 집 상자
enter('home','wake',0);S();G.inv=G.inv.map((s,i)=>i<6?s:null);G.chest.home=Array(24).fill(null);const d=Object.keys(DISH)[0];let i=0;for(const q in DISH[d].need)G.chest.home[i++]={k:q,n:DISH[d].need[q],q:0};openUI('cook');S();ok('만들 수 있는 요리가 맨 앞',UI[0].KA[0]===d);B('요리하기')();ok('집 상자 재료로 요리',count(d)===1&&!G.chest.home.some(Boolean));closeAll();
// 나눔 상자
G.inv[7]={k:'potato',n:10,q:0};openUI('ship');S();SHONE=1;S();HOT.find(h=>h.rfn&&HOT.filter(q=>q.rfn).indexOf(h)===7).fn();ok('하나씩 넣기',G.ship[0].n===1&&G.inv[7].n===9);SHONE=0;step(.033);HOT.filter(q=>q.rfn)[7].fn();ok('한 칸 넣기',G.ship[0].n===10&&!G.inv[7]);closeAll();
// 상자
G.inv[8]={k:'potato',n:60,q:0};G.chest.home[0]={k:'potato',n:60,q:0};openUI('chest',{id:'home'});S();B('같은 것만 넣기')();S();const cn=G.chest.home.reduce((a,s)=>a+(s?s.n:0),0);ok('99개를 넘지 않게 합치기',cn===120&&G.chest.home.every(s=>!s||s.n<=99));closeAll();
// 백업 되살리기
G.min=600;save();backup();store.setItem(SK+1,'{"v":1,"broken');ok('깨진 기록은 하루 전 기록으로',!!load(1)&&load(1).name==='하늘');
// 들고 있는 물건도 저장
UI.length=0;save();TAB='bag';openUI('menu');S();const ii=G.inv.findIndex(s=>s&&s.k==='t_axe');GRAB=G.inv[ii];G.inv[ii]=null;saveNow();ok('들고 있던 물건도 저장',load(1).lost.some(s=>s.k==='t_axe'));dropGrab();
return o});console.log(R.join('\n'));
