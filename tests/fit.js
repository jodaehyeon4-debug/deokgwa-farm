await start();
const r=await ev(()=>{const out=[];const N='가나다라마';const rep=s=>String(s).replace(/\{p\}/g,N).replace(/\{r\}/g,N+'에게').replace(/\{i\}/g,'방울토마토');
const wn=Math.min(UW-16,470)-36,ws=Math.min(UW-16,560)-140;
const line=(s,id)=>{if(!Array.isArray(s))return;if(s[0]==='black'){for(const l of rep(s[1]).split('\n'))if(tw(l,'n',1)>UW-20)out.push(id+' black '+l);return}
 if(s[0]==='q'){const L=wrap(rep(s[1]),wn);if(L.length>3)out.push(id+' q '+s[1]);for(const o of s[2]){const w=tw(rep(o[0]))+56;if(w>UW)out.push(id+' opt '+o[0]);line([o[2],o[3],o[4]],id)}return}
 if(typeof s[2]!=='string')return;const t=rep(s[2]),nar=!s[0]||s[0]==='nar'||(s[0]==='me'&&t[0]==='(');const n=wrap(t,nar?wn:ws).length;if(n>(nar?4:5)||(!nar&&n===5)||(nar&&n===4))out.push(id+' '+n+' '+t)};
let c=0;const walk=(v,id)=>{if(!v||typeof v!=='object')return;if(Array.isArray(v)&&(typeof v[0]==='string'||v[0]===null||v[0]===undefined)&&v.length>=2&&(typeof v[2]==='string'||v[0]==='black'||v[0]==='q')){c++;line(v,id);return}for(const i in v)walk(v[i],id+'.'+i)};
walk(EV,'EV');walk(SCENES,'SC');
let t=0;for(const k in TALK){const go=v=>{if(typeof v==='string'){t++;const n=wrap(rep(v),ws).length;if(n>4)out.push(k+' '+n+' '+v)}else if(v&&typeof v==='object')Object.values(v).forEach(go)};go(TALK[k])}
PAGES.forEach((p,i)=>{const x=typeof p==='string'?p:p.t||p[1]||'';const n=wrap(rep(x),Math.min(420,UW-30)-70).length;if(n>9)out.push('page'+i+' '+n)});
for(const k in ITEMS){const d=ITEMS[k].d;if(d&&d.length>62)out.push('item '+k+' '+d.length+' '+d)}
return{UW,UH,c,t,out}});
console.log(JSON.stringify(r,null,1));
