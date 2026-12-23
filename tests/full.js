// 지도 전체를 한 장으로
const ids=(process.env.MAPS2||'village,river').split(',');
await start();await ev(()=>{G.min=720;G.day=9;UI.length=0});
for(const id of ids){const r=await ev(id=>{const m=getMap(id);M=m;const c=document.createElement('canvas');c.width=m.w*16;c.height=m.h*16;const g=c.getContext('2d');g.drawImage(ground(id,G.season).c||ground(id,G.season).cv||Object.values(ground(id,G.season)).find(v=>v instanceof HTMLCanvasElement),0,0);const O=m.objs.slice().sort((a,b)=>a.y-b.y);for(const o of O){try{const q=spr(lk(m,o),G.season,0,o.arg);if(!q)continue;g.drawImage(q,o.x+(o.a==='l'?0:0),o.y-q.height)}catch(e){}}
g.fillStyle='rgba(255,0,0,.25)';for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(!m.ok(x,y))g.fillRect(x*16,y*16,16,16);g.fillStyle='#000';g.font='10px sans-serif';for(let x=0;x<m.w;x+=5)for(let y=0;y<m.h;y+=5)g.fillText(x+','+y,x*16,y*16+9);g.fillStyle='#00f';for(const k in m.spots){const s=m.spots[k];g.fillRect(s[0]*16+4,s[1]*16+4,8,8);g.fillText(k,s[0]*16,s[1]*16+24)}return c.toDataURL()},id);
fs.writeFileSync('/tmp/full_'+id+'.png',Buffer.from(r.split(',')[1],'base64'))}
