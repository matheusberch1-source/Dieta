# objetos em 3D: bl/bin/python obj3d.py
import bpy,math,sys
from mathutils import Vector
def lin(h):
    h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(0,2,4))+(1,)
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=48;s.cycles.use_denoising=False;s.render.film_transparent=True;s.view_settings.view_transform='Standard'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.93,.85,1);w.node_tree.nodes['Background'].inputs[1].default_value=.75
    for loc,e,c,z in(((-3,-4,5),420,(1,.93,.82),2.5),((4,-3,1),110,(1,.85,.7),3),((2,4,4),300,(1,.9,.75),2)):
        l=bpy.data.lights.new('l','AREA');l.energy=e;l.color=c;l.size=z;o=bpy.data.objects.new('l',l);o.location=loc;s.collection.objects.link(o);o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;return s,o
def mat(c,r=.4,m=0,t=0,coat=0):
    a=bpy.data.materials.new('m');a.use_nodes=True;p=a.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=lin(c);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m;p.inputs['Transmission Weight'].default_value=t;p.inputs['Coat Weight'].default_value=coat;return a
def poe(o,m,liso=True):
    o.data.materials.append(m)
    if liso and o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
    return o
def rev(pf,m,n=64,loc=(0,0,0),rot=(0,0,0)):
    v=[];f=[]
    for r,z in pf:
        for i in range(n):a=i/n*2*math.pi;v.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(pf)-1):
        for i in range(n):k=(i+1)%n;f.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
    if pf[0][0]<.01:f.append(tuple(range(n))[::-1])
    if pf[-1][0]<.01:f.append(tuple((len(pf)-1)*n+i for i in range(n)))
    me=bpy.data.meshes.new('r');me.from_pydata(v,[],f);o=bpy.data.objects.new('r',me);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;me.update();b=o.modifiers.new('s','SUBSURF');b.levels=b.render_levels=1;return poe(o,m)
def esf(l,s,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,location=l,rotation=rot);o=bpy.context.object;o.scale=s;return poe(o,m)
def tubo(ps,r,m,fecha=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True;s=c.splines.new('NURBS');s.points.add(len(ps)-1)
    for i,p in enumerate(ps):s.points[i].co=(*p,1)
    s.use_endpoint_u=not fecha;s.use_cyclic_u=fecha;s.order_u=3;o=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(o);return poe(o,m)
def corta(a,b):
    b.hide_render=True;m=a.modifiers.new('b','BOOLEAN');m.object=b;m.operation='DIFFERENCE';m.solver='EXACT';
    try:m.material_mode='TRANSFER'
    except Exception:pass
def tira(n,esc,tam=(256,256),olho=(0,-8,1.2),alvo=(0,0,0)):
    s=bpy.context.scene;c=s.camera;c.location=olho;c.rotation_euler=(Vector(alvo)-Vector(olho)).to_track_quat('-Z','Y').to_euler();c.data.ortho_scale=esc;s.render.resolution_x,s.render.resolution_y=tam;s.render.filepath=f'obj/{n}.png';s.render.image_settings.color_mode='RGBA';bpy.ops.render.render(write_still=True)
def maca(k):
    limpa();a=rev([(.001,.62),(.16,.66),(.38,.8),(.68,.78),(.92,.5),(.98,.12),(.88,-.32),(.62,-.7),(.36,-.84),(.16,-.78),(.001,-.72)],mat('#d3121f',.28,coat=.6));polpa=mat('#fbeec2',.6);a.data.materials.append(polpa)
    if k:
        B=[[(.95,-.55,.15),(.95,-.75,-.25),(.75,-.95,.45)],[(-.2,-1.1,.3),(.35,-1.15,-.2),(-.1,-1.05,-.35)],[(-.9,-.6,.25),(-.95,-.5,-.25),(-.55,-1,.0)]]
        for g in B[:k]:
            for p in g:
                e=esf(p,(.46,.46,.42),polpa);corta(a,e)
    tubo([(0,0,.62),(.02,0,.85),(.1,0,1.08)],.045,mat('#5a3418',.8));f=esf((.34,0,1.02),(.27,.12,.03),mat('#4f9d2c',.45),(0,-.35,0));tira(f'maca{k}',2.6,(192,192))
def garrafa():
    limpa();rev([(.001,-1.5),(.42,-1.5),(.5,-1.4),(.5,-.5),(.46,-.35),(.5,-.2),(.5,.55),(.4,.85),(.24,1.0),(.24,1.06)],mat('#3aa3ea',.12,t=.35,coat=.5));rev([(.515,-.05),(.515,.42)],mat('#f4f8fb',.4));rev([(.001,1.42),(.2,1.42),(.27,1.36),(.27,1.04),(.001,1.04)],mat('#1f9d55',.35));tira('garrafa',3.3,(128,256))
def halter():
    limpa();x=(0,math.pi/2,0);f=mat('#2a2d33',.45,.3);rev([(.09,-1.1),(.09,1.1)],mat('#c9ced6',.25,1),rot=x)
    for s in(-1,1):
        for d,r in((.62,.5),(.86,.42)):rev([(.001,-.11),(r-.05,-.11),(r,-.06),(r,.06),(r-.05,.11),(.001,.11)],f if d<.8 else mat('#1f9d55',.4),loc=(s*d,0,0),rot=x)
        rev([(.001,-.05),(.13,-.05),(.13,.05),(.001,.05)],mat('#c9ced6',.25,1),loc=(s*1.04,0,0),rot=x)
    tira('halter',2.5,(256,128),olho=(3.2,-8,2))
def bone():
    limpa();v=mat('#1f9d55',.75);pf=[(math.cos(a)*1.0,math.sin(a)*.86) for a in[i/14*math.pi/2 for i in range(14)]]+[(.001,.86)];rev(pf,v);rev([(1.0,-.16),(1.015,-.1),(1.015,.02),(1.0,.04)],mat('#157a40',.8));esf((0,0,.87),(.1,.1,.06),v)
    for i in range(6):a=i/6*2*math.pi+.52;tubo([(math.cos(a)*math.cos(b)*1.012,math.sin(a)*math.cos(b)*1.012,math.sin(b)*.872) for b in[j/10*1.5 for j in range(11)]],.012,mat('#157a40',.8))
    # aba curva
    V=[];F=[];n=28;m=8
    for j in range(m+1):
        for i in range(n+1):
            a=math.radians(-90+(i/n-.5)*128);t=j/m;L=.78*math.cos((i/n-.5)*math.pi*.93)**.55;r=1.0+t*L;V.append((math.cos(a)*r,math.sin(a)*r,-.12-.16*t*t-.42*((i/n-.5)*2)**2*t))
    for j in range(m):
        for i in range(n):q=j*(n+1)+i;F.append((q,q+1,q+n+2,q+n+1))
    me=bpy.data.meshes.new('a');me.from_pydata(V,[],F);o=bpy.data.objects.new('a',me);bpy.context.scene.collection.objects.link(o);s=o.modifiers.new('s','SOLIDIFY');s.thickness=.06;b=o.modifiers.new('b','SUBSURF');b.render_levels=1;poe(o,v)
    P=[(.05,.42),(-.2,-.02),(-.02,-.02),(-.08,-.36),(.2,.1),(.02,.1),(.16,.42)];me=bpy.data.meshes.new('r');me.from_pydata([(x*.75,0,z*.75) for x,z in P],[],[(0,1,2,5,6),(2,3,4,5)]);o=bpy.data.objects.new('r',me);bpy.context.scene.collection.objects.link(o);o.location=(0,-.93,.42);o.rotation_euler=(-.42,0,0);s=o.modifiers.new('s','SOLIDIFY');s.thickness=.06;poe(o,mat('#ffcf2a',.5),False)
    for q in bpy.context.scene.objects:
        if q.type in('MESH','CURVE'):q.rotation_euler.rotate_axis('Z',0)
    tira('bone',2.9,(288,224),olho=(-2.1,-8,1.6),alvo=(.1,-.2,.15))
def coroa():
    limpa();o=mat('#ffbf1f',.22,1);V=[];F=[];n=120
    for i in range(n):
        a=i/n*2*math.pi;z=.22+.62*(abs(((i/n*5)%1)-.5)*2)**1.25;c,s=math.cos(a),math.sin(a);V+=[(c*.92,s*.92,-.35),(c*1.02,s*1.02,z)]
    for i in range(n):k=(i+1)%n;F.append((2*i,2*k,2*k+1,2*i+1))
    me=bpy.data.meshes.new('c');me.from_pydata(V,[],F);q=bpy.data.objects.new('c',me);bpy.context.scene.collection.objects.link(q);s=q.modifiers.new('s','SOLIDIFY');s.thickness=.07;poe(q,o)
    for z in(-.35,-.08):tubo([(math.cos(a)*.96,math.sin(a)*.96,z) for a in[i/24*2*math.pi for i in range(24)]],.055,o,True)
    for i in range(5):a=(i+0)/5*2*math.pi;esf((math.cos(a)*1.02,math.sin(a)*1.02,.9),(.1,.1,.1),mat(['#e3202e','#2f7fe6','#1fa85a'][i%3],.1,coat=1));a+=math.pi/5;esf((math.cos(a)*.97,math.sin(a)*.97,-.21),(.09,.09,.09),mat(['#2f7fe6','#e3202e'][i%2],.1,coat=1))
    tira('coroa',2.5,(224,192),olho=(-1.5,-8,2.6),alvo=(0,0,.2))
def oculos():
    limpa();p=mat('#15161a',.18,coat=1)
    for s in(-1,1):
        q=rev([(.001,.05),(.36,.05),(.44,.0),(.36,-.05),(.001,-.05)],p,rot=(math.pi/2,0,0),loc=(s*.52,0,0));q.scale=(1.05,.86,1);tubo([(s*.95,0,.12),(s*1.02,.25,.12),(s*1.0,1,.1)],.045,p)
    tubo([(-.14,0,.1),(0,-.04,.16),(.14,0,.1)],.05,p);tira('oculos',2.4,(256,128),olho=(-1.6,-8,.8))
import os;os.makedirs('obj',exist_ok=True)
for q in sys.argv[1:]:eval(q)
