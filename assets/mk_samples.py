import struct,subprocess,numpy as np,json,base64,os,lameenc
from scipy.io import wavfile
from scipy.signal import resample_poly
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';SR=44100
# 이름: (GM 번호, [음], 누르는 길이, 전체 길이, 세기, 드럼?)
I={'pno':(0,[40,48,55,62,69,76,84],2.6,3.0,74),'hrp':(46,[43,52,60,67,74,82],1.8,2.6,88),'flt':(73,[62,69,76,83],3.6,3.9,84),'cla':(71,[53,60,67,74],3.6,3.9,84),'oca':(79,[65,72,79],3.4,3.7,84),'rec':(74,[67,74,81],3.4,3.7,80),
'str':(48,[43,52,60,67,76],4.2,4.6,78),'piz':(45,[43,52,60,69,76],.6,1.0,92),'cel':(8,[64,74,84],1.4,2.0,88),'box':(10,[67,77,86],1.4,1.9,90),'glo':(9,[79,91],1.4,1.8,84),'vib':(11,[55,65,75],2.4,2.9,86),'mar':(12,[48,60,72,82],.8,1.1,92),
'gtr':(24,[43,50,57,64,71,78],2.2,2.6,86),'kot':(107,[50,57,64,71,78],2.0,2.4,88),'bas':(32,[31,38,45,52],1.6,1.9,92),'cel2':(42,[38,46,55,62],3.4,3.8,84),'acc':(21,[60,69,78],3.0,3.3,74),'oboe':(68,[62,70,78],3.4,3.7,80),'hrn':(60,[50,58,66],3.4,3.8,74)}
D={'shk':70,'hat':42,'rim':37,'brs':40,'kik':36,'tri':81,'wbl':76,'tam':54,'cym':51,'cng':63,'cnl':64,'snr':38}
def vl(n):
    b=[n&127];n>>=7
    while n:b.insert(0,(n&127)|128);n>>=7
    return bytes(b)
def midi(ev,fn):
    d=b'';t=0
    for tt,m in sorted(ev,key=lambda e:e[0]):d+=vl(tt-t)+bytes(m);t=tt
    d+=b'\0\xff\x2f\0';open(fn,'wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,500)+b'MTrk'+struct.pack('>I',len(d)+7)+b'\0\xff\x51\x03\x07\xa1\x20'+d)
def ren(ev,fn):
    midi(ev,fn+'.mid');subprocess.run(['fluidsynth','-ni','-R','0','-C','0','-g','0.6','-r',str(SR),'-F',fn+'.wav','-q',SF,fn+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);r,w=wavfile.read(fn+'.wav');return w.astype(float).mean(1)/32768
OUT={}
def pack(name,n,x,L,sr=32000,br=48):
    a=np.abs(x);on=np.argmax(a>a.max()*.02);x=x[max(0,on-60):][:int(L*SR)]
    f=int(.12*SR);
    if len(x)>f*2:x[-f:]*=np.linspace(1,0,f)**1.5
    e=np.sqrt(np.mean(x[:int(.35*SR)]**2));pk=np.abs(x).max();g=min(.16/e,.89/pk);x=x*g
    y=resample_poly(x,sr//100,441);enc=lameenc.Encoder();enc.set_bit_rate(br);enc.set_in_sample_rate(sr);enc.set_channels(1);enc.set_quality(2);enc.silence()
    b=enc.encode((np.clip(y,-1,1)*32767).astype('<i2').tobytes())+enc.flush();OUT.setdefault(name,[]).append([n,base64.b64encode(bytes(b)).decode()])
for k,(pg,N,h,L,v) in I.items():
    ev=[(0,[0xC0,pg])];t=100
    for n in N:ev+= [(t,[0x90,n,v]),(t+int(h*1000),[0x80,n,0])];t+=int(L*1000)+600
    x=ren(ev,'/tmp/sm_'+k)
    for i,n in enumerate(N):s=int((.1+i*(L+.6))*SR);pack(k,n,x[max(0,s-200):s+int((L+.3)*SR)],L,32000,40 if h>3 else 48)
ev=[];t=100
for k,n in D.items():ev+=[(t,[0x99,n,90]),(t+300,[0x89,n,0])];t+=2000
x=ren(ev,'/tmp/sm_dr')
for i,(k,n) in enumerate(D.items()):
    L={'tri':1.4,'cym':1.6}.get(k,.45);s=int((.1+i*2)*SR);pack(k,60,x[s-100:s+int((L+.2)*SR)],L,32000,56)
s=json.dumps(OUT,separators=(',',':'));open('samples.json','w').write(s);print(len(s)//1024,'KB',{k:sum(len(a[1]) for a in v)//1024 for k,v in OUT.items()})
