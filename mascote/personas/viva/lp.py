import sys;pass
import numpy as np,onnxruntime as o,cv2,time
op=o.SessionOptions();import os;op.intra_op_num_threads=int(os.environ.get('NT','2'))
S={k:o.InferenceSession(f'm/{k}.onnx',op) for k in('feature_extractor','motion_extractor','generator','stitcher')}
def R(p,y,r):
    p,y,r=np.radians([p,y,r]);c,s=np.cos,np.sin
    X=np.array([[1,0,0],[0,c(p),-s(p)],[0,s(p),c(p)]]);Y=np.array([[c(y),0,s(y)],[0,1,0],[-s(y),0,c(y)]]);Z=np.array([[c(r),-s(r),0],[s(r),c(r),0],[0,0,1]]);return (Z@Y@X).T
class Rosto:
    def __init__(s,im):  # RGB 512
        x=cv2.resize(im,(256,256),interpolation=cv2.INTER_AREA).astype('f4').transpose(2,0,1)[None]/255
        s.F=S['feature_extractor'].run(None,{'input':x})[0];p,y,r,s.sc,s.tr,s.ex,s.mp=S['motion_extractor'].run(None,{'input':x});s.p,s.y,s.r=(float(np.ravel(v)[0]) for v in(p,y,r));s.src=s.pt(s.p,s.y,s.r,s.ex)
    def pt(s,p,y,r,e,z=1,tx=0,ty=0):return (s.sc*z*(s.mp@R(p,y,r)+e)+s.tr*[1,1,0]+[tx,ty,0]).astype('f4')
    def gera(s,olho=0,boca=0,sorri=0,px=0,py=0,sob=0,woo=0,p=0,y=0,r=0,z=1,cost=2):
        e=s.ex.copy();a=e[0]
        a[20,1]-=sorri*.01;a[14,1]-=sorri*.02;a[17,1]+=sorri*.0065;a[17,2]+=sorri*.003;a[[13,16],1]-=sorri*.00275;a[[3,7],1]-=sorri*.0035
        a[19,1]+=boca*.001;a[19,2]+=boca*.0001;a[17,1]-=boca*.0001
        a[14,1]+=woo*.001;a[3,1]-=woo*.0005;a[7,1]-=woo*.0005;a[17,2]-=woo*.0005
        a[11,0]+=px*(.0007 if px>0 else .001);a[15,0]+=px*(.001 if px>0 else .0007);a[[11,15],1]-=py*.001;ol=olho-py/2
        a[[11,15],1]-=ol*.001;a[[13,16],1]+=ol*.0003;a[1,1]+=sob*.001;a[2,1]-=sob*.001
        t=s.pt(s.p+p-boca*.05,s.y+y,s.r+r,e,z)
        if cost==1:t=S['stitcher'].run(None,{'source':s.src,'target':t})[0].reshape(1,21,3)
        if cost==2:t=S['stitcher'].run(None,{'source':t,'target':s.src})[0].reshape(1,21,3)
        q=S['generator'].run(None,{'feature_volume':s.F,'source':s.src,'target':t})[0][0].transpose(1,2,0);return (q.clip(0,1)*255).astype('u1')
