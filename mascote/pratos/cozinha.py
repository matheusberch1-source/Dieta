import bpy, sys, math, random, numpy as np
from mathutils import noise, Vector, Euler
R=random.Random(7); pi=math.pi
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
MAT={}
def mat(c1,c2=None,rough=.5,sss=.0,bump=.25,esc=9,brilho=0,tosta=None,grelha=None,det=4,borda=None,grao=None):
    k=repr((c1,c2,rough,sss,bump,esc,brilho,tosta,grelha,det,borda,grao))
    if k in MAT: return MAT[k]
    m=bpy.data.materials.new('m'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; p=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); oi=N.new('ShaderNodeObjectInfo'); add=N.new('ShaderNodeVectorMath'); add.operation='ADD'; mul=N.new('ShaderNodeMath'); mul.operation='MULTIPLY'; mul.inputs[1].default_value=37
    L.new(oi.outputs['Random'],mul.inputs[0]); L.new(tc.outputs['Object'],add.inputs[0]); L.new(mul.outputs[0],add.inputs[1]); V=add.outputs[0]
    def ns(s,d=det,r=.55):
        n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=d; n.inputs['Roughness'].default_value=r; L.new(V,n.inputs['Vector']); return n.outputs[0]
    def ramp(f,a,b):
        r=N.new('ShaderNodeMapRange'); r.inputs[1].default_value=a; r.inputs[2].default_value=b; r.interpolation_type='SMOOTHSTEP'; L.new(f,r.inputs[0]); return r.outputs[0]
    def mix(f,a,b):
        x=N.new('ShaderNodeMix'); x.data_type='RGBA'; L.new(f,x.inputs[0])
        for s,i in ((a,6),(b,7)):
            if isinstance(s,tuple): x.inputs[i].default_value=s
            else: L.new(s,x.inputs[i])
        return x.outputs[2]
    a=lin(c1); b=lin(c2 or c1); ma=N.new('ShaderNodeMath'); ma.operation='ADD'; h=N.new('ShaderNodeMath'); h.operation='MULTIPLY'; h.inputs[1].default_value=.45
    L.new(oi.outputs['Random'],h.inputs[0]); nn=ramp(ns(esc),.35,.68); h2=N.new('ShaderNodeMath'); h2.operation='MULTIPLY'; h2.inputs[1].default_value=.6; L.new(nn,h2.inputs[0]); L.new(h.outputs[0],ma.inputs[0]); L.new(h2.outputs[0],ma.inputs[1])
    cor=mix(ma.outputs[0],a,b)
    if tosta: cor=mix(ramp(ns(tosta[1],5,.6),*tosta[2]),cor,lin(tosta[0]))
    if grao: cor=mix(ramp(ns(grao[1],2,.5),*grao[2]),cor,lin(grao[0]))
    if borda:  # cor na lateral: o que não olha para cima
        g=N.new('ShaderNodeNewGeometry'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'],s.inputs[0]); cor=mix(ramp(s.outputs[2],borda[1],borda[2]),lin(borda[0]),cor)
    if grelha:
        w=N.new('ShaderNodeTexWave'); w.bands_direction='Y'; w.inputs['Scale'].default_value=grelha[1]; w.inputs['Distortion'].default_value=1.2; w.inputs['Detail Scale'].default_value=1.5; L.new(tc.outputs['Object'],w.inputs['Vector']); g=N.new('ShaderNodeNewGeometry'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'],s.inputs[0]); q=N.new('ShaderNodeMath'); q.operation='MULTIPLY'; L.new(ramp(w.outputs[1],.72,.92),q.inputs[0]); L.new(ramp(s.outputs[2],.4,.8),q.inputs[1]); cor=mix(q.outputs[0],cor,lin(grelha[0]))
    L.new(cor,p.inputs['Base Color']); p.inputs['Roughness'].default_value=rough
    if sss: p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Scale'].default_value=.05; p.inputs['Subsurface Radius'].default_value=(1,.6,.35)
    if brilho: p.inputs['Coat Weight'].default_value=brilho; p.inputs['Coat Roughness'].default_value=.12
    if bump:
        bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=bump; bu.inputs['Distance'].default_value=.02; L.new(ns(esc*3,6,.6),bu.inputs['Height']); L.new(bu.outputs[0],p.inputs['Normal'])
    MAT[k]=m; return m
def obj(me,m,loc=(0,0,0),rot=(0,0,0),s=(1,1,1)):
    o=bpy.data.objects.new('o',me); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; o.scale=s if isinstance(s,tuple) else (s,s,s)
    if m is not None:
        if not me.materials: me.materials.append(m)
        o.material_slots[0].link='OBJECT'; o.material_slots[0].material=m
    return o
def malha(v,f,liso=True):
    me=bpy.data.meshes.new('x'); me.from_pydata([tuple(map(float,q)) for q in v],[],f); me.update()
    if liso: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return me
def ico(sub=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1); o=bpy.context.object; me=o.data; v=np.array([q.co[:] for q in me.vertices]); f=[tuple(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o); return v,f
_I={}
def bola(sub=3,am=.0,fr=1.6,sd=0,caixa=0,am2=0):
    """pedaço orgânico: esfera (ou cubo arredondado) com relevo"""
    k=(sub,am,fr,sd,caixa,am2)
    if k in _I: return _I[k]
    v,f=ico(sub)
    if caixa: 
        q=np.abs(v)**(2+caixa*6); v=v/(q.sum(1)**(1/(2+caixa*6)))[:,None]
    o=[]
    for p in v:
        d=1+am*noise.noise(Vector(p*fr)+Vector((sd*7.3,sd*3.1,0)))*2+(am2*noise.noise(Vector(p*fr*3.7)+Vector((0,sd*5.1,9)))*2 if am2 else 0); o.append(p*d)
    _I[k]=malha(o,f); return _I[k]
def revol(perfil,n=96,onda=0,sd=0):
    v=[];f=[]
    for r,z in perfil:
        for i in range(n):
            a=2*pi*i/n; rr=r*(1+onda*noise.noise(Vector((math.cos(a)*1.4,math.sin(a)*1.4,sd)))*2); v.append((rr*math.cos(a),rr*math.sin(a),z))
    for j in range(len(perfil)-1):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    return malha(v,f)
LOUCA=lambda c='#fbfaf8':mat(c,c,rough=.22,bump=0,brilho=.6)
def prato(c='#fbfaf8'):
    obj(revol([(0.001,.03),(.62,.03),(.7,.045),(.75,.08),(.9,.125),(.92,.13),(.925,.118),(.9,.105),(.7,-.02),(0.001,-.02)],160),LOUCA(c)); return .032
def tigela(c='#fbfaf8',r=.92,h=.55):
    p=[(.001,.05)]+[(r*math.sin(t)*.985,.05+h*(1-math.cos(t))) for t in np.linspace(.15,pi/2,18)]; e=p[-1]; p+= [(r+.025,e[1]+.012),(r+.05,e[1]-.005)]+[(r*1.05*math.sin(t),.0+(h+.04)*(1-math.cos(t))) for t in np.linspace(pi/2-.03,.35,14)]+[(.35,-.05),(.001,-.05)]
    obj(revol(p,160),LOUCA(c)); return h
class Monte:
    def __init__(s,x,y,rx,ry=None,h=.2,rot=0,z=.03,q=.6): s.x,s.y,s.rx,s.ry,s.h,s.a,s.z,s.q=x,y,rx,ry or rx,h,rot,z,q
    def em(s,u,v):
        d=min(1,math.hypot(u,v)); c,k=math.cos(s.a),math.sin(s.a); X,Y=u*s.rx,v*s.ry; return s.x+X*c-Y*k,s.y+X*k+Y*c,s.z+s.h*(1-d*d)**s.q
def monte(D,m,am=.12,fr=3,n=40,sd=0,enc=.93):
    v=[];f=[];anel=26
    for j in range(anel+1):
        for i in range(n*2):
            a=pi*i/n; r=j/anel*(1+am*noise.noise(Vector((math.cos(a)*1.7,math.sin(a)*1.7,sd+D.x*3)))*.75); x,y,z=D.em(r*math.cos(a)*enc,r*math.sin(a)*enc) if r*enc<=1 else (*D.em(r*math.cos(a)*enc,r*math.sin(a)*enc)[:2],D.z)
            z+=am*D.h*noise.noise(Vector((x*fr*2,y*fr*2,sd)))*(1-(j/anel)**3)*1.5; v.append((x,y,z if j<anel else D.z-.03))
    for j in range(anel):
        for i in range(n*2): f.append((j*n*2+i,j*n*2+(i+1)%(n*2),(j+1)*n*2+(i+1)%(n*2),(j+1)*n*2+i))
    return obj(malha(v,f),m)
def espalha(L,m,n,D,s,giro=.5,sobe=.0,js=.2,ate=1,dentro=0):
    """distribui n pedaços sobre um monte; s = (x,y,z) meio tamanho"""
    s=s if isinstance(s,tuple) else (s,s,s); of=R.random()*6
    for i in range(n):
        r=dentro+(ate-dentro)*math.sqrt((i+.5)/n); a=i*2.39996+of; u=r*math.cos(a)+R.uniform(-.06,.06); v=r*math.sin(a)+R.uniform(-.06,.06); x,y,z=D.em(u,v); k=R.uniform(1-js,1+js); mm=m[R.randrange(len(m))] if isinstance(m,list) else m
        obj(L[R.randrange(len(L))],mm,(x,y,z+sobe+R.uniform(0,s[2]*.5)),(R.uniform(-giro,giro),R.uniform(-giro,giro),R.uniform(0,2*pi)),(s[0]*k,s[1]*k,s[2]*k))
def tubo(pts,r,m,ciclo=False,res=6):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=2; c.resolution_u=res; sp=c.splines.new('NURBS'); sp.points.add(len(pts)-1); sp.order_u=4; sp.use_endpoint_u=True
    for q,p in zip(sp.points,pts): q.co=(*p,1)
    o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def pecas(sub,am,fr=1.6,caixa=0,am2=0,n=4,sd=0): return [bola(sub,am,fr,i+sd,caixa,am2) for i in range(n)]
# ---------- ingredientes ----------
def arroz(D,c=('#ffffff','#fbf4e4'),n=1100): monte(D,mat('#f6efdf','#e9dfc8',.6,.2),.1,enc=.95); espalha(pecas(2,.04),mat(*c,.38,.35,bump=.05),n,D,(.036,.0125,.012),.5,.004,.15)
def feijao(D,n=170,c=('#7a3f22','#a8623a'),caldo='#6b3218'): monte(Monte(D.x,D.y,D.rx,D.ry,D.h*.8,D.a,D.z),mat(caldo,'#7f4526',.2,.1,bump=.1,brilho=.6),.1,enc=1); espalha([bola(3,.05,1.2,i,.1) for i in range(4)],mat(*c,.25,.15,bump=.05,brilho=.55),n,D,(.05,.031,.027),.5,.0,.15)
CARNEF=lambda:mat('#e0a55e','#c57f3a',.42,.2,.35,7,.35,tosta=('#8a4a1c',5,(.5,.72)))
def file(x,y,rot,c=.42,l=.2,fatias=6,h=.075,m=None,z=.05,grelha=True,int_='#f7e6cf'):
    """filé grelhado, cortado em fatias um pouco abertas"""
    top=m or mat('#e2ab66','#cc8a42',.4,.2,.3,6,.4,tosta=('#9a5522',6,(.52,.75)),grelha=('#5a2a10',.42) if grelha else None,borda=(int_,.25,.6))
    cs,sn=math.cos(rot),math.sin(rot)
    for i in range(fatias):
        t=(i+.5)/fatias*2-1; w=l*(1-.45*abs(t)**2.2); X=t*c*1.08; obj(bola(4,.05,1.3,i+3,.55,.015),top,(x+X*cs,y+X*sn,z+h*.9),(R.uniform(-.05,.05),.22,rot),(c/fatias*1.08,w,h))
def cubos(D,n,s,m,am=.08,giro=.4,z=.8): espalha(pecas(3,am,1.5,.7,.02),m,n,D,(s,s*.85,s*z),giro,s*.25)
def moida(D,n=420,c=('#7d4526','#a4663c')): monte(D,mat('#6d3a1f','#8a4f2c',.5),.2); espalha(pecas(3,.28,1.8,0,.12),mat(*c,.42,.1,.5,8,.25),n,D,(.043,.034,.03),.8,.005,.35)
def desfiado(D,n=150,c=('#f6dcae','#dfae6c')):
    monte(D,mat('#ecd2a8','#dcb884',.55,.1),.25); m=mat(*c,.45,.2,.3,12,.1)
    for i in range(n):
        r=math.sqrt((i+.5)/n)*.95; a=i*2.4; x,y,z=D.em(r*math.cos(a),r*math.sin(a)); d=R.uniform(0,2*pi); l=R.uniform(.06,.13); p=[]
        for t in (-1,-.4,.3,1): p.append((x+l*t*math.cos(d)+R.uniform(-.02,.02),y+l*t*math.sin(d)+R.uniform(-.02,.02),z+.018+(1-t*t)*.02+R.uniform(-.008,.01)))
        tubo(p,R.uniform(.009,.017),m)
def folha(x,y,z,t,rot,c=('#5fae3a','#8fd05a'),inc=.3,onda=.16):
    v=[];f=[];n=30;q=14; sd=R.random()*50
    for j in range(q+1):
        for i in range(n+1):
            a=(i/n-.5)*pi*1.25; r=j/q; b=r**2*onda; X=r*math.cos(a)*t; Y=r*math.sin(a)*t*.8; v.append((X,Y,b*t*math.sin(a*9+sd+r*3)+r*r*inc*t+.05*t*noise.noise(Vector((X*6,Y*6,sd)))))
    for j in range(q):
        for i in range(n): k=j*(n+1)+i; f.append((k,k+1,k+n+2,k+n+1))
    obj(malha(v,f),mat(*c,.4,.25,.3,5,.15),(x,y,z),(R.uniform(-.1,.1),R.uniform(-.1,.1),rot))
def salada(D,n=11,t=.27,c=None):
    for i in range(n):
        r=.75*math.sqrt((i+.3)/n); a=i*2.4+R.random()*.4; x,y,z=D.em(r*math.cos(a)*.7,r*math.sin(a)*.7); folha(x,y,z*.6+.04+.01*i,t*R.uniform(.8,1.1),a+D.a+R.uniform(-.5,.5),c or R.choice([('#4f9d2f','#86c94e'),('#6fb93e','#b4e07a'),('#3f8a2c','#6cb33f')]))
def tomatinho(x,y,z,s=.075,rot=None):
    a=rot if rot is not None else R.uniform(0,6); e=(R.uniform(-.35,.35),R.uniform(-.35,.35),a); obj(bola(4,.01),mat('#e2331f','#c81f12',.18,.2,.02,4,.7),(x,y,z),e,(s,s,s*.62))
    o=obj(revol([(.001,1),(.86,1),(.93,.97)],40),mat('#ee6a48','#f58d64',.2,.4,.15,6,.7),(x,y,z),e,(s,s,s*.63)); rt=Euler(e).to_matrix()
    for k in range(3):
        b=k*2*pi/3; p=rt@Vector((math.cos(b)*.45*s,math.sin(b)*.45*s,s*.62)); obj(bola(3,.05),mat('#f7a03a','#ef7c2d',.15,.4,.0,5,.8),(x+p.x,y+p.y,z+p.z),(e[0],e[1],a+b),(s*.3,s*.2,s*.06))
def rodela(x,y,z,s=.15,inc=(0,0),c=('#e2331f','#ef6a4a')):
    e=(inc[0],inc[1],R.uniform(0,6)); obj(revol([(.001,.1),(.86,.1),(.97,.06),(1,0),(.97,-.06),(.001,-.1)],60,.02),mat(c[1],c[1],.2,.3,.1,5,.6,borda=(c[0],.4,.75)),(x,y,z),e,s); rt=Euler(e).to_matrix()
    for k in range(5):
        b=k*2*pi/5; p=rt@Vector((math.cos(b)*.55*s,math.sin(b)*.55*s,.1*s)); obj(bola(3,.06),mat('#f6a340','#e8702a',.15,.4,.05,9,.8),(x+p.x,y+p.y,z+p.z),(e[0],e[1],e[2]*0+b),(s*.24,s*.15,s*.03))
def brocolis(x,y,z,s=.17,rot=0):
    a=rot; d=Vector((math.cos(a),math.sin(a),0)); tubo([(x-d.x*s*1.2,y-d.y*s*1.2,z),(x-d.x*s*.5,y-d.y*s*.5,z+.02),(x,y,z+.04)],s*.2,mat('#9ccf6a','#b8de88',.4,.3,.1))
    L=pecas(3,.12,3,0,.12)
    for i in range(26):
        u=R.uniform(0,1); th=i*2.4; r=s*math.sqrt(u); obj(L[i%4],mat('#58ab3a','#3f8d2c',.55,.2,.5,16),(x+r*math.cos(th)*.95,y+r*math.sin(th)*.95,z+.05+s*.62*math.sqrt(1-u*.9)),(R.random(),R.random(),R.random()*6),s*R.uniform(.27,.36))
    vv=[];
    for i in range(150):
        u=R.random(); th=R.uniform(0,2*pi); r=s*1.12*math.sqrt(u); obj(bola(2,.1),mat('#7cc552','#56a63a',.6,.2,.2),(x+r*math.cos(th),y+r*math.sin(th),z+.06+s*.98*math.sqrt(max(0,1-u*.85))),(0,0,0),s*R.uniform(.05,.085))
def salsa(D,n=26,s=.017,c=('#3f8f2b','#62b13f'),alto=.01):
    v=[(-1,0,0),(-.3,.5,.1),(.2,.25,.05),(1,.5,.15),(.6,0,0),(1,-.5,.1),(.2,-.25,.05),(-.3,-.5,.1)]; me=malha(v,[(0,1,2,4,6,7),(2,3,4),(4,5,6)])
    espalha([me],mat(*c,.5,.2,0),n,D,(s,s,s),.6,alto,.4)
def banana(x,y,z,s=.12,e=None):
    e=e or (R.uniform(-.2,.2),R.uniform(-.2,.2),R.uniform(0,6)); obj(revol([(.001,.14),(.9,.14),(1,.09),(1,-.09),(.9,-.14),(.001,-.14)],48,.03,R.random()*9),mat('#fbf0c4','#f3dd9a',.4,.4,.12,6,.3,borda=('#efd98f',.3,.7)),(x,y,z),e,s); rt=Euler(e).to_matrix()
    for k in range(3):
        for t in (.16,.3,.44):
            b=k*2*pi/3; p=rt@Vector((math.cos(b)*t*s,math.sin(b)*t*s,.143*s)); obj(bola(2,.1),mat('#a9793a','#8a5a26',.5,0,0),(x+p.x,y+p.y,z+p.z),(e[0],e[1],e[2]*0+b),(s*.055,s*.02,s*.012))
def morango(x,y,z,s=.13,rot=0,meio=False):
    v,f=ico(4); o=[]
    for p in v:
        t=(p[0]+1)/2; k=(1-t**2.2*.62)*(1 if t>.12 else .75+t*2); o.append((p[0]*1.18,p[1]*k,p[2]*k*(.5 if meio and p[2]>0 else 1)))
    obj(malha(o,f),mat('#e0202a','#c3121f',.2,.35,.1,5,.75),(x,y,z),(0,.1,rot),s)
    c,k=math.cos(rot),math.sin(rot)
    for i in range(38):
        a=R.uniform(-1.4,1.4); X=R.uniform(-.8,.95); t=(X/1.18+1)/2; rr=math.sqrt(max(0,1-(X/1.18)**2))*(1-t**2.2*.62); Y=rr*math.sin(a); Z=rr*math.cos(a); obj(bola(2),mat('#f6d264','#e9b843',.3,0,0),(x+(X*c-Y*k)*s,y+(X*k+Y*c)*s,z+Z*s*1.0),(0,0,rot),(s*.055,s*.03,s*.025))
    for i in range(6):
        a=i*pi/3; X=-1.05; folha(x+(X*c)*s,y+(X*k)*s,z+s*.35,s*.62,rot+pi+(i-2.5)*.5,('#4c9a34','#7cc251'),.2,.05)
def mirtilo(x,y,z,s=.06): obj(bola(3,.02),mat('#33416f','#4c5a92',.45,.1,.1,5,.1),(x,y,z),(0,0,0),s); obj(revol([(.42,.93),(.3,1.02),(.22,.9),(.001,.86)],12,.1),mat('#232c50','#2c355c',.6,0,0),(x,y,z),(R.uniform(-.5,.5),R.uniform(-.5,.5),0),s)
def aveia(D,n=70,s=.032): espalha([bola(3,.1,1.2,i) for i in range(3)],mat('#ecd4a2','#d6b276',.6,.15,.4,8),n,D,(s,s*.72,s*.18),.5,.005,.3)
def liquido(z,r,m,am=.006,fr=5,sd=0):
    v=[];f=[];n=90;a=34
    for j in range(a+1):
        for i in range(n):
            t=2*pi*i/n;q=r*j/a;x,y=q*math.cos(t),q*math.sin(t);v.append((x,y,z+am*2*noise.noise(Vector((x*fr,y*fr,sd)))*(1-(j/a)**4)))
    for j in range(a):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    return obj(malha(v,f),m)
def fio(pts,r,m): tubo(pts,r,m)
def queijo_ralado(D,n=60,c=('#ffe9a6','#f7cf6a'),l=.06):
    m=mat(*c,.4,.35,.05,5,.2)
    for i in range(n):
        r=math.sqrt((i+.5)/n)*.9;a=i*2.4;x,y,z=D.em(r*math.cos(a),r*math.sin(a));d=R.uniform(0,6);tubo([(x-l*math.cos(d)*.6,y-l*math.sin(d)*.6,z+.012),(x,y,z+.03),(x+l*math.cos(d+.4)*.6,y+l*math.sin(d+.4)*.6,z+.012)],.008,m)
def meialua(m,rec,r=.68,h=.1,rot=0,x=0,y=0,z=.05):
    """massa fina dobrada ao meio, com o recheio aparecendo na abertura (a reta fica embaixo)"""
    v=[];f=[];n=60;q=20; sd=R.random()*40
    for cam,(zz,es) in enumerate(((0,1),(1,1))):
        for j in range(q+1):
            for i in range(n+1):
                a=pi*i/n; t=j/q; rr=r*t*(1+.03*noise.noise(Vector((math.cos(a)*2,math.sin(a)*2,sd+cam)))*2); X=rr*math.cos(a); Y=rr*math.sin(a)*.98; k=(1-t**3); Z=(.02 if not cam else .03+h*1.5*k**.7*(.55+.45*math.sin(a)**.5))+.012*noise.noise(Vector((X*5,Y*5,sd)))*2
                if cam: Y+=.05
                v.append((X,-Y,Z))
        b=cam*(q+1)*(n+1)
        for j in range(q):
            for i in range(n): k=b+j*(n+1)+i; f.append((k,k+1,k+n+2,k+n+1))
    o=obj(malha(v,f),m,(x,y,z),(0,0,rot)); o.modifiers.new('s','SOLIDIFY').thickness=.022; rec(); return o
def tortilha(L,rot,x,y,z,m,rec,r=.15):
    """rolinho cortado: tubo com o recheio na ponta"""
    v=[];f=[];n=40;q=16;sd=R.random()*30
    for j in range(q+1):
        for i in range(n):
            a=2*pi*i/n;t=j/q;k=1 if t>.12 else .55+.45*math.sin(t/.12*pi/2);rr=r*k*(1+.05*noise.noise(Vector((math.cos(a)*1.5,math.sin(a)*1.5,t*3+sd)))*2);v.append((-L/2+L*t,rr*math.cos(a),rr*math.sin(a)*.86))
    for j in range(q):
        for i in range(n): f.append((j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n))
    f.append(tuple(range(n))); o=obj(malha(v,f),m,(x,y,z),(0,0,rot)); o.modifiers.new('s','SOLIDIFY').thickness=.018
    c,k=math.cos(rot),math.sin(rot)
    for i in range(46):
        a=i*2.4;q2=r*.8*math.sqrt((i+.5)/46);X=L/2-.02+R.uniform(-.02,.05);Y=q2*math.cos(a);Z=q2*math.sin(a)*.84;mm,s=rec[i%len(rec)];obj(bola(3,.18,1.7,i%4,.4,.05),mm,(x+X*c-Y*k,y+X*k+Y*c,z+Z),(R.random()*3,R.random()*3,R.random()*3),tuple(q*s for q in (1,.8,.7)))
def fatia_pao(x,y,z,s,rot,inc=(0,0),h=.07,m=None):
    v=[];f=[];n=56
    def pf(a): 
        c,k=math.cos(a),math.sin(a);p=5;r=(abs(c)**p+abs(k)**p)**(-1/p);X=r*c;Y=r*k*.95
        if Y>0: Y*=1.05+.1*math.cos(X*2.4); X*=1.04
        return X,Y
    A=[(1,-1),(1.0,.75),(.95,1),(.6,1.0),(.3,1.01),(.02,1.0)]
    for k,zz in A:
        for i in range(n):
            X,Y=pf(2*pi*i/n);v.append((X*k*s,Y*k*s,zz*h))
    for j in range(len(A)-1):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    f.append(tuple((len(A)-1)*n+i for i in range(n)));f.append(tuple(reversed(range(n))))
    return obj(malha(v,f),m or mat('#efc98a','#e2ad62',.6,.15,.7,7,0,tosta=('#b9752f',3.2,(.45,.75)),borda=('#a8642a',.25,.7)),(x,y,z),(inc[0],inc[1],rot))
def panqueca(x,y,z,r,h=.06,sd=0): return obj(revol([(.001,h),(r*.7,h*1.02),(r*.9,h*.9),(r*.985,h*.45),(r,0),(r*.985,-h*.45),(r*.9,-h*.85),(.001,-h*.9)],90,.02,sd),mat('#d98f3e','#c4742a',.5,.15,.15,3,.1,tosta=('#a4561c',2.6,(.4,.75)),borda=('#f5d798',.35,.8)),(x,y,z))
def omelete(D,m=None): return monte(D,m or mat('#fbd25a','#f3b833',.35,.3,.35,4,.3,tosta=('#c77d22',4,(.55,.8))),.08,2.5,enc=1)
def ovofrito(x,y,z,s=.3):
    v=[];f=[];n=80;q=16;sd=R.random()*20
    for j in range(q+1):
        for i in range(n):
            a=2*pi*i/n;t=j/q;r=t*s*(1+.22*noise.noise(Vector((math.cos(a)*1.3,math.sin(a)*1.3,sd)))*2);v.append((r*math.cos(a),r*math.sin(a),.035*(1-t**4)+.01*noise.noise(Vector((r*math.cos(a)*9,r*math.sin(a)*9,sd)))))
    for j in range(q):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    obj(malha(v,f),mat('#ffffff','#f7f3e8',.25,.4,.15,5,.5),(x,y,z)); obj(bola(4,.01),mat('#ffb21c','#f79a0c',.12,.4,.02,4,.8),(x+.01,y,z+.03),(0,0,0),(s*.4,s*.4,s*.24))
def macarrao(D,n=120,c=('#f6d88f','#eec268'),r=.0165):
    monte(Monte(D.x,D.y,D.rx,D.ry,D.h*.8,D.a,D.z),mat('#e2b765','#d3a04a',.5,.2),.1); m=mat(*c,.3,.35,.05,6,.35)
    for i in range(n):
        q=R.uniform(.12,.93);of=R.uniform(0,2*pi);ex=R.uniform(-.1,.1);ey=R.uniform(-.1,.1);p=[];T=R.uniform(2.2,4.6)
        for t in np.linspace(0,T,14):
            rr=q+.05*math.sin(t*2.3+i);x,y,z=D.em(rr*math.cos(t+of)*.95+ex*(1-q),rr*math.sin(t+of)*.95+ey*(1-q));p.append((x,y,z+.02+.022*math.sin(t*3+i)+R.uniform(0,.02)))
        tubo(p,r,m)
def pure(D,c=('#f7e3a4','#efd081'),tosta=None): return monte(D,mat(*c,.45,.35,.25,6,.15,tosta=tosta),.3,5)
def copo(c1,c2,alt=1.5,r=.5,topo=None):
    g=bpy.data.materials.new('vidro');g.use_nodes=True;p=g.node_tree.nodes['Principled BSDF'];p.inputs['Alpha'].default_value=.16;p.inputs['Roughness'].default_value=.06;p.inputs['Base Color'].default_value=(1,1,1,1)
    obj(revol([(.001,0),(r*.76,0),(r*.8,.03),(r,alt),(r*.965,alt+.01),(r*.93,alt),(r*.93,alt-.05)],96),g); z=alt-.17; m=mat(c1,c2,.35,.4,.1,7,.2)
    obj(revol([(.001,.07),(r*.72,.07),(r*.775,.1),(r*.925,z),(r*.86,z+.018),(r*.5,z+.012),(.001,z+.012)],96),m); return z
# ---------- cena ----------
def cena():
    bpy.ops.wm.read_factory_settings(use_empty=True); MAT.clear(); _I.clear(); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=48; c.use_denoising=True; c.max_bounces=6; c.transparent_max_bounces=8; s.render.film_transparent=True; c.film_transparent_glass=True; s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.exposure=.0
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(1,.98,.95,1); b.inputs[1].default_value=.78
    def luz(loc,e,t,cor):
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=t; l.color=cor; o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    luz((-2.6,2.4,3.6),165,1.6,(1,.95,.87)); luz((3,-1.5,3),32,3,(.9,.95,1))
def foto(arq,tam=288,inc=24,alvo=(0,0,.08),larg=1.94,am=48):
    s=bpy.context.scene; cam=bpy.data.cameras.new('c'); cam.type='PERSP'; cam.lens=85; cam.sensor_width=36; o=bpy.data.objects.new('c',cam); bpy.context.collection.objects.link(o); s.camera=o; d=larg*85/36; a=math.radians(inc); v=Vector((0,-math.sin(a),math.cos(a))); A=Vector(alvo); o.location=A+v*d; o.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler()
    s.render.resolution_x=s.render.resolution_y=tam; s.cycles.samples=am; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.filepath=arq; bpy.ops.render.render(write_still=True)
