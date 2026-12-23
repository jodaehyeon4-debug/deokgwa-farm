// ===== 더 넓어진 덕과: 작물, 물고기, 곤충, 나물, 요리, 옛 물건, 별자리 =====
// ---- 작물 ----
const CROPS2={
 chive:{n:'부추',s:[0],g:[1,1,1,2],re:2,seed:14,p:11,fam:'수선화과',part:'잎',mono:1,fact:'부추는 베어 내도 같은 자리에서 새잎이 또 올라와요. 밭에서는 한 번 심으면 여러 해 동안 거두어요.',sci:'잎이 땅과 가까운 곳에서 자라나기 때문에 위를 잘라도 다시 길어져요.'},
 beet:{n:'비트',s:[0,2],g:[1,2,1,1],seed:12,p:28,fam:'비름과',part:'뿌리',fact:'잘라 보면 빨간 줄무늬 동그라미가 나와요. 시금치와 같은 비름과 식물이에요.',sci:'빨간 물이 손에 묻는 것은 비트 속의 색소가 물에 잘 녹기 때문이에요.'},
 eggplant:{n:'가지',s:[1],g:[1,2,2,2],re:2,seed:22,p:17,fam:'가지과',part:'열매',fact:'가지, 토마토, 고추, 감자는 모두 한 집안이에요. 꽃을 나란히 놓고 보면 별 모양이 닮았어요.',sci:'가지과끼리는 같은 자리에 이어서 심지 않는 것이 좋아요.'},
 chamoe:{n:'참외',s:[1],g:[2,2,2,3],seed:28,p:84,fam:'박과',part:'열매',fact:'노란 껍질에 하얀 줄이 열 개쯤 나 있어요. 여름에 먹는 시원한 열매예요.',sci:'참외 덩굴은 땅을 기면서 자라고, 덩굴손으로 다른 풀을 붙잡아요.'},
 perilla:{n:'깻잎',s:[1],g:[1,1,2,1],re:2,seed:14,p:12,fam:'꿀풀과',part:'잎',fact:'깻잎은 들깨의 잎이에요. 참깨의 잎이 아니랍니다. 씨로는 들기름을 짜요.',sci:'꿀풀과 식물은 줄기를 만져 보면 네모나요. 손끝으로 한번 굴려 보세요.'},
 balsam:{n:'봉숭아',s:[1],g:[1,1,2,1],seed:8,p:18,fam:'봉선화과',part:'꽃',flower:1,fact:'여름밤에 꽃과 잎을 찧어 손톱에 물을 들여요. 첫눈이 올 때까지 남으면 좋은 일이 생긴다고 해요.',sci:'다 익은 씨주머니는 살짝 건드리기만 해도 톡 터져서 씨를 멀리 보내요.'},
 bean:{n:'콩',s:[2],g:[1,2,2,2],seed:14,p:34,fam:'콩과',part:'씨',fact:'된장, 간장, 두부, 콩나물이 모두 이 콩에서 나와요.',sci:'콩은 떡잎 두 장에 양분을 가득 담고 있어요. 싹이 틀 때 그 양분을 써요.'},
 broccoli:{n:'브로콜리',s:[2],g:[1,2,2,2],seed:18,p:50,fam:'배추과',part:'꽃봉오리',fact:'우리가 먹는 초록 덩어리는 아직 피지 않은 꽃봉오리예요. 그대로 두면 노란 꽃이 가득 피어요.',sci:'배추, 무, 유채, 브로콜리는 모두 배추과라서 꽃잎이 네 장이에요.'},
 chrys:{n:'국화',s:[2],g:[1,2,2,1],seed:10,p:24,fam:'국화과',part:'꽃',flower:1,fact:'국화는 서리가 내릴 무렵까지 피어 있어요. 말려서 차로 마시기도 해요.',sci:'국화도 해바라기처럼 작은 꽃이 아주 많이 모여 한 송이로 보이는 꽃이에요.'},
 onion:{n:'양파',s:[3],g:[2,2,2,2],seed:14,p:42,fam:'수선화과',part:'비늘줄기',mono:1,fact:'한 겹 한 겹이 모두 잎이 두꺼워진 것이에요. 가을에 심어 겨울을 나고 초여름에 거두는데, 게임에서는 조금 빨리 자라요.',sci:'양파를 썰면 눈물이 나는 것은 세포가 부서지면서 매운 기체가 나오기 때문이에요.'},
 wheat:{n:'밀',s:[3],g:[2,2,2,2],seed:10,p:32,fam:'볏과',part:'씨',mono:1,y:2,fact:'밀알을 곱게 갈면 밀가루가 돼요. 빵과 국수가 모두 여기에서 시작돼요.',sci:'보리와 밀은 닮았지만 보리 수염이 더 길고 뻣뻣해요.'}};
for(const k in CROPS2){const c=CROPS[k]=CROPS2[k];ITEMS[k]={n:c.n,p:c.p,e:c.flower?0:Math.round(8+c.p*.18),t:'crop',d:c.fact};ITEMS['s_'+k]={n:c.n+' 씨앗',p:Math.max(1,c.seed>>1),t:'seed',crop:k,d:c.s.map(s=>SEASON[s]).join('·')+'에 심어요. 다 자라는 데 '+c.g.reduce((a,b)=>a+b)+'일이 걸려요.'+(c.re?' 한 번 심으면 '+c.re+'일마다 계속 열려요.':'')}}
{const w=CROPS.waitflower;delete CROPS.waitflower;CROPS.waitflower=w}
C5('chive',(p,s)=>{const h=[0,0,7,11,14][s];for(let i=-4;i<=4;i++){const k=1-Math.abs(i)*.09;p.line(8+i*.5,30,8+i*(s>2?1.5:1),Math.round(31-h*k),RG[i<0?4:i%2?3:2])}p.h_(5,30,7,'#e8f0d0')},1);
C5('beet',(p,s)=>{const h=[0,0,6,10,12][s];for(const[d,k]of[[-5,.7],[5,.7],[-2.5,1],[2.5,1],[0,.9]])if(s>2||Math.abs(d)>3){p.line(8,30,8+d*.6,Math.round(30-h*k*.6),'#c03a6a');leaf(p,8+d*.5,30-h*k*.45,d*.6,-h*k*.6,RGD,1.7)}if(s===4)p.ball(8,29.5,3.6,2.8,ramp('#a02a5a'))});
C5('eggplant',(p,s)=>{const h=[0,0,8,14,16][s];p.v_(8,31-h,h,'#6a4a72').line(8,25,4,31-h+3,'#7a5a82').line(8,24,12,31-h+2,'#6a4a72');for(const[x,y,d]of[[8,31-h,-5],[8,31-h,5],[4,21,-4],[12,20,4],[7,27,-6],[9,27,6]])if(y>30-h)leaf(p,x,y,d,-2,RG,1.9);if(s===3)for(const[x,y]of[[5,22],[11,20],[8,17]])p.pts('#b98ae0',x-1,y,x+1,y,x,y-1,x,y+1).set(x,y,'#f6cf45');if(s===4)for(const[x,y]of[[3,21],[7,23],[12,22]]){p.ball(x+.5,y+3,1.8,3.6,ramp('#5a3a8a')).set(x,y+2,'#b8a0e0').h_(x-1,y-1,3,RG[3])}});
C5('chamoe',(p,s)=>{p.line(2,30,14,29,RG[1]);for(let i=0;i<(s>2?6:3);i++){const x=3+i*2.3,y=28-(i%3)*2;p.ball(x,y,2.5,2,i%2?RG:RGD).set(x,y,RG[4])}if(s===3)p.pts('#ffe24a',4,25,5,24,5,26,10,26,11,25,11,27);if(s===4)for(const[x,y]of[[4,28],[11,27]]){p.ball(x,y,3,3.4,R_.yel).v_(x-1,y-2,5,'#fffbe8').v_(x+1,y-2,5,'#fff3c0').set(x,y-4,RG[1])}});
C5('perilla',(p,s)=>{const h=[0,0,8,14,17][s];p.v_(8,31-h,h,RG[1]);for(let y=29,i=0;y>31-h;y-=4,i++)for(const d of[-1,1]){const w=s===2?3.5:5.5-(i*.5);p.ball(8+d*w*.62,y-1,w*.55,1.9,i%2?RG:RGD).set(8+d*w*.62,y-1,RG[4]).set(8+d*w,y,'#9a5a9a')}p.ball(8,31-h,2.4,1.8,RG2)});
C5('balsam',(p,s)=>{const h=[0,0,8,14,16][s];p.rect(7,31-h,2,h,'#a8c860').v_(8,31-h,h,'#7a9a40');for(let y=29;y>31-h;y-=3){leaf(p,8,y,-6,-3,RG,1);leaf(p,8,y-1,6,-3,RG2,1)}if(s===3)for(const[x,y]of[[5,22],[11,20],[6,17]])p.rect(x,y,2,2,'#f0a0b8');if(s===4)for(const[x,y,c]of[[4,25,0],[12,23,1],[5,19,2],[11,18,0],[8,15,1]])p.ball(x,y,2.4,2,ramp(['#e8486a','#f4a0c0','#b85ac8'][c])).set(x,y,'#fff0f4')});
C5('bean',(p,s)=>{bushy(p,RG,[0,0,7,12,13][s],[0,0,9,13,14][s],8);if(s===3)for(const[x,y]of[[5,22],[10,20],[8,25]])p.rect(x,y,2,2,'#d8a0e8');if(s===4)for(const[x,y]of[[3,21],[7,19],[11,22],[5,26],[10,27]]){p.line(x,y,x+1,y+4,R_.tan[3],2).pts(R_.tan[1],x,y+1,x+1,y+3)}});
C5('broccoli',(p,s)=>{const h=[0,0,6,9,11][s];for(const[d,k]of[[-6,.6],[6,.6],[-5,1],[5,1]])if(s>2||k===1)leaf(p,8,30,d,-h*k,ramp('#5a9a7a'),2);if(s>2){p.rect(7,31-h,3,h-2,'#a8d080');const B=ramp('#3f8a4a'),r=s===3?3:5;p.ball(8,30-h,r,r*.8,B);if(s===4)for(const[x,y]of[[4,19],[8,16],[12,19],[6,17],[10,17],[8,20]])p.ball(x,y,2,1.7,B).set(x-1,y-1,'#a8d88a')}});
C5('chrys',(p,s)=>{const h=[0,0,7,12,14][s];for(const[d,k]of[[-4,.8],[0,1],[4,.85]]){const x=8+d,y=Math.round(31-h*k);p.line(8+d*.3,30,x,y,RG[2]);leaf(p,8+d*.6,28,d<0?-4:4,-2,RGD,1.2);if(s===3)p.ball(x,y,1.6,1.6,RG2);if(s===4){p.ball(x,y,3,2.6,d?R_.yel:R_.org);for(let i=0;i<6;i++){const a=i/6*TAU;p.set(x+Math.cos(a)*2.4,y+Math.sin(a)*2,'#fff6b0')}p.set(x,y,'#c87a2a')}}});
C5('onion',(p,s)=>{const h=[0,0,8,13,14][s];for(const[d,k]of[[-4,.75],[4,.8],[-1.5,1],[2,1.05]])p.line(8,29,8+d,Math.round(30-h*k),RG[d<0?4:3]).line(9,29,9+d,Math.round(31-h*k),RG[1]);if(s===4)p.ball(8.5,29,4,3,ramp('#d8944a')).line(8,26,6,30,'#f0c890').line(9,26,11,30,'#a8642e')},1);
C5('wheat',(p,s)=>{const h=[0,0,8,14,15][s];const G=s===4?ramp('#e0a848'):RG2;for(const[d,k]of[[-6,.8],[-3,1],[0,.92],[3,1.05],[6,.78]]){const x=8+d,y=Math.round(31-h*k);p.line(8+d*.5,30,x,y,G[2]);if(s>2){p.rect(x-1,y-1,3,5,G[3]).pts(G[4],x-1,y-1,x-1,y+1,x+1,y,x+1,y+2).pts(G[1],x,y,x,y+2).set(x,y-2,G[3])}}},1);
I16('chive',p=>{for(let i=-3;i<=3;i++)p.line(8,14,8+i*1.7,1+Math.abs(i),RG[i<0?4:i%2?2:3]);p.h_(6,10,5,'#e8b04a').rect(7,12,3,3,'#eef4d8')});
I16('beet',p=>{p.ball(8,10,4.6,4.4,ramp('#a02a5a')).set(8,15,'#6a1a3a').line(8,6,4,1,'#c03a6a').line(8,6,12,1,'#c03a6a');leaf(p,5,4,-2,-4,RG,1.6);leaf(p,11,4,2,-4,RG,1.6);leaf(p,8,5,0,-5,RG2,1.4)});
I16('eggplant',p=>{const R=ramp('#5a3a8a');p.ball(9,10,4.4,4.6,R).ball(6.4,6.4,3,3.4,R).pts('#c0a8e8',5,6,6,8,7,10).poly([[2,3],[7,1],[8,5],[4,6]],RG[3]).line(4,3,2,0,RG[1])});
I16('chamoe',p=>{p.ball(8,8.5,5.4,6.2,R_.yel);for(const[a,b]of[[4,3],[7,2],[10,3]])p.line(a,b+2,a,b+10,'#fffbe8');p.pts(R_.yel[1],12,10,11,12).rect(7,1,2,2,RG[1])});
I16('perilla',p=>{p.poly([[8,1],[13,5],[14,9],[8,14],[2,9],[3,5]],(x,y)=>x<8?RG[3]:RG[2]).line(8,1,8,15,RG[4]).line(8,5,4,7,RG[4]).line(8,5,12,7,RG[4]).line(8,9,4,10,RG[4]).line(8,9,12,10,RG[4]).pts('#9a5a9a',2,8,3,5,13,5,14,8,6,2,10,2)});
I16('balsam',p=>{for(const[x,y]of[[5,6],[11,6],[8,4],[6,9],[10,9]])p.ball(x,y,3,2.6,ramp('#e8486a'));p.ball(8,7,1.6,1.6,['#fff','#fff']).set(8,7,'#f6cf45').v_(8,11,4,RG[2]);leaf(p,8,13,-6,-1,RG,1);leaf(p,8,13,6,-1,RG,1)});
I16('bean',p=>{for(const[x,y]of[[5,7],[10,6],[7,11],[12,10]])p.ball(x,y,2.6,2.3,ramp('#e8c878')).set(x,y+1,'#8a5a2a')});
I16('broccoli',p=>{const B=ramp('#3f8a4a');p.rect(6,9,5,6,'#a8d080').v_(10,9,6,'#7aa858').line(7,10,4,8,'#a8d080',2).line(10,10,12,8,'#8ac068',2);for(const[x,y]of[[4,6],[12,6],[8,4],[6,3],[10,3],[8,7]])p.ball(x,y,2.8,2.4,B).set(x-1,y-1,'#a8d88a')});
I16('chrys',p=>{for(let i=0;i<14;i++){const a=i/14*TAU;p.line(8,7,8+Math.cos(a)*5.5,7+Math.sin(a)*5.5,R_.yel[i%2?3:4])}p.ball(8,7,3,3,R_.yel).ball(8,7,1.4,1.4,R_.org).v_(8,13,3,RG[2])});
I16('onion',p=>{const R=ramp('#d8944a');p.ball(8,9.5,5.6,5,R).line(8,4,8,14,R[1]).line(6,5,4,12,R[4]).line(10,5,12,12,R[1]).line(8,5,7,0,'#c8b078').line(8,4,10,1,'#a89058').h_(6,15,4,'#e8dcc0')});
I16('wheat',p=>{const G=ramp('#e0a848');for(const d of[-4,0,4]){p.line(8,15,8+d,7,G[2]);for(let i=0;i<4;i++)p.pts(G[i%2?4:3],7+d,1+i*2,9+d,2+i*2).pts(G[1],8+d,1+i*2);}p.h_(6,11,5,'#5a8ac0')});
GOODP.push(['eggplant','chive'],['tomato','chive'],['corn','bean'],['chamoe','scallion'],['pepper','perilla']);BADP.push(['bean','onion'],['radish','onion']);
Object.assign(SCOPE,{onion:['양파 표피 세포','얇은 껍질을 한 겹 벗기면 벽돌담 같은 세포가 나란히 보여요. 세포 관찰의 단짝이에요.','cell','#d8b8d8'],balsam:['봉숭아 꽃가루','길쭉하고 매끈한 꽃가루예요. 꽃가루가 암술머리에 닿으면 씨앗 만들기가 시작돼요.','pollen','#f4a0c0']});
// ---- 산과 물의 친구들 ----
const IT2={
 wildchive:{n:'달래',p:12,e:9,t:'forage',s:0,d:'동그란 알뿌리가 달린 봄나물이에요. 달래 이모의 이름도 여기서 왔대요.'},
 gosari:{n:'고사리',p:12,e:0,t:'forage',s:0,d:'꽃도 씨앗도 없이 홀씨로 퍼지는 양치식물이에요. 날로 먹지 않고 꼭 삶아서 먹어요.'},
 odi:{n:'오디',p:13,e:11,t:'forage',s:1,d:'뽕나무 열매예요. 먹고 나면 혀가 까맣게 물들어요. 잎은 누에가 먹어요.'},
 gam:{n:'감',p:15,e:14,t:'forage',s:2,d:'덜 익으면 떫고, 말랑해지면 달아요. 높은 가지의 몇 개는 까치밥으로 남겨 두어요.'},
 mistle:{n:'겨우살이',p:18,e:0,t:'forage',s:3,d:'다른 나무의 가지에 붙어 사는 작은 나무예요. 스스로도 초록 잎으로 양분을 만들어요.'},
 swiri:{n:'쉬리',p:30,e:0,t:'fish',w:'stream',s:[0,1,2],r:3,d:'우리나라에만 사는 고유종이에요. 물살이 빠르고 깨끗한 여울을 좋아해요.'},
 kkeokji:{n:'꺽지',p:26,e:0,t:'fish',w:'stream',s:[0,1],r:2,d:'돌 밑에 알을 붙여 두면 아빠 꺽지가 지키며 지느러미로 부채질을 해 줘요.'},
 euneo:{n:'은어',p:28,e:0,t:'fish',w:'stream',s:[1,2],r:2,d:'돌에 붙은 아주 작은 물풀(돌말)을 갉아 먹어요. 몸에서 수박 냄새 같은 향이 나요.'},
 ssogari:{n:'쏘가리',p:60,e:0,t:'fish',w:'stream',s:[1,2],r:4,d:'표범처럼 얼룩무늬가 있는 민물의 사냥꾼이에요. 등지느러미의 가시가 날카로워요.'},
 jingeo:{n:'징거미새우',p:22,e:0,t:'fish',w:'stream',s:[1,2],r:2,d:'앞발이 몸보다 긴 민물새우예요. 밤에 돌 틈에서 나와 돌아다녀요.'},
 songsari:{n:'송사리',p:10,e:0,t:'fish',w:'pond',s:[0,1,2],r:1,d:'눈이 크고 몸이 아주 작아요. 모기 애벌레를 잡아먹는 고마운 친구예요.'},
 ureongi:{n:'우렁이',p:14,e:0,t:'fish',w:'pond',s:[0,1,2],r:1,d:'논과 연못에 사는 커다란 고둥이에요. 농약 대신 우렁이로 풀을 없애는 논도 있어요.'},
 dongja:{n:'동자개',p:24,e:0,t:'fish',w:'pond',s:[1,2],r:2,d:'가슴지느러미를 움직여 빠각빠각 소리를 내요. 그래서 빠가사리라고도 불러요.'},
 ingeo:{n:'잉어',p:46,e:0,t:'fish',w:'pond',s:[0,1,2,3],r:3,d:'입가에 수염이 두 쌍 있어요. 붕어에게는 수염이 없어서 이것으로 구별해요.'},
 jangeo:{n:'뱀장어',p:80,e:0,t:'fish',w:'stream',s:[1,2],r:4,d:'먼바다에서 태어나 강으로 올라와 자라요. 어른이 되면 다시 그 바다로 돌아가요.'},
 bee:{n:'꿀벌',p:14,e:0,t:'bug',s:[0,1],d:'엉덩이춤으로 꽃이 있는 방향과 거리를 친구들에게 알려 줘요.'},
 yellowbfly:{n:'노랑나비',p:12,e:0,t:'bug',s:[0,2],d:'애벌레가 콩과 식물의 잎을 먹어요. 토끼풀밭에서 자주 만나요.'},
 pillbug:{n:'공벌레',p:8,e:0,t:'bug',s:[0,1,2],d:'놀라면 몸을 공처럼 말아요. 다리가 14개라서 곤충이 아니에요. 새우나 게와 더 가까운 친척이에요.'},
 hopper:{n:'방아깨비',p:14,e:0,t:'bug',s:[1,2],d:'뒷다리를 잡으면 방아를 찧듯 끄덕거려요. 암컷이 수컷보다 훨씬 커요.'},
 stag:{n:'톱사슴벌레',p:32,e:0,t:'bug',s:[1],night:1,d:'커다란 턱은 수컷끼리 힘을 겨룰 때 써요. 참나무 진을 핥아 먹어요.'},
 spider:{n:'호랑거미',p:18,e:0,t:'bug',s:[1,2],d:'다리가 8개라서 곤충이 아니라 거미예요. 거미줄 가운데에 지그재그 무늬를 넣어요.'},
 ant:{n:'일본왕개미',p:8,e:0,t:'bug',s:[0,1,2],d:'땅속에 방이 여러 개 있는 집을 지어요. 더듬이를 맞대고 이야기를 나누어요.'},
 wmoth:{n:'겨울자나방',p:22,e:0,t:'bug',s:[3],night:1,d:'추운 겨울에 어른벌레가 되는 별난 나방이에요. 암컷은 날개가 아주 작아서 날지 못해요.'}};
{const o=Object.assign({},ITEMS);for(const k in o)delete ITEMS[k];for(const k in o){ITEMS[k]=o[k];if(k==='camellia'||k==='bingeo'||k==='cricket'){const t={camellia:'forage',bingeo:'fish',cricket:'bug'}[k];for(const q in IT2)if(IT2[q].t===t)ITEMS[q]=IT2[q]}}}
I16('wildchive',p=>{for(const[x,d]of[[5,-3],[8,0],[10,3]])p.line(x,11,x+d,1,RG[d<0?4:d?2:3]).ball(x,12.5,1.8,1.8,R_.wht).line(x,14,x-1,15,'#d8c8a0')});
I16('gosari',p=>{const G=ramp('#8a9a4a');p.v_(8,5,10,G[2]).v_(9,5,10,G[1]);p.each((x,y)=>{const d=Math.hypot(x-10.5,y-4.5);if(d<3.6&&d>2)return G[y<4?4:3];if(d<1)return G[2]});p.v_(4,9,6,G[2]);p.each((x,y)=>{const d=Math.hypot(x-5.5,y-8.5);if(d<2.3&&d>1.1)return G[3]})});
I16('odi',p=>{const R=ramp('#4a2a5a');for(const[x,y]of[[6,4],[9,4],[5,7],[8,6],[11,7],[6,9],[10,9],[8,10],[7,12],[9,12],[8,14]])p.ball(x,y,2,2,R).set(x-1,y-1,'#b890d0');p.v_(8,0,3,RG[2])});
I16('gam',p=>{p.ball(8,9.5,6,5.2,ramp('#f07a2a')).pts('#ffd8a0',5,7,6,6).poly([[3,5],[8,3],[13,5],[8,7]],RG[2]).pts(RG[4],5,5,8,4).rect(7,1,3,3,RBr[2])});
I16('mistle',p=>{for(const[a,b]of[[-6,-6],[6,-6],[-3,-9],[3,-9],[-7,-2],[7,-2]])p.line(8,12,8+a,12+b,RG2[2]).ball(8+a,12+b,1.6,1.4,RG2);for(const[x,y]of[[6,6],[10,6],[8,8],[8,4],[4,8],[12,8]])p.ball(x,y,1.3,1.3,ramp('#f4e0a0'));p.rect(6,12,5,3,RBr[2])});
I16('swiri',p=>fish(p,ramp('#5a7a9a'),{h:2.1,fin:'#e8a84a',f:p=>p.h_(4,8,8,'#f08a3a').h_(4,7,8,'#8a5ac0')}));
I16('kkeokji',p=>fish(p,ramp('#7a6a4a'),{h:3.6,fin:'#5a4a32',f:p=>p.pts('#4a3a28',6,5,6,7,8,5,8,8,10,6,10,9).set(2,6,'#3fc0c8')}));
I16('euneo',p=>fish(p,ramp('#b8c8b0',{l:'#ffffff'}),{h:2.5,fin:'#a0a878',f:p=>p.ball(5,8.4,1.2,1,['#f0c83a','#f0c83a'])}));
I16('ssogari',p=>fish(p,ramp('#c89a4a'),{h:3.8,fin:'#8a5a2a',f:p=>p.pts('#3a2418',5,5,6,6,8,5,8,7,9,8,6,9,10,6,11,8,7,10,4,8)}));
I16('jingeo',p=>{const R=ramp('#8a9a7a');p.line(6,9,12,11,R[3],3).line(12,11,14,14,R[2],2).ball(6,8.5,3,2.2,R).set(4,7,'#1a1420').line(4,9,1,5,R[2]).line(1,5,3,1,R[3]).line(5,10,2,9,R[2]).line(2,9,0,12,R[3]).line(8,11,7,14,R[1]).line(10,12,9,15,R[1]).line(4,7,9,2,'#c8b090')});
I16('songsari',p=>{p.ball(7,8,3.6,1.8,ramp('#a8a878')).poly([[10,8],[13,6],[13,10]],'#c8c898').rect(4,7,2,2,'#fff').set(4,7,'#1a1420').h_(6,8,4,'#6a6a48')});
I16('ureongi',p=>{const R=ramp('#7a6a42');p.ball(8.5,9.5,5,4.8,R).ball(8.5,5,3.2,3,R).ball(8.5,2.4,1.6,1.6,R).ell(6,11,2.6,2.4,'#e8d8b0').line(4,8,13,7,R[1]).line(6,4,11,4,R[1])});
I16('dongja',p=>{const R=ramp('#c8a83a');p.ball(6,8,4.6,3,R).line(8,8,14,8,R[2],3).poly([[12,8],[15,4],[15,12]],R[1]).pts('#5a4a2a',5,6,7,6,9,7,10,9,7,9).line(2,8,0,5,R[1]).line(2,9,0,12,R[1]).line(3,10,2,13,R[1]).set(3,7,'#1a1420').poly([[6,5],[8,2],[8,5]],R[2])});
I16('ingeo',p=>fish(p,ramp('#c89048'),{h:3.8,l:6,fin:'#9a6a32',f:p=>{for(let y=6;y<10;y+=2)for(let x=5;x<12;x+=2)p.set(x+(y%4?0:1),y,'#8a5a2a');p.line(1,9,0,11,'#8a5a2a')}}));
I16('jangeo',p=>{const R=ramp('#4a5a52');p.line(2,5,7,4,R[3],3).line(7,4,11,7,R[3],3).line(11,7,7,11,R[2],3).line(7,11,14,13,R[2],2).set(2,4,'#fff').line(3,6,7,6,'#e8e0b0').line(7,13,12,14,'#d8d0a0')});
I16('bee',p=>{p.poly([[7,6],[2,1],[1,5]],'#dff2f8').poly([[9,6],[13,1],[15,5]],'#c4e2ec').ball(8,9.5,4.6,3.4,R_.yel).v_(7,6,7,'#3a2418').v_(10,7,6,'#3a2418').ball(4,9,2.2,2.2,ramp('#6a4a2a')).set(3,8,'#fff').line(3,7,1,5,'#3a2418')});
I16('yellowbfly',p=>bfly(p,ramp('#f8dc4a'),p=>p.pts('#5a4a2a',1,4,2,3,3,2,14,4,13,3,12,2).pts('#f08a34',5,11,10,11)));
I16('pillbug',p=>{const R=ramp('#6a7080');p.ball(8,8.5,6,4.4,R);for(let x=4;x<14;x+=2)p.line(x,5,x-1,12,R[1]);for(let x=3;x<14;x+=2)p.v_(x,12,2,R[0]);p.line(3,7,0,5,R[1])});
I16('hopper',p=>{const G=RG2;p.line(2,6,12,10,G[3],3).line(1,5,4,7,G[4],2).set(2,5,'#1a1420').line(1,4,0,1,G[1]).line(2,4,3,0,G[1]).line(8,8,12,2,G[2]).line(12,2,15,13,G[1]).line(5,9,4,13,G[1]).line(7,10,7,14,G[1])});
I16('stag',p=>{const R=ramp('#5a2a22');p.ball(8,11,4,4.4,R).v_(8,8,7,R[0]).ball(8,6.5,3,1.8,R);p.line(6,5,4,3,R[3]).line(4,3,5,0,R[3]).line(10,5,12,3,R[2]).line(12,3,11,0,R[2]).pts(R[3],5,2,11,2);for(const s of[-1,1])p.line(8+s*3,9,8+s*6,7,R[1]).line(8+s*4,11,8+s*7,12,R[1]).line(8+s*3,13,8+s*5,15,R[1])});
I16('spider',p=>{p.ball(8,10,3.4,4,R_.yel).h_(5,9,7,'#3a2418').h_(5,11,7,'#3a2418').ball(8,5,2,1.8,ramp('#8a8a92'));for(const s of[-1,1])p.line(8+s,5,8+s*5,1,'#4a3020').line(8+s,6,8+s*7,4,'#4a3020').line(8+s*2,7,8+s*7,10,'#4a3020').line(8+s*2,8,8+s*5,15,'#4a3020')},0);
I16('ant',p=>{const R=ramp('#3a3038');p.ball(3.4,7,2.4,2,R).ball(7.5,8,1.8,1.5,R).ball(12,8.5,3,2.6,R);for(const[a,b]of[[5,13],[8,14],[11,14]])p.line(7,9,a,b,R[2]);for(const[a,b]of[[5,3],[8,3],[11,3]])p.line(7,7,a,b,R[1]);p.line(2,6,0,3,R[1])},0);
I16('wmoth',p=>{const W=ramp('#b8a890');p.poly([[8,4],[1,8],[3,13],[8,10]],W[3]).poly([[8,4],[15,8],[13,13],[8,10]],W[2]).line(3,8,6,11,W[1]).line(13,8,10,11,W[1]).rect(7,4,2,9,W[0]).line(7,4,5,1,W[1]).line(9,4,11,1,W[1])});
// ---- 요리 ----
const DISH2={
 d_ssam:{n:'상추쌈',need:{lettuce:2,garlic:1},e:42,p:84,g:['채'],d:'한입 가득 싸서 먹으면 볼이 다람쥐처럼 부풀어요.'},
 d_buchu:{n:'부추전',need:{chive:2,egg:1},e:46,p:58,g:['곡','채','단'],d:'비 오는 날 지글지글 소리가 빗소리와 닮았어요.'},
 d_kkaennip:{n:'깻잎전',need:{perilla:2,egg:1},e:48,p:60,g:['채','단'],d:'향긋한 잎을 달걀물에 살짝 적셔 부쳤어요.'},
 d_gaji:{n:'가지볶음',need:{eggplant:2,scallion:1},e:42,p:68,g:['채'],d:'말랑말랑한 가지를 싫어하던 마루도 한 그릇 더 먹었어요.'},
 d_pizza:{n:'텃밭 피자',need:{wheat:1,tomato:2,pepper:1},e:78,p:108,g:['곡','채'],d:'뚝딱 아저씨의 화덕에서 구운 동글동글한 피자예요.'},
 d_bread:{n:'통밀빵',need:{wheat:2},e:50,p:84,g:['곡'],d:'효모가 내뿜은 기체가 빵 속에 작은 방을 만들었어요.'},
 d_kongguk:{n:'콩국수',need:{bean:2,wheat:1},e:74,p:132,g:['곡','단'],d:'콩을 갈아 만든 뽀얀 국물이 고소하고 시원해요.'},
 d_doenjang:{n:'된장찌개',need:{bean:1,potato:1,onion:1},e:80,p:132,g:['채','단','곡'],d:'메주가 된장이 되기까지 곰팡이와 세균이 오래 도와주었어요.'},
 d_yangpa:{n:'양파 수프',need:{onion:2},e:54,p:106,g:['채'],d:'천천히 볶으면 매운맛이 사라지고 단맛이 나와요.'},
 d_beet:{n:'분홍 비트전',need:{beet:1,potato:1},e:44,p:68,g:['곡','채'],d:'한 입 베어 물면 혀까지 분홍색이 돼요.'},
 d_broc:{n:'브로콜리 무침',need:{broccoli:1,garlic:1},e:52,p:118,g:['채'],d:'작은 나무 숲을 통째로 먹는 기분이에요.'},
 d_muguk:{n:'뭇국',need:{radish:1,scallion:1},e:44,p:56,g:['채'],d:'오래 끓일수록 무가 투명해지고 국물이 달아져요.'},
 d_maeun:{n:'민물 매운탕',need:{dongja:1,radish:1,pepper:1},e:82,p:86,g:['채','단'],d:'추운 날 땀이 송골송골 나는 얼큰한 국물이에요.'},
 d_odi:{n:'오디청',need:{odi:3},e:36,p:56,g:['과'],d:'물에 타면 보랏빛 노을 같은 색이 퍼져요.'},
 d_mattang:{n:'꿀 고구마 맛탕',need:{sweetpotato:2,honey:1},e:86,p:162,g:['곡'],d:'바삭한 겉과 포근한 속, 그리고 꿀벌의 선물이에요.'},
 d_gotgam:{n:'곶감',need:{gam:2},e:40,p:46,g:['과'],d:'말리는 동안 떫은맛이 숨고 하얀 당분이 겉으로 나와요.'}};
for(const k in DISH2){const d=DISH[k]=DISH2[k];ITEMS[k]={n:d.n,p:d.p,e:d.e,t:'dish',d:d.d}}
I16('d_ssam',p=>plate(p,p=>{for(const[x,y]of[[4,8],[11,8],[8,6]])p.ball(x,y,3.2,2.8,ramp('#a6d85a')).ball(x,y,1.4,1.2,ramp('#f4efe0'));p.pts('#c8603a',8,6,4,8,11,8)}));
I16('d_buchu',p=>plate(p,p=>{p.ell(8,9,5.8,3.2,'#d8a03a').ell(8,8.6,4.9,2.5,'#f4d880').line(4,8,8,10,RG[2]).line(6,7,12,9,RG[1]).line(5,10,11,7,RG[2]).pts('#e2483a',9,8,6,9)}));
I16('d_kkaennip',p=>plate(p,p=>{for(const x of[3,7,11])p.ball(x+.5,8,2.4,3,R_.yel).ball(x+.5,8,1.4,2,RG).v_(x,7,3,RG[4])}));
I16('d_gaji',p=>plate(p,p=>{for(const[x,y]of[[4,8],[8,7],[11,9],[6,10],[9,10]])p.rect(x,y,3,2,'#e8dcb8').h_(x,y,3,'#5a3a8a');p.pts('#5cae3f',5,7,10,8,8,9).pts('#e2483a',7,9)}));
I16('d_pizza',p=>plate(p,p=>{p.ell(8,8.6,6.2,3.8,'#d8923a').ell(8,8.3,5.2,3,'#f8d060').ball(5,8,1.4,1.1,R_.red).ball(10,7,1.4,1.1,R_.red).ball(8,10,1.4,1.1,R_.red).pts('#5cae3f',7,7,11,9,6,10).line(8,5,8,11,'#c8782a')}));
I16('d_bread',p=>{const B=ramp('#d08a42');p.ball(8,9.5,6.8,4.6,B).line(4,7,6,11,'#f4d8a0').line(7,6,9,11,'#f4d8a0').line(10,6,12,10,'#f4d8a0')});
I16('d_kongguk',p=>bowl(p,'#f8f2dc',p=>{p.line(4,8,11,7,'#fff').line(5,9,10,9,'#e8dcb8').rect(6,6,3,1,'#6ab04a').ball(10,7,1.2,1,R_.red)}));
I16('d_doenjang',p=>{bowl(p,'#b07838',p=>p.rect(5,7,2,2,'#f8f0dc').rect(9,6,2,2,'#f8f0dc').pts('#5cae3f',7,6,8,9,11,8).set(6,6,'#e2483a'));p.each((x,y,c)=>{if(c&&y>8&&y<13&&x>0&&x<15&&(c>>>0)!==0)return y===11?'#6a5a5a':'#4a3a3a'})});
I16('d_yangpa',p=>bowl(p,'#e8a848',p=>p.line(4,8,7,7,'#fff0c8').line(8,8,11,7,'#fff0c8').pts('#5cae3f',6,9,9,6)));
I16('d_beet',p=>plate(p,p=>{p.ell(8,9,5.6,3,'#a83060').ell(8,8.6,4.7,2.3,'#e86a98').pts('#fff0f4',6,8,9,8,10,9).pts('#7a1a40',5,10,11,10)}));
I16('d_broc',p=>plate(p,p=>{for(const[x,y]of[[4,8],[8,6],[12,8],[8,10]]){p.rect(x-1,y+1,2,2,'#a8d080');p.ball(x,y,2.2,1.7,ramp('#3f8a4a'))}p.pts('#fff4c8',6,8,10,8,6,10)}));
I16('d_muguk',p=>bowl(p,'#f0ecd8',p=>p.rect(5,7,2,2,'#fff').rect(9,7,2,2,'#fff').rect(7,6,2,1,'#fff').pts('#5cae3f',5,6,8,8,11,6)));
I16('d_maeun',p=>bowl(p,'#d8482a',p=>p.rect(8,6,4,2,'#d8c8a0').pts('#5cae3f',5,7,7,8,6,6).rect(5,8,2,1,'#fff0e0').set(11,8,'#ffd080')));
I16('d_odi',p=>{p.rect(4,4,8,11,'#6a3a82').v_(11,4,11,'#4a2460').v_(4,4,11,'#a87ac8').rect(4,4,8,2,'#e8e0f0').rect(5,1,6,3,R_.gold[2]).rect(5,8,6,4,'#fff4e0').pts('#6a3a82',7,9,8,10,9,9)});
I16('d_mattang',p=>plate(p,p=>{for(const[x,y]of[[4,8],[8,6],[11,8],[6,10],[10,10]])p.rect(x-1,y-1,3,3,'#f0a83a').set(x-1,y-1,'#fff0b8').h_(x-1,y+1,3,'#b05a4a');p.pts('#3a2418',5,7,9,8,8,10)}));
I16('d_gotgam',p=>{p.line(1,2,14,2,'#c8a870');for(const x of[4,8,12])p.v_(x,2,4,'#c8a870').ball(x,9,2,3.4,ramp('#c8642e')).pts('#fbe8d0',x-1,8,x,10).h_(x-1,5,3,RBr[2])});
Object.assign(ITEMS,{starlamp:{n:'별 등불',p:60,t:'place',deco:1,d:'별자리 열다섯 개를 모두 이은 사람에게 노을이 만들어 준 등불이에요. 방 안에 작은 밤하늘이 생겨요.'}});
DECOART.starlamp=px(16,24,p=>{p.ball(8,9,6.4,6.4,ramp('#3a4a8a')).pts('#fff6c0',5,6,6,7,8,5,10,6,11,8,12,11,6,11,9,12).line(5,6,8,5,'#8aa0e0').line(8,5,11,8,'#8aa0e0').line(6,11,9,12,'#8aa0e0').rect(5,15,7,3,R_.gold[2]).h_(5,15,7,R_.gold[4]).rect(7,18,3,3,RBr[2]).rect(4,21,9,2,RBr[3])}).outline(null,{k:.6});
I16('starlamp',p=>{p.ball(8,7,5.6,5.6,ramp('#3a4a8a')).pts('#fff6c0',5,5,8,4,11,6,6,9,10,10).line(5,5,8,4,'#8aa0e0').line(8,4,11,6,'#8aa0e0').rect(6,12,5,3,R_.gold[2])});
// 새 친구들 취향
const LIKE2={halmeoni:['chrys','balsam','d_doenjang','gam'],maru:['chamoe','d_pizza','stag'],yeoul:['swiri','euneo','songsari','d_ssam'],bori:['balsam','odi','pillbug','yellowbfly'],noeul:['chrys','starlamp','wmoth','d_odi'],sandeul:['stag','hopper','spider','ant'],ijang:['bean','d_muguk','ureongi','d_doenjang'],dallae:['wildchive','chrys','balsam','beet'],onjeong:['onion','chive','wheat','d_bread'],ttukttak:['wheat','d_pizza','d_bread','ssogari'],chaekbo:['mistle','bean','bee']};
