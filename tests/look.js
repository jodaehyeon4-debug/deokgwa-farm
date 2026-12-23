// 게임 화면 그대로 찍기: 이름=지도,x,y,계절,시각
const L=process.env.L.split(' ');await start();
for(const q of L){const[n,id,x,y,s,h]=q.split(',');await ev(([id,x,y,s,h])=>{UI.length=0;G.season=+s;G.min=+h*60;P.lock=0;enter(id,[+x,+y,0],0)},[id,x,y,s||0,h||10]).catch(e=>console.log(e.message.slice(0,200)));await run(1.2);await ev(()=>{UI.length=0});await run(.1);await p.screenshot({path:'/tmp/look_'+n+'.png'})}
