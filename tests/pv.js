await start();await ev(()=>{window.S=(s)=>{for(let i=0;i<s*30;i++)step(.033)};for(const k in G.npc){G.npc[k].met=1;G.npc[k].h=320}});
const T=async(n,k)=>{await ev(k=>{closeUI();UI.length=0;talk(k,[[k,1,'오늘은 바람이 참 부드럽네. 텃밭에 가면 흙냄새가 날 것 같아.']]);S(2)},k);await shot(n)};
await T('w0','bori');await T('w1','halmeoni');await T('w2','ttukttak');
const M=async(n,t)=>{await ev(t=>{closeUI();UI.length=0;TAB=t;openUI('menu');S(.4)},t);await shot(n)};
await M('w3','friends');await M('w4','cal');await M('w5','map');
await ev(()=>{closeUI();UI.length=0;talkTo('dallae');S(2)});await shot('w6');
