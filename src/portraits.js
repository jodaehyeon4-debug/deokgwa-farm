// ===== 새 초상 (원화를 한 칸 1픽셀로 줄인 그림. 표정 넷이 가로로 이어짐: 기본, 웃음, 놀람, 슬픔) =====
const PORT={};
for(const k in PORTRAITS){const m=new Image();m.onload=()=>{const w=m.width/4,h=m.height;PORT[k]=[0,1,2,3].map(e=>{const c=document.createElement('canvas');c.width=c.height=FW;c.getContext('2d').drawImage(m,e*w,0,w,h,(FW-w)>>1,FW-h,w,h);return c});if(k.startsWith("me_"))for(const q in PF)delete PF[q]};m.src='data:image/png;base64,'+PORTRAITS[k]}
{const _f=face;face=(k,e)=>PORT[k]?PORT[k][e]||PORT[k][0]:_f(k,e)}
// ===== 주인공 새 초상 (파랑 머리·초록 윗옷·하늘색 바지로 받은 그림을 고른 색으로 바꿔 칠함. 아직 그림이 없는 머리 모양은 옛 얼굴) =====
const MEKEY=['','2c2e68','3046a8','3e62f0','62a8fa','266e2e','2e9e38','3ec846','106876','20aab4','2ad0d2','b05040','ee9270','ffb292','ffcc94','641c2c'].reduce((o,h,i)=>{if(h)o[C32('#'+h)]=i;return o},{});
const meTone=(c,e,cv)=>{const S=TONE[['a','b','c','d'][c.skin||0]],H=lk6(PLAYER_HC[c.hc||0]),T=lk6(PLAYER_TOP[c.top||0]),A=lk6(PLAYER_BOT[c.bot||0]),R=[0,mix(H[0],'#14081a',.35),H[2],H[3],mix(PLAYER_HC[c.hc||0],'#ffd9a0',.34),T[1],T[2],T[3],A[1],A[2],A[3],S[1],S[3],mix(S[4],'#f0584e',.28),S[4],mix(S[0],'#3a1020',.6)].map(x=>x?C32(x):0);
 const n=document.createElement('canvas');n.width=n.height=FW;const g=n.getContext('2d'),I=cv.getContext('2d').getImageData(0,0,FW,FW),d=new Uint32Array(I.data.buffer);for(let i=0;i<d.length;i++){const k=d[i]&&MEKEY[d[i]];if(k)d[i]=R[k]}g.putImageData(I,0,0);return n};
{const _p=playerFace;playerFace=(c,e)=>{const s=PORT['me_'+PLAYER_HAIR[c.hair||0]];return s?{cv:()=>meTone(c,e,s[e]||s[0])}:_p(c,e)}}
