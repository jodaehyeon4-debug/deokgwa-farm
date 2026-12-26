// ===== 바깥 풍경: 풀빛 무늬, 나무 그림자, 물빛, 다리 난간, 풀숲과 들꽃 =====
const mul32=(c,r,g,b)=>((255<<24)|(Math.min(255,(c>>>16&255)*b)<<16)|(Math.min(255,(c>>>8&255)*g)<<8)|Math.min(255,(c&255)*r))>>>0;
const mix32=(c,q,t)=>{const m=s=>((c>>>s&255)+((q>>>s&255)-(c>>>s&255))*t)&255;return((255<<24)|(m(16)<<16)|(m(8)<<8)|m(0))>>>0};
const BY4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
{const b0=bakeGround;bakeGround=function(map,s){const R=b0(map,s);if(map.inside)return R;const{px:p,ty,W,H}=R,d=p.d,nz=vnoise((map.seed||11)+70),r=mulberry((map.seed||1)*13+s*5+1),G_=GR[s].g,w=map.w,h=map.h;
  const tint=s===3?[[.93,.95,.99],[1.02,1.02,1.01]]:s===2?[[.9,.86,.88],[1.05,1.05,1]]:[[.86,.92,.94],[1.09,1.04,.94]];
  // 물까지의 거리(칸)로 얕은 곳과 깊은 곳을 나눈다
  const wd=new Uint8Array(w*h).fill(9);let any=0;for(let i=0;i<w*h;i++)if(map.g[i]!==T.WATER)wd[i]=0;else any=1;if(any)for(let k=0;k<6;k++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!wd[i])continue;let m=wd[i];if(x)m=Math.min(m,wd[i-1]+1);if(x<w-1)m=Math.min(m,wd[i+1]+1);if(y)m=Math.min(m,wd[i-w]+1);if(y<h-1)m=Math.min(m,wd[i+w]+1);wd[i]=m}
  const WD=(X,Y)=>{const u=X/16-.5,v=Y/16-.5,a=Math.floor(u),b=Math.floor(v),f=u-a,g=v-b,q=(i,j)=>wd[Math.max(0,Math.min(h-1,j))*w+Math.max(0,Math.min(w-1,i))];return(q(a,b)*(1-f)+q(a+1,b)*f)*(1-g)+(q(a,b+1)*(1-f)+q(a+1,b+1)*f)*g};
  const cg=new Float32Array((W>>2)*(H>>2)+1).fill(-1),gn=(x,y)=>{const i=y*(W>>2)+x;return cg[i]>=0?cg[i]:cg[i]=nz(x*.068,y*.1)},cw=new Float32Array((W>>1)*(H>>1)+1).fill(-9),wn=(x,y)=>{const i=y*(W>>1)+x;return cw[i]>-9?cw[i]:cw[i]=WD(x*2,y*2)+(nz(x*.09,y*.18)-.5)*1.3};
  const sea=map.id==='beach'||map.id==='river'||map.id==='forest'||map.id==='farm',shal=C32(s===3?'#cfe8f0':'#8fe4dc'),deep=C32(s===3?'#6a94bc':'#27509c'),wet=C32(s===3?'#a89c9c':'#a8824e'),fm=C32('#e4f6fa');
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const k=Y*W+X,t=ty[k];
    if(t===T.GRASS){{const n=gn((X>>2),(Y>>2))+(BY4[(Y&3)*4+(X&3)]/16-.5)*.07;if(n>.61)d[k]=mul32(d[k],...tint[0]);else if(n<.35)d[k]=mul32(d[k],...tint[1])}}
    else if(t===T.WATER&&sea){if((Y>=5&&ty[k-W*5]!==T.WATER)||(Y>=4&&ty[k-W*4]!==T.WATER)||(Y>=2&&ty[k-W*2]!==T.WATER)||(Y>=3&&ty[k-W*3]!==T.WATER)||(Y&&ty[k-W]!==T.WATER)||(X&&ty[k-1]!==T.WATER)||(X<W-1&&ty[k+1]!==T.WATER)||(Y<H-1&&ty[k+W]!==T.WATER))continue;
      const wv=wn(X>>1,Y>>1),q=wv+(BY4[(Y&3)*4+(X&3)]/16-.5)*.3;if(q<1.15)d[k]=mix32(d[k],shal,.42);else if(q<1.9)d[k]=mix32(d[k],shal,.2);else if(q>4.6)d[k]=mix32(d[k],deep,.3);else if(q>3.3)d[k]=mix32(d[k],deep,.14);
      const e=wv-1.05;if(e>-.05&&e<.06&&nz(X*.09,Y*.02+9)>.5)d[k]=fm}
    else if(t===T.SAND&&any){let n=0;for(const o of[3,6,9,13]){if(Y+o<H&&ty[k+o*W]===T.WATER||X+o<W&&ty[k+o]===T.WATER||X-o>=0&&ty[k-o]===T.WATER){n=o;break}}if(n)d[k]=n<9||BY4[(Y&3)*4+(X&3)]<8?mix32(d[k],wet,n<9?.34:.2):d[k]}}
  // 그림자
  const sh=new Uint8Array(W*H),el=(cx,cy,rx,ry,v)=>{for(let y=Math.max(0,cy-ry|0);y<=Math.min(H-1,cy+ry);y++)for(let x=Math.max(0,cx-rx|0);x<=Math.min(W-1,cx+rx);x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,q=a*a+b*b,k=y*W+x;if(q<=1&&(q<.72||(x+y)%2)&&sh[k]<v)sh[k]=v}};
  for(const o of map.objs){if(o.hidden)continue;const a=o.key.split(':');let q;try{q=spr(/^(barn|coop|green|seedlib|chest)$/.test(o.key)?(o.key==='barn'?'b2:barn:0':'b:'+o.key+':0'):o.key,s,0)}catch(e){continue}const cx=o.a==='c'?o.x:o.x+q.width/2;
    if(a[0]==='tree')el(cx+4,o.y-3,q.width*(a[1]==='pine'?.4:.46),q.width*(a[1]==='pine'?.15:.2),2);
    else if(a[0]==='nat'){if(!/lily|tuft/.test(a[1]))el(cx+2,o.y-2,q.width*.48,Math.max(3,q.width*.13),2)}
    else if(o.flat||/rail|slide|awning|pergola|sandpit|bedwood|goal|climb|swing|tstair|boat|net/.test(o.key)||q.width>400)continue;
    else if(q.width>70){const L=o.a==='c'?o.x-q.width/2:o.x,hh=Math.min(44,q.height*.36);for(let y=o.y-hh|0;y<o.y+4;y++)for(let x=L+q.width-6|0;x<L+q.width+9-(o.y+4-y>hh-6?4:0);x++)if(x>=0&&x<W&&y>=0&&y<H)sh[y*W+x]=2;for(let x=L+4|0;x<L+q.width+6;x++)for(let y=o.y-2;y<o.y+5;y++)if(x>=0&&x<W&&y>=0&&y<H)sh[y*W+x]=2}
    else el(cx+2,o.y-2,q.width*.42,Math.max(2.5,q.width*.12),2)}
  for(let k=0;k<W*H;k++)if(sh[k]&&ty[k]!==T.WATER)d[k]=mul32(d[k],.72,.72,.84);
  const T_=(x,y)=>x>=0&&y>=0&&x<W&&y<H?ty[y*W+x]:-1;
  // 나무 아래 떨어진 꽃잎과 잎
  if(s!==3)for(const o of map.objs){const a=o.key.split(':');if(a[0]!=='tree')continue;const C=a[1]==='pine'?(s===2?['#a8743a','#8a5a30']:['#8a6a3a','#6a5a34']):s===0?(a[1]==='cherry'?['#fbd3e0','#f4aec4','#fff0f4']:null):s===2?(a[1]==='ginkgo'?['#f8d848','#e8b428']:a[1]==='cherry'?['#d8562f','#b83a26']:['#e89a34','#c86a28','#d8562f']):null;if(!C)continue;const n=a[1]==='pine'?5:s===0?26:22;for(let i=0;i<n;i++){const A=r()*TAU,q=Math.sqrt(r()),x=o.x+Math.cos(A)*q*34|0,y=o.y-2+Math.sin(A)*q*15|0;if(T_(x,y)<0||T_(x,y)===T.WATER)continue;const c=C[r()*C.length|0];if(a[1]==='pine')p.line(x,y,x+3,y+(r()*3|0)-1,c);else p.set(x,y,c).set(x+1,y+(r()<.5?0:1),c)}}
  // 길가의 풀잎과 자갈
  for(let i=0;i<w*h*4;i++){const x=r()*W|0,y=2+r()*(H-4)|0,t=T_(x,y);if(t===T.GRASS){const u=T_(x,y-2);if(u!==T.GRASS&&(u===T.DIRT||u===T.SAND||u===T.STONE||u===T.SOIL)){const n=2+r()*4|0;for(let q=0;q<4;q++)p.v_(x+q*2,y-n+(q*3)%4,n,G_[q%2?3:1])}}
    else if((t===T.DIRT||t===T.SAND)&&r()<.05&&T_(x+4,y)===t&&T_(x-4,y)===t&&T_(x,y+3)===t){const c=t===T.SAND?['#b89a6a','#f4e4b8','#d8bc88']:s===3?['#8a8088','#e4dcd8','#b0a4a4']:['#7a5236','#d0a878','#a87850'];const n=1+r()*3|0;for(let q=0;q<n;q++){const X=x+q*4-2,Y=y+(q*5)%3;p.rect(X,Y,3,2,c[2]).h_(X,Y,2,c[1]).h_(X,Y+2,3,c[0])}}}
  // 바람이 지나간 모래 물결
  if(map.id==='beach')for(let i=0;i<150;i++){const x=20+r()*(W-60)|0,y=r()*H|0,L=16+r()*26|0;if(T_(x-4,y-3)!==T.SAND||T_(x+L,y+8)!==T.SAND||T_(x+L,y-3)!==T.SAND)continue;for(let q=0;q<2+(i%2);q++)for(let u=q*3;u<L-q*2;u++){const Y=y+q*4+Math.round(Math.sin(u*.28+i)*1.2);if((u+i)%9===8)continue;d[Y*W+x+u]=mix32(d[Y*W+x+u],wet,.26);d[(Y+1)*W+x+u]=mix32(d[(Y+1)*W+x+u],fm,.34)}}
  if(map.id==='beach')for(let i=0;i<260;i++){const x=r()*W|0,y=r()*H|0;if(T_(x,y)===T.SAND&&T_(x+3,y+3)===T.SAND)p.h_(x,y,2,['#fff6e8','#f0c0ac','#d8e0e4'][i%3]).set(x+(i%2),y+1,'#c09a78')}
  // 다리와 부두: 옆 난간, 말뚝, 물에 비친 그늘
  if(any){const D=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&map.g[y*w+x]===T.DECK,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&map.g[y*w+x]===T.WATER,B=P7(s===3?'#8a6a5a':'#8f6040',.9);
    const post=(x,y,h2)=>{p.rect(x,y,5,h2,B[3]).v_(x,y,h2,B[5]).v_(x+4,y,h2,B[1]).rect(x,y,5,3,B[6]).h_(x,y+3,5,B[1]).h_(x,y+h2,5,B[0]);if(s===3)p.rect(x,y,5,2,'#f6faff')};
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!D(x,y))continue;const X=x*16,Y=y*16;
      if(A(x,y+1)){for(let i=0;i<16;i++)for(let j=0;j<11;j++){const k=(Y+16+j)*W+X+i;if(k<W*H)d[k]=j<6?C32(B[j===0?6:j<3?3:j<5?2:0]):mul32(d[k],.6,.66,.78)}if(x%2===0)p.rect(X+5,Y+16,4,13,B[2]).v_(X+5,Y+16,13,B[4]).h_(X+4,Y+29,6,'#cfeef8')}
      if(A(x+1,y))for(let j=0;j<16;j++)for(let i=0;i<5;i++){const k=(Y+j)*W+X+16+i;d[k]=mul32(d[k],.62,.68,.8)}
      const v=(q,xx)=>{if(!q)return;p.rect(xx,Y,3,16,B[4]).v_(xx,Y,16,B[6]).v_(xx+2,Y,16,B[1])};v(A(x-1,y),X);v(A(x+1,y),X+13)
      if(A(x,y-1))p.rect(X,Y,16,3,B[4]).h_(X,Y,16,B[6]).h_(X,Y+3,16,B[1])}
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!D(x,y))continue;const L=!D(x-1,y),Q=!D(x+1,y),e=!D(x,y-1)||!D(x,y+1)||y%3===0;if((A(x-1,y)||A(x-1,y+1)||A(x-1,y-1))&&L&&e)post(x*16-1,y*16+2,11);if((A(x+1,y)||A(x+1,y+1)||A(x+1,y-1))&&Q&&e)post(x*16+12,y*16+2,11)}}
  return R}}
// ---- 풀숲과 들꽃 ----
const FLO={};
const blade=(p,x,b,h,lean,c)=>{for(let i=0;i<h;i++){const u=i/h;p.set(Math.round(x+lean*u*u),b-i,c[Math.min(c.length-1,(u*c.length)|0)])}};
FLO.grass=(s,v)=>{const p=new Px(22,24),r=mulberry(v*7+3),C=s===3?['#8a7a64','#a8967a','#c8b898','#e4d8bc']:s===2?['#7a5a2a','#a07a34','#c89c40','#ecc868']:s===1?['#1f6a34','#2f8a3c','#4aa844','#86d058']:['#2f7a38','#459c40','#66bc48','#a8e060'];for(let i=0;i<13;i++){const x=3+i*1.3,q=Math.abs(i-6);blade(p,x,22,8+r()*9-q*.5+(v%3)*2,(i-6)*.6+r()*3-1.5,i%3===0?C.slice(1):C.slice(0,3))}p.outline(s===3?'#8a7c6c':s===2?'#7e5a2a':s===1?'#1f6636':'#36883e',{nobot:1});return p};
FLO.plume=(s,v)=>{const p=new Px(26,36),r=mulberry(v+9),G=s===3?['#8a7a5c','#b8a880']:['#7a7a34','#a8a048'],F=s===3?['#c8bca8','#efe8dc']:s===2?['#d8b890','#fbf0dc']:['#a8bc68','#d4e08c'];for(let i=0;i<6;i++){const x=9+i*1.6,h=18+r()*12,l=(i-2.5)*2.4;blade(p,x,34,h,l,G);for(let q=0;q<8;q++){const X=Math.round(x+l*Math.pow(1-q*.045,2)),Y=Math.round(34-h+q);p.h_(X-(q>2?1:0),Y,q>1&&q<7?3:1,F[q%2])}}for(let i=0;i<7;i++)blade(p,6+i*2,34,8+r()*6,(i-3)*1.4,G);p.outline(s===3?'#94866e':s===2?'#94703c':'#5a7a34',{nobot:1});return p};
const stem=(p,x,y,b,c)=>p.line(x,y,x+(x%2?1:-1),b,c);
FLO.f=(s,v)=>{const K=v%3,p=new Px(20,22),r=mulberry(v*5+s),g=s===3?'#8a7a68':s===2?'#6a7a34':'#3f8a3c',g2=s===3?'#a89880':s===2?'#94a040':'#6cb848';
  const n=s===3?3:4;for(let i=0;i<n;i++){const x=3+i*4+(r()*2|0),y=5+(r()*8|0);stem(p,x,y+2,20,g);p.set(x-1,16,g2).set(x+2,14,g2).h_(x-1,19,4,g2);
    if(s===0){if(K===0)p.rect(x-1,y-1,4,4,'#f8cc30').rect(x,y-1,2,1,'#fff07a').set(x,y+1,'#e09420');else if(K===1)p.rect(x-1,y,2,2,'#9a6ae0').rect(x+1,y-1,2,2,'#b890f4').set(x,y+2,'#7048b8').set(x+1,y+1,'#fff4a0');else p.pts('#fffdf6',x-1,y,x+1,y,x,y-1,x,y+1,x+2,y+2,x-2,y+3).set(x,y,'#f4d860')}
    else if(s===1){if(K===0)p.rect(x-1,y-2,3,5,'#fdfcf4').rect(x-2,y-1,5,3,'#fdfcf4').rect(x-1,y-1,3,2,'#f4c030');else if(K===1)p.pts('#f08a34',x-2,y-1,x-1,y,x,y+1,x+1,y,x+2,y-1,x,y-1,x,y).set(x,y+1,'#c05a24').set(x,y-2,'#ffc070');else p.rect(x,y-3,2,7,'#a8d05c').v_(x,y-3,7,'#d4ec94')}
    else if(s===2){const c=[['#f08ab4','#ffc0d8'],['#fdf6f8','#ffffff'],['#c84a84','#ec86b0']][(v+i)%3];if(K<2)p.rect(x-1,y-2,3,5,c[0]).rect(x-2,y-1,5,3,c[0]).h_(x-1,y-2,2,c[1]).set(x-2,y-1,c[1]).set(x,y,'#f8d040');else p.rect(x-1,y-1,3,3,'#8a5ac8').set(x,y-2,'#b890ec').set(x-1,y-1,'#c8a8f0')}
    else if(i<2)p.rect(x-1,y,2,2,'#e04a4a').rect(x+2,y+2,2,2,'#d03a3a').rect(x,y+4,2,2,'#e04a4a').set(x-1,y,'#ffb0a0').set(x+2,y+2,'#ff9a8a').h_(x-1,y-1,3,'#ffffff')}
  p.outline(s===3?'#a89a98':s===2?'#6a6a34':'#3a7a40',{nobot:1});return p};
FLO.fern=(s,v)=>{const p=new Px(26,18),C=s===3?['#8a8a6a','#b4b490','#d8d8b8']:s===2?['#8a6a2a','#b88c38','#dcb450']:['#2a7440','#439a4c','#74c45c'];for(let i=0;i<7;i++){const a=-Math.PI*(.12+i*.127),L=9+(i%2)*2+(v%2);for(let q=1;q<=L;q++){const x=Math.round(13+Math.cos(a)*q*1.15),y=Math.round(16+Math.sin(a)*q+q*q*.028);p.set(x,y,C[1]).set(x,y-1,C[q%2?2:1]).set(x+(q%2),y+1,C[0])}}p.outline(s===3?'#94947a':s===2?'#7a5a28':'#2c6a38',{nobot:1});return p};
FLO.stone=(s,v)=>{const p=new Px(18,12),R=P7(s===3?'#a8acba':'#908c94',.8).slice(1,7);p.ball(7,7,6,4,R).ball(13,8,3.6,2.8,R);if(s===3)p.h_(4,3,6,'#f8fbff').h_(3,4,8,'#f8fbff');else if(v%2)p.pts('#6a9a4c',4,5,5,4,6,5,4,6,7,4);p.outline('#544e5c',{nobot:1});return p};
FLO.drift=(s,v)=>{const p=new Px(34,14);p.line(2,10,30,7,'#a08a74',4).line(2,8,30,5,'#d0bca4').line(3,12,30,10,'#7a6654').line(20,7,26,1,'#a08a74',2).ell(3,10,2,2.4,'#e0ccb0');if(v%2)p.line(9,8,6,3,'#a08a74',2);p.outline('#5a4a40',{nobot:1});return p};
FLO.weedy=(s,v)=>{const p=new Px(20,10);for(let i=0;i<6;i++)p.line(2+i*3,8,4+i*2.4,2+(i*3+v)%4,i%2?'#3f6a40':'#5a8a4a',2);p.outline('#2c4a34',{nobot:1});return p};
const FLSPR={},FLMAP={};const floS=(k,s,v)=>{const q=k+s+'|'+v;return FLSPR[q]||(FLSPR[q]=(p=>{grn6(p.d);return p.cv()})(FLO[k](s,v)))};
// 어디에 무엇이 자라는지는 지도마다 늘 같다
function floraOf(m,s){const id=m.id+s;if(FLMAP[id])return FLMAP[id];const L={},r=mulberry(m.seed*31+s*3+7),n=vnoise(m.seed+5),n2=vnoise(m.seed+88),no=new Set(),ban=(x,y,q)=>{for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)no.add((x+i)+','+(y+j))};
  for(const k in m.spots)ban(m.spots[k][0],m.spots[k][1],1);for(const w of m.warps)for(let i=0;i<(w.w||1);i++)for(let j=0;j<(w.h||1);j++)ban(w.x+i,w.y+j,2);
  for(const a of m.acts)for(let i=-1;i<=(a.w||1);i++)for(let j=-1;j<=(a.h||1);j++)no.add((a.x+i)+','+(a.y+j));
  for(const o of m.objs){const X=Math.floor(o.x/16);const Y0=Math.ceil(o.y/16)-1;if(/^tree:giant/.test(o.key))ban(X,Y0-4,4);else if(/^tree/.test(o.key))for(let j=0;j<5;j++)for(let i=-1;i<2;i++)no.add((X+i)+','+(Y0-j));else if(/bush|rock|stump|lamp|sign/.test(o.key))for(let i=-1;i<2;i++)no.add((X+i)+','+(Y0-1))}
  const K={forest:1.25,river:1,farm:.7,village:.6,campus:.5,beach:.9}[m.id]*(s===3?.55:1)||0;const at=(x,y)=>m.gt(x,y);
  for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++){const t=at(x,y);if(m.sol[y*m.w+x]||no.has(x+','+y))continue;const c=n(x*.21,y*.24),e=n2(x*.13,y*.15),X=x*16+8+(r()*8-4|0),Y=y*16+13+(r()*3|0),v=r()*6|0,u=r();let k=null;
    if(t===T.GRASS){let g=1,sand=0,wat=0,sol=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=at(x+a,y+b);if(q!==T.GRASS)g=0;if(q===T.SAND)sand=1;if(q===T.WATER)wat=1;if(m.sol[(y+b)*m.w+x+a])sol=1}
      if(m.id==='campus'&&x>17&&x<86&&y>8&&y<54&&!sol)continue;
      const pr=(c>.62?.62:c>.53?.24:.035)*K+(sol?.12*K:0);if(u<pr){if(wat||(e>.6&&s!==0))k=r()<.5?'plume':'grass';else if(e<(m.id==='farm'?.5:.42))k=r()<.72?'f':'grass';else if(sol&&m.id!=='campus')k=r()<.45?'fern':'grass';else k=r()<.72||m.id==='farm'?'grass':r()<.8?'f':'stone'}
      if(k==='f')L[x+','+y]=[k,X,Y,(e*17|0)%3+3*(v%2)];else if(k)L[x+','+y]=[k,X,Y,v]}
    else if(t===T.SAND&&(m.id==='beach'||m.id==='river')){let g=0,wt=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[0,2]]){const q=at(x+a,y+b);if(q===T.GRASS)g=1;if(q===T.WATER)wt=1}
      if(g&&u<.3)k=s===3||u<.12?'plume':'grass';else if(wt&&u<.3)k=m.id==='river'?(u<.2?'stone':null):u<.1?'weedy':null;else if(u<.03)k=m.id==='river'?'stone':u<.005?'drift':u<.012?'plume':u<.018?'stone':null;if(k)L[x+','+y]=[k,X,Y,v]}}
  return FLMAP[id]=L}
let RUS='';const CUTG={};
// 낫으로 풀숲을 베면 하루 동안 사라지고 가끔 마른 풀이 나온다
const cutFlora=(x,y)=>{if(M.inside)return 0;const id=M.id,k=x+','+y,q=floraOf(M,G.season)[k],D=G.year*100+G.season*20+G.day;if(!q||!/grass|plume|fern|^f$/.test(q[0])||CUTG[id+k]===D||(G.forage[id]||{})[k]||(G.put[id]||{})[k])return 0;CUTG[id+k]=D;burst(q[1],q[2]-6,G.season===3?['#c8b898','#e4d8bc']:G.season===2?['#c89c40','#ecc868']:['#66bc48','#a8e060'],9);sfx('rustle');if(rnd()<.25&&roomFor('fiber',0)>0)give('fiber',1);return 1};
XDR.push((g,put,vis,id)=>{if(M.inside||id==='cave')return;const L=floraOf(M,G.season),x0=Math.max(0,(camx>>4)-1),x1=Math.min(M.w-1,(camx+VW>>4)+1),y0=Math.max(0,(camy>>4)-1),y1=Math.min(M.h-1,(camy+VH>>4)+2),O=G.put[id]||{},F=G.forage[id]||{},D=G.dig&&G.dig[id]||{},B=id==='farm'?G.deb:{},Q=plot(id)||{},px_=P.x>>4,py_=P.y-2>>4;
  {const k=px_+','+py_,q=L[k];if(q&&P.mv&&k!==RUS&&CUTG[id+k]===undefined&&/grass|plume|fern/.test(q[0])&&!O[k]&&!B[k]&&!Q[k]){sfx('rustle')}RUS=k}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=x+','+y,q=L[k];if(!q||CUTG[id+k]===G.year*100+G.season*20+G.day||O[k]||F[k]||D[k]||B[k]||Q[k])continue;const c=floS(q[0],G.season,q[3]),w=c.width,h=c.height,X=q[1]-(w>>1),Y=q[2]-h;if(/stone|drift|weedy/.test(q[0])){put(q[2]-6,()=>{g.fillStyle='rgba(30,20,50,.18)';g.fillRect(X+2,Y+h-1,w-3,2);g.drawImage(c,X,Y)});continue}
    const near=Math.abs(P.x-q[1])<11&&Math.abs(P.y-q[2]+2)<9,sw=near&&P.mv?Math.round(Math.sin(T0*20)*1.6):Math.round(Math.sin(T0*1.5+x*.7+y*.5)*(G.wx===1?1.5:.8)),a=h*.45|0,b=h*.75|0;put(q[2],()=>{g.fillStyle='rgba(30,20,50,.16)';g.fillRect(X+3,Y+h-2,w-6,3);g.drawImage(c,0,0,w,a,X+sw,Y,w,a);g.drawImage(c,0,a,w,b-a,X+(sw>>1),Y+a,w,b-a);g.drawImage(c,0,b,w,h-b,X,Y+b,w,h-b)})}});
{const _u=useTool0;useTool0=function(k,x,y){let n=0;if(k==='t_sickle')for(let i=-1;i<=1;i++)n+=cutFlora(x+(P.dir%2?0:i),y+(P.dir%2?i:0));_u(k,x,y)}}
