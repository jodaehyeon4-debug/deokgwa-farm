// ===== 대화창 얼굴 그림 96x96 =====
// 얼굴은 3/4 각도. 살결은 높낮이(이마, 광대, 코, 턱)를 만들고 왼쪽 위 빛을 비추어 도트 덩어리로 나눈다.
// 머리카락은 한 가닥씩 겹쳐 그리고, 눈과 입은 사람마다 한 점씩 찍은 그림을 쓴다. 표정: 0 보통 1 기쁨 2 놀람 3 시무룩
const FW=96;
const TONE={ // 0 가장 깊은 그늘 … 5 가장 밝은 곳
 a:['#7a3b4e','#b5636a','#dd9480','#f6bf9c','#ffd9b8','#fff0d4'],
 b:['#6c3344','#a3565a','#cd8468','#eaae84','#f9cca0','#ffe6c0'],
 c:['#552a3c','#87454c','#b06a54','#d0905f','#e6b07c','#f8d3a2'],
 d:['#7c3f4c','#ba6b68','#e29c80','#fac59e','#ffdeba','#fff3da']};
const HR=(a)=>a; // 머리색 6단
const HAIRC={brown:['#24121f','#40212a','#613331','#874c38','#b0703f','#dba35a'],navy:['#12132e','#1d2349','#2c3a69','#3f5a8e','#5f86b4','#9cc4dc'],chest:['#3a1a24','#642d2c','#934a32','#c06e3a','#e29a4e','#fbce7c'],plum:['#170f26','#2a1a3c','#402a56','#5c4076','#8463a0','#bc9bcf'],olive:['#1c1420','#33242b','#4e3833','#6e5140','#937154','#bf9f74'],silver:['#4c4560','#756d86','#9d97a8','#c2bfc8','#e0dfe2','#fbfaf5'],white:['#6a6272','#958d98','#bbb5b8','#dad6d2','#f0ede6','#ffffff'],red:['#40141f','#75232a','#a93a2e','#d45c38','#ee8a4e','#ffc27c'],black:['#150f1c','#271c2c','#3d2d3c','#574350','#7a626a','#a8928e']};
function lk6(c){return[mix(c,'#1c1030',.78),mix(c,'#2a1436',.56),mix(c,'#341a3a',.3),c,mix(c,'#ffdf9c',.3),mix(c,'#fff2c8',.62)]}
// 한 점 둘레의 많은 색을 따라 외톨이 도트를 없앤다
function tidy(p,n,keep){for(let q=0;q<(n||1);q++){const s=p.d.slice(),w=p.w,h=p.h;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,c=s[i];if(!c)continue;let same=0;const m={};for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if(!a&&!b)continue;const v=s[i+b*w+a];if(!v)continue;if(v===c)same++;m[v]=(m[v]||0)+1}if(same<2){let bv=0,bk=c;for(const k in m)if(m[k]>bv){bv=m[k];bk=+k}p.d[i]=bk}}}return p}
const spline=(P,n)=>{const R=[],L=P.length;for(let i=0;i<L;i++){const a=P[(i+L-1)%L],b=P[i],c=P[(i+1)%L],d=P[(i+2)%L];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;const f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);R.push([f(0),f(1)])}}return R};
// 머리 한 가닥. P: 시작, 휘는 점, 끝 / w0 시작 굵기, w1 가장 굵은 곳 / H 색띠
function lock(p,P,w0,H,o){o=o||{};const[a,b,c]=P,N=90,hi=o.hi===undefined?.34:o.hi,hw=o.hw||.13,bi=o.b||0;const m=new Px(p.w,p.h);
 for(let i=0;i<=N;i++){const t=i/N,u=1-t;const x=u*u*a[0]+2*u*t*b[0]+t*t*c[0],y=u*u*a[1]+2*u*t*b[1]+t*t*c[1];let dx=2*u*(b[0]-a[0])+2*t*(c[0]-b[0]),dy=2*u*(b[1]-a[1])+2*t*(c[1]-b[1]);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const nx=-dy,ny=dx;const r=(o.round?Math.sqrt(Math.max(0,1-(t*2-1)**2)):t<.28?.55+.45*Math.sin(t/.28*Math.PI/2):Math.pow(1-(t-.28)/.72,o.pw||.72))*w0;
  for(let s=-1;s<=1;s+=.5/Math.max(1,r)){const X=Math.round(x+nx*s*r),Y=Math.round(y+ny*s*r);let v=.47+(nx*s*-.55+ny*s*-.83)*.36+bi;const g=Math.abs(t-hi-s*.05);if(g<hw)v+=.3*(1-g/hw)*(1-Math.abs(s)*.6);v-=t>.75?(t-.75)*.5:0;let k=v<.2?1:v<.42?2:v<.66?3:v<.84?4:5;if(Math.abs(s)>.9&&r>1.6)k=Math.max(0,Math.min(k,(nx*s*-.55+ny*s*-.83)>0?3:1));m.set(X,Y,H[k])}}
 p.blit(m,0,0);return p}
const locks=(p,L,H,o)=>{for(const q of L)lock(p,[[q[0],q[1]],[q[2],q[3]],[q[4],q[5]]],q[6],H,Object.assign({},o,q[7]))};
// 얼굴 윤곽(왼쪽을 바라봄). s: 얼굴형 조절
function headShape(o){const s=o.s||{},J=s.jaw||0,C=s.chin||0,K=s.cheek||0,F=s.fore||0;const P=[[-.82-F,-.56],[-.93-F*.5,-.22],[-.86,-.02],[-.93-K,.2],[-.84-K,.46],[-.62-J,.74],[-.36-C,.95],[-.1,1.02+(s.long||0)],[.18+C,.98],[.5+J,.8],[.8+J,.46],[.95,.12],[1,-.3],[.7,-.86],[0,-1.06],[-.56,-.88]];return spline(P.map(q=>[o.cx+q[0]*o.w,o.cy+q[1]*o.h]),6)}
function skull(p,o){const S=o.S,m=new Px(FW,FW);m.poly(headShape(o),'#ffffff');const cx=o.cx,cy=o.cy,w=o.w,h=o.h,fx=cx-5;const B=[[fx-1,o.ny-5,2.4,6,o.kid?.7:2],[fx-2,o.ny,3,2.6,o.nose||(o.kid?.6:2)],[fx+11,o.ny+3,6.5,5,2.2+(o.cheek||0)],[fx-10,o.ny+3,5,5,1.8+(o.cheek||0)],[fx+9,o.ey,6,3.6,-1.9],[fx-9,o.ey,5,3.6,-1.9],[fx,o.my-1,8,4.5,o.kid?.6:1.4],[fx-1,o.my+5,5,1.6,o.kid?-.4:-1.2],[fx-1,o.my+9,5,3.4,o.kid?1:2.2]].concat(o.bump||[]);
 const Z=(x,y)=>{const u=(x-cx)/w,v=(y-cy)/h;let z=20*Math.sqrt(Math.max(.03,1.08-u*u*.92-v*v*.7));for(const b of B)z+=b[4]*Math.exp(-((x-b[0])**2)/(2*b[2]*b[2])-((y-b[1])**2)/(2*b[3]*b[3]));return z};
 for(let y=0;y<FW;y++)for(let x=0;x<FW;x++)if(m.get(x,y)){const a=Z(x-1,y)-Z(x+1,y),b=Z(x,y-1)-Z(x,y+1),l=Math.hypot(a,b,2);let i=(-a*-.46+-b*-.0)/l;i=(a*-.5+b*-.56+2*.66)/l;i+=(o.light||0);const k=i<.12?1:i<.42?2:i<.8?3:i<.965?4:5;m.set(x,y,S[k])}
 tidy(m,3);
 // 귀
 if(!o.noear){const ex=cx+w-1,ey=o.ey+3;p.ell(ex,ey,4,6.5,S[2]).ell(ex-1,ey-.5,3,5,S[3]).ell(ex,ey+.5,1.8,3,S[1]).pts(S[4],ex-3,ey-4,ex-2,ey-5)}
 p.blit(m,0,0);o.mask=m;return m}
function neck(p,o,w){const S=o.S,x=o.cx+1,y=Math.round(o.cy+o.h*.7);w=w||8;for(let j=y;j<96;j++)for(let i=-w;i<=w;i++){const u=i/w;p.set(x+i,j,j<o.cy+o.h+4-u*2?S[1]:u>.5?S[1]:u>-.35?S[2]:S[3])}}
// 머리카락이 이마에 드리우는 그늘: 가닥을 그리기 전 상태와 비교해 바로 아래 살에 그늘을 준다
function shadeUnder(p,o,before,d){const S=o.S.map(C32),w=FW;for(let y=95;y>2;y--)for(let x=1;x<w;x++){const i=y*w+x;const k=S.indexOf(p.d[i]);if(k<2)continue;for(let q=1;q<=(d||3);q++){const j=i-q*w-(q>1?1:0);if(j>0&&p.d[j]!==before[j]&&S.indexOf(p.d[j])<0){p.d[i]=S[Math.max(1,k-1)];break}}}}
const PAL=(o,x)=>Object.assign({K:'#24121f',k:o.S[0],d:o.S[1],s:o.S[2],b:o.S[3],l:o.S[4],h:o.S[5],W:'#fffaf0',w:'#cdbfd0',H:'#ffffff',I:o.iris[1],i:o.iris[2],P:o.iris[0],r:'#c8505a',R:'#8c2c40',T:'#ec8a86',t:'#f4b0a0',B:o.brow},x||{});
// 눈: [먼 쪽(왼쪽), 가까운 쪽(오른쪽)]
const EYES={
 big:[["..KKKKK.",".KKKKKKK","KKPPPPwK","KwHHPPIw",".WHHPPIW",".WIPPPIW",".WIIPHIW","..IiiiI.","..kiiik.","...ddd.."],["..KKKKKK..",".KKKKKKKKK","KKwPPPPwKK","K.WHHPPIwK","..WHHPPIW.","..WIPPPIW.","..WIIPHIW.","...IiiiI..","...kiiik..","....ddd..."]],
 bright:[["...KKKK.",".KKKKKKK","KKPPPPKK","KWHHPPIw",".WHHPPIW",".WIPPIIW","..IIiiI.","..kiiik.","...ddd.."],["..KKKKKK..","KKKKKKKKKK","KKwPPPPwKK","K.WHHPPIwK","..WHHPPIW.","..WIPPIIW.","...IIiiI..","...kiiik..","....ddd..."]],
 calm:[["..KKKKK.","KKKKKKKK","KwPPPPwK",".wHPPPI.",".WHPPII.",".WIPiiI.","..IiiI..","..kkkk.."],["..KKKKKK..","KKKKKKKKKK","KKwPPPPwKK",".wHHPPPIwK",".WHPPPIIW.",".WIIPiiIW.","..IIiiiI..","...kkkk..."]],
 sleepy:[["..dddd..",".dbbbbd.","KKKKKKKK",".wPHPIw.","..PPPI..","..kkkk.."],["..ddddd...",".dbbbbbbd.","KKKKKKKKKK",".wwPHPIwwK","...PPPI...","...kkkk..."]],
 bead:[[".kk.","KKKk","KHKK","KKKK","KKKK",".KK.","dddd"],[".kkk.","KKKKk","KHHKK","KHKKK","KKKKK",".KKK.",".ddd."]],
 old:[["........","...KKK..",".KKKkKKK","KKd...dK","d......."],["..........","...KKKKK..",".KKKkkkKKK","KKd.....dK","d........d"]],
 happy:[["...KKK..","..KKKKK.",".KK...KK",".K.....K"],["...KKKK...","..KKKKKK..",".KKd...KK.","KK......KK"]],
 wide:[["..KKKKK.",".KWWWWWK","KWWWWWWW",".WWHPPWW",".WWPPPWW",".WWWPWWW","..WWWWW.","..kkkkk."],["..KKKKKK..",".KWWWWWWK.","KWWWWWWWWK","KWWHPPWWW.",".WWPPPWWW.",".WWWPWWWW.","..WWWWWW..","..kkkkkk.."]]};
function eyes6(p,o,e){const t=e===1?'happy':e===2&&(o.eye==='calm'||o.eye==='sleepy')?'big':o.eye,E=EYES[t],P=PAL(o,o.ep),fx=o.cx-5,g=o.gap||9;for(const s of[0,1]){const M=E[s],w=M[0].length;p.map(Math.round((s?fx+g+1:fx-g)-w/2+.5),Math.round(o.ey-M.length/2+(t==='happy'?1:0)),M,P)}
 // 눈썹
 const by=o.ey-(o.bh||9)+(e===2?-3:e===1?-1:0),t2=e===3?-2.4:(o.bs||0),bw=o.bw||1.6;const c=o.brow,d=mix(o.brow,o.S[1],.4);const br=(x0,x1,s)=>{const n=x1-x0;for(let i=0;i<=n;i++){const u=i/n,q=s?1-u:u;const y=by-Math.sin(u*Math.PI)*(o.ba===undefined?1.6:o.ba)-t2*(q-.5)*(-1);const h=Math.max(1,Math.round(bw*(q>.25?1:.6)));p.rect(x0+i,Math.round(y),1,h,q<.18?d:c)}};br(fx-g-4,fx-g+3,0);br(fx+g-3,fx+g+6,1)}
const MOUTH={
 smile:["k.......k",".RRRRRRR.","..ttttt..","...sss..."],grin:["K........K",".KWWWWWWWK",".RWWWWWWR.","..RRRRRR..","...sss...."],flat:[".RRRRRR.","..ssss.."],cat:["R...R...R",".RRR.RRR.","...tt....","...ss...."],smirk:["........K",".....RRR.","RRRRR....","..sss...."],small:["RRRRR",".ttt.",".sss."],
 open:["K.........K",".KWWWWWWWK.",".RWWWWWWWR.",".RRRRRRRRR.","..RrTTTrR..","...RTTTR...","....sss...."],openb:["KKKKKKKKKKK",".RWWWWWWWR.",".RRRRRRRRR.",".RRrTTTrRR.","..RTTTTTR..","...RRRRR...","....sss...."],oh:[".RRR.","RrrrR","RRrRR","RrTrR",".RRR.",".sss."],sad:["..RRRR..",".R....R.","..ssss.."]};
function mouth6(p,o,e){const t=e===1?(o.mo||'open'):e===2?'oh':e===3?'sad':o.mouth||'smile',M=MOUTH[t];p.map(Math.round(o.cx-6-M[0].length/2+(o.mx||0)),o.my,M,PAL(o))}
function nose6(p,o){const P=PAL(o),x=o.cx-7,y=o.ny;const N={a:[["..l.",".hl.",".bss","dds."],-1,-2],b:[["...l","..hl",".hhl","dbbs",".ddd"],-1,-3],c:[["hl","ds"],0,0],big:[["...lb...","..hhlb..",".hhhlbs.",".hllbbss","dbbbbssd",".dddbdd."],-3,-4],hook:[["..ll..","..hl..","..hls.",".hhlb.",".hlbss","ddbsd.",".ddd.."],-2,-5]}[o.nt||'a'];p.map(x+N[1],y+N[2],N[0],P)}
function blush6(p,o,c,a){const fx=o.cx-5,S=o.S.map(C32);c=c||'#f08a78';for(const[bx,rw]of[[fx+13,6],[fx-12,4]])for(let j=-3;j<=3;j++)for(let i=-rw;i<=rw;i++){const X=Math.round(bx+i),Y=Math.round(o.ny+3+j);const k=S.indexOf(p.get(X,Y));if(k<2)continue;const d=(i/rw)**2+(j/3)**2;if(d<=.55||(d<=1&&(X+Y)%2===0))p.set(X,Y,mix(o.S[k],c,a||.42))}}
// 옷: 어깨 모양에 빛과 주름
function bust(p,T,o){o=o||{};const w=o.w||32,y=o.y||74,cx=o.cx||50,n=o.nk||9;const m=new Px(FW,FW);m.poly(spline([[cx-w,100],[cx-w+1,y+12],[cx-w+8,y+5],[cx-n-4,y],[cx-n,y-3],[cx+n,y-3],[cx+n+5,y],[cx+w-9,y+5],[cx+w-1,y+13],[cx+w,100]],5),'#fff');m.each((x,yy,c)=>{if(!c)return;const u=(x-cx)/w,v=(yy-y)/22;let i=.72-u*.42-v*.2;if(Math.abs(u)>.72)i+=u<0?.12:-.16;if(yy<y+3)i-=.1;i+=Math.sin(x*.5+yy*.35)*.05;return T[i<.28?1:i<.5?2:i<.78?3:i<.95?4:5]});tidy(m,2);p.blit(m,0,0);
 for(const f of o.fold||[[cx-w*.55,y+10,cx-w*.5,y+16,cx-w*.6,98],[cx+w*.5,y+9,cx+w*.46,y+16,cx+w*.55,98],[cx-6,y+14,cx-9,y+18,cx-8,99]]){for(let i=0;i<=24;i++){const t=i/24,q=1-t,x=Math.round(q*q*f[0]+2*q*t*f[2]+t*t*f[4]),yy=Math.round(q*q*f[1]+2*q*t*f[3]+t*t*f[5]);if(p.get(x,yy)&&t>.08)p.set(x,yy,T[1]);if(t>.3&&t<.85&&p.get(x-1,yy))p.set(x-1,yy,T[4])}}return m}
// 가장자리는 까만 줄 대신 안쪽 색을 어둡게 한 줄
function edge6(p){p.outline(null,{k:.72});return p}
const FACES={};

FACES.maru=(p,e)=>{const S=TONE.c,H=HAIRC.brown,o={S,kid:1,cx:50,cy:50,w:22,h:24,ey:53,ny:61,my:65,gap:10,eye:'bright',iris:['#2a1014','#7a3a1c','#d08a40'],brow:'#2c141c',bs:1.4,bh:9,bw:2.6,ba:.6,mouth:'grin',mo:'openb',nt:'c',s:{jaw:-.06,chin:-.04,cheek:.02}};
 locks(p,[[66,34,82,40,76,60,7],[64,30,84,30,80,50,7]],H,{b:-.18});neck(p,o,8);const T=lk6('#d8442f');bust(p,T,{y:80,w:33});p.poly([[39,79],[44,77],[51,89],[60,77],[65,80],[52,96]],'#fff0d0').line(41,80,51,94,'#d8b890').line(63,81,53,94,'#c09a78');
 skull(p,o);const b=p.d.slice();
 locks(p,[[62,30,78,24,92,28,7],[58,26,76,14,88,12,7],[54,26,66,12,74,5,7],[48,26,52,12,54,3,7],[42,28,38,14,32,7,7],[36,30,24,20,14,17,7],[33,34,22,32,12,35,6],[64,34,78,34,88,42,6]],H,{hi:.3});
 locks(p,[[58,24,44,24,30,36,8],[62,26,56,26,46,37,7],[66,28,66,30,60,39,7],[68,30,74,32,73,42,6],[48,24,34,24,26,38,6]],H,{b:.05});
 for(let x=26;x<=74;x++){const u=(x-50)/24,y=Math.round(37-u*u*3.4+u*.6);for(let j=0;j<6;j++){const k=j===0?4:j===5?1:u>.55?2:3;p.set(x,y+j,lk6('#f0b02c')[u<-.35&&j<3&&j>0?5:k])}}locks(p,[[73,38,86,40,90,54,3.6],[73,40,80,48,79,62,3.2]],lk6('#f0b02c'));p.ball(74,39,3.4,3.4,lk6('#f0b02c').slice(1,5));
 shadeUnder(p,o,b,2);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o,'#d8583c',.3);
 p.map(60,62,[".cbbbc.","cbwbwbc","cbbwbbc",".cbbbc."],{c:'#c89468',b:'#f2d2a4',w:'#fff0d4'})};
FACES.yeoul=(p,e)=>{const S=TONE.a,H=HAIRC.navy,o={S,kid:1,cx:50,cy:49,w:21,h:24,ey:52,ny:60,my:64,gap:10,eye:'calm',iris:['#122a4a','#2a6a9c','#7ac8e0'],brow:'#2a3560',bh:9,bw:1.2,ba:1.2,bs:-.6,mouth:'small',mo:'open',nt:'c',s:{jaw:-.02,chin:0}};
 locks(p,[[34,26,14,46,24,72,11],[66,24,88,46,78,74,12],[56,24,78,50,68,76,10],[42,24,28,50,32,74,9]],H,{b:-.2,hi:.5});neck(p,o,7);const T=lk6('#e8f0f2');bust(p,T,{y:79,w:28});p.each((x,y,c)=>{if(!c||y<84)return;const k=T.map(C32).indexOf(c);if(k<0)return;const q=(y-Math.round(((x-46)/28)**2*-4))%6;if(q<3)return lk6('#3f8fb8')[k]});p.poly([[38,79],[44,77],[51,86],[59,77],[64,79],[60,88],[52,83],[43,89]],'#2f6a98').line(39,80,50,86,'#6ab0d0').line(63,80,54,85,'#1f4a78');
 skull(p,o);const b=p.d.slice();
 locks(p,[[58,20,86,28,80,60,10],[56,20,80,38,75,68,8],[40,20,18,32,23,60,8],[36,24,20,44,28,68,6]],H,{hi:.42});
 locks(p,[[60,17,42,20,28,44,9],[60,17,50,26,39,43,7],[60,17,58,30,51,42,6],[61,17,74,26,73,48,8],[52,16,30,18,23,40,8]],H,{b:.04,hi:.42});
 p.map(64,31,["....oo....","..oOOOo..o",".oOWKOOooO","oOOOOOOOOo",".oOOOOoooO","..ooOo...o","....oo...."],{o:'#b8482c',O:'#ff8f56',W:'#ffe0c0',K:'#3a1420'});
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o)};
FACES.bori=(p,e)=>{const S=TONE.d,H=HAIRC.chest,o={S,kid:1,cx:50,cy:52,w:24,h:23,ey:56,ny:64,my:67,gap:11,eye:'big',iris:['#3a1a14','#8a4a20','#e0a050'],brow:'#8a4a2c',bh:11,bw:1.4,ba:1.6,mouth:'cat',mo:'openb',nt:'c',s:{jaw:-.14,chin:-.12,cheek:.05}};
 neck(p,o,6);const T=lk6('#f0b83a');bust(p,T,{y:81,w:25});p.ball(45,82,8,4,lk6('#fff2d8').slice(2)).ball(60,82,7,4,lk6('#fff2d8').slice(1,5));p.ball(52,83,2.6,2.6,lk6('#e2506a').slice(1));
 for(const s of[-1,1]){const x=s<0?17:81,b=s>0?-.1:0;locks(p,[[s<0?27:73,40,x+s*4,40,x+s*6,66,7],[s<0?27:73,42,x-s*8,52,x-s*4,70,6]],H,{b:b-.1,hi:.4});lock(p,[[x-9,54],[x-8,36],[x+7,42]],8,H,{round:1,b});lock(p,[[x+9,44],[x+9,64],[x-4,66]],8,H,{round:1,b:b-.08});lock(p,[[x-8,50],[x+1,56],[x+3,68]],6,H,{round:1,b:b+.05})}
 skull(p,o);const b=p.d.slice();
 locks(p,[[52,24,34,20,25,46,9],[54,24,76,20,76,48,10],[53,22,42,28,33,45,7],[52,24,48,34,42,44,6],[53,24,58,34,54,44,6],[55,24,68,32,66,46,7]],H,{hi:.38});p.line(52,22,53,32,H[1]);locks(p,[[50,24,46,14,38,12,3],[54,23,60,14,66,13,2.6]],H);
 for(const x of[28,75])p.ball(x,40,3.6,3.6,lk6('#e2506a').slice(1)).set(x-1,38,'#ffd0d4');
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o,'#f2706c',.5);if(e!==1&&e!==2)p.rect(44,70,2,1,'#fff')};
FACES.noeul=(p,e)=>{const S=TONE.a,H=HAIRC.plum,o={S,kid:1,cx:50,cy:48,w:20,h:25,ey:51,ny:60,my:65,gap:10,eye:'calm',iris:['#2a1440','#6a4a9a','#b898e0'],brow:'#33203a',bh:10,bw:1.3,ba:1,bs:-1,mouth:'flat',mo:'open',nt:'a',s:{jaw:.05,chin:.02}};
 locks(p,[[37,24,14,50,22,98,10],[62,22,88,48,79,98,11],[56,24,80,60,71,98,10],[42,26,24,60,32,98,9]],H,{b:-.16,hi:.45,pw:.4});neck(p,o,7);const T=lk6('#7a68b0');bust(p,T,{y:80,w:25});
 const C=lk6('#e88a3c');locks(p,[[34,80,50,94,68,80,7],[32,84,48,98,70,85,6],[62,84,70,90,68,99,6]],C,{round:1,hi:.3});
 skull(p,o);const b=p.d.slice();
 locks(p,[[58,18,82,28,77,70,8],[42,20,20,34,25,76,8],[38,22,22,48,28,82,6],[60,20,80,44,76,86,7]],H,{hi:.4,pw:.5});
 locks(p,[[46,16,30,24,27,48,8],[46,16,40,30,34,42,6],[46,16,54,28,49,41,6],[47,16,66,20,72,48,9],[48,16,60,28,61,43,6]],H,{b:.05,hi:.4});
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);if(e===1)blush6(p,o);
 const G='#5a3468',g='#a878b8';for(const[x,w]of[[36,10],[56,13]]){const y=45;p.h_(x-w/2+2,y,w-3,G).h_(x-w/2+2,y+13,w-3,G).v_(x-w/2,y+2,10,G).v_(x+w/2,y+2,10,G).pts(G,x-w/2+1,y+1,x+w/2-1,y+1,x-w/2+1,y+12,x+w/2-1,y+12).h_(x-w/2+2,y-0,w-6,g).pts('#ffffff',x+w/2-2,y+3,x+w/2-3,y+4)}p.h_(41,50,9,G).line(63,49,70,48,G)};
FACES.sandeul=(p,e)=>{const S=TONE.b,H=HAIRC.olive,C=lk6('#7a9c44'),o={S,kid:1,cx:50,cy:52,w:22,h:23,ey:55,ny:63,my:67,gap:10,eye:'sleepy',iris:['#1c2a18','#4a7a34','#9ac060'],brow:'#33241f',bh:7,bw:2.2,ba:.4,bs:-.8,mouth:'smile',mo:'open',nt:'c',s:{jaw:-.1,chin:-.05}};
 locks(p,[[30,40,16,50,24,64,7],[70,40,88,50,78,66,8]],H,{b:-.1});neck(p,o,7);const T=lk6('#5a7c4c');bust(p,T,{y:80,w:32});locks(p,[[32,82,46,96,52,96,6],[72,82,60,96,54,97,6]],T,{round:1,b:.04});p.line(45,90,44,97,'#e8f0d0',2).line(60,90,61,97,'#c8d4a8',2);
 skull(p,o);const b=p.d.slice();locks(p,[[40,36,30,38,26,52,6],[48,36,40,40,35,48,5],[56,36,50,42,46,49,5],[64,36,62,42,57,49,5],[70,36,78,44,73,56,6]],H);
 // 탐험 모자
 const hat=new Px(96,96);hat.poly(spline([[26,38],[26,22],[38,10],[54,8],[70,16],[76,30],[75,40]],6),'#fff');hat.each((x,y,c)=>{if(!c)return;const u=(x-50)/26,v=(y-26)/18;const z=Math.sqrt(Math.max(.02,1-u*u*.9-v*v*.6));let i=-u*.5-v*.56+z*.62;const pa=Math.abs(x-(44+(y-8)*.02-Math.sin((y-8)/30*1.6)*3))<.8||Math.abs(x-(63+(y-10)*.2))<.8;let k=i<.1?1:i<.42?2:i<.76?3:i<.95?4:5;if(pa)k=Math.max(0,k-2);return C[k]});tidy(hat,2);p.blit(hat,0,0);
 for(let x=16;x<=84;x++){const u=(x-48)/36,y=Math.round(41-u*u*6+u*1.5),h=Math.round(6*Math.sqrt(Math.max(0,1-u*u*.9)))+1;for(let j=0;j<h;j++)p.set(x,y+j,C[j===0?4:j>=h-2?1:u<-.2?3:2])}
 p.map(42,22,["....KK....","..rKKKKr..",".rRKhKKRr.",".RKKRKRKR.","RRRRKRRRRr","RKKRKRKKRr","RKKRKRKKRr",".RRRKRRRr.","..RRKRRr.."],{K:'#1e1020',h:'#8a7a9a',R:'#e0402c',r:'#9a2430'});
 shadeUnder(p,o,b,4);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o,'#e0705a',.35);p.pts(S[1],36,64,39,66,35,67,58,64,61,66,56,67,63,63)};
FACES.halmeoni=(p,e)=>{const S=TONE.a,H=HAIRC.silver,o={S,cx:50,cy:49,w:22,h:24,ey:50,ny:58,my:65,gap:10,eye:'old',iris:['#2a1420','#5a3a4a','#8a6a7a'],brow:'#a8a0b0',bh:7,bw:2,ba:2.2,mouth:'smile',mo:'open',nt:'big',cheek:1.4,light:-.02,s:{jaw:-.12,chin:-.1,cheek:.03}};
 p.ball(62,14,10,9,H);locks(p,[[54,14,60,3,71,10,4],[54,17,62,8,72,14,4],[56,20,64,13,72,18,3.6],[60,22,70,20,71,14,3]],H);p.line(48,20,80,6,'#1f5a48',3).line(48,19,79,5,'#5ac09a');p.ball(80,6,3.6,3.6,lk6('#e0a83c').slice(1,6));
 locks(p,[[66,30,82,36,73,56,8]],H,{b:-.15});neck(p,o,8);const T=lk6('#b8506c');bust(p,T,{y:77,w:33});p.poly([[37,79],[43,75],[53,87],[62,75],[68,79],[53,96],[49,96]],'#fff4e0').line(39,80,52,94,'#d8b8a8').line(66,80,54,93,'#c8a098').line(36,81,49,96,'#6a2440').line(69,81,57,95,'#6a2440');
 for(const[x,y]of[[26,87],[34,92],[74,86],[79,93],[70,93],[23,94]])p.map(x-2,y-2,["..l..",".lyl.","lyoyl",".lyl.","..l.."],{l:'#f4b8c0',y:'#ffe4dc',o:'#f0b43c'});
 skull(p,o);const b=p.d.slice();
 locks(p,[[52,22,30,22,26,44,7],[54,20,34,26,30,38,5],[60,20,80,24,75,50,8],[56,20,74,28,72,42,6],[54,19,44,18,36,30,6],[56,19,64,20,68,32,6]],H,{hi:.4});
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o,'#e87870');
 const d=S[2];p.line(36,63,34,66,d).line(57,63,60,67,d).pts(d,63,51,64,52,65,52,63,53,64,54,30,52).h_(38,37,9,d).h_(41,40,12,d).pts(S[1],58,64,60,66);p.ball(71,60,1.8,2,['#a87820','#ffd45a','#fff0b0'])};
FACES.ijang=(p,e)=>{const S=TONE.c,H=HAIRC.silver,W=HAIRC.white,o={S,cx:50,cy:48,w:22,h:25,ey:49,ny:58,my:67,gap:10,eye:'old',iris:['#2a1a14','#5a3a24','#8a6a4a'],brow:'#eae6e0',bh:7,bw:3,ba:1.4,bs:-1.6,mouth:'smile',mo:'open',nt:'hook',cheek:1.2,s:{jaw:0}};
 locks(p,[[70,38,84,46,76,60,6],[30,38,20,44,26,54,5]],H);neck(p,o,8);const T=lk6('#e2d8bc');bust(p,T,{y:78,w:34});p.poly(spline([[22,96],[30,82],[40,77],[46,96]],5),(x,y)=>(y+(x>>2))%6<1?'#3a6a98':'#6aa8d0').poly(spline([[62,96],[62,78],[72,81],[84,96]],5),(x,y)=>(y+(x>>2))%6<1?'#2c5280':'#4a86b4');
 skull(p,o);const b=p.d.slice();
 // 수염
 locks(p,[[30,58,26,74,38,86,7],[70,56,76,74,62,88,8],[36,66,32,82,44,93,7],[64,66,68,82,56,94,8],[42,70,40,86,49,97,7],[57,70,60,86,52,98,7],[49,70,49,84,50,99,6]],W,{hi:.4,b:.02});
 locks(p,[[45,64,36,63,30,70,4],[47,64,58,62,65,70,4.4]],W,{b:.1});
 shadeUnder(p,o,b,2);
 // 밀짚모자
 const C=lk6('#d8a848'),hat=new Px(96,96);hat.poly(spline([[30,34],[31,18],[38,6],[54,4],[66,10],[71,24],[71,36]],6),'#fff');hat.each((x,y,c)=>{if(!c)return;const u=(x-50)/21,i=.72-u*.5-(y-18)*.012+(((x+(y>>1)*3)%5===0)?-.18:0)+(y%4===0?-.1:0);return C[i<.3?1:i<.52?2:i<.82?3:i<1?4:5]});p.blit(hat,0,0);for(let x=29;x<=71;x++){const u=(x-50)/21,y=Math.round(28+u*2-(u*u)*-1);for(let j=0;j<6;j++)p.set(x,y+j,lk6('#a83c34')[j===0?4:u>.4?1:u>-.3?2:3])}
 for(let x=6;x<=94;x++){const u=(x-50)/45,y=Math.round(37-u*u*5+u*3),h=Math.max(1,Math.round(8*Math.sqrt(Math.max(0,1-u*u))));for(let j=0;j<h;j++){let k=j===0?5:j>=h-2?1:u<-.1?4:3;if((x*2+j*3)%7===0&&k>1)k--;p.set(x,y+j,C[k])}}
 for(let x=30;x<=71;x++)for(let y=42;y<47;y++){const k=S.map(C32).indexOf(p.get(x,y));if(k>1)p.set(x,y,S[k-1])}
 eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);const d=S[1];p.pts(d,63,50,64,51,65,51,64,53,65,54,30,51,29,52).line(57,60,60,64,d)};
FACES.dallae=(p,e)=>{const S=TONE.a,H=HAIRC.red,o={S,cx:50,cy:48,w:20,h:25,ey:50,ny:59,my:64,gap:10,eye:'big',iris:['#123424','#2f8a58','#8ad898'],brow:'#7a2c20',bh:10,bw:1.8,ba:1.8,bs:.6,mouth:'grin',mo:'openb',nt:'a',kid:1,s:{jaw:.06,chin:.03}};
 const cur=(x,y,r,b)=>{lock(p,[[x-r,y+r*.3],[x-r*.4,y-r*1.7],[x+r*.8,y-r*.2]],r*.8,H,{round:1,b:b||0});lock(p,[[x+r*.9,y-r*.3],[x+r*.8,y+r*1.5],[x-r*.6,y+r*.7]],r*.8,H,{round:1,b:(b||0)-.12})};
 for(const[x,y,r]of[[20,62,8],[80,64,9],[16,50,9],[84,51,9],[24,72,7],[77,74,7]])cur(x,y,r,-.08);neck(p,o,7);const T=lk6('#6cb48a');bust(p,T,{y:79,w:27});const A=lk6('#d8963a');p.poly([[36,88],[66,88],[70,96],[32,96]],(x,y)=>A[y<90?4:x>58?2:3]).line(37,88,33,80,A[2],3).line(65,88,68,80,A[1],3);
 skull(p,o);const b=p.d.slice();
 for(const[x,y,r]of[[21,39,8],[81,39,8],[27,28,8],[75,28,9],[37,20,8],[63,19,9],[50,18,8],[74,40,7],[27,41,6],[32,31,7],[44,27,7],[57,26,7],[68,31,7]])cur(x,y,r);
 const fl=(x,y)=>{const R=lk6('#ef7fa4').slice(1);for(const[a,b2]of[[0,-6],[6,-2],[4,5],[-4,5],[-6,-2]])p.ball(x+a,y+b2,4.2,4.2,R);p.ball(x,y,3,3,lk6('#f4b832').slice(1));p.pts('#7a3a10',x,y+1,x+1,y)};fl(74,20);
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o);p.ball(71,63,2,3,lk6('#4aa87a').slice(2));p.pts(S[2],38,61,41,62,57,61,55,63)};
FACES.onjeong=(p,e)=>{const S=TONE.b,H=HAIRC.brown,C=lk6('#efe6d4'),o={S,cx:50,cy:51,w:25,h:24,ey:52,ny:60,my:66,gap:11,eye:'bead',iris:['#1c0f14','#4a2a22','#6a4a3a'],brow:'#4a2a24',bh:9,bw:2,ba:2.2,mouth:'smile',mo:'openb',nt:'b',cheek:1.8,s:{jaw:-.18,chin:-.16,cheek:.06}};
 locks(p,[[72,40,86,46,78,60,6]],H);neck(p,o,9);const T=lk6('#f4efe4');bust(p,T,{y:80,w:36});const A=lk6('#d8583f');p.poly([[34,87],[68,87],[74,96],[28,96]],(x,y)=>A[y<89?4:x>60?2:3]).line(35,87,31,80,A[2],4).line(67,87,71,80,A[1],4);
 skull(p,o);const b=p.d.slice();locks(p,[[44,36,30,38,26,52,5],[40,38,34,42,31,48,4],[62,36,78,40,75,54,5]],H);
 const hat=new Px(96,96);hat.poly(spline([[23,42],[22,24],[34,11],[52,8],[70,14],[79,28],[78,43],[64,37],[48,35],[34,37]],6),'#fff');hat.each((x,y,c)=>{if(!c)return;const u=(x-50)/29,v=(y-26)/18,z=Math.sqrt(Math.max(.02,1-u*u*.9-v*v*.6));const fo=Math.sin((x-50)*.22+(y-10)*.12*Math.sign(x-50))*.07;const i=-u*.46-v*.5+z*.64+fo;const k=i<.12?1:i<.4?2:i<.76?3:i<.96?4:5;return C[k]});tidy(hat,1);for(let j=0;j<5;j++)for(let i=0;i<7;i++){const x=26+i*9+(j%2)*4,y=13+j*7+Math.round(((x-50)/26)**2*4);const k=C.map(C32).indexOf(hat.get(x,y));if(k>1&&hat.get(x+2,y+2)){const R=lk6('#d8583f'),q=k-1;hat.pts(R[q],x,y-1,x-1,y,x+1,y,x,y+1).set(x,y,R[Math.min(5,q+2)])}}p.blit(hat,0,0);
 locks(p,[[76,38,90,38,92,54,5],[76,40,82,50,80,62,4.4]],C);p.ball(77,39,4,4,C.slice(1));
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o,'#e86850',.42);p.rect(59,69,2,2,'#5a2a24')};
FACES.ttukttak=(p,e)=>{const S=TONE.c,H=HAIRC.brown,o={S,cx:50,cy:44,w:23,h:27,ey:48,ny:57,my:66,gap:11,eye:'bead',iris:['#1c0f14','#5a3a22','#8a5a3a'],brow:'#33191a',bh:8,bw:3.4,ba:.6,bs:1,mouth:'grin',mo:'openb',nt:'big',nose:3.4,cheek:1.4,s:{jaw:-.1}};
 locks(p,[[72,34,90,42,80,62,8],[28,34,14,42,24,58,7]],H,{b:-.05});neck(p,o,10);const T=lk6('#cc9434');bust(p,T,{y:77,w:39});const A=lk6('#3f628a');p.poly([[32,86],[70,86],[76,96],[26,96]],(x,y)=>A[y<88?4:x>62?2:3]).line(33,87,25,77,A[2],6).line(69,87,76,77,A[1],6);p.ball(33,87,2.6,2.6,lk6('#f0c040').slice(1)).ball(69,87,2.6,2.6,lk6('#f0c040').slice(1));
 skull(p,o);const b=p.d.slice();
 locks(p,[[28,54,22,72,36,86,9],[73,52,80,72,64,88,10],[34,64,30,80,44,92,8],[67,64,70,80,57,93,9],[42,70,40,84,48,95,8],[58,70,60,84,52,96,8]],H,{hi:.38});locks(p,[[46,63,36,60,29,68,5],[47,63,60,60,68,68,5.4]],H,{b:.12});
 // 보안경
 for(let x=27;x<=74;x++){const u=(x-50)/24,y=Math.round(29-u*u*3);for(let j=0;j<5;j++)p.set(x,y+j,lk6('#5a3426')[j===0?4:u>.4?2:3])}
 for(const[x,r]of[[37,9],[59,10]]){p.ball(x,29,r,9,lk6('#b8903c').slice(1));p.ell(x,29,r-2.5,6.5,'#1c4a5e');p.ell(x,29.5,r-3.4,5.4,(X,Y,a,c)=>{const v=a*.6+c*.8;return v<-.5?'#e8ffff':v<-.1?'#9ae4ec':v<.4?'#56b4c8':'#2f8098'});p.line(x-3,33,x+3,26,'#d8fbff')}p.rect(46,27,4,4,'#8a6420').h_(46,27,4,'#e0b85a');
 p.pts(S[5],40,17,41,16,42,16,43,16,40,18).pts(S[4],44,16,39,19);
 shadeUnder(p,o,b,2);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);p.line(60,55,65,57,'#5a3a38',2)};
FACES.chaekbo=(p,e)=>{const W=lk6('#dfe4e6'),D=['#0a141c','#122230','#1a3240','#244a58','#3a6a74','#6aa8a8'],Q=lk6('#7a8a98');
 p.line(56,16,60,6,Q[2],3).line(56,15,59,6,Q[4]);p.ball(61,6,5.4,5.4,lk6('#f4b832').slice(1));p.rect(42,72,18,10,Q[1]).h_(42,74,18,Q[3]).h_(42,78,18,Q[3]);
 bust(p,W,{y:80,w:32,fold:[]});p.poly([[36,86],[50,88],[50,96],[36,96]],'#9ad8c4').poly([[51,88],[66,86],[66,96],[51,96]],'#5aa890');for(let y=89;y<96;y+=2)p.h_(38,y,10,'#e8fff4').h_(54,y,10,'#c8ecdc');p.v_(50,87,9,'#2a6a58');
 const B=new Px(96,96);B.poly(spline([[14,30],[18,20],[34,15],[60,14],[82,18],[88,30],[88,58],[83,70],[62,75],[32,75],[18,71],[13,58]],6),'#fff');B.each((x,y,c)=>{if(!c)return;const u=(x-50)/38,v=(y-44)/31;let i=.76-u*.36-v*.34;if(u>.8)i-=.25;if(v>.82)i-=.2;if(v<-.82)i+=.12;return W[i<.25?1:i<.46?2:i<.86?3:i<1.05?4:5]});tidy(B,2);p.blit(B,0,0);
 p.ball(88,46,6,11,Q.slice(1)).ball(90,46,3,7,Q.slice(0,4));p.ball(12,46,4,10,Q.slice(2));for(const[x,y]of[[20,24],[80,24],[20,67],[80,67]])p.ball(x,y,1.6,1.6,[W[1],W[2],W[4]]);
 const V=new Px(96,96);V.poly(spline([[19,34],[23,26],[44,23],[66,24],[76,28],[79,38],[79,54],[74,63],[52,66],[28,64],[20,58]],6),'#fff');V.each((x,y,c)=>{if(!c)return;const u=(x-48)/31,v=(y-44)/22;let k=u*.5+v*.5>.45?1:2;if(y%3===0)k--;if(u*.7+v<-.75)k=3;if(u*.7+v<-1.02)k=4;return D[k]});p.blit(V.outline('#5a6874'),0,0);
 const G='#6af0d0',L='#e0fff4',g='#2aa890';const eye=s=>{const x=s?60:36,w=s?10:9;if(e===1){p.map(x-5,38,["...GGGG...","..GGGGGG..",".GG....GG.","GG......GG"],{G})}else if(e===2){p.ell(x,41,6,7.5,G).ell(x,41,3.6,5,D[1]).rect(x-2,38,3,3,L)}else if(e===3){p.rect(x-w/2,41,w,4,G).h_(x-w/2,41,w,L).line(s?x+4:x-5,38,s?x-3:x+3,36,g,2)}else{p.rect(x-w/2,34,w,13,G).rect(x-w/2+1,33,w-2,15,G).rect(x-w/2+1,35,4,5,L).h_(x-w/2+1,47,w-2,g).v_(x+w/2-1,36,10,g)}};eye(0);eye(1);
 p.map(41,52,e===1?["GGGGGGGGGGG","GLLLLLLLLLG",".GGGGGGGGG.","...ggggg..."]:e===2?["..GGGG..",".GG..GG.",".GG..GG.","..GGGG.."]:e===3?["..GGGGGG..",".G......G."]:["G.........G","GG.......GG",".GGGGGGGGG.","...ggggg..."],{G,L,g});p.pts('#ff9a86',27,52,28,52,29,52,28,53,68,52,69,52,70,52,69,53)};
FACES.kongtteok=(p,e)=>{const O=lk6('#ece2d2'),B=lk6('#d88a3a');const m=new Px(96,96);p.ball(52,96,30,20,O.slice(1));
 locks(p,[[22,46,16,14,20,10,9],[34,30,28,14,20,10,7]],O,{b:.05});p.poly([[23,36],[21,18],[31,28]],'#e88a8a').poly([[25,34],[23,23],[29,29]],'#f8b4ac');locks(p,[[78,46,86,14,80,8,10],[64,30,70,14,80,8,8]],B);p.poly([[76,36],[79,17],[69,28]],'#b85a5a').poly([[75,34],[77,22],[71,29]],'#e08a80');
 m.poly(spline([[18,48],[24,32],[40,26],[60,26],[76,32],[84,48],[82,62],[70,74],[50,78],[30,74],[18,62]],6),'#fff');m.each((x,y,c)=>{if(!c)return;const u=(x-50)/33,v=(y-50)/27,z=Math.sqrt(Math.max(.02,1-u*u*.9-v*v*.8));const i=-u*.48-v*.54+z*.64+Math.sin(x*.9+y*1.7)*.05;const k=i<.06?1:i<.34?2:i<.76?3:i<.96?4:5;const pt=(x>55+Math.sin(y*.5)*2-(y-26)*.1&&(x-74)**2/480+(y-34)**2/420<1)||((x-27)**2/90+(y-31)**2/60<1);return(pt?B:O)[k]});tidy(m,2);p.blit(m,0,0);
 for(const[a,b,c,d]of[[44,27,45,36],[51,26,51,37],[58,27,57,35]])p.line(a,b,c,d,B[1],2).line(a-1,b,c-1,d-1,B[3]);for(const s of[0,1])for(const q of[[0,54],[1,58],[2,62]])locks(p,[[s?80:22,q[1],s?87:15,q[1]+2,s?91:10,q[1]+(q[0]-1)*2,2.4]],s?B:O);
 const K='#24121f';for(const s of[0,1]){const x=s?64:36;if(e===1)p.map(x-5,47,["...KKKK...","..KKKKKK..",".KK....KK.","KK......KK"],{K});else p.map(x-6,42,e===3?["............","KKKKKKKKKKK.",".KggKKKGGK..",".KgGKKKGyK..","..KGKKKyK...","...KKKKK...."]:["...KKKKKK...",".KKggggGGKK.","KKggKKKGGGKK","KgHHKKKGGyyK","KgHHKKKGGyyK","KgGGKKKGyyyK",".KGGKKKyyyK.","..KGGKyyyK..","...KKKKKK..."],{K,g:'#7a9a2a',G:'#aac83c',y:'#e4ee7a',H:'#ffffff'})}
 p.map(45,57,[".kkkkkkk.","kTttttTTk",".kTttTTk.","..kTTTk..","....k....",e===2?"...KKK...":"K...K...K",e===2?"..KrrrK..":".KKK.KKK.",e===2?"...KKK...":"........."],{k:'#7a3040',T:'#d86a74',t:'#ffb0b0',K,r:'#c8505a'});
 for(const s of[-1,1])for(const j of[0,1])for(let i=0;i<22;i++){const x=50+s*(19+i),y=62+j*4+Math.round((i/22)**2*(j?3:-3));if(i%7!==6)p.set(x,y,i>14?'#c8b8b0':'#fff8ec')}
 for(let x=28;x<=74;x++){const u=(x-50)/24,y=Math.round(80-u*u*7);for(let j=0;j<5;j++)p.set(x,y+j,lk6('#cc3a34')[j===0?4:u>.3?2:3])}p.ball(50,86,5,5,lk6('#f0b832').slice(1)).rect(47,87,7,1,'#7a4a10').rect(50,88,1,3,'#7a4a10')};
function facePx(k,e){const p=new Px(FW,FW);FACES[k](p,e||0);return edge6(p)}
// 주인공 얼굴(고른 모습 그대로)
function playerFace(c,e){const S=TONE[['a','b','c','d'][c.skin||0]],H=lk6(PLAYER_HC[c.hc||0]),T=lk6(PLAYER_TOP[c.top||0]),A=lk6(PLAYER_BOT[c.bot||0]);const p=new Px(FW,FW),o={S,kid:1,cx:50,cy:50,w:22,h:24,ey:53,ny:61,my:65,gap:10,eye:'big',iris:['#2a1418','#6a3c24','#c08a50'],brow:mix(PLAYER_HC[c.hc||0],'#1a0c18',.45),bh:10,bw:1.6,ba:1.4,mouth:'smile',mo:'open',nt:'c',s:{jaw:-.04,chin:-.02}},h=PLAYER_HAIR[c.hair||0];
 if(h==='long')locks(p,[[36,26,8,52,20,98,11],[64,24,94,50,82,98,12],[56,26,82,60,72,98,10],[42,28,24,60,32,98,9]],H,{b:-.16,hi:.45,pw:.4});else if(h==='bob')locks(p,[[34,28,14,48,24,74,11],[66,26,88,48,78,76,12],[56,26,78,52,68,78,9]],H,{b:-.18,hi:.5});else locks(p,[[66,34,84,42,76,60,7],[34,34,20,42,27,56,6]],H,{b:-.15});
 if(h==='bun'){p.ball(62,14,11,10,H);locks(p,[[52,15,60,2,73,11,4.4],[53,18,62,8,74,15,4.4],[56,22,66,14,73,20,4]],H)}
 neck(p,o,7);bust(p,T,{y:80,w:29});p.poly([[36,89],[66,89],[70,96],[32,96]],(x,y)=>A[y<91?4:x>58?2:3]).line(37,89,32,81,A[2],4).line(65,89,69,81,A[1],4);p.ball(37,90,2.4,2.4,lk6('#f0c040').slice(1)).ball(65,90,2.4,2.4,lk6('#f0c040').slice(1));
 skull(p,o);const b=p.d.slice();
 if(h==='spiky'){locks(p,[[62,30,78,24,92,28,7],[58,26,76,14,88,12,7],[54,24,66,8,74,2,7],[48,24,52,8,54,-1,7],[42,26,38,12,32,4,7],[36,30,24,20,14,17,7],[33,34,22,34,14,40,6],[66,34,80,36,88,46,6]],H,{hi:.3});locks(p,[[58,24,44,24,28,42,8],[62,26,56,28,44,43,7],[66,28,64,32,56,44,7],[68,30,76,34,74,50,7],[48,24,32,26,26,46,6]],H,{b:.05})}
 else if(h==='curly'){const cur=(x,y,r)=>{lock(p,[[x-r,y+r*.3],[x-r*.4,y-r*1.7],[x+r*.8,y-r*.2]],r*.8,H,{round:1});lock(p,[[x+r*.9,y-r*.3],[x+r*.8,y+r*1.5],[x-r*.6,y+r*.7]],r*.8,H,{round:1,b:-.12})};for(const[x,y,r]of[[22,46,7],[80,47,8],[22,34,8],[80,34,9],[30,23,8],[72,22,9],[42,16,8],[58,15,9],[50,22,7],[34,34,6],[45,31,6],[56,31,6],[67,35,6]])cur(x,y,r)}
 else if(h==='short'||h==='bun')locks(p,[[60,22,82,26,77,54,9],[54,20,30,20,26,48,8],[58,21,44,24,34,44,7],[59,21,54,30,45,43,6],[60,21,62,32,56,43,6],[61,22,72,30,69,46,7]],H,{hi:.38});
 else{locks(p,h==='long'?[[58,20,86,30,80,72,9],[42,22,16,36,22,78,9]]:[[58,20,86,30,80,64,10],[40,22,18,34,23,64,8]],H,{hi:.42});locks(p,[[54,18,36,22,28,47,8],[54,18,46,30,38,44,6],[55,18,58,30,51,43,6],[56,18,74,26,74,50,8],[56,19,66,30,63,45,6]],H,{b:.04,hi:.4})}
 shadeUnder(p,o,b,3);eyes6(p,o,e);nose6(p,o);mouth6(p,o,e);blush6(p,o);return edge6(p)}
