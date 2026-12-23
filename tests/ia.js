// 모든 물건에 그림이 있는지, 깨진 칸이 있어도 멈추지 않는지
await start();console.log(await ev(()=>{const b=[];for(const k in ITEMS){try{itemCv(k)}catch(e){b.push(k)}}for(const k in CROPS){for(let s=0;s<5;s++)try{spr('crop:'+k+':'+s,0,0)}catch(e){b.push('crop '+k+s)}}for(const d in DISH)if(!ITEMS[d])b.push('dish '+d);return JSON.stringify([Object.keys(ITEMS).length,b])}));
