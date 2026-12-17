import numpy as np, io, json, struct
from PIL import Image
from pathlib import Path

def rgb_to_hsv(a):
    r,g,b=a[...,0],a[...,1],a[...,2]
    mx=a.max(-1); mn=a.min(-1); d=np.maximum(mx-mn,1e-6)
    v=mx; s=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
    h=np.zeros_like(mx)
    m=(mx==r); h[m]=(((g-b)/d)[m]%6)
    m2=(mx==g)&(~m); h[m2]=(((b-r)/d)[m2]+2)
    m3=(mx==b)&(~m)&(~m2); h[m3]=(((r-g)/d)[m3]+4)
    return h/6.0, s, v

def hsv_to_rgb(h,s,v):
    i=np.floor(h*6).astype(int)%6; f=h*6-np.floor(h*6)
    p=v*(1-s); q=v*(1-f*s); t=v*(1-(1-f)*s)
    out=np.zeros(h.shape+(3,),dtype=np.float32)
    for k,(r,g,b) in enumerate([(v,t,p),(q,v,p),(p,v,t),(p,q,v),(t,p,v),(v,p,q)]):
        m=i==k
        out[...,0][m]=r[m]; out[...,1][m]=g[m]; out[...,2][m]=b[m]
    return out

def yellowify(base, mask=None):
    h,s,v=rgb_to_hsv(base)
    # warm peachy skin pixels -> warm banana yellow
    cond=(h>0.005)&(h<0.085)&(s>0.10)&(s<0.62)&(v>0.38)
    if mask is not None: cond &= mask
    nh=np.full_like(h,0.125)
    # slight hue variation: darker shadows warmer (orange-yellow), highlights lemon-yellow
    nh=0.118+ (v-0.6)*0.03
    ns=np.clip(s*1.48+0.12,0.28,0.72)
    nv=np.clip(v*1.015+0.005,0,1)
    out=hsv_to_rgb(nh,ns,nv)
    res=base.copy()
    res[cond]=out[cond]
    return res, cond

if __name__=='__main__':
    # expression map
    im=Image.open('mirror/assets/melody-expression-BXhhCSv7.webp').convert('RGB')
    a=np.asarray(im).astype(np.float32)/255.0
    res,cond=yellowify(a)
    Image.fromarray((np.clip(res,0,1)*255).astype(np.uint8)).save('assets/expression-dounailong.webp',quality=92,method=6)
    Image.fromarray((np.clip(res,0,1)*255).astype(np.uint8)).save('tools/_tmp/expression-dounailong.png')
    print('expr yellow px',int(cond.sum()))
    # base melody texture (2048) limited to skin label
    lab=np.load('tools/_tmp/melody-labels.npy'); skin=(lab==5)
    glb=open('mirror/assets/melody-B2SFoUNW.glb','rb').read()
    jl=struct.unpack('<I',glb[12:16])[0]; j=json.loads(glb[20:20+jl]); bin0=20+jl+8
    bv=j['bufferViews'][j['images'][0]['bufferView']]
    raw=glb[bin0+bv.get('byteOffset',0):bin0+bv.get('byteOffset',0)+bv['byteLength']]
    tex=Image.open(io.BytesIO(raw)).convert('RGB').resize((2048,2048),Image.Resampling.LANCZOS)
    t=np.asarray(tex).astype(np.float32)/255.0
    res2,cond2=yellowify(t, mask=skin)
    # fill yellow slightly into padding of skin label by dilating condition? apply nearest within skin mask label growth already 10px
    Image.fromarray((np.clip(res2,0,1)*255).astype(np.uint8)).save('tools/_tmp/melody-dounai-recolor.jpg',quality=92)
    print('tex yellow px',int(cond2.sum()))
    # quick thumbnails side by side
    preview=Image.new('RGB',(960,480),(30,30,40))
    preview.paste(im.resize((480,480)),(0,0))
    preview.paste(Image.open('tools/_tmp/expression-dounailong.png').resize((480,480)),(480,0))
    preview.save('tools/_tmp/dounai-expr-compare.png')
