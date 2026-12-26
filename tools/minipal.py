import json,base64,io,sys
from PIL import Image
p="assets/mini.json";d=json.load(open(p))
for k,v in d.items():
    im=Image.open(io.BytesIO(base64.b64decode(v))).convert("RGB").quantize(56,dither=0);b=io.BytesIO();im.save(b,"PNG",optimize=True);d[k]=base64.b64encode(b.getvalue()).decode()
json.dump(d,open(p,"w"));print(sum(map(len,d.values())))
