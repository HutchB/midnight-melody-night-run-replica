import json,struct,io,time,sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

def load(path):
    data=Path(path).read_bytes(); jl=struct.unpack('<I',data[12:16])[0]; j=json.loads(data[20:20+jl]); bin0=20+jl+8
    bvs=j['bufferViews']; acc=j['accessors']
    def read(ai):
        a=acc[ai]; bv=bvs[a['bufferView']]; off=bin0+bv.get('byteOffset',0)+a.get('byteOffset',0)
        fmt={5126:'f4',5123:'u2',5125:'u4',5121:'u1'}[a['componentType']]
        nc={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
        arr=np.frombuffer(data,dtype='<'+fmt,count=a['count']*nc,offset=off)
        return arr.reshape(-1,nc) if nc>1 else arr
    p=j['meshes'][0]['primitives'][0]
    pos=read(p['attributes']['POSITION']); fab=read(p['attributes']['_FABRIC']); uv=read(p['attributes']['TEXCOORD_0']); jn=read(p['attributes']['JOINTS_0']); wt=read(p['attributes']['WEIGHTS_0']); idx=read(p['indices']).reshape(-1,3)
    joints=[j['nodes'][i]['name'] for i in j['skins'][0]['joints']]
    dom=np.array([joints[i] for i in jn[np.arange(len(jn)),np.argmax(wt,axis=1)]])
    img_bv=j['bufferViews'][j['images'][0]['bufferView']]; raw=data[bin0+img_bv.get('byteOffset',0):bin0+img_bv.get('byteOffset',0)+img_bv['byteLength']]
    tex=Image.open(io.BytesIO(raw)).convert('RGB')
    return pos,fab,uv,dom,idx,tex

def build_masks(path):
    pos,fab,uv,dom,idx,tex=load(path); S=2048
    fw=np.round(fab[:,3],2)
    hair=fab[:,0]>0.5
    skin=((fw>=0.9)&(fw<=1.9))|(np.abs(fw-0.41)<0.03)
    silk=fab[:,2]>0.5
    knit=fab[:,1]>0.5
    bag=np.isin(dom,['satchel','bow','ribbon','tie'])
    shoes=np.isin(dom,['ankle_l','ankle_r','toe_l','toe_r'])
    # priority classes per triangle
    names=['hair','skin','silk','knit','bag','shoes']
    vcls=np.zeros(len(pos),dtype=np.int8)
    for ci,(nm,mv) in enumerate((('shoes',shoes),('bag',bag),('knit',knit),('silk',silk),('skin',skin),('hair',hair)),start=1):
        vcls[mv]=ci
    H=len(names)
    masks=np.zeros((H,S,S),dtype=bool)
    t0=time.time()
    # group triangles by class (majority vote)
    tc=np.zeros(len(idx),dtype=np.int8)
    for k in range(3):
        # highest priority (later class higher)
        pass
    # take max class among verts
    tri_cls=vcls[idx].max(axis=1)
    for ci in range(1,H+1):
        tri_idx=idx[tri_cls==ci]
        if len(tri_idx)==0: continue
        m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
        for t in tri_idx:
            pts=[(float(uv[i,0])*S, float(uv[i,1])*S) for i in t]
            d.polygon(pts, fill=255)
        arr=np.asarray(m)>0
        masks[ci-1]=arr
        print('class',names[ci-1],'tris',len(tri_idx),'px',int(arr.sum()),'time',round(time.time()-t0,1))
    return names,masks,tex

def hsv(arr):
    r,g,b=arr[...,0],arr[...,1],arr[...,2]
    mx=arr.max(-1); mn=arr.min(-1); v=mx; s=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-5),0)
    d=np.maximum(mx-mn,1e-5); h=np.zeros_like(mx)
    m=(mx==r); h[m]=((g-b)[m]/d[m])%6
    m=(mx==g)&(mx!=r); h[m]=((b-r)[m]/d[m])+2
    m=(mx==b)&(mx!=r)&(mx!=g); h[m]=((r-g)[m]/d[m])+4
    return h*60,s,v

def lerp(a,b,t): return a*(1-t)+b*t

def gradient_color(L, stops):
    # stops list (pos, rgb[0..1])
    out=np.zeros(L.shape+(3,),dtype=np.float32)
    for i in range(len(stops)-1):
        p0,c0=stops[i]; p1,c1=stops[i+1]
        t=np.clip((L-p0)/max(1e-5,p1-p0),0,1)
        seg=(L>=p0)&(L<=p1)
        c=lerp(np.array(c0,dtype=np.float32),np.array(c1,dtype=np.float32),t[...,None])
        out=np.where(seg[...,None],c,out)
    out=np.where((L<stops[0][0])[...,None],np.array(stops[0][1],dtype=np.float32),out)
    out=np.where((L>stops[-1][0])[...,None],np.array(stops[-1][1],dtype=np.float32),out)
    return out

def recolor_melody(tex, masks, names, mode='whale'):
    base=np.asarray(tex.resize((2048,2048),Image.Resampling.LANCZOS)).astype(np.float32)/255.0
    L=0.299*base[...,0]+0.587*base[...,1]+0.114*base[...,2]
    out=base.copy()
    def m(name):
        i=names.index(name); mm=Image.fromarray((masks[i]*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))
        return np.asarray(mm)>0
    hair=m('hair'); silk=m('silk'); knit=m('knit'); skin=m('skin'); bag=m('bag'); shoes=m('shoes')
    if mode=='whale':
        hair_rgb=gradient_color(L,[(0.05,[0.06,0.11,0.28]),(0.22,[0.12,0.25,0.58]),(0.42,[0.22,0.50,0.86]),(0.62,[0.48,0.82,0.98]),(0.82,[0.72,0.95,1.0])])
        # preserve some strand contrast: blend luminance detail
        out=np.where(hair[...,None],hair_rgb,out)
        dress=gradient_color(L,[(0.35,[0.72,0.82,0.94]),(0.72,[0.93,0.96,0.99]),(0.95,[0.99,1.0,1.0])])
        out=np.where(silk[...,None],dress,out)
        navy=gradient_color(L,[(0.10,[0.055,0.085,0.20]),(0.35,[0.09,0.15,0.34]),(0.62,[0.16,0.25,0.47]),(0.85,[0.30,0.44,0.72])])
        out=np.where(knit[...,None],navy,out)
        bag_rgb=gradient_color(L,[(0.1,[0.35,0.42,0.58]),(0.5,[0.72,0.80,0.92]),(0.9,[0.96,0.98,1.0])])
        out=np.where(bag[...,None],bag_rgb,out)
        # shoes: dark parts navy, light parts white
        sh=np.where((L<0.45)[...,None], np.array([0.07,0.11,0.24],dtype=np.float32)+L[...,None]*0.4, np.array([0.94,0.97,1.0],dtype=np.float32)*np.clip(0.75+L[...,None]*0.35,0,1))
        out=np.where(shoes[...,None],sh,out)
    return Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))

if __name__=='__main__':
    names,masks,tex=build_masks('mirror/assets/melody-B2SFoUNW.glb')
    np.savez_compressed('tools/_tmp/melody-masks.npz', masks=masks)
    out=recolor_melody(tex,masks,names,'whale')
    out.save('tools/_tmp/melody-whale-recolor.jpg',quality=90)
    print('saved')
