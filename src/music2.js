// ===== 음악 둘째 묶음: 장소와 사람마다 다른 곡 =====
Object.assign(PRC,{
 waltz:{3:[[0,'kik',.36],[2,'brs',.4],[4,'brs',.4],[1,'shk',.12],[3,'shk',.16],[5,'shk',.2]]},
 gut:{3:[[0,'kik',.56],[0,'cnl',.5],[2,'cng',.34],[3,'cnl',.42],[4,'cng',.3],[5,'cnl',.34]]},
 ganggang:{4:[[0,'kik',.7],[0,'cnl',.5],[2,'cnl',.3],[3,'cng',.36],[4,'kik',.45],[4,'cng',.4],[6,'cnl',.4],[7,'cng',.3]]},
 march:{4:[[0,'kik',.66],[4,'kik',.6],[2,'snr',.4],[6,'snr',.42],[7,'snr',.2],[0,'cym',.1],[3,'snr',.14],[5,'snr',.14]]},
 drip:{4:[[0,'kik',.22],[3,'tri',.12],[6,'wbl',.09]],3:[[0,'kik',.2],[4,'tri',.1]]},
 beat:{4:[[0,'kik',.56],[2,'rim',.34],[3,'kik',.3],[6,'rim',.36],[0,'hat',.3],[1,'hat',.16],[2,'hat',.26],[3,'hat',.16],[4,'hat',.3],[5,'hat',.16],[6,'hat',.26],[7,'hat',.2]]},
 clip:{4:[[0,'wbl',.3],[1,'wbl',.14],[2,'wbl',.26],[4,'wbl',.3],[5,'wbl',.14],[6,'wbl',.26],[0,'kik',.3],[4,'kik',.26]]},
 scis:{4:[[0,'tri',.12],[1,'rim',.4],[2,'rim',.3],[4,'rim',.42],[5,'rim',.3],[6,'tam',.4],[0,'kik',.6],[4,'kik',.5]]}});
Object.assign(SONGS,{
spring3:{n:'벚꽃 버스',bpm:88,b:3,f:'I A B A2 C A3 O',s:{
 A:['D|Dmaj7|G|D/F#|Bm7|Em7|A7|D','F#5:2 A5:1|D6:2 C#6:1|B5:1 A5:1 G5:1|A5:3|F#5:2 B5:1|G5:1 F#5:1 E5:1|C#5:1 E5:1 G5:1|F#5:3'],
 B:['G|A|F#m7|Bm7|Em7|A7|D|A7','B5:1 D6:1 G6:1|E6:2 C#6:1|A5:1 C#6:1 E6:1|D6:2 B5:1|G5:1 B5:1 D6:1|C#6:1 B5:1 A5:1|F#5:3|E5:3'],
 C:['Gm6|D/F#|Em7|A7|F#m7|Bm7|Em7|A7sus4','Bb5:2 A5:1|A5:2 F#5:1|G5:1 A5:1 B5:1|A5:3|C#6:2 A5:1|B5:2 F#5:1|G5:1 F#5:1 E5:1|D5:3'],
 I:['D|G|D|A7sus4','r:3|r:3|r:3|r:3'],O:['G|D/F#|Em7 A7|Dadd9','B5:1 A5:1 G5:1|F#5:3|E5:1.5 C#5:1.5|D5:3']},
 a:{I:[['arp','hrp',.42]],A:[['mel','flt',.52],['arp','hrp',.4],['bas','bas',.42,'w']],B:[['mel','oboe',.48],['cmp','pno',.36],['pad','str',.24],['bas','bas',.44,'w'],['prc','',.24,'waltz']],A2:[['mel','cla',.48],['har','flt',.26],['arp','hrp',.38],['cnt','cel2',.3],['bas','bas',.44,'w'],['prc','',.24,'waltz']],C:[['mel','str',.4],['arp','pno',.36],['cnt','hrn',.24],['bas','bas',.44,'w']],A3:[['mel','flt',.5],['mel','cel',.2,12],['arp','hrp',.42],['pad','str',.28],['bas','bas',.46,'w'],['prc','',.26,'waltz']],O:[['mel','pno',.5],['arp','hrp',.3]]}},
spring4:{n:'씨앗 세는 아침',bpm:116,b:4,sw:.14,f:'I A B A2 B2 A3 O',s:{
 A:['C|F|C|G7|C|F|Dm7 G7|C','E5:.5 E5:.5 G5:1 r:1 C6:1|A5:.5 A5:.5 C6:1 r:1 A5:1|G5:.5 E5:.5 C5:.5 E5:.5 G5:2|F5:1 D5:1 B4:2|E5:.5 E5:.5 G5:1 r:1 E6:1|D6:.5 C6:.5 A5:1 F5:2|A5:.5 F5:.5 D5:1 B5:.5 A5:.5 G5:1|C6:1 G5:1 C5:2'],
 B:['Am|Em|F|C|Dm7|G7|Em7 Am7|Dm7 G7','C6:1.5 B5:.5 A5:1 E5:1|G5:1.5 A5:.5 B5:2|A5:1 F5:1 C6:1 A5:1|G5:3 r:1|F5:.5 G5:.5 A5:1 D6:1 C6:1|B5:1 G5:1 F5:1 D5:1|G5:1 E5:1 A5:1 C6:1|D6:1 A5:1 B5:2'],
 I:['C|F|C|G7','r:4|r:4|r:4|r:4'],O:['F|C|G7|C','A5:1 C6:1 F6:2|E6:2 C6:2|D6:1 B5:1 G5:2|C6:4']},
 a:{I:[['cmp','piz',.4],['prc','',.3,'soft']],A:[['mel','mar',.62],['cmp','piz',.38],['bas','piz',.5,'h'],['prc','',.3,'soft']],B:[['mel','cla',.46],['cmp','gtr',.38],['bas','bas',.48,'h'],['prc','',.34,'walk']],A2:[['mel','oca',.42],['orn','glo',.12],['cmp','gtr',.4],['bas','piz',.5,'q'],['prc','',.36,'walk']],B2:[['mel','flt',.5],['har','cla',.28],['str','gtr',.38],['cnt','cel2',.26],['bas','bas',.48,'h'],['prc','',.36,'walk']],A3:[['mel','mar',.56],['mel','rec',.3],['cmp','acc',.2],['bas','piz',.52,'q'],['prc','',.38,'walk']],O:[['mel','box',.36],['arp','gtr',.3]]}},
summer3:{n:'매미와 낮잠',bpm:84,b:4,sw:.1,f:'I A B A2 C A3 O',s:{
 A:['Fmaj7|Fmaj7|Gm7|C7|Fmaj7|D7|Gm7 C7|Fmaj7','A5:1.5 C6:1.5 E5:1|C5:3 r:1|D5:1.5 F5:1.5 A5:1|G5:3 r:1|A5:1.5 C6:1.5 E6:1|D6:1.5 C6:.5 F#5:2|G5:1 Bb5:1 E5:2|F5:3 r:1'],
 B:['Bbmaj7|Am7|Gm7|Fmaj7|Bbmaj7|Am7 D7|Gm7|C7sus4','D6:2 A5:1 F5:1|C6:2 G5:1 E5:1|Bb5:1.5 A5:.5 G5:1 D5:1|A5:3 r:1|D6:1 F6:1.5 D6:.5 Bb5:1|C6:1 E5:1 F#5:1 A5:1|Bb5:2 G5:1 D5:1|G5:3 r:1'],
 C:['Dm7|Bbmaj7|Gm7|C7|Dm7|G7|Gm7|C7','F5:1 A5:1 D6:2|D6:1 C6:1 A5:2|Bb5:1 D6:1 G5:2|E5:1 G5:1 Bb5:2|A5:1.5 F5:.5 D5:2|B5:1.5 G5:.5 F5:2|D5:1 G5:1 Bb5:1 D6:1|C6:3 r:1'],
 I:['Fmaj7|Gm7|Fmaj7|C7sus4','r:4|r:4|r:4|r:4'],O:['Bbmaj7|Am7|Gm7 C7|Fmaj7','D6:2 A5:2|C6:2 G5:2|Bb5:2 G5:2|A5:4']},
 a:{I:[['str','gtr',.36],['prc','',.26,'samba']],A:[['mel','vib',.46],['str','gtr',.36],['bas','bas',.46,'b'],['prc','',.28,'samba']],B:[['mel','flt',.44],['cmp','gtr',.36],['pad','str',.2],['bas','bas',.46,'b'],['prc','',.28,'samba']],A2:[['mel','cla',.44],['orn','vib',.2],['str','gtr',.36],['bas','bas',.46,'b'],['prc','',.3,'samba']],C:[['mel','oca',.4],['arp','gtr',.34],['cnt','cel2',.26],['bas','bas',.44,'h'],['prc','',.2,'soft']],A3:[['mel','flt',.42],['har','vib',.24],['str','gtr',.36],['bas','bas',.46,'b'],['prc','',.3,'samba']],O:[['mel','vib',.36],['str','gtr',.28]]}},
summer4:{n:'소나기 지나간 뒤',bpm:120,b:3,f:'I A A2 B A3 C A2 O',s:{
 A:['G|Em7|C|D|G|Bm7|C D|G','D5:1 G5:1 B5:1|E6:2 B5:1|C6:1 B5:1 G5:1|A5:3|D5:1 G5:1 B5:1|F#6:2 D6:1|E6:1.5 C6:.5 A5:1|G5:3'],
 B:['C|G/B|Am7|D7|C|G/B|Am7|D7','G5:1 C6:1 E6:1|D6:3|C6:1 B5:1 A5:1|F#5:3|E5:1 G5:1 C6:1|B5:2 G5:1|A5:1 C6:1 E6:1|D6:3'],
 C:['Em|Bm|C|G|Am7|Em7|F|D7sus4','B5:2 G5:1|F#5:2 D5:1|E5:1 G5:1 C6:1|B5:3|C6:2 A5:1|G5:2 E5:1|F5:1 A5:1 C6:1|G5:3'],
 I:['G|C|G|D','r:3|r:3|r:3|r:3'],O:['C|G/B|Am7 D7|G','E6:2 C6:1|D6:2 B5:1|C6:1.5 F#5:1.5|G5:3']},
 a:{I:[['arp','mar',.4]],A:[['mel','rec',.48],['arp','mar',.36],['bas','piz',.5,'w']],A2:[['mel','flt',.5],['har','rec',.26],['arp','hrp',.38],['bas','bas',.44,'w'],['prc','',.3,'waltz']],B:[['mel','oboe',.46],['arp','hrp',.4],['pad','str',.26],['bas','bas',.46,'w'],['prc','',.26,'waltz']],A3:[['mel','mar',.56],['orn','glo',.12],['cmp','gtr',.38],['bas','piz',.5,'w'],['prc','',.3,'waltz']],C:[['mel','cla',.46],['arp','pno',.34],['cnt','cel2',.32],['bas','bas',.44,'w']],O:[['mel','rec',.42],['arp','hrp',.34]]}},
autumn3:{n:'단풍 우편',bpm:96,b:4,sw:.12,f:'I A B A2 C A3 O',s:{
 A:['Am7|D7|Gmaj7|Cmaj7|Am7|B7|Em7|Em7','E5:.5 A5:.5 C6:1.5 B5:.5 A5:1|F#5:1.5 A5:.5 D6:2|B5:.5 A5:.5 G5:1.5 D5:.5 B4:1|E5:3 r:1|E5:.5 A5:.5 C6:1.5 D6:.5 E6:1|D#6:1.5 B5:.5 F#5:2|G5:1 F#5:.5 E5:.5 B5:2|E5:3 r:1'],
 B:['C|G/B|Am7|Em7|C|D|Bm7|B7','G5:1 E5:1 C6:2|B5:1 D6:1 G5:2|C6:1.5 B5:.5 A5:1 E5:1|G5:3 r:1|E6:1.5 D6:.5 C6:1 G5:1|A5:1 D6:1 F#5:2|D6:1 B5:1 A5:1 F#5:1|D#5:3 r:1'],
 C:['Em|D|C|G|Am7|Em7|F#m7|B7','B5:2 G5:1 E5:1|A5:2 F#5:1 D5:1|G5:1.5 A5:.5 E5:2|D5:3 r:1|C6:2 A5:2|B5:2 G5:2|A5:1 C#6:1 E6:1 C#6:1|B5:3 r:1'],
 I:['Am7|D7|Em7|Em7','r:4|r:4|r:4|r:4'],O:['Am7|B7|Em7|Em','C6:2 A5:2|B5:2 D#5:2|E5:4|r:4']},
 a:{I:[['cmp','gtr',.4],['prc','',.26,'brush']],A:[['mel','cla',.5],['cmp','gtr',.38],['bas','bas',.48,'h'],['prc','',.3,'brush']],B:[['mel','acc',.34],['cmp','pno',.36],['cnt','cel2',.3],['bas','bas',.48,'h'],['prc','',.3,'brush']],A2:[['mel','pno',.54],['orn','vib',.2],['cmp','gtr',.34],['bas','bas',.5,'q'],['prc','',.34,'brush']],C:[['mel','cel2',.44],['arp','hrp',.36],['pad','str',.24],['bas','bas',.42,'w']],A3:[['mel','cla',.46],['har','acc',.18],['str','gtr',.36],['cnt','cel2',.28],['bas','bas',.5,'q'],['prc','',.34,'brush']],O:[['mel','pno',.44],['arp','gtr',.3]]}},
autumn4:{n:'허수아비의 춤',bpm:138,b:3,f:'I A A2 B A3 C B2 A2 O',s:{
 A:['Dm|Dm|C|Dm|Dm|Gm|A7|Dm','D5:1 F5:1 A5:1|A5:1.5 G5:.5 F5:1|G5:1 E5:1 C5:1|D5:3|D5:1 F5:1 A5:1|Bb5:1.5 A5:.5 G5:1|E5:1 G5:1 C#5:1|D5:3'],
 B:['F|C|Bb|F|Gm|Dm|Em7|A7','A5:1 C6:1 F6:1|E6:1.5 D6:.5 C6:1|D6:1 Bb5:1 F5:1|A5:3|Bb5:1 D6:1 G5:1|A5:1 F5:1 D5:1|G5:1 B5:1 E5:1|C#5:3'],
 C:['Bbmaj7|C|Am7|Dm|Bbmaj7|C|D|A7','F5:2 D5:1|E5:2 G5:1|C6:1 A5:1 E5:1|F5:3|D6:2 Bb5:1|C6:2 G5:1|F#5:1 A5:1 D6:1|C#6:3'],
 I:['Dm|Dm|Dm|A7','r:3|r:3|r:3|r:3'],O:['Gm|Dm|A7|Dm','Bb5:1 G5:1 D5:1|F5:3|E5:1 C#5:1 A4:1|D5:3']},
 a:{I:[['cmp','piz',.44],['prc','',.4,'gut']],A:[['mel','acc',.38],['cmp','piz',.4],['bas','piz',.54,'w'],['prc','',.42,'gut']],A2:[['mel','cla',.46],['har','acc',.2],['cmp','gtr',.38],['bas','bas',.5,'w'],['prc','',.44,'gut']],B:[['mel','rec',.46],['str','gtr',.4],['bas','bas',.5,'w'],['prc','',.42,'gut']],A3:[['mel','kot',.62],['orn','mar',.2],['cmp','piz',.36],['bas','bas',.5,'w'],['prc','',.46,'gut']],C:[['mel','oboe',.42],['arp','hrp',.36],['pad','str',.24],['bas','bas',.44,'w']],B2:[['mel','flt',.46],['har','rec',.26],['str','gtr',.38],['cnt','hrn',.22],['bas','bas',.5,'w'],['prc','',.44,'gut']],O:[['mel','acc',.32],['cmp','piz',.36],['bas','piz',.5,'w'],['prc','',.34,'gut']]}},
winter3:{n:'가장 조용한 아침',bpm:70,b:4,f:'I A B A2 B2 O',s:{
 A:['Eb|Bb/D|Cm7|Abmaj7|Eb/G|Abmaj7|Fm7 Bb7|Eb','r:1 Bb4:1 Eb5:1 G5:1|F5:2 D5:2|r:1 Eb5:1 G5:1 Bb5:1|C6:3 Bb5:1|G5:1.5 Ab5:.5 Bb5:2|C6:1 Eb6:1 G5:2|Ab5:1 F5:1 D5:2|Eb5:4'],
 B:['Abmaj7|Eb/G|Fm7|Bb7|Gm7|Cm7|Fm7|Bb7sus4','C6:1 Eb6:1 G6:2|Eb6:1 Bb5:1 G5:2|Ab5:1 C6:1 F6:2|D6:3 r:1|Bb5:1.5 D6:.5 F6:2|Eb6:1 C6:1 G5:2|Ab5:1 G5:1 F5:1 C6:1|Bb5:3 r:1'],
 I:['Eb|Abmaj7|Eb|Bb7sus4','r:4|r:4|r:4|r:4'],O:['Abmaj7|Eb/G|Fm7 Bb7|Eb','Eb6:2 C6:2|Bb5:3 r:1|Ab5:2 D5:2|Eb5:4']},
 a:{I:[['arp','cel',.3]],A:[['mel','box',.44],['arp','hrp',.32],['pad','str',.16]],B:[['mel','cel',.4],['arp','pno',.32],['pad','str',.24],['bas','bas',.36,'w']],A2:[['mel','flt',.44],['mel','glo',.1,12],['arp','hrp',.36],['pad','str',.24],['bas','bas',.4,'w']],B2:[['mel','str',.36],['arp','cel',.24],['arp','hrp',.3],['cnt','hrn',.26],['bas','bas',.42,'h']],O:[['mel','box',.36],['arp','hrp',.26]]}},
winter4:{n:'난롯가의 주전자',bpm:92,b:4,sw:.2,f:'I A B A2 C A3 O',s:{
 A:['Bbmaj7|G7|Cm7|F7|Dm7|G7|Cm7 F7|Bb6','F5:1 D5:.5 F5:.5 Bb5:2|A5:.5 B5:.5 D6:1 F5:2|Eb5:1 G5:.5 Bb5:.5 C6:2|A5:3 r:1|F5:1 A5:.5 C6:.5 D6:2|B5:1 A5:.5 G5:.5 F5:2|Eb5:1 G5:1 A5:1 C6:1|Bb5:3 r:1'],
 B:['Ebmaj7|F7|Dm7|Gm7|Cm7|F7|Bbmaj7|F7','G5:1 Bb5:1 D6:2|C6:1 A5:1 Eb5:2|F5:1 A5:1 C6:2|Bb5:3 r:1|Eb6:1 D6:.5 C6:.5 G5:2|A5:1 C6:1 Eb6:1 C6:1|D6:2 Bb5:1 F5:1|C6:3 r:1'],
 C:['Gm7|C7|Fmaj7|Dm7|Gm7|C7|Cm7|F7','D6:1.5 Bb5:.5 G5:2|E5:1 G5:1 Bb5:2|A5:1.5 C6:.5 E6:2|D6:3 r:1|Bb5:1 G5:1 D5:2|E5:1 G5:1 C6:2|Eb6:1.5 C6:.5 G5:2|A5:3 r:1'],
 I:['Bbmaj7|G7|Cm7|F7','r:4|r:4|r:4|r:4'],O:['Ebmaj7|Dm7|Cm7 F7|Bb6','G5:2 Bb5:2|A5:2 F5:2|G5:2 A5:2|Bb5:4']},
 a:{I:[['cmp','pno',.4],['prc','',.26,'brush']],A:[['mel','cla',.48],['cmp','pno',.38],['bas','bas',.52,'q'],['prc','',.32,'brush']],B:[['mel','vib',.46],['cmp','pno',.34],['bas','bas',.52,'q'],['prc','',.32,'brush']],A2:[['mel','pno',.56],['orn','vib',.2],['bas','bas',.54,'q'],['prc','',.36,'brush']],C:[['mel','flt',.44],['cmp','pno',.34],['cnt','cel2',.3],['bas','bas',.48,'h'],['prc','',.26,'brush']],A3:[['mel','cla',.46],['har','vib',.26],['cmp','pno',.36],['bas','bas',.54,'q'],['prc','',.36,'brush']],O:[['mel','pno',.46],['bas','bas',.46,'h'],['prc','',.2,'brush']]}},
night2:{n:'별 헤는 밤',bpm:62,b:4,f:'I A B A2 C O',s:{
 A:['Dbmaj7|Ab/C|Bbm7|Gbmaj7|Dbmaj7|Fm7|Gbmaj7|Ab7sus4','F5:2 Ab5:2|Eb5:3 r:1|Db5:1 F5:1 Ab5:2|Bb5:3 r:1|C6:2 Ab5:1 F5:1|Eb5:2 Ab5:2|F5:1 Bb5:1 Db6:2|Db6:3 r:1'],
 B:['Gbmaj7|Ab|Fm7|Bbm7|Ebm7|Ab7|Dbmaj7|Dbmaj7','Bb5:2 Db6:1 F6:1|Eb6:3 C6:1|Ab5:2 C6:2|Db6:3 r:1|Bb5:1 Gb5:1 Eb5:2|C6:1 Gb5:1 Eb5:2|F5:4|r:4'],
 C:['Bbm7|Fm7|Gbmaj7|Dbmaj7|Ebm7|Bbm7|Gbmaj7|Ab7sus4','F5:1 Db6:1 Ab5:2|C6:1 Ab5:1 Eb5:2|Bb5:1.5 Db6:.5 F5:2|Ab5:3 r:1|Gb5:1 Bb5:1 Eb6:2|Db6:1 Bb5:1 F5:2|Bb5:2 F6:2|Eb6:3 r:1'],
 I:['Dbmaj7|Gbmaj7|Dbmaj7|Gbmaj7','r:4|r:4|r:4|r:4'],O:['Gbmaj7|Ab7|Dbmaj7|Dbadd9','Bb5:2 F5:2|Gb5:2 Eb5:2|F5:4|r:4']},
 a:{I:[['arp','pno',.32]],A:[['mel','pno',.46,0],['arp','hrp',.28],['pad','str',.14]],B:[['mel','vib',.4],['arp','pno',.28],['cnt','cel2',.28],['pad','str',.18]],A2:[['mel','box',.32,12],['mel','flt',.32],['arp','hrp',.3],['pad','str',.2],['bas','bas',.32,'w']],C:[['mel','cla',.4],['arp','pno',.28],['pad','str',.22],['cnt','hrn',.18],['bas','bas',.34,'w']],O:[['mel','pno',.4],['arp','cel',.18]]}},
night3:{n:'콩떡이의 자장가',bpm:76,b:3,f:'I A A2 B A3 O',s:{
 A:['Bb|F/A|Gm7|Eb|Bb/D|Eb|F7|Bb','D5:2 F5:1|C5:2 F5:1|D5:1 G5:1 Bb5:1|G5:3|F5:2 Bb5:1|G5:1 Bb5:1 Eb6:1|C6:1 A5:1 F5:1|Bb5:3'],
 B:['Gm7|Dm7|Ebmaj7|Bb/D|Cm7|Gm7|Cm7|F7sus4','Bb5:2 D6:1|A5:2 F5:1|G5:1 Bb5:1 D6:1|D6:2 Bb5:1|Eb6:2 C6:1|D6:2 Bb5:1|G5:1 Eb5:1 G5:1|C6:3'],
 I:['Bb|Eb|Bb|F7','r:3|r:3|r:3|r:3'],O:['Eb|Bb/D|F7|Bb','G5:2 Eb5:1|F5:2 D5:1|A4:1 C5:1 Eb5:1|D5:3']},
 a:{I:[['arp','box',.26]],A:[['mel','box',.42],['arp','hrp',.28]],A2:[['mel','oca',.36],['arp','hrp',.32],['pad','str',.16]],B:[['mel','cla',.4],['arp','pno',.3],['pad','str',.2],['cnt','cel2',.26]],A3:[['mel','flt',.4],['mel','cel',.16,12],['arp','hrp',.32],['pad','str',.22],['bas','bas',.32,'w']],O:[['mel','box',.32],['arp','hrp',.22]]}},
rain2:{n:'처마 끝',bpm:86,b:4,f:'I A B A2 C O',s:{
 A:['Fm9|Dbmaj7|Ab|Eb|Fm9|Dbmaj7|Bbm7|C7','C5:.5 F5:.5 Ab5:1 G5:.5 Ab5:1.5|F5:1 C6:2 r:1|C6:.5 Bb5:.5 Ab5:1 Eb5:2|G5:1 Bb5:2 r:1|C5:.5 F5:.5 Ab5:1 G5:.5 C6:1.5|Db6:1 C6:1 Ab5:2|F5:1 Bb5:1 Db6:2|C6:2 E5:2'],
 B:['Ab|Eb/G|Fm7|Dbmaj7|Ab/C|Bbm7|Db Eb|Ab','Eb6:1.5 Db6:.5 C6:2|Bb5:1.5 C6:.5 G5:2|Ab5:1 C6:1 F5:2|F5:1 Ab5:1 Db6:2|C6:1 Ab5:1 Eb5:2|Db5:1 F5:1 Bb5:2|Ab5:1 F5:1 G5:1 Bb5:1|Ab5:3 r:1'],
 C:['Dbmaj7|Eb|Cm7|Fm7|Dbmaj7|Eb|Fm7|C7','F5:2 C6:2|Bb5:3 G5:1|Eb5:1 G5:1 Bb5:2|Ab5:3 r:1|Db6:1 C6:1 F5:2|G5:1 Bb5:1 Eb6:2|C6:3 r:1|G5:2 E5:2'],
 I:['Fm9|Dbmaj7|Fm9|C7','r:4|r:4|r:4|r:4'],O:['Dbmaj7|Eb|Ab|Ab','Ab5:2 F5:2|G5:2 Bb5:2|Ab5:4|r:4']},
 a:{I:[['arp','mar',.36]],A:[['mel','vib',.44],['arp','mar',.32],['bas','piz',.42,'h']],B:[['mel','pno',.52],['arp','gtr',.3],['pad','str',.2],['bas','bas',.42,'h']],A2:[['mel','oboe',.4],['arp','mar',.32],['orn','vib',.2],['cnt','cel2',.28],['bas','piz',.42,'h']],C:[['mel','cel2',.44],['arp','pno',.32],['pad','str',.22],['bas','bas',.4,'w']],O:[['mel','vib',.36],['arp','mar',.26]]}},
forest2:{n:'나뭇잎 사이로',bpm:80,b:3,f:'I A B A2 C B2 O',s:{
 A:['E|C#m7|A|E/G#|F#m7|B7|G#m7 C#m7|F#m7 B7','B4:1 E5:1 G#5:1|B5:2 G#5:1|A5:1 G#5:1 E5:1|B5:3|A5:1 C#6:1 E6:1|D#6:2 B5:1|B5:1.5 G#5:1.5|A5:1.5 F#5:1.5'],
 B:['A|B|G#m7|C#m7|A|B7|E|B7sus4','E6:2 C#6:1|D#6:1 B5:1 F#5:1|G#5:1 B5:1 D#6:1|E6:3|C#6:1 A5:1 E5:1|F#5:1 A5:1 D#5:1|E5:3|F#5:3'],
 C:['C#m|G#m|A|E|F#m7|C#m7|A|B7','E6:1.5 D#6:.5 C#6:1|B5:2 G#5:1|A5:1 C#6:1 E5:1|G#5:3|A5:1.5 G#5:.5 F#5:1|G#5:2 E5:1|C#5:1 E5:1 A5:1|B5:3'],
 I:['E|A|E|A','r:3|r:3|r:3|r:3'],O:['A|E/G#|F#m7 B7|Eadd9','C#6:2 A5:1|B5:3|A5:1.5 F#5:1.5|E5:3']},
 a:{I:[['arp','hrp',.36]],A:[['mel','oca',.42],['arp','hrp',.36],['orn','cel',.14]],B:[['mel','flt',.46],['arp','pno',.32],['pad','str',.24],['bas','bas',.4,'w']],A2:[['mel','cla',.44],['har','oca',.22],['arp','hrp',.36],['cnt','cel2',.28],['bas','bas',.4,'w']],C:[['mel','oboe',.42],['arp','gtr',.34],['cnt','hrn',.22],['pad','str',.22],['bas','bas',.4,'w']],B2:[['mel','flt',.46],['har','cla',.26],['arp','hrp',.38],['pad','str',.28],['bas','bas',.42,'w']],O:[['mel','oca',.36],['arp','hrp',.28]]}},
village2:{n:'윗마을 골목',bpm:108,b:4,sw:.16,f:'I A B A2 C A3 O',s:{
 A:['A|F#m7|D|E7|A/C#|D|Bm7 E7|A','E5:.5 A5:.5 C#6:1 B5:.5 A5:.5 E5:1|F#5:.5 A5:.5 C#6:1 A5:2|D6:1 C#6:.5 B5:.5 A5:1 F#5:1|G#5:3 r:1|E5:.5 A5:.5 C#6:1 E6:2|D6:.5 C#6:.5 B5:1 A5:1 F#5:1|B5:1 D6:1 G#5:1 B5:1|A5:3 r:1'],
 B:['D|A/C#|Bm7|E7|C#m7|F#m7|Bm7|E7','F#5:1 A5:1 D6:1.5 A5:.5|C#6:2 E5:2|D6:1 B5:1 F#5:1 A5:1|G#5:2 B5:2|E6:1.5 C#6:.5 G#5:2|A5:1 C#6:1 F#5:2|D5:1 F#5:1 B5:1 D6:1|E6:3 r:1'],
 C:['F#m|C#m|D|A|Bm7|F#m7|D|E7','C#6:1 A5:1 F#5:2|E5:1 G#5:1 C#6:2|D6:1.5 C#6:.5 A5:2|E5:3 r:1|D6:1 B5:1 F#5:2|A5:1 F#5:1 C#5:2|F#5:1 A5:1 D6:1 F#6:1|E6:3 r:1'],
 I:['A|D|A|E7','r:4|r:4|r:4|r:4'],O:['D|A/C#|Bm7 E7|A','F#5:1 A5:1 D6:2|C#6:3 r:1|B5:1 D6:1 G#5:2|A5:4']},
 a:{I:[['cmp','gtr',.42],['prc','',.28,'walk']],A:[['mel','acc',.36],['cmp','gtr',.38],['bas','piz',.52,'h'],['prc','',.3,'walk']],B:[['mel','flt',.48],['str','gtr',.36],['bas','bas',.48,'h'],['prc','',.3,'walk']],A2:[['mel','oboe',.42],['har','cla',.26],['cmp','piz',.36],['bas','bas',.5,'q'],['prc','',.34,'walk']],C:[['mel','pno',.52],['arp','gtr',.32],['cnt','cel2',.28],['pad','str',.18],['bas','bas',.46,'h'],['prc','',.22,'soft']],A3:[['mel','acc',.34],['mel','rec',.26],['cmp','gtr',.38],['bas','bas',.5,'q'],['prc','',.36,'walk']],O:[['mel','acc',.32],['str','gtr',.32],['bas','bas',.42,'h']]}},
river1:{n:'두꺼비호',bpm:66,b:3,f:'I A A2 B A3 O',s:{
 A:['G|G|Em|D|C|G|Am7 D|G','D5:1.5 E5:.5 G5:1|A5:1.5 B5:.5 A5:1|G5:1.5 E5:.5 D5:1|E5:3|G5:1.5 A5:.5 C6:1|B5:1.5 A5:.5 G5:1|E5:1.5 D5:1.5|G5:3'],
 B:['Em|Bm|C|G|Am|Em|C|D','B5:1.5 D6:.5 E6:1|D6:1.5 B5:.5 A5:1|G5:1.5 E5:.5 G5:1|B5:3|C6:1.5 A5:.5 E5:1|G5:1.5 E5:.5 B4:1|E5:1 G5:1 C6:1|A5:3'],
 I:['G|C|G|D','r:3|r:3|r:3|r:3'],O:['C|G/B|Am7 D|G','E5:1 G5:1 E5:1|D5:3|E5:1.5 D5:1.5|G4:3']},
 a:{I:[['arp','kot',.36]],A:[['mel','cla',.46],['arp','kot',.32],['bas','bas',.4,'w']],A2:[['mel','flt',.46],['arp','kot',.32],['cnt','cel2',.32],['bas','bas',.42,'w'],['prc','',.24,'jang']],B:[['mel','oboe',.42],['arp','hrp',.36],['pad','str',.26],['bas','bas',.42,'w']],A3:[['mel','cel2',.44],['mel','flt',.28],['arp','kot',.34],['pad','str',.24],['bas','bas',.44,'w'],['prc','',.26,'jang']],O:[['mel','cla',.38],['arp','kot',.28]]}},
river2:{n:'물비늘',bpm:98,b:4,f:'I A B A2 C A3 O',s:{
 A:['Cadd9|G/B|Am7|Em7|F|C/E|Dm7|G','E5:.5 G5:.5 D6:1 C6:.5 G5:1.5|D6:1 B5:1 G5:2|C6:.5 B5:.5 A5:1 E5:2|G5:3 r:1|A5:.5 C6:.5 F6:1 E6:.5 C6:1.5|G5:1 C6:1 E6:2|D6:.5 C6:.5 A5:1 F5:2|G5:1 A5:1 B5:2'],
 B:['Am|F|C|G|Am|F|Dm7|Gsus4','C6:1.5 E6:.5 A5:2|A5:1.5 C6:.5 F5:2|G5:1 E5:1 C6:2|B5:3 r:1|E6:1.5 D6:.5 C6:2|A5:1 C6:1 F6:1 C6:1|D6:1.5 A5:.5 F5:2|C6:2 D6:2'],
 C:['Fmaj7|Em7|Dm7|C|Fmaj7|Em7 Am7|Dm7|G7','E6:2 C6:2|D6:2 B5:2|C6:1.5 A5:.5 F5:2|E5:3 r:1|A5:1 C6:1 E6:2|G5:1 B5:1 C6:1 E5:1|F5:1 A5:1 D6:1 C6:1|B5:3 r:1'],
 I:['Cadd9|Fmaj7|Cadd9|Gsus4','r:4|r:4|r:4|r:4'],O:['Fmaj7|G|Cadd9|Cadd9','A5:2 E6:2|D6:2 B5:2|C6:4|r:4']},
 a:{I:[['arp','hrp',.4]],A:[['mel','flt',.46],['arp','hrp',.38],['bas','bas',.42,'h']],B:[['mel','cla',.46],['arp','gtr',.36],['pad','str',.22],['bas','bas',.44,'h'],['prc','',.26,'soft']],A2:[['mel','rec',.42],['har','flt',.24],['arp','hrp',.38],['cnt','cel2',.3],['bas','bas',.44,'h'],['prc','',.28,'soft']],C:[['mel','pno',.5],['arp','hrp',.34],['pad','str',.26],['bas','bas',.42,'w']],A3:[['mel','flt',.46],['orn','glo',.1],['arp','mar',.32],['arp','hrp',.26],['cnt','hrn',.2],['bas','bas',.46,'h'],['prc','',.3,'soft']],O:[['mel','pno',.42],['arp','hrp',.3]]}},
beach1:{n:'물새 바닷가',bpm:132,b:3,f:'I A A2 B A3 C B2 A2 O',s:{
 A:['Bb|Eb|Bb/D|F|Gm7|Eb|Cm7 F7|Bb','F5:2 Bb5:1|G5:1 Bb5:1 Eb6:1|D6:2 Bb5:1|C6:3|Bb5:1 D6:1 F6:1|Eb6:1.5 D6:.5 Bb5:1|C6:1.5 A5:1.5|Bb5:3'],
 B:['Eb|F|Dm7|Gm7|Eb|F|Bb|F7sus4','G5:1 Bb5:1 D6:1|C6:2 A5:1|F5:1 A5:1 D6:1|Bb5:3|Eb6:1 D6:1 C6:1|A5:1 C6:1 F6:1|D6:3|C6:3'],
 C:['Gm|Dm|Eb|Bb|Cm7|Gm|Ab|F7','D6:2 Bb5:1|A5:2 F5:1|G5:1 Bb5:1 Eb6:1|D6:3|Eb6:2 C6:1|Bb5:2 G5:1|C6:1 Ab5:1 Eb5:1|F5:3'],
 I:['Bb|Eb|Bb|F','r:3|r:3|r:3|r:3'],O:['Eb|Bb/D|Cm7 F7|Bbadd9','G5:1 Bb5:1 Eb6:1|D6:3|C6:1.5 A5:1.5|Bb5:3']},
 a:{I:[['str','gtr',.4]],A:[['mel','acc',.36],['str','gtr',.38],['bas','bas',.46,'w']],A2:[['mel','flt',.48],['har','acc',.18],['str','gtr',.38],['bas','bas',.48,'w'],['prc','',.32,'waltz']],B:[['mel','oboe',.42],['arp','hrp',.38],['pad','str',.26],['bas','bas',.48,'w'],['prc','',.26,'waltz']],A3:[['mel','rec',.46],['orn','glo',.1],['str','gtr',.38],['cnt','hrn',.22],['bas','bas',.48,'w'],['prc','',.32,'waltz']],C:[['mel','cla',.46],['arp','hrp',.38],['cnt','cel2',.32],['bas','bas',.44,'w']],B2:[['mel','str',.36],['mel','flt',.32],['arp','hrp',.4],['cnt','hrn',.26],['bas','bas',.5,'w'],['prc','',.32,'waltz']],O:[['mel','acc',.32],['str','gtr',.32]]}},
beach2:{n:'숨비소리',bpm:64,b:4,f:'I A B A2 O',s:{
 A:['Dm9|Bbmaj7|F/A|C|Dm9|Bbmaj7|Gm7|Asus4 A','A5:3 D6:1|F6:1.5 E6:.5 D6:2|C6:1 A5:1 F5:2|G5:3 r:1|A5:3 D6:1|D6:1.5 C6:.5 A5:2|Bb5:1 D6:1 G5:2|E5:2 C#5:2'],
 B:['Bb|C|Am7|Dm7|Gm7|C7|F|A7','D6:1.5 F6:.5 Bb5:2|C6:1.5 E6:.5 G5:2|C6:1 E6:1 A5:2|F5:3 r:1|G5:1 Bb5:1 D6:2|C6:1 Bb5:1 E5:2|A5:3 r:1|G5:2 C#5:2'],
 I:['Dm9|Bbmaj7|Dm9|Bbmaj7','r:4|r:4|r:4|r:4'],O:['Bbmaj7|C|Dm9|Dm9','D6:2 A5:2|G5:2 E5:2|D5:4|r:4']},
 a:{I:[['arp','hrp',.36],['pad','str',.14]],A:[['mel','flt',.46],['arp','hrp',.34],['pad','str',.18]],B:[['mel','cel2',.44],['arp','pno',.32],['pad','str',.26],['bas','bas',.4,'w']],A2:[['mel','oboe',.4],['mel','flt',.22,12],['arp','hrp',.36],['cnt','hrn',.26],['pad','str',.26],['bas','bas',.42,'h']],O:[['mel','flt',.36],['arp','hrp',.28]]}},
cave1:{n:'굴 안의 등불',bpm:82,b:4,f:'I A B A2 C O',s:{
 A:['Dm7|Dm7|G|Dm7|Dm7|Am7|G|Dm7','D5:.5 A5:1.5 r:1 F5:1|G5:.5 A5:.5 E5:2 r:1|B5:.5 D6:1.5 r:1 G5:1|A5:3 r:1|D5:.5 A5:1.5 r:1 C6:1|B5:.5 C6:.5 E5:2 r:1|D5:.5 G5:.5 B5:1 G5:2|A5:3 r:1'],
 B:['Bbmaj7|C|Am7|Dm7|Bbmaj7|C|Em7|Asus4','D6:1 F5:1 A5:2|G5:1 E5:1 C6:2|A5:1 C6:1 E6:2|D6:3 r:1|F6:1 D6:1 A5:2|E6:1 C6:1 G5:2|B5:1 D6:1 G5:2|E5:3 r:1'],
 C:['Gm7|Dm7|Gm7|Dm7|Bbmaj7|F|Gm7|A7','Bb5:1.5 A5:.5 G5:2|F5:1.5 E5:.5 D5:2|D6:1.5 Bb5:.5 G5:2|A5:3 r:1|D6:1 C6:1 A5:2|C6:1 A5:1 F5:2|G5:1 Bb5:1 D6:2|C#6:3 r:1'],
 I:['Dm7|Dm7|G|Dm7','r:4|r:4|r:4|r:4'],O:['Dm7|G|Dm7|Dm7','A5:2 F5:2|G5:2 B5:2|D5:4|r:4']},
 a:{I:[['arp','mar',.34],['prc','',.4,'drip']],A:[['mel','vib',.42],['arp','mar',.3],['bas','piz',.46,'h'],['prc','',.4,'drip']],B:[['mel','cla',.42],['arp','kot',.3],['pad','str',.18],['bas','bas',.42,'h'],['prc','',.36,'drip']],A2:[['mel','oca',.38],['orn','cel',.18],['arp','mar',.32],['bas','piz',.46,'h'],['prc','',.42,'drip']],C:[['mel','cel2',.42],['arp','hrp',.32],['pad','str',.22],['bas','bas',.42,'w'],['prc','',.3,'drip']],O:[['mel','vib',.36],['arp','mar',.26]]}},
cave2:{n:'수정이 자라는 소리',bpm:74,b:4,f:'I A B A2 B2 O',s:{
 A:['F#m9|Dmaj7|A|E|F#m9|Dmaj7|Bm7|C#7sus4','C#6:1 E6:1 G#5:2|F#5:1 A5:1 C#6:2|E6:1.5 C#6:.5 A5:2|B5:3 r:1|C#6:1 E6:1 G#6:2|F#6:1 E6:1 C#6:2|D6:1 B5:1 F#5:2|G#5:3 r:1'],
 B:['Dmaj7|E|C#m7|F#m7|Dmaj7|E|A|C#7','A5:1 C#6:1 F#6:2|G#6:1 E6:1 B5:2|G#5:1 B5:1 E6:2|C#6:3 r:1|F#6:1.5 E6:.5 A5:2|B5:1 E6:1 G#5:2|A5:3 r:1|F5:2 B5:2'],
 I:['F#m9|Dmaj7|F#m9|Dmaj7','r:4|r:4|r:4|r:4'],O:['Dmaj7|E|F#m9|F#m9','F#5:2 C#6:2|B5:2 G#5:2|A5:4|r:4']},
 a:{I:[['arp','cel',.28]],A:[['mel','glo',.24],['arp','hrp',.34],['pad','str',.18],['prc','',.3,'drip']],B:[['mel','box',.36],['arp','cel',.24],['pad','str',.24],['bas','bas',.38,'w']],A2:[['mel','flt',.38],['mel','glo',.1,12],['arp','hrp',.36],['cnt','cel2',.26],['pad','str',.22],['prc','',.32,'drip']],B2:[['mel','vib',.4],['arp','cel',.24],['arp','pno',.24],['pad','str',.26],['bas','bas',.4,'h']],O:[['mel','box',.3],['arp','hrp',.26]]}},
cave3:{n:'깊은 물가',bpm:68,b:3,f:'I A B A2 C O',s:{
 A:['Cm|Gm/Bb|Ab|Eb/G|Fm7|Cm/Eb|Dm7|G7','G5:2 Eb5:1|D5:2 G5:1|C6:1.5 Bb5:.5 Ab5:1|Bb5:3|Ab5:1 G5:1 F5:1|G5:2 C5:1|F5:1 A5:1 C6:1|B5:3'],
 B:['Abmaj7|Bb|Gm7|Cm7|Fm7|Bb7|Eb|G7','Eb6:2 C6:1|D6:2 Bb5:1|Bb5:1 D6:1 F6:1|Eb6:3|C6:1 Ab5:1 F5:1|D5:1 F5:1 Ab5:1|G5:3|F5:3'],
 C:['Cm|Fm|Cm|Gm|Ab|Eb/G|Fm7|G7','C5:1 G5:1 C6:1|Ab5:2 F5:1|Eb5:1 G5:1 Eb6:1|D6:3|C6:2 Eb5:1|Bb5:2 G5:1|Ab5:1 C6:1 Eb6:1|D6:3'],
 I:['Cm|Abmaj7|Cm|G7','r:3|r:3|r:3|r:3'],O:['Abmaj7|G7|Cm|Cm','C6:2 Eb5:1|D5:3|C5:3|r:3']},
 a:{I:[['arp','hrp',.34],['pad','str',.14]],A:[['mel','cel2',.44],['arp','hrp',.34],['prc','',.3,'drip']],B:[['mel','oboe',.4],['arp','pno',.32],['pad','str',.26],['bas','bas',.4,'w']],A2:[['mel','cla',.42],['arp','hrp',.34],['orn','vib',.2],['cnt','hrn',.24],['bas','bas',.4,'w'],['prc','',.3,'drip']],C:[['mel','str',.36],['arp','hrp',.36],['cnt','cel2',.3],['bas','bas',.42,'w']],O:[['mel','cel2',.36],['arp','hrp',.28]]}},
cave4:{n:'별이 떨어진 자리',bpm:78,b:4,f:'I A B A2 B2 A3 O',s:{
 A:['Bb|F/A|Gm7|Eb|Bb/D|Ebmaj7|Cm7|F7sus4 F7','F5:1 Bb5:1 C6:1 D6:1|F6:3 D6:1|D6:1 C6:1 Bb5:1 G5:1|Bb5:4|F5:1 Bb5:1 C6:1 D6:1|G6:2 F6:1 Eb6:1|D6:1.5 Eb6:.5 C6:1 G5:1|Bb5:2 A5:2'],
 B:['Gm|Dm7|Eb|Bb|Gm|C7|Ebmaj7|F','D6:1.5 Eb6:.5 D6:1 Bb5:1|A5:1 C6:1 F6:2|G6:1.5 F6:.5 Eb6:1 Bb5:1|D6:3 r:1|D6:1.5 Eb6:.5 D6:1 G6:1|Bb6:1.5 A6:.5 G6:1 E6:1|G6:1 F6:1 Eb6:1 D6:1|C6:3 r:1'],
 I:['Bb|Ebmaj7|Bb|F7sus4','r:4|r:4|r:4|r:4'],O:['Eb|Bb/D|Cm7 F7|Bbadd9','G5:2 F5:2|D5:3 r:1|C5:2 A4:2|Bb4:4']},
 a:{I:[['arp','cel',.26],['pad','str',.16]],A:[['mel','box',.36],['arp','hrp',.36],['pad','str',.2]],B:[['mel','flt',.42],['arp','hrp',.38],['pad','str',.28],['bas','bas',.42,'h']],A2:[['mel','oboe',.42],['arp','pno',.34],['cnt','cel2',.32],['pad','str',.28],['bas','bas',.44,'h']],B2:[['mel','str',.38],['har','hrn',.26],['arp','hrp',.42],['cnt','cel2',.3],['bas','bas',.48,'h'],['prc','',.3,'swell']],A3:[['mel','flt',.46],['mel','cel',.18,12],['mel','str',.28],['arp','hrp',.42],['cnt','hrn',.28],['bas','bas',.48,'h'],['prc','',.32,'swell']],O:[['mel','pno',.44],['arp','cel',.22],['pad','str',.18]]}},
cafe:{n:'두 집 찻잔',bpm:112,b:3,sw:.1,f:'I A B A2 C A3 O',s:{
 A:['Gmaj7|E7|Am7|D7|Bm7|Em7|Am7 D7|G6','B5:2 F#5:1|G#5:2 B5:1|C6:1 B5:1 A5:1|F#5:3|D6:2 A5:1|G5:1 B5:1 E6:1|C6:1.5 A5:1.5|B5:3'],
 B:['Cmaj7|Cm6|Bm7|E7|Am7|D7|Gmaj7|D7','E6:1 G5:1 B5:1|Eb6:2 C6:1|D6:1 F#5:1 A5:1|G#5:3|C6:1 E6:1 G5:1|F#5:1 A5:1 C6:1|B5:3|A5:3'],
 C:['Em7|A7|Dmaj7|Bm7|Em7|A7|Am7|D7','G5:1 B5:1 D6:1|C#6:2 G5:1|F#5:1 A5:1 C#6:1|D6:3|B5:1 G5:1 E5:1|C#5:1 E5:1 G5:1|C6:2 A5:1|F#5:3'],
 I:['Gmaj7|E7|Am7|D7','r:3|r:3|r:3|r:3'],O:['Cmaj7|Bm7|Am7 D7|Gmaj7','E6:2 B5:1|D6:2 A5:1|C6:1.5 F#5:1.5|G5:3']},
 a:{I:[['cmp','pno',.4],['prc','',.24,'waltz']],A:[['mel','cla',.44],['cmp','pno',.36],['bas','bas',.5,'w'],['prc','',.26,'waltz']],B:[['mel','vib',.44],['cmp','gtr',.34],['bas','bas',.5,'w'],['prc','',.26,'waltz']],A2:[['mel','pno',.54],['orn','vib',.16],['bas','bas',.5,'w'],['prc','',.3,'waltz']],C:[['mel','flt',.42],['cmp','pno',.34],['cnt','cel2',.28],['bas','bas',.48,'w'],['prc','',.22,'waltz']],A3:[['mel','acc',.32],['har','cla',.24],['cmp','pno',.34],['bas','bas',.52,'w'],['prc','',.3,'waltz']],O:[['mel','vib',.38],['cmp','pno',.3]]}},
barn:{n:'누렁이 걸음',bpm:88,b:4,sw:.12,f:'I A B A2 B2 A3 O',s:{
 A:['F|Bb|F|C7|F|Bb|C7|F','C5:1 F5:1 A5:.5 G5:.5 F5:1|D5:1 F5:1 Bb5:2|A5:1 F5:.5 G5:.5 A5:1 C6:1|G5:3 r:1|C5:1 F5:1 A5:.5 G5:.5 F5:1|Bb5:1 D6:1 F5:2|E5:1 G5:1 Bb5:.5 A5:.5 G5:1|F5:3 r:1'],
 B:['Bb|F/A|Gm7|C7|Bb|F/A|Gm7 C7|F','D6:1.5 C6:.5 Bb5:2|C6:1.5 A5:.5 F5:2|Bb5:1 G5:1 D5:1 G5:1|E5:3 r:1|F5:1 Bb5:1 D6:2|C6:1 A5:1 F5:2|G5:1 Bb5:1 E5:1 G5:1|F5:3 r:1'],
 I:['F|Bb|F|C7','r:4|r:4|r:4|r:4'],O:['Bb|F/A|C7|F','D5:1 F5:1 Bb5:2|A5:3 r:1|G5:1 E5:1 C5:2|F5:4']},
 a:{I:[['bas','bas',.5,'h'],['prc','',.4,'clip']],A:[['mel','cla',.46],['cmp','gtr',.38],['bas','bas',.54,'h'],['prc','',.42,'clip']],B:[['mel','oca',.4],['cmp','piz',.38],['bas','bas',.52,'h'],['prc','',.4,'clip']],A2:[['mel','hrn',.42,-12],['mel','rec',.3],['cmp','gtr',.38],['bas','bas',.54,'h'],['prc','',.44,'clip']],B2:[['mel','flt',.44],['har','cla',.26],['str','gtr',.36],['cnt','cel2',.26],['bas','bas',.52,'h'],['prc','',.42,'clip']],A3:[['mel','acc',.34],['har','rec',.26],['cmp','gtr',.38],['bas','bas',.54,'q'],['prc','',.46,'clip']],O:[['mel','cla',.4],['cmp','gtr',.32],['bas','bas',.44,'h'],['prc','',.26,'clip']]}},
post:{n:'만 이천 걸음',bpm:126,b:4,f:'I A A2 B A3 O',s:{
 A:['Eb|Ab|Bb7|Eb|Cm7|Fm7|Bb7|Eb','G5:.5 Bb5:.5 r:.5 G5:.5 Eb5:1 Bb5:1|C6:.5 Bb5:.5 r:.5 Ab5:.5 C6:2|D6:.5 Bb5:.5 r:.5 F5:.5 Ab5:1 F5:1|G5:3 r:1|Eb6:.5 C6:.5 r:.5 G5:.5 Bb5:1 G5:1|Ab5:.5 C6:.5 r:.5 Eb6:.5 C6:2|Bb5:.5 D6:.5 F6:1 Ab5:1 D5:1|Eb5:3 r:1'],
 B:['Ab|Eb/G|Fm7|Bb7|Gm7|Cm7|F7|Bb7','C6:1 Eb6:1 Ab5:2|Bb5:1 G5:1 Eb5:2|Ab5:1 F5:1 C6:1 Ab5:1|D6:3 r:1|F6:1 D6:1 Bb5:2|Eb6:1 C6:1 G5:2|A5:1 C6:1 Eb6:1 A5:1|Bb5:3 r:1'],
 I:['Eb|Ab|Eb|Bb7','r:4|r:4|r:4|r:4'],O:['Ab|Eb/G|Fm7 Bb7|Eb','C6:1 Ab5:1 Eb5:2|G5:3 r:1|Ab5:1 C6:1 D6:1 F5:1|Eb5:4']},
 a:{I:[['cmp','piz',.42],['prc','',.32,'soft']],A:[['mel','rec',.46],['cmp','piz',.38],['bas','piz',.5,'h'],['prc','',.32,'soft']],A2:[['mel','cla',.44],['har','rec',.24],['str','gtr',.36],['bas','bas',.48,'b'],['prc','',.36,'walk']],B:[['mel','flt',.46],['arp','hrp',.36],['pad','str',.2],['bas','bas',.48,'h'],['prc','',.32,'walk']],A3:[['mel','mar',.52],['orn','glo',.1],['cmp','gtr',.36],['bas','piz',.52,'b'],['prc','',.38,'walk']],O:[['mel','rec',.4],['str','gtr',.32],['bas','bas',.4,'h']]}},
library:{n:'책보의 서가',bpm:86,b:4,f:'I A B A2 C O',s:{
 A:['Cmaj7|Am7|Dm7|G7|Em7|Am7|Dm7 G7|C6','G5:1 E5:.5 G5:.5 B5:2|C6:1 A5:.5 G5:.5 E5:2|F5:1 A5:.5 C6:.5 D6:2|B5:3 r:1|G5:1 B5:.5 D6:.5 E6:2|C6:1 E6:.5 C6:.5 A5:2|F5:1 A5:1 B5:1 D6:1|C6:3 r:1'],
 B:['Fmaj7|Em7|Dm7|Cmaj7|Fmaj7|Em7 A7|Dm7|G7','A5:1 C6:1 E6:2|D6:1 B5:1 G5:2|F5:1 A5:1 D6:1 A5:1|G5:3 r:1|E6:1 C6:1 A5:2|G5:1 B5:1 C#6:1 E6:1|D6:1.5 A5:.5 F5:2|G5:3 r:1'],
 C:['Am|E7/G#|C/G|D7/F#|Fmaj7|C/E|Dm7|G7sus4','E6:1.5 D6:.5 C6:2|B5:1.5 D6:.5 G#5:2|E5:1 G5:1 C6:2|A5:1.5 F#5:.5 D5:2|C6:1 A5:1 E5:2|G5:1 C6:1 E6:2|D6:1 C6:1 A5:1 F5:1|G5:3 r:1'],
 I:['Cmaj7|Am7|Dm7|G7','r:4|r:4|r:4|r:4'],O:['Fmaj7|Em7|Dm7 G7|C','A5:2 E5:2|G5:2 D5:2|F5:2 B4:2|C5:4']},
 a:{I:[['arp','pno',.34]],A:[['mel','box',.38],['arp','pno',.3],['bas','piz',.4,'h']],B:[['mel','cla',.42],['arp','pno',.32],['pad','str',.18],['bas','bas',.4,'h']],A2:[['mel','pno',.5],['orn','box',.2],['cnt','cel2',.28],['bas','piz',.42,'h']],C:[['mel','oboe',.38],['arp','hrp',.32],['pad','str',.22],['bas','bas',.4,'h']],O:[['mel','box',.32],['arp','pno',.26]]}},
home:{n:'할머니의 아랫목',bpm:74,b:4,f:'I A B A2 O',s:{
 A:['G|Em7|C|D7|G/B|C|Am7 D7|G','D5:1 G5:1 A5:.5 B5:1.5|G5:1 E5:1 B5:2|C6:1 B5:1 G5:.5 E5:1.5|F#5:3 r:1|D5:1 G5:1 A5:.5 B5:1.5|E6:1 D6:1 C6:.5 G5:1.5|A5:1 C6:1 F#5:1 A5:1|G5:3 r:1'],
 B:['C|G/B|Am7|Em7|C|G/B|A7|D7','E6:1.5 D6:.5 C6:1 G5:1|D6:1.5 B5:.5 G5:2|C6:1 A5:1 E5:1 A5:1|B5:3 r:1|G5:1 C6:1 E6:1 C6:1|D6:1.5 C6:.5 B5:2|C#6:1 A5:1 E5:1 G5:1|F#5:3 r:1'],
 I:['G|C|G|D7sus4','r:4|r:4|r:4|r:4'],O:['C|G/B|Am7 D7|G','E5:2 G5:2|D5:3 r:1|C5:1 E5:1 F#5:1 A5:1|G5:4']},
 a:{I:[['arp','gtr',.36]],A:[['mel','pno',.5],['arp','gtr',.32],['bas','bas',.4,'w']],B:[['mel','cel2',.42],['arp','gtr',.32],['pad','str',.2],['bas','bas',.4,'h']],A2:[['mel','cla',.42],['mel','box',.14,12],['arp','gtr',.34],['cnt','cel2',.28],['bas','bas',.42,'h']],O:[['mel','pno',.42],['arp','gtr',.28]]}},
dawn2:{n:'새벽 안개',bpm:68,b:4,f:'I A A2 B O',s:{
 A:['Aadd9|E/G#|F#m7|D|A/C#|Bm7|E7sus4|A','r:2 E5:1 A5:1|B5:3 G#5:1|r:1 A5:1 C#6:1 E6:1|D6:2 A5:2|r:2 E5:1 A5:1|D6:2 B5:1 F#5:1|A5:2 B5:2|A5:4'],
 B:['D|A/C#|Bm7|F#m7|D|A/C#|Bm7|E','F#5:1 A5:1 D6:2|C#6:1 A5:1 E5:2|D6:1 B5:1 F#5:2|A5:3 r:1|D6:1 F#6:1 A5:2|E6:1 C#6:1 A5:2|B5:1 D6:1 F#5:2|G#5:3 r:1'],
 I:['Aadd9|D|Aadd9|D','r:4|r:4|r:4|r:4'],O:['D|E7sus4|Aadd9|Aadd9','F#5:2 A5:2|B5:2 E5:2|A5:4|r:4']},
 a:{I:[['arp','hrp',.3],['pad','str',.1]],A:[['mel','flt',.38],['arp','hrp',.32],['pad','str',.16]],A2:[['mel','oca',.36],['mel','cel',.14,12],['arp','hrp',.34],['pad','str',.22],['bas','bas',.34,'w']],B:[['mel','oboe',.38],['arp','pno',.3],['cnt','hrn',.22],['pad','str',.24],['bas','bas',.38,'w']],O:[['mel','flt',.32],['arp','hrp',.26]]}},
dusk:{n:'해 지는 운동장',bpm:76,b:4,f:'I A B A2 C O',s:{
 A:['Fmaj7|G|Em7|Am7|Dm7|G7|Cmaj7|C7','C6:2 A5:1 E5:1|D6:2 B5:1 G5:1|B5:1 D6:1 G5:2|C6:3 r:1|A5:1.5 C6:.5 F5:2|B5:1.5 D6:.5 F5:2|E5:1 G5:1 B5:2|Bb5:3 r:1'],
 B:['F|Fm6|C/E|A7|Dm7|G7|Em7 A7|Dm7 G7','A5:1 C6:1 F6:2|F6:1 D6:1 Ab5:2|G5:1 C6:1 E6:2|C#6:3 r:1|D6:1.5 C6:.5 A5:2|F5:1 B5:1 D6:2|E6:1 G5:1 C#6:1 E5:1|F5:1 A5:1 B5:2'],
 C:['Am|Em|F|C|Dm7|Am7|Bdim|E7','E6:2 C6:2|B5:2 G5:2|A5:1 C6:1 F5:2|E5:3 r:1|F5:1 A5:1 D6:2|C6:1 A5:1 E5:2|D5:1 F5:1 B5:2|G#5:3 r:1'],
 I:['Fmaj7|G|Cmaj7|Cmaj7','r:4|r:4|r:4|r:4'],O:['F|Fm6|C|Cadd9','A5:2 C6:2|Ab5:2 D5:2|E5:4|r:4']},
 a:{I:[['arp','gtr',.34]],A:[['mel','cla',.44],['arp','gtr',.34],['bas','bas',.42,'w']],B:[['mel','str',.34],['arp','pno',.34],['cnt','cel2',.3],['bas','bas',.44,'h']],A2:[['mel','pno',.5],['orn','vib',.16],['pad','str',.2],['bas','bas',.44,'h']],C:[['mel','oboe',.4],['arp','hrp',.34],['pad','str',.26],['cnt','hrn',.2],['bas','bas',.42,'w']],O:[['mel','cla',.38],['arp','gtr',.28]]}},
fest2:{n:'청군 백군',bpm:138,b:4,f:'I A A2 B A3 C A2 O',s:{
 A:['G|C|G|D|G|C|D7|G','G5:.5 A5:.5 B5:1 D6:1 B5:1|C6:.5 B5:.5 C6:1 E6:2|D6:.5 B5:.5 G5:1 B5:.5 A5:.5 G5:1|A5:3 r:1|G5:.5 A5:.5 B5:1 D6:1 G6:1|E6:.5 D6:.5 C6:1 E6:1 C6:1|D6:.5 C6:.5 A5:1 F#5:1 A5:1|G5:3 r:1'],
 B:['C|G|Am|Em|C|G|A7|D7','E6:1.5 D6:.5 C6:1 G5:1|D6:1.5 C6:.5 B5:1 G5:1|C6:1 B5:1 A5:1 C6:1|B5:3 r:1|G5:1 C6:1 E6:1 G6:1|D6:1 B5:1 G5:2|C#6:1 E6:1 A5:1 C#6:1|D6:3 r:1'],
 C:['Em|Bm|C|G|Em|Bm|C|D','G5:1 G5:1 E5:1 B5:1|F#5:1 F#5:1 D5:1 B5:1|E5:1 G5:1 C6:1 G5:1|B5:3 r:1|E6:1 E6:1 B5:1 G5:1|D6:1 D6:1 B5:1 F#5:1|G5:1 C6:1 E6:1 C6:1|A5:1 D6:1 F#6:2'],
 I:['G|G|C|D','r:4|r:4|r:4|r:4'],O:['C|G/B|D7|G','E6:1 C6:1 G5:2|D6:3 r:1|C6:.5 B5:.5 A5:1 F#5:1 D5:1|G5:1 B5:1 G6:2']},
 a:{I:[['cmp','acc',.24],['prc','',.5,'march']],A:[['mel','rec',.48],['cmp','acc',.22],['bas','bas',.56,'h'],['prc','',.5,'march']],A2:[['mel','flt',.5],['har','cla',.3],['cmp','gtr',.4],['bas','bas',.56,'h'],['prc','',.54,'march']],B:[['mel','oboe',.46],['cnt','hrn',.3],['cmp','gtr',.38],['bas','bas',.56,'h'],['prc','',.5,'march']],A3:[['mel','mar',.56],['mel','rec',.28],['cmp','piz',.4],['bas','bas',.58,'q'],['prc','',.54,'march']],C:[['mel','hrn',.46,-12],['har','cla',.26],['str','gtr',.36],['bas','bas',.56,'h'],['prc','',.54,'march']],O:[['mel','flt',.48],['mel','rec',.3],['cmp','acc',.22],['bas','bas',.56,'h'],['prc','',.5,'march']]}},
fest3:{n:'달 아래 둥근 원',bpm:104,b:4,f:'I A A2 B A3 C A2 A3 O',s:{
 A:['Am|Am|G|Am|Dm|Am|G|Am','A4:1 C5:.5 D5:.5 E5:2|G5:1 E5:.5 D5:.5 C5:1 A4:1|D5:1 G5:.5 E5:.5 D5:2|E5:3 r:1|A5:1 G5:.5 A5:.5 F5:1 D5:1|E5:1 G5:.5 E5:.5 C5:2|D5:1 E5:.5 D5:.5 B4:1 G4:1|A4:3 r:1'],
 B:['C|G|Am|Em|F|C|Dm|E7','G5:1.5 A5:.5 C6:1 G5:1|B5:1 A5:.5 G5:.5 D5:2|C6:1 D6:.5 C6:.5 A5:2|G5:3 r:1|A5:1 C6:.5 D6:.5 C6:1 A5:1|G5:1 E5:.5 G5:.5 C6:2|D6:1 C6:.5 A5:.5 F5:1 A5:1|G#5:3 r:1'],
 C:['F|G|Em|Am|F|G|Am|Am','C6:2 A5:1 F5:1|D6:2 B5:1 G5:1|E6:1.5 D6:.5 B5:1 G5:1|A5:3 r:1|F6:1 E6:.5 D6:.5 C6:2|D6:1 C6:.5 A5:.5 G5:2|A5:1 E5:1 C5:1 E5:1|A5:3 r:1'],
 I:['Am|Am|Am|Am','r:4|r:4|r:4|r:4'],O:['Dm|Am|G|Am','F5:1 A5:1 D5:2|E5:3 r:1|D5:1 B4:1 G4:2|A4:4']},
 a:{I:[['cmp','kot',.4],['prc','',.5,'ganggang']],A:[['mel','cla',.46],['cmp','kot',.36],['bas','bas',.5,'h'],['prc','',.5,'ganggang']],A2:[['mel','flt',.48],['mel','kot',.34],['bas','bas',.52,'h'],['prc','',.54,'ganggang']],B:[['mel','oboe',.42],['arp','kot',.36],['pad','str',.24],['bas','bas',.5,'h'],['prc','',.46,'ganggang']],A3:[['mel','rec',.42],['har','cla',.28],['cmp','gtr',.38],['cnt','cel2',.28],['bas','bas',.54,'b'],['prc','',.58,'ganggang']],C:[['mel','str',.38],['har','flt',.28],['arp','kot',.36],['cnt','hrn',.26],['bas','bas',.5,'h'],['prc','',.44,'ganggang']],O:[['mel','flt',.4],['arp','kot',.32],['prc','',.3,'ganggang']]}},
fest4:{n:'눈사람 행진',bpm:118,b:4,sw:.14,f:'I A A2 B A3 O',s:{
 A:['F|Bb|F|C7|Dm|Gm7|C7|F','A5:.5 r:.5 A5:.5 C6:.5 F5:1 A5:1|Bb5:.5 r:.5 Bb5:.5 D6:.5 F5:2|C6:.5 A5:.5 F5:.5 A5:.5 C6:1 F6:1|E6:3 r:1|F6:.5 r:.5 D6:.5 F6:.5 A5:1 D6:1|Bb5:.5 r:.5 G5:.5 Bb5:.5 D6:2|C6:.5 Bb5:.5 G5:1 E5:1 G5:1|F5:3 r:1'],
 B:['Bb|C|Am7|Dm|Bb|C|F|C7','D6:1 F6:1 Bb5:2|C6:1 E6:1 G5:2|A5:1 C6:1 E6:1 C6:1|D6:3 r:1|D6:1 C6:.5 Bb5:.5 F5:2|E5:1 G5:1 C6:2|A5:1 F5:1 A5:1 C6:1|G5:3 r:1'],
 I:['F|F|Bb|C7','r:4|r:4|r:4|r:4'],O:['Bb|F/A|C7|F','D6:1 Bb5:1 F5:2|C6:3 r:1|E5:1 G5:1 Bb5:1 G5:1|F5:1 A5:1 F6:2']},
 a:{I:[['cmp','piz',.44],['prc','',.32,'soft']],A:[['mel','glo',.24],['mel','piz',.4],['cmp','cla',.2],['bas','piz',.54,'h'],['prc','',.32,'soft']],A2:[['mel','cla',.46],['orn','glo',.12],['cmp','piz',.4],['bas','bas',.52,'q'],['prc','',.38,'walk']],B:[['mel','flt',.46],['har','oboe',.24],['str','gtr',.34],['pad','str',.18],['bas','bas',.5,'h'],['prc','',.34,'walk']],A3:[['mel','rec',.42],['mel','glo',.16],['cmp','acc',.2],['bas','bas',.54,'q'],['prc','',.4,'walk']],O:[['mel','cla',.4],['mel','glo',.14],['cmp','piz',.36],['bas','piz',.5,'h']]}},
fest5:{n:'그네 뛰는 날',bpm:120,b:3,f:'I A A2 B A3 B2 O',s:{
 A:['G|G|Em|Em|C|D|G|D','B4:1 D5:1 E5:1|G5:2 A5:1|B5:1 A5:.5 G5:.5 E5:1|G5:3|E5:1 G5:1 A5:1|A5:1 B5:.5 A5:.5 F#5:1|G5:2 E5:1|D5:3'],
 B:['Em|Bm|C|G|Em|Bm|C|D','E6:1.5 D6:.5 B5:1|D6:1 B5:1 F#5:1|G5:1 A5:.5 G5:.5 E5:1|D5:3|B5:1 E6:1 G6:1|F#6:1 D6:1 B5:1|E6:1.5 D6:.5 C6:1|A5:1 D6:1 A5:1'],
 I:['G|G|Em|D','r:3|r:3|r:3|r:3'],O:['C|G|D|G','E5:1 G5:1 C6:1|B5:2 G5:1|A5:1 F#5:1 D5:1|G5:3']},
 a:{I:[['cmp','kot',.42],['prc','',.5,'jang']],A:[['mel','rec',.46],['arp','kot',.36],['bas','bas',.5,'w'],['prc','',.5,'jang']],A2:[['mel','flt',.48],['har','rec',.26],['arp','kot',.36],['bas','bas',.52,'w'],['prc','',.54,'jang']],B:[['mel','oboe',.44],['str','gtr',.38],['cnt','hrn',.22],['bas','bas',.52,'w'],['prc','',.5,'jang']],A3:[['mel','kot',.58],['mel','cla',.32],['cmp','gtr',.36],['bas','bas',.52,'w'],['prc','',.56,'jang']],B2:[['mel','flt',.46],['har','oboe',.24],['arp','kot',.36],['pad','str',.22],['bas','bas',.52,'w'],['prc','',.54,'jang']],O:[['mel','rec',.42],['arp','kot',.32],['prc','',.36,'jang']]}},
light:{n:'셋을 세고 깜빡',bpm:60,b:3,f:'I A B A2 C O',s:{
 A:['E|B/D#|C#m7|A|E/G#|A|F#m7|B7sus4 B7','G#5:3|F#5:2 B5:1|E5:3|C#6:2 A5:1|B5:3|A5:1 B5:1 C#6:1|A5:2 E5:1|E5:1.5 D#5:1.5'],
 B:['C#m|G#m|A|E|F#m7|C#m|A|B','E6:1.5 D#6:.5 C#6:1|D#6:2 B5:1|C#6:1 A5:1 E5:1|G#5:3|A5:1 C#6:1 E6:1|E6:1.5 C#6:.5 G#5:1|A5:1 C#6:1 A5:1|B5:3'],
 C:['A|B|G#m7|C#m7|A|B|E|E','E6:3|D#6:2 F#6:1|F#6:1 D#6:1 B5:1|E6:3|C#6:1 E6:1 A6:1|F#6:2 D#6:1|E6:3|r:3'],
 I:['E|A|E|A','r:3|r:3|r:3|r:3'],O:['A|B7|E|E','C#6:2 A5:1|A5:1 F#5:1 D#5:1|E5:3|r:3']},
 a:{I:[['arp','pno',.32]],A:[['mel','cel2',.42],['arp','pno',.32]],B:[['mel','hrn',.4,-12],['arp','hrp',.34],['pad','str',.22],['bas','bas',.4,'w']],A2:[['mel','cla',.42],['arp','pno',.32],['cnt','cel2',.3],['pad','str',.22],['bas','bas',.4,'w']],C:[['mel','str',.36],['mel','flt',.3],['arp','hrp',.4],['cnt','hrn',.28],['bas','bas',.44,'w']],O:[['mel','pno',.42],['arp','hrp',.24]]}},
yeot:{n:'엿장수 마음대로',bpm:124,b:4,sw:.1,f:'I A A2 B A3 O',s:{
 A:['C|C|F|C|Am|D7|G7|C','G5:.5 G5:.5 A5:.5 G5:.5 E5:1 C5:1|E5:.5 G5:.5 C6:1 A5:.5 G5:.5 E5:1|A5:.5 C6:.5 A5:.5 F5:.5 A5:2|G5:3 r:1|A5:.5 A5:.5 C6:.5 A5:.5 E5:1 A5:1|F#5:.5 A5:.5 D6:1 C6:1 A5:1|B5:.5 D6:.5 B5:.5 G5:.5 F5:1 D5:1|C5:1 E5:1 C6:2'],
 B:['F|C|Dm|Am|F|C|D7|G7','C6:1.5 D6:.5 C6:1 A5:1|G5:1.5 A5:.5 G5:1 E5:1|F5:1 A5:.5 F5:.5 D5:2|E5:3 r:1|A5:1 C6:.5 D6:.5 F6:1 C6:1|E6:1 D6:.5 C6:.5 G5:2|A5:1 C6:1 F#5:1 A5:1|G5:1 B5:1 D6:2'],
 I:['C|C|F|G7','r:4|r:4|r:4|r:4'],O:['F|C|G7|C','A5:.5 C6:.5 F6:1 C6:2|G5:.5 C6:.5 E6:1 C6:2|D6:.5 B5:.5 G5:1 F5:.5 D5:.5 B4:1|C5:1 G5:1 C6:2']},
 a:{I:[['bas','piz',.56,'q'],['prc','',.54,'scis']],A:[['mel','oboe',.44],['cmp','piz',.4],['bas','piz',.56,'q'],['prc','',.54,'scis']],A2:[['mel','cla',.48],['har','oboe',.24],['cmp','acc',.22],['bas','bas',.54,'q'],['prc','',.56,'scis']],B:[['mel','kot',.58],['cmp','gtr',.38],['bas','bas',.52,'h'],['prc','',.5,'scis']],A3:[['mel','rec',.44],['mel','mar',.34],['cmp','acc',.22],['bas','bas',.56,'q'],['prc','',.58,'scis']],O:[['mel','cla',.44],['cmp','piz',.38],['bas','piz',.56,'q'],['prc','',.5,'scis']]}},
chan:{n:'종점',bpm:90,b:4,f:'I A B A2 C B2 O',s:{
 A:['Am7|Fmaj7|C|G|Am7|Fmaj7|C|G','E5:.5 E5:.5 G5:.5 A5:1.5 r:1|C6:.5 B5:.5 A5:.5 E5:1.5 r:1|G5:.5 G5:.5 C6:.5 E5:1.5 r:1|D5:1 G5:1 B4:2|E5:.5 E5:.5 G5:.5 A5:1.5 r:1|C6:.5 D6:.5 E6:.5 A5:1.5 r:1|G5:1 E5:1 C6:2|B5:3 r:1'],
 B:['F|G|Em7|Am7|F|G|C|E7','A5:1.5 C6:1.5 F6:1|D6:2 B5:1 G5:1|B5:1.5 D6:1.5 E6:1|C6:3 r:1|A5:1.5 C6:1.5 F6:1|G6:1.5 F6:.5 D6:2|E6:1 C6:1 G5:2|G#5:3 r:1'],
 C:['Fmaj7|Em7|Dm7|C|Fmaj7|Em7|Dm7|G','E5:2 A5:2|D5:2 G5:2|C5:1 F5:1 A5:2|G5:3 r:1|C6:2 E6:2|B5:2 D6:2|A5:1 C6:1 F5:2|D6:3 r:1'],
 I:['Am7|Fmaj7|C|G','r:4|r:4|r:4|r:4'],O:['F|G|Cadd9|Cadd9','A5:1.5 C6:1.5 F6:1|D6:2 B5:2|C6:4|r:4']},
 a:{I:[['arp','pno',.36]],A:[['mel','pno',.5],['pad','str',.14],['bas','bas',.46,'b'],['prc','',.32,'beat']],B:[['mel','flt',.4],['arp','pno',.32],['cnt','cel2',.28],['bas','bas',.5,'b'],['prc','',.36,'beat']],A2:[['mel','vib',.42],['str','gtr',.34],['orn','cel',.14],['bas','bas',.48,'b'],['prc','',.36,'beat']],C:[['mel','cel2',.42],['arp','pno',.32],['pad','str',.22]],B2:[['mel','flt',.42],['mel','pno',.36],['str','gtr',.34],['cnt','hrn',.24],['pad','str',.24],['bas','bas',.52,'b'],['prc','',.4,'beat']],O:[['mel','pno',.42],['arp','gtr',.3]]}},
garak:{n:'대숲의 숨',bpm:54,b:3,f:'I A A2 B A3 O',s:{
 A:['Dm|Dm|Am|Dm|Gm|Dm|Am|Dm','A5:2 G5:.5 F5:.5|D5:3|C5:1 D5:.5 F5:.5 E5:1|D5:3|G5:1 A5:.5 C6:.5 D6:1|A5:2 F5:1|E5:.5 G5:.5 E5:1 C5:1|D5:3'],
 B:['F|C|Dm|Am|Bb|F|Gm|A','C6:1.5 D6:.5 F6:1|E6:1 D6:.5 C6:.5 G5:1|A5:2 F5:1|E5:3|D6:1.5 C6:.5 Bb5:1|A5:1 C6:1 F5:1|G5:1 Bb5:1 D6:1|C#6:3'],
 I:['Dm|Dm|Dm|Dm','r:3|r:3|r:3|r:3'],O:['Gm|Dm|Am|Dm','D6:1 C6:.5 A5:.5 G5:1|F5:3|E5:1.5 C5:1.5|D5:3']},
 a:{I:[['arp','kot',.32],['prc','',.2,'jang']],A:[['mel','flt',.48],['arp','kot',.28]],A2:[['mel','flt',.48],['arp','kot',.32],['cnt','cel2',.3],['prc','',.3,'jang']],B:[['mel','oca',.42],['arp','kot',.34],['pad','str',.22],['bas','bas',.38,'w'],['prc','',.3,'jang']],A3:[['mel','flt',.5],['mel','cel2',.26,-12],['arp','kot',.34],['pad','str',.2],['bas','bas',.4,'w'],['prc','',.34,'jang']],O:[['mel','flt',.42],['arp','kot',.26]]}},
two:{n:'담장 너머 상추',bpm:100,b:4,sw:.12,f:'I A B A2 B2 O',s:{
 A:['D|G|D/F#|A7|Bm|Em7|A7|D','F#5:1 A5:.5 F#5:.5 D5:2|G5:1 B5:.5 G5:.5 D5:2|A5:1 F#5:.5 A5:.5 D6:1 F#5:1|E5:3 r:1|D6:1 C#6:.5 B5:.5 F#5:2|G5:1 B5:.5 G5:.5 E5:2|C#5:1 E5:1 G5:1 E5:1|D5:3 r:1'],
 B:['G|D/F#|Em7|D|G|D/F#|E7|A7','B5:1 D6:1 G5:2|A5:1 D6:1 F#5:2|G5:1 B5:1 E5:1 G5:1|F#5:3 r:1|D6:1 B5:1 G5:1 B5:1|A5:1 F#5:1 D5:2|G#5:1 B5:1 D6:1 B5:1|C#6:3 r:1'],
 I:['D|G|D|A7','r:4|r:4|r:4|r:4'],O:['G|D/F#|Em7 A7|D','B5:1 G5:1 D5:2|F#5:3 r:1|G5:1 B5:1 C#5:1 E5:1|D5:4']},
 a:{I:[['cmp','gtr',.38]],A:[['mel','cel2',.44],['cmp','piz',.38],['bas','piz',.5,'h']],B:[['mel','cla',.46],['cmp','gtr',.36],['bas','bas',.46,'h'],['prc','',.24,'soft']],A2:[['mel','oboe',.42],['har','cla',.28],['cmp','piz',.38],['bas','piz',.5,'h'],['prc','',.28,'soft']],B2:[['mel','cla',.42],['har','cel2',.3],['arp','gtr',.34],['pad','str',.2],['bas','bas',.46,'h'],['prc','',.28,'soft']],O:[['mel','cel2',.36],['arp','gtr',.28]]}}});
// 봄여름가을겨울 곡의 가락을 별자리 밤에 다시: 이어 듣는 재미
Object.assign(PLIST,{spring:['spring1','spring3','spring2','spring4'],summer:['summer1','summer3','summer2','summer4'],autumn:['autumn1','autumn3','autumn2','autumn4'],winter:['winter1','winter3','winter2','winter4'],village:['village','village2'],inside:['inside','library'],library:['library','inside'],night:['night','night2','night3'],rain:['rain','rain2'],forest:['forest','forest2'],river:['river1','river2'],beach:['beach1','beach2'],cave1:['cave1'],cave2:['cave2'],cave3:['cave3'],cave4:['cave4'],cafe:['cafe'],barn:['barn'],post:['post','inside'],home:['home'],dawn:['dawn2'],dusk:['dusk'],fest0:['fest'],fest2:['fest'],fest3:['fest'],fest4:['spring4'],fest5:['fest5'],fest6:['fest2'],fest7:['fest3'],fest8:['fest4'],fest9:['fest3']});
// 마음 이야기의 곡: 사람마다 자기 노래가 있다
const THEME={sunbok:'two',mansu:'river1',okja:'beach2',hangyeol:'light',sosik:'post',bodeum:'home',rin:'cafe',dure:'village2',moran:'river2',seokyeong:'cave2',bangul:'village2',garak:'garak',namu:'forest2',chan:'chan',jieum:'night2',dore:'spring4',mipa:'night3',keunbyeol:'night2',gureum:'barn',yeot:'yeot',bomi:'night3',haesol:'home',ttukttak:'autumn4',chaekbo:'library',noeul:'dusk'};
{const _m=music;music=function(){if(!G||mode!=='play')return _m();const f=festNow();if(f&&f.map===M.id){musicSet(f.i===1?'night':'fest'+f.i);return}const id=M.id;if(id==='cave'){const F=typeof CV!=='undefined'&&CV.f||1;musicSet('cave'+Math.min(4,1+Math.floor((F-1)/10)));return}
 if(id==='cafe'||id==='barn'){musicSet(id);return}if(id==='postoff'||id==='clinic'){musicSet('post');return}if(id==='school'){musicSet(P.y<14*16&&P.x>32*16&&P.x<50*16?'library':'inside');return}
 if(id==='home'){const n=nightF()>.5;musicSet(n?'night':'home');return}
 if(!M.inside&&!G.wx){if(G.min<470){musicSet('dawn');return}if(nightF()<=.5&&G.min>=1035&&G.min<1160){musicSet('dusk');return}}
 if((id==='river'||id==='beach')&&nightF()<=.5&&G.wx!==1){musicSet(id);return}_m()}}
let RADON=0;{const _t=toast;toast=function(s){if(typeof s==="string"&&s.startsWith("라디오에서"))RADON=1;return _t.apply(null,arguments)};const _e=enter;enter=function(){RADON=0;return _e.apply(null,arguments)}}
let MZ=0,CANDS=null;{const _g=gameTick;gameTick=function(dt){_g(dt);if((MZ-=dt)<0){MZ=2;if(!UI.length&&!SC&&!fadeCb&&!P.lock&&PEND!=="end"&&!RADON){const p0=PEND;music();if(PEND!==p0&&M.id==="school"&&CANDS!==PEND){CANDS=PEND;PEND=p0}}}}}
{const _s=startStage;startStage=function(p,a,S,cb){const e=EV.find(e=>e.s===S);_s(p,a,S,cb);if(e&&!e.main&&THEME[e.who])musicSet(THEME[e.who])}}
Object.assign(SGAIN,{autumn3:1.17,autumn4:1.14,barn:1.36,beach1:1.15,beach2:1.14,cafe:1.45,cave1:1.30,cave2:1.43,cave3:1.08,cave4:1.17,chan:1.29,dawn2:1.41,dusk:1.17,fest2:1.11,fest3:1.20,fest4:1.32,fest5:1.15,forest2:1.27,garak:1.32,home:1.16,library:1.30,light:1.12,night2:1.43,night3:1.38,post:1.23,rain2:1.19,river1:1.22,river2:1.27,spring3:1.17,spring4:1.17,summer3:1.38,summer4:1.16,two:1.16,village2:1.36,winter3:1.33,winter4:1.33,yeot:1.19});
// ---- 장소의 소리: 파도, 굴의 물방울, 찻집의 찻잔, 난로 ----
let PLC=null,PLT=0,WVT=0;
function plcBeds(){const L=AC.sampleRate*5|0,b=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let a=0,e=0;for(let i=0;i<L;i++){const w=Math.random()*2-1;a=.996*a+w*.05;e=.7*e+w*.2;d[i]=a+e*.7}for(let i=0;i<5000;i++){const u=i/5000;d[i]=d[i]*u+d[L-5000+i]*(1-u)}}PLC={};for(const[k,t,f,q]of[['wave','lowpass',900,.3],['foam','bandpass',3400,.5],['deep','lowpass',170,.8]]){const s=AC.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.01;const F=AC.createBiquadFilter();F.type=t;F.frequency.value=f;F.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(F);F.connect(g);g.connect(AG);s.start(0,Math.random()*3);PLC[k]=g}}
{const _a=ambTick;ambTick=function(dt){_a(dt);if(!AC||AC.state!=='running')return;PLT-=dt;WVT-=dt;const t=AC.currentTime,on=mode==='play',id=on?M.id:'';if(!PLC){if(id!=='beach'&&id!=='cave')return PLT>0||plcSmall(id,t);plcBeds()}
 const near=id==='beach'?clamp((P.y/16-8)/20,.25,1):0;if(BED&&id==='beach')BED.water.g.gain.setTargetAtTime(0,t,.3);
 if(WVT<=0){WVT=5.2+Math.random()*2.6;const W=PLC.wave.gain,F=PLC.foam.gain;W.cancelScheduledValues(t);F.cancelScheduledValues(t);if(near){W.setTargetAtTime(.5*near,t,.9);W.setTargetAtTime(.13*near,t+2.3,1.2);F.setTargetAtTime(.11*near,t+1.5,.35);F.setTargetAtTime(.012*near,t+2.5,.9)}else{W.setTargetAtTime(0,t,.5);F.setTargetAtTime(0,t,.4)}}else if(!near&&PLC.w){PLC.wave.gain.cancelScheduledValues(t);PLC.wave.gain.setTargetAtTime(0,t,.4);PLC.foam.gain.cancelScheduledValues(t);PLC.foam.gain.setTargetAtTime(0,t,.4)}PLC.w=near;PLC.deep.gain.setTargetAtTime(id==='cave'?.3:0,t,.8);plcSmall(id,t)}}
function plcSmall(id,t){if(PLT>0||!OPT.sfx)return;const p=Math.random()*1.6-.8;PLT=1+Math.random()*3;
 if(id==='cave'){const f=900+Math.random()*900;chirp(f,f*1.7,t,.06,.05,p,.004);if(Math.random()<.4)chirp(f*.8,f*1.3,t+.16,.05,.025,p,.004);PLT=.8+Math.random()*3.4}
 else if(id==='beach'&&nightF()<.5&&!G.wx){for(let i=0;i<2+Math.random()*3;i++){chirp(1500+Math.random()*150,980,t+i*.34,.24,.02,p,.05)}PLT=7+Math.random()*12}
 else if(id==='cafe'){const n=88+[0,3,5,7][Math.random()*4|0];play('glo',n,t,.3,.05);if(Math.random()<.5)play('glo',n+2,t+.1,.3,.035);PLT=4+Math.random()*7}
 else if(id==='home'&&G.season===3){for(let i=0;i<3;i++)if(Math.random()<.6)noise(t+Math.random()*.9,.02,.05+Math.random()*.06,'bandpass',1800+Math.random()*2400,1.4,AG);PLT=.7+Math.random()*1.2}}
