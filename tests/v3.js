await start({money:5000});
const go=async(id,sp,n)=>{await ev(([id,sp])=>{enter(id,sp,0)},[id,sp]);await run(.5);await shot(n)};
await go('beach','sand','w1');await go('beach','pier','w2');await go('beach','light','w3');await go('river','bank','w4');await go('river','steps','w5');await go('village','river','w6');await go('forest','cave','w7');await go('farm','barndoor','w8');
for(const f of[1,12,25,40]){await ev(f=>{UI.length=0;G.cave={best:39,e1:1,e40:1};goCave(f)},f);await run(1.5);await shot('c'+f)}
await ev(()=>{G.flags.barn=1;G.barn=Object.keys(ANI).map((k,i)=>({k,n:'x',age:i<4?5:1,love:50,rdy:i%2,d:0}));UI.length=0;enter('barn','in',2)});await run(1);await shot('w9');await ev(()=>openUI('animals'));await run(.1);await shot('w10');
