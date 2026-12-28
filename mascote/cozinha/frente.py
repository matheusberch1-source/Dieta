# cozinha embutida de frente, com aparelhos grandes: python cozinha_frente.py PASTA SAIDA [largura] [amostras] [modos]
import sys; sys.path.insert(0,sys.argv[1]); import cozinha3d as K
from cozinha3d import *
from mathutils import Matrix
poe0=K.poe
def poe(o):
    o['g']=K.ATUAL or ''; return poe0(o)
K.poe=poe
# grupo: centro antigo, centro novo, tamanho, giro
MUDA={'geladeira':((2.91,0,.05),(3.98,.02,.05),1.35,0),'fogao':((1.99,0,.06),(2.79,.02,.05),1.2,0),'forno':((1.99,0,.06),(2.79,.02,.05),1.2,0),'pressao':((.42,.42,1.0),(.66,.44,1.26),1.3,1.05),'airfryer':((1.13,.4,1.0),(1.62,.42,1.26),1.3,0),'liquidificador':((.4,1.06,1.0),(.58,.4,2.36),.98,pi/2),'sanduicheira':((.42,1.66,1.0),(1.5,.42,2.36),1.34,pi/2),'micro':((.35,2.56,1.0),(2.66,.4,2.36),1.2,pi/2)}
def monta(modo):
    K.cena3(modo); bpy.context.view_layer.update()
    for o in list(bpy.data.objects):
        if o.type in('LIGHT','CAMERA'): bpy.data.objects.remove(o); continue
        g=o['g'] if 'g' in o else 'sanduicheira'   # o pão é a única peça que não passa por poe
        if not g: bpy.data.objects.remove(o); continue
        a,b,s,r=MUDA[g]; o.matrix_world=Matrix.Translation(b)@Matrix.Rotation(r,4,'Z')@Matrix.Scale(s,4)@Matrix.Translation([-q for q in a])@o.matrix_world
    K.ATUAL=None; s=bpy.context.scene; s.world.node_tree.nodes['Background'].inputs[1].default_value=.8
    def luz(loc,alvo,e,t,cor):
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=t; l.color=cor; o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    luz((5.2,5.6,6.2),(2.2,.3,1.6),470,3,(1,.95,.88)); luz((-1.5,5.5,3.2),(2,.3,1.6),170,3.4,(.92,.96,1))
    PAREDE=liso('#fbe7cf',.8); VERDE=liso('#2fa56c',.45,.2); V2=liso('#38b579',.45,.2); PEDRA=liso('#fffaf3',.2,.5); AM=liso('#ffcf4a',.3,.5); MAD=liso('#e0a468',.55); CREME=liso('#fff6ea',.3,.4)
    X=4.62
    caixa(-.1,-.2,-.02,X+.1,0,3.98,PAREDE,.06)
    # chão arredondado
    P=[(-.14,-.2),(X+.14,-.2),(X+.14,.95)]+[(X/2+(X/2+.14)*math.cos(t),.95+.95*math.sin(t)) for t in np.linspace(.02,pi-.02,44)]+[(-.14,.95)]; n=len(P)
    for z0,z1,m in((-.26,-.02,liso('#e8b57c',.6)),(-.03,.012,liso('#f7dcb4',.6))): o=obj(malha([(x,y,z) for z in (z0,z1) for x,y in P],[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],False),m); q=o.modifiers.new('b','BEVEL'); q.width=.05 if z0<-.1 else .01; q.segments=4; q.angle_limit=.7; poe(o)
    o=rev([(.001,.03),(.78,.03),(.82,.02),(.82,0)],liso('#f26d5b',.9),(1.9,1.28,.012)); o.scale.y=.45; o=rev([(.001,.036),(.58,.036),(.58,0)],liso('#fff0df',.9),(1.9,1.28,.014)); o.scale.y=.45; o=rev([(.001,.042),(.36,.042),(.36,0)],AM,(1.9,1.28,.016)); o.scale.y=.45
    # azulejo entre o balcão e a prateleira
    for i in range(9):
        for j in range(3): caixa(.03+i*.375,-.01,1.26+j*.33,.395+i*.375,.02,1.58+j*.33,liso('#ffffff' if (i+j)%2 else '#cfeedd',.2,.5),.014,2)
    # armário de baixo, bancada, laterais, prateleira e armários de cima
    caixa(.04,0,.1,2.2,.8,1.18,VERDE,.02); caixa(.04,0,.0,2.2,.7,.12,liso('#1d7a4d',.6),.01)
    for i in range(2): a=.08+i*1.06; caixa(a,.78,.16,a+1.0,.85,1.12,V2,.03); cano([(a+.22,.9,.98),(a+.5,.91,.98),(a+.78,.9,.98)],.024,AM)
    caixa(.0,0,1.17,2.22,.9,1.26,PEDRA,.03)
    caixa(3.385,0,0,3.43,.86,3.3,VERDE,.012); caixa(-.02,0,1.26,.03,.72,3.3,VERDE,.012)
    caixa(.02,0,2.27,3.4,.8,2.36,MAD,.025)
    for i in range(4):
        a=.0+i*1.155; caixa(a,0,3.3,a+1.15,.76,3.9,VERDE,.02); caixa(a+.04,.74,3.34,a+1.11,.81,3.86,V2,.03); cano([(a+.38,.86,3.45),(a+.575,.87,3.45),(a+.77,.86,3.45)],.022,AM)
def foto(arq,tam,am,modo):
    s=bpy.context.scene; cam=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',cam); bpy.context.collection.objects.link(o); s.camera=o; az=math.radians(97); el=math.radians(13); d=15; A=Vector((2.3,.4,1.8)); v=Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el))); o.location=A+v*d; o.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler(); cam.sensor_width=36; cam.lens=36*d/5.2
    s.render.resolution_x=tam; s.render.resolution_y=int(tam*.97); s.cycles.samples=am; s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    if modo=='mapa': s.cycles.samples=1; s.cycles.use_denoising=False; s.view_settings.view_transform='Raw'; s.cycles.pixel_filter_type='BOX'; s.cycles.filter_width=.01; s.cycles.max_bounces=0
    s.render.filepath=arq; bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    tam=int(sys.argv[3]) if len(sys.argv)>3 else 900; am=int(sys.argv[4]) if len(sys.argv)>4 else 64
    for m in (sys.argv[5].split(',') if len(sys.argv)>5 else ['on','off','mapa']): R.seed(5); monta(m); foto(f'{sys.argv[2]}/f_{m}.png',tam,am,m); print('OK',m,flush=True)
