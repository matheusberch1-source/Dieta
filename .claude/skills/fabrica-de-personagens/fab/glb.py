import numpy as np,json,struct
def grava(arq,ossos,pecas,extra):
    B=bytearray();bv=[];ac=[]
    def add(a,ct,ty,tgt=None,mm=False):
        while len(B)%4:B.append(0)
        o=len(B);B.extend(a.tobytes());v=dict(buffer=0,byteOffset=o,byteLength=a.nbytes)
        if tgt:v['target']=tgt
        bv.append(v);d=dict(bufferView=len(bv)-1,componentType=ct,count=len(a),type=ty)
        if mm:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
        ac.append(d);return len(ac)-1
    nomes=[o[0] for o in ossos];pos={o[0]:o[2] for o in ossos}
    nodes=[dict(name=n,translation=(p-(pos[pai] if pai else 0)).tolist()) for n,pai,p in ossos]
    for i,(n,pai,p) in enumerate(ossos):
        if pai:nodes[nomes.index(pai)].setdefault('children',[]).append(i)
    ibm=np.array([np.array([1,0,0,0,0,1,0,0,0,0,1,0,-p[0],-p[1],-p[2],1],np.float32) for _,_,p in ossos],np.float32)
    ib=add(ibm,5126,'MAT4');mats=[];meshes=[];raiz=[0]
    for q in pecas:
        w=q['w']/np.maximum(q['w'].sum(1),1e-9)[:,None];j=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,j,1);ww[ww<.015]=0;ww/=ww.sum(1)[:,None];j=np.where(ww>0,j,0)
        at=dict(POSITION=add(q['v'].astype(np.float32),5126,'VEC3',34962,True),NORMAL=add(q['n'].astype(np.float32),5126,'VEC3',34962),
          COLOR_0=add(np.c_[q['c'],np.ones(len(q['c']))].astype(np.float32),5126,'VEC4',34962),JOINTS_0=add(j.astype(np.uint8),5121,'VEC4',34962),WEIGHTS_0=add(ww.astype(np.float32),5126,'VEC4',34962))
        if q['mat'] not in [m['name'] for m in mats]:mats.append(dict(name=q['mat'],pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.6)));meshes.append(dict(name=q['mat'],primitives=[]))
        k=[m['name'] for m in mats].index(q['mat']);meshes[k]['primitives'].append(dict(attributes=at,indices=add(q['t'].ravel().astype(np.uint32),5125,'SCALAR',34963),material=k,extras=dict(alvo=int(q['alvo']))))
    for k,m in enumerate(meshes):raiz.append(len(nodes));nodes.append(dict(name='m_'+m['name'],mesh=k,skin=0))
    g=dict(asset=dict(version='2.0',generator='fabrica de personagens'),scene=0,scenes=[dict(nodes=raiz,extras=extra)],nodes=nodes,meshes=meshes,materials=mats,skins=[dict(joints=list(range(len(ossos))),inverseBindMatrices=ib,skeleton=0)],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(B))])
    js=json.dumps(g,separators=(',',':')).encode();js+=b' '*(-len(js)%4);B+=b'\0'*(-len(B)%4)
    open(arq,'wb').write(struct.pack('<III',0x46546C67,2,28+len(js)+len(B))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(B),0x004E4942)+bytes(B))
