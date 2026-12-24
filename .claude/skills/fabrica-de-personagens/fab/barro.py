"""barro: esculpir com formas que se fundem (SDF), pele e pesos saem da própria forma."""
import numpy as np
from skimage.measure import marching_cubes
V=lambda *a:np.array(a,float)
def ov(p,c,r,rot=None):
    q=p-V(*c)
    if rot is not None:q=q@rot
    r=V(*r);k0=np.linalg.norm(q/r,axis=1);k1=np.linalg.norm(q/(r*r),axis=1)
    return np.where(k1<1e-6,-r.min(),k0*(k0-1)/np.maximum(k1,1e-6))
def cone(p,a,b,r1,r2):
    a,b=V(*a),V(*b);ab=b-a;h=np.clip(((p-a)@ab)/(ab@ab),0,1)
    h2=h*h*(3-2*h)*.35+h*.65
    return np.linalg.norm(p-a-h[:,None]*ab,axis=1)-(r1+(r2-r1)*h2)
def smin(a,b,k):
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*h*k/6
def smax(a,b,k):return -smin(-a,-b,k)
def junta(ds,k):
    d=ds[0]
    for e in ds[1:]:d=smin(d,e,k)
    return d
def grad(f,p,e=.004):
    g=np.zeros_like(p)
    for i in range(3):
        o=np.zeros(3);o[i]=e;g[:,i]=f(p+o)-f(p-o)
    return g/np.maximum(np.linalg.norm(g,axis=1),1e-9)[:,None]
def malha(f,lo,hi,h):
    lo,hi=V(*lo),V(*hi);n=np.ceil((hi-lo)/h).astype(int)+1
    ax=[lo[i]+np.arange(n[i])*h for i in range(3)]
    g=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3)
    d=np.concatenate([f(g[i:i+400000]) for i in range(0,len(g),400000)]).reshape(n)
    v,t,_,_=marching_cubes(d,0,spacing=(h,)*3);v=v+lo
    for _ in range(3):
        n_=grad(f,v);v=v-n_*np.clip(f(v),-h,h)[:,None]
    n_=grad(f,v);t=t[:,::-1] if np.einsum('ij,ij->i',np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]),n_[t[:,0]]).mean()<0 else t
    return v,n_,t.astype(np.uint32)
def tubo(pts,raios,lados=14,tampa=True):
    """varre um círculo por uma curva"""
    P=np.array(pts,float);n=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]
    u=np.cross(T[0],[0,0,1.]);u=u/np.linalg.norm(u) if np.linalg.norm(u)>.1 else np.array([1.,0,0])
    v,nn,anel=[],[],[]
    for i in range(n):
        u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u);w=np.cross(T[i],u)
        for k in range(lados):
            a=2*np.pi*k/lados;d=np.cos(a)*u+np.sin(a)*w;v.append(P[i]+d*raios[i]);nn.append(d);anel.append(i)
    t=[]
    for i in range(n-1):
        for k in range(lados):
            a,b=i*lados+k,i*lados+(k+1)%lados;c,d=a+lados,b+lados;t+=[[a,b,c],[b,d,c]]
    if tampa:
        for i,s in((0,-1),(n-1,1)):
            c=len(v);v.append(P[i]+T[i]*s*raios[i]*.5);nn.append(T[i]*s);anel.append(i)
            for k in range(lados):
                a,b=i*lados+k,i*lados+(k+1)%lados;t.append([c,b,a] if s<0 else [c,a,b])
    return np.array(v),np.array(nn),np.array(t,np.uint32),np.array(anel)
def lin(hexa):
    c=np.array([int(hexa[i:i+2],16)/255 for i in(1,3,5)]);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def passo(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
