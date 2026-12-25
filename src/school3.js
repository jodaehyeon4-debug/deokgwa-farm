// ===== 덕과초 겉모습: 새 3D 학교의 배치와 빛깔을 도트로 옮긴다 =====
const S3={w:P7('#dfded6',.62),sil:P7('#c9ccca',.6),roof:P7('#858c90',.8),dark:P7('#4a4f52',.8),deck:P7('#7d5649',.9),or:P7('#d2652e',.9),red:P7('#d2553a',.9),mint:P7('#bccbb4',.6),steel:P7('#b4b9bd',.65),
  wood:P7('#d2b284',.62),fl:P7('#cbb088',.55),lime:P7('#9cc43c',.8),yel:P7('#e8c840',.8),blue:P7('#4a8ec4',.8),wall:P7('#eeeae0',.5),sky:P7('#bcdce0',.55)};
const SNOWC=['#a9b8d6','#d3dff0','#f2f7fc'];
// 강판 지붕: 앞선 g(x)에서 위로 d만큼. 이음매는 비탈을 따라 흐른다
function seamRoof(p,x0,x1,g,d,R,s,lean){for(let x=x0;x<x1;x++){const y=g(x),L=g(x+1)<=y&&g(x-1)>=y;for(let j=0;j<d;j++){const Y=Math.round(y)-d+j,k=(d-1-j)%6;let t=L?5:3;if(k===0)t-=1;else if(k===1)t+=1;if(j<2)t=Math.min(6,t+1);let c=R[cl7(t)];if(s===3)c=j<2?SNOWC[1]:k===0?SNOWC[1]:SNOWC[2];p.set(x+(lean?Math.round((d-j)*lean):0),Y,c)}}}
const N33={1:['.1.','11.','.1.','.1.','111'],2:['11.','..1','.1.','1..','111'],3:['11.','..1','.1.','..1','11.'],4:['1.1','1.1','111','..1','..1'],5:['111','1..','11.','..1','11.'],6:['.11','1..','11.','1.1','.1.']};
BLD.school=(s,lit)=>{const W=960,H=216,B=196,p=new Px(W,H),D=24,r=mulberry(9);
  // 큰 지붕이 접히는 자리: 3D 모델의 기둥 줄과 높이
  const U=[[-86,46],[296,131],[432,89],[578,118],[659,92],[743,117],[1031,22]],h=x=>{let i=1;while(i<U.length-1&&x>U[i][0])i++;const a=U[i-1],b=U[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])},g=x=>B-D-h(x);
  seamRoof(p,3,W-3,g,26,S3.roof,s);
  for(const[x]of U)if(x>0&&x<W)for(let j=0;j<26;j++)p.set(x,Math.round(g(x))-26+j,s===3?SNOWC[1]:S3.roof[h(x)>100?6:1]);
  for(let x=0;x<W;x++){const y=Math.round(g(x));for(let j=y;j<B;j++){const u=x%8;p.set(x,j,S3.sil[u===0?2:u===1?5:(x>>3)%5===2?3:4])}for(let j=10;j<15;j++)shd(p,x,y+j,1,1,j<12?.36:.18);
    // 하얀 띠
    for(let j=0;j<10;j++)p.set(x,y+j,S3.w[j<2?6:j<7?(h(x+1)>h(x)?5:4):j<9?3:1])}
  // 가운데 박공의 안으로 들어간 발코니
  for(let x=490;x<646;x++){const y=Math.round(g(x))+10,b=y+27;for(let j=y;j<b;j++)p.set(x,j,x%7===0?S3.dark[1]:j<y+5?S3.dark[0]:S3.dark[2]);if(lit&&x%26<14)for(let j=y+8;j<b-9;j++)p.set(x,j,'#e8b45c');
    for(let j=b-13;j<b;j++)p.set(x,j,j===b-13||j===b-12?S3.w[6]:j>=b-2?S3.w[4]:(x+j)%4===0?S3.deck[2]:S3.deck[4]);if(x%13===0)for(let j=b-14;j<b;j++)p.set(x,j,S3.w[6]);p.set(x,b,S3.w[1])}
  for(const x of[489,646]){const y=Math.round(g(x))+10;p.v_(x,y,27,S3.w[5]).v_(x+1,y,27,S3.w[2])}
  // 교실 칸: [키, 꼭대기 자리, 처마, 꼭대기]
  const BAY={health:[.5,50,66],science:[.5,54,73],care:[.5,62,81],after:[.5,65,80],g6:[.5,53,68],g5:[.5,57,72],g4:[.5,56,70],g3:[.5,60,76],g2:[.5,55,70],g1:[.52,52,66]};
  for(const k in BAY){const[x,w]=SCHX[k],[rf,e,t]=BAY[k],c=x+Math.round(w*rf),gy=X=>B-(X<c?e+(t-e)*(X-x)/(c-x):e+(t-e)*(x+w-X)/(x+w-c));
    seamRoof(p,x+1,x+w-1,gy,24,S3.roof,s);for(let j=0;j<24;j++)p.set(c,Math.round(gy(c))-24+j,s===3?SNOWC[1]:S3.roof[6]);
    for(let X=x;X<x+w;X++){const y=Math.round(gy(X));for(let j=y;j<B;j++)p.set(X,j,S3.w[X<x+2?6:X>x+w-4?2:X<x+w/2?5:4]);for(let j=0;j<9;j++)p.set(X,y+j,S3.w[j<2?6:j<6?(X<c?5:4):j<8?3:2])}
    p.v_(x,B-e+6,e-6,S3.dark[1]);if(k==='after')p.v_(x+w-1,B-e+8,e-8,S3.dark[2]);
    // 유리: 안이 들여다보인다
    const a=x+7,b=x+w-7,gi=X=>Math.round(gy(X))+10,F_=S3.dark[1];for(let X=a;X<b;X++){const y=gi(X);for(let j=y;j<B-1;j++){const q=B-j,f=q<13,d=(X-a+j*1.1)%52;let col=lit?(f?'#e0b478':q<30?'#ffe0a0':'#fff0c4'):f?'#a78d6c':q<30?'#8fa09c':'#6f868a';if(!lit){if(f&&((X>>2)+(j>>1))%5===0)col='#967c60';if(d<4)col=mix(col,'#ffffff',.38);else if(d<6)col=mix(col,'#ffffff',.18);if(j<y+4)col='#4a5a5e'}p.set(X,j,col)}}
    // 방마다 다른 살림
    const put=(q,w2,h2,c1,c2)=>{const X=a+Math.round((b-a)*q);p.rect(X,B-7-h2,w2,h2,c1).h_(X,B-7-h2,w2,c2||mix(c1,'#ffffff',.35)).v_(X+1,B-7,4,'#5a5652').v_(X+w2-2,B-7,4,'#5a5652')};
    if(/^g/.test(k)){p.rect(a+Math.round((b-a)*.3),B-32,24,12,'#e9efe9').h_(a+Math.round((b-a)*.3),B-20,24,'#b99a68');for(const q of[.08,.42,.74]){put(q,12,3,'#cfd8c2');p.rect(a+Math.round((b-a)*q)+3,B-11,4,1,'#e8823c')}}
    else if(k==='science'){for(const q of[.1,.42,.74]){put(q,20,4,'#2f3438','#5a6066');p.rect(a+Math.round((b-a)*q)+4,B-15,3,4,'#8ac4d8')}p.rect(a+30,B-32,30,12,'#e9efe9')}
    else if(k==='care'){p.rect(a+8,B-9,26,5,'#5a9ad0').rect(a+34,B-9,24,5,'#e8c840').ball(a+74,B-11,8,6,S3.or.slice(1,6)).ball(a+92,B-10,6,5,S3.lime.slice(1,6)).rect(a+36,B-30,34,11,'#c79f66').h_(a+36,B-25,34,'#8a6a42')}
    else if(k==='after'){for(const[q,c1]of[[.08,'#b6d23c'],[.38,'#ecd040'],[.68,'#b6d23c']])put(q,14,3,c1)}
    else{p.rect(a+6,B-14,22,9,'#a8dcd4').h_(a+6,B-14,22,'#f4f4ee').rect(a+6,B-16,7,3,'#ffffff');p.rect(a+38,B-14,20,9,'#a8dcd4').rect(a+38,B-16,7,3,'#ffffff')}
    // 검은 창틀
    for(const q of[.27,.63]){const X=a+Math.round((b-a)*q);p.rect(X,gi(X),2,B-gi(X),F_)}const X2=a+Math.round((b-a)*.45);p.v_(X2,B-37,37,F_);const yt=B-38;p.rect(a,yt,b-a,2,F_).rect(a,B-3,b-a,2,F_).rect(a,gi(a),2,B-gi(a),F_).rect(b-2,gi(b),2,B-gi(b),F_);for(let X=a;X<b;X++)p.set(X,gi(X),F_).set(X,gi(X)+1,F_);
    p.rect(a+Math.round((b-a)*.83)-1,B-20,2,7,S3.steel[6]);
    const n={g1:1,g2:2,g3:3,g4:4,g5:5,g6:6}[k];if(n){p.rect(x+w-8,B-34,8,9,['','#d8503c','#e08a38','#d8a830','#5c9a44','#4a86b8','#8468b0'][n]).h_(x+w-8,B-34,8,'#fff0c8');p.map(x+w-6,B-32,N33[n],{1:'#fffaf0'})}}
  // 현관: 뒤로 물러난 데크와 작은 하얀 박공 문, 노란 현판
  {const[x,w]=SCHX.lobby,b=B-9,c=x+66;for(let i=x;i<x+w;i++)for(let j=B-46;j<b;j++)if(i<c-25||i>c+24)shd(p,i,j,1,1,.08);K.boards(p,x,b,w,9,S3.deck,{bh:3,full:1});shd(p,x,b,w,2,.34);shd(p,x,B-58,9,58,.2);
    for(let i=-25;i<25;i++){const y=b-62+Math.round(Math.abs(i+.5)*.36);for(let j=y;j<b;j++)p.set(c+i,j,S3.w[i<-22?6:i<0?5:i>21?2:4]);for(let j=0;j<4;j++)p.set(c+i,y+j,S3.w[j<2?6:5]);p.set(c+i,y-1,s===3?SNOWC[2]:S3.roof[5]).set(c+i,y-2,s===3?SNOWC[2]:S3.roof[4])}
    for(let i=-18;i<18;i++){const y=b-45+Math.round(Math.abs(i+.5)*.34);for(let j=y;j<b;j++){const d=(i+j)%23;p.set(c+i,j,lit?(j<b-20?'#fff0c4':'#ffdc94'):d<3?'#9fb4b4':j>b-12?'#7a705e':'#56696c')}p.set(c+i,y,S3.dark[1]).set(c+i,y+1,S3.dark[1])}
    for(const i of[-18,-1,0,17])p.v_(c+i,b-44+(Math.abs(i)<2?0:5),44-(Math.abs(i)<2?0:5),S3.dark[1]);p.rect(c-18,b-31,36,2,S3.dark[1]).rect(c-18,b-2,36,2,S3.dark[1]);p.rect(c+3,b-19,2,7,S3.steel[6]).rect(c-5,b-19,2,7,S3.steel[6]);
    p.rect(c-5,b-57,10,8,MT.brass[2]).rect(c-4,b-56,8,6,MT.brass[5]).h_(c-4,b-56,8,'#fff0b0').rect(c-3,b-54,2,2,'#5d82a8').rect(c+1,b-54,2,2,'#5d82a8');K.lantern(p,c-29,b-40,lit);K.lantern(p,c+29,b-40,lit);K.box(p,x+8,b-8,24,s)}
  p.rect(0,B,W,3,S3.w[3]).h_(0,B,W,S3.w[6]).h_(0,B+2,W,S3.w[1]);p.outline('#3a3244',{nobot:1});return p};
// 옆문: 작은 유리 현관
BLD.sidedoor=(t)=>{const p=new Px(38,62),s=0,R=t?S3.red:P7('#3f8f8a',.8);p.rect(3,20,32,42,S3.sil[4]);for(let x=3;x<35;x+=5)p.v_(x,20,42,S3.sil[2]);p.rect(7,24,24,38,S3.dark[1]);for(let y=26;y<60;y++)for(let x=9;x<29;x++)p.set(x,y,(x+y)%19<3?'#9fb4b4':y>50?'#7a705e':'#56696c');p.rect(18,24,2,38,S3.dark[1]).rect(7,34,24,2,S3.dark[1]).rect(15,44,2,6,S3.steel[6]).rect(21,44,2,6,S3.steel[6]);
  for(let x=0;x<38;x++){const y=4+Math.round(((x-18.5)/19)**2*7),c=(x/6|0)%2?S3.w:R;p.v_(x,y,3,c[6]).v_(x,y+3,8,c[4]).v_(x,y+11,3,c[2])}shd(p,3,19,32,4,.35);return K.fin(p)};
// 난간: 하얀 틀과 붉은 갈색 살
BLD.rail=v=>{const p=new Px(16,28);for(let y=3;y<13;y++)for(let x=0;x<16;x++)if((x+y)%4!==1)p.set(x,y,S3.deck[(x+y)%4===0?3:5]);p.rect(0,0,16,3,S3.w[5]).h_(0,0,16,S3.w[6]).h_(0,2,16,S3.w[2]).h_(0,12,16,S3.w[5]).h_(0,13,16,S3.w[3]);if(v)p.rect(0,0,3,15,S3.w[5]).v_(0,0,15,S3.w[6]).v_(3,1,14,S3.w[1]);p.rect(0,14,16,3,S3.w[4]).h_(0,14,16,S3.w[6]).h_(0,16,16,S3.w[1]);K.stones(p,0,17,16,11,P7('#a5a196',.8),{rh:12,sw:17});shd(p,0,17,16,3,.34);return p};
BLD.slide=()=>{const p=new Px(30,66),S=S3.steel;p.rect(4,0,22,13,S[4]).rect(4,0,22,2,S[6]).v_(4,0,13,S[6]).v_(25,0,13,S[1]);for(let i=7;i<25;i+=4)p.v_(i,3,9,S[3]);for(let y=11;y<60;y++){const x=8;p.rect(x,y,14,1,y%9===0?S[3]:S[5]).rect(x+4,y,5,1,y%9===0?S[4]:S[6]).rect(x-2,y-2,2,3,S[4]).set(x-2,y-2,S[6]).rect(x+14,y-2,2,3,S[2])}p.rect(6,58,18,4,S[5]).h_(6,58,18,S[6]).h_(6,61,18,S[2]).rect(8,62,2,3,S[1]).rect(20,62,2,3,S[1]);return K.fin(p)};
// 주황 빨강과 흰 줄무늬 캐노피
BLD.awning=n=>{const w=n*16,p=new Px(w,46);for(let x=4;x<w;x+=40)p.rect(x,14,3,32,S3.red[4]).v_(x,14,32,S3.red[6]).v_(x+2,14,32,S3.red[1]);for(let x=0;x<w;x++){const c=((x/20)|0)%2?S3.w:S3.red;p.v_(x,0,2,c[6]).v_(x,2,5,c[5]).v_(x,7,6,c[4]).v_(x,13,2,c[2]).set(x,15,c[1]);if(x%20===0)p.v_(x,1,14,c[3])}K.fin(p);return p};
// 강당: 벽돌 아래, 회색 판 위, 색 날개와 시계, 둥글게 기운 주황 지붕
BLD.gym=(s,lit)=>{const W=304,H=180,p=new Px(W,H),br=P7('#a06a58',.9),top=x=>10+Math.round(((x-20)/W)**2*22);
  K.bricks(p,8,98,W-16,78,br,{seed:12});p.rect(8,166,W-16,12,P7('#b8b4a8',.7)[4]).h_(8,166,W-16,'#e4e0d2').h_(8,176,W-16,'#7a7470');for(const y of[98,152])p.rect(7,y,W-14,4,S3.mint[4]).h_(7,y,W-14,S3.mint[6]).h_(7,y+3,W-14,S3.mint[2]);
  for(let x=8;x<W-8;x++)for(let y=top(x)+40;y<98;y++)p.set(x,y,S3.sil[x%10===0?2:x%10===1?6:(x/10|0)%4===1?3:4]);
  for(let x=2;x<W-2;x++){const y=top(x);for(let j=0;j<34;j++){const u=x%9;let t=u===0?6:u===1?2:u===8?3:x<W*.45?5:4;if(j<2)t=6;p.set(x,y+j,s===3?(u===1||j>31?SNOWC[1]:SNOWC[2]):S3.or[t])}for(let j=34;j<41;j++)p.set(x,y+j,S3.or[j<36?4:j<39?3:1]);shd(p,x,y+41,1,5,.4)}
  for(const[x,c]of[[52,S3.blue],[112,P7('#58963f',.8)],[232,S3.blue]])p.poly([[x-5,56],[x+6,56],[x+4,97],[x-3,97]],c[4]).line(x-5,56,x-3,97,c[6]).line(x+5,56,x+4,96,c[1]);
  p.ell(152,76,10,10,'#23305e').ell(152,76,7.4,7.4,'#f0ece0').v_(152,71,6,'#1b1b22').h_(152,76,5,'#1b1b22').set(152,70,'#d8503c');
  for(const x of[24,64,212,252]){K.win(p,x,108,28,38,{lit,m:2,n:3,R:S3.w})}
  p.rect(112,100,80,11,S3.steel[4]).h_(112,100,80,S3.steel[6]).h_(112,110,80,S3.steel[1]);shd(p,114,111,76,4,.4);p.rect(118,113,68,65,S3.w[4]).h_(118,113,68,S3.w[6]);for(const x of[122,153]){p.rect(x,118,29,58,S3.dark[2]);for(let j=121;j<174;j++)for(let i=x+3;i<x+26;i++)p.set(i,j,lit?(j<150?'#fff0b4':'#ffd98a'):(i+j)%27<4?'#a8c4c0':j<140?'#58767c':'#466066')}p.rect(122,146,60,4,S3.blue[4]).h_(122,146,60,S3.blue[6]);p.rect(148,152,2,10,S3.steel[6]).rect(154,152,2,10,S3.steel[6]);
  K.lantern(p,108,120,lit);K.lantern(p,196,120,lit);K.box(p,24,168,40,s);K.box(p,240,168,40,s);K.steps(p,116,175,72,1);K.fin(p);K.tuft(p,6,W-12,H-1,s,3,[110,194]);return p};
// 관리동: 초록 옥상, 짙은 띠, 하얀 기둥 사이 넓은 창
BLD.annex=(s,lit)=>{const W=200,H=124,p=new Px(W,H),G=P7('#3f9a64',.85);p.rect(3,14,W-6,46,G[4]);for(let y=16;y<58;y++)for(let x=6;x<W-6;x++){const u=(x*7+y*13)%53;if(s===3)p.set(x,y,u<4?SNOWC[1]:SNOWC[2]);else p.set(x,y,G[x%28===0?3:u<2?5:u>50?3:4])}p.rect(3,12,W-6,4,S3.dark[4]).h_(3,12,W-6,S3.dark[6]).v_(3,12,46,S3.dark[5]).v_(4,14,44,S3.dark[3]).v_(W-5,14,44,S3.dark[2]).v_(W-4,12,46,S3.dark[4]);shd(p,6,16,W-12,3,.3);for(const x of[46,98,150])p.rect(x,30,6,8,S3.steel[4]).ell(x+3,30,4,2,S3.steel[6]).rect(x-1,37,8,2,S3.steel[1]);
  p.rect(2,58,W-4,15,S3.dark[3]).h_(2,58,W-4,S3.dark[6]).h_(2,72,W-4,S3.dark[0]);for(let x=8;x<W-4;x+=7)p.v_(x,60,12,S3.dark[2]);
  K.bricks(p,6,73,W-12,48,P7('#9b5b47',.9),{seed:22});shd(p,6,73,W-12,5,.42);for(let i=0;i<5;i++){const a=12+i*36;K.win(p,a+7,79,26,28,{lit,m:3,n:1,R:S3.w})}for(let i=0;i<=5;i++){const x=8+i*36;p.rect(x,73,7,48,S3.w[4]).v_(x,73,48,S3.w[6]).v_(x+6,73,48,S3.w[2]);shd(p,x,73,7,4,.3)}p.rect(6,115,W-12,6,P7('#a9a69c',.7)[4]).h_(6,115,W-12,'#d8d4c6');K.fin(p);K.tuft(p,6,W-12,H-1,s,7);return p};
// 유치원: 흰 벽에 연두 아랫부분, 집 지붕처럼 오르내리는 윗선, 노란 반달과 빨간 테 둥근 창, 청록 지붕
BLD.kinder=(s,lit)=>{const W=192,H=134,p=new Px(W,H),T=P7('#467a79',.85);seamRoof(p,8,W-8,x=>52-Math.min(18,Math.min(x-8,W-8-x)*.45),26,T,s);p.rect(4,40,W-8,14,S3.w[4]);
  K.bricks(p,6,54,60,76,P7('#9a7060',.9),{seed:31});for(const x of[14,40])K.win(p,x,78,18,28,{lit,m:2,n:2,R:S3.w,box:s});
  const P=[[60,44],[78,30],[116,29],[124,38],[142,22],[166,37],[186,26]],g=x=>{let i=1;while(i<P.length-1&&x>P[i][0])i++;const a=P[i-1],b=P[i];return Math.round(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))};
  for(let x=60;x<187;x++){const y=g(x);for(let j=y;j<130;j++)p.set(x,j,(j>94&&x>122?S3.mint:S3.w)[x<62?6:x>183?2:(x*5+j*3)%37<2?3:4]);p.set(x,y,S3.w[6]).set(x,y+1,S3.w[6]).set(x,y+2,S3.w[3]).set(x,y+3,S3.w[2]);if(x>122)p.set(x,94,S3.mint[6])}p.v_(60,44,86,S3.w[2]);shd(p,66-8,56,2,74,.3);
  p.rect(4,52,57,5,S3.w[4]).h_(4,52,57,S3.w[6]).h_(4,56,57,S3.w[1]);
  const half=(x,y,rx,ry,c)=>p.ell(x,y,rx,ry,(X,Y,a,b)=>Y<=y?c:p.get(X,Y));half(92,76,23,23,'#d9a82c');half(92,76,20,20,'#2c6a3c');for(const[x,y,c]of[[82,68,'#f2c84a'],[92,63,'#e88aa0'],[102,69,'#7ab4e0']])p.rect(x-1,y,3,1,c).rect(x,y-1,1,3,c);
  p.rect(74,79,36,4,S3.w[5]).h_(74,79,36,S3.w[6]).h_(74,82,36,S3.w[1]);p.rect(78,83,28,47,S3.dark[1]);for(let y=86;y<128;y++)for(let x=80;x<104;x++)p.set(x,y,lit?(y<106?'#fff0b4':'#ffd98a'):(x+y)%23<3?'#a8c4c0':'#527076');p.rect(91,83,2,47,S3.dark[1]);for(const x of[73,108])p.rect(x,83,4,47,S3.lime[4]).v_(x,83,47,S3.lime[6]).v_(x+3,83,47,S3.lime[1]);
  const round=(x,b,w,h,c,c2)=>{p.rect(x-w,b-h+w,w*2,h-w,c);p.ell(x,b-h+w,w,w,c);for(let y=b-h;y<b-2;y++)for(let i=x-w;i<x+w;i++){const d=y<b-h+w?Math.hypot(i+.5-x,y+.5-(b-h+w)):Math.abs(i+.5-x);if(d<w-2.6)p.set(i,y,lit?'#ffe0a0':(i+y)%19<3?'#a8c4c0':c2);else if(d<w-1.6)p.set(i,y,'#f0ece0')}p.v_(x,b-h+4,h-6,'#f0ece0').h_(x-w+3,b-(h*.45|0),w*2-6,'#f0ece0')};
  round(135,130,11,50,'#c02f33','#527076');round(166,108,11,34,'#efece0','#3f6ea8');for(const[x,y,c]of[[122,50,'#e2bf4a'],[152,40,'#4d7fb3'],[148,62,'#d06a86'],[178,48,'#5d9a63'],[182,66,'#e2bf4a']])p.rect(x-2,y,5,1,c).rect(x,y-2,1,5,c).rect(x-1,y-1,3,3,c);
  K.fin(p);K.tuft(p,6,W-12,H-1,s,9,[74,150]);return p};
// 옆문 둘을 바깥에 놓는다
{const c0=MAPDEF.campus;MAPDEF.campus=()=>{const m=c0();for(const[x,y,k,t]of[[19,12,'w',0],[80,11,'e',1]]){m.objs.push({key:'b:sidedoor:'+t,x:x*16-11,y:(y+1)*16,a:'l',sy:FY*16-7});m.block(x,y-1,1,2);m.block(x,y,1,1,0);m.warp(x,y,1,1,'school','sd_'+k,0,k==='w'?1:3);m.spot('sd_'+k,x,y+1,0)}return m}}
// ===== 덕과초 안: 하얀 벽, 밝은 마루, 책장 문과 다락, 은빛 미끄럼틀, 계단 객석 =====
const S3P=(w,h,f)=>{const p=new Px(w,h);f(p);return p.outline('#4a4048',{nobot:1})};
const bk3=(p,x,y,w,h,sd)=>{const r=mulberry(sd),C=['#6a4a9a','#b03a78','#2f8a88','#5c9a44','#e0a038','#d8584a','#4a78b0','#e8e2d0'];let i=0;while(i<w){const b=2+(r()*2|0),q=h-(r()*3|0);if(r()<.86){const c=C[r()*8|0];p.rect(x+i,y+h-q,Math.min(b,w-i),q,c).v_(x+i,y+h-q,q,mix(c,'#ffffff',.3))}i+=b}};
// 책상과 의자
F.sdesk=v=>S3P(32,26,p=>{for(const x of[2,27])p.rect(x,15,2,10,S3.steel[3]).set(x,24,S3.steel[1]);p.rect(1,3,30,12,v?'#c9d8be':'#e2e6d2').h_(1,3,30,'#fbfcf2').rect(1,15,30,3,'#8d9488').v_(16,3,12,'#aab2a2');p.rect(4,6,8,6,'#ea7f3a').h_(4,6,8,'#ffb070').rect(5,7,4,1,'#fff0d8').rect(20,6,8,5,'#fbf8ec').h_(21,8,5,'#a8a8b0').rect(20,12,6,1,'#3a3a44')});
F.schairU=v=>S3P(16,22,p=>{const R=S3.steel;p.rect(3,2,10,8,'#77808a').h_(3,2,10,'#a2acb4').v_(12,2,8,'#565f6a').rect(3,11,10,3,'#8a939c').h_(3,11,10,'#b4bcc4').rect(3,14,1,6,R[3]).rect(12,14,1,6,R[2]);if(v){const c=['','#2f4a80','#2c6a48','#26262e'][v];p.rect(4,3,8,10,c).h_(4,3,8,mix(c,'#ffffff',.35)).rect(5,8,6,4,mix(c,'#000000',.25)).h_(5,8,6,mix(c,'#ffffff',.2))}});
F.schairD=()=>S3P(16,18,p=>{p.rect(3,3,10,4,'#8a939c').h_(3,3,10,'#b4bcc4').rect(3,7,10,5,'#77808a').h_(3,7,10,'#98a2aa').rect(3,12,1,5,S3.steel[3]).rect(12,12,1,5,S3.steel[2])});
F.tchair=c=>S3P(14,17,p=>{const R=P7(['#4a8ec4','#9cc43c','#e8c840','#33373c'][c]||'#4a8ec4',.8);p.ell(7,5,5.5,3.6,R[5]).ell(7,6.4,5.5,3,R[3]).ell(7,5,4,2,R[6]);p.rect(3,9,1,7,S3.steel[3]).rect(10,9,1,7,S3.steel[2])});
F.tdesk=()=>S3P(32,30,p=>{p.rect(0,9,32,8,'#d9dcd8').h_(0,9,32,'#f8faf4').rect(0,17,32,12,'#a6acac').v_(22,18,11,'#7c8486').h_(23,23,8,'#7c8486');p.rect(5,0,15,10,'#2c3036').rect(7,2,11,6,'#6ab0c8').h_(8,3,6,'#c8f0f4').rect(11,10,3,2,'#4a4e54').rect(24,8,4,5,'#e8c840').rect(20,13,6,2,'#f6f4e8')});
// 교실 앞벽: 책장 벽 한가운데 하얀 화면
F.sboard=n=>{const p=new Px(64,46),R=S3.wood;p.rect(0,0,64,46,R[3]).h_(0,0,64,R[6]).h_(0,45,64,R[0]);for(let x=0;x<64;x+=16)for(let j=0;j<3;j++){p.rect(x+1,2+j*15,14,13,R[2]).h_(x+1,2+j*15,14,R[1]);if(x===0||x===48||j===2)bk3(p,x+2,4+j*15,12,11,n*17+x+j)}p.rect(11,3,42,27,'#2c3036').rect(13,5,38,23,'#f4f6f0').poly([[13,5],[24,5],[13,20]],'#ffffff');
  const D={1:()=>p.ell(32,15,6,6,'#f0b43c').ell(32,15,3,3,'#8a5a2c').v_(32,21,6,'#5c9a44'),2:()=>{for(let i=0;i<3;i++)p.v_(22+i*9,15-i*2,9+i*2,'#5c9a44').ell(22+i*9,14-i*2,3,2,'#7cc04c')},3:()=>p.poly([[31,15],[23,9],[24,21]],'#f4e4a0').poly([[33,15],[41,9],[40,21]],'#f4e4a0').v_(32,10,11,'#4a3a40'),4:()=>p.v_(32,12,13,'#5c9a44').ell(28,11,4,2,'#7cc04c').ell(37,9,4,2,'#7cc04c').h_(26,25,13,'#8a5a38'),5:()=>{p.h_(18,16,28,'#8a8a94');for(let i=0;i<5;i++)p.rect(19+i*6,13+(i%2)*4,3,3,['#d8584a','#e8a03c','#5c9a44','#4a8ec4','#8468b0'][i])},6:()=>{for(let i=0;i<4;i++)p.h_(19,10+i*4,26-(i%2)*7,'#6a7480')}}[n];if(D)D();else for(let i=0;i<4;i++)p.h_(19,10+i*4,26-(i%3)*6,'#6a90a0');return p};
// 책이 꽂힌 원목 책장과 다락 격자 책벽
F.shelf3=v=>S3P(48,50,p=>{const R=S3.wood;p.rect(0,1,48,7,R[5]).h_(0,1,48,R[6]).h_(0,7,48,R[2]).rect(0,8,48,41,R[3]).v_(0,8,41,R[5]).v_(47,8,41,R[1]);for(let j=0;j<3;j++){for(const x of[2,25]){p.rect(x,10+j*13,21,11,R[1]);bk3(p,x+1,11+j*13,19,10,v*11+j*3+x)}p.h_(1,21+j*13,46,R[5]).h_(1,22+j*13,46,R[2])}p.h_(0,48,48,R[0])});
F.lowsh3=v=>S3P(48,28,p=>{const R=S3.wood;p.rect(0,2,48,7,R[5]).h_(0,2,48,R[6]).h_(0,8,48,R[2]).rect(0,9,48,18,R[3]);for(const x of[2,18,34]){p.rect(x,11,13,14,R[1]);bk3(p,x+1,14,11,11,v*7+x)}p.h_(0,26,48,R[0]);if(v%2)p.rect(33,0,9,4,'#4a8ec4').h_(33,0,9,'#a8d0ec');else p.ball(9,1,4,3,S3.lime.slice(1,6))});
F.lattice=n=>{const w=n*16,p=new Px(w,48),R=S3.wood;p.rect(0,0,w,48,R[4]);for(let j=0;j<4;j++)for(let i=-1;i<w/16+1;i++){const x=i*16+(j%2)*8,y=j*12;p.rect(x+1,y+1,14,10,R[2]).h_(x+1,y+1,14,R[1]).v_(x+1,y+1,10,R[1]).h_(x+1,y+10,14,R[3]);if((i*5+j*3)%7<4)bk3(p,x+3,y+3,10,8,i*13+j*7+3)}return p};
// 계단 객석: 왼쪽으로 갈수록 높다
F.seats=()=>{const p=new Px(112,116),R=S3.wood;for(let i=0;i<7;i++){const x=(6-i)*16,y=(6-i)*0,up=i*3;for(let Y=0;Y<112-0;Y++)for(let X=0;X<16;X++){const q=(Y+i*5)%16,t=X===15?1:X===14?2:X===0?6:q===0?2:3+((i*3+(Y/16|0))%3===0?1:0)+(i>3?1:0);p.set(x+X,y+Y,R[cl7(t)])}for(let j=0;j<112;j+=8)if((j/8+i)%3===1)p.h_(x+3,j+3,8,R[2])}
  p.rect(0,112,112,4,R[1]);for(let i=0;i<7;i++)p.rect((6-i)*16,112,16,4,R[i>3?2:1]).h_((6-i)*16,112,16,R[4]);for(const[x,y,c]of[[82,18,'#6a4a9a'],[82,58,'#2f8a88'],[50,38,'#3f8a4c'],[50,82,'#2f5a9a'],[18,22,'#d8703a'],[18,66,'#6a4a9a']])p.rect(x,y,9,16,c).h_(x,y,9,mix(c,'#ffffff',.4)).ell(x+4.5,y+5,2.5,2.5,'#fbf8ec').rect(x+3,y+10,3,1,'#ffe48a').rect(x+2,y+12,5,1,'#e8e4d8');return p};
F.lslide3=()=>S3P(46,86,p=>{const S=S3.steel;p.rect(1,0,26,12,S[4]).h_(1,0,26,S[6]);for(let i=0;i<66;i++){const x=3+i*.3,y=8+i;p.rect(x,y,17,1,i%11===0?S[3]:S[5]).rect(x+5,y,6,1,S[6]).rect(x-2,y-3,3,3,S[4]).set(x-2,y-3,S[6]).rect(x+16,y-3,3,3,S[2])}p.rect(21,73,21,5,S[5]).h_(21,73,21,S[6]).h_(21,77,21,S[2]).rect(24,78,2,5,S[1]).rect(37,78,2,5,S[1])});
// 복도로 내려오는 다락 미끄럼틀(옆모습)
F.cslide=()=>S3P(50,34,p=>{const S=S3.steel;for(let x=0;x<44;x++){const y=x<8?24:24-Math.round((x-8)*.56);p.rect(x+1,y,1,8,S[3]).rect(x+1,y,1,5,S[5]).set(x+1,y,S[6]).set(x+1,y+7,S[1])}p.rect(39,0,10,8,S[4]).h_(39,0,10,S[6]).rect(4,30,2,3,S[1])});
F.pillar=v=>S3P(20,62,p=>{for(let x=2;x<18;x++){const t=x<4?3:x<8?6:x<12?5:x<15?4:2;p.v_(x,0,58,S3.w[t]).v_(x,34,24,P7('#e2d3a8',.6)[t])}p.h_(2,34,16,S3.w[2]).ell(10,58,9,3,S3.w[3]).ell(10,57,9,2.6,S3.w[5]);if(v)p.rect(5,16,8,10,'#fbf8ec').rect(6,18,6,1,'#4a8ec4').rect(6,20,5,1,'#d8584a').rect(6,22,6,1,'#8a8a94');for(let x=2;x<18;x+=3)p.v_(x,36,20,P7('#e2d3a8',.6)[3])});
// 하얀 집 모양 책 쉼터
F.booth3=c=>S3P(44,54,p=>{const I=c?S3.blue:S3.or;p.poly([[2,19],[22,2],[42,19],[42,53],[2,53]],S3.w[4]).poly([[7,22],[22,9],[37,22],[37,53],[7,53]],I[3]).poly([[7,22],[22,9],[22,53],[7,53]],I[4]);for(let t=0;t<4;t++)p.line(1,19+t,22,1+t,S3.w[t<2?6:3]).line(22,1+t,43,19+t,S3.w[t<2?5:2]);p.rect(18,17,8,8,S3.w[5]).rect(19,18,6,6,'#ffe9a8');p.rect(9,42,26,11,I[2]).h_(9,42,26,I[6]);p.ball(15,41,4,3,S3.yel.slice(1,6)).rect(25,38,8,3,'#6a4a9a').h_(25,38,8,'#a890d0');bk3(p,10,30,9,9,c+4)});
F.oval=()=>S3P(48,34,p=>{for(const x of[14,30])p.line(x+2,18,x-2,32,'#c02f33',3);p.ell(24,11,23,10,'#b9b6ac').ell(24,9,23,9.4,'#f2f1ea').ell(22,7,17,5,'#fdfcf8');p.rect(14,6,8,5,'#4a8ec4').rect(15,7,6,3,'#fbf8ec').rect(27,8,7,4,'#ea7f3a').line(36,6,40,9,'#5c9a44')});
F.round3=v=>S3P(34,30,p=>{p.rect(15,16,4,11,S3.steel[3]).ell(17,27,7,2,S3.steel[2]);p.ell(17,11,16,9,S3.wood[1]).ell(17,9,16,8.6,S3.wood[5]).ell(15,7,11,5,S3.wood[6]);if(v)p.rect(11,7,8,5,'#d8584a').rect(12,8,6,3,'#fbf8ec')});
F.trap=v=>S3P(32,26,p=>{const R=v?S3.yel:S3.lime;for(const x of[4,26])p.rect(x,13,2,11,S3.steel[3]);p.poly([[6,3],[26,3],[31,15],[1,15]],R[4]).line(6,3,25,3,R[6]).rect(1,15,30,3,R[2]).rect(9,6,7,5,'#fbf8ec').rect(18,7,5,3,'#4a8ec4')});
F.mat3=()=>px(64,34,p=>{p.rect(0,2,31,30,S3.blue[4]).h_(0,2,31,S3.blue[6]).h_(0,31,31,S3.blue[2]).v_(10,3,28,S3.blue[3]).v_(20,3,28,S3.blue[3]);p.rect(32,2,31,30,S3.yel[4]).h_(32,2,31,S3.yel[6]).h_(32,31,31,S3.yel[2]).v_(42,3,28,S3.yel[3]).v_(52,3,28,S3.yel[3])});
F.bean=v=>S3P(22,19,p=>p.ball(11,11,10,7,[S3.blue,S3.or,S3.yel,P7('#c04a80',.8),S3.lime][v].slice(1,7)).ball(10,6,6,4,[S3.blue,S3.or,S3.yel,P7('#c04a80',.8),S3.lime][v].slice(2,7)));
F.sofa3=v=>S3P(48,28,p=>{const R=v?P7('#c9ccc8',.7):S3.lime;p.rect(2,2,44,14,R[4]).h_(2,2,44,R[6]).v_(16,3,12,R[2]).v_(31,3,12,R[2]).rect(1,14,46,8,R[5]).h_(1,14,46,R[6]).h_(1,21,46,R[2]).rect(0,8,4,15,R[3]).rect(44,8,4,15,R[2]).rect(1,22,46,3,R[1]).rect(4,25,3,2,'#4a4048').rect(41,25,3,2,'#4a4048')});
F.lab3=()=>S3P(48,32,p=>{p.rect(0,7,48,13,'#33383c').h_(0,7,48,'#6c7478').h_(0,8,48,'#4c5458').rect(1,20,46,3,'#1e2226').rect(4,23,3,8,S3.steel[3]).rect(41,23,3,8,S3.steel[2]);p.rect(8,3,5,10,'#b8dce4').rect(8,8,5,5,'#5cb088').rect(17,5,4,8,'#b8dce4').rect(17,9,4,4,'#e08aa0').rect(27,11,12,3,'#fbf8ec').h_(28,12,8,'#8a8a94').rect(41,4,3,9,'#f4f4ee')});
F.bed3=()=>S3P(28,46,p=>{p.rect(1,3,26,40,'#f0f2ec').rect(4,5,20,9,'#ffffff').h_(4,13,20,'#c8ccd0');for(let y=17;y<42;y++)p.h_(1,y,26,((y/3)|0)%2?'#a6dcd2':'#e6f6f0');p.h_(1,16,26,'#ffffff').v_(26,4,38,'#b8c4c4').rect(1,42,26,3,S3.steel[4]).h_(1,44,26,S3.steel[1])});
F.rack3=()=>S3P(34,44,p=>{for(const x of[0,17]){p.rect(x,2,16,40,'#23272c').h_(x,2,16,'#5a6268').v_(x,2,40,'#444c52');for(let j=0;j<6;j++){p.rect(x+2,6+j*6,12,4,'#14181c');for(let i=0;i<4;i++)p.set(x+4+i*3,8+j*6,['#7ff0a8','#ffd84a','#7fd0f0'][(i+j+x)%3])}}});
F.pc3=()=>S3P(30,34,p=>{p.rect(0,14,30,8,'#e6e8e2').h_(0,14,30,'#ffffff').rect(0,22,30,3,'#a8aeae').rect(2,25,2,8,S3.steel[3]).rect(26,25,2,8,S3.steel[2]).rect(6,0,18,13,'#2c3036').rect(8,2,14,9,'#3f90b0').poly([[8,2],[15,2],[8,9]],'#8fd4e8').rect(14,12,3,3,'#4a4e54').rect(9,17,11,3,'#4a4e54').h_(10,18,9,'#c8ccc8').rect(23,17,3,3,'#33383c')});
F.stand3=v=>S3P(34,34,p=>{p.rect(2,3,30,21,'#33383c').rect(4,5,26,17,'#fbf8ec');for(let i=0;i<6;i++)p.rect(6+(i%3)*8,7+(i>2?7:0),6,5,['#f4d860','#f0a0b8','#a8d8e8','#b8dc8a','#f0b070','#c8b0e8'][(i+v)%6]);p.rect(4,24,2,9,'#33383c').rect(28,24,2,9,'#33383c').h_(1,32,8,'#33383c').h_(25,32,8,'#33383c')});
F.scook=()=>S3P(64,42,p=>{const S=S3.steel;p.rect(0,12,64,9,S[5]).h_(0,12,64,S[6]).h_(0,20,64,S[2]).rect(0,21,64,20,S[4]);for(let x=0;x<64;x+=16)p.v_(x,22,18,S[2]).rect(x+5,25,7,2,S[2]);p.h_(0,40,64,S[1]);p.ell(12,12,8,3,'#3a3e44').rect(5,4,14,8,S[3]).rect(5,4,14,2,S[6]).rect(5,9,14,3,S[2]).ell(32,13,9,3,'#5a6268').ell(32,13,7,2,'#8ac4d8').rect(31,4,2,8,S[6]).rect(31,4,6,2,S[6]).rect(46,6,12,7,'#d8584a').h_(46,6,12,'#f0a090').rect(48,3,8,3,S[5])});
F.lunch3=()=>S3P(48,34,p=>{const S=S3.steel;p.rect(0,10,48,9,S[5]).h_(0,10,48,S[6]).rect(0,19,48,14,'#eef0ea').h_(0,32,48,S[1]);for(const[x,c,d]of[[3,'#f4f0e0','#ffffff'],[18,'#d88a3a','#f0b060'],[33,'#6aa84a','#94cc6a']])p.rect(x,8,12,7,S[2]).rect(x+1,8,10,5,c).h_(x+1,8,10,d);p.rect(3,22,12,8,S3.mint[4]).rect(18,22,12,8,S3.mint[4]).rect(33,22,12,8,S3.mint[4])});
F.ltable3=()=>S3P(64,28,p=>{p.rect(0,3,64,13,'#eef2f2').h_(0,3,64,'#ffffff').rect(0,16,64,3,'#a8b0b4').rect(4,19,2,8,S3.steel[3]).rect(58,19,2,8,S3.steel[2]);for(let i=0;i<3;i++){const x=6+i*20;p.rect(x,6,13,7,S3.steel[4]).h_(x,6,13,S3.steel[6]).rect(x+1,8,4,3,'#fbf8ec').rect(x+6,8,3,3,['#d88a3a','#6aa84a','#d8584a'][i]).rect(x+10,8,2,3,'#e8c840')}});
F.sink3=()=>S3P(32,28,p=>{p.rect(4,0,24,9,S3.steel[3]).rect(5,1,22,7,'#c4dce0').poly([[5,1],[14,1],[7,8],[5,8]],'#eefafa');p.rect(0,12,32,8,'#fbfaf4').h_(0,12,32,'#ffffff').h_(0,19,32,'#b8b8b0').ell(9,15,6,2.2,'#a8c8d0').ell(23,15,6,2.2,'#a8c8d0').rect(8,9,2,5,S3.steel[4]).rect(22,9,2,5,S3.steel[4]).rect(0,20,32,7,'#c8d8d4')});
F.stall3=()=>S3P(20,42,p=>{p.rect(0,6,20,35,S3.wood[4]).v_(0,6,35,S3.wood[6]).v_(19,6,35,S3.wood[2]).h_(0,6,20,S3.wood[6]).rect(3,9,14,28,S3.wood[5]).v_(16,9,28,S3.wood[3]).rect(5,21,2,4,S3.steel[4]).rect(8,13,5,4,'#4a8ec4')});
F.swin=n=>{const w=n*16,p=new Px(w,24);p.rect(0,0,w,24,S3.dark[1]);for(let y=2;y<22;y++)for(let x=2;x<w-2;x++)p.set(x,y,(x+y)%29<4?'#eefafa':y>14+Math.sin(x*.2)*2?'#7cae6a':'#b4dce4');p.v_(w>>1,0,24,S3.dark[1]).h_(0,23,w,S3.w[6]);return p};
F.gdoor=n=>{const w=n*16,p=new Px(w,46);p.rect(0,0,w,46,S3.dark[1]);for(let y=3;y<44;y++)for(let x=3;x<w-3;x++)p.set(x,y,(x+y)%25<4?'#eefafa':y>34?'#a08070':y>22?'#8cb87a':'#b4dce4');p.v_((w>>1)-1,0,46,S3.dark[1]).v_(w>>1,0,46,S3.dark[1]).h_(0,14,w,S3.dark[1]).h_(0,15,w,S3.dark[1]).rect((w>>1)-5,24,2,8,S3.steel[6]).rect((w>>1)+3,24,2,8,S3.steel[6]).rect((w>>1)-9,1,18,8,'#3f9a5c').rect((w>>1)-5,3,3,4,'#ffffff').rect((w>>1)+1,4,6,2,'#ffffff');return p};
F.notes=n=>px(n*16,20,p=>{for(let j=0;j<3;j++)for(let i=0;i<n*3;i++)if((i*3+j*5)%11)p.rect(i*5+1,j*7,4,5,['#f4e070','#f4a8c0','#f8e890','#f0b8cc'][(i+j*2)%4])});
F.drawing=n=>px(n*14,12,p=>{for(let i=0;i<n;i++){const x=i*14;p.rect(x,0,12,11,'#fbf8ec').h_(x,10,12,'#b8b0a0');if(i%3===0)p.v_(x+6,5,4,'#8a5a38').ell(x+6,4,3,2.4,'#d86a3a');else if(i%3===1)p.h_(x+2,3,8,'#d8584a').h_(x+2,4,8,'#e8c840').h_(x+2,5,8,'#5c9a44').h_(x+2,6,8,'#4a8ec4');else p.rect(x+2,3,3,3,'#8468b0').rect(x+7,5,3,3,'#e8a03c')}});
// 방 하나: 바닥, 하얀 앞벽, 굽도리
const room3=(m,x,y,w,h,o)=>{o=o||{};m.r(o.t||T.WOOD,x,y,w,h);m.block(x,y,w,h,0);m.paint.push(p=>{const X=x*16,Y=(y-3)*16,L=w*16,W=P7(o.wall||'#eeeae0',.5);if(!o.keep){floor3(p,x,y,w,h,o.fl);
  for(let i=0;i<L;i++)for(let j=0;j<48;j++)p.set(X+i,Y+j,W[j<3?3:(i%48===0)?3:4]);p.rect(X,Y,L,3,W[2]).h_(X,Y+3,L,W[6]);if(o.wood){K.planks(p,X,Y+32,L,16,S3.wood,{bw:8,seed:x});p.h_(X,Y+31,L,S3.wood[6])}else p.rect(X,Y+43,L,5,'#b9b3a6').h_(X,Y+43,L,'#fbf8ee').h_(X,Y+47,L,'#7a7068');
  shd(p,X,Y+4,L,3,.12);shd(p,X,y*16,L,4,.26);shd(p,X,y*16+4,L,3,.12);shd(p,X,Y+4,2,h*16+44,.12)}})};
const floor3=(p,x,y,w,h,k)=>{const X=x*16,Y=y*16,W=w*16,H=h*16;if(k==='tile'){for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=i%16,v=j%16;p.set(X+i,Y+j,u===15||v===15?'#a8b0b0':u===0||v===0?'#dfe4e0':((i>>4)+(j>>4))%2?'#c9d0ce':'#d2d8d5')}return}
  if(k==='green'){const R=P7('#a9c868',.6);for(let j=0;j<H;j++)for(let i=0;i<W;i++)p.set(X+i,Y+j,R[(i*7+j*13)%19<2?5:(i*5+j*11)%23<2?3:4]);return}
  if(k==='dark'){K.boards(p,X,Y,W,H,P7('#b99c74',.55),{bh:5,seed:x+y});return}K.boards(p,X,Y,W,H,S3.fl,{bh:5,seed:5});for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=(Y+j)*p.w+X+i,c=p.d[q];let R_=c&255,G_=c>>8&255,B_=c>>16&255;R_+=(208-R_)*.42;G_+=(184-G_)*.42;B_+=(146-B_)*.42;p.d[q]=((255<<24)|(B_<<16)|(G_<<8)|R_)>>>0}};
MAPDEF.school=()=>{const m=new MapB('school',82,38,T.BLACK,{inside:1,seed:2});m.block(0,0,82,38);const OX=2,BY=22,BH=8;
  const RW={health:7,science:8,care:8,after:6,lobby:6,g6:7,g5:7,g4:7,g3:7,g2:7,g1:7};let x=OX;const R={};for(const k in RW){R[k]=[x,RW[k]-1];x+=RW[k]}m.R=R;const KS=Object.keys(R);
  // 북쪽 줄: 늘봄실, 무대공연장, 도서관, 북쪽 출입구, 컴퓨터실, 화장실, 식생활관
  room3(m,3,5,8,8,{});room3(m,13,5,39,10,{});room3(m,53,5,7,6,{wall:'#bfe0e4',fl:'green'});room3(m,61,5,6,6,{fl:'tile',t:T.TILE});room3(m,68,5,11,8,{fl:'dark'});
  m.r(T.WOOD,52,12,8,3).block(52,12,8,3,0);m.r(T.WOOD,3,15,77,3).block(3,15,77,3,0);
  const pass=[[5,13,2,2],[55,11,2,1],[63,11,2,4],[72,13,2,2]];for(const[a,b,w,h]of pass)m.r(T.WOOD,a,b,w,h).block(a,b,w,h,0);
  for(const k of KS){const[a,w]=R[k];room3(m,a,BY,w,BH,{t:k==='lobby'?T.FLOOR:T.WOOD,wood:/^g|after/.test(k)});const dx=a+w-2;m.r(T.WOOD,dx,18,1,4).block(dx,18,1,4,0);if(k==='lobby')m.r(T.WOOD,a+1,18,4,4).block(a+1,18,4,4,0);
    const ex=a+(k==='lobby'?2:1),ew=k==='lobby'?2:1;m.spot('door_'+k,ex,BY+BH-1,2);m.r(T.DECK,ex,BY+BH,ew,1).block(ex,BY+BH,ew,1,0);m.warp(ex,BY+BH,ew,1,'campus','d_'+k,0,0);m.spot('r_'+k,a+3,BY+4,0)}
  // 동쪽과 서쪽 문
  m.r(T.WOOD,2,15,1,2).block(2,15,1,2,0);m.warp(2,15,1,2,'campus','sd_w',0,0);m.spot('sd_w',4,16,1);m.r(T.WOOD,80,15,1,2).block(80,15,1,2,0);m.warp(80,15,1,2,'campus','sd_e',0,0);m.spot('sd_e',78,16,3);
  m.paint.push(p=>{const C={a:'#d9d5ca',l:'#f8f5ea',d:'#8d8790',k:'#4a4450'};
    floor3(p,52,12,8,3);floor3(p,2,15,79,3);for(const[a,b,w,h]of pass)floor3(p,a,b,w,h);
    const top=(x,y,w,h)=>{if(w<1||h<1)return;p.rect(x,y,w,h,C.a).h_(x,y,w,C.l).v_(x,y,h,C.l).h_(x,y+h-1,w,C.d).v_(x+w-1,y,h,C.d);p.h_(x,y+h,w,C.k)};
    for(const k of KS){const[a,w]=R[k],dx=k==='lobby'?a+1:a+w-2,dw=k==='lobby'?4:1;floor3(p,dx,18,dw,4);shd(p,dx*16,18*16,2,64,.2);
      // 다락: 하얀 철망 난간 뒤로 마루가 보인다
      const loft=(X,W2)=>{if(W2<6)return;p.rect(X,286,W2,18,S3.w[4]);K.boards(p,X,293,W2,9,S3.wood,{bh:5,seed:X});for(let i=0;i<W2;i++)for(let j=0;j<12;j++)if(i%5===0||j%4===0)p.set(X+i,282+j,j===0?S3.w[6]:S3.w[5]);p.h_(X,281,W2,S3.w[6]).h_(X,282,W2,S3.w[3]).h_(X,293,W2,S3.w[3]).rect(X,302,W2,2,C.d)};
      loft(a*16-(a===OX?0:8),(dx-a)*16+(a===OX?0:8));loft((dx+dw)*16,(a+w-dx-dw)*16+8);
      p.rect(dx*16-3,18*16-6,3,70,S3.wood[4]).v_(dx*16-3,18*16-6,70,S3.wood[6]).rect((dx+dw)*16,18*16-6,3,70,S3.wood[3]).v_((dx+dw)*16+2,18*16-6,70,S3.wood[1]);
      // 방 사이 벽
      top((a+w)*16+2,(BY-3)*16,12,(BH+3)*16+8);
      // 유리 앞벽
      const Y=(BY+BH)*16,ex=a+(k==='lobby'?2:1),ew=k==='lobby'?2:1;for(let X=a*16;X<(a+w)*16;X++){if(X>=ex*16&&X<(ex+ew)*16)continue;p.v_(X,Y,9,'#a8ccd0').set(X,Y,S3.dark[1]).set(X,Y+1,'#e8f8f8').set(X,Y+7,S3.dark[1]).set(X,Y+8,S3.dark[0]);if((X-a*16)%26===0)p.v_(X,Y,9,S3.dark[1])}K.boards(p,ex*16,Y,ew*16,16,S3.deck,{bh:4,full:1});p.rect(ex*16-2,Y,3,14,S3.dark[1]).rect((ex+ew)*16-1,Y,3,14,S3.dark[1])}
    top(OX*16-10,(BY-3)*16,10,(BH+3)*16+8);
    // 북쪽 방들의 벽
    top(3*16-10,2*16,10,13*16-6);top(11*16,2*16,32,13*16-8);top(3*16-10,13*16,2*16+10,10);top(7*16,13*16,4*16+2,10);top(52*16+4,2*16,12,9*16);top(60*16+2,2*16,12,9*16);top(67*16+2,2*16,12,11*16);top(79*16,2*16,10,13*16-6);
    top(52*16+4,11*16,3*16-4,9);top(57*16,11*16,4*16,9);top(61*16,11*16,2*16,9);top(65*16,11*16,2*16+14,9);top(60*16,11*16,14,4*16-6);top(68*16,13*16,4*16,9);top(74*16,13*16,5*16+10,9);top(61*16,14*16-2,2*16,8);top(65*16,14*16-2,7*16,8);top(74*16,14*16-2,5*16+10,8);
    // 식생활관은 한 단 낮다
    for(let i=0;i<2;i++)p.rect(72*16,13*16+4+i*6,32,3,S3.wood[2]).h_(72*16,13*16+4+i*6,32,S3.wood[6]);
    // 동서 유리문
    for(const X of[2*16,80*16]){K.boards(p,X,15*16,16,32,S3.deck,{bh:4,full:1});const q=X===32?X+12:X+1;p.rect(q,15*16-10,4,42,S3.dark[1]).v_(q+1,15*16-8,38,'#c8e8ec').h_(q,15*16+6,4,S3.dark[1])}top(2*16-2,17*16+0,16,15);top(80*16,17*16,14,15);
    // 도서관 위로 이어지는 다락 회랑과 하얀 철망
    const gx=20*16,gw=10*16;K.boards(p,gx,2*16-6,gw,22,S3.wood,{bh:5,seed:9});for(let i=0;i<gw;i++)for(let j=0;j<16;j++)if(i%5===0||j%4===0)p.set(gx+i,2*16+4+j,S3.w[5]);p.rect(gx,2*16+2,gw,2,S3.w[6]).rect(gx,2*16+20,gw,5,S3.w[4]).h_(gx,2*16+20,gw,S3.w[6]).h_(gx,2*16+24,gw,C.d);for(let i=0;i<=gw;i+=32)p.rect(gx+i-(i?2:0),2*16+2,2,20,S3.w[6]);
    // 천장 빛이 마루에 내린다
    for(const[X,Y,W2]of[[15,15.6,30],[36,15.6,30],[57,15.6,30],[72,15.6,24],[35,9,40],[44,9,36]])for(let j=0;j<10;j++)lum(p,X*16+j,Y*16+j,W2,1,.16,'#fff8dc');
    for(const k of KS)if(k!=='lobby'){const[a,w]=R[k];for(let q=0;q<3;q++)for(let j=0;j<34;j++)lum(p,Math.round((a+.3)*16+q*26+(34-j)*.3),(BY+BH)*16-36+j,17,1,.17,'#fff4c8')}});
  // --- 가구 ---
  const four=(a,b,v)=>{m.bl('f:sdesk:'+(v?1:0),a,b,2,1);m.o('f:schairD',a,b-1,{w:0,dy:9,sy:-1});m.o('f:schairD',a+1,b-1,{w:0,dy:9});m.o('f:schairU:'+((a+b)%4),a,b+1,{w:0,dy:-2});m.o('f:schairU:'+((a+b+2)%4),a+1,b+1,{w:0,dy:-2})};
  const TIP={g1:'교실에 크레파스 냄새가 나요. 벽에 삐뚤빼뚤한 해바라기 그림이 붙어 있어요.',g2:'창가에 강낭콩 화분이 나란히 놓여 있어요.',g3:'칠판에 배추흰나비의 한살이가 그려져 있어요. 알, 애벌레, 번데기, 어른벌레!',g4:'식물의 한살이 관찰 기록이 붙어 있어요. 떡잎이 나온 날에 별표가 그려져 있어요.',g5:'벽에 긴 연표가 붙어 있어요. 맨 끝에 누가 작게 「우리가 텃밭을 만든 날」이라고 적었어요.',g6:'칠판 구석에 「남은 날을 세지 말고, 남은 날에 심자」라고 적혀 있어요.'};
  for(const k of['g6','g5','g4','g3','g2','g1','after']){const[a,w]=R[k];wallObj(m,'f:sboard:'+(k[1]>0?k[1]:0),k==='after'?a-.6:a,BY-.1);m.act(a,BY-1,k==='after'?3:4,1,{t:'jeolgi',x:TIP[k]});m.acts[m.acts.length-1].x0=TIP[k];wallObj(m,'f:drawing:1',a+w-.9,BY-1.6);
    if(k==='after'){m.bl('f:trap:0',a,BY+3,2,1);m.bl('f:trap:1',a,BY+4,2,1);m.bl('f:trap:0',a,BY+6,2,1);m.o('f:tchair:3',a+2,BY+3,{w:0});m.o('f:tchair:3',a+2,BY+6,{w:0});m.o('f:plant:0',a+4,BY+6,{})}
    else{four(a,BY+3,1);four(a+3,BY+3);four(a,BY+6);four(a+3,BY+6,1)}}
  m.o('nat:flowerbed:2',R.g2[0]+4,BY+7,{w:2});m.o('f:bean:1',R.g1[0]+5,BY+7,{w:0});m.o('f:bean:4',R.g3[0]+5,BY+7,{w:0});
  {const[a]=R.health;m.bl('f:bed3',a,BY+3,2,3,{act:{t:'nap'}});m.bl('f:bed3',a+2,BY+3,2,3,{act:{t:'nap'}});m.bl('f:tdesk',a,BY+6,2,1,{act:{t:'say',x:'소독약과 반창고가 가지런히 들어 있어요.'}});m.o('f:plant:1',a+5,BY+6,{});wallObj(m,'f:clock',a+4.9,BY-1.4);wallObj(m,'f:drawing:3',a+.6,BY-1.6)}
  {const[a]=R.science;m.bl('f:lab3',a,BY+2,3,1);m.bl('f:scope',a+3,BY+2,1,1,{act:{t:'scope'},dx:-2});m.bl('f:lab3',a+1,BY+5,3,1);for(const[i,j]of[[0,3],[1,3],[2,3],[1,6],[2,6],[3,6]])m.o('f:tchair:0',a+i,BY+j,{w:0});wallObj(m,'f:poster:pea',a,BY-.9);wallObj(m,'f:poster:whitebfly',a+1.5,BY-.9);wallObj(m,'f:poster:sunflower',a+3,BY-.9);m.o('f:plant:0',a+6,BY+6,{})}
  {const[a]=R.care;m.objs.push({key:'f:mat3',x:a*16+4,y:(BY+8)*16-4,a:'l',flat:1});m.bl('f:lowsh3:1',a,BY,3,1);m.bl('f:round3:1',a+1,BY+4,2,1,{dx:-1});m.o('f:tchair:1',a,BY+4,{w:0});m.o('f:tchair:1',a+3,BY+4,{w:0});m.o('f:bean:0',a+5,BY+5,{w:0});m.o('f:bean:1',a+1,BY+7,{w:0});m.o('f:bean:2',a+6,BY+3,{w:0})}
  {const[a]=R.lobby;wallObj(m,'f:poster:tomato',a-.1,BY-.9);m.o('f:plant:2',a,BY+2,{});m.o('f:plant:1',a+4,BY+2,{});m.o('f:easel',a,BY+5,{act:{t:'board'}})}
  // 늘봄실
  m.bl('f:lowsh3:0',3,5,3,1);m.bl('f:lowsh3:3',6,5,3,1);m.o('f:easel',9,7,{act:{t:'say',x:'누군가 노란 해와 꽃을 그리고 있었어요.'}});m.bl('f:round3:0',5,9,2,1,{dx:-1});for(const[i,j,v]of[[4,8,3],[8,9,2],[6,11,0]])m.o('f:bean:'+v,i,j,{w:0});wallObj(m,'f:drawing:4',4.2,3.5);
  // 무대공연장: 계단 객석, 격자 책벽, 다락 회랑과 미끄럼틀, 집 모양 책 쉼터, 피아노
  wallObj(m,'f:lattice:7',13,5);m.objs.push({key:'f:seats',x:13*16,y:12*16+4,a:'l',flat:1});m.act(13,5,6,7,{t:'sit'});
  for(let i=0;i<2;i++)m.bl('f:shelf3:'+(i+1),21+i*3,6,3,2);m.loft=[20,2,10,2];
  m.objs.push({key:'f:lslide3',x:28*16-4,y:10*16+6,a:'l',sy:10*16});m.block(28,6,2,4);m.act(28,6,2,4,{t:'loft'});
  m.bl('f:booth3:0',30,7,3,2,{act:{t:'say',x:'집 모양의 책 쉼터예요. 안에 들어가 앉으면 온 세상이 조용해져요.'},dx:2});m.bl('f:piano',20,11,3,1,{act:{t:'piano'}});m.bl('f:round3:1',26,12,2,1,{dx:-1});for(const[i,j]of[[25,12],[28,12]])m.o('f:tchair:1',i,j,{w:0});
  // 도서관
  m.bl('seedlib',34,7,5,2,{act:{t:'seedlib'}});for(let i=0;i<3;i++)m.bl('f:shelf3:'+(i+5),40+i*3,6,3,2,{act:{t:'book',n:i}});m.bl('f:oval',37,11,3,1);for(const[i,j]of[[36,11],[40,11]])m.o('f:tchair:3',i,j,{w:0});for(const i of[37,39])m.o('f:tchair:3',i,12,{w:0});m.bl('f:round3:0',44,11,2,1,{dx:-1});for(const i of[43,46])m.o('f:tchair:1',i,11,{w:0});
  m.bl('f:lowsh3:4',34,14,3,1);m.bl('f:lowsh3:5',46,14,3,1);m.bl('f:museum',40,14,3,1,{act:{t:'museum'}});wallObj(m,'f:notes:2',37.2,3.9);
  // 북쪽 출입구
  wallObj(m,'f:gdoor:2',50,5);m.act(50,4,2,1,{t:'say',x:'북쪽 문이에요. 바깥에 경사로가 있어서 휠체어나 수레도 쉽게 드나들어요. 지금은 잠겨 있어요.'});m.objs.push({key:'f:mat4',x:50*16+1,y:6*16+4,a:'l',flat:1});
  // 컴퓨터실과 서버
  for(let i=0;i<3;i++){m.bl('f:pc3',53+i*2,7,2,1,{act:{t:'pc'},dx:1});m.o('f:tchair:'+(i%3),53+i*2,8,{w:0,dx:7})}m.bl('f:rack3',58,10,2,1,{act:{t:'say',x:'서버의 작은 불빛이 별처럼 반짝여요.'}});m.bl('f:trap:1',53,10,2,1);wallObj(m,'f:swin:3',54,4);wallObj(m,'f:drawing:2',58,3.9);
  m.bl('f:sofa3:0',57,13,3,1,{act:{t:'sit'}});m.o('f:stand3:0',53,13,{});m.o('f:stand3:1',49,8,{act:{t:'say',x:'친구들이 책을 읽고 남긴 쪽지가 빼곡히 붙어 있어요.'}});
  // 화장실, 식생활관
  m.bl('f:sink3',61,5,2,1,{act:{t:'say',x:'손을 깨끗이 씻었어요. 흙이 묻은 손도 반짝반짝해졌어요.'}});for(let i=0;i<3;i++)m.o('f:stall3',64+i,5,{dx:-2+i*2});
  m.bl('f:scook',68,6,4,1,{act:{t:'cook'}});m.bl('f:lunch3',73,6,3,1,{act:{t:'lunch'}});m.bl('f:ltable3',69,9,4,1);m.bl('f:ltable3',74,9,4,1);for(const i of[69,71,74,76]){m.o('f:tchair:0',i,10,{w:0,dy:-2});m.o('f:tchair:0',i+1,8,{w:0,dy:4})}m.o('f:plant:2',78,6,{});wallObj(m,'f:swin:2',76.4,4);wallObj(m,'f:swin:2',9.2,4);
  // 복도: 둥근 기둥, 다락에서 내려오는 은빛 미끄럼틀
  for(const[i,j,v]of[[33,14,1],[52,14,0],[24,14,0]])m.o('f:pillar:'+v,i,j,{});
  for(const k of['science','care','g6','g5','g4','g3','g2','g1']){const a=R[k][0];m.objs.push({key:'f:cslide',x:a*16-1,y:18*16-3,a:'l'});m.block(a,17,3,1);m.act(a,17,3,1,{t:'sl3',x:a*16})}
  m.spot('lib',37,9,0).spot('lib2',42,13,0).spot('kitchen',72,7,0).spot('kitchen2',70,7,2).spot('hall',24,13,0).spot('hall2',27,10,0).spot('lunch1',70,11,2).spot('lunch2',72,11,2).spot('lunch3',75,11,2).spot('lunch4',77,11,2).spot('lunch5',73,8,0).spot('pc',53,9,2).spot('sci',R.science[0]+4,BY+3,2).spot('care',R.care[0]+3,BY+3,0).spot('g1',R.g1[0]+2,BY+1,0).spot('g3',R.g3[0]+2,BY+1,0).spot('g5',R.g5[0]+2,BY+4,1).spot('g6',R.g6[0]+2,BY+4,1).spot('loft',31,8,0).spot('corr',40,16,0);return m};
F.mat4=()=>px(30,16,p=>p.rect(0,0,30,16,'#3a4450').rect(1,1,28,14,'#4a5868').h_(1,1,28,'#6a7a88'));
// 다락 미끄럼틀 타기
{const _d=doAct;doAct=(a,A)=>{if(a.t!=='sl3')return _d(a,A);P.lock=1;fadeTo(()=>{P.slide={x0:a.x+42,y0:16*16+4,x1:a.x-8,y1:17*16+9,t:0,d:.8};P.x=a.x+42;P.y=16*16+4;sfx('slide');camSnap()})}}
// ===== 둘레: 관리동 앞 퍼걸러, 트램펄린, 유치원 놀이터, 골대, 강당 안 =====
const XP=(w,h,f)=>{const p=new Px(w,h);f(p);return p.outline('#4a4048',{nobot:1})};
BLD.pergola=s=>XP(200,46,p=>{const W=S3.w;for(let x=6;x<196;x+=31){p.rect(x,10,3,35,W[4]).v_(x,10,35,W[6]).v_(x+2,10,35,W[2])}for(let x=2;x<198;x+=7)p.rect(x,1,3,13,s===3?SNOWC[2]:W[5]).v_(x,1,13,W[6]).v_(x+2,2,12,W[2]);p.rect(0,3,200,3,W[5]).h_(0,3,200,W[6]).h_(0,5,200,W[2]).rect(0,11,200,3,W[4]).h_(0,11,200,W[6]).h_(0,13,200,W[1])});
BLD.tramp=()=>XP(64,46,p=>{const B=S3.blue,S=S3.steel;for(const[x,y]of[[7,24],[20,30],[41,30],[54,24]])p.rect(x,y,3,14,S[4]).v_(x,y,14,S[6]).v_(x+2,y,14,S[1]).rect(x-2,y+13,7,2,S[3]);p.ell(32,20,31,16,B[1]).ell(32,18,31,16,B[4]).ell(31,17,29,14.4,B[5]).ell(32,18,27.5,13.2,B[2]);
  for(let i=0;i<40;i++){const a=i/40*TAU;p.line(32+Math.cos(a)*27,18+Math.sin(a)*13,32+Math.cos(a)*24,18+Math.sin(a)*11.4,S[i%2?6:3])}p.ell(32,18,24,11.4,'#23262e').ell(32,17.4,23,10.6,(x,y)=>(x+y)%4===0?'#454b58':'#343945');for(let i=0;i<9;i++)p.h_(17+i*2,12+(i>>2),2,'#5a6170');for(let i=0;i<18;i++){const a=Math.PI*(1.05+i/18*.75);p.set(32+Math.cos(a)*30,17+Math.sin(a)*15,B[6])}});
BLD.playset=()=>XP(118,92,p=>{const PO_=P7('#85776b',.8),G=P7('#2f8a63',.85),Y=P7('#dca637',.85),R=P7('#c9423c',.85),B=P7('#4d7fd0',.85),T_=P7('#ab9d82',.8);
  const post=x=>p.rect(x,28,3,58,PO_[4]).v_(x,28,58,PO_[6]).v_(x+2,28,58,PO_[1]);
  // 노란 관과 파란 관, 오른쪽 작은 단
  for(let i=0;i<30;i++){const x=82+i,y=44+i*.42|0,C=i<14?Y:B;p.v_(x,y,14,C[4]).v_(x,y,3,C[6]).v_(x,y+10,4,C[2]);if(i%7===0)p.v_(x,y,14,C[1])}p.rect(104,66,3,20,PO_[4]).rect(113,66,3,20,PO_[3]).rect(103,66,14,3,PO_[2]);
  for(const x of[32,53,59,80])post(x);p.rect(30,54,54,5,PO_[2]).h_(30,54,54,PO_[5]);
  p.rect(35,39,18,15,R[4]).h_(35,39,18,R[6]).rect(41,44,6,6,R[1]).rect(62,39,18,15,R[4]).h_(62,39,18,R[6]).rect(68,44,6,6,R[1]);for(let x=54;x<62;x+=2)p.v_(x,44,10,T_[5]);p.h_(53,43,9,T_[6]);
  // 초록 지붕 탑, 빨간 고깔 탑
  p.poly([[28,30],[36,19],[51,19],[59,30]],(x,y)=>G[x<40?5:x<50?4:3]).rect(28,29,31,4,G[3]).h_(28,29,31,G[6]).h_(28,32,31,G[1]).rect(41,15,6,4,G[5]);
  p.poly([[57,29],[71,4],[85,29]],(x,y)=>R[x<67?6:x<74?4:3]);for(let i=0;i<4;i++)p.line(71,6,60+i*7,28,R[2]);p.rect(56,28,31,5,Y[4]).h_(56,28,31,Y[6]).h_(56,32,31,Y[1]);for(let x=57;x<87;x+=5)p.rect(x,31,3,3,Y[5]);p.rect(70,2,2,3,Y[5]);
  // 초록 관 미끄럼틀
  for(let i=0;i<34;i++){const x=31-i*.62-Math.sin(i*.18)*3,y=44+i;p.rect(x-6,y,13,2,G[4]).rect(x-5,y,4,2,G[6]).rect(x+4,y,3,2,G[2]);if(i%8===0)p.h_(x-6,y,13,G[1])}p.ell(9,81,7,5,G[2]).ell(9,81,4.6,3,'#16382a');
  // 파란 물결 미끄럼틀 두 줄
  for(let i=0;i<30;i++){const x=43+Math.sin(i*.24)*2.4,y=56+i;p.rect(x-9,y,20,1,B[2]).rect(x-7,y,7,1,B[i%9<4?5:4]).rect(x+2,y,7,1,B[i%9<4?5:4]).set(x-9,y,B[6]).set(x,y,B[6])}p.rect(33,85,22,3,B[5]).h_(33,85,22,B[6]);
  // 돌무늬 오르막
  p.poly([[62,58],[80,58],[90,87],[64,87]],(x,y)=>T_[((x+(y>>2)*3)%8<1||y%6===0)?2:4]);p.ell(77,82,5,5,'#2c2723')});
BLD.swing3=()=>XP(76,66,p=>{const W=S3.w,B=P7('#2f74a3',.9),R=P7('#c9423c',.8);for(const x of[10,62]){p.line(x+2,16,x-5,63,W[4],2).line(x+3,16,x+9,63,W[3],2).h_(x-1,42,8,W[4])}p.rect(8,16,60,3,W[5]).h_(8,18,60,W[2]);for(const x of[22,45]){p.v_(x,19,27,S3.steel[3]).v_(x+10,19,27,S3.steel[3]).rect(x-1,46,13,3,R[4]).h_(x-1,46,13,R[6])}p.poly([[2,17],[14,3],[62,3],[74,17]],(x,y)=>B[y<6?6:(x%9===0)?2:x<40?5:4]).rect(1,16,74,3,B[2]).h_(1,18,74,B[0])});
BLD.goal=()=>XP(42,54,p=>{const B=P7('#2c5f9e',.9);for(let i=0;i<8;i++)p.line(5,9+i*5,35,19+i*4.4,'#c4ccd2').line(6+i*4,7+i*1.3,6+i*4,49+i*.5,'#c4ccd2');p.rect(2,5,4,47,B[4]).v_(2,5,47,B[6]).v_(5,5,47,B[2]).rect(35,15,4,38,B[4]).v_(35,15,38,B[6]).line(3,5,37,15,'#e4e8ea',3)});
BLD.climb=()=>XP(104,52,p=>{const S=S3.steel;for(const q of[-1,1])for(let i=0;i<34;i++){const x=52+q*(13+i),y=24+i*.62;p.rect(x,y,2,5,S[4]).rect(x,y,2,1,S[6]).rect(x,y+4,2,1,S[1]);if(i>28)p.rect(x+q*4,y,4,4,S[4]).h_(x+q*4,y,4,S[6])}for(const x of[40,61]){p.rect(x,2,3,48,S[4]).v_(x,2,48,S[6]).v_(x+2,2,48,S[1])}for(const y of[2,11])p.rect(40,y,24,2,S[5]).h_(40,y+1,24,S[2]);p.rect(39,24,26,4,S[3]).h_(39,24,26,S[6]);for(let i=0;i<4;i++)p.h_(43,32+i*5,18,S[5]).h_(43,33+i*5,18,S[2])});
BLD.ball=()=>XP(30,30,p=>{p.ball(15,15,13.5,13,P7('#4f7a34',.95).slice(1,7));for(let i=0;i<46;i++)p.set(4+(i*17)%23,4+(i*29)%22,i%3?'#6f9c44':'#38592a')});
BLD.rock3=v=>XP(24,17,p=>p.ball(12,10,10+v%2,7,P7(['#8a8a87','#9b9992','#77787a'][v%3],.8).slice(1,7)).line(9,6,12,11,'#6a6a6c'));
{const c1=MAPDEF.campus;MAPDEF.campus=()=>{const m=c1();
  m.objs=m.objs.filter(o=>!(/^tree:pine/.test(o.key)&&o.x>85*16&&o.y>8*16&&o.y<20*16)&&!(/^tree:cherry/.test(o.key)&&(o.x>67*16&&o.x<70*16||o.x>52*16&&o.x<55*16)&&o.y>44*16));m.block(68,45,1,1,0);m.block(53,45,1,1,0);m.block(95,15,4,5,0);
  m.objs.push({key:'b:pergola',x:87*16-8,y:16*16+4,a:'l',sy:15*16+12});for(let i=0;i<6;i++)m.o('nat:flowerbed:'+i,87+i*2,14,{w:2,dy:2});
  m.o('b:swing3',12,22,{w:3,h:1,act:{t:'say',x:'파란 지붕 그네예요. 바람이 불면 혼자서도 조금씩 흔들려요.'}});
  m.o('b:climb',52,45,{w:3,h:1,act:{t:'say',x:'양쪽으로 미끄러져 내려올 수 있는 쇠 놀이대예요. 햇볕을 받아 따뜻해요.'}});
  for(const[x,y]of[[71,40],[71,42]])m.o('b:ball',x,y,{});[[96,17],[96,19],[98,18],[97,17]].forEach(([x,y],i)=>m.o('b:rock3:'+i,x,y,{}));return m}}
// 강당 안: 하얀 벽, 연두 띠, 벽돌 아랫단, 높은 창
{const g0=MAPDEF.gym;MAPDEF.gym=()=>{const m=g0();m.objs=m.objs.filter(o=>!/f:window/.test(o.key));for(const x of[3,18.6])wallObj(m,'f:swin:4',x,4);
  m.paint.push(p=>{const X=32,L=22*16,Y=48,cur=x=>x>=9*16&&x<17*16;for(let x=X-10;x<X+L+10;x++)for(let y=38;y<48;y++)p.set(x,y,y===38?'#f8f5ea':y===47?'#8d8790':'#d9d5ca');for(const x of[X-10,X+L])p.rect(x,38,10,17*16-32,'#d9d5ca').v_(x,38,17*16-32,'#f8f5ea').v_(x+9,38,17*16-32,'#8d8790');
    for(let x=X;x<X+L;x++)for(let y=Y;y<Y+48;y++){if(cur(x)&&y<3*16+32)continue;p.set(x,y,y<Y+30?S3.w[x%12===0?3:4]:y<Y+33?S3.mint[y===Y+30?6:4]:'#a06a58')}K.bricks(p,X,Y+33,L,15,P7('#a06a58',.9),{seed:12});K.boards(p,X,96,L,11*16,P7('#d8a868',.6),{bh:5,seed:4});shd(p,X,96,L,5,.25);
    p.rect(X-10,96+11*16,L+20,8,'#d9d5ca').h_(X-10,96+11*16,L+20,'#f8f5ea').h_(X-10,103+11*16,L+20,'#8d8790');K.boards(p,12*16,17*16,32,16,S3.deck,{bh:4,full:1});
    const W='#f7f2e2',O='#d2652e';for(const y of[128,256])p.rect(48,y,320,2,W);for(const x of[48,207,367])p.rect(x,128,2,129,W);for(let i=0;i<400;i++){const a=i/400*TAU;p.set(208+Math.cos(a)*30,192+Math.sin(a)*26,O).set(208+Math.cos(a)*29,192+Math.sin(a)*25,O)}for(const s of[0,1])for(let i=0;i<200;i++){const a=(i/200-.5)*Math.PI,x=s?368-Math.cos(a)*44:48+Math.cos(a)*44;p.set(x,192+Math.sin(a)*40,W)}});return m}}
// ===== 흰검 줄무늬 천막 건물: 그 안이 트램펄린 =====
MAPNAME.tent='트램펄린장';
BLD.tent=s=>XP(100,118,p=>{const K_=P7('#2b2d33',.9),W=P7('#dfe0dc',.55),G=P7('#c9ccca',.6),cx=50,top=i=>30*Math.sqrt(Math.max(0,1-((i-cx)/48)**2));
  // 둥근 지붕: 줄무늬 띠가 뒤로 이어진다
  for(let x=2;x<98;x++){const h=top(x+.5);for(let d=0;d<49;d++){const b=(d/7)|0,y=Math.round(81-h-d),C=b%2?W:K_,t=x<16?5:x<34?6:x<56?5:x<78?4:3;p.set(x,y,s===3&&h>17&&(x*3+d*5)%11<8?SNOWC[2]:C[d%7===6?Math.min(6,t+1):b%2?t:Math.max(1,t-1)])}}
  // 앞면
  for(let x=2;x<98;x++){const y0=Math.round(81-top(x+.5));for(let y=y0;y<115;y++)p.set(x,y,y<y0+3?K_[y===y0?5:3]:y>=94?K_[y===94?6:x%16===0?1:3]:G[x%16===0?2:x%16===1?6:4])}
  p.h_(2,114,96,K_[0]);
  shd(p,2,80,96,3,.2);p.v_(50,96,18,K_[2])});
// 서쪽 옆문으로 올라가는 자줏빛 나무 계단과 하얀 손잡이
BLD.tstair=()=>XP(44,66,p=>{const R=P7('#7a4a4c',.85),W=S3.w,b=62;p.rect(34,8,7,38,'#5a6a86').rect(35,38,6,6,S3.blue[5]);
  for(let i=0;i<5;i++){const x=3+i*7,y=b-4*(i+1);p.rect(x,y-12,7,12,R[5]).h_(x,y-12,7,R[6]).v_(x,y-12,12,R[6]).v_(x+6,y-12,12,R[3]).rect(x,y,7,b-y,R[3]).h_(x,y,7,R[4]);if(i%2)p.v_(x+3,y+2,b-y-3,R[2])}
  const rail=(d,C)=>{p.rect(3,b-22-d,3,18,W[C]).rect(36,b-43-d,3,20,W[C]).line(4,b-22-d,37,b-43-d,W[C],3).line(4,b-23-d,37,b-44-d,W[6]).line(5,b-14-d,36,b-34-d,S3.steel[4],1)};rail(12,3);rail(0,5);
  p.rect(33,4,10,4,W[5]).h_(33,4,10,W[6]).rect(40,4,3,42,W[4]).v_(40,4,42,W[6])});
F.tbed=()=>{const w=80,h=52,p=new Px(w,h),Y=P7('#d8b430',.8);p.rect(0,0,w,h,Y[4]).h_(0,0,w,Y[6]).v_(0,0,h,Y[6]).h_(0,h-1,w,Y[2]).v_(w-1,0,h,Y[2]);p.rect(3,3,w-6,h-6,'#3c444c').rect(6,5,w-12,h-10,'#c4ccd0').rect(7,6,w-14,h-12,'#222831');
  for(let j=6;j<h-6;j++)for(let i=7;i<w-7;i++)if((i+j)%4===0)p.set(i,j,'#363e4a');p.rect(33,25,14,2,'#d8584a').rect(39,20,2,12,'#d8584a');return p};
MAPDEF.tent=()=>{const m=new MapB('tent',11,16,T.BLACK,{inside:1,seed:9});m.block(0,0,11,16);m.r(T.FLOOR,2,5,7,9).block(2,5,7,9,0);m.r(T.FLOOR,1,13,1,1).block(1,13,1,1,0);m.warp(1,13,1,1,'campus','tent',0,3);
  m.paint.push(p=>{const X=32,L=7*16,K_=P7('#2b2d33',.8),W=P7('#dfe0dc',.5),B=S3.blue,cx=X+L/2,N='#eef0ee';
    // 파란 완충판 바닥
    for(let y=80;y<224;y++)for(let x=X;x<X+L;x++)p.set(x,y,(y-80)%36===0||(x-X)%56===0?B[2]:(y-80)%36===1?B[5]:(x*7+y*11)%37<2?B[5]:B[4]);
    // 북쪽 벽: 비치는 회색 천과 하얀 그물, 그 위로 이어지는 줄무늬 지붕
    for(let x=X-6;x<X+L+6;x++){const a=Math.sqrt(Math.max(0,1-((x+.5-cx)/(L/2+6))**2));for(let d=0;d<5;d++){const h=Math.round(a*(46-d*5));for(let y=50-h;y<50;y++)p.set(x,y,d===4?'#b9beba':(d%2?W:K_)[y===50-h?6:d%2?4:3])}for(let y=50;y<80;y++)p.set(x,y,y<52?'#d8dcd8':'#a9b0ae')}
    for(let x=X-6;x<X+L+6;x++)for(let y=52;y<80;y++)if(x%5===0||y%5===0)p.set(x,y,N);for(const x of[X-3,cx-1,X+L])p.rect(x,50,3,30,W[5]).v_(x+2,50,30,W[2]);
    for(const x of[X-8,X+L]){for(let y=80;y<224;y++)for(let i=0;i<8;i++)p.set(x+i,y,(i%4===0||y%5===0)?N:'#8f9694');for(let y=92;y<224;y+=44)p.rect(x+1,y,6,14,W[5]).h_(x+1,y+13,6,W[2])}
    shd(p,X,80,L,4,.25);p.rect(X-8,224,L+16,8,K_[3]).h_(X-8,224,L+16,K_[6]).h_(X-8,231,L+16,K_[1]);
    p.rect(16,208,16,16,P7('#7a4a4c',.85)[4]).h_(16,212,16,P7('#7a4a4c',.85)[2]).h_(16,218,16,P7('#7a4a4c',.85)[2]).rect(22,186,10,22,'#8fa0b4').rect(20,184,12,3,W[5]).rect(20,184,3,24,W[5]).rect(16,224,16,3,W[4])});
  for(const y of[5,9]){m.objs.push({key:'f:tbed',x:3*16,y:(y+3)*16+10,a:'l',flat:1});m.block(3,y,5,4);m.act(3,y,5,4,{t:'tramp',x:5*16+8,y:(y+2)*16+2})}
  m.block(3,8,5,1,0);
  m.o('f:swbench',7,13,{w:2,act:{t:'say',x:'신발을 벗어 두는 자리예요. 양말 한 짝이 덩그러니 남아 있어요.'}});m.spot('in',3,13,1);m.lights.push([5*16+8,8*16,130]);return m};
F.swbench=()=>XP(34,20,p=>{const R=S3.wood;p.rect(1,4,32,6,R[5]).h_(1,4,32,R[6]).rect(1,10,32,3,R[2]).rect(4,13,3,6,R[3]).rect(27,13,3,6,R[2]).rect(9,1,4,4,'#d8584a').rect(14,1,4,4,'#d8584a').rect(20,2,5,3,'#f4f4ee')});
{const c2=MAPDEF.campus;MAPDEF.campus=()=>{const m=c2();m.objs=m.objs.filter(o=>o.key!=='b:tramp');m.acts=m.acts.filter(a=>!(a.act&&a.act.t==='tramp'));m.block(90,20,5,3,0);
  m.objs.push({key:'b:tent',x:88*16+14,y:23*16,a:'l',sy:22*16+8});m.block(89,18,6,5);m.objs.push({key:'b:tstair',x:87*16-9,y:22*16+15,a:'l',sy:21*16+8});m.block(87,20,2,2);m.warp(88,22,1,1,'tent','in',0,1);m.spot('tent',86,22,3);
  m.objs=m.objs.filter(o=>!(o.key==='b:sign'&&o.x>86*16&&o.x<90*16));m.block(88,23,1,1,0);m.acts=m.acts.filter(a=>!(a.x===88&&a.y===23));m.o('b:sign',95,23,{act:{t:'say',x:'→ 덕과초 텃밭. 작은 발자국이 많이 찍혀 있어요.'}});return m}}
