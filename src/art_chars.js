// ===== 사람 도트 (16x32, 네 방향, 걷기 4장 + 도구 쓰기) =====
const SKIN={a:['#8a4a3c','#c97d5c','#eda983','#fbcfa6','#ffe6c8'],b:['#7a3f30','#b96b48','#dc9468','#f0b88a','#fcd6ae'],c:['#6b3428','#a05a3c','#c98259','#e2a679','#f3c79c'],d:['#8c4f49','#d08a74','#f2b89b','#ffdcc0','#fff0de']};
// 얼굴 앞/옆. s 피부 d 그늘 e 눈 w 흰자 m 입 b 볼 n 코
const FACE_F=['..ssssssss..','.ssssssssss.','.ssssssssss.','.ssesssess..','.swesssews..','.swesssews..','.bsssddsssb.','..sssmmsss..','...dddddd...'];
function drawFace(p,dir,y,sk,o){const S=SKIN[sk];const eye=o.eye||'#3a2233',iris=o.iris||'#5a3a3a';
  if(dir===0){ // 앞
    p.rect(3,y,10,7,S[3]).rect(4,y+7,8,1,S[3]).rect(5,y+8,6,1,S[2]);p.v_(3,y+2,4,S[2]).v_(12,y+2,4,S[2]);p.set(4,y+7,S[2]).set(11,y+7,S[2]);
    p.set(2,y+3,S[3]).set(2,y+4,S[2]).set(13,y+3,S[3]).set(13,y+4,S[2]); // 귀
    const t=o.eyeT||'n';
    if(t==='n'){p.v_(5,y+3,3,eye).v_(10,y+3,3,eye);p.set(6,y+4,'#fff').set(9,y+4,'#fff').set(6,y+3,iris).set(9,y+3,iris).set(6,y+5,iris).set(9,y+5,iris)}
    if(t==='big'){p.rect(5,y+2,2,4,eye).rect(9,y+2,2,4,eye);p.set(5,y+3,'#fff').set(9,y+3,'#fff').set(6,y+5,iris).set(10,y+5,iris)}
    if(t==='smile'){p.pts(eye,4,y+5,5,y+4,6,y+5, 9,y+5,10,y+4,11,y+5)}
    if(t==='sleepy'){p.h_(5,y+4,2,eye).h_(9,y+4,2,eye).set(5,y+5,'#fff').set(6,y+5,eye).set(9,y+5,eye).set(10,y+5,'#fff')}
    if(t==='sharp'){p.pts(eye,5,y+4,5,y+5,10,y+4,10,y+5,6,y+3,9,y+3,4,y+3,11,y+3).set(6,y+4,'#fff').set(9,y+4,'#fff').set(6,y+5,iris).set(9,y+5,iris)}
    if(t==='old'){p.pts(eye,5,y+4,6,y+4,9,y+4,10,y+4).pts(S[2],5,y+6,10,y+6,4,y+5,11,y+5)}
    if(o.blush!==0){p.set(4,y+6,o.blush||'#f2937f').set(11,y+6,o.blush||'#f2937f')}
    if(o.brow){p.h_(5,y+1,2,o.brow).h_(9,y+1,2,o.brow)}
    p.set(7,y+7,o.mouth||'#b5524a').set(8,y+7,o.mouth||'#b5524a');
    if(o.freck)p.pts('#d08a62',4,y+5,7,y+5,8,y+6,11,y+5);
    if(o.beard){const b=o.beard;p.rect(5,y+6,6,1,b[3]).rect(4,y+7,8,2,b[3]).rect(5,y+9,6,1,b[2]).set(7,y+7,'#a5564a').set(8,y+7,'#a5564a').set(4,y+6,b[2]).set(11,y+6,b[2])}
    if(o.glass){const g=o.glass;p.h_(4,y+2,3,g).h_(9,y+2,3,g).h_(4,y+6,3,g).h_(9,y+6,3,g).v_(3,y+3,3,g).v_(12,y+3,3,g).v_(7,y+3,2,g).v_(8,y+3,2,g)}
  }else if(dir===2){ // 뒤
    p.rect(3,y,10,8,S[2]).rect(5,y+8,6,1,S[1]);p.set(2,y+3,S[2]).set(13,y+3,S[2]);
  }else{ // 옆 (오른쪽 보기)
    p.rect(4,y,9,7,S[3]).rect(5,y+7,7,1,S[3]).rect(6,y+8,5,1,S[2]);p.set(13,y+4,S[3]).set(13,y+5,S[2]);p.v_(4,y+2,5,S[2]);
    p.set(6,y+4,S[2]).set(7,y+4,S[1]).set(6,y+5,S[1]);
    const t=o.eyeT||'n';if(t==='smile'||t==='old')p.pts(eye,9,y+4,10,y+4,11,y+4);else if(t==='big')p.rect(10,y+2,2,4,eye).set(11,y+3,'#fff').set(10,y+5,iris);else{p.v_(10,y+3,3,eye).set(11,y+4,'#fff').set(11,y+3,iris).set(11,y+5,iris)}
    if(o.brow)p.h_(10,y+1,2,o.brow);
    if(o.blush!==0)p.set(9,y+6,o.blush||'#f2937f');p.set(12,y+7,o.mouth||'#b5524a').set(11,y+7,S[3]);
    if(o.beard){const b=o.beard;p.rect(7,y+6,5,1,b[2]).rect(8,y+7,5,2,b[3]).rect(8,y+9,4,1,b[2]).set(12,y+6,b[3])}
    if(o.glass){const g=o.glass;p.h_(9,y+2,4,g).h_(9,y+6,4,g).v_(8,y+3,3,g).v_(13,y+3,2,g).h_(6,y+3,2,g)}
  }}
// 몸. H: 몸통 시작 y, 다리 길이. fr 0 서기 1 왼발 2 서기 3 오른발 4 손들기 5 앞으로 뻗기
function drawBody(p,dir,fr,o){const S=SKIN[o.skin],T=o.top,B=o.bot,SH=o.shoe||ramp('#6b4636');const y=o.by,L=o.leg,ty=y+7;const wide=o.wide||0;
  const slv=o.sleeve||'long',skirt=o.skirt;const w0=5-wide,w1=6+wide*2;
  const st=fr===1?1:fr===3?-1:0;
  if(dir===0||dir===2){
    // 다리
    const lh=st>0?L-2:L,rh=st<0?L-2:L;
    const legc=o.bare?S:B;
    p.rect(5,ty,3,lh,legc[3]).v_(7,ty,lh,legc[2]).rect(8,ty,3,rh,legc[2]).v_(8,ty,rh,legc[1]);
    if(o.shorts){p.rect(5,ty,3,2,B[3]).rect(8,ty,3,2,B[2]).v_(7,ty,2,B[1])}
    p.rect(5,ty+lh,3,2,SH[3]).h_(5,ty+lh+1,3,SH[1]).rect(8,ty+rh,3,2,SH[2]).h_(8,ty+rh+1,3,SH[1]);
    if(skirt){p.rect(5,ty-1,6,2,B[3]).rect(4,ty+1,8,2,B[3]).h_(4,ty+2,8,B[2]).v_(7,ty,3,B[2]).v_(10,ty-1,4,B[2])}
    // 몸통
    p.rect(w0,y,w1,7,T[3]).v_(w0+w1-1,y,7,T[2]).h_(w0,y+6,w1,T[2]).h_(w0+1,y,w1-3,T[4]);
    if(o.deco)o.deco(p,dir,y,fr);
    if(o.apron){const a=o.apron;if(dir===0){p.rect(6,y+2,4,5,a[3]).rect(5,y+5,6,4,a[3]).h_(5,y+8,6,a[2]).v_(9,y+3,3,a[2]).pts(a[2],6,y,6,y+1,9,y,9,y+1)}else{p.h_(5,y+5,6,a[2]).pts(a[3],7,y+4,8,y+4,7,y+6,8,y+6).pts(a[2],5,y,6,y+2,10,y,9,y+2)}}
    if(o.overall){const a=o.overall;p.rect(5,y+4,6,3,a[3]).v_(10,y+4,3,a[2]).pts(a[3],6,y,6,y+1,9,y,9,y+1).rect(6,y+2,4,2,a[3]);if(dir===0)p.set(6,y+2,'#f4d35e').set(9,y+2,'#f4d35e').h_(7,y+5,2,a[2])}
    // 팔
    const ax0=w0-1,ax1=w0+w1;const a0=st>0?-1:st<0?1:0,a1=-a0;
    if(fr===4){for(const [ax,k] of [[ax0,0],[ax1,1]]){p.rect(ax,y-5,1,6,slv==='long'?T[3-k]:S[3]).set(ax,y-6,S[4]).set(ax,y,T[3-k]).set(ax,y+1,T[2-k])}}
    else if(fr===5){if(dir===0){p.v_(ax0,y+1,3,T[3]).v_(ax1,y+1,3,T[2]);p.rect(5,y+3,2,2,slv==='long'?T[4]:S[3]).rect(9,y+3,2,2,slv==='long'?T[3]:S[3]).rect(6,y+5,4,1,S[4])}else{p.v_(ax0,y+1,2,T[3]).v_(ax1,y+1,2,T[2])}}
    else for(const [ax,k,a] of [[ax0,0,a0],[ax1,1,a1]]){p.v_(ax,y+1,5+a,slv==='long'?T[3-k]:S[3-k]);if(slv!=='long')p.v_(ax,y+1,2,T[3-k]);p.set(ax,y+6+a,S[3]).set(ax,y+1,T[2+(k?0:1)])}
    if(o.scarf){p.rect(5,y-1,6,2,o.scarf[3]).h_(5,y,6,o.scarf[2]);if(dir===0)p.v_(9,y+1,3,o.scarf[2])}
  }else{
    const legc=o.bare?S:B;const d=st*2;
    const leg=(x,h,k)=>{p.rect(x,ty,3,h,legc[k]).v_(x,ty,h,legc[k-1]);if(o.shorts)p.rect(x,ty,3,2,B[k]);p.rect(x,ty+h,4,2,SH[k]).h_(x,ty+h+1,4,SH[1])};
    if(st===0){leg(6,L,3)}else if(st>0){leg(4,L-1,2);leg(8,L,3)}else{leg(4,L-1,3);leg(8,L,2)}
    if(skirt){p.rect(5,ty-1,6,2,B[3]).rect(4,ty+1,8,2,B[3]).h_(4,ty+2,8,B[2]).v_(5,ty,3,B[2])}
    p.rect(6-wide,y,5+wide,7,T[3]).v_(6-wide,y,7,T[2]).h_(6-wide,y+6,5+wide,T[2]).h_(7,y,3,T[4]);
    if(o.deco)o.deco(p,1,y,fr);
    if(o.apron){const a=o.apron;p.rect(9,y+2,2,5,a[3]).rect(8,y+5,3,4,a[3]).h_(8,y+8,3,a[2]).h_(6,y+5,2,a[2])}
    if(o.overall){const a=o.overall;p.rect(6,y+4,5,3,a[3]).rect(9,y+2,2,2,a[3]).set(8,y+1,a[3]).set(7,y,a[3]).set(10,y+2,'#f4d35e')}
    if(fr===4){p.rect(8,y-5,2,6,slv==='long'?T[4]:S[3]).rect(8,y-6,2,1,S[4]).h_(8,y,2,T[3])}
    else if(fr===5){p.rect(8,y+2,4,2,slv==='long'?T[4]:S[3]).h_(8,y+3,4,T[2]).rect(12,y+2,2,2,S[4])}
    else{const q=st*2;const pts=[[7,y+1],[7+(q>0?1:q<0?-1:0),y+3],[7+q,y+5]];p.rect(7,y+1,2,2,T[2]).rect(pts[1][0],y+3,2,2,slv==='long'?T[2]:S[2]).rect(pts[2][0],y+5,2,1,slv==='long'?T[2]:S[3]).rect(pts[2][0],y+6,2,1,S[4]);p.set(7,y+1,T[1])}
    if(o.scarf){p.rect(5,y-1,7,2,o.scarf[3]).h_(5,y,7,o.scarf[2]).v_(5,y+1,3,o.scarf[2])}
  }}
// 머리 모양: 각 사람마다 앞/옆/뒤를 따로 찍는다. 문자: 1 어두움 2 중간어두움 3 기본 4 밝음, 그 외 pal
const HAIR={
short:{y:-4,f:['....333333....','..3334444333..','.334444433333.','.334433333332.','33332332233332','3322.2..2.2332','33..........32','2............2'],
  s:['....333333....','..3344443333..','.334444433333.','.333443333333.','33333333323332','333332232..2.2','33332.........','.332..........','..2...........'],
  b:['....333333....','..3334444333..','.334444433333.','.334443333333.','33344333333332','33333333333322','33333333333322','23332333233322','.223222322222.','...222.2222...']},
spiky:{y:-6,f:['...3...3..3...','..33..343.33..','.334334433343.','.334444443333.','33444443333332','33333323333332','3332.23.2.3232','32..........23','2............2'],
  s:['..3...3..3....','..33.334.343..','3.3343443433..','33344444333332','.3333443333332','33333333332332','333333232..2..','3333..........','.332..........','..2...........'],
  b:['...3...3..3...','..33.334.333..','.334344433343.','.334444443333.','33444443333332','33343333333332','33333333333322','33333333333322','23333233332332','.2322322323.2.','...2..2.2.....']},
bob:{y:-4,f:['....333333....','..3344443333..','.334444433333.','33444333333332','33443333333332','334333333333.2','3332........32','333..........3','333..........3','333..........2','332..........2','.22..........2'],
  s:['....333333....','..3344443333..','.344444433333.','33444333333332','33443333333332','3343333333...2','333333333.....','3333333.......','3333333.......','33333332......','.3333322......','..22222.......'],
  b:['....333333....','..3344443333..','.334444433333.','33444333333332','33443333333332','33433333333332','33333333333332','33333333333322','33333333333322','33333333333322','33323332333222','.222222222222.']},
twin:{y:-4,f:['....333333....','..3344343333..','.334443343333.','33443333333332','33433332333332','3333.2..2.3332','33............','33............'],
  s:['....333333....','..3344443333..','.344444433333.','33444333333332','33443333333332','33433333.2..22','3333333.......','33.22.........'],
  b:['....333333....','..3344343333..','.334443343333.','33443332333332','33433332333332','33333332333332','33333323333322','23333323333322','.233332333322.','...322223332..']},
long:{y:-4,f:['....333333....','..3334444333..','.333444444333.','33344444333332','33344333333332','3343.33.333332','333...2..2..32','33...........2','33...........2','33...........2','333.........32','333.........32','333.........32','333.........32','.33.........2.','.32.........2.'],
  s:['....333333....','..3344443333..','.344444433333.','33444333333332','33443333333332','3343333333.2.2','33333333......','3333333.......','3333333.......','3333333.......','3333333.......','33333332......','33333332......','33333332......','3333332.......','.333332.......','..3222........'],
  b:['....333333....','..3334444333..','.333444444333.','33344444333332','33344333333332','33433333333332','33433333333332','33333333333332','33333333333322','33333333333322','33333333333322','33323333323322','33323333323322','33333233333222','.332332332222.','.332332332222.','..2222222222..']},
granny:{y:-7,f:['.....3333.....','....334433....','....333333....','..3334444333..','.333444443333.','33344443333332','33344333333332','3332......2332','32..........22','2............2'],
  s:['.3333.........','334433........','333333333.....','2333344433333.','.3334444433332','.3344443333332','333443333332.2','333333332.....','.33332........','..222.........'],
  b:['.....3333.....','....334433....','...33433332...','..3323333233..','.333444433333.','33344443333332','33344333333332','33333333333332','33333333333322','23333333333322','.222222222222.']},
bald:{y:0,f:['..............','..............','..............','33..........32','33..........32','32..........22'],s:['..............','..............','..............','33333.........','33332.........','3332..........','.22...........'],b:['..............','..............','.3..........3.','33333333333332','33333333333322','33333333333322','.233333333322.','..2222222222..']},
bun:{y:-4,f:['....333333....','..3334444333..','.334444433333.','33344433333332','33443323323332','3333.....23332','332.........32','3............2','3............2'],
  s:['....333333....','..3344443333..','.344444433333.','33444333333332','33443333333332','333333333.2.22','3333333.......','333333........','33332.........','.332..........','.322..........'],
  b:['....333333....','..3334444333..','.334444433333.','33344433333332','33433333333332','33433333333332','33333443333322','33334444333322','23333443333222','.223333332222.','....2222......']},
curly:{y:-5,f:['...33.333.33..','..344334433433.','.3443344334433','33433443344332','34433233433343','33343332333333','3323..2..23233','333.........32','.32.........3.','33..........32','.2...........2'],
  s:['...33.333.33..','..34433443343.','.3443344334433','33433443344332','34433433433343','33343343332332','343334333.2..2','33433333......','3343333.......','.333343.......','33433332......','.33233........','...22.........'],
  b:['...33.333.33..','..34433443343.','.3443344334433','33433443344332','34433433433343','33343343334332','34333433343333','33433343333433','33343333433332','.3343343334332','33333433333322','.23323323332..','...22.22.2....']},
cap:{y:-4,f:['....hhhhhh....','..hhkkkkkhhh..','.hhkkkkhhhhhh.','.hhkkhhhhhhhg.','.hhhhhhhhhhhg.','gggkkkkkkkhggg','.gggggggggggg.','32..........32','2............2'],
  s:['....hhhhhh....','..hhkkkkhhh...','.hhkkkkhhhhh..','.hhkkhhhhhhh..','.hhhhhhhhhhg..','.hhhhhhhkkkkkkh','.33333ggggggggg','33333.........','.333..........','..2...........'],
  b:['....hhhhhh....','..hhkkkkhhhh..','.hhkkkkhhhhhh.','.hhkkhhhhhhhg.','.hhhhhhhhhhhg.','.hhhggggggghg.','.gggg3333gggg.','33333333333332','33333333333322','23332333233322','.223222322222.']},
straw:{y:-5,f:['....hhhhhh....','...hkkkkhhh...','..hkkkhhhhhh..','..hkkhhhhhhg..','..rrrrrrrrrr..','.hkkkkhhhhhhg.','hhkkhhhhhhhhhg','.gggggggggggg.','33..........32','3............2','3............2'],
  s:['....hhhhhh....','...hkkkkhhh...','..hkkkhhhhhh..','..hkkhhhhhhg..','..rrrrrrrrrr..','.hkkkkhhhhhhg.','hhkkhhhhhhhhhg','.gggggggggggg.','333333........','333332........','33332.........','.3332.........'],
  b:['....hhhhhh....','...hkkkkhhh...','..hkkkhhhhhh..','..hkkhhhhhhg..','..rrrrrrrrrr..','.hkkkkhhhhhhg.','hhkkhhhhhhhhhg','.gggggggggggg.','33333333333332','33333333333322','33333333333322','33323332333222','.222222222222.']},
scarfh:{y:-4,f:['....hhhhhh....','..hhkkkkhhhh..','.hhkkhhwhhhhh.','.hkkhhhhhhwhh.','hhkhhwhhhhhhhg','hhhhhhhhhwhhhg','.33333333333g.','33..........3.','2............2'],
  s:['....hhhhhh....','..hhkkkkhhh...','.hhkkhhwhhhhh.','.hkkhhhhhhwhh.','hhkhhwhhhhhhhg','hhhhhhhhhhhhhg','hhhhhg3333333.','hhhhg.........','.hgg..........','hhg...........','.g............'],
  b:['....hhhhhh....','..hhkkkkhhhh..','.hhkkhhwhhhhh.','.hkkhhhhhhwhh.','hhkhhwhhhhhhhg','hhhhhhhhhwhhhg','hhhhhhhhhhhhhg','.hhwhhhhhhhhg.','..hhhhhhhhgg..','...hhhhhgg....','.....hhg......','....hh.gg.....']},
};
function drawHair(p,name,dir,fy,H,pal){const h=HAIR[name];if(!h)return;const rows=dir===0?h.f:dir===2?h.b:h.s;p.map(1,fy+h.y,rows,Object.assign({1:H[0],2:H[1],3:H[2],4:H[4],5:H[3]},pal||{}))}
// 사람 정의
const LOOK={
 maru:{skin:'c',hair:'spiky',hc:ramp('#5b3a2c'),top:ramp('#e2553f'),bot:ramp('#3c5a96'),bare:1,shorts:1,sleeve:'short',shoe:ramp('#f1ede2'),brow:'#3c241c',eyeT:'sharp',iris:'#7a4a2a',
   deco:(p,d,y)=>{if(d===0)p.rect(7,y+2,2,3,'#fff4dc').pts('#fff4dc',7,y+2,8,y+2);if(d===2)p.rect(7,y+2,2,3,'#fff4dc');if(d!==2)0;},band:'#ffd23f'},
 yeoul:{skin:'a',hair:'bob',hc:ramp('#33405e',{d:'#141228'}),top:ramp('#5fb7cf'),bot:ramp('#f0ead8'),skirt:0,shorts:1,bare:1,sleeve:'short',shoe:ramp('#f2c230'),boots:1,iris:'#3f7cac',
   deco:(p,d,y)=>{p.h_(5,y+2,6,'#f4fbff').h_(5,y+4,6,'#f4fbff')},pin:'#ff8a5c'},
 bori:{skin:'d',hair:'twin',hc:ramp('#a8622f'),top:ramp('#f4c84a'),bot:ramp('#e07a8b'),skirt:1,bare:1,sleeve:'long',shoe:ramp('#c94f4f'),small:1,eyeT:'big',iris:'#8a5a2a',freck:0,twin:1},
 noeul:{skin:'a',hair:'long',hc:ramp('#3b2840'),top:ramp('#8d79c4'),bot:ramp('#4a4668'),sleeve:'long',shoe:ramp('#7a5140'),glass:'#6a4a7a',scarf:ramp('#f2a65a'),iris:'#6a4a8a'},
 sandeul:{skin:'b',hair:'cap',hc:ramp('#4a3a33'),cap:ramp('#7fa650'),top:ramp('#6f8f5a'),bot:ramp('#b5926a'),sleeve:'long',shoe:ramp('#5a6a4a'),eyeT:'sleepy',iris:'#4a7a3a',freck:1,
   deco:(p,d,y)=>{if(d===0)p.rect(6,y+4,4,2,'#587347').pts('#dfe8c8',6,y,9,y,6,y+1,9,y+1);if(d!==0&&d!==2)0;}},
 halmeoni:{skin:'a',hair:'granny',hc:ramp('#c9c3cc',{l:'#fff'}),top:ramp('#c4687e'),bot:ramp('#6e5a86'),skirt:0,sleeve:'long',shoe:ramp('#e8e2d6'),eyeT:'old',wide:0,
   deco:(p,d,y)=>{for(const [a,b] of [[5,1],[8,2],[6,4],[9,5]])p.set(a,y+b,'#f7d9d0');if(d===0)p.v_(7,y,3,'#8e4258')},apron:ramp('#f0e6cf')},
 ijang:{skin:'c',hair:'straw',hc:ramp('#b8b4b2'),cap:ramp('#e8c46a'),rib:'#a0503c',top:ramp('#e9e2d0'),bot:ramp('#6d7a58'),sleeve:'short',shoe:ramp('#4a6a5a'),eyeT:'smile',beard:ramp('#d9d5d2',{l:'#fff'}),towel:1,tall:1,
   deco:(p,d,y)=>{p.rect(4,y,8,1,'#7fb6d8');if(d===0)p.pts('#7fb6d8',5,y+1,10,y+1,5,y+2,10,y+2).pts('#5e95ba',5,y+3,10,y+3)}},
 dallae:{skin:'a',hair:'curly',hc:ramp('#b5482e'),top:ramp('#7ec4a0'),bot:ramp('#5a7a9a'),sleeve:'long',shoe:ramp('#8a5a3a'),apron:ramp('#e8b04a'),tall:1,iris:'#3a7a5a',flower:'#ffd8e4'},
 onjeong:{skin:'b',hair:'scarfh',hc:ramp('#4a3230'),cap:ramp('#f3eee2',{l:'#fff'}),dot:'#e0705a',top:ramp('#f2f0ea',{l:'#fff'}),bot:ramp('#5d6d8a'),sleeve:'long',shoe:ramp('#dfe6ea'),apron:ramp('#e0705a'),tall:1,wide:1,eyeT:'smile'},
 ttukttak:{skin:'c',hair:'bald',hc:ramp('#5a4238'),top:ramp('#d9a441'),bot:ramp('#4f6f8f'),overall:ramp('#4f6f8f'),sleeve:'short',shoe:ramp('#6a4a34'),beard:ramp('#5a4238'),tall:1,wide:1,goggle:1,brow:'#4a342c',iris:'#4a3a2a'},
};
const PLAYER_HAIR=['short','bob','spiky','long','curly','bun'];
const PLAYER_HC=['#4a2f28','#2f2a38','#8a5230','#c98a3c','#a8443a','#59688a'];
const PLAYER_TOP=['#4f9ad0','#e8795a','#63b06a','#f0bf45','#a77ac8','#e88aa6'];
const PLAYER_BOT=['#4c5f8c','#7a5a48','#5a7a5a','#8c4a5a'];
function playerLook(c){return{skin:['a','b','c','d'][c.skin||0],hair:PLAYER_HAIR[c.hair||0],hc:ramp(PLAYER_HC[c.hc||0]),top:ramp(PLAYER_TOP[c.top||0]),bot:ramp(PLAYER_BOT[c.bot||0]),overall:ramp(PLAYER_BOT[c.bot||0]),sleeve:'short',shoe:ramp('#d9583f'),iris:'#6a4326',straw:c.hat}}
function charFrame(L,dir,fr){const p=new Px(24,40),q=new Px(16,36);const d=dir===3?1:dir; // 3=왼쪽은 뒤집기
  const leg=L.tall?5:L.small?2:3;const o=Object.assign({},L);const base=36;o.leg=leg;o.by=base-2-leg-7;const bob=(fr===1||fr===3)?1:0;const fy=o.by-9+bob;
  // 뒤머리(양갈래)
  const pal={h:L.cap&&L.cap[3],k:L.cap&&L.cap[4],g:L.cap&&L.cap[1],r:L.rib,w:L.dot};
  drawBody(q,d,fr,o);
  if(L.boots){const S=L.shoe;const y=o.by+7;q.each((x,yy,c)=>{if(yy>=y+2&&c&&(c===C32(SKIN[L.skin][3])||c===C32(SKIN[L.skin][2])||c===C32(SKIN[L.skin][1]))&&yy>y+1&&x>2)return S[3]})}
  drawFace(q,d,fy,L.skin,o);
  drawHair(q,L.hair,d,fy,L.hc,pal);
  if(L.band){if(d===0)q.h_(3,fy+1,10,L.band).h_(3,fy+2,10,mix(L.band,'#7a3a1a',.4));else if(d===2){q.h_(2,fy+1,12,L.band).h_(2,fy+2,12,mix(L.band,'#7a3a1a',.4)).rect(7,fy+3,1,4,L.band).rect(9,fy+3,1,3,L.band)}else q.h_(3,fy+1,11,L.band).h_(3,fy+2,11,mix(L.band,'#7a3a1a',.4)).rect(1,fy+3,2,1,L.band).set(1,fy+4,L.band)}
  if(L.pin&&d!==2){const x=d===0?11:8;q.rect(x,fy+1,2,2,L.pin).set(x,fy+1,'#ffd0b0')}
  if(L.flower){const x=d===0?11:d===2?3:6,y=fy-1;q.pts(L.flower,x,y-1,x-1,y,x+1,y,x,y+1).set(x,y,'#f4b83a')}
  if(L.goggle){if(d===0){q.h_(3,fy+1,10,'#5a3a2a').rect(4,fy,3,3,'#c9b27a').rect(9,fy,3,3,'#c9b27a').set(5,fy+1,'#8fe0e8').set(10,fy+1,'#8fe0e8')}else if(d===1){q.h_(4,fy+1,9,'#5a3a2a').rect(10,fy,3,3,'#c9b27a').set(11,fy+1,'#8fe0e8')}else q.h_(3,fy+1,10,'#5a3a2a')}
  if(L.twin){const H=L.hc,tb=(x,y,f)=>{q.map(x,y,['.33.','3433','3433','3333','2333','.32.'],{2:H[1],3:H[2],4:H[4]},f)};if(d===1){tb(1,fy+2);q.rect(3,fy+1,2,2,'#e2556a')}else{tb(-1,fy+1);tb(13,fy+1,1);q.rect(2,fy+1,1,2,'#e2556a').rect(13,fy+1,1,2,'#e2556a')}}
  if(L.straw){const s=ramp('#ecc868');drawHair(q,'straw',d,fy,L.hc,{h:s[3],k:s[4],g:s[1],r:'#d9583f'})}
  p.blit(q,4,3);p.outline(null,{k:.62});
  return dir===3?p.flip():p}
function charSheet(L){const out=[];for(let d=0;d<4;d++){out[d]=[];for(let f=0;f<6;f++)out[d][f]=charFrame(L,d,f)}return out}
// 도서관 로봇 책보
function robotSheet(){const out=[];const W=ramp('#e9edf0',{l:'#ffffff'}),G=ramp('#7fc7b0'),D=ramp('#4a5a6a');
  for(let d=0;d<4;d++){out[d]=[];for(let f=0;f<6;f++){const p=new Px(24,40);const b=(f===1||f===3)?1:0;const y=12+b;
    p.ball(12,33,6,3.5,D);p.rect(6,33,12,3,D[1]).pts('#8a98a6',8,34,12,34,16,34);
    p.rect(6,y+10,12,11,W[3]).v_(17,y+10,11,W[2]).v_(16,y+11,10,W[2]).h_(6,y+20,12,W[1]).h_(7,y+10,9,W[4]);
    p.rect(5,y-1,14,11,W[3]).h_(6,y-2,12,W[4]).h_(6,y+10,12,W[1]).v_(18,y,10,W[2]).v_(17,y,10,W[2]);
    p.v_(12,y-6,4,D[2]).rect(11,y-8,3,3,'#ffcf4a').set(11,y-8,'#fff2b0');
    if(d===0){p.rect(7,y+1,10,7,'#22343f').h_(7,y+1,10,'#33505c');p.rect(9,y+3,2,3,'#7ff0d8').rect(13,y+3,2,3,'#7ff0d8').set(9,y+3,'#e8fff8').set(13,y+3,'#e8fff8');p.h_(11,y+7,2,'#7ff0d8');
      p.rect(8,y+12,8,6,G[3]).h_(8,y+17,8,G[1]).v_(12,y+12,6,G[1]).h_(9,y+13,2,'#e8fff0').h_(13,y+13,2,'#e8fff0').h_(9,y+15,2,'#e8fff0').h_(13,y+15,2,'#e8fff0')}
    else if(d===2){p.rect(8,y+2,8,5,W[2]).h_(8,y+3,8,W[1]).h_(8,y+5,8,W[1]).rect(9,y+12,6,6,G[2]).rect(10,y+13,4,2,'#f4d35e')}
    else{p.rect(12,y+1,6,7,'#22343f').h_(12,y+1,6,'#33505c').rect(14,y+3,2,3,'#7ff0d8').set(14,y+3,'#e8fff8');p.rect(12,y+12,5,6,G[3]).h_(12,y+17,5,G[1]);p.rect(6,y+2,3,4,W[2])}
    if(d!==1&&d!==3){p.rect(3,y+11,3,3,D[3]).rect(3,y+14,2,4,W[2]).rect(18,y+11,3,3,D[2]).rect(19,y+14,2,4,W[1])}else p.rect(9,y+11,3,3,D[2]).rect(9,y+14,3,4,W[2]);
    p.outline(null,{k:.62});out[d][f]=d===3?p.flip():p}}
  return out}
// 고양이 콩떡 (24x20): 0 앉기 1,2 걷기 3 자기 4 꼬리흔들기
function catSheet(){const O=ramp('#f1ece4',{l:'#ffffff'}),B=ramp('#e09a4c'),K='#3a2a30';const out=[];
  const mk=f=>{const p=new Px(24,20);p.rect(0,0,0,0);return p};
  let p=mk();// 앉기(앞)
  const sit=t=>{const p=mk();p.ball(12,14,5,5,O);p.rect(8,16,8,3,O[3]).h_(8,18,8,O[2]).v_(12,16,3,O[1]);p.ball(12,7,5.5,4.5,O);p.pts(O[3],7,2,8,2,16,2,17,2,7,3,8,3,9,3,15,3,16,3,17,3).pts('#f2a6a0',8,3,16,3);p.rect(13,3,4,3,B[3]).rect(15,2,2,2,B[3]).pts(B[2],16,6,16,5);p.rect(7,3,2,2,B[2]);
    if(t===2)p.pts(K,8,7,9,8,10,7,14,7,15,8,16,7);else p.rect(9,6,1,2,K).rect(14,6,1,2,K);p.set(12,8,'#e07a7a').pts(K,11,9,13,9).pts('#f2b0a0',8,9,16,9);
    if(t===1)p.line(17,17,21,12,B[2],2);else p.line(17,17,21,16,B[2],2);p.ball(14,14,2,2.5,B);p.outline(null,{k:.6});return p};
  const walk=t=>{const p=mk();p.ball(11,11,6.5,3.8,O);p.ball(9,9.5,3,2,B);const l=t?[[5,13],[8,15],[13,15],[16,13]]:[[6,15],[7,13],[14,13],[15,15]];for(const [x,y] of l)p.rect(x,13,2,y-9>5?5:4,O[2]);p.ball(18,7,4,3.6,O);p.rect(17,3,3,3,B[3]).pts(O[3],15,3,15,4,20,3,20,2).set(20,7,K).set(20,6,K).set(22,8,'#e07a7a');p.line(5,9,2,t?4:5,B[2],2);p.outline(null,{k:.6});return p};
  const sleep=()=>{const p=mk();p.ball(12,14,8,4.5,O);p.ball(14,12,4,2.2,B);p.ball(7,14,4,3.2,O);p.pts(O[3],4,10,5,10,9,10,10,10).pts(K,5,14,6,15,7,14,9,14).rect(4,11,2,1,B[2]);p.line(18,16,9,18,B[2],2);p.outline(null,{k:.6});return p};
  return[sit(0),walk(0),walk(1),sleep(),sit(1),sit(2)]}
