// 모든 창을 열어 글자 겹침, 화면 밖, 작은 단추를 찾고 화면을 찍는다. T=태그 PIC=1
const T=process.env.T||'a',PIC=process.env.PIC;
await start({money:12345,day:9});
await ev(([t])=>{IN.touch=t;for(const k in G.npc){G.npc[k].met=1;G.npc[k].p=ri(0,1000)}G.year=2;G.q=9;G.flags.green=G.flags.coop=G.flags.bike=1;
 let i=0;for(const k of['potato','carrot','s_tomato','s_lettuce','d_salad','compost','wood','stone','coal','iron','honey','camellia','sprinkler','chest','bench','egg','lettuce','strawberry','cabbage','radish'])give(k,ITEMS[k]?37:0,i++%3,1);
 for(const k in ITEMS)if(!k.startsWith('s_')&&!k.startsWith('t_')&&(k.length*7)%3)G.col[k]=1;
 G.stat={};for(const k of Object.keys(CROPS).slice(0,14))G.stat[k]=ri(1,90);for(let d=1;d<9;d++)G.hist.push([0,d,ri(0,900),4]);G.dlog=[[0,1,['처음 온 날이에요. 할머니와 저녁을 먹었어요.']],[0,2,['감자를 심었어요.','마루와 이야기했어요.']]];
 G.letters=[];for(const k of['maru','noeul','sosik'])G.letters.push({w:k,s:0,d:3,y:1,t:'안녕, {p}! 오늘은 텃밭에서 있었던 일을 적어 보내. 다음에 같이 놀자.'});
 for(const o of ['wood','stone'])give(o,30,0,1);G.pages=[1,1,1,1];G.vb=G.vb||{};},[+(process.argv[5]||0)]);
let S=[['hud',0],...['bag','craft','friends','obs','dex','diary','cal','map','set'].map(t=>['menu',t]),
...['chest:home','ship','shop:dallae','shop:ttukttak','cook','seedlib','board','book','pc','pc:1','pc:2','scope','asknote','tv','piano','trade','show','kimjang','teacher','teacher:1','teacher:2','teacher:3','radio','cafe','cart','letters','museum','relic','stars','vbook','mach','animals','lift','relay','snow5','songpyeon','swing','mydiary','lens','fact','catch','page','mail','night','morning','talk','talkq','ask','make','title']].map(s=>Array.isArray(s)?s:s.split(':'));
if(process.env.ONLY)S=S.filter(s=>process.env.ONLY.split(',').includes(s[0]+(s[1]?'_'+s[1]:'')));
await ev(()=>{const _t=tx,_h=hot;window.TX=[];window.CLIP=0;tx=(t,x,y,c,o)=>{o=o||{};t=String(t);if(t.trim()&&ctx.globalAlpha>.3){const w=tw(t,o.f,o.m),m=o.m||1;TX.push([t,o.a==='center'?x-w/2:o.a==='right'?x-w:x,y,w,(o.f==='s'?10:12)*m])}_t(t,x,y,c,o)}});
const out={};for(const[k,a]of S){const r=await ev(([k,a])=>{try{UI.length=0;TOAST.length=0;BAN=null;title2=null;mode='play';if(M.id!=='farm'){enter('farm','door',2)}FA=0;fadeCb=null;P.lock=0;
 if(k==='hud'){}else if(k==='title'){save();toTitle()}else if(k==='menu'){TAB=a;PG=0;openUI('menu')}else if(k==='shop')openUI('shop',{who:a});else if(k==='chest')openUI('chest',{id:'home'});else if(k==='pc')openUI('pc',{m:+a||0});else if(k==='teacher')openUI('teacher',{p:+a||0});
 else if(k==='lens'){const q=Object.keys(G.till.farm)[0].split(',').map(Number);openUI('lens',{x:q[0],y:q[1]})}else if(k==='fact')openUI('fact',{it:'camellia',isNew:1});else if(k==='catch')openUI('catch',{it:Object.keys(ITEMS).find(q=>ITEMS[q].t==='fish')});else if(k==='page')openUI('page',{n:0});
 else if(k==='mail'){G.mail=[{who:'ijang',t:'퇴비를 조금 보낸다. 갈아 둔 흙에 뿌리고 심으면 된단다. 흙도 밥을 먹어야지.',gift:'compost',n:6}];openUI('mail')}
 else if(k==='night'){sleep();for(let i=0;i<120&&!UI.length;i++)step(.033);for(let i=0;i<150;i++)step(.033)}
 else if(k==='morning'){G.ship=[{k:'potato',n:8,q:0},{k:'carrot',n:3,q:1}];const rep=newDay();openUI('morning',{rep});for(let i=0;i<120;i++)step(.033)}
 else if(k==='talk'){openUI('talk',{L:[['halmeoni',0,'이 이야기는 조금 길단다. 처음 이 마을에 왔을 때 할머니도 너처럼 창밖만 보고 있었지. 그런데 어느 날 누가 문을 두드리더구나. {p}, 너도 곧 그 소리를 듣게 될 거야.']]});UI[0].c=999}
 else if(k==='talkq'){openUI('talk',{L:[['q','어떻게 대답할까요?',[['좋아, 같이 가자!',0,'maru',1,'가자'],['오늘은 조금 쉬고 싶어.',0,'maru',0,'그래'],['다른 친구도 불러도 될까?',0,'maru',0,'그래']]]]})}
 else if(k==='relic')openUI('relic',{r:RELIC[0].k,isNew:1});else if(k==='mach')openUI('mach',{o:{k:Object.keys(MACH).sort((a,b)=>MACH[b].R.length-MACH[a].R.length)[0]}});else if(k==='animals'){G.barn=[];G.hay=5;openUI('animals')}
 else if(k==='ask')openUI('ask',{x:'오늘은 이만 자고 내일 다시 시작할까요?',o:[['아니요, 조금 더 있을래요',()=>{}],['네, 잘래요',()=>{}]]});
 else if(k==='make'){mode='title';openUI('make',{slot:1})}
 else openUI(k,{});
 for(let i=0;i<4;i++)step(.033);TX.length=0;step(.033);const L=TX.slice(),o=[],cs=W/innerWidth/U;
 if(k!=='hud'&&k!=='title'){const inU=0}
 L.forEach((a,i)=>{if(a[1]<-1||a[1]+a[3]>UW+1||a[2]<-2||a[2]+a[4]>UH+1)o.push('밖 '+a[0].slice(0,24));for(let q=i+1;q<L.length;q++){const b=L[q];const w=Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]),h=Math.min(a[2]+a[4],b[2]+b[4])-Math.max(a[2],b[2]);if(w>3&&h>4&&!(a[0]===b[0]))o.push('겹침 ['+a[0].slice(0,18)+'] ['+b[0].slice(0,18)+']')}});
 HOT.forEach((h,i)=>{if(!h.inv&&(h.x<0||h.x+h.w>UW||h.y<0||h.y+h.h>UH))o.push('단추 밖 '+i);for(let q=i+1;q<HOT.length;q++){const b=HOT[q];if(h.inv||b.inv)continue;const w=Math.min(h.x+h.w,b.x+b.w)-Math.max(h.x,b.x),v=Math.min(h.y+h.h,b.y+b.h)-Math.max(h.y,b.y);if(w>2&&v>2&&k!=='title'&&a!=='map')o.push('단추 겹침 '+i+' '+q)}});
 return[o.slice(0,8),UW,UH,U,HOT.some(h=>h.esc)?'':'닫기없음']}catch(e){return[['ERR '+e.message+(e.stack||'').split('\n')[1]]]}},[k,a]);
 const n=k+(a&&a!=='home'?'_'+a:'');if(!out.size){out.size=r.slice(1,4)}if(r[0].length||r[4])console.log(n,r[4]||'',r[0].join(' / '));if(PIC)await p.screenshot({path:'/tmp/ux/'+T+'_'+n+'.jpg',type:'jpeg',quality:80})}
console.log('SIZE',out.size);
