// node t.mjs script.js  : script gets {p, shot, ev, run}
import {createRequire} from 'module';import fs from 'fs';
const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const [,,scr,w='1366',h='640',touch='0']=process.argv;const b=await chromium.launch();const c=await b.newContext({viewport:{width:+w,height:+h},hasTouch:touch==='1',isMobile:touch==='1',deviceScaleFactor:+(process.env.DPR||1)});const p=await c.newPage();const errs=new Set();p.on('pageerror',e=>errs.add(e.message+' '+(e.stack||'').split('\n').slice(1,4).join(' | ')));p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('#'))console.log(m.text())});
await p.goto(new URL('./index.html',import.meta.url).href);await p.waitForTimeout(500);
await p.evaluate(()=>{window.requestAnimationFrame=()=>0;});await p.waitForTimeout(60);
const ev=(f,a)=>p.evaluate(f,a);
const run=s=>p.evaluate(s=>{const n=Math.round(s*30);for(let i=0;i<n;i++)step(1/30)},s);
const shot=async n=>{await p.evaluate(()=>step(1/60));await p.screenshot({path:'/tmp/'+n+'.png'})};
// 시작 상태 만들기
const start=(o={})=>p.evaluate(o=>{const g=newGame(1,'하늘',{skin:1,hair:1,hc:0,top:0,bot:0});startPlay(g);spawnForage();spawnForage();newAsk();Object.assign(G,o)},o);
try{const f=new Function('process','p','ev','run','shot','start','fs','return (async()=>{'+fs.readFileSync(scr,'utf8')+'})()');await f(process,p,ev,run,shot,start,fs)}catch(e){console.log('FAIL',e.message.slice(0,900))}
for(const e of errs)console.log('ERR',e.slice(0,600));await b.close();
