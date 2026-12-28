import sys;pass
import numpy as np,onnxruntime as o;from PIL import Image
n=sys.argv[1];op=o.SessionOptions();op.intra_op_num_threads=2;s=o.InferenceSession('m/up2.onnx',op);i=s.get_inputs()[0];print(i.shape,i.type)
a=np.asarray(Image.open(n+'.png').convert('RGB').crop((0,0,768,1536) if n=='caes' else (0,0,1536,1536))).astype('f4')/255;H,W=a.shape[:2];O=np.zeros((H*2,W*2,3),'f4');T,p=256,16;P=np.pad(a,((p,p+T),(p,p+T),(0,0)),'reflect')
for y in range(0,H,T):
    for x in range(0,W,T):
        q=P[y:y+T+2*p,x:x+T+2*p].transpose(2,0,1)[None];q=q.astype('f2') if 'float16' in i.type else q;r=s.run(None,{i.name:q})[0][0].transpose(1,2,0).astype('f4');h,w=min(T,H-y)*2,min(T,W-x)*2;O[y*2:y*2+h,x*2:x*2+w]=r[p*2:p*2+h,p*2:p*2+w]
Image.fromarray((O.clip(0,1)*255).astype('u1')).save(n+'2.png')
