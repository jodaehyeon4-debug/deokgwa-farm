// ===== 작물(자라는 모습 5단계, 16x32)과 물건 그림(16x16) =====
const RG=ramp('#5cae3f'),RG2=ramp('#7cc24a'),RGD=ramp('#3f8f4a'),RBr=ramp('#a5713f'),REarth=ramp('#7a5236');
const R_={red:ramp('#e2483a'),org:ramp('#f08a34'),yel:ramp('#f6cf45'),grn:RG,grn2:RG2,grnd:RGD,pur:ramp('#8f5bb5'),wht:ramp('#f2eee4',{l:'#ffffff'}),pink:ramp('#f08aa8'),brn:RBr,stone:ramp('#9a9aa6'),blue:ramp('#4f9ad0'),tan:ramp('#dcb87a'),sil:ramp('#c4ccd6',{l:'#ffffff'}),gold:ramp('#f0b93a'),dk:ramp('#5a4a5a')};
function leaf(p,x,y,dx,dy,R,w){w=w||1.6;const n=Math.max(Math.abs(dx),Math.abs(dy));for(let i=0;i<=n;i++){const t=i/n,k=Math.sin(Math.PI*Math.min(1,t*.9+.1))*w;const X=x+dx*t,Y=y+dy*t+t*t*(o=>o)(Math.abs(dx)>Math.abs(dy)?1:0);for(let j=-Math.round(k);j<=Math.round(k);j++){const px_=Math.abs(dx)>=Math.abs(dy)?X:X+j,py_=Math.abs(dx)>=Math.abs(dy)?Y+j:Y;p.set(Math.round(px_),Math.round(py_),R[j<0?4:j===0?2:3])}}return p}
const CROPART={};
// 공통: 씨앗, 떡잎(쌍떡잎 2장 / 외떡잎 1장)
function seedStage(p){p.pts('#e8d2a0',5,29,9,28,11,30,7,31).pts('#a8804e',6,29,10,28,12,30,8,31)}
function sprout(p,mono){if(mono){p.line(8,30,8,25,RG[3]).pts(RG[4],7,26,8,24,9,25,9,24).set(7,27,RG[2]);p.line(10,30,11,27,RG[2])}else{p.v_(8,27,4,RG[4]);leaf(p,8,27,-4,-2,RG2,1);leaf(p,8,27,4,-2,RG2,1)}}
function C5(k,f,mono){CROPART[k]=s=>{const p=new Px(16,32);if(s===0){seedStage(p);return p}if(s===1){sprout(p,mono);p.outline(null,{k:.5,nobot:1});return p}f(p,s);p.outline(null,{k:.55,nobot:1});return p}}
const bushy=(p,R,h,w,n)=>{const r=mulberry(h*31+w);p.ball(8,31-h/2,w/2,h/2,R);for(let i=0;i<n;i++){const a=r()*TAU,q=Math.sqrt(r())*.85;const x=8+Math.cos(a)*q*w/2,y=31-h/2+Math.sin(a)*q*h/2;p.set(x,y,R[4]).set(x+1,y,R[3]).set(x,y+1,R[1])}};
C5('potato',(p,s)=>{if(s===2){for(const d of[-1,1]){leaf(p,8,29,d*4,-3,RG,1.4);leaf(p,8,26,d*3,-3,RG,1.2)}p.v_(8,25,6,RG[2])}else{bushy(p,RG,s===3?11:12,13,9);leaf(p,4,24,-3,-3,RG,1.3);leaf(p,11,24,3,-3,RG,1.3);leaf(p,8,22,0,-4,RG,1.4);if(s===3)for(const [x,y] of [[5,20],[10,18],[8,22]])p.pts('#fff',x-1,y,x+1,y,x,y-1,x,y+1).set(x,y,'#f6cf45');else{p.pts('#c9c04a',3,21,4,21,10,19,11,20,6,24,12,25,3,26).pts('#e0d870',4,20,11,19,7,24);p.ball(4,30,2.6,2,R_.tan).ball(12,30.5,2.6,2,R_.tan)}}});
C5('lettuce',(p,s)=>{const L=ramp('#a6d85a');const w=[0,0,7,11,14][s],h=[0,0,5,8,10][s];p.ball(8,31-h/2,w/2,h/2,L);for(let i=-2;i<=2;i++){const x=8+i*w/5.2;p.line(8,30,x,31-h,L[4]);p.set(x-1,31-h,L[4]).set(x+1,31-h+1,L[2])}for(let x=8-w/2;x<8+w/2;x++)if((x|0)%2)p.set(x,31-h*.55+((x|0)%3),L[1]);if(s===4){p.ball(8,26,3.5,3,ramp('#cdee7e'));p.pts(L[1],6,26,8,27,10,25)}});
C5('pea',(p,s)=>{const top=[0,0,22,14,12][s];p.v_(4,top-2,32-top,RBr[3]).v_(12,top-2,32-top,RBr[2]).h_(3,top,11,RBr[3]).h_(3,Math.min(26,top+7),11,RBr[2]);for(let y=30;y>top;y-=3){const x=8+Math.round(Math.sin(y)*2.4);p.line(x,y,8+Math.round(Math.sin(y-3)*2.4),y-3,RG[2]);leaf(p,x,y,(y%2?-1:1)*4,-2,RG2,1.5);leaf(p,x,y-1,(y%2?1:-1)*3,-2,RG,1.2)}if(s===3)for(const[x,y]of[[6,18],[10,21],[7,25]])p.rect(x,y,2,2,'#fff').set(x+1,y+1,'#e9a8d0');if(s===4)for(const[x,y]of[[4,17],[10,16],[6,23],[11,24]])p.rect(x,y,2,6,RG2[4]).v_(x+1,y,6,RG2[2]).pts(RG2[3],x,y+1,x,y+3,x,y+5)});
C5('strawberry',(p,s)=>{const w=[0,0,8,13,14][s];for(const [dx,dy] of [[-w/2,-3],[w/2,-3],[-w/3,-6],[w/3,-6],[0,-7]])leaf(p,8,30,dx,dy,RG,2);if(s===3)for(const[x,y]of[[4,26],[11,25],[8,28]])p.pts('#fff',x-1,y,x+1,y,x,y-1,x,y+1).set(x,y,'#f6cf45');if(s===4)for(const[x,y]of[[3,28],[11,27],[7,29]]){p.ball(x+1,y,2.2,2.6,R_.red).set(x,y,'#ffe08a').set(x+1,y+1,'#ffe08a').h_(x,y-2,3,RG[3])}});
C5('carrot',(p,s)=>{const h=[0,0,6,10,12][s];for(let i=-2;i<=2;i++){const x=8+i*(h/5);p.line(8,30,x,30-h+Math.abs(i),RG[3]);for(let k=2;k<h;k+=2){const X=8+(x-8)*k/h,Y=30-k*(1-Math.abs(i)*.06);p.set(X-1,Y,RG2[4]).set(X+1,Y,RG[2])}}if(s===4)p.ball(8,30.5,2.6,2,R_.org).h_(7,29,3,R_.org[4])});
C5('canola',(p,s)=>{const h=[0,0,7,13,16][s];p.v_(8,31-h,h,RG[2]).v_(5,31-h*.8,h*.8,RG[2]).v_(11,31-h*.85,h*.85,RG[1]);for(let y=29;y>31-h;y-=4){leaf(p,8,y,-5,-1,RG,1.2);leaf(p,8,y-1,5,-1,RG2,1.2)}if(s>2){const Y=R_.yel;for(const[x,y]of[[8,31-h],[5,31-h*.8],[11,31-h*.85],[7,31-h+3],[10,31-h+2]]){if(s===3)p.rect(x,y,2,2,RG2[4]);else p.ball(x+.5,y,2.2,2,Y).set(x,y-1,Y[4]).set(x+1,y+1,Y[1])}}});
const stakes=(p,top)=>{p.v_(8,top,32-top,RBr[3]).v_(9,top,32-top,RBr[1])};
C5('tomato',(p,s)=>{const top=[0,0,20,10,8][s];stakes(p,top-2);for(let y=30;y>top;y-=4){leaf(p,8,y,-6,-2,RGD,1.7);leaf(p,9,y-2,6,-2,RG,1.7)}leaf(p,8,top+1,0,-4,RG,1.4);if(s===3)for(const[x,y]of[[4,17],[11,14],[5,23],[12,21]])p.pts('#ffe24a',x,y-1,x-1,y,x+1,y,x,y+1);if(s===4)for(const[x,y,c]of[[4,15,1],[12,14,1],[3,21,1],[12,20,0],[5,25,1],[12,26,1],[8,18,1]])p.ball(x,y,2,2,c?R_.red:R_.org).set(x-1,y-1,'#ffd0b0')});
C5('cucumber',(p,s)=>{const top=[0,0,20,10,8][s];p.v_(3,top-1,33-top,RBr[3]).v_(13,top-1,33-top,RBr[2]).h_(3,top,11,RBr[4]);for(let y=top+5;y<30;y+=6)p.h_(3,y,11,'#d8d0b8');for(let y=29,i=0;y>top;y-=4,i++){const x=i%2?5:11;p.ball(x,y,3.2,2.6,i%2?RG:RGD).set(x,y,RG[1]).set(x-1,y-1,RG[4])}if(s===3)for(const[x,y]of[[8,14],[7,21],[11,25]])p.rect(x,y,2,2,'#ffe24a').set(x,y,'#fff3a0');if(s===4)for(const[x,y]of[[7,12],[11,17],[5,20],[9,24]])p.rect(x,y,2,7,RGD[3]).v_(x+1,y+1,6,RGD[1]).pts(RG2[4],x,y+1,x,y+3,x,y+5).set(x,y+7,'#ffe24a')});
C5('corn',(p,s)=>{const top=[0,0,17,5,3][s];p.rect(7,top+2,2,30-top,RG[2]).v_(7,top+2,29-top,RG[3]);for(let y=29,i=0;y>top+4;y-=4,i++){const d=i%2?-1:1;p.line(8,y,8+d*4,y-4,RG2[3]).line(8+d*4,y-4,8+d*7,y-1,RG[3]).line(8,y+1,8+d*4,y-3,RG[1])}if(s>2){for(let i=-2;i<=2;i++)p.line(8,top+4,8+i*2,top-1+Math.abs(i),R_.tan[3])}if(s===4){for(const[x,y]of[[10,13],[4,17]]){p.rect(x,y,3,7,R_.yel[3]).v_(x+2,y,7,R_.yel[1]).pts(R_.yel[4],x,y+1,x,y+3,x+1,y+2,x+1,y+4).rect(x,y+4,3,4,RG2[3]).v_(x+2,y+4,4,RG[1]).pts('#b0683a',x,y-1,x+1,y-2,x+2,y-1)}}},1);
C5('watermelon',(p,s)=>{const w=[0,0,9,15,15][s];p.line(2,30,14,29,RG[1]).line(3,28,12,27,RG[2]);for(let i=0;i<(s>2?6:3);i++){const x=2+i*w/6+1,y=28-(i%3)*2;p.ball(x,y,2.4,2,i%2?RG:RGD).set(x,y,RG[4])}if(s===3)p.pts('#ffe24a',5,25,6,24,6,26,7,25,11,26,12,25,12,27);if(s===4){p.ball(8.5,25.5,6.5,5.5,RG2);p.each((x,y,c)=>{if(!c)return;const a=(x-8.5)/6.5,b=(y-25.5)/5.5;if(a*a+b*b<1){const u=Math.abs(a)/Math.sqrt(Math.max(.05,1-b*b*.8));if((u>.2&&u<.42)||(u>.68&&u<.9))return RGD[x>9?0:1]}});p.pts(RBr[1],8,19,9,19,9,20)}});
C5('pepper',(p,s)=>{const h=[0,0,8,14,15][s];p.v_(8,31-h,h,RG[1]).line(8,24,4,31-h+2,RG[2]).line(8,24,12,31-h+1,RG[2]);for(const[x,y,d]of[[8,31-h,-4],[8,31-h,4],[4,20,-3],[12,19,3],[7,26,-5],[9,26,5],[8,22,4],[8,22,-4]])if(y<30&&y>30-h)leaf(p,x,y,d,-2,RGD,1.4);leaf(p,8,31-h,0,-3,RG,1.3);if(s===3)for(const[x,y]of[[5,21],[11,22],[8,18]])p.pts('#fff',x,y,x+1,y,x,y+1);if(s===4)for(const[x,y,c]of[[3,21,1],[6,23,1],[10,21,1],[12,24,1],[8,19,0]]){const R=c?R_.red:RG2;p.v_(x,y,5,R[3]).v_(x+1,y,4,R[1]).set(x,y+1,R[4]).set(x,y-1,RG[3])}});
C5('sunflower',(p,s)=>{const top=[0,0,18,7,6][s];p.rect(7,top,2,32-top,RG[2]).v_(7,top,32-top,RG[4]);for(let y=28,i=0;y>top+4;y-=5,i++)leaf(p,8,y,(i%2?-1:1)*6,-2,RG,2);if(s===3)p.ball(8,7,3,3,RG2);if(s===4){for(let i=0;i<12;i++){const a=i/12*TAU;p.ball(8+Math.cos(a)*4.6,7+Math.sin(a)*4.6,1.9,1.9,R_.yel)}p.ball(8,7,3.3,3.3,ramp('#7a4a2a')).pts('#c08a4a',7,6,9,6,8,8,7,8)}});
C5('cabbage',(p,s)=>{const w=[0,0,8,13,15][s],h=[0,0,6,10,13][s];const L=ramp('#8fcf5a');p.ball(8,31-h/2,w/2,h/2,L);for(const d of[-1,1]){p.line(8+d*w*.3,30,8+d*w*.42,31-h*.7,'#e8f4cc').line(8+d*2,30,8+d*2,31-h*.8,'#f4fae0')}for(let y=31-h;y<30;y+=2)p.set(8-w/2+1,y,L[4]).set(8+w/2-1,y,L[1]);if(s===4){p.ball(8,23,4.6,5.5,ramp('#d3ee8e'));p.line(8,19,7,28,'#fbfde8').line(6,20,5,26,L[2]).line(10,20,11,26,L[1]).h_(6,18,4,'#f4fae0')}});
C5('radish',(p,s)=>{const h=[0,0,7,12,13][s];for(const[d,k]of[[-6,.6],[6,.6],[-3.5,.95],[3.5,.95],[0,1]])if(s>2||d%2===0)leaf(p,8,30,d*(h/13),-h*k,RG,1.7);if(s===4)p.ball(8,29.5,4,3,R_.wht).h_(5,27,6,RG2[4]).h_(6,28,4,'#d5eca8')});
C5('sweetpotato',(p,s)=>{const w=[0,0,8,14,15][s];for(let i=0;i<(s===2?4:9);i++){const x=8-w/2+(i*37%w)+1,y=29-(i*5%7);p.pts(RGD[4],x-1,y-1,x+1,y-1).h_(x-1,y,3,RG[3]).set(x,y+1,RG[2]).set(x+1,y,RG[1]);p.set(x-2,y,RG[4]).set(x+2,y,RG[2])}p.line(2,30,13,28,'#8a4a6a').line(3,27,12,30,'#8a4a6a');if(s===4){p.ball(4,30,3,2,ramp('#c2476a')).ball(12,30,3,2,ramp('#c2476a'))}});
C5('pumpkin',(p,s)=>{const n=[0,0,3,6,6][s];p.line(2,30,14,28,RG[1]);for(let i=0;i<n;i++){const x=2+i*2.4,y=28-(i*3%7);p.ball(x,y,3,2.4,i%2?RG:RGD).set(x-1,y-1,RG[4]).set(x,y+1,RG[1])}if(s===3)for(const[x,y]of[[5,23],[11,25]])p.ball(x,y,2.2,2,R_.yel);if(s===4){p.ball(8.5,26,6.5,5,R_.org);p.v_(8,22,9,R_.org[1]).line(5,22,4,28,R_.org[2]).line(12,22,13,28,R_.org[1]).rect(8,19,2,3,RG[1]).set(7,19,RG[3]);p.pts(R_.org[4],6,23,6,24,3,25)}});
C5('peanut',(p,s)=>{const w=[0,0,7,12,13][s];for(let i=0;i<(s===2?4:9);i++){const x=8-w/2+(i*29%w)+1,y=29-(i*4%8);p.ball(x,y,1.8,1.4,i%2?RG2:RG)}if(s===3)for(const[x,y]of[[4,26],[11,25],[8,28]])p.rect(x,y,2,2,'#ffd23f').set(x,y,'#fff0a0');if(s===4)for(const[x,y]of[[3,30],[8,31],[12,30]])p.ball(x,y,2,1.4,R_.tan).ball(x+1.5,y-1,1.4,1.2,R_.tan)});
C5('cosmos',(p,s)=>{const h=[0,0,8,14,17][s];for(const[x,k,l]of[[4,.8,0],[8,1,1],[12,.86,2]]){p.line(8,30,x,31-h*k,RG[2]);for(let y=28;y>31-h*k+3;y-=3){const X=8+(x-8)*(30-y)/(h*k);p.pts(RG2[4],X-2,y-1,X+2,y-1,X-1,y,X+1,y)}if(s===3)p.rect(x,31-h*k-1,2,2,'#e87aa0');if(s===4){const Y=31-h*k,c=['#f7a8c4','#e8588a','#fff'][l],c2=['#e07aa0','#b83a68','#e4d0dc'][l];for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,1],[1,-1],[-1,1]])p.set(x+a,Y+b,(a+b)>0?c2:c);p.set(x,Y,'#f6cf45')}}});
C5('spinach',(p,s)=>{const h=[0,0,5,8,10][s];for(const[d,k]of[[-7,.5],[7,.5],[-4,.9],[4,.9],[0,1],[-6,.2],[6,.2]])if(s>2||Math.abs(d)<5)leaf(p,8,30,d*h/10,-h*k,RGD,2);if(s===4)p.pts('#e58aa0',7,30,8,30,9,30)});
C5('garlic',(p,s)=>{const h=[0,0,8,13,14][s];for(const[d,k]of[[-4,.8],[4,.8],[-2,1],[2,1],[0,1.1]])p.line(8,30,8+d,Math.round(30-h*k),RG[d<0?4:3]).line(9,30,9+d,Math.round(31-h*k),RG[1]);if(s===4){p.ball(8,29,3.4,2.8,R_.wht).line(8,27,8,31,'#d0b8d0').line(6,28,6,30,'#e0ccd8')}},1);
C5('scallion',(p,s)=>{const h=[0,0,9,14,17][s];for(const[x,d,k]of[[6,-2,.8],[8,0,1],[10,2,.9]]){p.line(x,30,x+d,Math.round(30-h*k),RG[3]).line(x+1,30,x+1+d,Math.round(31-h*k),RGD[1]);p.rect(x,27,2,4,'#f4f4e4').v_(x+1,27,4,'#cdd6b8')}},1);
C5('barley',(p,s)=>{const h=[0,0,8,14,15][s];const G=s===4?R_.gold:RG2;for(const[d,k]of[[-6,.75],[-3,.95],[0,1.05],[3,.9],[6,.8]]){const x=8+d,y=Math.round(31-h*k);p.line(8+d*.4,30,x,y,G[2]);if(s>2){p.rect(x,y-1,2,5,G[3]).v_(x+1,y,4,G[1]).pts(G[4],x,y-1,x,y+1,x-1,y-3,x+1,y-4,x+2,y-2)}}},1);
C5('waitflower',(p,s)=>{const h=[0,0,8,13,17][s],W=ramp('#ffd9a0',{l:'#ffffff'});p.v_(8,31-h,h,RG2[2]);for(let y=28;y>31-h+4;y-=4){leaf(p,8,y,-5,-2,RG2,1.4);leaf(p,8,y-1,5,-2,RG2,1.4)}if(s===3)p.ball(8,31-h,2.5,3,ramp('#f4a86a'));if(s===4){const Y=13;for(let i=0;i<7;i++){const a=i/7*TAU-1.57;p.ball(8+Math.cos(a)*4,Y+Math.sin(a)*4,2.6,2.6,W)}p.ball(8,Y,2.4,2.4,ramp('#f08a5a'))}});

// ---- 물건 16x16 ----
const ITEMART={};const I16=(k,f,o)=>{ITEMART[k]=()=>{const p=new Px(16,16);f(p);if(o!==0)p.outline(null,{k:.6});return p}};
I16('potato',p=>{p.ball(8,8.5,6,4.8,R_.tan);p.pts(R_.tan[1],5,7,9,6,11,9,7,11).pts(R_.tan[4],5,5,6,5)});
I16('lettuce',p=>{const L=ramp('#a6d85a');p.ball(8,8,6,6,L);p.line(8,14,5,3,L[4]).line(8,14,8,2,'#eaf8c0').line(8,14,12,4,L[4]);p.pts(L[1],3,8,5,10,11,10,13,7,6,6,10,7)});
I16('pea',p=>{p.poly([[2,11],[5,5],[12,2],[14,4],[12,9],[6,13],[3,13]],RG2[3]);p.line(3,12,13,4,RG[1]);for(const[x,y]of[[5,10],[8,8],[11,5]])p.ball(x,y,1.9,1.9,RG2);p.line(13,2,15,0,RG[2])});
I16('strawberry',p=>{p.poly([[3,5],[13,5],[13,8],[8,15],[3,8]],(x,y)=>R_.red[x>10?1:x>8?2:x<6&&y<8?4:3]);p.pts('#ffe08a',5,7,8,6,11,7,6,10,9,9,8,12).rect(4,3,9,2,RG[3]).pts(RG[3],3,5,6,5,9,5,12,5).v_(8,1,2,RG[2])});
I16('carrot',p=>{p.poly([[4,5],[11,5],[8.5,15],[7,15]],(x,y)=>R_.org[x>8?1:x<6?4:3]);p.pts(R_.org[1],5,8,6,8,8,11,7,7);p.line(7,4,4,0,RG[3]).line(8,4,8,0,RG2[4]).line(8,4,12,1,RG[2])});
I16('canola',p=>{p.line(8,15,8,6,RG[2]).line(8,12,4,8,RG[3]).line(8,12,12,8,RG[2]);for(const[x,y]of[[8,4],[4,7],[12,7],[6,3],[10,3],[8,7]])p.ball(x,y,2.2,2.2,R_.yel)});
I16('tomato',p=>{for(const[x,y]of[[5,10],[11,10],[8,6]])p.ball(x,y,3.6,3.6,R_.red);p.pts('#ffd0b0',3,9,9,9,6,5).line(8,3,10,1,RG[2]).pts(RG[3],7,3,9,3,4,7,11,7)});
I16('cucumber',p=>{p.line(3,12,12,3,RGD[3],4).line(5,14,14,5,RGD[1],2);p.pts(RG2[4],4,10,6,9,8,6,10,5,12,2).pts('#e8f4b0',7,10,10,8)});
I16('corn',p=>{p.ball(8,7,3.8,6.5,R_.yel);for(let y=2;y<12;y+=2)p.pts(R_.yel[1],6,y,8,y,10,y);p.poly([[3,6],[6,10],[7,15],[4,13]],RG2[3]).poly([[13,6],[10,10],[8,15],[12,13]],RG[2])});
I16('watermelon',p=>{p.poly([[1,5],[15,5],[13,11],[8,14],[3,11]],(x,y)=>{const d=Math.hypot(x-8,(y-4)*1.05);return d>8?RGD[2]:d>7?'#e8f6c8':R_.red[x>10?2:3]});p.pts('#3a2030',5,7,8,8,11,7,7,10,10,10)});
I16('pepper',p=>{p.line(5,4,11,13,R_.red[3],3).line(7,4,12,13,R_.red[1]).set(5,5,R_.red[4]).set(6,7,R_.red[4]).set(12,14,R_.red[2]).rect(4,2,3,2,RG[3]).line(4,2,3,0,RG[2])});
I16('sunflower',p=>{for(let i=0;i<12;i++){const a=i/12*TAU;p.ball(8+Math.cos(a)*4.8,7+Math.sin(a)*4.8,2,2,R_.yel)}p.ball(8,7,3.4,3.4,ramp('#7a4a2a')).pts('#c08a4a',7,6,9,6,8,8).v_(8,13,3,RG[2])});
I16('cabbage',p=>{const L=ramp('#a8dc6a');p.ball(8,8.5,5.5,6.5,L);p.line(8,15,8,4,'#fbfde8').line(7,15,5,4,L[4]).line(9,15,12,5,L[1]).rect(6,12,5,3,'#f8fbe8').pts(L[1],4,9,5,11,11,9)});
I16('radish',p=>{p.ball(8,10,4,5,R_.wht).h_(5,6,7,RG2[4]).h_(5,7,6,'#d5eca8').set(8,15,'#cfc6b8');leaf(p,8,6,-5,-4,RG,1.5);leaf(p,8,6,5,-4,RG,1.5);p.line(8,5,8,0,RG2[3])});
I16('sweetpotato',p=>{const R=ramp('#c2476a');p.poly([[1,9],[5,5],[11,5],[15,8],[11,12],[5,12]],(x,y)=>R[y<7?4:y>10?1:3]);p.pts(R[1],5,8,8,7,11,9,7,10)});
I16('pumpkin',p=>{p.ball(8,9.5,6.8,5,R_.org);p.v_(8,5,10,R_.org[1]).line(5,5,4,13,R_.org[2]).line(11,5,12,13,R_.org[1]).rect(7,1,3,4,RG[1]).set(7,1,RG[3])});
I16('peanut',p=>{p.ball(5.5,10,3.6,3.6,R_.tan).ball(10.5,5.5,3.4,3.4,R_.tan);p.pts(R_.tan[1],4,9,6,11,9,5,11,7,8,8,7,7)});
I16('cosmos',p=>{for(let i=0;i<8;i++){const a=i/8*TAU;p.ball(8+Math.cos(a)*4.3,6.5+Math.sin(a)*4.3,2,2,R_.pink)}p.ball(8,6.5,2,2,R_.yel).v_(8,12,4,RG[2])});
I16('spinach',p=>{for(const[a,b]of[[-6,-7],[6,-7],[0,-11],[-6,-2],[6,-2]])leaf(p,8,13,a,b,RGD,2);p.rect(7,12,3,3,'#e58aa0')});
I16('garlic',p=>{p.ball(8,10,5.4,4.8,R_.wht).line(8,5,8,14,'#c9b0c9').line(5,8,5,12,'#dccadc').line(11,8,11,12,'#b8a0b8').rect(7,1,2,5,R_.wht[2])});
I16('scallion',p=>{for(const d of[-3,0,3]){p.line(8,13,8+d,1,RG[3]).line(9,13,9+d,2,RG[1])}p.rect(7,9,3,6,'#f4f4e4').v_(9,9,6,'#cdd6b8').h_(6,9,5,'#e8b04a')});
I16('barley',p=>{for(const d of[-4,0,4]){p.line(8,15,8+d,6,R_.gold[2]);p.ball(8+d,5,1.6,3.6,R_.gold).pts(R_.gold[4],7+d,1,9+d,0)}p.h_(6,11,5,'#c04a3a')});
I16('waitflower',p=>{const W=ramp('#ffd9a0',{l:'#ffffff'});for(let i=0;i<7;i++){const a=i/7*TAU-1.57;p.ball(8+Math.cos(a)*4.2,7+Math.sin(a)*4.2,2.7,2.7,W)}p.ball(8,7,2.4,2.4,ramp('#f08a5a')).v_(8,13,3,RG[2])});
// 채집
I16('naengi',p=>{for(const[a,b]of[[-6,-3],[6,-3],[-5,-7],[5,-7],[0,-9],[-6,1],[6,1]])leaf(p,8,10,a,b,RG,1);p.line(8,11,8,15,'#efe6cc').line(8,13,6,15,'#d8c8a0')});
I16('ssuk',p=>{for(const[a,b]of[[-5,-3],[5,-3],[-4,-8],[4,-8],[0,-11]])leaf(p,8,13,a,b,ramp('#9ab88a'),1.6);p.v_(8,12,4,'#c8b8a0')});
I16('dandelion',p=>{p.v_(8,6,9,RG[2]);leaf(p,8,14,-6,-2,RG,1.2);leaf(p,8,14,6,-2,RG,1.2);p.ball(8,5,4.4,3.8,R_.yel).pts(R_.yel[4],6,3,8,2,10,3).pts(R_.yel[1],7,6,9,6)});
I16('raspberry',p=>{for(const[x,y]of[[6,7],[10,7],[8,6],[5,10],[8,9],[11,10],[7,12],[9,12],[8,14]])p.ball(x,y,2,2,R_.red).set(x-1,y-1,'#ffb0a0');p.h_(5,4,7,RG[3]).pts(RG[3],8,3,4,5,12,5)});
I16('chestnut',p=>{const R=ramp('#8a4a2a');p.poly([[8,1],[13,6],[14,11],[10,14],[5,14],[2,11],[3,6]],(x,y)=>y>10?R_.tan[2]:R[x>10?1:x<6?4:3])});
I16('mushroom',p=>{p.rect(6,8,5,6,R_.wht[3]).v_(10,8,6,R_.wht[1]);p.ball(8,6,6.5,4.5,ramp('#b06a40')).rect(2,8,13,1,'#e8d0b0')});
I16('pinecone',p=>{const R=RBr;p.ball(8,8.5,4.8,6,R);for(let y=3;y<14;y+=2)for(let x=4;x<13;x+=3)p.pts(R[0],x+(y%4>1?1:0),y).pts(R[4],x+1+(y%4>1?1:0),y-1)});
I16('camellia',p=>{for(let i=0;i<5;i++){const a=i/5*TAU-1.57;p.ball(8+Math.cos(a)*3.8,7+Math.sin(a)*3.8,3.3,3.3,R_.red)}p.ball(8,7,2.2,2.2,R_.yel);leaf(p,8,12,-6,1,RGD,1.4);leaf(p,8,12,6,1,RGD,1.4)});
I16('ginkgo',p=>{p.poly([[8,12],[1,6],[4,2],[8,4],[12,2],[15,6]],(x,y)=>R_.yel[(x+y)%4===0?2:3]).line(8,12,9,15,R_.yel[1])});
// 물고기
const fish=(p,B,o)=>{o=o||{};const L=o.l||5.5,H=o.h||2.8;p.ball(7,8,L,H,B);p.poly([[7+L-1.5,8],[15,4.5],[14,8],[15,11.5]],B[2]);p.ell(7,8+H*.55,L*.75,H*.45,o.belly||'#f4efe0');p.rect(3,6,2,2,'#fff').set(3,7,'#2c1a2a');if(o.fin)p.poly([[5,8-H+.5],[8,8-H-2.5],[10,8-H+1]],o.fin);if(o.f)o.f(p)};
I16('pirami',p=>fish(p,ramp('#8fb8c8'),{h:2.6,fin:'#e08a5a',f:p=>p.pts('#e0785a',6,8,8,7,10,8).pts('#5fb0a0',7,7,9,8)}));
I16('beodeulchi',p=>fish(p,ramp('#a8905a'),{h:2.4,fin:'#8a7040',f:p=>p.h_(5,8,7,'#5a4630')}));
I16('mikkuri',p=>{const R=ramp('#8a7a4a');p.line(2,6,6,9,R[3],3).line(6,9,10,7,R[3],3).line(10,7,14,10,R[2],2).pts(R[1],5,8,7,10,9,8,11,8,13,10).set(2,5,'#2c1a2a').pts(R[1],1,8,2,9)});
I16('bungeo',p=>fish(p,ramp('#b0a060'),{h:4.2,fin:'#8a7a42',f:p=>p.pts('#7a6a3a',6,6,8,7,10,6,7,9,9,9)}));
I16('gaksi',p=>fish(p,ramp('#6fa8c8'),{h:3.8,l:5,fin:'#e8586a',belly:'#f4a0b0',f:p=>p.h_(7,8,5,'#3fc0c8')}));
I16('chamge',p=>{const R=ramp('#8a6a3a');p.ball(8,9,5,3.6,R).pts('#2c1a2a',6,5,10,5).pts(R[3],6,6,10,6);for(const s of[-1,1]){p.ball(8+s*6,5,2,2,R).line(8+s*4,11,8+s*7,14,R[1]).line(8+s*3,12,8+s*5,15,R[1])}});
I16('daseulgi',p=>{const R=ramp('#5a5a42');p.poly([[13,2],[14,4],[8,13],[3,14],[2,10],[6,6]],(x,y)=>R[(x+y)%4===0?1:(x-y>4)?2:3]).ell(4.5,12,2,1.6,'#d8c8a0')});
I16('megi',p=>{const R=ramp('#5a6458');p.ball(6,8,5,3.4,R).line(8,8,14,9,R[2],3).line(2,8,0,11,R[1]).line(3,10,2,13,R[1]).set(3,6,'#ffe24a').set(4,6,'#2c1a2a').ell(6,10,4,1.2,'#d8d8c0')});
I16('bingeo',p=>fish(p,ramp('#c8dce8',{l:'#ffffff'}),{h:2,fin:'#a8c0d0',f:p=>p.h_(5,8,7,'#9fd0f0')}));
// 곤충
const bfly=(p,W,T)=>{p.ball(4.5,5.5,3.8,3.6,W).ball(11.5,5.5,3.8,3.6,W).ball(5.5,11,2.8,2.8,W).ball(10.5,11,2.8,2.8,W).rect(7,4,2,9,'#3a2a30').pts('#3a2a30',6,2,9,2,7,3,8,3);if(T)T(p)};
I16('whitebfly',p=>bfly(p,R_.wht,p=>p.pts('#5a4a5a',2,3,3,3,13,3,12,3,4,6,11,6)));
I16('tigerbfly',p=>bfly(p,R_.yel,p=>{p.pts('#2c1a2a',2,3,3,4,4,5,5,6,3,7,13,3,12,4,11,5,10,6,12,7,4,3,11,3).pts('#e2553f',5,12,10,12).pts('#4f9ad0',4,11,11,11)}));
I16('ladybug',p=>{p.ball(8,9,5.4,4.8,R_.red).v_(8,5,9,'#2c1a2a').pts('#2c1a2a',5,8,6,8,5,11,10,8,11,8,11,11).rect(6,3,5,2,'#2c1a2a').pts('#fff',6,3,10,3)});
I16('dragonfly',p=>{p.line(8,4,8,14,'#d8402a',2);p.pts('#8a2a1a',8,8,8,11,8,13);for(const s of[-1,1]){p.poly([[8,5],[8+s*7,2],[8+s*7,5]],'#cfe8f4').poly([[8,7],[8+s*6,8],[8+s*6,10]],'#b0d4e8')}p.ball(8,3,2,1.7,ramp('#a83a5a'))});
I16('beetle',p=>{const R=ramp('#6a3a2a');p.ball(8,10,4.6,4.8,R).v_(8,8,7,R[0]).ball(8,6,3,2,R).line(8,5,8,1,R[2]).pts(R[2],6,0,7,1,9,1,10,0).line(4,9,1,7,R[1]).line(12,9,15,7,R[1]).line(4,12,2,14,R[1]).line(12,12,14,14,R[1])});
I16('cicada',p=>{const R=ramp('#5a6a4a');p.ball(8,6,3.6,3.6,R).poly([[6,6],[2,14],[6,13],[8,9]],'#c8dce0').poly([[10,6],[14,14],[10,13],[8,9]],'#a8c4cc').rect(7,8,3,6,R[1]).pts('#e2553f',5,4,11,4)});
I16('firefly',p=>{p.ball(8,6,3,4,R_.dk).rect(6,2,5,2,'#c8503a').ball(8,11,3,3,ramp('#e8f45a',{l:'#ffffff'}))});
I16('mantis',p=>{const G=RG2;p.line(9,14,6,7,G[3],3).line(6,7,8,3,G[3],2).poly([[5,1],[11,1],[8,5]],G[4]).pts('#2c1a2a',5,1,10,1).line(6,7,2,5,G[2]).line(2,5,3,9,G[2]).line(8,8,12,6,G[2]).line(12,6,12,10,G[2]).line(9,12,13,15,G[1]).line(8,12,5,15,G[1])});
I16('cricket',p=>{const R=ramp('#7a5236');p.ball(8,9,5,3,R).ball(3,8,2.2,2.2,R).line(9,9,12,4,R[2]).line(12,4,14,13,R[1]).line(2,6,0,2,R[1]).line(3,6,4,1,R[1]).line(6,11,5,14,R[1])});
// 재료, 물건
I16('wood',p=>{p.line(2,11,12,5,RBr[3],4).line(3,13,13,7,RBr[1],2).ball(13,6,2,2.6,R_.tan).set(13,6,RBr[2]).pts(RBr[4],4,9,7,7).line(7,7,6,3,RBr[2],2)});
I16('stone',p=>{p.poly([[2,10],[5,4],[10,3],[14,8],[12,13],[5,13]],(x,y)=>R_.stone[y<6?4:x>10?1:y>10?1:3]).line(7,6,9,9,R_.stone[2])});
I16('fiber',p=>{for(const d of[-5,-3,-1,1,3,5])p.line(8,14,8+d,3+Math.abs(d)/2,d<0?RG[3]:RG[2]);p.h_(5,10,7,R_.tan[3]).h_(5,11,7,R_.tan[1])});
I16('compost',p=>{p.poly([[2,14],[3,7],[5,5],[11,5],[13,7],[14,14]],(x,y)=>R_.tan[x>10?1:x<5?4:3]).rect(5,3,7,2,'#c04a3a').ball(8,10,3,2.5,REarth).pts(RG2[4],8,8,7,7,9,7)});
I16('leaf',p=>{leaf(p,3,13,9,-9,R_.org,3);p.line(2,14,11,5,R_.org[1])});
I16('egg',p=>p.ball(8,8.5,4.4,5.6,ramp('#f4dcc0',{l:'#ffffff'})));
I16('honey',p=>{p.rect(4,5,9,9,R_.gold[3]).v_(12,5,9,R_.gold[1]).v_(4,5,9,R_.gold[4]).rect(5,2,7,3,'#f4efe0').h_(5,4,7,'#c8b8a0').rect(5,8,6,4,'#fff4d0').pts('#c98a30',7,9,8,10,9,9)});
I16('acorn',p=>{p.ball(8,10,4.2,4.8,ramp('#c98a4a')).ball(8,5.5,5,2.6,ramp('#8a5a3a')).v_(8,1,2,'#6a4030').pts('#6a4030',6,5,9,6,11,5)});
I16('page',p=>{p.poly([[3,2],[12,1],[13,14],[4,15]],(x,y)=>y%3===0&&x>4&&x<12?'#b8a890':'#f8ecd0').pts('#e8d8b0',12,2,12,3).poly([[10,1],[13,1],[13,4]],'#d8c498')});
I16('jar',p=>{p.rect(4,5,9,10,'#cfe8ec').v_(12,5,10,'#9fc4cc').rect(5,2,7,3,RBr[3]).h_(5,4,7,RBr[1]).rect(5,10,7,4,'#ffd9a0').pts('#c98a4a',6,11,8,12,10,11,7,13,9,10).v_(5,6,3,'#fff')});
I16('sprinkler',p=>{p.rect(3,12,11,2,R_.sil[1]).rect(7,6,3,6,R_.sil[3]).v_(9,6,6,R_.sil[1]).ball(8.5,5,3.5,2.4,R_.blue).pts('#bfe8f8',2,4,1,6,14,4,15,6,4,2,13,2)});
I16('scarecrow',p=>{p.v_(8,8,8,RBr[2]).h_(2,8,13,RBr[3]).rect(5,7,7,5,R_.red[3]).v_(8,7,5,R_.red[1]).ball(8,4.5,3,2.8,R_.tan).rect(4,2,9,1,R_.gold[2]).rect(6,0,5,2,R_.gold[3]).pts('#2c1a2a',7,4,9,4)});
I16('beehive',p=>{for(let i=0;i<3;i++)p.rect(3,3+i*4,11,3,R_.gold[3]).h_(3,5+i*4,11,R_.gold[1]).v_(13,3+i*4,3,R_.gold[1]);p.rect(2,1,13,2,RBr[2]).rect(7,12,3,2,'#3a2030').rect(4,14,2,2,RBr[1]).rect(11,14,2,2,RBr[1])});
I16('composter',p=>{p.rect(2,3,13,12,RBr[3]);for(let y=5;y<15;y+=3)p.h_(2,y,13,RBr[1]);p.v_(2,3,12,RBr[4]).v_(14,3,12,RBr[1]).ball(8,4,5,2,REarth).pts(RG2[4],6,3,9,2,11,4)});
I16('chest',p=>{p.rect(1,5,14,10,RBr[3]).rect(1,3,14,4,RBr[4]).h_(1,7,14,RBr[0]).h_(1,14,14,RBr[1]).rect(7,6,3,4,R_.gold[3]).set(8,8,'#3a2030').v_(3,3,12,R_.gold[2]).v_(12,3,12,R_.gold[1])});
I16('bench',p=>{p.rect(1,4,14,2,RBr[4]).rect(1,7,14,2,RBr[3]).rect(1,10,14,2,RBr[2]).rect(2,12,2,3,R_.dk[2]).rect(12,12,2,3,R_.dk[2])});
I16('lantern',p=>{p.v_(8,0,3,'#3a2030').rect(5,3,7,2,R_.dk[2]).rect(5,5,7,7,'#ffd86a').rect(7,6,3,5,'#fff6c8').v_(5,5,7,R_.dk[2]).v_(11,5,7,R_.dk[1]).rect(4,12,9,2,R_.dk[2])});
I16('flowerpot',p=>{p.poly([[3,9],[13,9],[11,15],[5,15]],(x,y)=>ramp('#c8643c')[x>9?1:3]).h_(2,9,12,ramp('#c8643c')[4]);for(const[x,y,R]of[[5,5,R_.pink],[11,5,R_.yel],[8,3,R_.red]])p.ball(x,y,2.4,2.4,R).set(x,y,'#fff');p.v_(8,6,3,RG[2])});
I16('fence',p=>{p.rect(3,2,3,13,RBr[3]).rect(10,2,3,13,RBr[3]).v_(5,2,13,RBr[1]).v_(12,2,13,RBr[1]).rect(0,5,16,2,RBr[4]).rect(0,10,16,2,RBr[2])});
I16('path',p=>{for(const[x,y,w,h]of[[1,1,6,5],[8,1,7,6],[1,7,7,7],[9,8,6,6]])p.rect(x,y,w,h,R_.stone[3]).h_(x,y,w,R_.stone[4]).h_(x,y+h-1,w,R_.stone[1])});
// 도구
const hd=(p)=>p.line(3,14,11,5,RBr[3],2).line(4,15,12,6,RBr[1]);
I16('t_hoe',p=>{hd(p);p.poly([[8,2],[13,2],[15,8],[12,8],[11,5],[8,5]],(x,y)=>R_.sil[x>12?1:y<4?4:3])});
I16('t_can',p=>{p.rect(4,6,8,8,R_.blue[3]).v_(11,6,8,R_.blue[1]).v_(4,6,8,R_.blue[4]).h_(4,13,8,R_.blue[1]).line(11,10,14,5,R_.blue[2],2).rect(13,3,3,2,R_.sil[3]).rect(5,3,6,1,R_.blue[2]).v_(5,3,3,R_.blue[2]).v_(10,3,3,R_.blue[2]).line(3,7,1,9,R_.blue[2]).line(1,9,3,12,R_.blue[2])});
I16('t_sickle',p=>{p.line(3,14,7,10,RBr[3],2).set(4,15,RBr[1]);p.each((x,y)=>{const d=Math.hypot(x-7,y-7);if(d<7&&d>4.2&&!(x<8&&y>5))return R_.sil[d>6?4:d>5?3:1]})});
I16('t_axe',p=>{hd(p);p.poly([[7,3],[12,1],[14,3],[15,9],[11,8]],(x,y)=>R_.sil[x>12?4:y<4?3:2])});
I16('t_pick',p=>{hd(p);p.each((x,y)=>{const d=Math.hypot(x-4,y-13);if(d>10&&d<13&&x>4&&y<13)return R_.sil[d>12?4:d>11?3:1]})});
I16('t_net',p=>{p.line(1,15,7,9,RBr[3],2);p.poly([[7,2],[15,2],[15,6],[11,14],[8,12],[6,7]],(x,y)=>(x+y)%2?'#eafaff':'#a8d4e6');p.ell(11,3.5,5,2.6,(x,y,a,b)=>a*a+b*b>.45?'#e8a03a':(x+y)%2?'#f4fbff':'#bfe0ee')});
I16('t_rod',p=>{p.line(2,14,12,2,RBr[3]).line(3,14,12,3,RBr[1]).rect(2,12,3,3,RBr[2]).line(12,2,14,10,'#e8f0f4').ball(14,11,1.6,1.8,R_.red)});
I16('t_lens',p=>{p.line(3,14,7,10,RBr[2],3);p.ell(10,6,5.4,5.4,(x,y,a,b)=>a*a+b*b>.62?R_.gold[a+b>0?1:4]:a+b<-.5?'#ffffff':'#bfe4ee')});
// 씨앗 봉투
function seedPacket(k){const p=new Px(16,16);p.rect(3,1,11,14,'#f6ead0').v_(13,1,14,'#d8c49c').h_(3,14,11,'#d8c49c').rect(3,1,11,3,CROPS&&CROPS[k]?SEASONC[CROPS[k].s[0]]:'#7cc24a').h_(3,2,11,'#ffffff55');const s=ITEMART[k]();for(let y=0;y<16;y+=2)for(let x=0;x<16;x+=2){const c=s.get(x,y)||s.get(x+1,y+1);if(c&&s.get(x+1,y)|0)p.set(4+x/2+.5|0,5+y/2,c)}p.outline(null,{k:.6});return p}
const SEASONC=['#7cc24a','#f0a23a','#d8663a','#7fb2d8'];
// 요리
const bowl=(p,c,top)=>{p.ell(8,8,7,3.4,'#f4efe6').ell(8,7.6,5.8,2.6,c);top&&top(p);p.each((x,y,v)=>{if(!v&&y>8&&y<15){const w=7-(y-8)*.62;if(Math.abs(x+.5-8)<w)return y>12?'#b8c4d4':x>10?'#c8d2de':'#f4f6fa'}});p.h_(4,11,8,'#5f8fc0')};
const plate=(p,f)=>{p.ell(8,10,7.5,4.5,'#d4dae4').ell(8,9.4,7,4,'#fbfbf8');f(p)};
I16('d_salad',p=>bowl(p,'#8fcf4a',p=>{p.pts('#d8f090',4,7,7,6,10,8,12,7).ball(6,7,1.4,1.2,R_.red).ball(10,6,1.4,1.2,R_.red).pts('#f08a34',8,8,9,8)}));
I16('d_gamjajeon',p=>plate(p,p=>{p.ell(8,9,5.5,3,'#e8b04a').ell(8,8.6,4.6,2.3,'#f8dc8a').pts('#5cae3f',6,8,9,9,10,7).pts('#c8842a',5,10,11,10)}));
I16('d_bibim',p=>bowl(p,'#f8f4ea',p=>{p.rect(3,6,3,2,'#8fcf4a').rect(10,6,3,2,'#f08a34').rect(5,8,3,2,'#6a4030').rect(9,8,3,2,'#c8e07a').ball(8,7,2,1.5,['#fff','#fff']).set(8,7,'#f8b82a').set(7,7,'#f8b82a')}));
I16('d_corn',p=>plate(p,p=>{p.line(4,11,11,6,R_.yel[3],4);p.pts(R_.yel[1],5,10,7,9,9,7,10,8,7,11).pts('#8a5a2a',6,9,9,8)}));
I16('d_hwachae',p=>bowl(p,'#f27a8a',p=>{p.rect(5,6,2,2,'#e2483a').rect(9,7,2,2,'#e2483a').rect(7,8,2,2,'#cfeaf4').set(11,6,'#fff').ball(4,8,1,1,['#5cae3f'])}));
I16('d_kimchi',p=>plate(p,p=>{p.rect(4,6,8,5,'#d8432a').pts('#f4c0a0',5,7,8,6,10,8).h_(4,9,8,'#f0e8c0').h_(4,11,8,'#a82a1a').pts('#8fcf4a',4,6,7,8,11,7)}));
I16('d_goguma',p=>plate(p,p=>{p.ball(8,8.5,5,2.8,ramp('#a83a5a')).ell(8,8,3.4,1.6,'#f8d050')}));
I16('d_hobakjuk',p=>bowl(p,'#f4a83a',p=>p.pts('#fff4d0',7,7,8,7,9,8).pts('#5cae3f',6,6,10,7)));
I16('d_miyeok',p=>bowl(p,'#c89a5a',p=>p.pts('#3f8f4a',5,7,6,7,9,8,10,6,11,7,7,6).rect(7,8,2,1,'#fff')));
I16('d_eggroll',p=>plate(p,p=>{for(const x of[4,7,10])p.ball(x+.5,8.5,2,2.4,R_.yel).pts('#f08a34',x,8).pts('#5cae3f',x+1,9)}));
I16('d_jam',p=>{p.rect(4,5,9,9,'#c8303a').v_(12,5,9,'#8a1e2e').v_(4,5,9,'#f0606a').rect(4,2,9,3,'#f4d8d8').rect(6,8,5,3,'#fff4e0').set(8,9,'#e2483a')});
I16('d_popcorn',p=>{p.poly([[3,7],[13,7],[11,15],[5,15]],(x,y)=>(x>>1)%2?'#fff':'#e2483a');for(const[x,y]of[[4,6],[7,5],[10,6],[12,6],[6,3],[9,3]])p.ball(x,y,2,1.8,ramp('#fbeec0',{l:'#ffffff'}))});
I16('d_ssuktteok',p=>plate(p,p=>{for(const[x,y]of[[5,9],[10,9],[8,6]])p.ball(x,y,2.6,2.2,ramp('#5f8a4a')).set(x,y-1,'#d8c890')}));
I16('d_boribap',p=>bowl(p,'#e8dcc0',p=>p.pts('#b08a5a',5,7,7,6,9,8,11,7,6,8,10,6)));
I16('d_chueo',p=>bowl(p,'#8a5a30',p=>p.pts('#5cae3f',5,7,8,6,10,8).pts('#e2483a',7,8,11,7).pts('#e8d0a0',6,6)));
I16('d_kimbap',p=>plate(p,p=>{for(const x of[3,7,11])p.ball(x+.5,8.5,2.3,2.4,['#24342a','#24342a']).ball(x+.5,8.5,1.6,1.7,['#fff','#fff']).set(x,8,'#f08a34').set(x+1,8,'#5cae3f').set(x,9,'#f6cf45')}));
I16('friend',p=>{p.rect(2,4,13,10,'#f8f0e0').v_(14,4,10,'#d8c8a8').h_(2,13,13,'#d8c8a8').line(2,4,8,9,'#c8b490').line(14,4,8,9,'#c8b490').ball(8,9,2.2,2.2,R_.red)});
function heartPx(full){const p=new Px(9,8),R=R_.red;p.map(0,0,['.22.22...','2332332..','2433332..','2333332..','.23332...','..232....','...2.....'],full?{2:'#6a1a2a',3:'#e8485a',4:'#ffb0b0'}:{2:'#8a6a50',3:'#d8bc90',4:'#e8d0a8'});return p}

// ---- 방 꾸미기 ----
const RUGC={rug:['#d8604a','#f6cf6a','#fff0c8'],rug_b:['#4a7ab8','#a8d8e8','#f4f8f0']};
// 러그는 이어 놓으면 하나로 이어진다 (이웃 비트: 1 위, 2 오른쪽, 4 아래, 8 왼쪽)
const RUGS={};const rugTile=(k,m)=>RUGS[k+m]||(RUGS[k+m]=px(16,16,p=>{const[a,b,c]=RUGC[k],R=ramp(a);p.rect(0,0,16,16,a);for(let y=0;y<16;y++)for(let x=0;x<16;x++)if((x+y*2)%5===0)p.set(x,y,mix(a,'#fff3c0',.12));p.poly([[8,3],[13,8],[8,13],[3,8]],b).poly([[8,6],[10,8],[8,10],[6,8]],c);p.pts(b,0,0,15,0,0,15,15,15,1,0,0,1,14,0,15,1,0,14,1,15,15,14,14,15);
 if(!(m&1))p.rect(0,0,16,1,R[1]).rect(0,1,16,2,b).h_(0,3,16,R[2]);if(!(m&4))p.rect(0,12,16,1,R[2]).rect(0,13,16,2,b).rect(0,15,16,1,R[0]);if(!(m&8))p.rect(0,0,1,16,R[1]).rect(1,m&1?0:1,1,m&4?16:14,c);if(!(m&2))p.rect(15,0,1,16,R[1]).rect(14,m&1?0:1,1,m&4?16:14,c)}).cv());
for(const k in RUGC)I16(k,p=>{const[a,b,c]=RUGC[k],R=ramp(a);p.poly([[3,4],[15,4],[13,13],[1,13]],a).poly([[8,5],[12,8],[8,12],[4,8]],b).poly([[8,7],[10,8],[8,10],[6,8]],c).h_(3,4,12,R[4]).h_(1,12,12,b);for(let i=1;i<13;i+=2)p.set(i,13,c)});
const DECOART={};
const BKC=['#d8564a','#e8a83c','#5a9a5a','#4a80c0','#9a6ab8','#e88aa0','#f0e0b8','#4a9a9a'];
DECOART.bookcase=px(16,30,p=>{p.rect(0,0,16,30,RBr[2]).rect(0,0,16,2,RBr[4]).v_(0,0,30,RBr[3]).v_(15,0,30,RBr[1]);const r=mulberry(5);for(let s=0;s<3;s++){const y=3+s*8;p.rect(1,y,14,7,RBr[0]).h_(1,y+7,14,RBr[4]);let x=2;while(x<13){const w=r()<.4?1:2,h=4+(r()*3|0),c=BKC[r()*8|0];if(s===1&&x>7&&x<11){p.ball(9.5,y+4,2,2.4,R_.blue);x=12;continue}p.rect(x,y+7-h,w,h,c).set(x,y+8-h,mix(c,'#fff',.5));x+=w+(r()<.2?1:0)}}p.rect(1,27,14,2,RBr[1]).rect(7,27,2,1,'#f0c050')}).outline(null,{k:.6});
DECOART.floorlamp=px(16,30,p=>{p.poly([[5,1],[11,1],[14,10],[2,10]],(x,y)=>x<6?'#fff2c0':x<11?'#ffdf8a':'#eebb62').h_(2,9,12,'#d8964a').v_(8,10,17,RBr[2]).v_(7,10,17,RBr[4]).pts('#f0c050',11,11,11,12,11,13).ball(8,27.5,5,2,RBr)}).outline(null,{k:.6});
DECOART.aquarium=px(16,24,p=>{p.rect(1,14,14,9,RBr[2]).h_(1,14,14,RBr[4]).v_(8,16,7,RBr[1]).pts('#f0c050',6,18,10,18).rect(1,2,14,12,'#5ab8d8').rect(1,2,14,2,'#c8f0f4').rect(1,11,14,3,'#e8d09a').pts('#c8a868',3,12,7,11,11,13).v_(3,6,5,'#3a9a5a').v_(4,8,3,'#5ac070').v_(12,7,4,'#3a9a5a').v_(13,5,2,'#ffffff').rect(0,1,16,1,'#5a5a6a')}).outline(null,{k:.6});
DECOART.floral=px(16,26,p=>{p.poly([[4,16],[12,16],[11,25],[5,25]],(x)=>x<7?'#f4f0e4':x<10?'#dcd6cc':'#b8b0b0').h_(4,17,8,'#6a98c8').v_(8,8,8,RG[2]).v_(5,10,6,RG[2]).v_(11,10,6,RG[1]);leaf(p,8,14,-6,-2,RG2,1.4);leaf(p,8,13,6,-3,RG2,1.4);for(const[x,y,q]of[[8,5,4],[4,9,3],[12,9,3]]){for(let i=0;i<8;i++)p.ball(x+Math.cos(i*.785)*q*.75,y+Math.sin(i*.785)*q*.75,1.3,1.3,R_.yel);p.ball(x,y,q*.45,q*.45,RBr)}}).outline(null,{k:.6});
I16('bookcase',p=>{p.rect(2,1,12,14,RBr[2]).h_(2,1,12,RBr[4]);for(const y of[3,9]){p.rect(3,y,10,5,RBr[0]);for(let i=0;i<5;i++)p.rect(3+i*2,y+(i*3%2),2,5-(i*3%2),BKC[(i+y)%8])}});
I16('floorlamp',p=>{p.poly([[5,1],[11,1],[13,7],[3,7]],'#ffdf8a').h_(3,6,10,'#d8964a').v_(8,7,7,RBr[3]).rect(5,13,7,2,RBr[2])});
I16('aquarium',p=>{p.rect(1,3,14,10,'#5ab8d8').rect(1,3,14,2,'#c8f0f4').rect(1,11,14,2,'#e8d09a').v_(3,7,4,'#3a9a5a').ball(9,8,2.4,1.6,R_.org).pts('#e2483a',12,7,12,9).rect(1,13,14,2,RBr[2])});
I16('floral',p=>{p.poly([[5,9],[11,9],[10,15],[6,15]],'#e8e2d8').h_(5,10,6,'#6a98c8');for(let i=0;i<8;i++)p.ball(8+Math.cos(i*.785)*3,5+Math.sin(i*.785)*3,1.4,1.4,R_.yel);p.ball(8,5,2,2,RBr)});
I16('teddy',p=>{const B=ramp('#c88a54');p.ball(4,3,2,2,B).ball(12,3,2,2,B).ball(8,11.5,4.6,3.8,B).ball(3.4,11,1.8,2.2,B).ball(12.6,11,1.8,2.2,B).ball(5,14,2,1.7,B).ball(11,14,2,1.7,B).ball(8,5.5,4.6,4,B);p.ball(8,7,2,1.4,ramp('#f4dcb0')).pts('#2a1a20',6,5,10,5,8,6).pts('#e8605a',6,9,7,10,8,10,9,10,10,9,7,9,9,9)});
I16('globe',p=>{p.ball(8,6.5,5,5,ramp('#4aa0d8'));p.pts('#6ac05a',6,4,7,4,5,5,6,5,7,5,6,6,9,7,10,7,9,8,10,8,10,9,7,9).pts('#3a8a4a',7,6,11,8);p.line(12,1,14,6,'#c89a3c').line(14,6,12,11,'#c89a3c').v_(8,12,2,RBr[2]).rect(5,14,7,1,RBr[3])});
I16('cactus',p=>{const C=ramp('#5aa85a');p.ball(8,6,2.6,5,C).ball(4,6,1.4,2,C).ball(12,5,1.4,2,C).rect(4,7,3,1,C[2]).rect(10,6,3,1,C[1]).ball(8,1.6,1.6,1.4,R_.pink).pts('#f4fbd8',7,4,9,5,7,7,8,9);p.poly([[4,10],[12,10],[11,15],[5,15]],x=>ramp('#d8784a')[x>9?1:3]).h_(4,10,8,ramp('#d8784a')[4])});
I16('radio',p=>{p.line(11,4,14,0,'#8a8a9a').rect(1,4,14,10,'#d8564a').h_(1,4,14,'#f08a70').h_(1,13,14,'#8a2a3a').ball(5,9,3.2,3.2,ramp('#6a5a5a')).set(5,9,'#e8d8b8').rect(9,6,5,3,'#fff0b8').v_(11,6,3,'#e2483a').pts('#f6cf45',10,11,12,11)});
I16('teatable',p=>{p.poly([[2,6],[14,6],[15,10],[1,10]],RBr[3]).h_(2,6,12,RBr[4]).rect(1,10,14,2,RBr[1]).rect(2,12,2,3,RBr[1]).rect(12,12,2,3,RBr[1]);p.ball(6,6,2.6,2.2,ramp('#e8f0e8')).pts('#e8f0e8',9,5,10,4).set(6,3,'#8ab8a8').rect(11,7,2,2,'#f4f8f0').set(11,7,'#a8c860').set(12,7,'#a8c860')});
