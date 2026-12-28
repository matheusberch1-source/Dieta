from vivo import *
N_=o.InferenceSession('../rec/m/isnet.onnx',op);IN=N_.get_inputs()[0].name;pi=np.pi;sn=np.sin
def alfa(im):
    x=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_LINEAR).astype('f4')/255;a=N_.run(None,{IN:((x-.5)).transpose(2,0,1)[None]})[0].squeeze();a=(a-a.min())/(a.max()-a.min()+1e-6);return cv2.resize(a,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_LINEAR)
OBJ={k:cv2.imread(f'../rig/obj/{k}.png',cv2.IMREAD_UNCHANGED).astype('f4')[...,[2,1,0,3]] for k in('maca0','maca1','maca2','maca3')}
def cola(im,ob,x,y,l,an=0):
    k=l/ob.shape[1];c,s=np.cos(an)*k,sn(an)*k;w=ob.shape[1]/2;h=ob.shape[0]/2;M=np.float32([[c,-s,x-c*w+s*h],[s,c,y-s*w-c*h]]);p=ob.copy();p[...,:3]*=p[...,3:]/255;q=cv2.warpAffine(p,M,(im.shape[1],im.shape[0]),flags=cv2.INTER_AREA);a=q[...,3:]/255;im[:]=im*(1-a)+q[...,:3]*a
g=lambda t,c,w:np.exp(-((t-c)/w)**2)
pk=lambda t,*c:sum(g(t,x,.085) for x in c)
def cena(n,q,t):
    f=n[:-1];i=int(n[-1]);R={};W=2*pi/2.5;C=dict(resp=sn(t*W),rabo=.16*sn(t*W))
    if q=='triste':R=dict(olho=8+34*min(1,pk(t,1.3)),y=-5+7*sn(t*W),p=5+3*sn(t*W),r=2*sn(t*W),py=-3);C.update(resp=.8*sn(t*W),bal=1.6*sn(t*W),rabo=.05*sn(t*W),sobe=-1.5+1.2*sn(t*W))
    if q=='vivo':R=dict(olho=44*min(1,pk(t,.5,2.0)),y=-13*sn(t*W+.4),p=3*sn(t*2*W),r=5*sn(t*W),sorri=.7+.5*sn(t*W),sob=5*g(t,1.4,.3));C.update(bal=2.4*sn(t*W),rabo=(.26*sn(t*4*W) if f[0]=='c' else .18*sn(t*W)))
    if q=='forte':R=dict(olho=44*min(1,pk(t,.4,1.9)),y=11*sn(t*W),p=-4+4*sn(t*W+1),r=-3*sn(t*W),sorri=1.0,sob=6*g(t,1.3,.25));C.update(resp=1.5*sn(t*W),bal=1.8*sn(t*W+.6),sobe=1.5*sn(t*W),rabo=(.24*sn(t*4*W) if f[0]=='c' else .18*sn(t*W)))
    if q=='come':
        B=(.95,1.75,2.55);ab=sum(g(t,b-.13,.12) for b in B);mo=sum(g(t,b+.02,.10) for b in B);ma=sum((sn((t-b)*2*pi*4)*.5+.5)*(b+.16<t<b+.62) for b in B)+(sn((t-2.7)*2*pi*4)*.5+.5)*(3.0<t<3.4);k=sv(t/.6);nb=sum(t>b+.02 for b in B);fim=sv((t-2.62)/.25)
        R=dict(olho=44*min(1,pk(t,1.35,2.15)+sv((t-2.9)/.2)*(1-sv((t-3.7)/.2))*.9),y=6*k*(1-fim),p=5*ab*0-4*ab+7*mo+3*ma,boca=-62*ab-30*ma,py=-6*k*(1-fim),sorri=.9*sv((t-3.1)/.3));C.update(incl=2.5*k*(1-fim)+3*mo,sobe=-2.2*mo-1.0*ma,rabo=.28*sn(t*13),bal=0)
        def ex(im,s):
            if fim>=1:return
            mx,my=s.m;x=mx+34*(1-k)+5-3*mo+9*(1-min(1,ab+mo))*k;y=my+20+58*(1-k)+4*(1-min(1,ab+mo))-3*ab;cola(im,OBJ[f'maca{min(3,nb)}'],(x-s.ox)*s.e,(y-s.oy)*s.e,50*s.e*(1-.6*fim),-.12+.1*mo)
        C['extra']=ex
    return R,C
ROT=[(n+'0','triste',2.5) for n in('cao','cadela','pantero','pantera')]+[('cao1','vivo',2.5),('cadela1','vivo',2.5),('pantero1','vivo',2.5),('pantera1','vivo',2.5)]+[(n+'2','forte',2.5) for n in('cao','cadela','pantero','pantera')]
FPS=12
def tudo(L,pasta):
    os.makedirs(pasta,exist_ok=True);A=None
    for n,q,k in L:
        a=f'{pasta}/{n}_{q}_{k:03d}.png'
        if os.path.exists(a):continue
        if not A or A[0]!=n:A=(n,Fig(n))
        r,c=cena(n,q,k/FPS);im=A[1].quadro(r,**c);al=np.clip((alfa(im)-.12)/.76,0,1);A_=np.maximum(al,.2)[...,None];im=np.where((al<.98)[...,None],np.clip((im-A[1].bg*(1-A_))/A_,0,255),im).astype('u1');Image.fromarray(np.dstack([im,(al*255).astype('u1')])).save('t%d.png'%os.getpid());os.rename('t%d.png'%os.getpid(),a)
if __name__=='__main__':
    me,nn=int(sys.argv[1]),int(sys.argv[2]);ks=eval(sys.argv[3]) if len(sys.argv)>3 else None;L=[(n,q,k) for n,q,d in ROT for k in range(round(d*FPS)) if not ks or k in ks or (q=='come' and k in(9,10,11,12,16,22))];tudo(L[len(L)*me//nn:len(L)*(me+1)//nn],'f')
