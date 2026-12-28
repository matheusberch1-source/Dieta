import sys,json,base64,io;sys.path.insert(0,'py')
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from spec import SPEC
def poli(w,h,p,f=.8):
    k=4;m=Image.new('L',(w*k,h*k));ImageDraw.Draw(m).polygon([(x*k,y*k) for x,y in p],fill=255);return np.asarray(m.resize((w,h),Image.BOX).filter(ImageFilter.GaussianBlur(f))).astype('f4')/255
def enche(c,ok,alvo):
    """preenche alvo com a cor de fora, com um pouco de pelo"""
    i=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);v=c[i[0],i[1]];s=v.copy()
    for z in range(3):s[...,z]=cv2.GaussianBlur(v[...,z],(0,0),4)
    r=np.random.default_rng(3).normal(0,1,c.shape[:2]).astype('f4');r=cv2.GaussianBlur(r,(0,0),sigmaX=.7,sigmaY=3)*14;return np.where(alvo[...,None],np.clip(s+r[...,None],0,255),c)
def monta(n):
    s=SPEC[n];a=np.asarray(Image.open(f'recortes/{n}_l.png')).astype('f4');h,w=a.shape[:2];c,A=a[...,:3],a[...,3]/255;yy,xx=np.mgrid[:h,:w];M={k:poli(w,h,s[k]) for k in s['ordem']};L={}
    for k in s['ordem']:
        m=M[k].copy();cc=c.copy();al=A*m
        if k=='corpo':
            falta=(poli(w,h,s['cabeca'],0)>.3)|(A<.95);dentro=M[k]>.02;ok=(~falta)&dentro
            ok&=yy>s['pescoco'][1]-8;cc=enche(c,ok,dentro&~ok);al=m
            if 'fora' in s: al=al*(1-poli(w,h,s['fora']))
        if k=='cabeca':
            or_=np.maximum(M['orelhaE'],M['orelhaD'])>.25;dentro=(M[k]>.02);bur=or_&dentro;cc=enche(c,dentro&~or_&(A>.95),bur)
            # por baixo da orelha só um pouco de cabeça, até uma curva
            fx,fy,frx,fry=s['face'];d=((xx-fx)/frx)**2+((yy-fy)/fry)**2;al=al*np.where(or_|(np.maximum(cv2.dilate(M['orelhaE'],np.ones((7,7))),cv2.dilate(M['orelhaD'],np.ones((7,7))))<.2),1,np.clip((1.0-d)*9,0,1));al=np.where(bur,np.clip((1.0-d)*9,0,1)*m,al)
            al=al*np.where((xx>222)&(yy<66),np.clip(1.6-(((xx-198)/50)**2+((yy-78)/60)**2)*2.0,0,1)**.5*1.0,1).clip(0,1)
            # boca por dentro
            q=np.asarray(s['queixo'],'f4');ce=q.mean(0);b=poli(w,h,[tuple(ce+(p-ce)*[.86,.80]) for p in q],1.2);bx,by=s['boca'];t=np.clip((yy-by+4)/22,0,1)[...,None];dark=np.array([70,16,18.])*(1-t)+np.array([120,34,34.])*t
            lg=np.clip((1.05-((xx-bx-2)/(17))**2-((yy-by-13)/8.)**2)*3,0,1)[...,None];dark=dark*(1-lg)+(np.array([232,104,104.])-t*30)*lg;cc=cc*(1-b[...,None])+dark*b[...,None]
        if k in('frenteE','frenteD','trasE','trasD','rabo'):
            j=np.asarray(s['cadeias'][k],'f4');u=j[1]-j[0];u/=np.hypot(*u);z=(xx-j[0][0])*u[0]+(yy-j[0][1])*u[1];r={'rabo':(-6,12),'trasD':(-4,4)}.get(k,(-4,34));al=al*np.clip((z-r[0])/(r[1]-r[0]),0,1)
        if k=='queixo':al=al*np.clip((xx-q[:,0].min())/9,0,1)
        # cor por baixo do transparente, para não escurecer a borda
        ok=al>.6;i=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);cc=np.where((al>.02)[...,None],cc,cc[i[0],i[1]])
        ys,xs=np.where(al>.01);b=(max(0,xs.min()-2),max(0,ys.min()-2),min(w,xs.max()+3),min(h,ys.max()+3));L[k]=(b,np.dstack([cc,al*255])[b[1]:b[3],b[0]:b[2]].clip(0,255).astype('u1'))
    # atlas em prateleiras
    W=512;x=y=l=2;P={}
    for k in sorted(L,key=lambda k:-L[k][1].shape[0]):
        H,Q=L[k][1].shape[:2]
        if x+Q+2>W:x=2;y+=l+2;l=0
        P[k]=(x,y);x+=Q+2;l=max(l,H)
    Ht=(y+l+2+7)//8*8;at=np.zeros((Ht,W,4),'u1')
    for k,(px,py) in P.items():
        q=L[k][1];at[py:py+q.shape[0],px:px+q.shape[1]]=q
    im=Image.fromarray(at,'RGBA');im.save(f'{n}_at.png');b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6,alpha_quality=92,exact=False)
    cx,cy=0,0
    d={k:v for k,v in s.items() if k in('cadeias','olhos','nariz','boca','cantoBoca','pescoco','quadril','peito','face','pele','topo')}
    d.update(gemea=s.get('gemea',1),w=w,h=h,aw=W,ah=Ht,pecas=[[k,*map(int,L[k][0]),*P[k]] for k in s['ordem']],s='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode());print(n,W,Ht,len(b.getvalue()));return d
if __name__=='__main__':
    o={n:monta(n) for n in SPEC};open('rig_arte.js','w').write('self.RIG_ARTE='+json.dumps(o,separators=(',',':'),default=float)+';')
