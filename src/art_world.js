// ===== 땅과 자연 =====
const T={GRASS:0,DIRT:1,SAND:2,PAVE:3,TRACK:4,WATER:5,DECK:6,STONE:7,FLOOR:8,ROAD:9,SOIL:10,WOOD:11,MINT:12,TILE:13,CARPET:14,BLACK:15,GREENF:16,STEP:17,ONDOL:18,LINE:19,SOILB:20,CAVE:21,CAVEB:22,CAVEC:23,CAVED:24};
const GR=[ // 계절별 풀 색
 {g:['#3f8f46','#55a94a','#6fc251','#8bd45e','#b0e476'],d:'#b98a55',f:['#f7f3ff','#ffd84a','#f59ac0']},
 {g:['#2c7f49','#3b9a49','#4fb14b','#6cc552','#97d962'],d:'#b58450',f:['#ffffff','#ffb03a','#7fb0ff']},
 {g:['#a0672c','#bd8534','#d6a344','#e6bd5a','#f3d780'],d:'#ab7a4a',f:['#e2643a','#f5e07a','#c94a3a']},
 {g:['#a9bfd8','#c6d7e8','#dfeaf4','#edf4fa','#ffffff'],d:'#c3b3a5',f:['#ffffff','#e4eefa','#cfe0f0']}];
let TEXC={};
function texGrass(s){const G=GR[s].g,r=mulberry(77+s),p=new Px(96,96),n=vnoise(5+s);const W=(x,y,c)=>p.set((x+96)%96,(y+96)%96,c);
  p.rect(0,0,96,96,G[2]);
  // 큰 얼룩(타일이 이어지게 삼각함수로)
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){const v=Math.sin(x/96*TAU*2+Math.sin(y/96*TAU)*2)*.5+Math.cos(y/96*TAU*2+Math.sin(x/96*TAU*3))*.5;if(v+(bay(x,y)-.5)*.5>.62)p.set(x,y,mix(G[2],G[3],.45));else if(v+(bay(x,y)-.5)*.4<-.72)p.set(x,y,mix(G[2],G[1],.35))}
  const k=s===3?46:150;for(let i=0;i<k;i++){const x=r()*96|0,y=r()*96|0,t=r();if(t<.42){W(x,y,G[1]);W(x-1,y-1,G[1]);W(x+1,y-1,G[1]);W(x+1,y-2,G[1])}else if(t<.75){W(x,y,G[3]);W(x-1,y-1,G[3]);W(x+1,y-1,G[3]);W(x,y+1,G[1])}else if(t<.9){W(x,y,G[1]);W(x+1,y,G[1]);W(x+3,y,G[1])}else{W(x,y,G[4]);W(x,y-1,G[4]);W(x+1,y,G[1])}}
  return p}
function tnoise(seed,cells,size){const r=mulberry(seed),P=[];for(let i=0;i<cells*cells;i++)P.push(r());const g=size/cells;return(x,y)=>{const X=x/g,Y=y/g,x0=Math.floor(X),y0=Math.floor(Y);let u=X-x0,v=Y-y0;u=u*u*(3-2*u);v=v*v*(3-2*v);const A=(i,j)=>P[((j%cells+cells)%cells)*cells+((i%cells+cells)%cells)];return(A(x0,y0)*(1-u)+A(x0+1,y0)*u)*(1-v)+(A(x0,y0+1)*(1-u)+A(x0+1,y0+1)*u)*v}}
function texDirt(base,seed,peb){const R=ramp(base),r=mulberry(seed),p=new Px(96,96);p.rect(0,0,96,96,R[3]);const W=(x,y,c)=>p.set((x+96)%96,(y+96)%96,c);const a=mix(R[3],R[2],.42),b=mix(R[3],R[4],.36);const n=tnoise(seed,8,96),n2=tnoise(seed+5,16,96);
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){const v=n(x,y)*.65+n2(x,y)*.35+(bay(x,y)-.5)*.12;if(v>.66)p.set(x,y,b);else if(v<.34)p.set(x,y,a)}
  for(let i=0;i<120;i++){const x=r()*96|0,y=r()*96|0,t=r();if(t<.5){W(x,y,a);W(x+1,y,a);if(t<.2)W(x+1,y+1,a)}else if(t<.8){W(x,y,b);W(x+1,y,b)}else if(peb){W(x,y,R[4]);W(x+1,y,R[4]);W(x,y+1,R[1]);W(x+1,y+1,R[2])}}return p}
function texPave(){const p=new Px(96,96),r=mulberry(3);p.rect(0,0,96,96,'#8b8894');for(let y=0;y<96;y+=6)for(let x=-6;x<96;x+=12){const o=(y/6)%2?6:0,v=r();const c=v<.06?'#b9a496':v<.3?'#a9a6ae':v<.6?'#b2afb6':'#adaab2';for(let j=0;j<5;j++)for(let i=0;i<11;i++){const X=(x+o+i+96)%96;p.set(X,y+j,j===0?mix(c,'#ffffff',.22):c)}}return p}
function texTrack(){const p=new Px(96,96),r=mulberry(9);p.rect(0,0,96,96,'#3f9a78');for(let i=0;i<500;i++)p.set(r()*96,r()*96,r()<.5?'#368a6b':'#52ab88');return p}
function texRoad(){const p=new Px(96,96),r=mulberry(19);p.rect(0,0,96,96,'#6f6b7a');for(let i=0;i<420;i++)p.set(r()*96,r()*96,r()<.5?'#636070':'#7c7886');return p}
function texDeck(){const p=new Px(96,96),r=mulberry(4);for(let y=0;y<96;y+=4){const c=mix('#a65a42','#8e4636',r()*.9);p.rect(0,y,96,4,c).h_(0,y,96,mix(c,'#ffd0a0',.2)).h_(0,y+3,96,'#6a2f2a');const j=r()*96|0;p.v_(j,y,3,'#6a2f2a').set((j+3)%96,y+1,'#5a2622')}return p}
function texWood(a,b,pl){const p=new Px(96,96),r=mulberry(pl*7+1);for(let y=0;y<96;y+=8){let x=-(r()*30|0);while(x<96){const L=26+(r()*22|0),c=mix(a,b,r());p.rect(Math.max(0,x),y,Math.min(L,96-x),8,c);p.h_(Math.max(0,x),y,Math.min(L,96-x),mix(c,'#ffffff',.18)).h_(Math.max(0,x),y+7,Math.min(L,96-x),mix(c,'#5a3420',.32));p.v_(x+L-1,y,8,mix(c,'#5a3420',.4));if(r()<.5){const q=x+4+r()*(L-12)|0;p.h_(q,y+3,5,mix(c,'#7a4a28',.22)).h_(q+2,y+4,6,mix(c,'#7a4a28',.16))}x+=L}}return p}
function texCheck(a,b,g){const p=new Px(96,96);for(let y=0;y<96;y+=g)for(let x=0;x<96;x+=g){const c=((x+y)/g)%2?a:b;p.rect(x,y,g,g,c).h_(x,y,g,mix(c,'#ffffff',.35)).v_(x+g-1,y,g,mix(c,'#4a5a70',.16)).h_(x,y+g-1,g,mix(c,'#4a5a70',.22))}return p}
function texFlat(c,seed,k){const p=new Px(96,96),r=mulberry(seed);p.rect(0,0,96,96,c);const a=mix(c,'#ffffff',.14),b=mix(c,'#3a4a50',.1);for(let i=0;i<k;i++){const x=r()*96|0,y=r()*96|0;p.set(x,y,r()<.5?a:b).set((x+1)%96,y,r()<.5?a:b)}return p}
function texStone(){const p=new Px(96,96),r=mulberry(14);p.rect(0,0,96,96,'#7a7486');const S=['#b8b4bc','#aaa6b2','#c4c0c4','#a29eac'];for(let y=0;y<96;y+=12){let x=(y/12)%2?-6:0;while(x<96){const w=[10,12,14,12][r()*4|0];const c=S[r()*4|0];for(let j=1;j<12;j++)for(let i=1;i<w;i++){if((i===1||i===w-1)&&(j===1||j===11))continue;p.set((x+i+96)%96,y+j,j<3?mix(c,'#ffffff',.3):j>9?mix(c,'#4a4458',.25):c)}x+=w}}return p}
function texSoil(){const p=texDirt('#a47248',41,1);return p}
function texStep(){const p=new Px(96,96);for(let y=0;y<96;y+=8)p.rect(0,y,96,8,'#a65a42').rect(0,y,96,2,'#c47a5a').rect(0,y+6,96,2,'#6a2f2a');return p}
function getTex(t,s){const k=t===T.GRASS||t===T.DIRT||t===T.SOIL||t===T.SAND?t+'_'+s:t;if(TEXC[k])return TEXC[k];let p;switch(t){case T.GRASS:p=texGrass(s);break;case T.DIRT:p=texDirt(s===3?'#cfc0b4':GR[s].d,21,1);break;case T.SAND:p=texDirt(s===3?'#e4dccf':'#dcc08a',22,0);break;case T.PAVE:p=texPave();break;case T.TRACK:p=texTrack();break;case T.ROAD:p=texRoad();break;case T.DECK:p=texDeck();break;case T.STONE:p=texStone();break;case T.SOIL:case T.SOILB:p=texSoil();break;
  case T.WOOD:p=texWood('#e8c48c','#d9ae72',2);break;case T.FLOOR:p=texWood('#c98a55','#b67844',3);break;case T.MINT:p=texFlat('#bfe0d4',5,90);break;case T.GREENF:p=texFlat('#a9cf7a',6,260);break;case T.TILE:p=texCheck('#e6edf0','#d3dfe4',16);break;case T.CARPET:p=texFlat('#d9705a',7,200);break;case T.STEP:p=texStep();break;case T.ONDOL:p=texCheck('#efd79a','#ead08e',24);break;case T.CAVE:p=texDirt('#7a6658',51,1);break;case T.CAVEB:p=texDirt('#5a7084',52,1);break;case T.CAVEC:p=texDirt('#74608c',53,1);break;case T.CAVED:p=texDirt('#4a5488',54,1);break;case T.LINE:p=texFlat('#f3efe4',8,60);break;default:p=texFlat('#1a1420',1,0)}return TEXC[k]=p}
// 지도 땅 전체를 한 장으로 굽는다
const ORG=new Set([T.CAVE,T.CAVEB,T.CAVEC,T.CAVED,T.GRASS,T.DIRT,T.SAND,T.WATER,T.SOIL,T.STONE]);
const PRI={};[T.WATER,T.CAVE,T.CAVEB,T.CAVEC,T.CAVED,T.SOIL,T.DIRT,T.SAND,T.STONE,T.GRASS].forEach((t,i)=>PRI[t]=i);
function bakeGround(map,season){const w=map.w,h=map.h,W=w*16,H=h*16,ty=new Uint8Array(W*H);const nz=vnoise(map.seed||11);const g=map.g;const at=(x,y)=>g[Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x))];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const t=at(i,j);let uni=true;if(ORG.has(t))for(let b=-1;b<=1&&uni;b++)for(let a=-1;a<=1;a++){const q=at(i+a,j+b);if(q!==t){uni=false;break}}
    for(let y=0;y<16;y++){const Y=j*16+y;if(uni){ty.fill(t,Y*W+i*16,Y*W+i*16+16);continue}
      for(let x=0;x<16;x++){const X=i*16+x;const jx=(nz(X*.16,Y*.16)-.5)*7,jy=(nz(X*.16+90,Y*.16+40)-.5)*7;const u=(X+.5+jx)/16-.5,v=(Y+.5+jy)/16-.5;const x0=Math.floor(u),y0=Math.floor(v),fu=u-x0,fv=v-y0;let best=t,bw=-1;const W4=[[x0,y0,(1-fu)*(1-fv)],[x0+1,y0,fu*(1-fv)],[x0,y0+1,(1-fu)*fv],[x0+1,y0+1,fu*fv]];
        for(let a=0;a<4;a++){const q=at(W4[a][0],W4[a][1]);if(!ORG.has(q)){continue}let s=0;for(let b=0;b<4;b++)if(at(W4[b][0],W4[b][1])===q)s+=W4[b][2];if(s>bw+1e-6||(Math.abs(s-bw)<1e-6&&PRI[q]>PRI[best])){bw=s;best=q}}
        ty[Y*W+X]=best}}}
  const out=new Px(W,H),G=GR[season].g;const tex={};const g0=C32(G[0]),g1=C32(G[1]),g4=C32(G[4]);
  const wb=season===3?ramp('#9fc4dc'):ramp('#4f9fd0'),bank=C32(season===3?'#a99a9c':'#8a5f3c'),bank2=C32(season===3?'#8a7c84':'#6a452e'),foam=C32('#cfeef8');
  const deep=[C32(mix(wb[3],'#2a4a8a',.2)),C32(wb[3]),C32(mix(wb[3],'#ffffff',.14))];
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const k=Y*W+X,t=ty[k];if(t===T.WATER){let d=9;for(let q=1;q<=7;q++){if(Y-q>=0&&ty[k-q*W]!==T.WATER){d=q;break}}
        let c;if(d<=3)c=d===1?bank:bank2;else if(d===4)c=foam;else{const v=nz(X*.05,Y*.12);c=v>.62?deep[2]:v<.36?deep[0]:deep[1];if(d<=6)c=C32(mix(wb[3],'#1e3a6a',.3))}
        if(d>4){const l=X>0?ty[k-1]:t,r=X<W-1?ty[k+1]:t,b=Y<H-1?ty[k+W]:t;if(l!==T.WATER||r!==T.WATER||b!==T.WATER)c=foam}
        out.d[k]=c;continue}
    if(t===T.BLACK){out.d[k]=C32('#1a1420');continue}
    const tx=tex[t]||(tex[t]=getTex(t,season));let c=tx.d[(Y%96)*96+X%96];
    if(t===T.GRASS){const b=Y<H-1?ty[k+W]:t,l=X>0?ty[k-1]:t,r=X<W-1?ty[k+1]:t,u=Y>0?ty[k-W]:t;if(b!==t&&ORG.has(b))c=g0;else if((l!==t&&ORG.has(l))||(r!==t&&ORG.has(r)))c=g1;else if(u!==t&&ORG.has(u))c=g4;else if(Y<H-2&&ty[k+2*W]!==t&&ORG.has(ty[k+2*W])&&(X*7+Y*3)%5<2)c=g1}
    else if(Y>0){const u=ty[k-W],u2=Y>1?ty[k-2*W]:u,u3=Y>2?ty[k-3*W]:u;if(u===T.GRASS&&t!==T.GRASS&&ORG.has(t)){c=(X*5+(X>>2)*3)%7<3?g0:dk32(c,.32)}else if(u2===T.GRASS&&ORG.has(t))c=dk32(c,.22);else if(u3===T.GRASS&&ORG.has(t)&&X%2)c=dk32(c,.14);
      else if(ORG.has(t)&&ORG.has(u)&&u!==t)c=dk32(c,.18)}
    out.d[k]=c}
  // 꽃과 풀포기 뿌리기
  const r=mulberry((map.seed||1)*7+season);if(!map.inside)for(let i=0;i<w*h*.5;i++){const x=r()*W|0,y=r()*H|0;let ok=1;for(let a=-3;a<=3&&ok;a+=3)for(let b=-3;b<=3;b+=3){const X=x+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H||ty[Y*W+X]!==T.GRASS){ok=0;break}}if(!ok)continue;const t=r();const F=GR[season].f[r()*3|0];
    if(t<.3&&season!==3){out.pts(F,x-1,y,x+1,y,x,y-1,x,y+1).set(x,y,F==='#ffd84a'?'#e08a2a':'#ffd84a').set(x,y+2,G[0]).set(x+1,y+3,G[0])}
    else if(t<.7){out.pts(G[0],x-2,y,x,y+1,x+2,y,x-1,y+1,x+1,y+1).pts(G[4],x-2,y-2,x,y-3,x+2,y-1).pts(G[3],x-2,y-1,x,y-1,x,y-2,x+1,y,x-1,y)}
    else if(season===2&&t<.9){const o=['#d8562f','#e88a2a','#c23a2a'][r()*3|0];out.pts(o,x,y,x+1,y,x+1,y-1).set(x-1,y+1,'#8a4a2a')}}
  return{px:out,ty,W,H}}
// ---- 나무 ----
function canopy(p,bl,R,seed,o){o=o||{};const r=mulberry(seed),n=vnoise(seed);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const b of bl){x0=Math.min(x0,b[0]-b[2]);x1=Math.max(x1,b[0]+b[2]);y0=Math.min(y0,b[1]-b[3]);y1=Math.max(y1,b[1]+b[3])}
  const cx=(x0+x1)/2,cy=(y0+y1)/2,RX=(x1-x0)/2,RY=(y1-y0)/2;
  for(let y=Math.floor(y0)-1;y<=y1+1;y++)for(let x=Math.floor(x0)-1;x<=x1+1;x++){const jx=x+(n(x*.6,y*.6)-.5)*3,jy=y+(n(x*.6+50,y*.6)-.5)*3;let best=null,bz=-1;for(const b of bl){const a=(jx-b[0])/b[2],c=(jy-b[1])/b[3],d=a*a+c*c;if(d<=1){const z=Math.sqrt(1-d)*b[2]*.5+b[1]*.55;if(z>bz){bz=z;best=[a,c,Math.sqrt(1-d)]}}}
    if(!best)continue;const gx=(x-cx)/RX,gy=(y-cy)/RY;let l=.5-best[0]*.18-best[1]*.32+best[2]*.12-gx*.16-gy*.2;const q=n(Math.floor(x/2)*.9+7,Math.floor(y/2)*.9);l+=(q-.5)*.55;if(best[2]<.3&&best[1]>0)l-=.2;
    const i=Math.max(0,Math.min(4,Math.floor(l*5)));p.set(x,y,R[i])}
  if(o.dots)for(let i=0;i<o.n;i++){const b=bl[r()*bl.length|0],a=r()*TAU,q=Math.sqrt(r())*.8;const x=Math.round(b[0]+Math.cos(a)*q*b[2]),y=Math.round(b[1]+Math.sin(a)*q*b[3]);if(o.ds===2)p.rect(x,y,2,2,o.dots[3]).set(x,y,o.dots[4]).set(x+1,y+1,o.dots[1]);else p.set(x,y,o.dots[4]).set(x+1,y,o.dots[3])}}
function trunk(p,x,y0,y1,w,R){R=R||ramp('#8a5a3c');for(let y=y0;y<=y1;y++){const f=y>y1-4?(y-y1+4)*.9:0;const a=Math.round(x-w/2-f),b=Math.round(x+w/2+f);for(let i=a;i<b;i++){const u=(i-a)/(b-a);p.set(i,y,R[u<.2?4:u<.55?3:u<.8?2:1])}if(y%5===0)p.set(a+1,y,R[1]).set(a+2,y+1,R[1]);if(y%7===3)p.set(b-3,y,R[0])}}
const LEAFR=[ramp('#5fb548'),ramp('#3f9a48'),ramp('#e08a34'),null];
const TREE={};
function bare(p,x,y,a,len,w,r,B,snow){if(len<4)return;const X=x+Math.cos(a)*len,Y=y+Math.sin(a)*len;const mx=(x+X)/2+(r()-.5)*3,my=(y+Y)/2;p.line(x,y,mx,my,B[w>2?3:2],w).line(mx,my,X,Y,B[2],Math.max(1,w-1));if(snow&&Math.abs(Math.cos(a))>.35)p.line(mx,my-Math.ceil(w/2),X,Y-1,'#f4f8fc');const n=w>1?2:len>8?2:1;for(let i=0;i<n;i++)bare(p,X,Y,a+(i?1:-1)*(.3+r()*.35),len*(.64+r()*.16),Math.max(1,w-1),r,B,snow);if(w>1&&r()<.7)bare(p,mx,my,a+(r()<.5?-.8:.8),len*.55,1,r,B,snow)}
TREE.oak=(s,v)=>{const p=new Px(52,72);trunk(p,26,44,69,8);p.line(26,48,16,36,'#6a4430',3).line(26,46,37,34,'#7a5038',3);
  if(s===3){const r=mulberry(v+3),B=ramp('#8a5a3c');bare(p,26,46,-1.57,13,4,r,B,1);bare(p,24,44,-2.3,13,3,r,B,1);bare(p,28,44,-.85,13,3,r,B,1)}
  else{const R=[ramp('#6cbf4c'),ramp('#46a04a'),v%2?ramp('#d8622f'):ramp('#e6a034')][s];canopy(p,[[26,22,16,15],[13,30,12,11],[39,30,12,11],[20,14,12,11],[33,15,12,11],[26,34,15,10]],R,v*9+s+3)}
  p.outline(null,{k:.62,nobot:1});return p};
TREE.cherry=(s,v)=>{const p=new Px(52,68);trunk(p,26,40,65,7,ramp('#7a5448'));p.line(26,46,14,34,'#6a4438',3).line(26,44,38,32,'#6a4438',3);
  if(s===3){const r=mulberry(v+13),B=ramp('#7a5448');bare(p,26,42,-1.57,12,3,r,B,1);bare(p,15,34,-2,10,3,r,B,1);bare(p,37,33,-1.1,10,3,r,B,1)}
  else canopy(p,[[26,20,17,14],[12,27,11,10],[40,27,11,10],[19,13,11,10],[34,13,11,10],[26,31,14,9]],s===0?['#b8587e','#e08aa8','#f4aec4','#fbcddb','#fff0f4']:s===1?ramp('#4ea64a'):ramp('#d4543a'),v*5+40+s,s===0?{dots:ramp('#fff4f8',{l:'#ffffff'}),n:26,ds:1}:{});
  p.outline(null,{k:.55,nobot:1});return p};
TREE.pine=(s,v)=>{const p=new Px(44,84),R=ramp(s===3?'#3f8060':'#2f8a56');trunk(p,22,66,81,6,ramp('#8a5038'));const n=vnoise(v+8);const L=[[8,9,16],[13,13,28],[17,16,42],[20,18,57],[21,14,70]];for(let k=4;k>=0;k--){const[w,h,b]=L[k];for(let y=b-h-4;y<=b;y++){const t=(y-(b-h-4))/(h+4),hw=w*Math.pow(t,.85);for(let x=Math.round(22-hw);x<22+hw;x++){const e=y>b-3&&((x+k)%4<2);if(e&&y>b-1)continue;const u=(x-22)/(w+.1);let l=.62-u*.42-t*.28+(n(x*.5,y*.5)-.5)*.5;if(y>b-4)l-=.16;p.set(x,y,R[Math.max(0,Math.min(4,Math.floor(l*5)))]);}}
    if(s===3)for(let x=22-w+1;x<22+w-2;x++){const t=Math.abs(x-22)/w,y=Math.round(b-h-4+(h+4)*Math.pow(t,1.18));p.rect(x,y,1,3+(x*7%3),'#f6faff').set(x,y+3+(x*7%3),'#c6d8ea')}}
  p.outline(null,{k:.62,nobot:1});return p};
TREE.persimmon=(s,v)=>{const p=TREE.oak(s===3?3:s===2?2:s,v+1).clone();if(s===2||s===3){const r=mulberry(v+60);for(let i=0;i<(s===3?5:14);i++){const x=8+r()*36|0,y=10+r()*30|0;if(p.get(x,y))p.ball(x+1,y+1,2,2,R_.org)}}return p};
TREE.ginkgo=(s,v)=>{const p=new Px(48,78);trunk(p,24,42,75,7);if(s===3){const r=mulberry(v+23),B=ramp('#7a5a48');bare(p,24,54,-1.57,18,4,r,B,1);bare(p,24,48,-2.2,12,2,r,B,1);bare(p,24,46,-.95,12,2,r,B,1)}else canopy(p,[[24,14,10,12],[17,26,12,12],[32,26,12,12],[24,36,18,12],[12,40,9,9],[37,40,9,9]],[ramp('#9acb52'),ramp('#5fae4a'),ramp('#f4c62e')][s],v*3+70+s);p.outline(null,{k:.62,nobot:1});return p};
// 마을 느티나무(커다란 나무)
TREE.giant=(s)=>{const p=new Px(150,150),B=ramp('#8a6248');for(let y=78;y<146;y++){const f=y>124?Math.pow((y-124)/22,2)*16:y<92?(92-y)*.6:0;const a=Math.round(75-13-f),b=Math.round(75+13+f);for(let x=a;x<b;x++){const u=(x-a)/(b-a);const g=Math.sin(x*1.1+Math.sin(y*.12)*2.4);p.set(x,y,B[g>.7?1:g<-.7?4:u<.3?3:u<.7?3:u<.85?2:1])}}
  p.ell(70,112,6,8,B[0]).ell(71,113,4,6,'#2a1a20');for(const[a,b,c,d,w]of[[66,86,34,60,8],[84,86,116,58,8],[75,84,75,40,9],[50,72,22,66,5],[100,72,128,68,5]])p.line(a,b,c,d,B[2],w).line(a-1,b-2,c-1,d-2,B[3],Math.max(1,w-4));
  const bl=[[75,30,34,26],[42,42,30,24],[108,42,30,24],[22,60,20,18],[128,60,20,18],[58,20,24,18],[94,20,24,18],[75,58,40,20],[46,64,24,16],[104,64,24,16]];
  if(s===3){const r=mulberry(5);for(const[x,y,a,l,w]of[[75,42,-1.6,16,5],[75,46,-2,16,4],[76,46,-1.1,16,4],[34,60,-2.3,17,5],[36,60,-1.5,17,4],[116,58,-.8,17,5],[114,58,-1.6,17,4],[22,66,-2.8,11,3],[128,68,-.3,11,3],[55,76,-1.9,18,3],[95,76,-1.2,18,3]])bare(p,x,y,a,l,w,r,B,1)}else canopy(p,bl,[ramp('#74bf4e'),ramp('#3f9848'),ramp('#e08c30')][s],91+s);
  // 금줄
  for(let x=60;x<91;x++){const y=100+Math.round(Math.sin((x-60)/30*Math.PI)*3);p.rect(x,y,1,3,(x%4<2)?'#e8d8a8':'#c0a870');if(x%7===0)p.poly([[x,y+3],[x+3,y+3],[x+1,y+9]],'#fffaf0')}
  p.outline(null,{k:.62,nobot:1});return p};
// ---- 작은 자연물 ----
const NAT={};
NAT.bush=(s,v)=>{const p=new Px(34,26);canopy(p,[[11,15,10,8],[22,15,10,8],[17,10,10,8]],s===3?ramp('#dfe9f2'):[ramp('#5fb548'),ramp('#3f9a48'),ramp('#cf7a32')][s],v+20,s===0&&v%2?{dots:R_.pink,n:8,ds:2}:s===1&&v%2?{dots:R_.blue,n:8,ds:2}:s===2&&v%2?{dots:R_.red,n:10,ds:2}:{});p.outline(null,{k:.6,nobot:1});return p};
NAT.rock=(s,v)=>{const p=new Px(20,18),S=R_.stone;p.poly(v%2?[[2,13],[4,6],[9,3],[15,5],[18,11],[16,16],[4,16]]:[[1,14],[3,8],[8,4],[14,4],[18,9],[18,15],[14,16],[3,16]],(x,y)=>S[y<7?4:x>13?1:y>13?1:x<6?3:3]);p.line(9,6,11,11,S[2]).line(11,11,8,14,S[1]).pts(S[4],5,8,6,8,5,9);if(s===3)p.poly([[3,8],[8,3],[14,4],[17,8],[10,7]],'#f6faff');p.outline(null,{k:.6,nobot:1});return p};
NAT.log=(s,v)=>{const p=new Px(20,16);if(v%2){p.line(3,12,15,5,RBr[3],3).line(4,13,16,6,RBr[1]).line(9,8,7,3,RBr[2],2).line(12,7,16,10,RBr[2])}else{p.line(3,6,15,12,RBr[3],3).line(3,8,15,14,RBr[1]).line(8,9,12,3,RBr[2],2)}p.outline(null,{k:.6,nobot:1});return p};
NAT.weed=(s,v)=>{const p=new Px(18,18),R=s===3?ramp('#b8a888'):s===2?ramp('#c89a48'):[RG,RGD][v%2];for(let i=0;i<7;i++){const d=(i-3)*2;p.line(9,16,9+d,4+Math.abs(d)*.8+(i*5+v)%4,R[i%2?3:2]).line(8,16,8+d*.8,6+Math.abs(d)*.7,R[4])}if(v%3===0&&s<2)p.pts('#ffd84a',5,5,13,6);p.outline(null,{k:.5,nobot:1});return p};
NAT.stump=(s)=>{const p=new Px(26,20);trunk(p,13,8,17,16);p.ell(13,8,9,4.5,RBr[4]).ell(13,8,6.5,3,R_.tan[3]).ell(13,8,3.5,1.6,RBr[4]).set(13,8,RBr[1]);if(s===3)p.ell(11,7,6,2.5,'#f6faff');p.outline(null,{k:.6,nobot:1});return p};
NAT.reed=(s,v)=>{const p=new Px(18,30),R=s>1?ramp('#d0a860'):RG;for(let i=0;i<6;i++){const x=4+i*2,t=4+(i*7+v)%8;p.line(9,28,x,t,R[i%2?3:2]);if(i%2)p.rect(x,t-1,2,5,s>1?'#f4e4c0':'#a06a3a')}p.outline(null,{k:.5,nobot:1});return p};
NAT.flowerbed=(s,v)=>{const p=new Px(34,22);p.rect(1,12,32,9,RBr[2]).rect(1,12,32,2,RBr[4]).rect(1,19,32,2,RBr[0]);for(const x of[1,16,31])p.rect(x,11,2,10,RBr[3]);const F=[[R_.red,R_.yel,R_.pink],[R_.yel,R_.blue,R_.org],[R_.pur,R_.pink,R_.yel],[R_.wht,R_.wht,R_.wht]][s];const r=mulberry(v+5);for(let i=0;i<13;i++){const x=4+i*2.1,y=10-(i*5%7);p.line(x,13,x,y+2,s===3?'#c0ccd8':RG[2]);if(s===3)p.ball(x,y+1,2,1.4,F[0]);else{p.ball(x,y,2,2,F[(r()*3)|0]).set(x,y,'#fff4c0')}}p.outline(null,{k:.6,nobot:1});return p};
NAT.tuft=(s,v)=>{const p=new Px(16,14),G=GR[s].g;for(let i=0;i<5;i++){const d=(i-2)*2.4;p.line(8,12,8+d,3+Math.abs(d)*.7+((i+v)%2)*2,G[i%2?1:3])}p.outline(G[0],{nobot:1});return p};
NAT.lily=(s,v)=>{const p=new Px(18,12);p.ell(9,6,8,4.5,RG[2]).ell(8,5.5,7,3.6,RG[3]).line(9,6,16,4,RG[1]);if(v%2&&s===1)p.ball(8,4,3,2.6,R_.pink).set(8,4,'#ffe08a');p.outline('#2a5a4a');return p};
