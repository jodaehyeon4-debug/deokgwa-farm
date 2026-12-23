await start();console.log(JSON.stringify(await ev(()=>{const o=[];const ok=(id,x,y,w)=>{const m=getMap(id);if(!m.ok(x,y))o.push(w+' blocked '+id+' '+x+','+y)};G.deb={};
for(const e of EV){ok(e.map,e.p[0],e.p[1],e.id+' me');for(const[k,x,y]of e.a)ok(e.map,x,y,e.id+' '+k)}
FEST.forEach((f,i)=>{for(const k in FESTSPOT[f.i])ok(f.map,...FESTSPOT[f.i][k].slice(0,2),f.n+k)});
for(const k in NPC)for(const L of [NPC[k].sch,NPC[k].rain||[]])for(const[h,v]of L){const[m,s]=v.replace('*','').split(':');const S=getMap(m).spots[s];if(!S)o.push('nospot '+v);else ok(m,S[0],S[1],k+h)}
// 도달 가능성
const E={farm:'door',campus:'farm',school:'door_lobby',village:'west',forest:'south',home:'in',shop:'in',workshop:'in',gym:'in',green:'in',coop:'in'};
for(const id in E){const m=getMap(id),s=m.spots[E[id]];const seen=new Set([s[0]+','+s[1]]),Q=[[s[0],s[1]]];while(Q.length){const[x,y]=Q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)+','+(y+b);if(!seen.has(k)&&m.ok(x+a,y+b)){seen.add(k);Q.push([x+a,y+b])}}}
 for(const a of m.acts){let r=0;for(let x=a.x-1;x<=a.x+a.w;x++)for(let y=a.y-1;y<=a.y+a.h;y++)if(seen.has(x+','+y))r=1;if(!r)o.push('unreach act '+id+' '+a.act.t+' '+a.x+','+a.y)}
 for(const w of m.warps){let r=0;for(let x=w.x;x<w.x+w.w;x++)for(let y=w.y;y<w.y+w.h;y++)if(seen.has(x+','+y))r=1;if(!r)o.push('unreach warp '+id+' '+w.to+w.x)}
 for(const n in m.spots){const q=m.spots[n];if(!seen.has(q[0]+','+q[1]))o.push('unreach spot '+id+' '+n)}
 if(!m.inside){let c=0,t=0;for(let y=5;y<m.h-5;y++)for(let x=4;x<m.w-4;x++)if(m.gt(x,y)===T.GRASS&&m.ok(x,y)){t++;if(!seen.has(x+','+y))c++}o.push(id+' unreachable grass '+c+'/'+t)}}
return o}),null,0));
await ev(()=>{G.q=4;enter('farm','yard',0)});await run(2.4);await shot('i1');await ev(()=>{G.q=1;enter('farm','door',0)});await run(2.4);await shot('i2');await ev(()=>{G.q=0;enter('home','wake',0)});await run(2.4);await shot('i3');
await start({season:1,day:12});await ev(()=>{G.min=1230;resetNPC();enter('forest',[33,34],0)});await run(2.4);await ev(()=>{while(UI.length)UI.pop()});await run(3);await shot('i4');
