// ===== 음악: 오리지널 곡. 악기 소리는 FluidR3 GM(MIT, Frank Wen)에서 한 음씩 뽑아 담았다 =====
const NF=s=>{const m=/^([A-G])([#b]?)(\d)$/.exec(s);return{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12};const HZ=n=>440*Math.pow(2,(n-69)/12);
const QUAL={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],'6':[0,4,7,9],m6:[0,3,7,9],m9:[0,3,7,10,14],add9:[0,4,7,14],sus4:[0,5,7],'7sus4':[0,5,7,10],dim:[0,3,6]};
const chord=(c,tr)=>{const m=/^([A-G][#b]?)([^\/]*)(?:\/([A-G][#b]?))?$/.exec(c),r=(NF(m[1]+'4')+tr)%12,b=m[3]?(NF(m[3]+'4')+tr)%12:r;return{r,b,t:QUAL[m[2]].map(x=>(r+x)%12)}};
// 가까운 자리에서 화음을 쌓아 앞 화음과 부드럽게 이어지게 한다
function voice(C,lo,n,prev){const L=[];for(let p=lo;p<lo+19&&L.length<12;p++)if(C.t.includes(p%12))L.push(p);const P0=prev||L.slice(0,n);let best=null,bd=1e9;for(let i=0;i+n<=L.length;i++){const v=L.slice(i,i+n);const d=v.reduce((a,x,k)=>a+Math.abs(x-P0[k])+(k&&x-v[k-1]===1?40:0),0);if(d<bd){bd=d;best=v}}return best||L.slice(0,n)}
const near=(C,p)=>{for(let d=0;d<7;d++){if(C.t.includes((p-d+120)%12))return p-d;if(C.t.includes((p+d)%12))return p+d}return p};
/* 파트: [역할, 악기, 세기, 옵션]
 mel 가락 · har 가락 아래 화음 · cnt 받쳐 주는 긴 가락 · pad 길게 깔기 · arp 펼친 화음 · str 기타 치기 · cmp 화음 짚기 · bas 낮은음 · orn 반짝이는 메아리 · prc 타악기 */
const SONGS={
title:{n:'기다리는 씨앗',bpm:78,b:4,f:'I A A2 B A3 O',s:{
 A:['C|Em/B|Am7|Fmaj7|C/E|F|Dm7 G|C','G4:1 C5:1 D5:1 E5:1|G5:3 E5:1|E5:1 D5:1 C5:1 A4:1|C5:4|G4:1 C5:1 D5:1 E5:1|A5:2 G5:1 F5:1|E5:1.5 D5:.5 D5:1 B4:1|C5:4'],
 B:['Am|Em7|F|C|Am|D7/F#|Fmaj7|Gsus4 G','E5:1.5 F5:.5 E5:1 C5:1|B4:1 D5:1 G5:2|A5:1.5 G5:.5 F5:1 C5:1|E5:3 r:1|E5:1.5 F5:.5 E5:1 A5:1|C6:1.5 B5:.5 A5:1 F#5:1|A5:1 G5:1 F5:1 E5:1|D5:3 r:1'],
 I:['C|Fmaj7|C|Gsus4','r:4|r:4|r:4|r:4'],O:['F|C/E|Dm7 G|Cadd9','A5:2 G5:2|E5:3 r:1|D5:2 B4:2|C5:4']},
 a:{I:[['arp','hrp',.5]],A:[['mel','pno',.8],['arp','hrp',.42],['bas','bas',.4,'w']],A2:[['mel','flt',.62],['arp','pno',.34],['pad','str',.24],['bas','bas',.45,'w']],B:[['mel','oboe',.6],['arp','hrp',.42],['pad','str',.3],['cnt','cel2',.34],['bas','bas',.45,'h']],A3:[['mel','flt',.62],['mel','box',.24,12],['arp','hrp',.44],['pad','str',.34],['cnt','hrn',.24],['bas','bas',.5,'h']],O:[['mel','pno',.62],['arp','hrp',.36],['pad','str',.22]]}},
spring1:{n:'새싹 산책',bpm:102,b:4,sw:.08,f:'I A A2 B A3 B2 A2 O',s:{
 A:['G|D/F#|Em7|C|G/B|Am7|C D|G','D5:.5 G5:.5 B5:1 A5:.5 G5:.5 A5:1|F#5:1 D5:2 r:1|E5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1|G5:2 E5:1 r:1|D5:.5 G5:.5 B5:1 D6:.5 B5:.5 G5:1|C6:1 B5:.5 A5:.5 E5:1 A5:1|G5:.5 E5:.5 G5:1 F#5:.5 A5:.5 D5:1|G5:3 r:1'],
 B:['Em7|Bm7|C|G/B|Am7|D7|Bm7 Em7|Am7 D7','B5:1.5 A5:.5 G5:1 E5:1|F#5:1 A5:1 D6:2|C6:1.5 B5:.5 A5:1 G5:1|D5:2 G5:2|C6:.5 B5:.5 A5:1 C6:1 E6:1|D6:1.5 C6:.5 A5:1 F#5:1|F#5:1 A5:1 G5:1 B5:1|A5:1 E5:1 F#5:2'],
 I:['G|C|G|D7sus4','r:4|r:4|r:4|r:4'],O:['C|G/B|Am7 D|Gadd9','E5:1 G5:1 C6:1 E6:1|D6:3 r:1|C6:1 A5:1 F#5:1 D5:1|G5:4']},
 a:{I:[['str','gtr',.5],['prc','',.3,'soft']],A:[['mel','rec',.55],['str','gtr',.46],['bas','piz',.5,'h'],['prc','',.3,'soft']],A2:[['mel','rec',.5],['har','cla',.3],['str','gtr',.44],['bas','bas',.5,'b'],['orn','cel',.26],['prc','',.4,'walk']],B:[['mel','flt',.56],['arp','hrp',.36],['pad','str',.22],['bas','bas',.5,'h'],['prc','',.26,'soft']],A3:[['mel','mar',.6],['orn','glo',.12],['str','gtr',.44],['bas','piz',.5,'b'],['prc','',.4,'walk']],B2:[['mel','oboe',.5],['har','flt',.3],['str','gtr',.4],['cnt','cel2',.3],['bas','bas',.5,'h'],['prc','',.4,'walk']],O:[['mel','rec',.46],['arp','gtr',.4],['bas','bas',.4,'w']]}},
spring2:{n:'비 갠 텃밭',bpm:92,b:3,f:'I A B A2 C A3 O',s:{
 A:['F|C/E|Dm7|Bbmaj7|F/A|Gm7|C7|F','C5:1 F5:1 A5:1|G5:2 E5:1|F5:1 A5:1 D6:1|C6:2 A5:1|C6:1 A5:1 F5:1|D5:1 F5:1 Bb5:1|A5:1 G5:1 E5:1|F5:3'],
 B:['Bbmaj7|C|Am7|Dm7|Gm7|C7|Fmaj7|C7','D6:2 C6:1|Bb5:1 G5:1 C6:1|A5:2 E5:1|F5:1 A5:1 C6:1|Bb5:2 A5:1|G5:1 Bb5:1 E5:1|A5:3|G5:3'],
 C:['Dm|Am7|Bb|F|Gm7|Dm/F|Bb|C7','A5:1.5 G5:.5 F5:1|E5:2 C5:1|D5:1 F5:1 Bb5:1|A5:3|Bb5:1.5 A5:.5 G5:1|A5:1 F5:1 D5:1|D5:1 E5:1 F5:1|G5:3'],
 I:['F|Bbmaj7|F|C7sus4','r:3|r:3|r:3|r:3'],O:['Bb|F/A|Gm7|Fadd9','D5:1 F5:1 Bb5:1|A5:3|G5:2 E5:1|F5:3']},
 a:{I:[['cmp','pno',.42]],A:[['mel','cla',.56],['cmp','pno',.4],['bas','piz',.5,'w']],B:[['mel','flt',.52],['arp','hrp',.4],['pad','str',.24],['bas','bas',.44,'w']],A2:[['mel','pno',.66],['har','pno',.36],['cnt','cel2',.36],['bas','piz',.5,'w']],C:[['mel','oboe',.52],['arp','hrp',.4],['pad','str',.3],['bas','bas',.46,'w']],A3:[['mel','cla',.5],['mel','cel',.26,12],['cmp','pno',.38],['pad','str',.22],['bas','piz',.5,'w']],O:[['mel','pno',.5],['arp','hrp',.34]]}},
summer1:{n:'개울 물장구',bpm:112,b:4,sw:.05,f:'I A A2 B A3 B2 A2 O',s:{
 A:['D|A/C#|Bm7|G|D|Em7|G A|D','F#5:.5 A5:.5 B5:.5 A5:1 F#5:.5 D5:1|E5:.5 F#5:.5 A5:1 E5:1.5 r:.5|D5:.5 F#5:.5 B5:.5 A5:1 F#5:.5 A5:1|B5:1 G5:.5 D5:1.5 r:1|F#5:.5 A5:.5 B5:.5 D6:1 B5:.5 A5:1|G5:.5 B5:.5 E6:1 D6:.5 B5:.5 G5:1|B5:.5 A5:.5 G5:1 E5:.5 G5:.5 C#5:1|D5:2 r:2'],
 B:['G|A|F#m7|Bm7|G|A|D|A','B5:1.5 A5:.5 B5:1 D6:1|C#6:1 A5:1 E5:1 A5:1|A5:1.5 G5:.5 F#5:1 C#5:1|D5:1 F#5:1 B5:2|D6:1.5 B5:.5 G5:1 B5:1|C#6:.5 E6:1 C#6:.5 A5:2|F#5:1 A5:1 D6:1.5 A5:.5|E5:3 r:1'],
 I:['D|G|D|A','r:4|r:4|r:4|r:4'],O:['G|D/F#|Em7 A|Dadd9','B5:1 D6:1 G5:2|A5:2 F#5:2|G5:1 E5:1 C#5:1 E5:1|D5:4']},
 a:{I:[['arp','mar',.42],['prc','',.4,'samba']],A:[['mel','mar',.66],['str','gtr',.42],['bas','bas',.52,'b'],['prc','',.42,'samba']],A2:[['mel','oca',.5],['arp','mar',.34],['str','gtr',.38],['bas','bas',.52,'b'],['prc','',.46,'samba']],B:[['mel','flt',.54],['har','vib',.34],['str','gtr',.4],['pad','str',.18],['bas','bas',.5,'h'],['prc','',.34,'soft']],A3:[['mel','mar',.6],['har','mar',.36],['orn','glo',.12],['str','gtr',.4],['bas','bas',.54,'b'],['prc','',.5,'samba']],B2:[['mel','oca',.46],['mel','flt',.26,12],['arp','hrp',.3],['str','gtr',.36],['bas','bas',.5,'b'],['prc','',.42,'samba']],O:[['mel','oca',.44],['arp','mar',.34],['bas','bas',.4,'w']]}},
summer2:{n:'그늘 아래 낮잠',bpm:74,b:4,sw:.1,f:'I A B A2 B2 A3 O',s:{
 A:['Fmaj7|Em7|Dm7|Cmaj7|Fmaj7|G|Am7|Am7','A5:1.5 C6:.5 E6:2|D6:1 B5:1 G5:2|F5:1 A5:1 C6:1.5 A5:.5|B5:1 G5:1 E5:2|A5:1.5 C6:.5 E6:1 G5:1|B5:1 D6:1 B5:2|C6:3 r:1|r:4'],
 B:['Dm7|G|Cmaj7|Am7|Dm7|E7|Am7|G','F5:1 A5:1 D6:2|B5:1 D6:1 G5:2|E5:1 G5:1 B5:2|C6:3 r:1|F5:1 A5:1 D6:1 F6:1|E6:1 D6:.5 B5:.5 G#5:2|A5:1 C6:1 E6:2|D6:3 r:1'],
 I:['Fmaj7|Cmaj7|Fmaj7|Cmaj7','r:4|r:4|r:4|r:4'],O:['Fmaj7|Em7|Dm7|Cmaj7','A5:2 C6:2|B5:2 G5:2|F5:2 D5:2|E5:4']},
 a:{I:[['arp','gtr',.42]],A:[['mel','vib',.58],['arp','gtr',.38],['bas','bas',.46,'h'],['prc','',.24,'soft']],B:[['mel','flt',.5],['arp','gtr',.38],['pad','str',.2],['bas','bas',.46,'h'],['prc','',.24,'soft']],A2:[['mel','cla',.48],['orn','vib',.26],['arp','gtr',.36],['bas','bas',.46,'h'],['prc','',.3,'soft']],B2:[['mel','vib',.54],['har','flt',.26],['pad','str',.24],['arp','gtr',.36],['bas','bas',.46,'h'],['prc','',.28,'soft']],A3:[['mel','flt',.46],['arp','hrp',.34],['pad','str',.2],['bas','bas',.4,'w']],O:[['mel','vib',.44],['arp','gtr',.32]]}},
autumn1:{n:'낙엽 밟는 길',bpm:94,b:4,sw:.06,f:'I A A2 B A3 B2 A2 O',s:{
 A:['Dm|Bb|F|C|Gm7|Dm/F|A7|Dm','A4:1 D5:1 F5:1 E5:1|D5:1.5 C5:.5 D5:2|C5:1 F5:1 A5:1 G5:1|E5:3 r:1|D5:1 G5:1 Bb5:1 A5:1|A5:1 F5:1 D5:2|E5:1 G5:.5 F5:.5 E5:1 C#5:1|D5:3 r:1'],
 B:['F|C/E|Dm|Am7|Bb|F/A|Gm7|A7','A5:1.5 Bb5:.5 C6:1 A5:1|G5:1 E5:1 C5:2|F5:1.5 G5:.5 A5:1 F5:1|E5:1 C5:1 A4:2|D5:1 F5:1 Bb5:1 D6:1|C6:1.5 A5:.5 F5:2|G5:1 Bb5:1 D6:1 C6:1|C#6:2 A5:1 r:1'],
 I:['Dm|Bb|Gm7|A7','r:4|r:4|r:4|r:4'],O:['Bb|F/A|Gm7 A7|Dm','D5:1 F5:1 Bb5:2|A5:2 F5:2|G5:1 E5:1 C#5:2|D5:4']},
 a:{I:[['arp','gtr',.46]],A:[['mel','cla',.58],['arp','gtr',.4],['bas','piz',.5,'h'],['prc','',.26,'soft']],A2:[['mel','oboe',.48],['cnt','cel2',.38],['str','gtr',.4],['bas','bas',.5,'b'],['prc','',.36,'walk']],B:[['mel','flt',.54],['arp','hrp',.36],['pad','str',.28],['bas','bas',.5,'h'],['prc','',.26,'soft']],A3:[['mel','acc',.42],['str','gtr',.42],['cnt','cel2',.36],['bas','bas',.52,'b'],['prc','',.4,'walk']],B2:[['mel','cla',.5],['har','flt',.28],['pad','str',.26],['str','gtr',.38],['bas','bas',.5,'b'],['prc','',.38,'walk']],O:[['mel','cla',.44],['arp','gtr',.34],['pad','str',.18]]}},
autumn2:{n:'감나무 아래',bpm:84,b:3,f:'I A B A2 B2 A3 O',s:{
 A:['G|D/F#|Em|Bm7|C|G/B|Am7|D','B5:2 D6:1|A5:2 F#5:1|G5:2 B5:1|F#5:3|E5:1 G5:1 C6:1|B5:2 G5:1|A5:1 C6:1 E5:1|F#5:3'],
 B:['Em|C|G|D|Em|C|Am7|D7','E5:1 G5:1 B5:1|C6:2 B5:1|B5:1 G5:1 D5:1|A5:3|B5:1 G5:1 E6:1|D6:1 C6:1 G5:1|C6:1 B5:1 A5:1|A5:3'],
 I:['G|D/F#|Em|D','r:3|r:3|r:3|r:3'],O:['C|G/B|Am7 D|G','E5:1 G5:1 C6:1|B5:3|A5:1.5 F#5:1.5|G5:3']},
 a:{I:[['arp','hrp',.44]],A:[['mel','oboe',.54],['arp','hrp',.4],['bas','bas',.42,'w']],B:[['mel','flt',.5],['arp','hrp',.38],['pad','str',.28],['bas','bas',.44,'w']],A2:[['mel','pno',.6],['cnt','cel2',.4],['pad','str',.2],['bas','piz',.46,'w']],B2:[['mel','cla',.48],['har','oboe',.26],['arp','hrp',.38],['pad','str',.3],['bas','bas',.46,'w']],A3:[['mel','oboe',.48],['mel','cel',.22,12],['arp','hrp',.38],['cnt','hrn',.22],['bas','bas',.42,'w']],O:[['mel','pno',.46],['arp','hrp',.32]]}},
winter1:{n:'첫눈',bpm:68,b:4,f:'I A B A2 B2 O',s:{
 A:['Em9|Cmaj7|G|D/F#|Em9|Cmaj7|Am7|Bm7','B4:1 E5:1 F#5:2|G5:1 F#5:.5 E5:.5 B4:2|D5:1 B4:1 G4:2|A4:3 r:1|B4:1 E5:1 F#5:2|G5:1 B5:1 F#5:1 E5:1|E5:1 D5:1 C5:1 A4:1|B4:4'],
 B:['C|D|Bm7|Em|C|D|G|B7','E5:2 G5:1 E5:1|D5:1.5 E5:.5 F#5:2|D5:1 B4:1 F#4:2|G4:3 r:1|C5:1 E5:1 G5:2|F#5:1 E5:1 D5:1 A4:1|B4:2 D5:2|D#5:3 r:1'],
 I:['Em9|Cmaj7|Em9|Cmaj7','r:4|r:4|r:4|r:4'],O:['C|D|Bm7|Em9','E5:2 G5:2|F#5:2 D5:2|B4:2 F#4:2|G4:4']},
 a:{I:[['arp','cel',.36,12]],A:[['mel','cel',.5,12],['arp','hrp',.36],['pad','str',.22]],B:[['mel','flt',.48],['arp','hrp',.36],['pad','str',.32],['cnt','cel2',.3],['bas','bas',.4,'w']],A2:[['mel','pno',.56,12],['mel','box',.24,12],['arp','hrp',.34],['pad','str',.26],['bas','bas',.4,'w']],B2:[['mel','oboe',.46],['har','flt',.26],['pad','str',.34],['arp','cel',.22,12],['cnt','hrn',.24],['bas','bas',.42,'h']],O:[['mel','box',.42,12],['arp','hrp',.3],['pad','str',.18]]}},
winter2:{n:'아랫목',bpm:88,b:4,sw:.16,f:'I A A2 B A3 O',s:{
 A:['Cmaj7|Am7|Dm7|G7|Em7|A7|Dm7 G7|C6','E5:1.5 G5:.5 C6:1 B5:1|A5:1 G5:.5 E5:.5 C5:2|D5:1.5 F5:.5 A5:1 C6:1|B5:1 A5:.5 G5:.5 D5:2|E5:1.5 G5:.5 B5:1 D6:1|C#6:1 A5:.5 G5:.5 E5:2|F5:1 A5:1 G5:1 B4:1|C5:3 r:1'],
 B:['Fmaj7|Fm6|Em7|A7|Dm7|G7|C6|G7','A5:1 C6:1 E6:2|D6:1.5 C6:.5 G#5:2|G5:1 B5:1 D6:1 B5:1|C#6:1 E6:1 A5:2|F5:1 A5:1 D6:1 C6:1|B5:1 D6:1 F5:1 G5:1|E5:1 G5:1 C6:2|B5:3 r:1'],
 I:['Cmaj7|Am7|Dm7|G7','r:4|r:4|r:4|r:4'],O:['Fmaj7|Em7|Dm7 G7|C6','A5:2 C6:2|B5:2 G5:2|F5:1 D5:1 B4:2|C5:4']},
 a:{I:[['cmp','pno',.42],['prc','',.3,'brush']],A:[['mel','cla',.56],['cmp','pno',.38],['bas','bas',.5,'k'],['prc','',.34,'brush']],A2:[['mel','pno',.62],['cmp','gtr',.38],['orn','vib',.22],['bas','bas',.52,'k'],['prc','',.38,'brush']],B:[['mel','flt',.5],['cmp','pno',.36],['pad','str',.24],['bas','bas',.5,'h'],['prc','',.3,'brush']],A3:[['mel','cla',.5],['har','vib',.3],['cmp','pno',.36],['orn','glo',.09],['bas','bas',.52,'k'],['prc','',.38,'brush']],O:[['mel','pno',.5],['cmp','gtr',.32],['bas','bas',.4,'w']]}},
village:{n:'덕과 마을 길',bpm:104,b:3,f:'I A A2 B A3 B2 A2 O',s:{
 A:['G|G|C|G|Em|Am7|D|G','D5:1 G5:1 A5:1|B5:1.5 A5:.5 G5:1|E5:1 G5:1 A5:1|D5:3|B5:1 D6:1 B5:1|A5:1.5 G5:.5 E5:1|D5:1 E5:.5 G5:.5 A5:1|G5:3'],
 B:['C|G/B|Am7|Em|C|G/B|Am7|D','E6:1.5 D6:.5 B5:1|D6:2 B5:1|A5:1 B5:.5 A5:.5 G5:1|E5:3|G5:1 A5:1 B5:1|D6:1.5 B5:.5 A5:1|G5:1 E5:1 G5:1|A5:3'],
 I:['G|G|C|D','r:3|r:3|r:3|r:3'],O:['C|G/B|D|G','E5:1 G5:1 A5:1|B5:3|A5:1 E5:1 D5:1|G5:3']},
 a:{I:[['arp','kot',.46],['prc','',.42,'jang']],A:[['mel','kot',.7],['arp','gtr',.32],['bas','piz',.5,'w'],['prc','',.42,'jang']],A2:[['mel','flt',.56],['orn','kot',.36],['arp','kot',.32],['bas','bas',.48,'w'],['prc','',.48,'jang']],B:[['mel','flt',.54],['har','kot',.4],['pad','str',.24],['bas','bas',.48,'w'],['prc','',.36,'jang']],A3:[['mel','kot',.66],['mel','rec',.28],['cnt','cel2',.32],['bas','bas',.5,'w'],['prc','',.5,'jang']],B2:[['mel','rec',.46],['arp','kot',.36],['pad','str',.22],['bas','bas',.48,'w'],['prc','',.42,'jang']],O:[['mel','flt',.42],['arp','kot',.36]]}},
inside:{n:'나무 교실',bpm:90,b:4,sw:.08,f:'I A A2 B A3 O',s:{
 A:['F|Dm7|Gm7|C7|Am7|Dm7|Gm7 C7|F','A5:.5 F5:.5 C5:1 F5:1 A5:1|C6:1 A5:1 F5:2|Bb5:.5 G5:.5 D5:1 G5:1 Bb5:1|A5:1 G5:1 E5:2|C6:.5 A5:.5 E5:1 A5:1 C6:1|D6:1 C6:.5 A5:.5 F5:2|G5:1 Bb5:1 A5:.5 G5:.5 E5:1|F5:3 r:1'],
 B:['Bbmaj7|C|Am7|Dm7|Gm7|C7|F|C7','D6:1.5 C6:.5 Bb5:1 F5:1|E5:1 G5:1 C6:2|A5:1 C6:1 E6:1 C6:1|D6:2 A5:2|Bb5:1 D6:1 G5:1 Bb5:1|C6:1 Bb5:.5 A5:.5 G5:2|A5:1 F5:1 C5:2|G5:3 r:1'],
 I:['F|Gm7|F|C7','r:4|r:4|r:4|r:4'],O:['Bb|F/A|Gm7 C7|F','D5:1 F5:1 Bb5:2|A5:2 F5:2|G5:1 E5:1 C5:2|F5:4']},
 a:{I:[['cmp','pno',.4]],A:[['mel','rec',.48],['cmp','pno',.36],['bas','piz',.5,'h']],A2:[['mel','pno',.58],['orn','glo',.1],['cmp','gtr',.34],['bas','piz',.5,'b'],['prc','',.26,'soft']],B:[['mel','cla',.5],['arp','pno',.32],['pad','str',.18],['bas','bas',.44,'h']],A3:[['mel','rec',.42],['har','cla',.28],['mel','cel',.16,12],['cmp','pno',.34],['bas','piz',.5,'b'],['prc','',.28,'soft']],O:[['mel','pno',.46],['bas','piz',.4,'w']]}},
night:{n:'별이 잘 보이는 마당',bpm:62,b:4,f:'I A B A2 B2 O',s:{
 A:['Gmaj7|F#m7|Em7|D|Gmaj7|A|Bm7|Bm7','F#5:1 B5:1 D6:2|C#6:1.5 A5:.5 F#5:2|G5:1 B5:1 D6:1 B5:1|A5:3 r:1|F#5:1 B5:1 D6:1 F#6:1|E6:1.5 D6:.5 C#6:2|D6:3 r:1|r:4'],
 B:['Em7|A|D/F#|Gmaj7|Em7|A|D|D','B4:1 E5:1 G5:2|A5:1 G5:.5 E5:.5 C#5:2|D5:1 F#5:1 A5:2|B5:3 r:1|G5:1 B5:1 E6:1 D6:1|C#6:1 B5:1 A5:1 E5:1|F#5:3 r:1|r:4'],
 I:['Gmaj7|D|Gmaj7|D','r:4|r:4|r:4|r:4'],O:['Gmaj7|F#m7|Em7|Dadd9','B5:2 D6:2|A5:2 F#5:2|G5:2 E5:2|F#5:4']},
 a:{I:[['arp','pno',.36]],A:[['mel','pno',.54],['arp','hrp',.3],['pad','str',.16]],B:[['mel','flt',.42],['arp','pno',.3],['pad','str',.24],['bas','bas',.36,'w']],A2:[['mel','vib',.46],['orn','cel',.2],['arp','hrp',.3],['pad','str',.2],['bas','bas',.34,'w']],B2:[['mel','cla',.4],['arp','pno',.3],['cnt','cel2',.28],['pad','str',.2],['bas','bas',.36,'w']],O:[['mel','box',.34],['arp','hrp',.26]]}},
forest:{n:'솔숲의 숨',bpm:82,b:4,f:'I A B A2 B2 O',s:{
 A:['Am7|D|Am7|D|Fmaj7|G|Am|Am','E5:1 A5:1 C6:1 B5:1|A5:1 F#5:1 D5:2|E5:1 A5:1 C6:1 E6:1|D6:3 r:1|C6:1.5 A5:.5 F5:1 A5:1|B5:1 D6:1 G5:2|A5:3 r:1|r:4'],
 B:['C|G/B|Fmaj7|C/E|Dm7|G|Am|G','G5:1 C6:1 E6:2|D6:1 B5:1 G5:2|A5:1 C6:1 F6:1 E6:1|C6:3 r:1|D6:1 A5:1 F5:1 A5:1|B5:1 G5:1 D6:1 B5:1|C6:2 A5:2|B5:3 r:1'],
 I:['Am7|D|Am7|D','r:4|r:4|r:4|r:4'],O:['Fmaj7|G|Am7|Am','C6:2 A5:2|B5:2 G5:2|A5:3 r:1|r:4']},
 a:{I:[['arp','hrp',.44]],A:[['mel','flt',.54],['arp','hrp',.4],['bas','bas',.4,'w']],B:[['mel','oboe',.48],['arp','hrp',.38],['pad','str',.28],['cnt','hrn',.24],['bas','bas',.44,'h']],A2:[['mel','oca',.42],['orn','cel',.2],['arp','gtr',.36],['cnt','cel2',.34],['bas','bas',.44,'h'],['prc','',.24,'soft']],B2:[['mel','flt',.52],['har','cla',.28],['arp','hrp',.38],['pad','str',.32],['cnt','hrn',.22],['bas','bas',.46,'h']],O:[['mel','flt',.4],['arp','hrp',.32]]}},
rain:{n:'빗소리 듣는 날',bpm:72,b:4,f:'I A B A2 B2 O',s:{
 A:['Am9|Fmaj7|C/E|G|Am9|Fmaj7|Dm7|E7','r:1 E5:.5 A5:.5 B5:1 C6:1|A5:2 E5:1 C5:1|r:1 G5:.5 C6:.5 D6:1 E6:1|B5:3 r:1|r:1 E5:.5 A5:.5 B5:1 C6:1|E6:1.5 D6:.5 C6:1 A5:1|F5:1 A5:1 D6:1 C6:1|B5:2 G#5:2'],
 B:['F|G|Em7|Am7|F|G|C|E7','A5:1 C6:1 F6:2|D6:1 B5:1 G5:2|B5:1 G5:1 E5:2|C6:3 r:1|A5:1 C6:1 F6:1 E6:1|D6:1 E6:.5 D6:.5 B5:2|C6:1 G5:1 E5:2|G#5:3 r:1'],
 I:['Am9|Fmaj7|Am9|Fmaj7','r:4|r:4|r:4|r:4'],O:['Fmaj7|G|Am9|Am9','A5:2 C6:2|B5:2 D5:2|E5:3 r:1|r:4']},
 a:{I:[['arp','pno',.38]],A:[['mel','pno',.56],['arp','gtr',.32],['bas','bas',.4,'w']],B:[['mel','vib',.46],['arp','pno',.32],['pad','str',.22],['bas','bas',.42,'h']],A2:[['mel','cla',.46],['arp','pno',.32],['orn','vib',.22],['bas','piz',.42,'h']],B2:[['mel','flt',.44],['cnt','cel2',.34],['arp','pno',.32],['pad','str',.24],['bas','bas',.42,'h']],O:[['mel','vib',.36],['arp','pno',.28]]}},
fest:{n:'덕과초 잔칫날',bpm:128,b:4,f:'I A A2 B A3 B2 A2 O',s:{
 A:['D|G|D|A|D|G|A|D','F#5:.5 F#5:.5 A5:1 B5:.5 A5:.5 F#5:1|G5:.5 A5:.5 B5:1 D6:1 B5:1|A5:.5 B5:.5 A5:.5 F#5:.5 D5:1 F#5:1|E5:3 r:1|F#5:.5 F#5:.5 A5:1 B5:.5 D6:.5 A5:1|G5:.5 B5:.5 D6:1 E6:1 D6:1|C#6:.5 B5:.5 A5:1 E5:.5 G5:.5 C#5:1|D5:3 r:1'],
 B:['Bm|F#m|G|D|Em|A|D|A','B5:1 D6:1 F#6:1 D6:1|C#6:1 A5:1 F#5:2|B5:1 D6:1 G5:1 B5:1|A5:3 r:1|G5:.5 A5:.5 B5:1 E6:1 D6:1|C#6:1 E6:1 A5:2|D6:.5 C#6:.5 B5:1 A5:1 F#5:1|E5:3 r:1'],
 I:['D|D|G|A','r:4|r:4|r:4|r:4'],O:['G|D/F#|A|D','B5:1 D6:1 G5:1 B5:1|A5:3 r:1|C#6:1 A5:1 E5:1 G5:1|D5:1 A5:1 D6:2']},
 a:{I:[['cmp','kot',.44],['prc','',.6,'pung']],A:[['mel','rec',.52],['cmp','acc',.24],['bas','bas',.56,'b'],['prc','',.6,'pung']],A2:[['mel','flt',.54],['har','oboe',.32],['cmp','gtr',.44],['arp','kot',.3],['bas','bas',.58,'b'],['prc','',.66,'pung']],B:[['mel','acc',.46],['cnt','hrn',.28],['cmp','gtr',.42],['pad','str',.24],['bas','bas',.56,'b'],['prc','',.52,'pung']],A3:[['mel','kot',.66],['mel','rec',.34],['cmp','acc',.22],['bas','bas',.58,'b'],['prc','',.66,'pung']],B2:[['mel','flt',.5],['har','cla',.32],['orn','glo',.1],['cmp','gtr',.42],['bas','bas',.58,'b'],['prc','',.6,'pung']],O:[['mel','rec',.5],['mel','flt',.3,12],['cmp','gtr',.44],['bas','bas',.56,'b'],['prc','',.6,'pung']]}}};
// 같은 가락을 다른 옷으로: 마음속 이야기, 마지막 장면
SONGS.soft={n:'마음속 이야기',bpm:66,b:4,tr:-7,f:'I A B A2 O',s:SONGS.title.s,a:{I:[['arp','pno',.34,12]],A:[['mel','pno',.56,12],['arp','hrp',.3,12]],B:[['mel','cel2',.48],['arp','pno',.32,12],['pad','str',.22]],A2:[['mel','cla',.46],['arp','hrp',.32,12],['pad','str',.24],['bas','bas',.36,'w']],O:[['mel','pno',.46,12],['pad','str',.16]]}};
SONGS.end={n:'기다림꽃',bpm:80,b:4,f:'I A B A2 B2 A3 O',s:SONGS.title.s,a:{I:[['arp','hrp',.46],['pad','str',.16]],A:[['mel','flt',.58],['arp','hrp',.4],['pad','str',.24]],B:[['mel','oboe',.54],['arp','pno',.36],['cnt','cel2',.38],['pad','str',.3],['bas','bas',.46,'h']],A2:[['mel','str',.42],['har','hrn',.3],['arp','hrp',.44],['bas','bas',.5,'h'],['orn','glo',.1]],B2:[['mel','cla',.5],['har','flt',.32],['arp','hrp',.42],['pad','str',.36],['cnt','hrn',.28],['bas','bas',.5,'h']],A3:[['mel','flt',.54],['mel','str',.36],['mel','cel',.24,12],['arp','hrp',.46],['cnt','hrn',.3],['pad','str',.3],['bas','bas',.52,'h'],['prc','',.3,'swell']],O:[['mel','pno',.56],['arp','hrp',.38],['pad','str',.24]]}};
const PRC={ // 박자 안의 자리(8분음표), 악기, 세기
 soft:{4:[[0,'shk',.4],[1,'shk',.22],[2,'shk',.5],[3,'shk',.22],[4,'shk',.36],[5,'shk',.22],[6,'shk',.5],[7,'shk',.26]],3:[[0,'shk',.4],[2,'shk',.26],[4,'shk',.3],[5,'shk',.18]]},
 walk:{4:[[0,'kik',.55],[4,'kik',.5],[2,'brs',.5],[6,'brs',.5],[1,'shk',.3],[3,'shk',.36],[5,'shk',.3],[7,'shk',.36],[7,'wbl',.12]]},
 samba:{4:[[0,'kik',.55],[3,'kik',.3],[4,'kik',.5],[0,'shk',.5],[1,'shk',.3],[2,'shk',.42],[3,'shk',.3],[4,'shk',.5],[5,'shk',.3],[6,'shk',.42],[7,'shk',.34],[3,'rim',.26],[6,'rim',.26],[2,'cng',.24],[7,'cnl',.26]]},
 brush:{4:[[0,'brs',.2],[2,'brs',.52],[4,'brs',.2],[6,'brs',.52],[0,'cym',.16],[2,'cym',.2],[3,'cym',.1],[4,'cym',.16],[6,'cym',.2],[7,'cym',.1],[0,'kik',.3]]},
 jang:{3:[[0,'cnl',.62],[0,'kik',.36],[2,'cng',.3],[3,'cng',.42],[4,'cnl',.4],[5,'cng',.34]]},
 pung:{4:[[0,'kik',.75],[4,'kik',.6],[0,'cnl',.5],[2,'cng',.42],[3,'cng',.3],[5,'cnl',.44],[6,'cng',.46],[7,'cng',.32],[2,'tam',.3],[6,'tam',.34],[0,'tri',.08]]},
 swell:{4:[[0,'cym',.2],[4,'tri',.12]]}};
const LOWI={cel2:-12,hrn:-12,bas:0,str:0};
function compile(k){const T=SONGS[k];if(T.ev)return T;const ev=[],B=T.b,tr=T.tr||0;let P=0,sd=k.length*37+k.charCodeAt(0);const R=()=>{sd=(sd*16807+11)%2147483647;return sd/2147483647};const prevV={};
 const F=T.f.split(' ');F.forEach((fs,fi)=>{const S=T.s[fs]||T.s[fs[0]],arr=T.a[fs]||T.a[fs[0]];const bars=S[0].split('|').map(b=>b.split(' ').map(c=>chord(c,tr))),mel=[];let q=0;S[1].split('|').forEach((b,bi)=>{let z=0;for(const n of b.split(' ')){const[a,d]=n.split(':');if(a!=='r')mel.push([q,NF(a)+tr,+d,bi]);q+=+d;z+=+d}if(Math.abs(z-B)>.001)console.log('# 마디 길이',k,fs,bi,z)});
  const CH=t=>{const bi=Math.min(bars.length-1,Math.floor(t/B)),c=bars[bi];return c[Math.floor((t-bi*B)/(B/c.length))]||c[0]};const last=fi===F.length-1;
  for(const[role,ins,v,o]of arr){const push=(t,n,d,w,i2)=>ev.push([P+t,i2||ins,n,d,w*v]);
   if(role==='mel')for(const[t,n,d,bi]of mel){const oc=(typeof o==='number'?o:0)+(ins==='cel2'?-0:0)+(ins==='str'?0:0);const ac=(t%B===0?1.08:t%1?.88:1)*(.95+.1*Math.sin((t/(B*4))*Math.PI));push(t,n+oc,d,ac)}
   else if(role==='har')for(const[t,n,d]of mel){if(d<1)continue;const C=CH(t);let h=n-3;while(!C.t.includes((h+120)%12))h--;push(t,h,d,.9)}
   else if(role==='cnt'){let pv=ins==='cel2'?55:58;for(let b=0;b<bars.length;b++){const n2=bars[b].length>1||b%2?2:1;for(let z=0;z<n2;z++){const C=CH(b*B+z*B/n2+.01);const opt=C.t.slice(1,4).flatMap(x=>[36+x,48+x,60+x]).filter(x=>x>=46&&x<=66);const p=opt.sort((a,b)=>Math.abs(a-pv-(z?1:-1))-Math.abs(b-pv-(z?1:-1)))[0]||pv;push(b*B+z*B/n2,p,B/n2,.9+z*.06);pv=p}}}
   else if(role==='pad'){for(let b=0;b<bars.length;b++)bars[b].forEach((C,i)=>{const d=B/bars[b].length;const V=voice(C,55,3,prevV.pad);prevV.pad=V;V.forEach((n,j)=>push(b*B+i*d,n,d*1.02,j===2?.8:1))})}
   else if(role==='arp'){const oc=typeof o==='number'?o:0;for(let b=0;b<bars.length;b++){const E=B*2,pt=B===4?(b%4===3?[0,2,4,3,1,2,4,5]:[0,2,3,4,3,2,4,2]):(b%2?[0,2,4,3,2,1]:[0,1,3,4,3,2]);for(let e=0;e<E;e++){const C=CH(b*B+e/2);const lo=ins==='mar'||ins==='kot'?55:48;const V=[...voice(C,lo,6)];if(e===0&&last&&b===bars.length-1){V.slice(0,5).forEach((n,i)=>push(b*B+i*.14,n+oc,B,.9));break}if(e>0&&B===4&&(b+e)%11===7)continue;push(b*B+e/2,V[Math.min(pt[e],V.length-1)]+oc,1.2,(e===0?1:e%2?.68:.82))}}}
   else if(role==='str'){for(let b=0;b<bars.length;b++){const hit=B===4?[[0,1],[1.5,.5],[2,.8],[3,.6],[3.5,.42]]:[[0,1],[1,.6],[2,.6]];for(const[t,w]of hit){const C=CH(b*B+t);const V=voice(C,50,4,prevV.g);prevV.g=V;if(t===0)push(b*B,40+((C.b-40+120)%12),1.6,.9);V.forEach((n,i)=>{if(t===0&&i===0)return;push(b*B+t+(t%1?(3-i):i)*.022,n,t%1?.45:.9,w*.62)})}}}
   else if(role==='cmp'){for(let b=0;b<bars.length;b++){const hit=B===3?[1,2]:T.sw>.12?[1,2.5]:[1,3];if(ins==='pno'||ins==='gtr')push(b*B,43+((CH(b*B).b-43+120)%12),B*.5,.7);for(const t of hit){const V=voice(CH(b*B+t),55,3,prevV.c);prevV.c=V;V.forEach((n,i)=>push(b*B+t+i*.012,n,ins==='acc'?.4:.75,.62))}}}
   else if(role==='bas'){for(let b=0;b<bars.length;b++){const L=B===3||o==='w'?[[0,B*.9,0]]:o==='h'?[[0,1.8,0],[2,1.7,1]]:o==='b'?[[0,1.3,0],[1.5,.45,2],[2,1.2,1],[3.5,.45,0]]:[[0,.95,0],[1,.95,2],[2,.95,1],[3,.95,3]];for(const[t,d,w]of L){const C=CH(b*B+t);const two=bars[b].length>1&&t>=B/2;const bs=33+((C.b-33+120)%12),fi5=C.t[2],th=C.t[1];let n=bs;if(!two){if(w===1){n=33+((fi5-33+120)%12)}else if(w===2){n=33+((th-33+120)%12)}else if(w===3){const nx=33+((CH(Math.min(bars.length*B-.1,(b+1)*B)).b-33+120)%12);n=nx+(nx>=bs?-1:1)}}if(ins==='piz'&&n<40)n+=12;push(b*B+t,n,d,w===0?1:.82)}}}
   else if(role==='orn'){for(let b=1;b<bars.length;b+=2){const C=CH(b*B+B-1);const V=voice(C,ins==='kot'?62:76,4);const gap=!mel.some(m=>m[0]>b*B+B-1.2&&m[0]<(b+1)*B-.1);const t0=b*B+(gap?B-1.5:B-.5);(gap?[0,1,3]:[2]).forEach((x,i)=>push(t0+i*.5,V[x],1,1-i*.12))}}
   else if(role==='prc'){const Q=PRC[o][B]||PRC.soft[B];for(let b=0;b<bars.length;b++){if(fi===0&&b<2&&F.length>3)continue;for(const[e,d,w]of Q)ev.push([P+b*B+e/2,d,60,.3,w*v]);if(b===bars.length-1&&!last&&o!=='soft'&&B===4)ev.push([P+b*B+3.5,'tam',60,.3,.22*v])}}}
  P+=bars.length*B});
 const sw=T.sw||0;for(const e of ev){const fr=((e[0]%1)+1)%1;if(sw&&Math.abs(fr-.5)<.03)e[0]+=sw*.5;e[5]=(R()-.5)*.018;e[4]*=.94+R()*.12;if(typeof e[1]==='string'&&!(e[1] in SMP0))console.log('# 악기 없음',e[1])}
 ev.sort((a,b)=>a[0]-b[0]);T.ev=ev;T.len=P;return T}
const SMP0=SAMPLES;

// 곡마다 실제로 그려서 잰 크기(LUFS)를 고르게 맞추는 값
const SGAIN={title:1.12,spring1:1.2,spring2:1.17,summer1:1.15,summer2:1.5,autumn1:1.2,autumn2:1.23,winter1:1.36,winter2:1.29,village:1.3,inside:1.5,night:1.6,forest:1.27,rain:1.45,fest:1.1,soft:1.45,end:1.06};
