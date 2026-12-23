# python3 me.py 머리모양 그림.png : 주인공 그림(파랑 머리, 초록 윗옷, 하늘색 멜빵바지, 64칸)을 색 번호가 매겨진 sheets/me_머리모양.png로 만든다
# 휴대폰 화면 캡처도 됨(분홍 배경 네모를 찾아 자르고, 앱 때문에 어두워진 줄은 배경색으로 되돌린다). 게임은 src/portraits.js가 고른 색으로 바꿔 칠한다
import numpy as np,sys
from PIL import Image
import os;D=os.path.dirname(os.path.abspath(__file__))+'/'
P=[(255,0,255),(44,46,104),(48,70,168),(62,98,240),(98,168,250),(38,110,46),(46,158,56),(62,200,70),(16,104,118),(32,170,180),(42,208,210),(176,80,64),(238,146,112),(255,178,146),(255,204,148),(100,28,44),(128,48,44),(200,64,64),(255,255,255),(240,176,32),(255,222,90),(186,112,24),(222,210,204),(36,36,136)]
ALIAS={23:1}   # 머리 모양마다 조금 다른 남색 외곽선도 외곽선으로 본다
C=np.array(P).astype(float);LUM=C@[.3,.59,.11];N0=64;S=1206
def load(f):
  a=Image.open(f).convert('RGB');b=np.array(a).astype(int);m=(b[...,0]>150)&(b[...,1]<60)&(b[...,2]>150)
  if a.width!=a.height:
    y0=np.where(m[:,2:9].all(1))[0][0];a=a.crop((0,y0,a.width,y0+a.width))
  a=np.array(a.resize((S,S),Image.LANCZOS) if a.width!=S else a).astype(float)
  g=a[:,2:12][:,:,[0,2]].mean((1,2))/254.5;g=np.minimum(1,np.convolve(np.pad(g,7,'edge'),np.ones(15)/15,'valid'));return np.clip(a/g[:,None,None],0,255)
def grid(a,q,N,dark=.6):
  h=S//2;c=a[(q//2)*h:(q//2)*h+h,(q%2)*h:(q%2)*h+h];v=c.reshape(-1,3);L=np.concatenate([((x[:,None]-C[None])**2).sum(2).argmin(1) for x in np.array_split(v,40)]).reshape(h,h)
  e=np.zeros((h,h));e[1:]+=np.abs(np.diff(c,axis=0)).sum(2);e[:,1:]+=np.abs(np.diff(c,axis=1)).sum(2);w=1/(1+e/25)
  k=np.arange(h)*N//h;I=(k[:,None]*N+k[None]).ravel();T=np.bincount(I*len(P)+L.ravel(),weights=w.ravel(),minlength=N*N*len(P)).reshape(N,N,len(P))
  T=(T*(1+dark*np.clip((110-LUM)/100,0,1)+.3*(LUM>240)))
  for x,y in ALIAS.items():T[...,y]+=T[...,x];T[...,x]=0
  return T.argmax(2)
def s3(L):
  # 비스듬한 선을 고르게 하며 세 배로 늘리기 (Scale3x)
  p=np.pad(L,1,'edge');A,B,Cc=p[:-2,:-2],p[:-2,1:-1],p[:-2,2:];D_,E,F=p[1:-1,:-2],p[1:-1,1:-1],p[1:-1,2:];G,H,I=p[2:,:-2],p[2:,1:-1],p[2:,2:]
  o=np.repeat(np.repeat(L,3,0),3,1);w=np.where;a=(D_==B)&(D_!=H)&(B!=F);b=(B==F)&(B!=D_)&(F!=H);c=(H==D_)&(H!=F)&(D_!=B);d=(F==H)&(F!=B)&(H!=D_)
  o[0::3,0::3]=w(a,D_,E);o[0::3,1::3]=w((a&(E!=Cc))|(b&(E!=A)),B,E);o[0::3,2::3]=w(b,F,E);o[1::3,0::3]=w((c&(E!=A))|(a&(E!=G)),D_,E);o[1::3,2::3]=w((b&(E!=I))|(d&(E!=Cc)),F,E)
  o[2::3,0::3]=w(c,D_,E);o[2::3,1::3]=w((d&(E!=G))|(c&(E!=I)),H,E);o[2::3,2::3]=w(d,F,E);return o
def half(L):
  n=L.shape[0]//2;B=L.reshape(n,2,n,2).transpose(0,2,1,3).reshape(n,n,4);c=(B[...,None]==B[...,None,:]).sum(3)+.4*np.clip((110-LUM[B])/100,0,1);return np.take_along_axis(B,c.argmax(2)[...,None],2)[...,0]
def run(k,f):
  a=load(f);R=[]
  for q in range(4):
    L=half(s3(grid(a,q,N0)));F=grid(a,q,96)
    if q==0:body=L[69:].copy()
    L[69:]=body
    L[30:64,23:59]=F[30:64,23:59]   # 눈, 코, 입은 원래 자리 그대로
    n=L[47:53,31:39];n[(n==18)|(n==22)]=14                # 코끝의 흰 점
    R.append(L)
  L=np.concatenate(R,1);o=np.dstack([C[L].astype('uint8'),np.where(L==0,0,255).astype('uint8')]);o[L==0]=0
  Image.fromarray(o).save(D+f'sheets/me_{k}.png')
if __name__=='__main__':run(*sys.argv[1:3])
