import numpy as np
from PIL import Image
import colorsys
im=Image.open('mirror/assets/melody-expression-BXhhCSv7.webp').convert('RGB')
a=np.asarray(im).astype(np.float32)/255.0
H,W,_=a.shape
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# eye ellipses (expression map 960x960)
centers=[(277,445,86,84),(684,445,86,84)]
mask=np.zeros((H,W),dtype=bool)
for cx,cy,rx,ry in centers:
    mask |= ((xx-cx)/rx)**2+((yy-cy)/ry)**2 <= 1.0
# convert to hsv vectorized
r,g,b=a[...,0],a[...,1],a[...,2]
mx=a.max(-1); mn=a.min(-1); d=np.maximum(mx-mn,1e-6)
v=mx; s=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
h=np.zeros_like(mx)
m=(mx==r); h[m]=(((g-b)/d)[m]%6)
m2=(mx==g)&(~m); h[m2]=(((b-r)/d)[m2]+2)
m3=(mx==b)&(~m)&(~m2); h[m3]=(((r-g)/d)[m3]+4)
h=h/6.0
# brown/orange iris pixels: hue .02-.16, sat>0.22, val>0.10
iris = mask & (h>0.035)&(h<0.15)&(s>0.38)&(v>0.14)
print('iris px',int(iris.sum()))
# map luminance to blue gradient
lum=0.299*r+0.587*g+0.114*b
# normalize via v*..., create blue
out=a.copy()
# deep blue shadow -> royal -> cyan highlight based on luminance
t=np.clip((lum-0.12)/0.55,0,1)
c0=np.array([0.045,0.11,0.30]); c1=np.array([0.11,0.32,0.72]); c2=np.array([0.30,0.68,0.98]); c3=np.array([0.62,0.90,1.0])
col=np.where((t<0.4)[...,None], c0+(c1-c0)*(t/0.4)[...,None],
     np.where((t<0.75)[...,None], c1+(c2-c1)*((t-0.4)/0.35)[...,None], c2+(c3-c2)*((t-0.75)/0.25)[...,None]))
out[iris]=col[iris]
# slightly brighten sclera/eye area? keep
res=Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
res.save('assets/expression-whalegirl.webp',quality=92,method=6)
res.save('tools/_tmp/expression-whalegirl.png')
print('saved')
