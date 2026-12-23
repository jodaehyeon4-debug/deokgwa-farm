# python3 sheet.py KEY  : raw/KEY.png (표정 2x2, 분홍 배경) -> sheets/KEY.png (도트 한 칸 = 1픽셀, 표정 넷 가로로)
import sys,os,numpy as np
from PIL import Image
import os;D=os.path.dirname(os.path.abspath(__file__))+'/'
def pitch(q,ax):
    d=np.abs(np.diff(q,axis=ax)).sum(2).sum(1-ax).astype(float);d-=d.mean();n=len(d);t=np.arange(n)+1
    F=lambda p:(d*np.exp(-2j*np.pi*t/p)).sum()
    v,p=max((abs(F(p)),p) for p in np.arange(7,22,.02));return p,(np.angle(F(p))/(-2*np.pi)*p)%p
def cells(q):
    px,ox=pitch(q,1);py,oy=pitch(q,0);H,W=q.shape[:2]
    N=round(W/px);M=round(H/py);px=W/N;py=H/M
    ox=ox if ox<px/2 else ox-px;oy=oy if oy<py/2 else oy-py
    o=np.zeros((M,N,3),int)
    for j in range(M):
        for i in range(N):
            x0=ox+i*px;y0=oy+j*py
            c=q[max(0,round(y0+py*.25)):max(2,round(y0+py*.78)),max(0,round(x0+px*.25)):max(2,round(x0+px*.78))].reshape(-1,3)
            m=np.median(c,0);o[j,i]=c[np.abs(c-m).sum(1).argmin()]
    print('칸',N,M,'간격',round(px,2),round(py,2),'어긋남',round(ox,1),round(oy,1));return o
def quant(im,m,n):
    # 드문 색(비녀, 눈동자)도 살아남게 먼 색부터 고른 뒤 다듬는다
    v=im[m].astype(float);u,inv,c=np.unique((v/6).round(),axis=0,return_inverse=True,return_counts=True);u=u*6;w=np.sqrt(c)*(c>1)+.01;inv=inv.ravel()
    C=[u[c.argmax()]];d=((u-C[0])**2).sum(1)
    for _ in range(n-1):C.append(u[(d*np.minimum(w,6)).argmax()]);d=np.minimum(d,((u-C[-1])**2).sum(1))
    C=np.array(C)
    for _ in range(12):
        L=((u[:,None]-C[None])**2).sum(2).argmin(1)
        for i in range(n):
            if (L==i).any():C[i]=np.average(u[L==i],axis=0,weights=c[L==i])
    L=((u[:,None]-C[None])**2).sum(2).argmin(1);o=im.copy();o[m]=C[L][inv].round();return o
def hal(p):
    # 기본 표정: 처진 입을 옅은 미소로
    S=(234,184,137,255);M=(183,108,85,255);K=(129,60,67,255);L=(214,149,109,255)
    for y in(49,50):
        for x in range(28,41):p[x,y]=S
    for x,y,c in[(28,48,M),(29,49,M),(30,49,K),(39,49,M),(40,48,M),(41,47,L),(38,49,K)]+[(x,50,K) for x in range(31,38)]+[(x,51,L) for x in range(32,37)]:p[x,y]=c
    for x in range(31,36):p[x,53]=S
    for e in range(4):
        for y in range(50):
            for x in range(e*84,e*84+20):
                if p[x,y][3] and p[x,y][0]>180 and p[x,y][1]<215:p[x,y]=(166,160,162,255)
EDIT={}
def run(k,colors=40,patch=()):
    a=np.asarray(Image.open(D+f'raw/{k}.png').convert('RGB')).astype(int);h,w=a.shape[0]//2,a.shape[1]//2
    Q=[cells(a[j*h:j*h+h,i*w:i*w+w]) for j in(0,1) for i in(0,1)]
    for(t,s,x0,y0,x1,y1) in patch:Q[t][y0:y1,x0:x1]=Q[s][y0:y1,x0:x1]
    o=np.concatenate(Q,1);bg=(o[...,0]>170)&(o[...,2]>150)&(o[...,1]<110)&(o[...,0]-o[...,1]>120)&(o[...,2]-o[...,1]>110)
    bg|=(o[...,0]>140)&(o[...,0]-o[...,1]>90)&(o[...,2]-o[...,1]>90)&(o[...,2]>140)
    im=o.astype('uint8').copy();im[bg]=(60,30,60)
    r=np.dstack([quant(im,~bg,colors),np.where(bg,0,255)]).astype('uint8');r[bg]=0
    # 떨어져 나온 점 지우기
    al=r[...,3]>0;p=np.pad(al,1);nb=sum(np.roll(np.roll(p,dy,0),dx,1) for dy in(-1,0,1) for dx in(-1,0,1) if dx or dy)[1:-1,1:-1];r[al&(nb==0)]=0
    # 네 표정에 같은 자리로 96칸 틀에 맞추기 (가로는 가운데, 세로는 아래에 붙임)
    n=r.shape[1]//4;A=[r[:,i*n:i*n+n] for i in range(4)];m=np.any([t[...,3]>0 for t in A],0);xs=np.where(m.any(0))[0];ys=np.where(m.any(1))[0];cx=(xs[0]+xs[-1]+1)//2;b=min(ys[-1]+1,ys[0]+96)
    print('인물 크기',xs[-1]-xs[0]+1,ys[-1]-ys[0]+1);r=np.concatenate([np.pad(t,((96,0),(96,96),(0,0)))[b:b+96,cx+48:cx+144] for t in A],1)
    im=Image.fromarray(r).copy();EDIT.get(k,lambda p:0)(im.load());r=np.array(im)
    os.makedirs(D+'sheets',exist_ok=True);im=Image.fromarray(r);im.save(D+f'sheets/{k}.png');return im
if __name__=='__main__':
    P={}
    im=run(sys.argv[1],patch=P.get(sys.argv[1],()));b=Image.new('RGBA',im.size,'#bfe0c8');b.alpha_composite(im);b.resize((im.width*5,im.height*5),0).convert('RGB').save('/tmp/s.png')
