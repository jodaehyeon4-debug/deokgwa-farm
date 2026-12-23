// ===== 지도 =====
let HOMEW='',HOMEF=-1;const SPR={},BL2={};// key -> canvas cache
function spr(key,s,lit){const k=key+'|'+s+'|'+(lit?1:0);let c=SPR[k];if(c)return c;const a=key.split(':');let p;switch(a[0]){case'tree':p=TREE[a[1]](s,+a[2]||0);break;case'nat':p=NAT[a[1]](s,+a[2]||0);break;
  case'b':p=BLD[a[1]](...(a[1]==='school'||a[1]==='gym'||a[1]==='annex'||a[1]==='kinder'||a[1]==='house'||a[1]==='shop'||a[1]==='workshop'||a[1]==='clinic'||a[1]==='post'||a[1]==='teahouse'?[s,lit]:a[1]==='cottage'?[s,lit,+a[2]]:a[1]==='lamp'?[lit]:a[1]==='coop'||a[1]==='green'?[s,+a[2]]:a[1]==='pavilion'||a[1]==='sandpit'?[s]:a.slice(2).map(Number)));break;
  case'f':p=F[a[1]](...a.slice(2).map(v=>isNaN(+v)?v:+v),...(a[1]==='window'?[s]:[]));break;case'b2':p=BL2[a[1]](s,lit,a[2]);break;case'item':p=ITEMART[a[1]]();break;case'crop':p=CROPART[a[1]](+a[2]);break}
  return SPR[k]=p.cv()}
class MapB{constructor(id,w,h,base,o){Object.assign(this,{id,w,h,g:new Uint8Array(w*h).fill(base),sol:new Uint8Array(w*h),objs:[],warps:[],spots:{},acts:[],paint:[],lights:[],seed:id.length*13+w},o||{})}
  r(t,x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<this.w&&j<this.h)this.g[j*this.w+i]=t;return this}
  blob(t,x,y,rx,ry){for(let j=0;j<this.h;j++)for(let i=0;i<this.w;i++){const a=(i+.5-x)/rx,b=(j+.5-y)/ry;if(a*a+b*b<=1)this.g[j*this.w+i]=t}return this}
  path(t,pts,w){for(let k=0;k+1<pts.length;k++){let[x0,y0]=pts[k],[x1,y1]=pts[k+1];const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2||1;for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n-(w-1)/2),y=Math.round(y0+(y1-y0)*i/n-(w-1)/2);this.r(t,x,y,w,w)}}return this}
  block(x,y,w,h,v){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<this.w&&j<this.h)this.sol[j*this.w+i]=v===undefined?1:v;return this}
  // 밑변 가운데 기준 물체
  o(key,x,y,o){o=o||{};const q=Object.assign({key,x:x*16+8+(o.dx||0),y:(y+1)*16+(o.dy||0),a:'c'},o);if(o.w!==0)this.block(x-((o.w||1)-1>>1),y-(o.h||1)+1,o.w||1,o.h||1);this.objs.push(q);if(o.act)this.acts.push({x:x-((o.w||1)-1>>1),y:y-(o.h||1)+1,w:o.w||1,h:o.h||1,act:o.act,o:q});return q}
  // 왼쪽 아래 기준(건물, 가구)
  bl(key,x,y,w,h,o){o=o||{};const q=Object.assign({key,x:x*16+(o.dx||0),y:(y+1)*16+(o.dy||0),a:'l'},o);this.block(x,y-h+1,w,h);this.objs.push(q);if(o.act)this.acts.push({x,y:y-h+1,w,h,act:o.act,o:q});return q}
  act(x,y,w,h,act){this.acts.push({x,y,w,h,act});return this}
  warp(x,y,w,h,to,tx,ty,dir,o){this.warps.push(Object.assign({x,y,w,h,to,tx,ty,dir},o||{}));return this}
  spot(n,x,y,d){this.spots[n]=[x,y,d||0];return this}
  ok(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h&&!this.sol[y*this.w+x]}
  gt(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.g[y*this.w+x]:-1}
}
const MAPDEF={},MAPNAME={campus:'덕과초등학교',farm:'덕과초 텃밭',forest:'솔숲과 개울',village:'덕과 마을',school:'학교 안',home:'할머니 댁',shop:'달래 씨앗가게',workshop:'뚝딱 공방',green:'유리 온실',coop:'닭장',gym:'강당'};
const BX=20,FY=16; // 본관 왼쪽 타일, 앞면 바닥 줄
const doorTile=k=>{const[x,w]=SCHX[k];return BX+Math.floor((x+(k==='lobby'?56:9+(w-18)*.83))/16)};
const roomC=k=>{const[x,w]=SCHX[k];return BX*16+x+w/2};
function forestEdge(m,x,y,w,h,r,dens){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){if(m.sol[j*m.w+i])continue;m.block(i,j,1,1);if((i+j*2)%3===0&&r()<(dens||.9))m.objs.push({key:'tree:pine:'+(r()*5|0),x:i*16+8+(r()*8-4|0),y:(j+1)*16+(r()*6-3|0),a:'c',big:1})}}
MAPDEF.campus=()=>{const m=new MapB('campus',100,60,T.GRASS),r=mulberry(12);
  // 포장, 데크, 초록길, 운동장
  m.r(T.PAVE,18,FY+2,66,7);m.r(T.DECK,BX,FY,60,2);m.r(T.TRACK,16,24,70,2);m.r(T.TRACK,16,9,2,16);m.r(T.TRACK,84,9,2,16);m.r(T.PAVE,80,9,4,16).r(T.PAVE,18,9,2,16);
  m.r(T.SAND,27,29,44,15);m.r(T.DIRT,86,24,14,2);m.r(T.PAVE,20,26,4,28);m.r(T.PAVE,46,26,4,3);m.r(T.ROAD,0,54,100,4);m.r(T.PAVE,0,52,100,2);m.r(T.PAVE,71,44,22,8);m.r(T.PAVE,24,46,47,6);m.r(T.SAND,2,17,13,7);
  m.block(BX,0,60,FY);
  const d=(k,to)=>{const x=doorTile(k);m.block(x,FY-1,k==='lobby'?2:1,1,0);m.warp(x,FY-1,k==='lobby'?2:1,1,'school','door_'+k,0,2)};
  for(const[k]of SCH)d(k);
  m.objs.push({key:'b:school',x:BX*16,y:FY*16+17,a:'l',sy:FY*16-8,big:0});
  // 난간, 계단
  const L=doorTile('lobby');m.block(BX,FY+2,60,1);m.block(BX-1,FY,1,3);m.block(BX+60,FY,1,3);m.r(T.STEP,L-1,FY+2,4,2).block(L-1,FY+2,4,1,0);
  const slides={};for(const k of['science','g6','g5','g4','g3','g2','g1'])slides[Math.floor(roomC(k)/16)-1]=k;
  for(let x=BX;x<BX+60;x++){if(x>=L-1&&x<L+3)continue;let sl=0;for(const s in slides)if(x===+s||x===+s+1)sl=1;m.objs.push({key:'b:rail:'+(x%4===0?1:0),x:x*16,y:(FY+3)*16-2,a:'l',sy:(FY+2)*16+10,hide:0});}
  for(const s in slides){const cx=roomC(slides[s]);m.objs.push({key:'b:sandpit',x:cx-38,y:20*16+44,a:'l',flat:1});m.objs.push({key:'b:slide',x:cx-15,y:21*16+6,a:'l',sy:20*16+4});m.block(Math.floor((cx-8)/16),19,2,2);m.act(Math.floor((cx-8)/16),FY+2,2,1,{t:'slide',x:cx,y0:FY*16+24,y1:22*16+4})}
  // 경사로
  m.r(T.DECK,L-13,FY+3,12,1);for(let x=L-13;x<L-1;x++){m.objs.push({key:'b:rail:0',x:x*16,y:(FY+5)*16-6,a:'l',sy:(FY+4)*16+4,crop:14});}m.block(L-13,FY+4,12,1);
  // 이웃 건물
  m.bl('b:kinder',2,15,12,7,{big:0});m.objs.push({key:'b:annex',x:87*16-8,y:14*16,a:'l'});m.block(86,7,13,7);m.bl('b:gym',73,45,19,10,{});m.block(81,45,4,1,0);m.warp(81,45,4,1,'gym','in',0,2);
  m.objs.push({key:'b:awning:7',x:80*16-8,y:15*16+4,a:'l',sy:15*16+4});m.objs.push({key:'b:awning:6',x:67*16-8,y:46*16,a:'l'});
  m.o('b:playset',7,21,{w:4,h:2,act:{t:'say',x:'유치원 동생들의 놀이터예요. 미끄럼틀이 아직 따뜻해요.'}});
  m.o('b:flag',42,22,{w:2,h:1,act:{t:'say',x:'태극기가 바람에 펄럭여요. 바람의 방향을 알 수 있어요.'}});
  m.o('b:tramp',91,21,{w:3,h:2,act:{t:'tramp'}});m.o('b:goal',28,38,{w:2,h:3});m.objs.push({key:'b:goal',x:68*16,y:39*16,a:'l',flip:1});m.block(68,36,2,3);
  for(let i=0;i<4;i++)m.o('b:bike:'+(i%3),76+i*2,FY+3,{w:1,h:1,dy:4,act:{t:'say',x:'친구들의 자전거예요. 바구니에 솔방울이 들어 있어요.'}});
  m.o('b:sign',24,51,{act:{t:'say',x:'↑ 덕과초등학교   → 텃밭   ↓ 덕과 마을'}});m.o('b:sign',88,23,{act:{t:'say',x:'→ 덕과초 텃밭. 작은 발자국이 많이 찍혀 있어요.'}});m.o('b:busstop',34,53,{w:4,h:1,act:{t:'say',x:'하루에 몇 번만 오는 버스예요. 기다리는 동안 하늘을 볼 수 있어요.'}});
  // 나무
  for(let i=0;i<9;i++)m.o('tree:cherry:'+i,28+i*5,45,{w:1,h:1,big:1});for(let i=0;i<4;i++)m.o('tree:ginkgo:'+i,25,29+i*4,{big:1});for(let i=0;i<3;i++)m.o('tree:oak:'+i,72,28+i*3,{big:1});
  for(const[x,y]of[[4,28],[9,31],[14,28],[5,36],[12,39],[7,45],[15,47],[3,49]])m.o('tree:'+(x%2?'oak':'cherry')+':'+x,x,y,{big:1});m.r(T.STONE,8,33,4,1);m.o('item:bench',10,34,{w:1});
  for(const[x,y]of[[30,26],[40,26],[56,26],[66,26],[75,26],[13,26]])m.o('nat:flowerbed:'+x,x,y,{w:2});for(const[x,y]of[[26,28],[70,28],[2,32],[13,34],[96,30],[90,28]])m.o('nat:bush:'+x,x,y,{w:2});
  for(const[x,y]of[[19,28],[24,40],[52,27],[72,27],[93,48],[19,44]]){m.o('b:lamp',x,y,{});m.lights.push([x*16+8,y*16-26,46])}
  forestEdge(m,86,0,14,7,r);forestEdge(m,0,0,20,6,r);forestEdge(m,95,8,5,14,r,.7);forestEdge(m,93,27,7,24,r,.8);forestEdge(m,0,8,1,42,r,.9);for(let i=1;i<100;i+=4)m.objs.push({key:'nat:bush:'+i,x:i*16,y:60*16-2,a:'c'});m.block(0,58,100,2);m.block(0,54,1,4);for(let i=0;i<15;i++)for(let j=0;j<3;j++)m.objs.push({key:'tree:pine:'+((i*3+j)%5),x:(20.5+i*4.1+(j%2)*2)*16,y:(1.5+j*1.6)*16,a:'c'});
  for(const k of['lobby','g5','g3','g1','care'])m.lights.push([roomC(k),FY*16-20,60]);
  m.warp(99,24,1,2,'farm','west',0,1);m.warp(99,54,1,4,'village','west',0,1);
  m.paint.push((p,s)=>{const c='#f7f2e2';const G=(x,y)=>{if(x>=0&&y>=0&&x<p.w&&y<p.h)p.set(x,y,c)};const x0=29*16,x1=69*16,y0=31*16,y1=43*16-4;if(s!==3){for(let x=x0;x<x1;x++)for(let k=0;k<2;k++){if((x*7)%11){G(x,y0+k);G(x,y1+k)}}for(let y=y0;y<y1;y++)for(let k=0;k<2;k++)if((y*5)%9){G(x0+k,y);G(x1+k,y);G((x0+x1>>1)+k,y)}for(let i=0;i<500;i++){const a=i/500*TAU;G((x0+x1>>1)+Math.cos(a)*46,(y0+y1>>1)+Math.sin(a)*40);G((x0+x1>>1)+Math.cos(a)*45,(y0+y1>>1)+Math.sin(a)*39)}}
    for(let x=18*16;x<84*16;x++)p.set(x,23*16+12,'#f4c83a').set(x,23*16+13,'#f4c83a');for(let x=16*16;x<86*16;x++)p.set(x,24*16+1,'#f4f4ee').set(x,26*16-2,'#f4f4ee');for(let x=0;x<p.w;x++)if((x>>4)%3<2)p.set(x,56*16-1,'#f4f0e0').set(x,56*16,'#f4f0e0')});
  m.spot('farm',98,24,3).spot('road',98,55,3).spot('gate',22,50,0).spot('bench',11,35,0).spot('field',48,36,0).spot('field2',40,38,1).spot('field3',56,34,3).spot('deck',50,17,0).spot('tree',29,47,0).spot('yard',55,23,0).spot('gym',82,46,0).spot('kid',10,24,2).spot('stairs',L,21,0).spot('flower',57,27,2);
  for(const[k]of SCH)m.spot('d_'+k,doorTile(k),FY,0);return m};
MAPDEF.farm=()=>{const m=new MapB('farm',66,52,T.GRASS),r=mulberry(5);
  m.path(T.DIRT,[[0,24],[20,24],[31,16],[31,13]],2);m.path(T.DIRT,[[20,24],[20,42],[30,43]],2);m.path(T.DIRT,[[31,16],[44,16],[45,0]],2);m.path(T.DIRT,[[44,16],[58,17]],2);
  m.r(T.SOIL,23,20,24,19);
  // 학교 틀밭 네 개
  for(let i=0;i<4;i++){m.r(T.SOILB,4+i*4,15,3,4);m.objs.push({key:'b:bedwood:3:4',x:(4+i*4)*16-4,y:19*16+5,a:'l',flat:1})}
  m.o('b:sign',3,20,{act:{t:'say',x:'학교 틀밭이에요. 네모난 틀 안의 흙은 부드러워서 처음 농사짓기에 좋아요.'}});
  m.bl('b:house',26,12,11,6,{});m.block(31,12,1,1,0);m.warp(31,12,1,1,'home','in',0,2);m.lights.push([26*16+84,12*16-20,56]);
  m.bl('b:mailbox',38,12,1,1,{act:{t:'mail'}});m.bl('b:shipbox:0',40,12,2,1,{act:{t:'ship'},id:'ship'});m.o('b:well',24,14,{w:2,h:1,act:{t:'water'}});
  m.o('tree:persimmon:2',22,11,{big:1});m.o('tree:persimmon:4',39,9,{big:1});m.o('tree:cherry:3',17,11,{big:1});m.o('tree:oak:3',12,11,{big:1});
  m.objs.push({key:'coop',x:48*16,y:15*16,a:'l'});m.block(48,11,6,4);m.acts.push({x:48,y:12,w:6,h:3,act:{t:'coop'}});m.objs.push({key:'green',x:56*16,y:16*16,a:'l'});m.block(56,10,8,6);m.acts.push({x:56,y:11,w:8,h:5,act:{t:'green'}});
  m.blob(T.WATER,55,41,8,6.5);for(const[x,y]of[[51,40],[57,44],[59,39]])m.objs.push({key:'nat:lily:'+x,x:x*16+8,y:y*16+12,a:'c',flat:1});for(const[x,y]of[[46,42],[63,43],[53,48]])m.o('nat:reed:'+x,x,y,{});
  for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++)if(m.gt(i,j)===T.WATER)m.block(i,j,1,1);
  forestEdge(m,0,0,43,4,r);forestEdge(m,48,0,18,6,r);forestEdge(m,0,4,2,18,r,.8);forestEdge(m,0,28,3,24,r,.8);m.block(0,49,66,3);for(let i=1;i<66;i+=3)m.objs.push({key:'nat:bush:'+i,x:i*16+8,y:52*16-3-(i%2)*8,a:'c'});forestEdge(m,64,6,2,42,r,.8);
  for(const[x,y]of[[8,30],[13,34],[6,40],[15,44],[60,24],[62,32],[57,28],[10,7]])m.o('tree:'+['oak','cherry','oak','persimmon'][x%4]+':'+x,x,y,{big:1});for(const[x,y]of[[5,33],[17,29],[11,40],[60,20],[50,24],[46,8],[41,6]])m.o('nat:bush:'+x,x,y,{w:2});
  m.o('b:lamp',21,18,{});m.lights.push([21*16+8,18*16-26,46]);m.o('nat:flowerbed:1',27,14,{w:2});m.o('nat:flowerbed:2',35,14,{w:2});
  m.warp(0,23,1,4,'campus','farm',0,3);m.warp(44,0,3,1,'forest','south',0,2);
  m.spot('west',1,24,1).spot('north',45,1,0).spot('door',31,13,0).spot('beds',12,20,2).spot('field',30,19,0).spot('pond',45,40,1).spot('yard',34,15,0).spot('scene',33,16,3).spot('scene2',31,16,1);return m};
MAPDEF.forest=()=>{const m=new MapB('forest',68,54,T.GRASS),r=mulberry(31);
  m.path(T.WATER,[[54,0],[52,10],[44,18],[42,28],[36,36],[22,42],[8,45],[0,46]],4);m.path(T.DIRT,[[32,53],[32,45],[31,34],[24,28],[20,24]],2);m.path(T.DIRT,[[30,34],[40,26],[52,24],[58,16]],2);
  m.blob(T.DIRT,19,24,6,3.6);m.r(T.STONE,16,26,8,2);
  // 다리 두 곳
  const br=(x,y,w,h,k)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)m.g[j*m.w+i]=T.DECK;};
  for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++)if(m.gt(i,j)===T.WATER)m.block(i,j,1,1);
  br(29,36,5,6);m.block(29,36,5,6,0);m.block(28,36,1,6);m.block(34,36,1,6);br(39,24,7,3);m.block(39,24,7,3,0);
  m.paint.push(p=>{const e=(x,y,w,h)=>{p.rect(x,y,w,h,RBr[3]).h_(x,y,w,RBr[4]).h_(x,y+h-1,w,RBr[0])};e(29*16-3,36*16,4,96);e(34*16-1,36*16,4,96);e(39*16,24*16-3,112,4);e(39*16,27*16-1,112,4)});
  m.objs.push({key:'tree:giant',x:19*16+8,y:24*16+4,a:'c',big:1});m.block(18,23,3,1);m.act(17,23,5,2,{t:'giant'});
  for(const[x,y]of[[13,28],[26,22]])m.o('item:bench',x,y,{act:{t:'say',x:'느티나무 그늘 아래의 의자예요. 바람 소리가 들려요.'}});
  forestEdge(m,0,0,50,4,r);forestEdge(m,58,0,10,10,r);forestEdge(m,0,4,4,38,r,.8);forestEdge(m,63,10,5,44,r,.8);forestEdge(m,0,50,31,4,r,.8);forestEdge(m,35,50,33,4,r,.8);forestEdge(m,40,42,10,8,r,.5);
  const taken=(x,y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const t=m.gt(x+i,y+j);if(t!==T.GRASS||m.sol[(y+j)*m.w+x+i])return 1}return 0};
  for(let k=0;k<72;k++){const x=5+r()*57|0,y=6+r()*42|0;if(taken(x,y)||Math.hypot(x-19,y-20)<8||(x>50&&y<24&&y>10))continue;m.o('tree:'+['pine','oak','pine','cherry','ginkgo','oak'][r()*6|0]+':'+(r()*6|0),x,y,{big:1})}
  for(let k=0;k<20;k++){const x=5+r()*57|0,y=6+r()*42|0;if(taken(x,y))continue;m.o(['nat:bush:','nat:rock:','nat:stump:'][r()*3|0]+k,x,y,{})}
  for(const[x,y]of[[47,20],[39,30],[24,44],[12,47],[50,8]])if(m.ok(x,y))m.o('nat:reed:'+x,x,y,{});
  m.warp(31,53,4,1,'farm','north',0,0);m.spot('south',32,52,2).spot('tree',22,26,3).spot('tree2',16,26,1).spot('stream',38,28,1).spot('bridge',31,35,0).spot('deep',56,18,0).spot('log',26,30,0);return m};
MAPDEF.village=()=>{const m=new MapB('village',76,50,T.GRASS),r=mulberry(8);
  m.r(T.ROAD,0,26,76,4);m.r(T.PAVE,0,24,76,2);m.r(T.PAVE,0,30,76,1);
  m.bl('b:shop',8,22,9,5,{dy:4});m.block(12,22,1,1,0);m.warp(12,22,1,1,'shop','in',0,2);m.bl('b:workshop',24,22,9,5,{dy:4});m.block(26,22,2,1,0);m.warp(26,22,2,1,'workshop','in',0,2);
  m.bl('b:cottage:0',38,22,8,4,{dy:4,act:{t:'say',x:'이장 할아버지 댁이에요. 처마 밑에 제비집이 있어요.'}});m.bl('b:cottage:1',50,22,8,4,{dy:4,act:{t:'say',x:'여울이네 집이에요. 문 앞에 장화가 세 켤레 놓여 있어요.'}});m.bl('b:cottage:2',62,22,8,4,{dy:4,act:{t:'say',x:'마루와 보리 남매네 집이에요. 안에서 웃음소리가 들려요.'}});
  for(const[a,b]of[[12,2],[26,2],[41,2],[53,2],[65,2]])m.r(T.STONE,a,23,b,1);
  // 논
  const paddy=(x,y,w,h)=>{m.r(T.DIRT,x-1,y-1,w+2,h+2);m.r(T.WATER,x,y,w,h)};paddy(8,37,14,8);paddy(25,37,12,8);m.paddies=[[8,37,14,8],[25,37,12,8]];
  for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++)if(m.gt(i,j)===T.WATER)m.block(i,j,1,1);
  m.path(T.DIRT,[[42,31],[42,42],[56,44]],2);m.bl('b:pavilion',52,40,7,2,{act:{t:'say',x:'마을 정자예요. 여름에는 할머니들이 모여 수박을 드세요.'}});m.o('b:well',46,36,{w:2,act:{t:'water'}});
  m.o('b:busstop',20,31,{w:4,act:{t:'say',x:'버스가 떠난 자리에 바람만 남아 있어요.'}});m.o('b:sign',3,23,{act:{t:'say',x:'← 덕과초등학교. 걸어서 5분, 뛰면 2분!'}});m.o('b:sign',19,22,{act:{t:'board'}});
  for(const[x,y]of[[6,33],[14,33],[30,33],[38,33],[50,33],[60,34],[68,33],[63,44],[48,46],[4,42]])m.o('tree:'+['ginkgo','cherry','persimmon','oak'][x%4]+':'+x,x,y,{big:1});for(const[x,y]of[[18,23],[34,23],[47,23],[59,23],[72,23]]){m.o('b:lamp',x,y,{});m.lights.push([x*16+8,y*16-26,48])}for(const[x,y]of[[6,23],[36,23],[48,23],[60,23]])m.o('nat:flowerbed:'+x,x,y,{w:2,h:1});
  for(const[x,y]of[[22,21],[35,20],[47,19],[60,19]])m.o('nat:bush:'+x,x,y,{w:2});for(const k of[[12*16,360],[28*16,350],[42*16,350],[54*16,350],[66*16,350]])m.lights.push([k[0],k[1]-20,50]);
  forestEdge(m,0,0,76,6,r,.8);forestEdge(m,0,6,4,16,r);forestEdge(m,73,6,3,16,r);m.block(0,48,76,2);for(let i=1;i<76;i+=3)m.objs.push({key:'nat:bush:'+i,x:i*16+8,y:50*16-3-(i%2)*8,a:'c'});forestEdge(m,73,32,3,15,r);m.block(75,24,1,7);
  m.paint.push(p=>{for(let x=0;x<p.w;x++)if((x>>4)%3<2)p.set(x,28*16-1,'#f4f0e0').set(x,28*16,'#f4f0e0');});m.paint.push((p,s)=>{const C=[['#7ec850','#4f9a3c','#a8e070'],['#58b04a','#2f7a3a','#8ad868'],['#e6b84a','#b07a2c','#fbe28a'],['#a8926a','#7a6448','#c8b48a']][s],q=mulberry(4);for(const[a,b,w,h]of m.paddies){if(s>1){p.rect(a*16,b*16,w*16,h*16,s===3?'#8a7050':'#b88a3c')}for(let y=b*16+7;y<(b+h)*16-2;y+=7)for(let x=a*16+4;x<(a+w)*16-3;x+=5){const o=q()*2|0,H=s===0?4:s===3?3:7;p.v_(x+o,y-H,H,C[0]).v_(x+o+1,y-H+1,H-1,C[1]).v_(x+o-1,y-H+2,H-2,C[0]);if(s!==3)p.set(x+o,y-H,C[2]);if(s===2)p.set(x+o+2,y-H+1,C[2]).set(x+o+2,y-H+2,C[0])}for(let x=a*16;x<(a+w)*16;x++)p.set(x,b*16,'#6a4c34')}});
  m.warp(0,24,1,7,'campus','road',0,3);m.spot('west',1,25,1).spot('shop',12,24,0).spot('workshop',27,24,0).spot('ijang',42,24,0).spot('pav',50,42,1).spot('well',44,37,1).spot('yeoul',54,24,0).spot('maru',66,24,0).spot('paddy',23,36,3).spot('road',34,25,0);return m};
// ---- 실내 ----
function room(m,x,y,w,h,fl,wall,trim){ // x,y = 바닥 왼쪽 위, 벽은 그 위 3줄
  m.r(fl,x,y,w,h);m.block(x,y,w,h,0);m.paint.push(p=>{const W=ramp(wall,{l:'#ffffff'}),t=trim||'#c9a06a';p.rect(x*16,(y-3)*16,w*16,48,W[3]);for(let i=0;i<w*16;i+=16)p.v_(x*16+i,(y-3)*16,48,mix(W[3],W[2],.35));p.rect(x*16,(y-3)*16,w*16,4,W[4]).h_(x*16,(y-3)*16+4,w*16,W[2]);p.rect(x*16,y*16-9,w*16,9,t).h_(x*16,y*16-9,w*16,mix(t,'#ffffff',.4)).h_(x*16,y*16-1,w*16,mix(t,'#3a2030',.5));for(let i=0;i<w*16;i++)for(let j=0;j<5;j++)if(j<3||(i+j)%2){const k=(y*16+j)*p.w+x*16+i;p.d[k]=dk32(p.d[k],.2-.03*j)}})}
const wallObj=(m,key,x,y,o)=>{m.objs.push(Object.assign({key,x:x*16,y:y*16,a:'l',flat:1},o||{}))};
MAPDEF.school=()=>{const m=new MapB('school',82,38,T.BLACK,{inside:1,seed:2});m.block(0,0,82,38);const OX=2,BY=22,BH=8; // 아래 줄 교실 바닥 시작
  const RW={health:7,science:8,care:8,after:6,lobby:6,g6:7,g5:7,g4:7,g3:7,g2:7,g1:7};let x=OX;const R={};for(const k in RW){R[k]=[x,RW[k]-1];x+=RW[k]}m.R=R;const END=x-1;
  const WALLC={health:'#cfe6de',science:'#cfdcea',care:'#f6dcc4',after:'#f0e2bc',lobby:'#e8e0d0',g6:'#e8def0',g5:'#dcebf4',g4:'#e0efd8',g3:'#f8efc8',g2:'#fae2cc',g1:'#f8d8d4'};
  // 위쪽: 늘봄실, 무대공연장, 도서관, 컴퓨터실, 화장실, 식생활관
  room(m,3,5,8,8,T.CARPET,'#f6dcc4');room(m,13,5,20,10,T.WOOD,'#f2efe8');room(m,33,5,17,10,T.WOOD,'#c4e2da','#7fb8a8');room(m,50,5,10,10,T.WOOD,'#dcdcea');room(m,61,5,6,6,T.TILE,'#d8e6ec','#a8c0cc');room(m,68,5,11,8,T.TILE,'#fbe6c8');
  m.r(T.GREENF,36,8,11,5);m.r(T.FLOOR,16,8,1,1);
  // 복도
  m.r(T.FLOOR,3,15,77,3);m.block(3,15,77,3,0);m.r(T.FLOOR,5,13,2,2).block(5,13,2,2,0);m.r(T.FLOOR,63,11,2,4).block(63,11,2,4,0);m.r(T.FLOOR,72,13,2,2).block(72,13,2,2,0);
  for(const k in R){const[a,w]=R[k];room(m,a,BY,w,BH,k==='lobby'?T.FLOOR:k==='health'||k==='science'?T.TILE:T.WOOD,WALLC[k]);const dx=a+w-2; // 복도로 나가는 문(벽을 뚫음)
    m.r(T.FLOOR,dx,18,1,4).block(dx,18,1,4,0);if(k==='lobby'){m.r(T.FLOOR,a+1,18,4,4).block(a+1,18,4,4,0)}
    m.spot('door_'+k,a+(k==='lobby'?2:1),BY+BH-1,2);const ex=a+(k==='lobby'?2:1);m.r(T.DECK,ex,BY+BH,k==='lobby'?2:1,1).block(ex,BY+BH,k==='lobby'?2:1,1,0);m.warp(ex,BY+BH,k==='lobby'?2:1,1,'campus','d_'+k,0,0);
    m.spot('r_'+k,a+3,BY+4,0)}
  m.paint.push(p=>{ // 벽 윗면과 유리벽
    const top=(x,y,w,h)=>{p.rect(x,y,w,h,'#7a4c38').h_(x,y,w,'#b07c54').h_(x,y+h-1,w,'#3e2228').v_(x+w-1,y,h,'#54302c').v_(x,y,h,'#a87450')};
    for(const k in R){const[a,w]=R[k];top((a+w)*16,(BY-3)*16,16,(BH+3)*16+8);top(a*16-(a===OX?8:4),(BY+BH)*16,w*16+16,8);const ex=a+(k==='lobby'?2:1),ew=k==='lobby'?2:1;p.rect(ex*16,(BY+BH)*16,ew*16,16,'#a65a42').h_(ex*16,(BY+BH)*16+3,ew*16,'#c47a5a').rect(ex*16-2,(BY+BH)*16,2,12,'#3b3f4a').rect((ex+ew)*16,(BY+BH)*16,2,12,'#3b3f4a');
      // 유리벽
      for(let X=a*16;X<(a+w)*16;X++)if(X<ex*16-2||X>(ex+ew)*16+1){p.set(X,(BY+BH)*16+1,'#aed6de').set(X,(BY+BH)*16+2,'#86b8c6').set(X,(BY+BH)*16+3,'#86b8c6').set(X,(BY+BH)*16+4,'#5f93a5');if((X-a*16)%24===0)p.v_(X,(BY+BH)*16,8,'#3b3f4a')}
      // 교실 문틀
      const dx=k==='lobby'?a+1:a+w-2,dw=k==='lobby'?4:1;p.rect(dx*16-2,18*16,2,64,'#b98a55').rect((dx+dw)*16,18*16,2,64,'#b98a55').h_(dx*16-2,18*16,dw*16+4,'#e8c48c');}
    top(OX*16-8,(BY-3)*16,8,(BH+3)*16+8);
    // 위쪽 방 경계
    top(2*16+8,2*16,8,16*16);top(11*16,2*16,16,12*16+8);top(3*16-8,13*16,2*16+8,8);top(7*16,13*16,5*16,8);top(12*16,2*16,16,12*16);top(60*16,2*16,16,12*16+8);top(67*16,2*16,16,12*16);top(79*16,2*16,8,11*16);top(60*16+8,11*16,2*16+8,8);top(65*16,11*16,2*16+8,8);top(67*16+8,13*16,4*16+8,8);top(74*16,13*16,5*16+8,8);top(80*16,14*16-8,8,5*16);
    top(2*16,18*16,16,8);for(const k in R){const[a,w]=R[k];const dx=k==='lobby'?a+1:a+w-2,dw=k==='lobby'?4:1;top(a*16-8,18*16,(dx-a)*16+6,8);top((dx+dw)*16+2,18*16,(a+w-dx-dw)*16+6,8)}
    // 도서관과 홀 사이 기둥, 바닥 이음
    p.rect(33*16-1,5*16,2,10*16,'#c9a06a').rect(50*16-1,5*16,2,10*16,'#c9a06a')});
  // 문턱 위의 벽을 통로로 덮기(칠하는 순서 때문에 마지막)
  m.paint.push(p=>{const fl=getTex(T.FLOOR,0);const cp=(x,y,w,h)=>{for(let j=y*16;j<(y+h)*16;j++)for(let i=x*16;i<(x+w)*16;i++)p.d[j*p.w+i]=fl.d[(j%96)*96+i%96]};for(const k in R){const[a,w]=R[k];const dx=k==='lobby'?a+1:a+w-2,dw=k==='lobby'?4:1;cp(dx,18,dw,4)}cp(5,13,2,2);cp(63,11,2,4);cp(72,13,2,2)});
  // --- 가구 ---
  const desk=(a,b)=>{m.bl('f:desk',a,b,2,1);m.o('f:chairD',a,b-1,{w:0,dy:8,sy:-1});m.o('f:chairD',a+1,b-1,{w:0,dy:8});m.o('f:chairU',a,b+1,{w:0,dy:-3});m.o('f:chairU',a+1,b+1,{w:0,dy:-3})};
  const TIP={g1:'교실에 크레파스 냄새가 나요. 벽에 삐뚤빼뚤한 해바라기 그림이 붙어 있어요.',g2:'창가에 강낭콩 화분이 나란히 놓여 있어요.',g3:'칠판에 배추흰나비의 한살이가 그려져 있어요. 알, 애벌레, 번데기, 어른벌레!',g4:'식물의 한살이 관찰 기록이 붙어 있어요. 떡잎이 나온 날에 별표가 그려져 있어요.',g5:'벽에 긴 연표가 붙어 있어요. 맨 끝에 누가 작게 「우리가 텃밭을 만든 날」이라고 적었어요.',g6:'칠판 구석에 「남은 날을 세지 말고, 남은 날에 심자」라고 적혀 있어요.'};
  for(const k of['g6','g5','g4','g3','g2','g1','after']){const[a,w]=R[k];wallObj(m,'f:board',a,BY-.5,{dx:0});m.act(a,BY-1,4,1,{t:k==='after'?'jeolgi':'jeolgi',x:TIP[k]});m.acts[m.acts.length-1].x0=TIP[k];if(k!=='after'){desk(a,BY+3);desk(a+3,BY+3);desk(a,BY+6-0);desk(a+3,BY+6-0)}else{desk(a+1,BY+3)}}
  m.o('nat:flowerbed:2',R.g2[0]+4,BY+7,{w:2});
  {const[a]=R.health;m.bl('f:bed:#7fc0d8',a,BY+2,2,3,{act:{t:'nap'}});m.bl('f:bed:#f0a8b8',a+2,BY+2,2,3,{act:{t:'nap'}});m.bl('f:chestd',a,BY+6,2,1,{act:{t:'say',x:'소독약과 반창고가 가지런히 들어 있어요.'}});m.o('f:plant:1',a+5,BY+6,{});wallObj(m,'f:clock',a+4,BY-1.6)}
  {const[a]=R.science;m.bl('f:lab',a,BY+2,3,1);m.bl('f:scope',a+3,BY+2,1,1,{act:{t:'scope'},dx:-2});m.bl('f:lab',a+1,BY+5,3,1);wallObj(m,'f:poster:pea',a,BY-.9);wallObj(m,'f:poster:whitebfly',a+1.5,BY-.9);wallObj(m,'f:poster:sunflower',a+3,BY-.9);m.o('f:plant:0',a+6,BY+4,{})}
  {const[a]=R.care;m.r(T.CARPET,a,BY+2,6,4);m.bl('f:lowshelf:1',a,BY,3,1);m.bl('f:lowshelf:2',a+3,BY+7,3,1);m.bl('f:lowtable',a+1,BY+4,2,1,{dx:4});for(const[i,j]of[[0,3],[4,3],[4,5],[1,6]])m.o('f:cushion:'+(i+j),a+i,BY+j,{w:0,flat:1})}
  {const[a]=R.lobby;wallObj(m,'f:poster:tomato',a-.1,BY-.9);m.o('f:plant:2',a,BY+2,{});m.o('f:plant:1',a+4,BY+2,{});m.o('f:easel',a,BY+5,{act:{t:'board'}})}
  // 늘봄실
  m.bl('f:lowshelf:3',3,5,3,1);m.o('f:easel',9,7,{act:{t:'say',x:'누군가 노란 해와 꽃을 그리고 있었어요.'}});m.bl('f:lowtable',5,9,2,1,{dx:4});for(const[i,j]of[[4,8],[8,9],[6,11]])m.o('f:cushion:'+(i+j),i,j,{w:0,flat:1});
  // 무대공연장: 계단 객석(왼쪽), 다락과 미끄럼틀, 책 쉼터, 피아노
  m.objs.push({key:'f:steps:80',x:13*16,y:11*16,a:'l',flat:1});m.act(13,5,5,6,{t:'sit'});
  for(let i=0;i<3;i++)m.bl('f:shelf:'+(i+1),19+i*3,6,3,2);m.loft=[19,2,9,2];
  m.objs.push({key:'f:loftslide',x:28*16+2,y:10*16+6,a:'l',sy:10*16});m.block(28,6,2,4);m.act(28,6,2,4,{t:'loft'});
  m.bl('f:booth',30,7,3,2,{act:{t:'say',x:'집 모양의 책 쉼터예요. 안에 들어가 앉으면 온 세상이 조용해져요.'},dx:2});m.bl('f:piano',20,11,3,1,{act:{t:'piano'}});m.o('f:hexdesk:0',26,12,{w:3,h:1});for(const[i,j]of[[24,12],[28,12],[26,13]])m.o('f:stool:'+i,i,j,{w:0,dy:-2});
  // 도서관: 씨앗 도서관, 책장, 육각 책상, 책보
  m.bl('seedlib',34,7,5,2,{act:{t:'seedlib'}});for(let i=0;i<3;i++)m.bl('f:shelf:'+(i+5),40+i*3,6,3,2,{act:{t:'book',n:i}});m.o('f:hexdesk:1',38,11,{w:3,h:1});m.o('f:hexdesk:2',44,11,{w:3,h:1});for(const[i,j]of[[36,11],[40,11],[42,11],[46,11],[38,12],[44,12]])m.o('f:stool:'+i,i,j,{w:0,dy:-2});m.bl('f:lowshelf:4',34,14,3,1);m.bl('f:lowshelf:5',46,14,3,1);m.o('f:plant:0',49,6,{});
  // 컴퓨터실
  for(let i=0;i<4;i++)m.bl('f:pc',51+i*2,7,2,1,{act:{t:'pc'},dx:1});for(let i=0;i<4;i++)m.o('f:stool:1',51+i*2,8,{w:0,dx:6});m.bl('f:rack',58,12,2,1,{act:{t:'say',x:'서버의 작은 불빛이 별처럼 반짝여요.'}});m.bl('f:pc',52,12,2,1,{act:{t:'pc'}});m.bl('f:pc',54,12,2,1,{act:{t:'pc'}});
  // 화장실, 식생활관
  m.bl('f:sink',61,5,2,1,{act:{t:'say',x:'손을 깨끗이 씻었어요. 흙이 묻은 손도 반짝반짝해졌어요.'}});m.o('f:toilet',64,5,{});m.o('f:toilet',66,5,{dx:-4});
  m.bl('f:cook',68,6,4,1,{act:{t:'cook'}});m.bl('f:counter:3',73,6,3,1,{act:{t:'lunch'}});m.bl('f:longtable',69,9,4,1);m.bl('f:longtable',74,9,4,1);for(const i of[69,71,74,76]){m.o('f:stool:0',i,10,{w:0,dy:-4});m.o('f:stool:3',i+1,8,{w:0,dy:4})}m.o('f:plant:2',78,6,{});
  // 복도 장식
  for(let i=0;i<4;i++)wallObj(m,'f:postit',R[['g6','g4','g2','care'][i]][0]+(i===3?0:0),BY-3,{hidden:1});for(const X of[34,37,40]){}
  for(const[a,b]of[[14,2.6],[24,2.4]]){}wallObj(m,'f:window:5',13.4,4.2);wallObj(m,'f:window:5',51,4.2);wallObj(m,'f:window:4',73,4.2);wallObj(m,'f:window:3',7,4.2);
  m.spot('lib',37,9,0).spot('lib2',42,13,0).spot('kitchen',72,7,0).spot('kitchen2',70,7,2).spot('hall',24,13,0).spot('hall2',27,10,0).spot('lunch1',70,11,2).spot('lunch2',72,11,2).spot('lunch3',75,11,2).spot('lunch4',77,11,2).spot('lunch5',73,8,0).spot('pc',53,9,2).spot('sci',R.science[0]+4,BY+3,2).spot('care',R.care[0]+3,BY+3,0).spot('g1',R.g1[0]+2,BY+1,0).spot('g3',R.g3[0]+2,BY+1,0).spot('g5',R.g5[0]+2,BY+4,1).spot('g6',R.g6[0]+2,BY+4,1).spot('loft',31,8,0).spot('corr',40,16,0);
  return m};
MAPDEF.home=()=>{const m=new MapB('home',18,16,T.BLACK,{inside:1,seed:3});m.block(0,0,18,16);room(m,2,5,9,8,HOMEF>=0?HOMEF:T.ONDOL,HOMEW||'#f4e6c8','#a8703f');room(m,12,5,4,8,HOMEF>=0?HOMEF:T.FLOOR,HOMEW||'#e8d8b8','#a8703f');m.r(T.FLOOR,11,9,1,2).block(11,9,1,2,0);
  m.paint.push(p=>{const top=(x,y,w,h)=>p.rect(x,y,w,h,'#8a5a3c').h_(x,y,w,'#c08a5a').h_(x,y+h-1,w,'#4a2a20').v_(x,y,h,'#b07a4c');top(11*16,2*16,16,7*16);top(11*16,11*16,16,2*16);top(2*16-8,2*16,8,11*16+8);top(16*16,2*16,8,11*16+8);top(2*16-8,13*16,4*16+8,8);top(7*16,13*16,9*16+8,8);p.rect(6*16,13*16,16,12,'#c9a06a').h_(6*16,13*16,16,'#e8c48c');const fl=getTex(T.FLOOR,0);for(let j=9*16;j<11*16;j++)for(let i=11*16;i<12*16;i++)p.d[j*p.w+i]=fl.d[(j%96)*96+i%96]});
  m.r(T.FLOOR,6,13,1,1).block(6,13,1,1,0);m.warp(6,13,1,1,'farm','door',0,0);
  m.bl('f:futon',2,7,2,2,{act:{t:'bed'}});m.block(2,6,2,2,0);m.bl('f:chestd',4,5,2,1,{act:{t:'wardrobe'}});m.bl('f:tv',7,5,3,1,{act:{t:'tv'},dx:-6});m.bl('f:lowtable',7,9,2,1,{dx:4});for(const[i,j]of[[6,9],[8,10],[9,8]])m.o('f:cushion:'+i,i,j,{w:0,flat:1});m.bl('chest',2,12,1,1,{act:{t:'chest',id:'home'}});m.o('f:plant:2',10,6,{});wallObj(m,'f:window:3',8.2,4.3,{});wallObj(m,'f:clock',6,3.6);
  m.bl('f:cook',12,6,4,1,{act:{t:'cook'}});m.bl('f:chestd',14,11,2,1,{act:{t:'say',x:'할머니의 장독 옆에 말린 고추와 마늘이 걸려 있어요.'}});
  m.spot('in',6,12,2).spot('bed',3,8,0).spot('gm',13,8,0).spot('gm2',8,8,0).spot('wake',4,8,0);m.lights.push([8*16,7*16,70],[14*16,6*16,50]);return m};
MAPDEF.shop=()=>{const m=new MapB('shop',16,14,T.BLACK,{inside:1,seed:4});m.block(0,0,16,14);room(m,2,5,12,7,T.WOOD,'#e4f0d8','#7fae6a');m.r(T.FLOOR,7,12,2,1).block(7,12,2,1,0);m.warp(7,12,2,1,'village','shop',0,0);
  m.bl('f:seedrack',2,5,3,1);m.bl('f:seedrack',5,5,3,1);m.bl('f:counter:4',9,8,4,1,{act:{t:'shop',who:'dallae'}});for(const[k,x,y]of[['tomato',2,8],['carrot',3,8],['pumpkin',2,10],['cabbage',3,10],['corn',5,10]])m.o('f:crate:'+k,x,y,{});m.o('f:plant:0',13,10,{});m.o('f:plant:1',12,10,{});wallObj(m,'f:window:3',9.5,4.3);
  m.spot('in',7,11,2).spot('keeper',11,7,0);m.lights.push([8*16,7*16,90]);return m};
MAPDEF.workshop=()=>{const m=new MapB('workshop',16,14,T.BLACK,{inside:1,seed:5});m.block(0,0,16,14);room(m,2,5,12,7,T.FLOOR,'#c8a888','#7a5038');m.r(T.FLOOR,7,12,2,1).block(7,12,2,1,0);m.warp(7,12,2,1,'village','workshop',0,0);
  m.bl('f:furnace',2,6,2,2);m.o('f:anvil',5,7,{w:2,dx:-4});m.bl('f:counter:4',8,8,4,1,{act:{t:'shop',who:'ttukttak'}});m.bl('f:lowshelf:3',11,5,3,1);m.bl('chest',3,10,1,1,{act:{t:'say',x:'톱니바퀴와 나사가 가득해요.'}});m.o('b:bike:1',12,10,{w:2});
  m.spot('in',7,11,2).spot('keeper',10,7,0).spot('anvil',6,8,2);m.lights.push([3*16,6*16,80],[9*16,7*16,70]);return m};
MAPDEF.gym=()=>{const m=new MapB('gym',26,20,T.BLACK,{inside:1,seed:6});m.block(0,0,26,20);room(m,2,6,22,11,T.WOOD,'#f0e4d0','#d87a34');m.r(T.FLOOR,12,17,2,1).block(12,17,2,1,0);m.warp(12,17,2,1,'campus','gym',0,0);
  m.paint.push(p=>{const L='#f7f2e2',R='#d8563a';p.h_(48,8*16,320,L).h_(48,16*16,320,L).v_(48,8*16,128,L).v_(368,8*16,128,L).v_(208,8*16,128,L);for(let i=0;i<300;i++){const a=i/300*TAU;p.set(208+Math.cos(a)*30,192+Math.sin(a)*26,R)}p.rect(9*16,3*16+4,128,26,'#8a2f3a').rect(9*16+4,3*16+4,120,3,'#c84a4a');for(let i=0;i<8;i++)p.v_(9*16+8+i*15,3*16+8,22,'#6a2030')});
  m.o('f:hexdesk:1',4,8,{w:3});m.o('f:hexdesk:2',20,8,{w:3});m.spot('in',12,16,2).spot('stage',12,7,0);m.lights.push([13*16,9*16,150]);return m};
MAPDEF.green=()=>{const m=new MapB('green',20,20,T.BLACK,{inside:1,seed:7});m.block(0,0,20,20);room(m,2,5,16,13,T.STONE,'#cfe8ec','#a8b8bc');for(const[x,y]of[[3,7],[11,7],[3,13],[11,13]])m.r(T.SOILB,x,y,6,4);m.r(T.FLOOR,9,18,2,1).block(9,18,2,1,0);m.warp(9,18,2,1,'farm','greendoor',0,0);wallObj(m,'f:window:7',2.5,4.2);wallObj(m,'f:window:7',10.5,4.2);m.o('b:well',10,6,{w:2,act:{t:'water'}});m.spot('in',9,17,2);m.lights.push([10*16,10*16,130]);return m};
MAPDEF.coop=()=>{const m=new MapB('coop',14,13,T.BLACK,{inside:1,seed:8});m.block(0,0,14,13);room(m,2,5,10,6,T.FLOOR,'#d8a878','#8a5a3c');m.r(T.FLOOR,6,11,2,1).block(6,11,2,1,0);m.warp(6,11,2,1,'farm','coopdoor',0,0);for(let i=0;i<3;i++)m.o('f:nest',9+i,5,{});m.bl('f:trough',3,5,2,1,{act:{t:'say',x:'닭들이 아침마다 낟알을 쪼아 먹어요.'}});m.spot('in',6,10,2);m.lights.push([7*16,7*16,90]);return m};
const _farm=MAPDEF.farm;MAPDEF.farm=()=>{const m=_farm();m.spot('greendoor',59,16,0).spot('coopdoor',50,15,0);return m};
