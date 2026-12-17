import sys, time, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
from glb_io import load, gradient_color

PATH='mirror/assets/blue-rose-CBKbfkJM.glb'
S=2048
def build_labels(path, grow=9):
    pos,fab,uv,dom,idx,tex=load(path)
    w=np.round(fab[:,3],2)
    hair=fab[:,0]>0.5
    skin=np.isin(w,[1.0,1.5,1.75]) | ((w==0.0)&(fab[:,0]<0.5)&(np.round(fab[:,2],1)==0)&(np.round(fab[:,1],1)==0))
    scarf=(w==0.0)&(fab[:,0]<0.5)&(np.round(fab[:,1],1)>=0.7)
    coat=(w==0.0)&(fab[:,0]<0.5)&(np.round(fab[:,2],1)==1)
    jeans=w==-1.0
    shoes=w==-2.0
    bobble=w==0.41
    remove=np.isin(w,[2.0,-4.0,-3.0])
    defs=[('bobble',bobble),('shoes',shoes),('jeans',jeans),('coat',coat),('scarf',scarf),('skin',skin),('hair',hair)]
    names=[d[0] for d in defs]
    vcls=np.zeros(len(pos),dtype=np.int8)
    for ci,(nm,mv) in enumerate(defs,start=1): vcls[mv]=ci
    # triangles: majority/priority class excluding remove
    tri_cls=vcls[idx].max(axis=1)
    tri_remove=remove[idx].all(axis=1) | (remove[idx].sum(axis=1)>=2)
    tri_cls[tri_remove]=0
    lab=np.zeros((S,S),dtype=np.uint8)
    for ci in range(1,len(defs)+1):
        tri_idx=idx[tri_cls==ci]
        if len(tri_idx)==0: continue
        m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
        for t in tri_idx:
            d.polygon([(float(uv[i,0])*S, float(uv[i,1])*S) for i in t], fill=255)
        lab[np.asarray(m)>0]=ci
    for step in range(grow):
        for ci in range(1,len(defs)+1):
            m=lab==ci
            if not m.any(): continue
            g=np.zeros_like(m)
            g[1:,:]|=m[:-1,:]; g[:-1,:]|=m[1:,:]; g[:,1:]|=m[:,:-1]; g[:,:-1]|=m[:,1:]
            g[1:,1:]|=m[:-1,:-1]; g[:-1,:-1]|=m[1:,1:]; g[1:,:-1]|=m[:-1,1:]; g[:-1,1:]|=m[1:,:-1]
            lab[(lab==0)&g]=ci
    stats={nm:int((lab==ci).sum()) for ci,nm in enumerate(names,start=1)}
    return names,lab,tex,stats

def recolor(tex, lab, names):
    base=np.asarray(tex.resize((S,S),Image.Resampling.LANCZOS)).astype(np.float32)/255.0
    L=0.299*base[...,0]+0.587*base[...,1]+0.114*base[...,2]
    mx=base.max(-1); mn=base.min(-1); sat=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
    out=base.copy()
    def m(name): return lab==(names.index(name)+1)
    hair=m('hair'); scarf=m('scarf'); coat=m('coat'); skin=m('skin'); jeans=m('jeans'); shoes=m('shoes'); bobble=m('bobble')
    # hair: dark espresso bob-like sheen
    hair_rgb=gradient_color(L,[(0.02,[0.028,0.022,0.022]),(0.12,[0.065,0.048,0.042]),(0.26,[0.12,0.085,0.070]),(0.45,[0.23,0.165,0.135]),(0.70,[0.38,0.29,0.245])])
    out=np.where(hair[...,None],hair_rgb,out)
    # red scarf
    scarf_rgb=gradient_color(L,[(0.05,[0.30,0.035,0.045]),(0.25,[0.62,0.06,0.085]),(0.5,[0.82,0.11,0.13]),(0.78,[0.95,0.27,0.24]),(0.95,[1.0,0.48,0.38])])
    # keep very bright white bits (if any) untouched: use sat to detect
    keep_white=(sat<0.12)&(mx>0.70)
    sc=out.copy(); sc=np.where(keep_white[...,None],base,scarf_rgb)
    out=np.where(scarf[...,None],sc,out)
    # coat: charcoal black knit; preserve white inner top (low sat high value)
    coat_rgb=gradient_color(L,[(0.04,[0.045,0.047,0.055]),(0.20,[0.085,0.09,0.105]),(0.42,[0.15,0.16,0.185]),(0.68,[0.25,0.265,0.30]),(0.9,[0.38,0.40,0.45])])
    cc=np.where(keep_white[...,None], np.clip(base*1.03,0,1), coat_rgb)
    out=np.where(coat[...,None],cc,out)
    # jeans -> charcoal trousers, keep bright stitching/buckle accents
    jeans_rgb=gradient_color(L,[(0.03,[0.045,0.047,0.055]),(0.20,[0.075,0.08,0.095]),(0.42,[0.13,0.14,0.165]),(0.70,[0.22,0.235,0.27])])
    jj=np.where((sat<0.25)&(mx>0.6)[...,None] if False else (((sat<0.25)&(mx>0.6))[...,None]), np.clip(base*0.95,0,1), jeans_rgb)
    out=np.where(jeans[...,None],jj,out)
    # shoes -> black sneakers with white sole/laces
    l3=L[...,None]
    sh=np.where(l3<0.52, np.array([0.045,0.048,0.058],dtype=np.float32)+l3*0.55, np.clip(np.array([0.80,0.82,0.85],dtype=np.float32)*(0.72+l3*0.30),0,1))
    out=np.where(shoes[...,None],sh,out)
    # bobble/belt -> warm gold
    bg=gradient_color(L,[(0.1,[0.22,0.15,0.06]),(0.45,[0.55,0.40,0.16]),(0.75,[0.82,0.67,0.34]),(0.95,[0.95,0.85,0.55])])
    out=np.where(bobble[...,None],bg,out)
    return Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))

if __name__=='__main__':
    t0=time.time()
    names,lab,tex,stats=build_labels(PATH)
    print(stats,'t',round(time.time()-t0,1))
    np.save('tools/_tmp/bluerose-labels.npy',lab)
    out=recolor(tex,lab,names)
    out.save('tools/_tmp/bluerose-doubao-recolor.jpg',quality=90)
    print('done',round(time.time()-t0,1))
