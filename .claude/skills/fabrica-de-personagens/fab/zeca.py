"""O Zeca: a mesma receita faz todas as idades; só mudam as medidas."""
import numpy as np,sys,json
from barro import *
BASE=dict(cab=1.,perna=.62,pr1=.33,pr2=.24,quadril=.32,barriga=(.70,.62,.58),bz=.0,peito=(.56,.50,.50),tronco=1.18,ombro=.60,braco=1.04,br1=.235,br2=.19,mao=.215,pe=.30,
 musc=0,velho=0,papada=0,rosto=1,pesc=.86)
FASES=dict(
 bebe={},
 crianca=dict(cab=.93,perna=.86,pr1=.31,pr2=.22,tronco=1.36,barriga=(.64,.60,.57),peito=(.56,.52,.46),braco=1.24,ombro=.62,br1=.225,br2=.18),
 jovem=dict(cab=.84,perna=1.25,pr1=.30,pr2=.205,quadril=.30,tronco=1.66,barriga=(.57,.62,.48),peito=(.62,.58,.45),braco=1.62,ombro=.70,br1=.22,br2=.175,mao=.22,pe=.31,musc=.25,pesc=.84),
 forte=dict(cab=.80,perna=1.52,pr1=.42,pr2=.27,quadril=.36,tronco=2.02,barriga=(.60,.74,.48),peito=(.92,.66,.58),braco=1.98,ombro=1.02,br1=.33,br2=.25,mao=.28,pe=.36,musc=1,pesc=.80),
 gordo=dict(cab=.86,perna=1.22,pr1=.42,pr2=.29,quadril=.42,tronco=1.92,barriga=(1.12,.92,1.08),bz=.22,peito=(.80,.66,.66),braco=1.74,ombro=.86,br1=.29,br2=.21,mao=.25,pe=.35,papada=1,velho=1,pesc=.84))
def cores(p):
    v=p['velho'];mix=lambda a,b,t:lin(a)*(1-t)+lin(b)*t
    return dict(alto=mix('#e8702a','#c98a63',v*.8),baixo=mix('#b93c1c','#96573c',v*.8),atras=mix('#ef8b2d','#d09a72',v*.7),creme=mix('#ffe2b4','#f3dcc0',v*.6),creme2=mix('#f2b783','#dfb591',v*.5),rosa=lin('#f9a183'),nariz=lin('#8f3a22'),escuro=lin('#3a130e'),sobr=mix('#8a2a16','#efe6da',v))
def faz(nome):
    p={**BASE,**FASES[nome]};C=cores(p);R=p['cab'];pel=p['perna'];tr=p['tronco'];m=p['musc'];bx,by,bz=p['barriga']
    q=lambda x,y,z:np.array([x,y,z],float)
    hips=q(0,pel+.16,0);spine=q(0,pel+tr*.32,0);chest=q(0,pel+tr*.62,0);ombY=pel+tr*.86
    hc=q(0,pel+tr+R*p['pesc']-.06,.04+.05*R)     # centro da cabeça
    head=q(0,hc[1]-R*.72,0);O={}
    ossos=[('root',None,q(0,0,0)),('hips','root',hips),('spine','hips',spine),('chest','spine',chest),('head','chest',head),
     ('jaw','head',hc+q(0,-.15,.55)*R),('hair','head',hc+q(0,.96,.12)*R)]
    A=np.pi/4;dr=q(np.cos(A),-np.sin(A),0);L=p['braco'];pts={}
    for s,l in((1,'L'),(-1,'R')):
        f=q(s,1,1);om=q(p['ombro'],ombY,0);co=om+dr*L*.44;pu=om+dr*L*.86
        qd=q(p['quadril'],pel,0);jo=q(p['quadril']*1.04,pel*.55,.02);to=q(p['quadril']*1.06,.17*p['pe']/.3,-.02)
        pts[l]=[x*f for x in(om,co,pu,qd,jo,to)]
        ossos+=[('ear'+l,'head',hc+q(.93,.03,-.05)*f*R),('clav'+l,'chest',q(.10,ombY,0)*f),('armU'+l,'clav'+l,om*f),('armL'+l,'armU'+l,co*f),('hand'+l,'armL'+l,pu*f),('fing'+l,'hand'+l,(pu+dr*p['mao']*.95)*f),
         ('legU'+l,'hips',qd*f),('legL'+l,'legU'+l,jo*f),('foot'+l,'legL'+l,to*f)]
    # rabo: sai de trás, sobe e enrola
    n=33;t=np.linspace(0,1,n);e=(1.+.35*(tr-1.18));base=q(0,pel+.34,-bz_(p)*(.55 if p['velho']==0 else .5)+bz*.6)
    ang=-.10*np.pi+(t**1.35)*np.pi*1.62;gi=1.15*np.minimum(t/.30,1)**.8;passos_=np.stack([np.cos(ang)*np.sin(gi),np.sin(ang),-np.cos(ang)*np.cos(gi)],1)*(.108*e*(1-.42*t))[:,None]
    cur=base+np.vstack([[0,0,0],np.cumsum(passos_,0)[:-1]]);NT=8
    for i in range(NT):ossos.append((f'tail{i}','hips' if i==0 else f'tail{i-1}',cur[int(i*(n-1)/NT)]))
    idx={o[0]:i for i,o in enumerate(ossos)}
    # ---------- corpo de pelo: cada forma tem um osso ----------
    F=[('hips',lambda x:ov(x,(0,pel+by*.80,bz),(bx,by,p['barriga'][2]))),
       ('spine',lambda x:ov(x,(0,pel+tr*.46,bz*.8),(bx*.93,by*.78,p['barriga'][2]*.94))),
       ('chest',lambda x:ov(x,(0,pel+tr*.76,-.01),p['peito'])),
       ('chest',lambda x:cone(x,(0,pel+tr*.86,-.01),(0,pel+tr*1.12,.02),.36*R**.3+.10*m,.34*R))]
    for l,s in(('L',1),('R',-1)):
        om,co,pu,qd,jo,to=pts[l];r1,r2=p['br1'],p['br2'];meio=(om+co)/2
        F+=[('armU'+l,lambda x,a=om,b=co:cone(x,a,b,r1*1.05,r1*.93)),('armL'+l,lambda x,a=co,b=pu:cone(x,a,b,r1*.95,r2*.86)),
            ('legU'+l,lambda x,a=qd+q(0,.06,0),b=jo:cone(x,a,b,p['pr1'],p['pr1']*.83)),('legL'+l,lambda x,a=jo,b=to:cone(x,a,b,p['pr1']*.83,p['pr2']*.9))]
        if m>.1:
            F+=[('armU'+l,lambda x,a=om,s=s:ov(x,a+q(s*.02,.02,0),(r1*(1+.42*m),)*3)),
                ('armU'+l,lambda x,c=om*.42+co*.58:ov(x,c+q(0,.02,.09*m),(r1*1.02,r1*1.02,r1*(.95+.22*m)))),
                ('armL'+l,lambda x,c=co*.72+pu*.28:ov(x,c,(r1*(.93+.13*m),)*3)),
                ('chest',lambda x,s=s:ov(x,(s*p['peito'][0]*.46,pel+tr*.80,p['peito'][2]*.55),(p['peito'][0]*.52,.30*m+.12,.20+.13*m))),
                ('legL'+l,lambda x,c=jo*.62+to*.38:ov(x,c+q(0,0,-.05*m),(p['pr2']*(1+.12*m),.26,p['pr2']*(1.05+.2*m))))]
    def corpo(x):
        tron=junta([f(x) for b,f in F if b in('hips','spine','chest')],.30);d=tron;per=[]
        for l in 'LR':
            br=junta([f(x) for b,f in F if b in('armU'+l,'armL'+l)],.13);pr=junta([f(x) for b,f in F if b in('legU'+l,'legL'+l)],.16)
            d=smin(d,br,.17);per.append(smin(tron,pr,.20))
        return smin(d,smin(per[0],per[1],.05),.03)
    def pesos(x,extra=None):
        W=np.zeros((len(x),len(ossos)));k=.055
        for b,f in F:
            W[:,idx[b]]=np.maximum(W[:,idx[b]],np.exp(-np.maximum(f(x),-.02 if b[:3] in('arm','leg') else -.25)/k))
        # ombro: divide com a clavícula perto do peito
        for l,s in(('L',1),('R',-1)):
            a=W[:,idx['armU'+l]];d=passo(p['ombro']*.62,p['ombro']*1.12,s*x[:,0]);W[:,idx['clav'+l]]=a*(1-d);W[:,idx['armU'+l]]=a*d
            for b in('armU','armL','clav'):W[:,idx[b+l]]*=s*x[:,0]>-.02
            for b in('legU','legL'):W[:,idx[b+l]]*=passo(-.10,.12,s*x[:,0])
        return W
    # ---------- mãos e pés ----------
    def mao(l,s):
        om,co,pu,*_=pts[l];M=p['mao'];d=dr*q(s,1,1);lado=q(0,0,1.);c=pu+d*M*.45;norm=np.cross(d,lado)*s
        ds=[lambda x:ov(x,c,(M*.98,)*3,None)*.0+ov(x@np.eye(3),c,(M*.92,M*.92,M*.98))]
        dedos=[]
        for k,(z,co_) in enumerate(((.58,.90),(.0,1.02),(-.56,.86))):
            a=c+d*M*.45+lado*M*z*.95;dedos.append((a,a+d*M*co_+lado*M*z*.12+norm*M*.10,M*.40,M*.335))
        a=c+lado*M*.62-d*M*.05;pol=(a,a+lado*M*.70+d*M*.52+norm*M*.16,M*.36,M*.33)
        def palma(x):return smin(smin(ov(x,c,(M*.92,M*.92,M*.98)),cone(x,pu,c,p['br2']*.98,M*.7),.08),np.linalg.norm(x-pu,axis=1)-p['br2']*1.03,.04)
        def f(x):return smin(smin(palma(x),np.min([cone(x,*e) for e in dedos],0),M*.42),cone(x,*pol),M*.40)
        def w(x):
            W=np.zeros((len(x),len(ossos)));t=passo(.75*M,1.25*M,(x-pu)@d)*(1-passo(.55*M,.95*M,(x-c)@lado)*(((x-pu)@d)<1.15*M));W[:,idx['fing'+l]]=t;W[:,idx['hand'+l]]=1-t;return W
        return f,w,c,M
    def pe(l,s):
        *_,to=pts[l];P=p['pe'];b=q(to[0],0,0)
        def f(x):
            y=x-b
            d=smin(ov(y,(0,P*.52,P*.30),(P*.66,P*.55,P*.98)),cone(y,(0,P*.62,-.02),(0,P*1.05,-.03),P*.60,p['pr2']*.80),.10)
            for k in range(4):d=smin(d,ov(y,((k-1.35)*P*.36*s,P*.30,P*(1.18-.08*abs(k-1))),(P*.23,P*.27,P*.27)),P*.16)
            d=smin(d,ov(y,(-s*P*.72,P*.34,P*.58),(P*.24,P*.27,P*.38)),P*.20)       # dedão de macaco, para dentro
            d=smax(d,(y[:,1]-P*1.02),.03);return smax(d,-(y[:,1]-.004),.03)
        return f
    def ligado(b):
        def w(x):
            W=np.zeros((len(x),len(ossos)));W[:,idx[b]]=1;return W
        return w
    # ---------- cabeça ----------
    H=lambda x:(x-hc)/R
    pap=p['papada']
    def cranio(y):
        d=ov(y,(0,.02,-.02),(1.,.97,.98));d=smin(d,ov(y,(0,-.42,.12),(.80+.10*pap,.54+.06*pap,.70)),.25)
        for s in(1,-1):
            for a,b in(((.76,-.42,.02),(1.02,-.66,.05)),((.72,-.58,.03),(.90,-.86,.06))):d=smin(d,cone(y,q(*a)*q(s,1,1),q(*b)*q(s,1,1),.15,.025),.10)
        return d
    def cranio2(y):return cranio(y)+.07*passo(-.03,-.12,masc(y))*(y[:,2]>.18)
    def focinho(y):return ov(y,(0,-.37,.62),(.62+.05*pap,.42,.52))
    def masc(y):   # desenho do rosto visto de frente
        a=np.minimum(*[np.hypot((y[:,0]-s*.41)/.47,(y[:,1]-.24)/.50)*.47-.47 for s in(1,-1)])
        b=(np.hypot(y[:,0]/.80,(y[:,1]+.32)/.50)-1)*.5
        return smin(a,b,.16)
    def cara(y):
        casca=smin(cranio(y)-.040,focinho(y),.16)
        return smax(smax(casca,masc(y),.045),-(y[:,2]-.12),.03)
    def orelha(y,s):
        c=q(s*1.17,.05,-.06);z=y-c
        d=ov(z,(0,0,0),(.47,.48,.17));d=smax(d,-ov(z,(0,0,.205),(.385,.395,.17)),.05)
        return smin(d,cone(y,(s*.80,-.02,-.05),(s*1.0,.0,-.07),.24,.17),.10)
    def dentro(y,s):
        c=q(s*1.17,.05,-.06);z=y-c;d=smax(ov(z,(0,0,.008),(.405,.415,.125)),-ov(z,(0,0,.235),(.42,.43,.185)),.03)
        arco=np.abs(np.hypot(z[:,0]*s*1.-.02,z[:,1]-.02)-.20);cr=np.hypot(arco,z[:,2]-.035)-.040;cr=np.where(z[:,0]*s<-.10,.2,cr)
        return smin(d,cr,.05)
    def nariz(y):
        y=y-q(0,0,NZ)
        d=ov(y,(0,.045,.03),(.215,.125,.13));d=smin(d,ov(y,(0,-.03,.045),(.10,.075,.09)),.05)
        for s in(1,-1):d=smax(d,-ov(y,(s*.095,-.005,.145),(.055,.042,.09)),.03)
        return d
    def sobr(y,s):
        T_=np.linspace(0,1,9);P=[(s*(.13+.46*u),.505+.105*np.sin(np.pi*min(1,u*.93+.02))**.8-.03*u) for u in T_];r=[.022+.028*np.sin(np.pi*(u*.8+.12)) for u in T_];d=None
        for i in range(8):
            a,b=[np.array([X,Y,zf(X,Y)]) for X,Y in(P[i],P[i+1])];e=cone(y,a,b,r[i],r[i+1]);d=e if d is None else smin(d,e,.03)
        return d
    def zf(X,Y):
        X,Y=np.broadcast_arrays(np.atleast_1d(np.asarray(X,float)),np.atleast_1d(np.asarray(Y,float)));lo=np.full(X.shape,.2);hi=np.full(X.shape,1.6)
        for _ in range(26):
            m_=(lo+hi)/2;d=cara_(np.stack([X.ravel(),Y.ravel(),m_.ravel()],1)).reshape(X.shape);lo=np.where(d<0,m_,lo);hi=np.where(d<0,hi,m_)
        return lo if lo.size>1 else float(lo.ravel()[0])
    cara_=lambda y:smin(cranio(y)-.040,focinho(y),.16)
    NZ=zf(0,.03)
    # ---------- fogo: gotas em pé ----------
    def fogo(y,esc=1):
        g=[((0,.02,0),(.05,.80,0),.25),((.21,-.01,.02),(.42,.47,.0),.17),((-.20,-.01,.02),(-.40,.55,.0),.17),((.10,0,-.13),(.20,.62,-.15),.16),((-.10,.0,.13),(-.17,.44,.17),.16),((.12,-.02,.14),(.26,.30,.18),.13)]
        d=None
        for a,b,r in g:
            a,b=q(*a)*esc,q(*b)*esc;meio=(a*.55+b*.45)+q((b[0]-a[0])*.45,0,(b[2]-a[2])*.3)
            e=smin(cone(y,a,meio,r*esc,r*.62*esc),cone(y,meio,b,r*.62*esc,.006),.05*esc);d=e if d is None else smin(d,e,.05*esc)
        return d
    # tudo junto, para a sombra de contato
    def tudo(x):
        y=H(x);d=np.minimum(corpo(x),cranio(y)*R)
        for l,s in(('L',1),('R',-1)):d=np.minimum(d,np.minimum(orelha(y,s)*R,FM[l][0](x)))
        return np.minimum(d,cara_(y)*R)
    FM={l:mao(l,s) for l,s in(('L',1),('R',-1))}
    def ao(v,n):
        o=np.zeros(len(v))
        for h,w in((.05,1.2),(.12,1.),(.24,.8),(.40,.5)):o+=w*np.maximum(h-tudo(v+n*h),0)/h
        return np.clip(1-.30*o,.30,1)
    pecas=[]
    def peca(f,lo,hi,h,cor,w,mat='pele',alvo=.5,sombra=True,so=False):
        v,n,t=malha(f,lo,hi,h);c=cor(v,n)
        if so:c=c*np.stack([np.clip(1-.30*sum(w_*np.maximum(h_-f(v+n*h_),0)/h_ for h_,w_ in((.05,1.2),(.12,1.))),.45,1)**e_ for e_ in(.75,1.05,1.15)],1)
        elif sombra:c=c*np.stack([ao(v,n)**e for e in(.75,1.05,1.15)],1)
        pecas.append(dict(v=v,n=n,t=t,c=np.clip(c,0,1),w=w(v),mat=mat,alvo=alvo))
    topo=hc[1]+R
    def pelo(v,n):
        a=passo(0,topo,v[:,1])[:,None];c=C['baixo']*(1-a)+C['alto']*a;b=passo(.1,1,-n[:,2])[:,None]*.75;return c*(1-b)+C['atras']*b
    def pelocab(v,n):
        y=H(v);a=passo(-.9,.75,y[:,1])[:,None];c=C['baixo']*(1-a)+C['alto']*a;b=passo(.0,.95,-y[:,2])[:,None]*.8;c=c*(1-b)+C['atras']*b
        j=passo(.10,-.02,masc(y))*(y[:,2]>.1);return c*(1-.45*j[:,None])       # friso escuro em volta do rosto
    def creme(v,n):return np.repeat(C['creme'][None],len(v),0)
    def cormao(v,n):return C['creme']*.55+C['creme2']*.45+0*v
    def corcara(v,n):
        y=H(v);c=np.repeat(C['creme'][None],len(v),0)
        b=sum(np.exp(-(((y[:,0]-s*.60)/.19)**2+((y[:,1]+.08)/.15)**2)) for s in(1,-1))[:,None]*.72;c=c*(1-b)+C['rosa']*b
        e=passo(-.16,.0,masc(y))[:,None]*.38;c=c*(1-e)+C['creme2']*e
        if p['velho']:
            for s in(1,-1):
                for k in(0,1):
                    g=np.exp(-((np.hypot(y[:,0]-s*.34,y[:,1]-.33)-(.30+.055*k))/.010)**2)*(y[:,1]<.20-.02*k)*(np.abs(y[:,0]-s*.34)<.2);c=c*(1-.22*g[:,None])
        return c
    lar=p['ombro']+p['braco']+.8;ze=max(1.4,p['barriga'][2]+bz+.45)
    peca(corpo,(-lar,.02,-ze),(lar,pel+tr*1.2+.4,ze),.042,pelo,pesos,alvo=7000)
    # barriga creme: casca por cima do corpo, recortada
    alt=tr*.98
    def placa(x):
        d=corpo(x)-.018;c=(np.hypot(x[:,0]/(min(bx,p['peito'][0]*1.02)*.80),(x[:,1]-(pel+tr*.46))/(alt*.50))-1)*.42
        return smax(smax(d,c,.03),-(x[:,2]-.02),.03)
    peca(placa,(-1,pel-.4,0),(1,pel+tr*1.2,ze),.036,creme,pesos,alvo=1500)
    for l,s in(('L',1),('R',-1)):
        f,w,c,M=FM[l];peca(f,c-M*2.9,c+M*2.9,M*.105,cormao,w,alvo=1400,so=True)
        P=p['pe'];x0=pts[l][5][0];peca(pe(l,s),(x0-P*1.4,-.05,-P*1.3),(x0+P*1.4,P*1.4,P*1.9),P*.085,cormao,ligado('foot'+l),alvo=1100)
    W=lambda f:(lambda x:f(H(x))*R)
    box=lambda a,b:(hc+q(*a)*R,hc+q(*b)*R)
    peca(W(cranio2),*box((-1.25,-1.15,-1.15),(1.25,1.1,1.1)),.042*R,pelocab,ligado('head'),alvo=3800)
    peca(W(cara),*box((-1.1,-1.05,.05),(1.1,.95,1.35)),.026*R,corcara,ligado('head'),alvo=4200)
    for l,s in(('L',1),('R',-1)):
        x=sorted((s*.6,s*1.75));peca(W(lambda y,s=s:orelha(y,s)),*box((x[0],-.6,-.4),(x[1],.7,.3)),.026*R,pelocab,ligado('ear'+l),alvo=1300)
        peca(W(lambda y,s=s:dentro(y,s)),*box((x[0],-.6,-.3),(x[1],.7,.2)),.018*R,lambda v,n:(lambda g:C['rosa']*g+C['creme2']*(1-g))(passo(.36,.10,np.hypot(H(v)[:,0]-s*1.17,H(v)[:,1]-.05))[:,None]*.7),ligado('ear'+l),alvo=800)
        x=sorted((s*.02,s*.72));peca(W(lambda y,s=s:sobr(y,s)),*box((x[0],.35,.4),(x[1],.75,1.2)),.012*R,lambda v,n:C['sobr']+0*v,ligado('head'),mat='sobr'+l,alvo=900,sombra=False)
    peca(W(nariz),*box((-.3,-.2,.85),(.3,.25,1.4)),.013*R,lambda v,n:(lambda g:C['nariz']*g+lin('#c25a36')*(1-g))(passo(.12,.02,H(v)[:,1])[:,None])*(np.where((np.abs(np.abs(H(v)[:,0])-.095)<.045)&(np.abs(H(v)[:,1]+.005)<.034),.12,1))[:,None],ligado('head'),mat='nariz',alvo=900,sombra=False)
    # rabo
    r=(.150-.045*t)*(1+.18*(p['pr2']/.24-1))*(1 if nome!='forte' else 1.1)
    v,nn,tt,an=tubo(cur,r);w=np.zeros((len(v),len(ossos)));u=np.array(an)/(n-1)*NT-.5
    for j in range(len(v)):
        a=max(0,min(NT-1,u[j]));i=int(a);g=a-i;w[j,idx[f'tail{i}']]+=1-g
        if i+1<NT:w[j,idx[f'tail{i+1}']]+=g
    c=pelo(v,nn);pecas.append(dict(v=v,n=nn,t=tt,c=np.clip(c*ao(v,nn)[:,None],0,1),w=w,mat='pele',alvo=9999))
    # fogo do topete e da ponta do rabo
    def corfogo(b,e):
        def f(v,n):
            h=(v[:,1]-b[1])/(.80*e);k=np.clip(h+.10*np.abs(v[:,0]-b[0])/e*2.2,0,1)[:,None]
            c1,c2,c3=lin('#ffe45c'),lin('#ff9a1f'),lin('#f2441b');a=passo(.02,.36,k);d=passo(.30,.80,k);return (c1*(1-a)+c2*a)*(1-d)+c3*d
        return f
    e=.72*R*(1+.1*m);b=hc+q(0,.93,.16)*R;peca(lambda x:fogo(x-b,e),b+q(-.6,-.3,-.45)*e*1.3,b+q(.6,.8,.45)*e*1.3,.026*e,corfogo(b,e),ligado('hair'),mat='fogo',alvo=2600,sombra=False)
    d=cur[-1]-cur[-3];b2=cur[-1]+d/np.linalg.norm(d)*.02;e2=.42;peca(lambda x:fogo(x-b2,e2),b2+q(-.6,-.3,-.45)*e2*1.3,b2+q(.6,.8,.45)*e2*1.3,.034*e2,corfogo(b2,e2),ligado('tail7'),mat='fogor',alvo=1200,sombra=False)
    # mapa de profundidade do rosto (olhos e boca acompanham a pele)
    gx,gy=np.meshgrid(np.linspace(-.7,.7,29),np.linspace(-.85,.6,30))
    extra=dict(fase=nome,R=R,hc=hc.tolist(),mapa=dict(x0=-.7,x1=.7,nx=29,y0=-.85,y1=.6,ny=30,z=np.round(zf(gx,gy),4).ravel().tolist()),creme=C['creme'].tolist(),creme2=C['creme2'].tolist(),altura=float(topo),fogoH=[float(b[1]),float(.80*e)],fogoR=[float(b2[1]),float(.80*e2)],perna=float(pel+.16),olho=.335,pe=[0,float(.17*p['pe']/.3),float(p['pe']*1.05)],mao=float(p['mao']),rj=float(p['pr1']*.8),larg=float(max(bx,p['ombro'])*1.55),
     bate=[dict(o='hips',c=[0,float(pel+by*.80-hips[1]),float(bz)],r=[float(bx*.97),float(by*.97),float(p['barriga'][2]*.97)]),dict(o='chest',c=[0,float(pel+tr*.76-chest[1]),0],r=[float(z_*.95) for z_ in p['peito']]),
       dict(o='head',c=(hc-head+q(0,0,.10*R)).tolist(),r=[float(R*.97),float(R*.95),float(R*1.02)])])
    return ossos,pecas,extra
def bz_(p):return p['barriga'][2]
