# corpo esculpido por fórmula: cada parte tem um osso; a união é suave
import numpy as np
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
V=lambda *a:np.array(a,float)
H=V(0,0,-.075) # desce a cabeça: pescoço curto
def cone(p,a,b,ra,rb):
    ba=b-a;t=np.clip(((p-a)@ba)/(ba@ba),0,1);return np.linalg.norm(p-a-t[:,None]*ba,axis=1)-(ra+(rb-ra)*t)
def elip(p,c,r,rx=0):
    q=p-c
    if rx:c_,s=np.cos(rx),np.sin(rx);q=np.stack([q[:,0],q[:,1]*c_+q[:,2]*s,-q[:,1]*s+q[:,2]*c_],1)
    k=np.linalg.norm(q/r,axis=1);k2=np.linalg.norm(q/(r*r),axis=1)+1e-9;return k*(k-1)/k2
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
# osso: (pai, origem)
def ossos(c):
    o=c['ombro'];d={'raiz':(None,V(0,0,.62)),'espinha':('raiz',V(0,0,.74)),'peito':('espinha',V(0,0,.98)),'pescoco':('peito',V(0,.0,1.24)),'cabeca':('pescoco',V(0,-.02,1.36)+H),'queixo':('cabeca',V(0,-.12,1.53)+H)}
    for s,n in((1,'E'),(-1,'D')):
        d['braco'+n]=('peito',V(s*o,.0,1.15));d['ante'+n]=('braco'+n,V(s*(o+.135),.02,.91));d['mao'+n]=('ante'+n,V(s*(o+.20),-.03,.68))
        d['coxa'+n]=('raiz',V(s*.13,0,.60));d['canela'+n]=('coxa'+n,V(s*.155,-.03,.34));d['pe'+n]=('canela'+n,V(s*.16,.03,.10))
        d['orelha'+n]=('cabeca',V(s*.19,.02,1.90)+H);d['orelhb'+n]=('orelha'+n,V(s*.35,-.03,1.90)+H)
    d['rabo0']=('raiz',V(0,.15,.62));d['rabo1']=('rabo0',V(0,.32,.66));d['rabo2']=('rabo1',V(0,.44,.80));d['rabo3']=('rabo2',V(0,.46,.96));return d
CORPO=[dict(ombro=.175,peito=(.150,.115,.20),barriga=(.078,.066,.17),quadril=(.112,.092,.09),braco=.034,ante=.030,biceps=0,peitoral=0,pesc=.062,coxa=.045,canela=.034,trap=0,costela=1),
 dict(ombro=.225,peito=(.205,.16,.23),barriga=(.185,.155,.21),quadril=(.178,.15,.13),braco=.066,ante=.058,biceps=.0,peitoral=.0,pesc=.10,coxa=.092,canela=.062,trap=0),
 dict(ombro=.385,peito=(.36,.235,.265),barriga=(.205,.165,.20),quadril=(.195,.165,.13),braco=.105,ante=.095,biceps=.145,peitoral=.12,pesc=.17,coxa=.128,canela=.082,trap=.10)]
def partes(c):
    B={k:v[1] for k,v in ossos(c).items()};L=[];A=lambda osso,f,k=.05:L.append((osso,f,k))
    A('raiz',lambda p:elip(p,V(0,.0,.62),V(*c['quadril'])),.08);A('espinha',lambda p:elip(p,V(0,-.01,.80),V(*c['barriga'])),.09);A('peito',lambda p:elip(p,V(0,.0,1.04),V(*c['peito'])),.09)
    A('pescoco',lambda p:cone(p,V(0,.01,1.12),V(0,-.01,1.44),c['pesc']*1.15,c['pesc']),.08)
    for s,n in((1,'E'),(-1,'D')):
        b,e,m=B['braco'+n],B['ante'+n],B['mao'+n];A('braco'+n,lambda p,b=b,e=e:cone(p,b,e,c['braco']*1.12,c['braco']*.9),.07);A('ante'+n,lambda p,m=m,e=e:cone(p,e,m,c['ante'],c['ante']*.78),.035)
        if c['biceps']:
            A('braco'+n,lambda p,b=b,e=e:elip(p,b*.45+e*.55+V(0,-.025,0),V(c['biceps']*.86,c['biceps']*.98,.140)),.03);A('braco'+n,lambda p,b=b:elip(p,b+V(s*.012,0,-.01),V(.165,.160,.160)),.03);A('ante'+n,lambda p,e=e,m=m:elip(p,e*.68+m*.32,V(.112,.115,.125)),.03)
            A('peito',lambda p,s=s:elip(p,V(s*.165,-.150,1.07),V(.185,.115,.125)),.022);A('peito',lambda p,s=s:elip(p,V(s*.17,.02,1.24),V(.18,.11,.09)),.05)
        # mão: palma, três dedos e polegar
        u=V(s*.05,-.03,-.23);u/=np.linalg.norm(u);A('mao'+n,lambda p,m=m,u=u:elip(p,m+u*.055,V(.078,.074,.080)),.03)
        for j in(-1,0,1):A('mao'+n,lambda p,m=m,u=u,j=j:cone(p,m+u*.085+V(0,j*.036,0),m+u*.150+V(-s*.010,j*.046-.004,0),.037,.034),.012)
        A('mao'+n,lambda p,m=m,u=u,s=s:cone(p,m+u*.03+V(-s*.02,-.045,0),m+u*.085+V(-s*.055,-.085,0),.033,.030),.015)
        h,k,a=B['coxa'+n],B['canela'+n],B['pe'+n];A('coxa'+n,lambda p,h=h,k=k:cone(p,h,k,c['coxa']*1.12,c['coxa']*.78),.06);A('canela'+n,lambda p,k=k,a=a:cone(p,k,a,c['canela'],c['canela']*.82),.035)
        A('pe'+n,lambda p,a=a:elip(p,a+V(0,-.075,-.045),V(.088,.135,.06)),.035)
        for j in(-1,0,1):A('pe'+n,lambda p,a=a,j=j:elip(p,a+V(j*.052,-.185+abs(j)*.018,-.052),V(.034,.045,.044)),.012)
    if c.get('costela'):
        for j in range(4):
            for s in(1,-1):A('peito',lambda p,s=s,j=j:cone(p,V(s*.045,-.104+.006*j,1.02-j*.052),V(s*.125,-.055,.99-j*.052),.013,.012),.012)
    if c['biceps']:
        for j in range(3):
            for s in(1,-1):A('espinha',lambda p,s=s,j=j:elip(p,V(s*.055,-.142,.88-j*.075),V(.055,.04,.040)),.014)
    for i in range(3):r=[.05,.062,.072,.03];A(f'rabo{i}',lambda p,i=i:cone(p,B[f'rabo{i}'],B[f'rabo{i+1}'],r[i],r[i+1]),.05)
    A('rabo3',lambda p:cone(p,B['rabo3'],V(0,.38,1.08),.072,.02),.05)
    # cabeça
    C=lambda f,k:A('cabeca',lambda p:f(p-H),k)
    C(lambda p:elip(p,V(0,.0,1.70),V(.315,.285,.265)),.05);C(lambda p:elip(p,V(0,-.10,1.575),V(.29,.215,.15)),.09)
    C(lambda p:elip(p,V(0,-.30,1.59),V(.135,.185,.085)),.06)
    for s in(1,-1):C(lambda p,s=s:elip(p,V(s*.070,-.375,1.553),V(.092,.112,.070)),.03)
    return L
def cabelo_rosto(p):pass
def campo(p,c):
    D=None;W={};L=partes(c)
    for o,f,k in L:
        d=f(p);W[o]=np.minimum(W.get(o,9),d);D=d if D is None else smin(D,d,k)
    q0=p-H;x,y,z=q0.T;q=elip(q0,V(0,-.27,1.482),V(.105,.165,.060));q2=elip(q0,V(0,-.14,1.475),V(.15,.13,.07));q=smin(q,q2,.05);W['queixo']=q;lin=1.512+1.9*x*x
    D=smin(D,q,.02);es=(.011+.02*np.clip((-.25-y)/.2,0,1))*np.sqrt(np.clip(1-(x/.128)**2,0,1))-.0005;corte=np.maximum(np.abs(z-lin)-es,np.maximum(y+.20,np.abs(x)-.128));D=np.maximum(D,-corte)
    for s in(1,-1):D=np.maximum(D,-(np.linalg.norm(q0-V(s*.122,-.215,1.725),axis=1)-.098))
    lin=lin+H[2]
    return D,W,lin
def malha(c,h=.0105):
    lo,hi=V(-.72,-.62,-.03),V(.72,.62,2.02);n=np.ceil((hi-lo)/h).astype(int);ax=[lo[i]+np.arange(n[i])*h for i in range(3)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3);D=np.concatenate([campo(q,c)[0] for q in np.array_split(G,24)]).reshape(n)
    v,f,nn,_=marching_cubes(D,0,spacing=(h,)*3);v+=lo
    e=1e-3
    for _ in range(3):
        d=campo(v,c)[0];g=np.stack([(campo(v+e*np.eye(3)[i],c)[0]-campo(v-e*np.eye(3)[i],c)[0])/(2*e) for i in range(3)],1);g/=np.linalg.norm(g,axis=1)[:,None]+1e-9;v-=g*np.clip(d,-.004,.004)[:,None]*.8
    return v,f,g
NOMES=lambda c:list(ossos(c))
def pesos(v,c,k=.022):
    _,W,lin=campo(v,c);N=NOMES(c);d=np.stack([W[n] if n in W else np.full(len(v),9.) for n in N],1);m=d.min(1,keepdims=True);w=np.exp(-np.clip(d-m,0,1)/k)
    i,q=N.index('cabeca'),N.index('queixo');baixo=1/(1+np.exp((v[:,2]-lin)/.0012));fr=np.clip((-.02-v[:,1])/.16,0,1)*np.clip((v[:,2]-1.38-H[2])/.05,0,1)*np.clip((.150-np.abs(v[:,0]))/.085,0,1)**.8
    s=w.sum(1);a=(w[:,i]+w[:,q]);w[:,q]=a*baixo*fr;w[:,i]=a*(1-baixo*fr);return w/w.sum(1,keepdims=True)
