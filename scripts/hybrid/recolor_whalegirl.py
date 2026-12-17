import sys, time, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
from glb_io import load, gradient_color

def build_labels(path, S=2048, grow=10):
    pos,fab,uv,dom,idx,tex=load(path)
    fw=np.round(fab[:,3],2)
    hair=fab[:,0]>0.5
    skin=((fw>=0.9)&(fw<=1.9))|(np.abs(fw-0.41)<0.03)
    silk=fab[:,2]>0.5
    knit=fab[:,1]>0.5
    bag=np.isin(dom,['satchel','bow','ribbon','tie'])
    shoes=np.isin(dom,['ankle_l','ankle_r','toe_l','toe_r'])
    # order gives priority (later higher)
    defs=[('shoes',shoes),('bag',bag),('knit',knit),('silk',silk),('skin',skin),('hair',hair)]
    names=[d[0] for d in defs]
    vcls=np.zeros(len(pos),dtype=np.int8)
    for ci,(nm,mv) in enumerate(defs,start=1): vcls[mv]=ci
    tri_cls=vcls[idx].max(axis=1)
    lab=np.zeros((S,S),dtype=np.uint8)
    for ci in range(1,len(defs)+1):
        tri_idx=idx[tri_cls==ci]
        if len(tri_idx)==0: continue
        m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
        for t in tri_idx:
            d.polygon([(float(uv[i,0])*S, float(uv[i,1])*S) for i in t], fill=255)
        lab[np.asarray(m)>0]=ci
    # grow labels into padding
    for step in range(grow):
        for ci in range(1,len(defs)+1):
            m=lab==ci
            if not m.any(): continue
            growm=np.zeros_like(m)
            growm[1:,:]|=m[:-1,:]; growm[:-1,:]|=m[1:,:]; growm[:,1:]|=m[:,:-1]; growm[:,:-1]|=m[:,1:]
            growm[1:,1:]|=m[:-1,:-1]; growm[:-1,:-1]|=m[1:,1:]; growm[1:,:-1]|=m[:-1,1:]; growm[:-1,1:]|=m[1:,:-1]
            fill=(lab==0)&growm
            lab[fill]=ci
    stats={nm:int((lab==ci).sum()) for ci,nm in enumerate(names,start=1)}
    return names,lab,tex,stats

def recolor(tex, lab, names, mode='whale'):
    base=np.asarray(tex.resize((2048,2048),Image.Resampling.LANCZOS)).astype(np.float32)/255.0
    L=0.299*base[...,0]+0.587*base[...,1]+0.114*base[...,2]
    out=base.copy()
    def m(name): return lab==(names.index(name)+1)
    hair=m('hair'); silk=m('silk'); knit=m('knit'); skin=m('skin'); bag=m('bag'); shoes=m('shoes')
    if mode=='whale':
        hair_rgb=gradient_color(L,[(0.05,[0.055,0.10,0.27]),(0.22,[0.11,0.24,0.57]),(0.42,[0.20,0.48,0.86]),(0.62,[0.44,0.80,0.98]),(0.82,[0.70,0.95,1.0])])
        out=np.where(hair[...,None],hair_rgb,out)
        dress=gradient_color(L,[(0.35,[0.52,0.66,0.85]),(0.62,[0.76,0.86,0.95]),(0.82,[0.88,0.93,0.985]),(0.97,[0.95,0.97,0.995])])
        out=np.where(silk[...,None],dress,out)
        navy=gradient_color(L,[(0.10,[0.05,0.08,0.19]),(0.35,[0.085,0.14,0.33]),(0.62,[0.15,0.24,0.46]),(0.85,[0.28,0.42,0.70])])
        out=np.where(knit[...,None],navy,out)
        bag_rgb=gradient_color(L,[(0.1,[0.28,0.36,0.54]),(0.5,[0.66,0.77,0.91]),(0.9,[0.86,0.92,0.985])])
        out=np.where(bag[...,None],bag_rgb,out)
        l3=L[...,None]
        sh=np.where((l3<0.42), np.array([0.06,0.10,0.23],dtype=np.float32)+l3*0.5, np.clip(np.array([0.78,0.85,0.95],dtype=np.float32)*(0.62+l3*0.35),0,1))
        out=np.where(shoes[...,None],sh,out)
        # gentle cool tint on skin: keep natural; maybe slight pale
        sk=out.copy(); out=np.where(skin[...,None], sk*0.5+np.array([0.94,0.97,1.0],dtype=np.float32)*0.5*np.clip(L[...,None]*1.25,0.85,1.05), out)
    return Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))

if __name__=='__main__':
    t0=time.time()
    names,lab,tex,stats=build_labels('mirror/assets/melody-B2SFoUNW.glb')
    print(stats,'t',round(time.time()-t0,1))
    np.save('tools/_tmp/melody-labels.npy',lab)
    out=recolor(tex,lab,names,'whale')
    out.save('tools/_tmp/melody-whale-recolor.jpg',quality=90)
    print('done',round(time.time()-t0,1))
