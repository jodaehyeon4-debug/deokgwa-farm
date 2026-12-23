const st=()=>ev(()=>JSON.stringify({mode,ui:UI.map(u=>u.t||u.type||u.k||'?'),x:typeof P!=='undefined'&&P?Math.round(P.x):0,y:typeof P!=='undefined'&&P?Math.round(P.y):0,ROT}));
const go=async s=>{await run(s)};
const tapU=async(ux,uy)=>{const q=await ev(([x,y])=>{const d=W/IW;const lx=x*U/d,ly=y*U/d;return ROT?[innerWidth-ly,lx]:[lx,ly]},[ux,uy]);await p.touchscreen.tap(q[0],q[1]);await go(.2)};
const hots=()=>ev(()=>{step(1/60);return HOT.map(h=>({x:h.x,y:h.y,w:h.w,h:h.h,s:h.id||h.n||''}))});
await go(.5);console.log(await st());console.log(JSON.stringify(await hots()));
const tapHot=async i=>{const h=(await hots())[i];await tapU(h.x+h.w/2,h.y+h.h/2)};
await tapHot(0);console.log('슬롯',await st());await shot('t1');
const L=await hots();console.log(L.length);
const r=await p.evaluate(()=>{const i=[...document.querySelectorAll('input')].find(i=>i.offsetParent!==null||i.style.display!=='none');if(!i)return null;const b=i.getBoundingClientRect();return[b.x,b.y,b.width,b.height]});console.log('입력칸',JSON.stringify(r));
if(r){await p.touchscreen.tap(r[0]+r[2]/2,r[1]+r[3]/2);await p.keyboard.type('하늘이');await go(.2);console.log('이름',await p.evaluate(()=>document.activeElement.value))}
await shot('t2');
const s=L.reduce((a,b,i)=>b.x+b.y*3>L[a].x+L[a].y*3?i:a,0);await tapHot(s);await go(1);console.log('출발',await st());await shot('t3');
await ev(()=>{UI.length=0});await go(.5);
await start();await go(.5);console.log(await st());
// 막대 밀기 (CDP)
const cdp=await p.context().newCDPSession(p);
const toScr=(ux,uy)=>ev(([x,y])=>{const d=W/IW;const lx=x*U/d,ly=y*U/d;return ROT?[innerWidth-ly,lx]:[lx,ly]},[ux,uy]);
const a=await toScr(50,220),b=await toScr(50,250);
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a[0],y:a[1]}]});await go(.1);
await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:b[0],y:b[1]}]});await go(1);console.log('아래로',await st());
await shot('t4');await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await go(.3);
// 화면 단추 모두
for(let i=0;i<(await hots()).length;i++){const h=(await hots())[i];if(!h||h.w>250)continue;await tapHot(i);const q=await st();console.log(i,Math.round(h.x),Math.round(h.y),Math.round(h.w)+'x'+Math.round(h.h),q);await ev(()=>{UI.length=0});await go(.1)}
