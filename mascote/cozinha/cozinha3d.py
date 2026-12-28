# cozinha 3D da aba Receitas: python cozinha3d.py PASTA SAIDA quadros(0,5,10) [tamanho] [amostras]
import sys; sys.path.insert(0,sys.argv[1]); from cozinha import *
import cozinha as C
IDS=['fogao','forno','micro','airfryer','liquidificador','pressao','sanduicheira','geladeira']
def liso(c,r=.35,b=0,met=0): 
    m=mat(c,c,rough=r,bump=0,brilho=b); m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=met; return m
def emi(c,f):
    m=bpy.data.materials.new('e'); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']; p.inputs['Emission Color'].default_value=lin(c); p.inputs['Emission Strength'].default_value=f; p.inputs['Base Color'].default_value=lin(c); return m
MODO='on'; ATUAL=None
def poe(o):
    """guarda de qual aparelho é a peça; no modo apagado vira argila, no modo mapa vira cor chapada"""
    if MODO=='mapa':
        m=bpy.data.materials.new('i'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeEmission'); v=(IDS.index(ATUAL)+1)*28/255 if ATUAL else 0; e.inputs[0].default_value=(v,v,v,1); u=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(e.outputs[0],u.inputs[0])
        for s in o.material_slots: s.material=m
        if not o.material_slots: o.data.materials.append(m)
    elif MODO=='off' and ATUAL:
        m=liso('#e9e2da',.55)
        for s in o.material_slots: s.material=m
        if o.type=='CURVE': o.data.materials.clear(); o.data.materials.append(m)
    return o
def caixa(x0,y0,z0,x1,y1,z1,m,r=.03,seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,y1-y0,z1-z0); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if r: b=o.modifiers.new('b','BEVEL'); b.width=r; b.segments=seg; b.limit_method='NONE'
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    try: bpy.ops.object.shade_auto_smooth(angle=.6)
    except Exception: pass
    return poe(o)
def rev(perfil,m,loc,n=64,rot=(0,0,0),s=1): return poe(obj(revol(perfil,n),m,loc,rot,s))
def cil(x,y,z,r,h,m,b=.02,rot=(0,0,0)): return rev([(.001,h),(r-b,h),(r,h-b),(r,b),(r-b,0),(.001,0)],m,(x,y,z),rot=rot)
def cano(p,r,m): return poe(tubo(p,r,m))
def bol(x,y,z,s,m,am=0,sd=0): return poe(obj(bola(3,am,1.6,sd),m,(x,y,z),(0,0,0),s))
def cena3(modo):
    global MODO,ATUAL; MODO=modo; ATUAL=None; cena(); s=bpy.context.scene
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    b=s.world.node_tree.nodes['Background']; b.inputs[1].default_value=.72
    def luz(loc,alvo,e,t,cor):
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=t; l.color=cor; o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    luz((4.2,2.2,5.6),(.8,.8,.8),330,2.2,(1,.94,.86)); luz((1.8,5.2,3.2),(.8,.8,.8),90,3,(.9,.95,1))
    PAREDE=liso('#fbe7cf',.8); PISO=liso('#f3d3a8',.6); VERDE=liso('#2fa56c',.45,.2); VERDE2=liso('#38b579',.45,.2); PEDRA=liso('#fffaf3',.2,.5); INK=liso('#33222a',.3,.4); CREME=liso('#fff6ea',.3,.4); LAR=liso('#ff9a3d',.3,.5); INOX=liso('#c9ced4',.28,.2,.65); VERM=liso('#f0503c',.28,.6); AM=liso('#ffcf4a',.3,.5); MAD=liso('#c98b52',.6); AZ=liso('#7cc8f2',.25,.4)
    W,D=3.35,3.35
    # sala
    def setor(r,z0,z1,m,b):
        P=[(-.16,-.16),(r,-.16)]+[(r*math.cos(t),r*math.sin(t)) for t in np.linspace(.06,pi/2-.06,40)]+[(-.16,r)]; n=len(P); o=obj(malha([(x,y,z) for z in (z0,z1) for x,y in P],[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],False),m); q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=5; q.angle_limit=.7; return poe(o)
    setor(3.52,-.24,0,liso('#e8b57c',.6),.08); setor(3.46,-.02,.015,PISO,.01)
    for i in range(4):
        for j in range(4):
            if (i+j)%2 and math.hypot(1.42+i*.64,1.42+j*.64)<3.42: caixa(.8+i*.64,.8+j*.64,.0,1.42+i*.64,1.42+j*.64,.022,liso('#fbe3c2',.55),.012)
    caixa(-.16,-.16,-.1,W+.12,0,2.72,PAREDE,.05); caixa(-.16,-.155,-.1,-.001,D+.12,2.716,PAREDE,.05)
    # azulejo atrás do balcão
    for i in range(8):
        for j in range(2):
            c='#ffffff' if (i+j)%2 else '#d9f1e3'; caixa(.02+i*.31,-.01,1.02+j*.31,.32+i*.31,.018,1.32+j*.31,liso(c,.2,.5),.012,2)
            caixa(-.01,.02+i*.41,1.02+j*.31,.018,.42+i*.41,1.32+j*.31,liso(c,.2,.5),.012,2)
    # armários de baixo
    def arm(x0,x1,lado,n):
        f=.72
        if lado=='a': caixa(x0,0,.1,x1,f,.93,VERDE,.02)
        else: caixa(0,x0,.1,f,x1,.93,VERDE,.02)
        w=(x1-x0)/n
        for i in range(n):
            a=x0+i*w+.03;b=x0+(i+1)*w-.03
            if lado=='a': caixa(a,f-.02,.15,b,f+.035,.89,VERDE2,.025); cano([(a+.08,f+.07,.78),((a+b)/2,f+.075,.78),(b-.08,f+.07,.78)],.017,AM)
            else: caixa(f-.02,a,.15,f+.035,b,.89,VERDE2,.025); cano([(f+.07,a+.08,.78),(f+.075,(a+b)/2,.78),(f+.07,b-.08,.78)],.017,AM)
    arm(.72,1.5,'a',1); arm(.72,D-.02,'b',3); caixa(0,0,.1,.72,.72,.93,VERDE,.02)
    caixa(0,0,.93,1.52,.8,1.0,PEDRA,.025); caixa(0,.001,.93,.8,D+.02,1.0015,PEDRA,.025)
    # janela
    caixa(-.03,1.75,1.72,.03,3.05,2.5,CREME,.03); caixa(-.02,1.82,1.79,.045,2.37,2.43,emi('#bfe6fb',.75) if modo!='mapa' else INK,.01); caixa(-.02,2.43,1.79,.045,2.98,2.43,emi('#bfe6fb',.75) if modo!='mapa' else INK,.01)
    # prateleira com potes e planta, parede A
    caixa(.12,0,1.98,1.36,.3,2.04,MAD,.02)
    for i,(c,h) in enumerate((('#ff9a3d',.24),('#7cc8f2',.3),('#ffcf4a',.2))): cil(.3+i*.24,.15,2.04,.085,h,liso(c,.25,.5)); cil(.3+i*.24,.15,2.04+h,.09,.045,MAD,.015)
    cil(1.14,.15,2.04,.1,.15,CREME); [bol(1.14+.09*math.cos(a),.15+.07*math.sin(a),2.27+.05*math.sin(a*2),(.075,.075,.1),liso('#46b85e',.6),.1,i%4) for i,a in enumerate(np.linspace(0,5.4,7))]; bol(1.14,.15,2.36,.09,liso('#5ccb70',.6),.1,2)
    # tapete
    rev([(.001,.03),(.62,.03),(.66,.02),(.66,0)],liso('#f26d5b',.9),(1.95,1.95,.02)); rev([(.001,.036),(.46,.036),(.46,.0)],liso('#fff0df',.9),(1.95,1.95,.022)); rev([(.001,.042),(.3,.042),(.3,.0)],liso('#ffcf4a',.9),(1.95,1.95,.024))
    on=modo=='on'
    # fogão: em cima, as bocas; embaixo, o forno
    X0,X1=1.54,2.44
    ATUAL='forno'; caixa(X0,.0,.06,X1,.78,.86,CREME,.03); caixa(X0+.08,.76,.16,X1-.08,.815,.7,INK,.035); caixa(X0+.17,.8,.25,X1-.17,.825,.56,emi('#ff8a1e',1.1) if on else INK,.02); cano([(X0+.14,.87,.665),((X0+X1)/2,.875,.665),(X1-.14,.87,.665)],.024,INOX)
    ATUAL='fogao'; caixa(X0,.0,.86,X1,.8,1.02,CREME,.03); caixa(X0+.05,.05,1.0,X1-.05,.7,1.035,INK,.02)
    for i in range(4): cil(X0+.17+i*.187,.79,.94,.047,.05,VERM,.012,(-pi/2,0,0))
    for i,(x,y) in enumerate(((X0+.25,.22),(X1-.25,.22),(X0+.25,.52),(X1-.25,.52))):
        rev([(.15,0),(.15,.03),(.125,.03),(.125,0)],liso('#5b4a52',.4,.2),(x,y,1.035)); cil(x,y,1.035,.055,.025,INOX,.01)
        if on and i in (1,2,3):
            for k in range(12): a=k*pi/6; bol(x+.095*math.cos(a),y+.095*math.sin(a),1.075,(.02,.02,.04),emi('#3fa7ff',4))
    cil(X0+.25,.24,1.07,.2,.2,VERM,.03); rev([(.001,.055),(.12,.045),(.205,.0),(.2,-.012),(.001,-.01)],INOX,(X0+.25,.24,1.285)); bol(X0+.25,.24,1.36,.032,INK); cano([(X0+.03,.24,1.21),(X0-.02,.24,1.22),(X0-.01,.27,1.22)],.02,INK)
    # coifa
    ATUAL=None; caixa(X0+.05,0,2.0,X1-.05,.62,2.12,INOX,.03); caixa(X0+.27,0,2.1,X1-.27,.34,2.72,INOX,.02)
    # geladeira
    ATUAL='geladeira'; G=AZ; caixa(2.5,.0,.05,3.32,.78,2.28,G,.09,6); caixa(2.52,.74,.1,3.3,.85,1.42,G,.05,5); caixa(2.52,.74,1.47,3.3,.85,2.24,G,.05,5); cano([(2.62,.9,1.0),(2.62,.915,1.15),(2.62,.9,1.32)],.026,CREME); cano([(2.62,.9,1.57),(2.62,.915,1.68),(2.62,.9,1.8)],.026,CREME)
    caixa(2.95,.845,1.75,3.12,.865,1.92,AM,.01); bol(3.13,.862,1.2,(.05,.02,.05),VERM); caixa(2.84,.845,.95,3.02,.86,1.14,CREME,.005)
    # panela de pressão no canto
    ATUAL='pressao'; x,y=.42,.42; cil(x,y,1.0,.27,.34,INOX,.05); rev([(.001,.12),(.1,.115),(.22,.07),(.285,.02),(.285,-.02),(.001,-.02)],INOX,(x,y,1.35)); cil(x,y,1.46,.03,.07,INK,.01); bol(x,y,1.555,(.045,.045,.03),VERM); caixa(x+.02,y-.035,1.37,x+.07,y+.035,1.4,INK,.01); a=.785; cano([(x+.2*math.cos(a),y+.2*math.sin(a),1.385),(x+.36*math.cos(a),y+.36*math.sin(a),1.4),(x+.58*math.cos(a),y+.58*math.sin(a),1.4)],.042,INK)
    # airfryer
    ATUAL='airfryer'; x,y=1.13,.4; rev([(.001,.62),(.14,.61),(.235,.55),(.27,.42),(.285,.1),(.26,.02),(.001,0)],INK,(x,y,1.0),80); caixa(x-.2,y+.17,1.05,x+.2,y+.31,1.32,liso('#4a3740',.35,.4),.05,5); cano([(x,y+.3,1.2),(x,y+.4,1.2),(x,y+.44,1.18)],.04,LAR); o=caixa(x-.11,y+.2,1.4,x+.11,y+.262,1.52,emi('#35e08a',1.1) if on else INK,.02)
    # liquidificador
    ATUAL='liquidificador'; x,y=.4,1.06; rev([(.001,.24),(.12,.24),(.15,.2),(.19,.03),(.18,0),(.001,0)],VERM,(x,y,1.0)); cil(x+.165,y,1.1,.035,.03,CREME,.008,(0,pi/2,0))
    j=bpy.data.materials.new('j'); j.use_nodes=True; p=j.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=lin('#dff3fb'); p.inputs['Alpha'].default_value=.3; p.inputs['Roughness'].default_value=.08
    if modo=='on': rev([(.001,.02),(.105,.02),(.165,.4),(.15,.42),(.001,.42)],liso('#ff7a9a',.35),(x,y,1.25))
    rev([(.12,0),(.2,.58),(.18,.58),(.11,.02)],j if on else CREME,(x,y,1.24)); cil(x,y,1.81,.195,.07,INK,.02); cil(x,y,1.87,.07,.05,INK,.015); cano([(x+.16,y+.05,1.7),(x+.32,y+.1,1.68),(x+.31,y+.1,1.45),(x+.14,y+.05,1.36)],.028,INK)
    # sanduicheira aberta
    ATUAL='sanduicheira'; y=1.66; caixa(.16,y-.27,1.0,.68,y+.27,1.12,LAR,.05,5); caixa(.2,y-.22,1.1,.64,y+.22,1.135,INK,.02)
    if on: tri_=[obj(malha([(-.16,-.16,0),(.16,-.16,0),(.16,.16,0),(-.16,.16,0),(-.16,-.16,.08),(.16,-.16,.08),(.16,.16,.08),(-.16,.16,.08)],[(0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],False),mat('#e8bb76','#d99c4c',.6,.15,.4,7,0,tosta=('#a8641f',3.2,(.45,.75))),(.42,y,1.135),(0,0,.1))]
    o=caixa(-.26,y-.27,0,.26,y+.27,.12,LAR,.05,5); o.location=(.17,y,1.36); o.rotation_euler=(0,-1.25,0); o=caixa(-.21,y-.22,-.0,.21,y+.22,.03,INK,.02); o.location=(.235,y,1.345); o.rotation_euler=(0,-1.25,0)
    # micro-ondas
    ATUAL='micro'; y0,y1=2.12,3.0; caixa(.06,y0,1.0,.64,y1,1.55,CREME,.05,5); caixa(.62,y0+.27,1.07,.665,y1-.05,1.48,INK,.03); caixa(.65,y0+.34,1.14,.675,y1-.12,1.41,emi('#ffc94a',1.0) if on else liso('#54424b',.2,.5),.02); cano([(.7,y0+.24,1.12),(.71,y0+.24,1.27),(.7,y0+.24,1.43)],.02,INOX)
    caixa(.635,y0+.05,1.38,.66,y0+.19,1.46,emi('#35e08a',1.1) if on else INK,.008); [cil(.64,y0+.12,1.27-.1*i,.03,.03,LAR if i==0 else INK,.008,(0,pi/2,0)) for i in range(2)]
    ATUAL=None
    # enfeites do balcão
    cil(.4,3.18,1.0,.1,.14,CREME); [bol(.4+.07*math.cos(a),3.18+.07*math.sin(a),1.2,(.06,.06,.09),liso('#46b85e',.6),.1,i%4) for i,a in enumerate(np.linspace(0,5,5))]
def olha(az,arq,tam,am,modo):
    s=bpy.context.scene; cam=bpy.data.cameras.new('c'); cam.lens=70; o=bpy.data.objects.new('c',cam); bpy.context.collection.objects.link(o); s.camera=o; el=math.radians(27); d=13.4; A=Vector((1.25,1.25,1.07)); v=Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el))); o.location=A+v*d; o.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler(); cam.sensor_width=36; cam.lens=36*d/5.42
    s.render.resolution_x=tam; s.render.resolution_y=int(tam*.92); s.cycles.samples=am; s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    if modo=='mapa': s.cycles.samples=1; s.cycles.use_denoising=False; s.view_settings.view_transform='Raw'; s.render.filter_size=.01; s.cycles.pixel_filter_type='BOX'; s.cycles.filter_width=.01; s.cycles.max_bounces=0
    s.render.filepath=arq; bpy.ops.render.render(write_still=True); bpy.data.objects.remove(o)
if __name__=='__main__':
    dst=sys.argv[2]; q=[int(x) for x in sys.argv[3].split(',')]; tam=int(sys.argv[4]) if len(sys.argv)>4 else 700; am=int(sys.argv[5]) if len(sys.argv)>5 else 40
    for modo in ('on','off','mapa'):
        R.seed(5); cena3(modo)
        for k in q: olha(math.radians(45+(k-5)*4.4),f'{dst}/{modo}_{k:02d}.png',tam,am,modo); print('OK',modo,k,flush=True)
