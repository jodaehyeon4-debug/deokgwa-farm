// 꾹 눌러 이어 하기, 가까운 상자, 한꺼번에 만들기, 잠그기, 도구 폭
await start({money:500,day:5});const R=await ev(async()=>{const o=[],ok=(n,c)=>o.push((c?'ok ':'나쁨 ')+n);const S=(s=.1)=>{for(let i=0;i<s*30;i++)step(1/30)};const B=t=>{const _b=btn;let f=null;btn=(a,...r)=>{if(a===t)f=r[4];return _b(a,...r)};step(.033);btn=_b;return f};
G.q=9;for(const k in G.npc)G.npc[k].met=1;UI.length=0;enter('farm',[24,24,0],0);S(1);UI.length=0;P.lock=0;G.deb={};G.till.farm={};G.wx=0;for(const k in NS)NS[k].hide=1;CAT.map='x';
const sel=k=>{let i=G.inv.findIndex(s=>s&&s.k===k);if(i<0){give(k,30);i=G.inv.findIndex(s=>s&&s.k===k)}if(i>11){const a=G.inv[5];G.inv[5]=G.inv[i];G.inv[i]=a;i=5}G.sel=i};
const T=()=>Object.values(G.till.farm),n=f=>T().filter(f).length;
// 넓은 흙 줄을 찾는다
let X0,Y0;for(let y=2;y<60&&!Y0;y++)for(let x=2;x<70;x++){let c=0;while(c<9&&tillable(M,x+c,y)&&!actAt(x+c,y)&&!solidAt(M,undefined,(x+c)*16+8,y*16+10)&&!(G.put.farm&&G.put.farm[key(x+c,y)]))c++;if(c===9){X0=x;Y0=y;break}}
const at=(x,y,d)=>{P.x=x*16+8;P.y=y*16+10;P.dir=d;P.auto=null;P.act=0;HIT=null};
const walk=(s)=>{at(X0,Y0,1);IN.k={r:1};IN.hold=1;useKey();S(s);IN.k={};IN.hold=0;S(.5)};
G.en=100;sel('t_hoe');walk(7);const a=n(()=>1);ok('걸으며 갈기 '+a+'칸, 힘 '+G.en,a>=6&&G.en===100-2*a);
at(X0,Y0,1);const e0=G.en;const a0=n(()=>1);IN.hold=1;useKey();S(3);IN.hold=0;S(.3);ok('이미 간 칸에서 꾹: 첫 한 번만 '+(e0-G.en),e0-G.en===2&&n(()=>1)===a0);
sel('t_can');G.water=20;let w0=G.water;walk(7);ok('걸으며 물 주기 '+n(t=>t.w)+'칸, 물 '+(w0-G.water),n(t=>t.w)===a&&w0-G.water===a);
const sd=Object.keys(CROPS).find(c=>CROPS[c].s.includes(G.season)&&!CROPS[c].secret);const s0=count('s_'+sd);sel('s_'+sd);const s1=count('s_'+sd);walk(7);ok('걸으며 심기 '+n(t=>t.c)+'칸',n(t=>t.c)===a&&count('s_'+sd)===s1-a);
for(const t of T())t.st=4;const c0=count(sd);sel('t_sickle');walk(7);ok('걸으며 거두기 '+(count(sd)-c0),n(t=>t.c&&t.st===4)===0&&count(sd)>=c0+a);
// 가방이 차면 멈춘다
const K0=Object.keys(G.till.farm)[1];for(const t of T()){t.c=sd;t.st=4}const inv=G.inv.map(s=>s&&{...s});for(let i=0;i<36;i++)if(!G.inv[i]||G.inv[i].k===sd)G.inv[i]={k:'stone',n:99,q:0};TOAST.length=0;at(X0,Y0,1);IN.hold=1;useKey();S(4);IN.hold=0;ok('가방이 차면 멈춤 알림 '+TOAST.length,n(t=>t.st===4)===a&&TOAST.length<=2);G.inv=inv;
// 힘과 물이 없을 때
G.till.farm={};G.en=0;sel('t_hoe');TOAST.length=0;let tc=0;const _t=toast;toast=(...q)=>{tc++;_t(...q)};walk(3);ok('힘이 없으면 알림 '+tc,tc<=2&&!n(()=>1));G.en=100;toast=_t;
// 마우스로 누른 칸
at(X0+3,Y0,0);S(2.5);const M1=(x,y)=>{IN.mx=((x*16+8)-camx)*Z;IN.my=((y*16+8)-camy)*Z};M1(X0+4,Y0);IN.mouse=1;IN.hold=1;worldClick();S(1);M1(X0+2,Y0);S(1);IN.hold=0;ok('마우스를 누른 채 옮기기 '+n(()=>1),G.till.farm[key(X0+4,Y0)]&&G.till.farm[key(X0+2,Y0)]&&n(()=>1)===2);
// 말 걸기와 먹기는 되풀이하지 않음
sel('potato');at(X0,Y0,1);IN.hold=1;useKey();S(2);ok('먹기는 물어보고 한 번 '+UI.length,UI.length<=1);IN.hold=0;UI.length=0;
// 울타리
sel('fence');const f0=Object.keys(G.put.farm).length;G.till.farm={};at(X0,Y0,1);IN.hold=1;useKey();S(1);M1(X0,Y0+1);IN.hold=0;ok('울타리는 앞 칸 하나',Object.keys(G.put.farm).length<=f0+1);for(const q in G.put.farm)if(G.put.farm[q].k==='fence')delete G.put.farm[q];
sel('path');walk(5);const pn=Object.values(G.put.farm).filter(o=>o.k==='path').length;ok('걸으며 길 놓기 '+pn,pn>=5);for(const q in G.put.farm)if(G.put.farm[q].k==='path')delete G.put.farm[q];
// 조이스틱을 놓아도 행동 단추는 이어짐
IN.joy={id:7,on:1,x0:0,y0:0,x:0,y:0};IN.hold=1;$c.dispatchEvent(new PointerEvent('pointerup',{pointerId:7}));ok('조이스틱을 놓아도 이어짐',IN.hold===1&&!IN.joy);IN.hold=0;
// 가까운 상자의 재료
at(X0,Y0,1);S(.1);G.inv=G.inv.map((s,i)=>i<6&&s&&isTool(s.k)?s:null);const fr=[];for(let y=Y0-6;y<Y0+7;y++)for(let x=X0-3;x<X0+9;x++)if(M.ok(x,y)&&!G.put.farm[key(x,y)])fr.push([x,y]);const mk=(p,id,A)=>{G.put.farm[key(...p)]={k:'chest',id};G.chest[id]=A.concat(Array(24-A.length).fill(null))};mk(fr[0],'cA',[{k:'wood',n:60,q:0}]);mk(fr[1],'cB',[{k:'stone',n:40,q:0},{k:'potato',n:95,q:0}]);S();
ok('가까운 상자 '+nearChests().length,nearChests().length>=2&&kcount('wood')===60);
ok('상자 재료로 25개',makeMany('fence',{wood:1},25)===25&&count('fence')===25&&kcount('wood')===35);S();
ok('재료만큼만',makeMany('bench',{wood:10,stone:2},25)===3&&kcount('wood')===5&&kcount('stone')===34);S();
for(let i=0;i<36;i++)if(!G.inv[i])G.inv[i]={k:'glass',n:99,q:0};const b0=JSON.stringify([G.inv,G.chest]);ok('가방이 차면 재료가 그대로',makeMany('path',{stone:1},5)===0&&JSON.stringify([G.inv,G.chest])===b0);G.inv=G.inv.map(s=>s&&s.k==='glass'?null:s);
G.inv[20]={k:'potato',n:10,q:0};G.inv[21]={k:'stone',n:5,q:0};G.inv[22]={k:'wood',n:7,q:0};G.inv[23]={k:'leaf',n:2,q:0};G.keep={wood:1};S();sendNear();const tot=(id,k)=>G.chest[id].reduce((a,s)=>a+(s&&s.k===k?s.n:0),0);ok('나눠 넣기',tot('cB','potato')===105&&tot('cB','stone')===39&&!G.inv[20]&&G.inv[22].n===7&&G.inv[23].n===2&&G.chest.cB.every(s=>!s||s.n<=99));
G.inv[30]={k:'wood',n:3,q:0};G.inv[22]=null;G.inv[33]={k:'gem'in ITEMS?'gem':'leaf',n:1,q:0};sortBag(G.inv,12);ok('잠근 것은 제자리',G.inv[30].k==='wood'&&G.inv[12]);
P.y+=16*3;P.x+=16*12;NCH=null;ok('멀면 못 씀 '+nearChests().length,nearChests().every(c=>c.d<=160));
// 도구 폭
G.lv.t_hoe=1;sel('t_hoe');G.till.farm={};G.en=100;ok('폭 3',toolW('t_hoe')===3);at(X0,Y0,1);useKey();S(.6);const n3=n(()=>1);turnW();G.till.farm={};at(X0,Y0,1);useKey();S(.6);ok('3칸과 1칸 '+n3+' '+n(()=>1),n3===3&&n(()=>1)===1);turnW();ok('다시 3',toolW('t_hoe')===3);
save();ok('저장에 잠금 남음',load(1).keep.wood===1);
return o});console.log(R.join('\n'));
