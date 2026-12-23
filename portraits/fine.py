# python3 fine.py KEY... : 도트가 더 잔 그림(제미나이에서 뽑은 128칸, 256칸)을 다른 인물과 같은 100칸으로 맞춰 sheets/KEY.png를 만든다
# 칸마다 가장 많이 차지한 색을 고르되, 가는 외곽선이 끊기지 않게 어두운 색에 조금 더 무게를 준다
import sys,numpy as np
from PIL import Image,ImageFilter
import sheet
D=sheet.D
# star.npy: 제미나이가 오른쪽 아래에 찍는 흰 별의 불투명도(2048 그림의 1868..1988 자리). 겹쳐진 흰색을 되돌려 원래 색을 찾는다
STAR=np.load(__file__.replace('fine.py','star.npy'));S0=1868
GRID={};SPILL={'noeul':48,'haesol':48}
def run(k,colors=40,dark=.9,N=None):
    N=N or GRID.get(k,100)
    a=np.array(Image.open(D+f'raw/{k}.png').convert('RGB')).astype(int)
    if a.shape[0]==2048:
        S1=S0+len(STAR);t=STAR[...,None];a[S0:S1,S0:S1]=np.clip((a[S0:S1,S0:S1]-255*t)/(1-t),0,255)
    h=a.shape[0]//2
    Q=[a[j*h:j*h+h,i*h:i*h+h].copy() for j in(0,1) for i in(0,1)]
    o=np.concatenate(Q,1);R,G,B=o[...,0],o[...,1],o[...,2]
    bg=(R>140)&(R-G>90)&(B-G>90)&(B>140)
    # 배경과 닿은 가장자리에 번진 분홍빛 걷어 내기
    e=np.asarray(Image.fromarray((bg*255).astype('uint8')).filter(ImageFilter.MaxFilter(23)))>0
    sp=np.minimum(R,B)-G;e&=~bg&(sp>SPILL.get(k,14));o=o.copy();o[...,0]-=np.where(e,sp,0);o[...,2]-=np.where(e,sp,0)
    s=o[2::4,2::4];sb=bg[2::4,2::4]
    im=s.copy();im[sb]=(60,30,60);q=sheet.quant(im,~sb,colors)
    pal=np.unique(q[~sb],axis=0);n=len(pal);lum=pal@np.array([.3,.59,.11])
    f=o.reshape(-1,3);L=np.full(len(f),n);w=np.where(~bg.ravel())[0]
    for c in np.array_split(w,40):L[c]=((f[c][:,None]-pal[None])**2).sum(2).argmin(1)
    H,W=o.shape[:2];cy=np.arange(H)*N//H;cx=np.arange(W)*(4*N)//W
    C=(cy[:,None]*4*N+cx[None]).ravel()
    T=np.bincount(C*(n+1)+L,minlength=N*4*N*(n+1)).reshape(N,4*N,n+1).astype(float)
    T/=T.sum(2,keepdims=True);al=T[...,n]<.5
    V=T[...,:n]*(1+dark*np.clip((130-lum)/100,0,1)+.5*(pal.min(1)>225));pick=pal[V.argmax(2)]
    r=np.dstack([pick,np.where(al,255,0)]).astype('uint8');r[~al]=0
    # 바깥 외곽선을 다른 인물처럼 진하게 (맨 아래 잘린 줄은 빼고)
    al=r[...,3]>0;c=np.pad(al,1);c[-1]=True;ed=al&~(c[:-2,1:-1]&c[2:,1:-1]&c[1:-1,:-2]&c[1:-1,2:]);v=r[...,:3].astype(float);l=v@np.array([.3,.59,.11]);d=np.clip((l-45)/60,0,1)*.72
    d=np.where(ed,d,0)[...,None];r[...,:3]=v*(1-d)+np.array([58,24,38])*d
    p=np.pad(al,1);nb=sum(np.roll(np.roll(p,dy,0),dx,1) for dy in(-1,0,1) for dx in(-1,0,1) if dx or dy)[1:-1,1:-1];r[al&(nb<=1)]=0
    A=[r[:,i*N:i*N+N] for i in range(4)];m=np.any([t[...,3]>0 for t in A],0);xs=np.where(m.sum(0)>1)[0];ys=np.where(m.sum(1)>1)[0]
    c=(xs[0]+xs[-1]+1)//2;b=min(ys[-1]+1,ys[0]+96)
    print(k,'인물 크기',xs[-1]-xs[0]+1,ys[-1]-ys[0]+1)
    r=np.concatenate([np.pad(t,((96,0),(96,96),(0,0)))[b:b+96,c+48:c+144] for t in A],1)
    im=Image.fromarray(r);im.save(D+f'sheets/{k}.png');return im
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor as P
    K=sys.argv[1:]
    with P(4) as p:I=list(p.map(run,K))
    S=3;M=Image.new('RGBA',(384*S,len(I)*(96*S+6)),'#bfe0c8')
    for i,m in enumerate(I):M.alpha_composite(m.resize((384*S,96*S),0),(0,i*(96*S+6)))
    M.convert('RGB').save('/tmp/in.png')
