# ações: nome, fase 0..1 -> pose completa
from gente import *
import types
_=open('obj3d.py').read();OB=types.ModuleType('ob');exec(_[:_.rindex('import os;os.makedirs')],OB.__dict__);OB.limpa=lambda:None;OB.tira=lambda *a,**k:None
def objeto(f,M,esc):
    a=set(bpy.data.objects);f();n=[o for o in bpy.data.objects if o not in a];m=np.eye(4);m[:3,:3]=M[:3,:3]*esc;m[:3,3]=M[:3,3];bpy.context.view_layer.update();X=Matrix(m)
    for o in n:o.matrix_world=X@o.matrix_world
R3=lambda x=0,y=0,z=0:np.array(Euler((x,y,z)).to_matrix())
def Mt(R,p):m=np.eye(4);m[:3,:3]=R;m[:3,3]=p;return m
s_=math.sin;pi=math.pi
def suave(x,a,b):x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)
pis=lambda u,c,l=.03:max(0,1-abs(u-c)/l)
def acao(n,u,i):
    """u de 0 a 1; devolve P, opções e lista de objetos(B)"""
    P={};K=dict(ab=1,olha=(0,0));O=[];w=u*2*pi;om=CORPO[i]['ombro'];rb=lambda f,a:{f'rabo{j}':(0,0,a*s_(w*f-j*.6)*.35) for j in range(3)};ore=lambda a:P.update({'orelhaE':(0,a,0),'orelhaD':(0,-a,0),'orelhbE':(0,a*.8,0),'orelhbD':(0,-a*.8,0)})
    boca=lambda B,M=None:((M or B.M)['cabeca']@np.r_[V(0,-.45,1.512)+H,1])[:3]
    solta=lambda f=0:{'bracoE':(0,.10+f,0),'bracoD':(0,-.10-f,0),'anteE':(-.25,0,0),'anteD':(-.25,0,0)}
    if n=='parado':
        r=s_(w);P.update(solta(.02*r));P.update({'peito':(-.02*r,0,.02*s_(w)),'cabeca':(.02*r,.05*s_(w),-.10+.10*s_(w)),'queixo':(.02,0,0),**rb(3,1)});K['ab']=1-pis(u,.62);K['olha']=(-.05+.08*s_(w),0);ore(.04*s_(w-1));K['des']=(0,0,.004*r)
    if n=='oi':
        k=s_(w*3);P.update(solta());P.update({'bracoD':(0,2.15,0),'anteD':(0,.25+.45*k,0),'raiz':(0,.03,0),'cabeca':(0,.10,-.08),'queixo':(.26,0,0),**rb(4,1.3)});K['so']=.6;ore(.06*k)
    if n=='come':
        mo=max(pis(u,c,.055) for c in(.22,.46,.70));ab=max(pis(u,c-.045,.06) for c in(.22,.46,.70));mas=(.5+.5*s_(u*2*pi*13))*.10*(1-ab)*(u>.24)*(u<.95);nb=sum(u>c+.01 for c in(.22,.46,.70));P.update({'bracoE':(0,.10,0),'anteE':(-.25,0,0),'peito':(.02,0,.04),'cabeca':(.10*mo+.25*mas-.02,0,-.05),'queixo':(.36*ab+mas*1.2+.02,0,0),**rb(4,1.1)});ore(.10*mo+.5*mas);K['ab']=.12 if mas and not ab and (u%.24)>.09 else 1;K['olha']=(-.05,-.18*(1-ab));K['ti']=.05
        d=.02+.10*(1-max(mo,ab));RM=R3(-2.55,.0,.45)
        def ik(B,M):b=boca(B,M);p=b+V(0,-.075-d*.5,-.045-d);K['p']=p;return {'maoD':(p+V(-.075,.02,-.155),V(-.6,.1,-1),RM)}
        K['ik']=ik;O.append(lambda B:objeto(lambda:OB.maca(min(3,nb)),Mt(R3(.1,0,-.75),K['p']),.092))
    if n=='bebe':
        k=suave(u,.02,.22)*(1-suave(u,.80,.98));g=s_(u*2*pi*8)*(k>.9);P.update({'bracoE':(0,.10,0),'anteE':(-.25,0,0),'cabeca':(-.34*k,0,-.05),'peito':(-.06*k,0,0),'queixo':(.14*k+.02,0,0),**rb(3,1)});K['ab']=1-.9*suave(k,.7,1);K['p']=None;ore(.10*k+.02*g);RM=R3(-2.2-.35*k,0,.35)
        def ik(B,M):
            b=boca(B,M);dg=li_(V(.05,0,1),V(.80,.50,-.22),k);A=np.array(Vector((0,0,1)).rotation_difference(Vector(dg/np.linalg.norm(dg))).to_matrix());t=li_(V(-.16,-.36,1.13),b+V(.01,-.055,-.01)-A@V(0,0,.205),k);K['A'],K['p']=A,t;return {'maoD':(t+li_(V(-.10,.05,-.11),V(-.055,.06,-.135),k),V(-1,.1,-.7),RM)}
        K['ik']=ik;O.append(lambda B:objeto(OB.garrafa,Mt(K['A'],K['p']),.145))
    if n=='treina':
        k=.5-.5*math.cos(w);P.update({'cabeca':(-.03-.04*k,0,-.05),'peito':(-.05*k,0,0),'queixo':(.05+.16*k,0,0),**rb(1,.8)});K['ab']=1-.45*suave(k,.5,1);K['ti']=-.1*k;K['so']=-.3*k;K['des']=(0,0,-.012+.012*k);K['q']={}
        def ik(B,M):
            r={}
            for s,m in((1,'E'),(-1,'D')):
                a=li_(.35,2.55,k);S=(M['peito']@np.r_[B.os['braco'+m][1],1])[:3];cot=S+V(s*(.075+(.05 if i==2 else 0)),-.05,-.245);p=cot+V(s*.03,-s_(a)*.245,-math.cos(a)*.245);R=R3(-a,0,0);r['mao'+m]=(p,V(s*.25,.55,-1),R);K['q'][m]=(p+R@V(s*.02,-.02,-.11),s)
            return r
        K['ik']=ik
        for m in'ED':O.append(lambda B,m=m:objeto(OB.halter,Mt(R3(0,0,.12*K['q'][m][1]),K['q'][m][0]),(.135,.155,.20)[i]))
    if n=='festa':
        ar=max(0,s_((u-.22)/.56*pi)) if .22<u<.78 else 0;ag=s_(u/.22*pi) if u<=.22 else (s_((u-.78)/.22*pi)*.8 if u>=.78 else 0);z=.24*ar-.09*ag;K['des']=(0,0,z);P.update({'bracoE':(0,-2.0-.25*ar+.6*ag,0),'bracoD':(0,2.0+.25*ar-.6*ag,0),'anteE':(0,-.25,0),'anteD':(0,.25,0),'cabeca':(-.10*ar+.06*ag,.06*s_(w),-.08),'peito':(.05*ag,0,0),'queixo':(.34+.08*ar,0,0),**rb(3,1.4)});K['ab']=.06;K['so']=.8;ore(-.5*ar+.25*ag)
        K['ik']=lambda B,M:{'pe'+m:(B.os['pe'+m][1]+V(s*.03*ar,-.02*ar,z*(ar>0)*.85),V(s*.25,-1,0),R3(.5*ar)) for s,m in((1,'E'),(-1,'D'))}
    if n=='corre':
        P.update({'raiz':(.13,0,.06*s_(w)),'peito':(0,0,-.16*s_(w)),'cabeca':(-.10,0,.06*s_(w)),'queixo':(.18,0,0),'bracoE':(-.95*s_(w),.12,0),'bracoD':(.95*s_(w),-.12,0),'anteE':(-1.55,0,0),'anteD':(-1.55,0,0),**rb(2,1)});K['des']=(0,0,.045*abs(math.cos(w))-.03);ore(.22*s_(2*w-.8));K['ab']=1
        def ik(B,M):
            r={}
            for s,m,f in((1,'E',0),(-1,'D',pi)):q=w+f;r['pe'+m]=(B.os['pe'+m][1]+V(0,.24*s_(q),.20*max(0,math.cos(q))+.02),V(0,-1,.1),R3(.75*max(0,s_(q))+.35*max(0,math.cos(q))-.25*max(0,-s_(q))))
            return r
        K['ik']=ik
    if n=='triste':
        r=s_(w);P.update({'bracoE':(-.06,.0,0),'bracoD':(-.06,.0,0),'anteE':(-.18,0,0),'anteD':(-.18,0,0),'espinha':(.10,0,0),'peito':(.13+.012*r,0,0),'cabeca':(.10+.015*r,.04,-.16+.05*s_(w)),'queixo':(-.015,0,0),'rabo0':(-.9,0,0),'rabo1':(-.3,0,0)});K.update(ab=.66*(1-pis(u,.5,.05)),ti=1,so=.1,olha=(-.05,-.28));ore(.10)
    if n=='dorme':
        r=s_(w);P.update({'raiz':(-.10,0,0),'espinha':(.12+.02*r,0,0),'peito':(.10,0,0),'cabeca':(.22+.02*r,.16,-.10),'queixo':(.03+.03*max(0,r),0,0),'bracoE':(-.30,-.05,0),'bracoD':(-.30,.05,0),'anteE':(-.75,0,-.3),'anteD':(-.75,0,.3)});K.update(ab=0,ti=.3,des=(0,.12,-.46));K['ik']=lambda B,M:{'pe'+m:(V(s*.24,-.42,.13),V(s*.5,-.3,1),R3(-.95,0,s*.25)) for s,m in((1,'E'),(-1,'D'))}
    return P,K,O
def cena(B,n,u,i):
    P,K,O=acao(n,u,i);monta(B,P,**{k:v for k,v in K.items() if k in('ab','olha','so','ti','des','ik')})
    for o in O:o(B)
