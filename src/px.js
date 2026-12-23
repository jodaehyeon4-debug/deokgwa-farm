// ===== px: 도트 찍는 도구 =====
const TAU=Math.PI*2;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const _cc={};
function C32(h){if(typeof h==='number')return h;let v=_cc[h];if(v!==undefined)return v;let s=h.slice(1);if(s.length===3)s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2];
  const n=parseInt(s.slice(0,6),16),a=s.length>6?parseInt(s.slice(6,8),16):255;v=((a<<24)|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0;return _cc[h]=v}
function hex(r,g,b){const f=x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0');return '#'+f(r)+f(g)+f(b)}
function rgb(h){if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1,7),16);return[n>>16,(n>>8)&255,n&255]}
function mix(a,b,t){const A=rgb(a),B=rgb(b);return hex(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t)}
// 어두운 쪽은 보라/남색, 밝은 쪽은 노랑으로 기우는 5단 색띠 (0 어두움 .. 4 밝음)
function ramp(base,o){o=o||{};const d=o.d||'#2a1a3a',l=o.l||'#fff3c0',k=o.k||1;return[mix(base,d,.62*k),mix(base,d,.36*k),mix(base,d,.15*k),base,mix(base,l,.36*k)]}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
class Px{
  constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
  set(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c?C32(c):0;return this}
  get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
  rect(x,y,w,h,c){c=c?C32(c):0;for(let j=Math.max(0,y|0);j<Math.min(this.h,(y|0)+h);j++)for(let i=Math.max(0,x|0);i<Math.min(this.w,(x|0)+w);i++)this.d[j*this.w+i]=c;return this}
  h_(x,y,w,c){return this.rect(x,y,w,1,c)}
  v_(x,y,h,c){return this.rect(x,y,1,h,c)}
  pts(c,...a){for(let i=0;i<a.length;i+=2)this.set(a[i],a[i+1],c);return this}
  line(x0,y0,x1,y1,c,t){x0|=0;y0|=0;x1|=0;y1|=0;t=t||1;let dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1,e=dx+dy;for(;;){if(t===1)this.set(x0,y0,c);else this.rect(x0-(t>>1),y0-(t>>1),t,t,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}return this}
  ell(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)this.set(x,y,typeof c==='function'?c(x,y,a,b):c)}return this}
  // 빛이 왼쪽 위에서 오는 둥근 덩어리
  ball(cx,cy,rx,ry,R,o){o=o||{};const n=R.length;return this.ell(cx,cy,rx,ry,(x,y,a,b)=>{const nz=Math.sqrt(Math.max(0,1-a*a-b*b));let l=(-a*.5-b*.62+nz*.6)*.62+.38;l+=(o.b||0)+(o.dith?(bay(x,y)-.5)*o.dith:0);return R[Math.max(0,Math.min(n-1,Math.floor(l*n)))]})}
  poly(p,c){let y0=1e9,y1=-1e9;for(const q of p){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}for(let y=Math.floor(y0);y<=Math.ceil(y1);y++){const xs=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];const Y=y+.5;if((a[1]<=Y&&b[1]>Y)||(b[1]<=Y&&a[1]>Y))xs.push(a[0]+(Y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)this.set(x,y,typeof c==='function'?c(x,y):c)}return this}
  // 글자 그림: 한 글자가 한 도트
  map(x,y,rows,pal,flip){for(let j=0;j<rows.length;j++){const r=rows[j];for(let i=0;i<r.length;i++){const k=r[i];if(k==='.'||k===' ')continue;const c=pal[k];if(c===undefined)continue;if(c===null){this.set(flip?x+r.length-1-i:x+i,y+j,0);continue}this.set(flip?x+r.length-1-i:x+i,y+j,c)}}return this}
  blit(s,x,y,flip){for(let j=0;j<s.h;j++)for(let i=0;i<s.w;i++){const c=s.d[j*s.w+i];if(c)this.set(flip?x+s.w-1-i:x+i,y+j,c)}return this}
  // 바깥 테두리. col 없으면 옆 색을 어둡게 해서 씀
  outline(col,o){o=o||{};const s=this.d.slice(),w=this.w,h=this.h;const g=(x,y)=>x>=0&&y>=0&&x<w&&y<h?s[y*w+x]:0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(g(x,y))continue;const n=g(x,y+1)||g(x-1,y)||g(x+1,y)||g(x,y-1)||(o.diag?(g(x-1,y-1)||g(x+1,y-1)||g(x-1,y+1)||g(x+1,y+1)):0);if(!n)continue;if(o.nobot&&!g(x,y+1)&&!g(x-1,y)&&!g(x+1,y))continue;this.d[y*w+x]=col?C32(col):dk32(n,o.k||.42)}return this}
  recolor(m){const M=new Map();for(const k in m)M.set(C32(k),C32(m[k]));for(let i=0;i<this.d.length;i++){const v=M.get(this.d[i]);if(v!==undefined)this.d[i]=v}return this}
  each(f){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const i=y*this.w+x,r=f(x,y,this.d[i]);if(r!==undefined)this.d[i]=r?C32(r):0}return this}
  clone(){const p=new Px(this.w,this.h);p.d.set(this.d);return p}
  flip(){const p=new Px(this.w,this.h);for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)p.d[y*this.w+x]=this.d[y*this.w+this.w-1-x];return p}
  rot(a){const s=Math.max(this.w,this.h),p=new Px(s,s),c=Math.cos(-a),n=Math.sin(-a);for(let y=0;y<s;y++)for(let x=0;x<s;x++){const u=x+.5-s/2,v=y+.5-s/2;const X=Math.floor(u*c-v*n+this.w/2),Y=Math.floor(u*n+v*c+this.h/2);p.d[y*s+x]=this.get(X,Y)}return p}
  cv(){if(this._c)return this._c;const c=document.createElement('canvas');c.width=this.w;c.height=this.h;const g=c.getContext('2d'),im=g.createImageData(this.w,this.h);new Uint32Array(im.data.buffer).set(this.d);g.putImageData(im,0,0);return this._c=c}
}
function dk32(c,k){const r=c&255,g=(c>>8)&255,b=(c>>16)&255;const m=1-k;return((255<<24)|((b*m+38*k*.6)<<16&0xff0000)|((g*m+14*k*.6)<<8&0xff00)|((r*m+30*k*.6)&255))>>>0}
function px(w,h,f){const p=new Px(w,h);f(p);return p}
// 부드러운 잡음
function vnoise(seed){const P=new Float32Array(65536),r=mulberry(seed);for(let i=0;i<65536;i++)P[i]=r();const at=(x,y)=>P[((x&255)|((y&255)<<8))];return(x,y)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=at(X,Y),b=at(X+1,Y),c=at(X,Y+1),d=at(X+1,Y+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
