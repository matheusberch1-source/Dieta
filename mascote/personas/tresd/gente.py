# monta o personagem inteiro (malha, pelo, rosto, lenço) numa pose e fotografa
import sys,os,math,time,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy;from forma import *;from mathutils import Matrix,Euler
exec(open('obj3d.py').read().split('def maca')[0])
OL=lambda s:V(s*.122,-.215,1.725)+H
def hx(h):return np.array(lin(h)[:3])
LAR,ESC,CRE,MAR=hx('#ee9634'),hx('#c86a18'),hx('#fff0d6'),hx('#6b3010')
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def cor(v,ruido,om=.225):
    q=v-H;x,y,z=v.T;zc=q[:,2];n=ruido*.02;c=LAR+(ESC-LAR)*(sm(y,.02,.16)*.8)[:,None]
    ca=(zc>1.36)&((np.abs(x)<.14)|(zc>1.47))
    foc=1-sm(elip(q,V(0,-.36,1.545),V(.185,.20,.115))+n,-.004,.012);faixa=(1-sm(np.abs(x)+n-.02*sm(zc,1.75,1.95),.030,.048))*(y<.10);queixo=(1-sm(zc+n+.4*np.abs(x)*0,1.50,1.545))*(y<-.02)
    peito=(1-sm(np.abs(x)+n-.05*sm(z,.75,1.1),.075,.10))*(1-sm(y,-.06,-.02))*(z>.56);mao=(1-sm(z+n-.0,.69,.74))*(np.abs(x)>om+.08)*(z>.4);pe=1-sm(z+n,.20,.25);rb=(y>.3)*sm(z+n,.90,.95)
    k=np.where(ca,np.maximum.reduce([foc,faixa,queixo]),np.maximum.reduce([peito,mao,pe,rb.astype(float)]));return c+(CRE-c)*k[:,None]
class Corpo:
    def __init__(s,i,h=.0115,n=150000):
        s.c=CORPO[i];s.v,s.f,s.g=malha(s.c,h);s.w=pesos(s.v,s.c);s.no=NOMES(s.c);s.os=ossos(s.c);r=np.random.default_rng(1)
        a,b,c=(s.v[s.f[:,k]] for k in range(3));ar=np.linalg.norm(np.cross(b-a,c-a),axis=1);cab=((a[:,2]>1.29)*1.0+1);t=r.choice(len(s.f),n,p=ar*cab/(ar*cab).sum());u,q=r.random((2,n));m=u+q>1;u[m],q[m]=1-u[m],1-q[m];l=np.stack([1-u-q,u,q],1)
        s.r=(s.v[s.f[t]]*l[...,None]).sum(1);s.rn=(s.g[s.f[t]]*l[...,None]).sum(1);s.rw=(s.w[s.f[t]]*l[...,None]).sum(1);rq=s.r-H
        ok=np.ones(n,bool)
        for k in(1,-1):ok&=np.linalg.norm(s.r-OL(k),axis=1)>.104
        ln=1.512+1.9*rq[:,0]**2;ok&=~((np.abs(rq[:,2]-ln)<.045)&(rq[:,1]<-.19)&(np.abs(s.rn[:,2])>.75)&(np.abs(rq[:,0])<.15));ok&=np.linalg.norm((rq-V(0,-.47,1.625))/V(1,1,.8),axis=1)>.062
        s.r,s.rn,s.rw=s.r[ok],s.rn[ok],s.rw[ok];n=ok.sum();s.ru=r.normal(size=n);x,y,z=s.r.T;rq=s.r-H
        d=np.tile(V(0,0,-1.),(n,1));ca=rq[:,2]>1.40;d[ca]=rq[ca]-V(0,-.52,1.66);d/=np.linalg.norm(d,axis=1)[:,None];d+=r.normal(size=(n,3))*.16;d-=(d*s.rn).sum(1)[:,None]*s.rn;d/=np.linalg.norm(d,axis=1)[:,None]+1e-9
        L=np.full(n,.040);L=np.where(z<.75,.030,L);L=np.where((z<.72)&(np.abs(x)>.25),.017,L);L=np.where(z<.13,.017,L);L=np.where(y>.25,.085,L);L=np.where(ca,.036,L);foc=elip(rq,V(0,-.36,1.545),V(.19,.22,.13))<0;L=np.where(foc,.013,L);topo=(np.abs(x)<.07)&(rq[:,2]>1.93)&(y<.1);L=np.where(topo,.085,L);bo=(np.abs(rq[:,0])>.2)&ca&(rq[:,2]<1.66);L=np.where(bo,.055,L);pe_=(np.abs(x)<.1)&(y<-.05)&(z>.8)&~ca;L=np.where(pe_,.05,L)
        L*=r.uniform(.65,1.15,n);T=np.array([0,.35,.7,1.]);lev=np.where(topo,.9,.42)[:,None]
        s.fio=np.stack([s.r+L[:,None]*(d*t_*(.55+.45*t_)+s.rn*lev*(t_-.45*t_*t_))-s.rn*.002 for t_ in T],1);s.fc=cor(s.r,s.ru,s.c['ombro']);s.vc=cor(s.v,np.zeros(len(s.v)),s.c['ombro'])*.82
    def pose(s,P,des=(0,0,0),ik=None):
        M={}
        for k in s.no:
            pai,o=s.os[k];q=P.get(k,(0,0,0));q=q if isinstance(q,np.ndarray) else np.array(Euler(q).to_matrix());R=np.eye(4);R[:3,:3]=q;R[:3,3]=o-q@o;D=np.eye(4);D[:3,3]=des;M[k]=(M[pai] if pai else D)@R
        for k,(alvo,polo,mao) in (ik(s,M) if ik else {}).items():
            n=k[-1];g={'mao':('braco','ante'),'pe':('coxa','canela')}[k[:-1]];a,b=(x+n for x in g);pm=M[s.os[a][0]];oa,ob,oc=(s.os[x][1] for x in(a,b,k));A=pm[:3,:3]@oa+pm[:3,3];alvo=np.asarray(alvo,float);l1,l2=np.linalg.norm(ob-oa),np.linalg.norm(oc-ob);d=alvo-A;D=np.linalg.norm(d);d/=D;D=min(D,(l1+l2)*.998);alvo=A+d*D
            x=(l1*l1+D*D-l2*l2)/(2*D);h=math.sqrt(max(0,l1*l1-x*x));p=np.asarray(polo,float);p=p-(p@d)*d;p/=np.linalg.norm(p);E=A+d*x+p*h;fr=lambda u,v:(lambda u,w:np.stack([u,w,np.cross(u,w)],1))(u/np.linalg.norm(u),(lambda w:w/np.linalg.norm(w))(np.cross(u,v)))
            rest=V(0,1,.0) if k[0]=='m' else V(0,-1,0);r0=ob-oa;c0=np.cross(r0,rest);F=lambda u,dobra:fr(u,dobra)
            for no,o,de,pa,ru in((a,oa,E-A,A,ob-oa),(b,ob,alvo-E,E,oc-ob)):
                R=F(de,p)@F(ru,rest).T;m=np.eye(4);m[:3,:3]=R;m[:3,3]=pa-R@o;M[no]=m
            R=M[b][:3,:3] if mao is None else mao;m=np.eye(4);m[:3,:3]=R;m[:3,3]=alvo-R@oc;M[k]=m
        s.M=M;s.A=np.stack([M[k] for k in s.no])
    def mv(s,v,w):
        T=np.einsum('nb,bij->nij',w,s.A);return np.einsum('nij,nj->ni',T[:,:3,:3],v)+T[:,:3,3]
    def os_(s,v,b):m=s.M[b];return v@m[:3,:3].T+m[:3,3]
def malhaB(v,f,m,c=None,liso=True):
    me=bpy.data.meshes.new('m');me.from_pydata(v.tolist(),[],[tuple(map(int,q)) for q in f]);o=bpy.data.objects.new('m',me);bpy.context.scene.collection.objects.link(o)
    if c is not None:a=me.color_attributes.new('cor','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[c,np.ones(len(c))].astype('f4').ravel())
    return poe(o,m,liso)
def matC(r=.7,coat=0,pelo=False):
    m=mat('#ffffff',r,coat=coat);t=m.node_tree;a=t.nodes.new('ShaderNodeAttribute');a.attribute_name='cor';p=t.nodes['Principled BSDF'];t.links.new(a.outputs['Color'],p.inputs['Base Color'])
    if pelo:p.inputs['Specular IOR Level'].default_value=.25;p.inputs['Sheen Weight'].default_value=.0
    return m
def pelo(fio,c,esp=.0009):
    n,k=fio.shape[:2];h=bpy.data.hair_curves.new('p');h.add_curves([k]*n);h.attributes['position'].data.foreach_set('vector',fio.reshape(-1,3).astype('f4').ravel());r=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');r.data.foreach_set('value',np.tile(esp*np.linspace(1,.18,k),n).astype('f4'))
    a=h.attributes.new('cor','FLOAT_COLOR','CURVE');a.data.foreach_set('color',np.c_[c,np.ones(n)].astype('f4').ravel());o=bpy.data.objects.new('p',h);bpy.context.scene.collection.objects.link(o);h.materials.append(matC(.55,pelo=True));return o
def grade(n,m):return [(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(m) for i in range(n)]
def orelha(B,s):
    t=np.linspace(0,1,26);P=[V(.15,.03,1.90),V(.30,.0,2.03),V(.44,-.05,1.90),V(.40,-.11,1.60)];ce=sum(np.outer(b,p) for b,p in zip([(1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3],P))+H;ce[:,0]*=s
    tg=np.gradient(ce,axis=0);tg/=np.linalg.norm(tg,axis=1)[:,None];no=np.outer(1-t,V(s*.1,-.25,1))+np.outer(t,V(s*.75,-.62,.1));no-=(no*tg).sum(1)[:,None]*tg;no/=np.linalg.norm(no,axis=1)[:,None];la=np.cross(tg,no);W=.115*np.sin(np.pi*np.clip(t*.86+.12,0,1))**.62;W[-1]*=.35;a=np.linspace(0,2*np.pi,25)
    v=(ce[:,None]+la[:,None]*(np.cos(a)[None,:]*W[:,None])[...,None]+no[:,None]*(np.sin(a)[None,:]*(.024*np.minimum(1,W/.06))[:,None])[...,None]-no[:,None]*((np.cos(a)**2)[None]*W[:,None]*.22)[...,None]).reshape(-1,3);f=grade(24,25)
    k=sm(np.repeat(t,25),.30,.62);pv=lambda v,k:B.os_(v,'orelha'+('E' if s>0 else 'D'))*(1-k)[:,None]+B.os_(v,'orelhb'+('E' if s>0 else 'D'))*k[:,None];c0,c1=hx('#a04a14'),hx('#5a270c');c=c0+(c1-c0)*np.repeat(t,25)[:,None]
    malhaB(pv(v,k),f,matC(.8),c*.8);r=np.random.default_rng(4);n=16000;q=r.random((n,2))*[25-1e-6,24-1e-6];i,j=q.astype(int).T;fx,fy=(q%1).T;G=lambda A:(A.reshape(26,25,-1)[i,j]*((1-fx)*(1-fy))[:,None]+A.reshape(26,25,-1)[i+1,j]*(fx*(1-fy))[:,None]+A.reshape(26,25,-1)[i,j+1]*((1-fx)*fy)[:,None]+A.reshape(26,25,-1)[i+1,j+1]*(fx*fy)[:,None])
    b=G(v);tt=G(np.repeat(t,25)[:,None])[:,0];nn=G((no[:,None]*np.sin(a)[None,:,None]+la[:,None]*np.cos(a)[None,:,None]*.6).reshape(-1,3));nn/=np.linalg.norm(nn,axis=1)[:,None]+1e-9;td=G(np.repeat(tg,25,0))+r.normal(size=(n,3))*.13;L=.040*r.uniform(.6,1.2,n)[:,None]
    pelo(np.stack([pv(b+L*(td*u+nn*.3*(u-.5*u*u)),sm(tt,.30,.62)) for u in(0,.35,.7,1.)],1),(c0+(c1-c0)*tt[:,None])*r.uniform(.8,1.15,n)[:,None])
def olho(B,s,ab,olha,ti):
    o=OL(s);n,m=64,48;a,b=np.meshgrid(np.linspace(0,2*np.pi,n+1),np.linspace(0,np.pi,m+1));d=np.stack([np.sin(b)*np.cos(a),-np.cos(b),np.sin(b)*np.sin(a)],-1).reshape(-1,3)
    L=V(olha[0]-s*.10,-1,olha[1]);L/=np.linalg.norm(L);R=np.array(Vector((0,-1,0)).rotation_difference(Vector(L)).to_matrix());g=np.repeat(np.linspace(0,np.pi,m+1),n+1);c=np.tile(hx('#fffaf2'),(len(g),1));ir=hx('#7a3d12')+(hx('#c97a2a')-hx('#7a3d12'))*(np.clip(-d[:,2]/.6+.35,0,1))[:,None];c=np.where((g<.64)[:,None],ir*.25,c);c=np.where((g<.58)[:,None],ir,c);c=np.where((g<.34)[:,None],hx('#0c0705'),c)
    malhaB(B.os_(o+d@R.T*.092,'cabeca'),grade(n,m),matC(.08,1),c);e=mat('#ffffff',.3);e.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,1,1,1);e.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=1.0
    for dx,dz,rr in((-.030,.036 if ab>.8 else .012,.0165),(.026,-.030,.007)) if ab>.45 else ():
        q=V(L[0]*.092+dx,0,L[2]*.092+dz);q[1]=-math.sqrt(max(0,.0945**2-q[0]**2-q[2]**2));z=esf(B.os_((o+q)[None],'cabeca')[0],(rr,)*3,e)
    # pálpebras: conchas que giram; a borda leva o cílio
    for cima in(1,0):
        N=40;u=np.linspace(-1,1,N+1);X=u*1.52;bd=(math.radians(li_(-34,52,ab)) if cima else math.radians(li_(-34,-50,ab)));inc=-s*ti*u*.30 if cima else 0*u
        bo=bd*np.cos(X)**.55+inc*np.cos(X);fim=math.radians(150 if cima else -150);q=np.linspace(0,1,15);el=bo[None]+(fim-bo)[None]*q[:,None];rr=np.where(q==0,.0935,.1005)[:,None];rr=np.minimum(.093+q[:,None]*.12,.1015)
        P=np.stack([np.sin(X)[None]*rr,-np.cos(X)[None]*np.cos(el)*rr,np.cos(X)[None]*np.sin(el)*rr],-1);cc=np.tile(LAR*.86,(P.size//3,1));z=malhaB(B.os_(P.reshape(-1,3)+o,'cabeca'),grade(N,14),matC(.65),cc);w=z.modifiers.new('s','SOLIDIFY');w.thickness=.006;w.offset=1
        bv=np.stack([np.sin(X)*.0995,-np.cos(X)*np.cos(bo)*.0995,np.cos(X)*np.sin(bo)*.0995],-1)+o;tubo(B.os_(bv,'cabeca').tolist(),.0052 if cima else .0022,mat('#24100a',.6))
li_=lambda a,b,t:a+(b-a)*t
def raio(c,o,d,alvo,mx=.6):
    """distância em que a pele fica a 'alvo' de cada raio"""
    t=np.zeros(len(o))+mx
    for _ in range(40):
        q=campo(o+d*t[:,None],c)[0]-alvo;t-=q*.8
    return t
def lenco(B):
    c=B.c;m=mat('#2f8f3a',.85);n=72;a=np.linspace(0,2*np.pi,n+1);fr=(1-np.cos(a-0))/2  # 0 = nuca, pi = frente
    dr=np.stack([np.sin(a),np.cos(a),0*a],1);V_=[]
    for q in np.linspace(0,1,9):
        z=1.268-.075*q+.02*(1-fr)-.025*fr;o=np.stack([0*a,0*a,z],1);r=np.minimum(raio(c,o,dr,.030+.012*math.sin(q*math.pi)+.006*np.sin(a*7+q*4)*q),c['pesc']*1.12+.050+.035*q);V_.append(o+dr*r[:,None])
    v=np.array(V_).reshape(-1,3);z=malhaB(B.os_(v,'peito'),grade(n,8),m);w=z.modifiers.new('s','SOLIDIFY');w.thickness=.014
    U,Q=np.meshgrid(np.linspace(-1,1,41),np.linspace(0,1,31));x=(U*(1-Q)**.92*.165*(c['ombro']/.225)**.6).ravel();zz=(1.205-Q*.31+.03*U*U*(1-Q)).ravel();o=np.stack([x,0*x-.02,zz],1);d=np.tile(V(0,-1,0),(len(x),1));r=raio(c,o,d,.054+.007*np.sin(U*5+Q*3).ravel()*(1-Q.ravel()),.45);v=o+d*r[:,None]
    z=malhaB(B.os_(v,'peito'),grade(40,30),m);w=z.modifiers.new('s','SOLIDIFY');w.thickness=.012
    P=np.array([(.10,.42),(-.20,-.02),(-.02,-.02),(-.08,-.40),(.22,.10),(.03,.10),(.20,.42)])*.17;o=np.stack([P[:,0],0*P[:,0]-.02,P[:,1]+1.05],1);r=raio(c,o,np.tile(V(0,-1,0),(7,1)),.078,.45);v=o+np.outer(r,V(0,-1,0));z=malhaB(B.os_(v,'peito'),[(0,1,2,5,6),(2,3,4,5)],mat('#ffcb1f',.5),liso=False);w=z.modifiers.new('s','SOLIDIFY');w.thickness=.01
def monta(B,P,ab=1,olha=(0,0),so=0,ti=.12,des=(0,0,0),ik=None):
    """ab: abertura do olho; so: sobrancelha para cima; ti: tristeza (canto de dentro sobe)"""
    B.pose(P,des,ik);malhaB(B.mv(B.v,B.w),B.f[:,::-1],matC(.8),B.vc);n,k=B.fio.shape[:2];pelo(B.mv(B.fio.reshape(-1,3),np.repeat(B.rw,k,0)).reshape(n,k,3),B.fc*(1+.13*B.ru[:,None]).clip(.7,1.25))
    for s in(1,-1):
        orelha(B,s);olho(B,s,ab,olha,ti);b=[]
        for u in np.linspace(-1,1,9):
            x=s*(.128+u*.062);z=1.868+so*.03+.018*(1-u*u)-u*ti*.03-.007*u;b.append((x,z))
        b=np.array(b);o=np.stack([b[:,0],0*b[:,0],b[:,1]+H[2]],1);r=raio(B.c,o,np.tile(V(0,-1,0),(9,1)),.012,.3);v=B.os_(o-np.outer(r,V(0,1,0)),'cabeca');q=tubo(v.tolist(),.019,mat('#3b1a0c',.9));
        for i,p in enumerate(q.data.splines[0].points):p.radius=[.45,.75,.95,1.05,1.1,1.05,.95,.7,.35][i]
    nz=mat('#1b1210',.22,coat=.6);z=esf(B.os_((V(0,-.485,1.632)+H)[None],'cabeca')[0],(.066,.046,.046),nz);z.rotation_euler=Matrix(B.M['cabeca'][:3,:3]).to_euler()
    for s in(1,-1):esf(B.os_((V(s*.027,-.525,1.618)+H)[None],'cabeca')[0],(.012,.01,.009),mat('#050303',.6))
    # boca por dentro: fundo escuro, língua
    q=esf(B.os_((V(0,-.225,1.515)+H)[None],'queixo')[0],(.100,.09,.035),mat('#4a1012',.6));lg=mat('#e2666b',.35,coat=.3);z=esf(B.os_((V(0,-.315,1.496)+H)[None],'queixo')[0],(.060,.115,.016),lg);z.rotation_euler=Matrix(B.M['queixo'][:3,:3]).to_euler()
    lenco(B)
def foto(n,esc=2.45,tam=(512,512),olho_=(-2.3,-8,1.7),alvo=(0,0,.99),am=40):
    s=bpy.context.scene;s.cycles.samples=am;s.cycles.use_denoising=True;s.render.threads_mode='FIXED';s.render.threads=2;c=s.camera;c.location=olho_;c.rotation_euler=(Vector(alvo)-Vector(olho_)).to_track_quat('-Z','Y').to_euler();c.data.ortho_scale=esc;s.render.resolution_x,s.render.resolution_y=tam;s.render.filepath=os.path.abspath(n);s.render.image_settings.color_mode='RGBA';bpy.ops.render.render(write_still=True)
