// ===== 풍경 그림: 첫 화면, 텔레비전, 그네와 이어달리기 뒤편, 관찰 그림 바탕 =====
// 모두 도트 한 칸 = 그림 한 점으로 찍고, 그대로 정수 배로만 키운다
const VPAL={
 dawn:{sky:['#3f6d86','#558599','#77a0a3','#a3b9a4','#d4cba0','#f0cf94','#f6c284'],cl:['#a88f96','#d8b2a0','#f3d3ac','#fff0c8'],r:[['#7f9fa6','#93afb0'],['#587f86','#6b9290'],['#35605e','#477267'],['#28493f','#3b6148']]},
 day:{sky:['#5f9fc2','#74afc9','#8fc0cf','#aed0d2','#cfdfce'],cl:['#a5bac6','#cbd9da','#ecefe4','#fffbea'],r:[['#93b3bb','#a8c3c4'],['#6d99a0','#82aaa8'],['#4b7d72','#5f9079'],['#37654f','#4d7d58']]},
 rain:{sky:['#5b6b7e','#687a8b','#7a8b98','#8d9ca4','#a3aeb0'],cl:['#56636f','#6c7a86','#82909a','#98a4aa'],r:[['#768892','#82949b'],['#5f757d','#6c8288'],['#46615f','#53706a'],['#35524a','#446356']]},
 snow:{sky:['#8193a8','#93a4b5','#a8b6c2','#bdc8cf','#d3dadb'],cl:['#a3b0bd','#bfc9d1','#d9dfe2','#eef1f0'],r:[['#a9b8c4','#bccad2'],['#8fa3b1','#b3c2cb'],['#6d8591','#aebfc8'],['#4f6a72','#b9c9d0']]},
 dusk:{sky:['#34385e','#4b4a72','#6e5c80','#9a7286','#cc8f82','#eab07e'],cl:['#5d4c70','#8a657e','#bb8480','#eab48c'],r:[['#7d6f8c','#8f7f97'],['#5b5678','#6c6484'],['#3c405f','#4b4d6a'],['#292f49','#373e57']]},
 night:{sky:['#10142e','#171d3c','#20294b','#2c375b','#3b486b'],cl:['#1c2441','#27304f','#33405f','#43506f'],r:[['#2e3a5a','#384566'],['#232e4b','#2c3856'],['#1a233c','#222d47'],['#131a2e','#1b2438']]}};
const VSEA=[null,null,[['#93b3bb','#a8c3c4'],['#8d8f88','#a09d8c'],['#94694a','#b0815a'],['#7a4a35','#9a6340']],[['#a9b8c4','#bccad2'],['#8fa3b1','#b3c2cb'],['#6d8591','#c3d0d6'],['#4f6a72','#d5dfe3']]];
// 뭉게구름: 아래는 평평하고 위는 둥글게. 빛은 왼쪽 위
function vcloud(p,cx,by,w,C,r){const n=3+(w/16|0),L=[];for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,R=(w/n)*(.62+r()*.5)*(1.25-.6*u*u);L.push([cx+u*w*.42,by-R*.42,R,R*.68])}const y0=by-w*.6|0;
  for(let y=y0;y<=by;y++)for(let x=cx-w*.75|0;x<cx+w*.75;x++){if(x<0||y<0||x>=p.w||y>=p.h)continue;let v=-1;for(const[a,b,R,S]of L){const q=(x-a)/R,k=(y-b)/S,d=q*q+k*k;if(d<1){const l=-q*.45-k*.75+(1-d)*.35;if(l>v)v=l;}}if(v===-1)continue;const e=v+(bay(x,y)-.5)*.16-(by-y<3?.3:0);p.set(x,y,C[e>.62?3:e>.22?2:e>-.18?1:0])}}
// 산줄기. 가까울수록 나무 결이 보인다
function vridge(p,base,amp,f,C,sd,tex){const N=vnoise(sd),r=mulberry(sd);for(let x=0;x<p.w;x++){const v=N(x*f,1)*.62+N(x*f*2.6,5)*.28+N(x*f*7,9)*.1;let t=Math.round(base-v*amp);if(tex)t-=((x*7+sd)%5<2?1:0)+(N(x*.35,20)*tex|0);for(let y=Math.max(0,t);y<p.h;y++){const k=y-t;let c=k<1?C[1]:C[0];if(tex&&k>1&&k<34){const m=N(x*.33,y*.42);if(m>.62)c=C[1];else if(m<.26)c=mix(C[0],'#0e1c2a',.22)}else if(!tex&&k<14&&bay(x,y)<.34-k*.024)c=C[1];p.d[y*p.w+x]=C32(c)}}
  // 골짜기 안개
  }
function vmist(p,y0,h,c,k){const N=vnoise(77);const C=rgb(c);for(let y=y0;y<y0+h;y++)for(let x=0;x<p.w;x++){if(y<0||y>=p.h)continue;const t=(1-Math.abs((y-y0)/h*2-1))*k*(.5+N(x*.02,y*.09));const q=Math.floor(t*5+bay(x,y))/5;if(q<=0)continue;const i=y*p.w+x,o=p.d[i],m=1-Math.min(.8,q);p.d[i]=((255<<24)|((((o>>16)&255)*m+C[2]*(1-m))<<16&0xff0000)|((((o>>8)&255)*m+C[1]*(1-m))<<8&0xff00)|((o&255)*m+C[0]*(1-m)))>>>0}}
// 땅: 빛깔 얼룩과 풀잎
function vgrass(p,y0,y1,se,o){o=o||{};const B=[['#5f9447','#4f8340','#74a650','#93bd5f'],['#4c8a42','#3f783c','#619c4a','#82b558'],['#a18b45','#8b7440','#b8a052','#cfb766'],['#dbe4e8','#c3d0da','#edf2f2','#ffffff']][se];const D=o.dark?B.map(c=>mix(c,'#141c3e',o.dark)):B;const N=vnoise(41),r=mulberry(9);for(let y=y0;y<y1;y++)for(let x=0;x<p.w;x++){const v=N(x*.035,y*.09)*.7+N(x*.13,y*.3)*.3+(bay(x,y)-.5)*.12;p.d[y*p.w+x]=C32(D[v<.4?1:v>.66?2:0])}
  if(se<3)for(let i=0;i<p.w*(y1-y0)/46;i++){const x=r()*p.w|0,y=y0+2+(r()*(y1-y0-3)|0),c=D[r()<.5?3:1];p.set(x,y,c).set(x,y-1,c).set(x+1,y-1-(r()*2|0),c)}}
const VIS={};
// o: {t:때, s:계절, hz:땅이 시작하는 높이, cl:구름 수, objs:[[그림,x,바닥y,뒤집기]], sun:[x,y], after:f(g)}
function vista(k,w,h,o){if(VIS[k])return VIS[k];const P=VPAL[o.t],hz=o.hz,se=o.s||0;const R=o.t==='day'&&VSEA[se]||P.r;const r=mulberry(o.seed||5);const p=px(w,h,p=>{const n=P.sky.length;for(let y=0;y<hz;y++)for(let x=0;x<w;x++){const v=(y/hz)*(n-.6)+(bay(x,y)-.5)*.62;p.d[y*w+x]=C32(P.sky[clamp(Math.floor(v),0,n-1)])}
   if(o.t==='night'){for(let i=0;i<w*hz/420;i++){const x=r()*w|0,y=r()*hz*.75|0;p.set(x,y,r()<.3?'#f4ecd0':'#8e97b8');if(r()<.06)p.pts('#7480a8',x-1,y,x+1,y,x,y-1,x,y+1)}}
   if(o.sun){const[a,b,q]=o.sun,m=o.t==='night';p.ball(a,b,q,q,m?['#b9b08c','#d9cfa0','#efe6b8','#fbf4d2']:o.t==='dusk'||o.t==='dawn'?['#f7cf86','#fbdf9c','#ffedb8','#fff6d2']:['#f6da8c','#fce9a8','#fff4c8','#fffbe2']);if(m)p.ell(a+q*.45,b-q*.1,q*.22,q*.22,'#c9bf94').ell(a-q*.2,b+q*.4,q*.16,q*.14,'#d3c99c')}
   for(let i=0;i<(o.cl===undefined?3:o.cl);i++)vcloud(p,w*((o.cx||0)+(1-(o.cx||0))*(i+.3+r()*.5)/(o.cl||3))|0,hz*(.2+r()*.42)|0,w*.07+r()*w*.1|0,P.cl,r);
   const a=o.ra||hz*.5;vridge(p,hz-a*.12,a*.95,.009,R[0],3);vridge(p,hz-a*.02,a*.66,.013,R[1],8);if(o.mist)vmist(p,hz-a*.42|0,a*.34|0,P.sky[n-1],.8);vridge(p,hz+2,a*.42,.021,R[2],14,2);if(o.near!==0)vridge(p,hz+3,a*.2,.04,R[3],25,3);
   vgrass(p,hz,h,se,{dark:o.t==='night'?.62:o.t==='dusk'?.3:0});if(o.paint)o.paint(p,r)});
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(p.cv(),0,0);
  const f=document.createElement('canvas');f.width=w;f.height=h;const q=f.getContext('2d');q.imageSmoothingEnabled=false;
  for(const[key,x,y,sh,lit]of o.objs||[]){const i=typeof key==='string'?spr(key,se,lit||0):key;if(sh!==0){g.fillStyle='rgba(22,34,46,.3)';const W=i.width*(sh||.8)|0;for(let k=0;k<4;k++)g.fillRect(Math.round(x-W/2+[3,0,1,5][k]+4),y-3+k,W-[6,0,2,10][k],1)}q.drawImage(i,Math.round(x-i.width/2),Math.round(y-i.height))}
  if(o.t==='night'||o.t==='dusk'){q.globalCompositeOperation='source-atop';q.fillStyle=o.t==='night'?'rgba(18,24,62,.6)':'rgba(70,44,86,.28)';q.fillRect(0,0,w,h)}
  g.drawImage(f,0,0);if(o.after)o.after(g);return VIS[k]=c}
// 건물을 멀리 있는 것처럼 줄인다. 색을 다시 묶어 도트로 남긴다
const HALF={};function farSpr(key,se,n){const k=key+se+n;if(HALF[k])return HALF[k];const s=spr(key,se,0),w=s.width/n|0,h=s.height/n|0;const a=s.getContext('2d').getImageData(0,0,s.width,s.height).data;const p=new Px(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let R=0,G=0,B=0,N=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=((y*n+j)*s.width+x*n+i)*4;if(a[q+3]>99){R+=a[q];G+=a[q+1];B+=a[q+2];N++}}if(N<n*n/2)continue;const f=v=>Math.round(v/N/13)*13;p.set(x,y,hex(f(R),f(G),f(B)))}return HALF[k]=p.cv()}
// 손글씨 붓 글자를 도트로
const BRU={};function brush(t,s,c,sh){const k=t+s+c+sh;if(BRU[k])return BRU[k];const m=document.createElement('canvas').getContext('2d');m.font=s+'px YS,sans-serif';const w=Math.ceil(m.measureText(t).width)+6,h=Math.ceil(s*1.12)+4;const a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d');g.font=m.font;g.textBaseline='alphabetic';g.fillText(t,2,Math.round(s*.92));const d=g.getImageData(0,0,w,h).data,p=new Px(w,h);const on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>112;for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(on(x,y))p.set(x,y,sh&&!on(x,y+1)?sh[0]:c);else if(sh&&sh[1]&&(on(x-1,y-1)||on(x,y-1)))p.set(x,y,sh[1])}return BRU[k]=p.cv()}
