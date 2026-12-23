import numpy as np,glob,subprocess,re,json,base64,sys
from scipy.io import wavfile
from scipy.signal import spectrogram
from concurrent.futures import ThreadPoolExecutor
def one(f):
    e=subprocess.run(['ffmpeg','-nostats','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1];LRA=re.findall(r'LRA:\s+([\d.]+) LU',e)[-1];tp=re.findall(r'Peak:\s+(-?[\d.]+)',e)[-1]
    r,w=wavfile.read(f);x=w.astype(float).mean(1)/32768;F,T,S=spectrogram(x,r,nperseg=2048,noverlap=1024);p=S.sum(1);b=[p[(F>=a)&(F<c)].sum() for a,c in((30,150),(150,500),(500,2000),(2000,5000),(5000,16000))];b=np.array(b)/sum(b)
    c=(w[:,0]-w[:,1]).astype(float).std()/((w[:,0]+w[:,1]).astype(float).std()+1e-9)
    q=[20*np.log10(np.sqrt(np.mean(x[i:i+3*r]**2))+1e-6) for i in range(0,len(x)-3*r,3*r)]
    return f"{f[10:-4]:9s} LUFS {I} LRA {LRA} TP {tp} 저/중저/중/중고/고 {' '.join('%2d'%round(v*100) for v in b)} 좌우 {c:.2f} 조용한곳 {min(q[1:-1]):.0f} 큰곳 {max(q):.0f}"
with ThreadPoolExecutor(4) as ex:
    for l in ex.map(one,sorted(glob.glob('/tmp/song_*.wav'))):print(l)
