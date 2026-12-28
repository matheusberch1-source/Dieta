import sys; sys.path.insert(0,sys.argv[1]); from cozinha import *
VERDE=('#3f8f2b','#62b13f')
BDOCE=lambda:mat('#f28c32','#e06f1c',.4,.3,.25,7,.25,tosta=('#a8501a',6,(.6,.8)))
FR=lambda:mat('#e6b06a','#d08f45',.4,.2,.35,7,.35,tosta=('#8f4d1d',5,(.52,.74)))
PRATOS={}
def d(i,**k):
    def w(f): PRATOS[i]=(f,k); return f
    return w
def trio(prot):
    prato(); arroz(Monte(-.3,.2,.4,.36,.2,.3)); feijao(Monte(.3,.27,.35,.3,.12,-.3)); prot(); salada(Monte(.5,-.24,.16,.16,.05),5,.17); tomatinho(.52,-.2,.14,.07); tomatinho(.44,-.35,.13,.066)
@d(17)
def _(): trio(lambda:file(-.12,-.36,.12,.4,.19,6))
@d(18)
def _(): trio(lambda:file(-.12,-.36,.12,.4,.19,6,m=mat('#7a4327','#5d2f1b',.4,.15,.4,7,.4,tosta=('#3c1c10',5,(.5,.75)),borda=('#b5624a',.25,.6))))
@d(0)
def _():
    prato()
    for i in range(4): panqueca(R.uniform(-.03,.03),R.uniform(-.03,.03),.1+i*.12,.56-.012*i,.062,i)
    z=.53
    for i,(x,y) in enumerate(((-.2,.1),(.02,.18),(.2,.06),(.1,-.14),(-.13,-.13),(0,.02))): banana(x,y,z+.03+(.05 if i==5 else 0),.135)
    m=mat('#c26a12','#a9540a',.08,.4,0,3,1); liq=Monte(0,0,.4,.36,.03,0,z-.01); monte(liq,m,.3,enc=1)
    for a in (-1.9,-1.2,-.3,.6,2.5): tubo([(.34*math.cos(a),.32*math.sin(a),z),(.5*math.cos(a),.5*math.sin(a),z-.02),(.575*math.cos(a),.575*math.sin(a),z-.1),(.585*math.cos(a),.585*math.sin(a),z-.26)],.03,m)
@d(28,inc=14)
def _():
    prato(); obj(revol([(.001,.05),(.68,.05),(.72,.1),(.78,.1),(.82,.05),(.82,.01),(.001,.0)],120,.012),mat('#e9b566','#d9923d',.55,.15,.3,4,.1,tosta=('#9c5a20',4,(.5,.75))),(0,0,.09)); D=Monte(0,0,.73,.73,.03,0,.135,.3); monte(D,mat('#ffe08a','#f8c64f',.3,.35,.3,4,.4,tosta=('#e08a35',4,(.55,.78))),.15,5,enc=1)
    cubos(Monte(0,0,.62,.62,.02,0,.17),24,.052,FR()); 
    for i in range(9): a=i*2.4;r=.6*math.sqrt((i+.5)/9); rodela(r*math.cos(a)+.05,r*math.sin(a),.178,.085)
    salsa(Monte(0,0,.66,.66,.02,0,.18),70,.016)
@d(30)
def _():
    prato(); m=mat('#fbd35c','#f4bb38',.35,.3,.35,4,.3,tosta=('#c67b22',3.4,(.52,.8)))
    def rec(): queijo_ralado(Monte(0,.17,.56,.09,.07,0,.1),90)
    meialua(m,rec,.66,.13,0,0,.2); salsa(Monte(0,-.12,.45,.25,.05,0,.25),16); tomatinho(-.45,.4,.13,.075); tomatinho(-.3,.48,.13,.07); folha(.36,.42,.08,.22,.7); folha(.26,.47,.08,.22,1.7)

TG=dict(larg=2.2,alvo=(0,0,.32),inc=26)
@d(1)
def _(): 
    prato(); D=Monte(-.22,-.05,.42,.56,.16,.1); monte(D,mat('#f8e3b4','#efd093',.25,.35,.15,3,.5),.2,enc=1); cubos(Monte(-.22,-.03,.35,.47,.17,.1,.05),20,.085,mat('#f3d59a','#e4b86c',.35,.3,.25,6,.45,tosta=('#c08238',4,(.55,.8)))); salsa(Monte(-.22,-.03,.38,.5,.2,.1,.08),34)
    cubos(Monte(.4,.05,.27,.5,.12,-.05),26,.078,BDOCE()); salsa(Monte(.4,.05,.25,.45,.15,0,.08),12)
def creme(c1,c2,rec,extra=lambda:None):
    prato(); meialua(mat(c1,c2,.55,.3,.5,8,.05,tosta=('#c98d45',3.2,(.58,.85))),rec,.68,.15,0,0,.2); extra()
@d(2)
def _(): creme('#f2d79c','#e6bd72',lambda:desfiado(Monte(0,.2,.56,.13,.13,0,.1),110),lambda:(salsa(Monte(0,.2,.5,.1,.15,0,.13),14),tomatinho(-.42,.43,.12,.07),tomatinho(-.28,.51,.12,.07),folha(.3,.43,.08,.2,1.2)))
@d(6)
def _(): creme('#fdfbf4','#f1ead9',lambda:(espalha(pecas(3,.2,1.5),mat('#ffdc62','#f7c23c',.3,.4,.2,6,.4),60,Monte(0,.19,.55,.12,.12,0,.1),(.06,.045,.04)),queijo_ralado(Monte(0,.2,.5,.12,.15,0,.13),40)),lambda:salsa(Monte(0,.2,.5,.1,.17,0,.15),12))
@d(13)
def _(): creme('#fdfbf4','#f1ead9',lambda:(desfiado(Monte(0,.2,.56,.13,.13,0,.1),100),queijo_ralado(Monte(0,.19,.52,.13,.16,0,.13),50)),lambda:(tomatinho(.36,.45,.12,.07),tomatinho(.23,.52,.12,.066)))
@d(39)
def _(): creme('#f0cf8c','#dfb062',lambda:desfiado(Monte(0,.2,.56,.13,.13,0,.1),110),lambda:(folha(-.34,.42,.08,.2,2),folha(-.2,.48,.08,.2,1),salsa(Monte(0,.2,.5,.1,.15,0,.13),10)))
TG=dict(larg=2.2,alvo=(0,0,.32),inc=26)
def vaso(cor1,cor2,z=.36,r=.89,am=.012,br=.3): tigela(); liquido(z,r,mat(cor1,cor2,.35,.4,.2,5,br),am)
@d(3,**TG)
def _(): vaso('#7a4a2c','#5c351e',am=.02); aveia(Monte(0,0,.7,.7,.02,0,.36),60,.04); [morango(*q) for q in ((-.3,.22,.44,.15,.6),(-.05,.33,.44,.15,-.4),(-.36,-.08,.44,.15,2.2))]; [banana(.2+.13*i,-.2+.12*i,.41+.01*i,.13) for i in range(3)]; espalha(pecas(2,.25,2),mat('#3a2013','#54301c',.5,0,.3),40,Monte(.05,.02,.45,.45,.02,0,.38),.022)
@d(14,**TG)
def _(): vaso('#f0dfba','#e2c892',am=.022); aveia(Monte(0,0,.76,.76,.02,0,.36),130,.045); [banana(-.35+.14*i,.18+.05*math.sin(i*1.5),.43+.01*i,.135) for i in range(5)]; [mirtilo(R.uniform(-.3,.4),R.uniform(-.35,-.05),.43,.062) for i in range(8)]; espalha([bola(2,.3)],mat('#a65a22','#8a4516',.6),60,Monte(0,0,.6,.6,.02,0,.37),.011)
@d(16,**TG)
def _(): vaso('#fffdf8','#f7f1e4',am=.018); [banana(-.42+.13*i,.12+.12*math.sin(i*.9),.4+.012*i,.135) for i in range(6)]; aveia(Monte(.05,-.28,.5,.25,.06,0,.35),110,.045); tubo([(-.5,-.3,.4),(-.2,-.05,.4),(.05,-.15,.42),(.3,.1,.42),(.5,-.05,.4)],.014,mat('#d98a1c','#c9750f',.08,.4,0,3,1))
@d(26,**TG)
def _(): vaso('#fffdf6','#f6eedd'); espalha(pecas(3,.12),mat('#fffefa','#f6efe0',.35,.45,.1,6,.35),240,Monte(0,0,.76,.76,.1,0,.34),(.055,.05,.045)); [banana(.42*math.cos(a),.42*math.sin(a),.47,.13) for a in np.linspace(.3,3.6,6)]; espalha([bola(2,.3)],mat('#a65a22','#8a4516',.6),50,Monte(0,-.1,.5,.4,.04,0,.45),.01)
@d(40,**TG)
def _(): vaso('#fdeef0','#f8d7dc',am=.018); [morango(.38*math.cos(a),.36*math.sin(a),.42,.16,a+1) for a in np.linspace(.2,5.3,6)]; morango(0,.02,.45,.17,.6); aveia(Monte(.05,-.05,.6,.6,.02,0,.37),26,.035); folha(-.1,.12,.52,.12,2.3,VERDE); folha(-.05,.16,.52,.12,1.1,VERDE)
@d(4,**TG)
def _(): 
    tigela(); z=.3; monte(Monte(0,0,.8,.8,.05,0,z),mat('#f6efdf','#e9dfc8',.6,.2),enc=1); arroz(Monte(-.3,.2,.45,.42,.12,0,z),n=700)
    espalha(pecas(3,.2,2,.2),mat('#e9b9a0','#d99a7c',.4,.3,.3,8,.3),46,Monte(.3,.28,.36,.34,.14,0,z+.02),(.075,.055,.045))
    for i in range(6): obj(bola(4,.02,1.2,1,.1),mat('#cfe08a','#8fbf4a',.35,.35,.05,2.2,.3,borda=('#5f8f2c',.1,.45)),(.12+.1*i,-.42+.035*i,z+.15),(.5,.2,.35+i*.05),(.045,.21,.06))
    for i in range(8): a=i*.33+2.9; obj(revol([(.001,.12),(.86,.12),(1,.08),(1,-.08),(.001,-.1)],40),mat('#e3f0b4','#c9e08a',.25,.35,.1,5,.5,borda=('#3f7a28',.3,.7)),(.5*math.cos(a),.5*math.sin(a)+.05,z+.13),(.4*math.sin(a),.4,0),.115)
    espalha([bola(2,.02)],mat('#f6ead0','#33302c',.5,0,0),40,Monte(0,0,.6,.6,.08,0,z+.12),(.016,.01,.007))
@d(5,larg=1.95,alvo=(0,0,.28),inc=28)
def _(): tigela(r=.8,h=.5); liquido(.37,.8,mat('#fde08a','#f9d163',.35,.45,.08,3,.3),.02,3); m=Monte(0,-.02,.42,.36,.03,0,.36); monte(m,mat('#f7a81c','#ee8f0c',.08,.5,.05,4,1),.25,enc=1); espalha([bola(3,.03)],mat('#2a1a12','#3b261a',.15,0,0,5,.8),24,Monte(0,-.02,.36,.3,.03,0,.38),(.035,.023,.016)); folha(.3,.3,.42,.17,.4,VERDE); folha(.26,.34,.42,.17,1.5,VERDE)
@d(7,inc=46,alvo=(0,0,.62),larg=2.3)
def _(): prato(); z=copo('#d8456c','#c2305a',1.3,.5); [mirtilo(x,y,z+.06,.075) for x,y in ((-.12,.08),(.02,.16),(-.02,-.02))]; morango(.17,-.02,z+.08,.16,-.6); morango(.55,-.42,.16,.17,.5); morango(-.58,-.35,.16,.16,2.4); [mirtilo(x,y,.1,.07) for x,y in ((.36,-.56),(-.4,-.5),(.72,-.2))]
@d(22,inc=46,alvo=(0,0,.62),larg=2.3)
def _(): prato(); z=copo('#fbeec2','#f3dc9a',1.3,.5); [banana(-.1+.13*i,.02+.05*i,z+.04+.015*i,.13) for i in range(3)]; espalha([bola(2,.3)],mat('#a65a22','#8a4516',.6),36,Monte(0,0,.4,.4,.0,0,z+.02),.011); [banana(.45+.12*i,-.45+.1*i,.09+.02*i,.13) for i in range(3)]; aveia(Monte(-.52,-.35,.2,.16,.05),40,.04)
@d(11,inc=44,alvo=(0,0,.36),larg=2.0)
def _():
    prato(); obj(revol([(.001,.0),(.42,.0),(.47,.05),(.49,.62),(.5,.64),(.525,.64),(.535,.62),(.51,.02),(.45,-.03),(.001,-.03)],100),LOUCA('#f4efe8'),(0,0,.05)); tubo([(.5,.05,.56),(.72,.08,.55),(.8,.09,.38),(.7,.08,.22),(.5,.05,.2)],.045,LOUCA('#f4efe8'))
    monte(Monte(0,0,.455,.455,.2,0,.64,.4),mat('#4d2a18','#3a1d10',.65,.1,1.0,6,.05,tosta=('#6d4024',5,(.5,.75))),.35,5,enc=1); m=mat('#2e150b','#43210f',.12,.2,0,4,1); monte(Monte(-.02,-.04,.24,.2,.05,0,.8),m,.3,enc=1); tubo([(.12,-.15,.82),(.17,-.3,.77),(.18,-.38,.7)],.03,m); morango(-.03,.04,.9,.13,.5); espalha([bola(2,.05)],mat('#ffffff'),40,Monte(0,0,.42,.42,.18,0,.65),.009)
@d(8)
def _(): prato(); D=Monte(0,0,.66,.62,.13); pure(D,('#f59a35','#e87f1f')); moida(Monte(0,0,.4,.36,.17,0,.13),260); salsa(Monte(0,0,.45,.42,.2,0,.16),44)
def rolos(ex=lambda:None):
    prato(); m=mat('#f0dcb0','#e6c88c',.6,.2,.3,5,0,tosta=('#a86a2c',3.4,(.55,.72))); rec=[(FR(),.07),(mat('#6fb93e','#a5d868',.4,.25),.065),(mat('#e2331f','#f0573a',.25,.3,.1,5,.5),.06),(mat('#fffaf0','#f5ead2',.4,.4),.05)]
    tortilha(.95,-.5,-.06,.14,.21,m,rec,.175); tortilha(.95,-.42,.02,-.26,.21,m,rec,.175); ex()
@d(9)
def _(): rolos(lambda:(folha(-.42,-.3,.07,.2,3.6),folha(.42,.42,.07,.22,.6),tomatinho(.24,.5,.12,.07)))
@d(29)
def _(): rolos(lambda:(tigela_mini(.5,.42,'#fffdf4','#f3ecd8')))
def tigela_mini(x,y,c1,c2,s=.2):
    o=obj(revol([(.001,.1),(.7,.12),(.95,.5),(1,.52),(1.03,.48),(.75,.0),(.001,0)],60),LOUCA(),(x,y,.05),(0,0,0),s); obj(revol([(.001,.42),(.5,.44),(.9,.4)],50,.03),mat(c1,c2,.3,.4,.1,4,.4),(x,y,.05),(0,0,0),s)
def redonda(extra,c=('#fbd05a','#f0b438')):
    prato(); omelete(Monte(0,0,.7,.7,.13,0,.03,.28),mat(*c,.38,.3,.45,4,.3,tosta=('#b56c20',4.5,(.52,.76)))); extra()
def murcha(D,n,s=.09): 
    for i in range(n): r=.85*math.sqrt((i+.5)/n);a=i*2.4;x,y,z=D.em(r*math.cos(a),r*math.sin(a));folha(x,y,z-.01,s*R.uniform(.8,1.3),R.uniform(0,6),('#2f6e22','#4c9234'),.12,.12)
@d(10)
def _(): redonda(lambda:(murcha(Monte(0,0,.62,.62,.13,0,.04,.28),20,.12),[rodela(.45*math.cos(a),.45*math.sin(a),.175,.11) for a in np.linspace(0,5.2,6)],rodela(0,.02,.185,.11),queijo_ralado(Monte(0,0,.6,.6,.14,0,.05,.28),50)))
@d(32)
def _():
    def e():
        for i in range(13):
            r=.52*math.sqrt((i+.3)/13);a=i*2.4; obj(revol([(.001,.1),(.86,.1),(1,.05),(1,-.05),(.001,-.1)],40,.02),mat('#e6eeb0','#cfe08c',.3,.35,.15,5,.4,tosta=('#c08a3a',4,(.6,.85)),borda=('#3f7d2a',.3,.7)),(r*math.cos(a),r*math.sin(a),.172),(R.uniform(-.08,.08),R.uniform(-.08,.08),0),.115)
        queijo_ralado(Monte(0,0,.6,.6,.15,0,.05,.28),60); salsa(Monte(0,0,.6,.6,.14,0,.06,.28),24)
    redonda(e)
@d(12)
def _():
    prato(); fatia_pao(.3,.22,.12,.3,-.25,(0,.06)); fatia_pao(.38,-.12,.17,.3,-.45,(.05,-.12)); D=Monte(-.25,-.08,.42,.46,.17); espalha(pecas(3,.22,1.4),mat('#ffd95c','#f8bf34',.28,.45,.2,4,.5),110,D,(.095,.07,.055),.6,.0,.35); salsa(Monte(-.25,-.08,.38,.4,.2,0,.07),26); tomatinho(-.38,.5,.13,.075); tomatinho(-.24,.55,.13,.07)
def cuscuz(x,y,r=.4,h=.34):
    m=mat('#ffdf66','#ffcb3d',.7,.35,.25,14); obj(revol([(.001,h),(r*.78,h),(r*.9,h*.93),(r,h*.1),(r,0),(.001,0)],80,.012),m,(x,y,.04)); L=pecas(2,.2)
    for i in range(1500):
        u=R.random();a=R.uniform(0,2*pi)
        if u<.55: q=r*.86*math.sqrt(R.random());z=h
        else: k=R.random();q=r*(1-.12*k)*1.0;z=h*k*.95
        obj(L[i%4],m,(x+q*math.cos(a),y+q*math.sin(a),.04+z),(0,0,a),r*R.uniform(.026,.045))
    for i in range(120): a=R.uniform(0,6.3);q=r*R.uniform(1,1.22);obj(L[i%4],m,(x+q*math.cos(a),y+q*math.sin(a),.045),(0,0,a),r*R.uniform(.03,.05))
@d(15)
def _(): prato(); cuscuz(-.26,.12,.37,.3); ovofrito(.28,-.22,.07,.34); m=mat('#fff3cc','#ffe59a',.35,.4,.1,4,.3); [obj(bola(4,.03,1.3,i,.6),m,(.28+.17*i,.34-.05*i,.1+.0*i),(.0,.12,.3+.2*i),(.13,.1,.04)) for i in range(2)]; salsa(Monte(0,-.1,.55,.5,.05,0,.06),14)
@d(43)
def _(): prato(); cuscuz(-.28,.1,.37,.3); desfiado(Monte(.34,-.08,.32,.46,.15),190); salsa(Monte(.34,-.08,.28,.4,.18,0,.07),22); rodela(-.12,-.5,.1,.12); rodela(-.32,-.46,.1,.12)
@d(19)
def _():
    prato(); m=mat('#fdf3df','#f0d9a8',.38,.4,.45,5,.4,tosta=('#c98a3c',3.2,(.5,.78))); obj(bola(5,.09,1.3,3,.12,.04),m,(-.16,.12,.14),(0,.05,.45),(.46,.2,.075)); [obj(bola(4,.03,1,1),mat('#f7e6c4','#e6c88e',.4,.3,.1),(-.16+.13*i,.12+.063*i,.205),(0,0,1.2),(.012,.13,.01)) for i in range(-2,3)]
    cubos(Monte(.14,-.36,.48,.2,.11,.15),24,.08,BDOCE()); [brocolis(.44+.1*i,.2-.17*i,.08,.135,2+i) for i in range(2)]; obj(revol([(.001,.12),(.85,.12),(1,.05),(1,-.05),(.001,-.12)],40),mat('#fff0a0','#ffe066',.2,.4,.1,5,.6,borda=('#f7c81e',.3,.7)),(-.45,-.18,.12),(.1,.1,0),.13); salsa(Monte(-.16,.12,.4,.18,.14,.45,.1),16)
@d(20)
def _(): prato(); macarrao(Monte(0,0,.67,.65,.24),130); D=Monte(0,.02,.4,.37,.2,0,.16); monte(D,mat('#b8351a','#96270f',.25,.25,.5,7,.5),.3,enc=1); espalha(pecas(3,.28,1.8,0,.12),mat('#7d3a20','#a0502c',.35,.15,.4,8,.5),150,D,(.045,.036,.03),.8,.005,.35); queijo_ralado(Monte(0,.02,.28,.26,.12,0,.29),45,('#fff7dc','#fbe6b0'),.04); folha(.02,.05,.42,.13,.6,VERDE); folha(-.02,.05,.42,.13,2.4,VERDE)
@d(21)
def _(): prato(); macarrao(Monte(0,0,.67,.65,.24),130); espalha(pecas(3,.22,2,.2),mat('#edc7ad','#d9a384',.45,.3,.4,8,.2),38,Monte(0,0,.5,.48,.2,0,.12),(.08,.055,.045)); [tomatinho(.42*math.cos(a),.4*math.sin(a),.26,.08) for a in (0.4,1.7,2.9,4.1,5.3)]; [obj(revol([(.35,.3),(.8,.6),(1,.1),(.8,-.5),(.35,-.3)],30),mat('#2b2320','#3d302b',.2,0,0,4,.7),(.25*math.cos(a),.25*math.sin(a),.34),(R.uniform(-.4,.4),R.uniform(-.4,.4),0),.055) for a in (1,2.3,3.6,4.9,6)]; salsa(Monte(0,0,.55,.53,.24,0,.1),40)
def sand(rec,m=None,n=2):
    prato()
    for k,(x,y,r) in enumerate(((-.2,.12,.5),(.24,-.16,.32))[:n]):
        c,s=math.cos(r),math.sin(r); T=lambda X,Y:(x+X*c-Y*s,y+X*s+Y*c)
        tri(x,y,.09,r,m); rec(T,.15,r); tri(x,y,.33,r,m)
def tri(x,y,z,rot,m=None,s=.42,h=.055):
    P=[(-1,-.62),(1,-.62),(0,.86)]; v=[];f=[];b=[]
    for i in range(3):
        p=Vector(P[i]);q=Vector(P[(i+1)%3]);o=Vector(P[i-1]);e1=(o-p).normalized()*.17;e2=(q-p).normalized()*.17
        for t in np.linspace(0,1,8): b.append((p+e1)*(1-t)**2+p*2*t*(1-t)+(p+e2)*t*t)
    n=len(b); A=[(.92,-1),(1,-.75),(1,.75),(.95,.95),(.88,1),(.4,1.02)]
    for k,zz in A: v+=[(q.x*k*s,q.y*k*s,zz*h) for q in b]
    for j in range(len(A)-1): f+=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for i in range(n)]
    f.append(tuple(5*n+i for i in range(n))); f.append(tuple(reversed(range(n)))); obj(malha(v,f),m or mat('#e8bb76','#d99c4c',.6,.15,.7,7,0,tosta=('#a8641f',3.2,(.45,.75)),borda=('#c98b45',.25,.7)),(x,y,z),(0,0,rot))
@d(23,inc=48,alvo=(0,0,.12),larg=1.86)
def _():
    def rec(T,z,r):
        for i in range(7): X=-.36+.12*i; x,y=T(X,-.24); folha(x,y,z-.02,.15,r-pi/2,None or ('#5fae3a','#8fd05a'),.05,.1)
        for i in range(60): x,y=T(R.uniform(-.38,.38),R.uniform(-.27,.1)); obj(bola(3,.2,2,i%4,.2),mat('#f0d0b8','#dcab8c',.45,.3,.3,8,.2),(x,y,z+.05+R.uniform(-.02,.03)),(R.random(),R.random(),R.random()*6),(.055,.04,.035))
        for i in range(3): x,y=T(-.24+.24*i,-.19); rodela(x,y,z+.115,.11)
    sand(rec)
@d(24,inc=48,alvo=(0,0,.12),larg=1.86)
def _():
    def rec(T,z,r):
        for i in range(26): x,y=T(R.uniform(-.27,.27),R.uniform(-.24,.0)); obj(bola(3,.1,1.4,i%4,.5,.03),FR(),(x,y,z+.03),(R.uniform(-.3,.3),R.uniform(-.3,.3),R.random()*6),(.1,.05,.035))
        for i in range(8): x,y=T(-.35+.1*i,-.27); obj(bola(3,.12,1.5,i%4,.4),mat('#ffc93c','#ffb41e',.25,.45,.05,4,.5),(x,y,z+.065-R.uniform(0,.05)),(0,0,r),(.07,.03,.05))
    sand(rec)
@d(25)
def _():
    prato(); m=mat('#c98a45','#b06f2e',.35,.25,.25,5,.4)
    for i in range(11): r=.5*math.sqrt((i+.5)/11)*1.05;a=i*2.4;x,y=r*math.cos(a),r*math.sin(a);banana(x,y,.085+.002*i,.15,(R.uniform(-.06,.06),R.uniform(-.06,.06),0)); monte(Monte(x,y,.085,.08,.05,0,.11),m,.2,enc=1,n=16)
    for i in range(5): tubo([(-.55+.1*t+.0*i,-.42+.2*i+.05*math.sin(t*1.5+i),.16) for t in range(12)],.011,mat('#8a5020','#74400f',.2,.3,0,3,.8))
    espalha(pecas(2,.25),mat('#e6c08a','#cf9a58',.5),40,Monte(0,0,.6,.6,.0,0,.09),(.03,.022,.018))
@d(27,inc=62,alvo=(0,0,.32),larg=1.84)
def _():
    prato(); B=mat('#dd9443','#c97a2b',.32,.15,.08,3,.45,tosta=('#a8591a',2.4,(.45,.8)),borda=('#edc083',-.2,.25)); r=.52
    obj(revol([(.001,.0),(r*.92,.0),(r,.06),(r*.98,.13),(.001,.14)],90,.012),B,(0,0,.04))
    for i in range(12): a=i*pi/6; folha(.3*math.cos(a),.3*math.sin(a),.17,.3,a,('#5fae3a','#8fd05a'),.05,.13)
    [rodela(.24*math.cos(a),.24*math.sin(a),.235,.25,(.03,.02)) for a in (.3,2.4,4.5)]
    monte(Monte(0,0,.55,.55,.02,0,.24),mat('#5c3018')); obj(revol([(.001,.0),(r*.95,.0),(r*1.05,.05),(r*1.03,.11),(r*.9,.14),(.001,.14)],90,.03,3),mat('#6b3a20','#854c2a',.45,.1,1.0,9,.3,tosta=('#3a1c0e',6,(.5,.75))),(0,0,.24))
    q=mat('#ffc02e','#ffae14',.25,.4,.02,3,.4); obj(bola(4,.0,1,0,1),q,(0,0,.395),(0,0,.45),(.46,.46,.012)); [obj(bola(3,.05,1,1),q,(.5*math.cos(a),.5*math.sin(a),.35),(0,0,a),(.03,.09,.055)) for a in (-1.12,-2.68)]
    obj(revol([(r*1.0,.0),(r*1.04,.05),(r*1.0,.15),(r*.86,.25),(r*.6,.325),(r*.3,.355),(.001,.362)],90,.01),B,(0,0,.42)); L=bola(2,.03)
    for i in range(64):
        q2=math.sqrt((i+.5)/64)*.85;a=i*2.4;z=.42+.362-.16*q2**2.6; obj(L,mat('#fff3d2','#f3dca6',.4,.2,0),(r*q2*math.cos(a),r*q2*math.sin(a),z),(R.uniform(-.2,.2)-q2*math.sin(a)*.5,q2*math.cos(a)*.5,R.random()*6),(.028,.017,.01))
@d(31)
def _(): prato(); salada(Monte(.16,.24,.42,.34,.1),14,.27); [tomatinho(*q) for q in ((.4,.42,.2,.085),(.15,.5,.18,.085),(.52,.12,.18,.08),(-.12,.4,.16,.08))]; [obj(revol([(.001,.1),(.86,.1),(1,.06),(1,-.06),(.001,-.1)],40),mat('#e6f2be','#cfe596',.25,.35,.1,5,.5,borda=('#3f7a28',.3,.7)),(x,y,.2),(.2,.2,0),.11) for x,y in ((.28,.24),(.05,.28),(.42,.27))]; file(-.12,-.24,.18,.48,.21,7)
@d(33,**TG)
def _():
    tigela(r=.88,h=.4); D=Monte(0,0,.85,.85,.1,0,.27,.4); pure(D,('#ffe6a0','#f7cd6c'),('#c0701f',3.2,(.5,.78))); D2=Monte(0,0,.8,.8,.1,0,.285,.4); queijo_ralado(D2,120,('#ffd978','#eeb044'),.06); espalha(pecas(3,.2,1.5),mat('#d98a32','#b96a1e',.4,.25,.3,5,.3),26,D2,(.05,.04,.012),.1,.0,.5); salsa(D2,44)
@d(34)
def _(): prato(); arroz(Monte(-.33,.1,.36,.5,.2,.1)); D=Monte(.24,-.04,.44,.56,.14); monte(D,mat('#f3a873','#e88d54',.22,.35,.12,3,.55),.2,enc=1); cubos(Monte(.24,-.03,.36,.47,.15,0,.05),20,.08,mat('#f0b684','#dd9159',.35,.3,.2,6,.5)); espalha([bola(3,.1,1,i,.0) for i in range(3)],mat('#e9d2b0','#c9a477',.4,.25,.1,4,.4),14,Monte(.24,-.03,.36,.47,.18,0,.06),(.07,.05,.025)); salsa(Monte(.2,-.03,.36,.47,.2,0,.07),30)
@d(35)
def _(): prato(); D=Monte(0,0,.66,.62,.2); moida(D,430); C=mat('#f58a2a','#e8700f',.35,.3,.1,5,.4); cubos(D,34,.048,C,.05); cubos(D,30,.05,mat('#f5e0a0','#e8c874',.4,.3,.2),.05); espalha([bola(3,.03)],mat('#6fbf3c','#4f9f28',.3,.3,.05,4,.4),54,D,.036,.3,.02); salsa(D,40)
@d(36)
def _(): prato(); file(-.18,-.12,1.15,.5,.21,7); [brocolis(*q) for q in ((.3,.36,.08,.18,.6),(.5,.1,.08,.18,-.2),(.24,.06,.08,.17,.2),(.38,-.22,.08,.18,-1))]; obj(revol([(.001,.12),(.85,.12),(1,.05),(1,-.05),(.001,-.12)],40),mat('#fff0a0','#ffe066',.2,.4,.1,5,.6,borda=('#f7c81e',.3,.7)),(-.5,.3,.12),(.1,.1,0),.13)
@d(37,**TG)
def _(): tigela(); D=Monte(0,0,.8,.8,.14,0,.28); salada(Monte(0,0,.8,.8,.06,0,.26),14,.3); espalha([bola(3,.05,1.4,i,.05) for i in range(3)],mat('#edc988','#d9a95c',.45,.25,.2,5,.2),110,D,.058,.4,.02); espalha(pecas(3,.22,2,.2),mat('#edc7ad','#d9a384',.45,.3,.4,8,.2),24,Monte(0,0,.6,.6,.18,0,.33),(.085,.06,.045)); [tomatinho(.5*math.cos(a),.48*math.sin(a),.46,.085) for a in (.2,1.5,2.8,4.1,5.3)]; [tubo([(.3*math.cos(a+t)*.5+.3*math.cos(a*2),.3*math.sin(a+t)*.5+.3*math.sin(a*2),.5) for t in np.linspace(0,2.4,6)],.012,mat('#a8456e','#c76f92',.3,.3,0,3,.4)) for a in (1,2.4,3.9,5.2)]; salsa(D,34,alto=.08)
@d(38)
def _():
    prato(); 
    for i,(x,y) in enumerate(((-.25,.12),(.2,.2),(.0,-.2))): panqueca(x,y,.1+i*.05,.36,.055,i+9)
    [banana(-.02+.12*i,-.2+.05*i,.27+.012*i,.115) for i in range(3)]; aveia(Monte(0,0,.55,.55,.05,0,.2),30,.038); [mirtilo(*q) for q in ((-.32,.18,.2,.06),(.26,.32,.25,.06),(.36,.2,.24,.06))]; [tubo([(-.35+.08*t,-.32+.16*i+.03*math.sin(t+i),.24+.03*math.sin(t*.4)) for t in range(8)],.013,mat('#d98a1c','#c9750f',.08,.4,0,3,1)) for i in range(2)]
@d(41,**TG)
def _(): tigela(); liquido(.38,.89,mat('#f2c45e','#e5a93a',.12,.35,.02,3,.9),.006); D=Monte(0,0,.7,.7,.03,0,.37); desfiado(Monte(0,.05,.5,.45,.05,0,.36),60); [obj(revol([(.001,.14),(.9,.14),(1,.05),(1,-.1),(.001,-.1)],36),mat('#f58a2a','#ff9f45',.3,.35,.08,5,.5),(.62*math.sqrt((i+.5)/13)*math.cos(i*2.4),.62*math.sqrt((i+.5)/13)*math.sin(i*2.4),.4),(R.uniform(-.2,.2),R.uniform(-.2,.2),0),.085) for i in range(13)]; cubos(D,16,.06,mat('#fbe9b4','#efd284',.4,.35,.1),.06); espalha([bola(3,.03)],mat('#6fbf3c','#4f9f28',.3,.3,.05,4,.4),26,D,.036,.3,.02); salsa(D,44,alto=.04); [obj(bola(3,0),mat('#ffd76a','#f7c04a',.05,.3,0,3,1),(R.uniform(-.6,.6),R.uniform(-.6,.6),.388),(0,0,0),(q,q,.004)) for q in (.03,.025,.04,.02,.03,.035)]
@d(42)
def _():
    prato(); m=mat('#b98249','#9c6532',.7,.15,.9,6,0,tosta=('#6f431f',4,(.55,.8))); obj(bola(5,.05,1.2,4),m,(0,-.02,.2),(0,0,.35),(.64,.4,.24)); D=Monte(0,0,.5,.27,.12,.35,.35,.4); pure(D,('#fff0b8','#f7dd8a')); moida(Monte(0,0,.42,.21,.14,.35,.42),190); queijo_ralado(Monte(0,0,.36,.18,.12,.35,.5),46); salsa(Monte(0,0,.4,.2,.14,.35,.48),30); folha(.42,-.42,.07,.2,-.6); folha(.55,-.3,.07,.2,.2); tomatinho(-.5,.4,.13,.075)

def batata_cubos(D,n=24,s=.08): cubos(D,n,s,mat('#ffdf8a','#f3c250',.4,.3,.25,6,.3,tosta=('#b9772a',4,(.52,.76))))
def oleo(x,y,rot,c,l=.3):
    """sardinha inteira, prateada"""
    v,f=ico(4); o=[(p[0]*(1.0),p[1]*(1-.55*max(0,-p[0]))*.27,p[2]*.17) for p in v]; obj(malha([(q[0]*l,q[1]*l,q[2]*l) for q in o],f),mat(c,'#8fa0ad',.25,.2,.2,6,.7,borda=('#e6edf0',.1,.7)),(x,y,.17+R.uniform(0,.03)),(0,0,rot))
@d(44)
def _(): prato(); arroz(Monte(-.3,.2,.4,.36,.2,.3)); feijao(Monte(.3,.27,.35,.3,.12,-.3)); ovofrito(-.2,-.32,.07,.33); ovofrito(.16,-.4,.075,.3); salada(Monte(.52,-.12,.16,.16,.05),5,.17); tomatinho(.52,-.12,.14,.07)
@d(45)
def _(): prato(); macarrao(Monte(0,0,.67,.65,.22),130); espalha(pecas(3,.25,2,.2),mat('#c9805a','#a85c3a',.4,.2,.4,8,.3),26,Monte(0,0,.5,.48,.2,0,.1),(.08,.05,.04)); [oleo(.3*math.cos(a),.26*math.sin(a),a+1,'#b9c6cf',.27) for a in (.5,2.6,4.6)]; [tomatinho(.45*math.cos(a),.42*math.sin(a),.24,.08) for a in (1.5,3.6,5.6)]; salsa(Monte(0,0,.55,.53,.24,0,.1),46)
@d(46)
def _(): prato(); file(-.3,.18,.5,.42,.2,1,h=.09,m=mat('#dd9440','#c1702a',.4,.2,.5,7,.4,tosta=('#8a4517',5,(.5,.74)))); file(-.12,-.24,.2,.42,.2,1,h=.09,m=mat('#dd9440','#c1702a',.4,.2,.5,7,.4,tosta=('#8a4517',5,(.5,.74)))); batata_cubos(Monte(.42,.06,.27,.48,.12),26,.075); salsa(Monte(.1,0,.6,.5,.12,0,.08),26)
@d(47)
def _(): prato(); D=Monte(-.2,.02,.46,.54,.12); monte(D,mat('#7a3d1c','#602c12',.15,.2,.1,3,.8),.15,enc=1); espalha(pecas(4,.16,1.6,.35,.05),mat('#7d4426','#5a2c17',.35,.2,.4,6,.5),15,D,(.13,.1,.085)); espalha(pecas(3,.1,1.5,.4),mat('#f58a2a','#e8700f',.35,.3,.1,5,.4),9,D,.055,.4,.06); [obj(bola(4,.07,1.4,i,.35),mat('#fff3c4','#f3dc94',.5,.35,.25,5,.15),(.42+.05*(i%2),.36-.24*i,.12),(0,0,.4+i*.5),(.2,.085,.08)) for i in range(4)]; salsa(D,40,alto=.08)
@d(48)
def _(): prato(); D=Monte(0,0,.64,.6,.24); arroz(D,('#f3d3a0','#e2b271'),1500); espalha(pecas(3,.2,1.6,.3),mat('#8a4a2a','#6a3219',.4,.15,.4,7,.4),44,D,(.07,.05,.045),.6,.02); espalha([bola(3,.03)],mat('#6fbf3c','#4f9f28',.3,.3,.05,4,.4),20,D,.03,.3,.02); [tomatinho(.44*math.cos(a),.4*math.sin(a),.2,.07) for a in (.4,2.4,4.4)]; salsa(D,60)
@d(49)
def _():
    prato(); T=mat('#eeb658','#d99537',.5,.2,.4,5,.15,tosta=('#a9641f',3.2,(.48,.78)),borda=('#f8dc97',.2,.7))
    for k,(x,y,r) in enumerate(((-.2,.1,.2),(.3,-.2,-.25))):
        o=obj(bola(5,.02,1.2,k,1),T,(x,y,.2),(0,0,r),(.33,.25,.15)); c,s=math.cos(r),math.sin(r)
        for i in range(34): u=R.uniform(-.29,.29); obj(bola(3,.2,1.8,i%4,.2),R.choice([mat('#f5dcb0','#e2bd84',.45,.3),mat('#6fbf3c','#4f9f28',.3,.3),mat('#f0573a','#e2331f',.3,.3),mat('#fff3d0','#f5e0a0',.4,.3)]),(x+u*c+.245*s,y+u*s-.245*c,.2+R.uniform(-.05,.05)),(R.random(),R.random(),0),(.035,.025,.028))
    folha(-.4,-.38,.08,.22,3.8); folha(-.28,-.46,.08,.22,4.8); tomatinho(-.42,-.3,.14,.075); tomatinho(.42,.36,.12,.075)
@d(50,inc=48,alvo=(0,0,.12),larg=1.86)
def _():
    def rec(T,z,r):
        for i in range(8): x,y=T(-.35+.1*i,-.27); obj(bola(3,.12,1.5,i%4,.4),mat('#ffc93c','#ffb41e',.25,.45,.05,4,.5),(x,y,z+.075-R.uniform(0,.05)),(0,0,r),(.07,.03,.05))
        for i in range(7): x,y=T(-.33+.11*i,-.265); obj(bola(3,.08,1.5,i%4,.4),mat('#f08a8a','#e06d70',.3,.4,.05,4,.4),(x,y,z+.0),(0,0,r),(.075,.03,.028))
        for i in range(12): x,y=T(R.uniform(-.27,.27),R.uniform(-.22,.0)); obj(bola(3,.05,1.4,1,.6),mat('#ffc93c','#ffb41e',.25,.45),(x,y,z+.03),(0,0,r),(.12,.08,.04))
    sand(rec,mat('#dfa65a','#c98436',.5,.15,.5,7,.1,tosta=('#8f4f16',3,(.4,.7)),borda=('#c98b45',.25,.7)))
@d(51,inc=46,alvo=(0,0,.62),larg=2.3)
def _():
    prato(); z=copo('#cfe08a','#b4cf66',1.3,.5); aveia(Monte(0,0,.3,.3,.02,0,z+.02),20,.04); folha(.05,.05,z+.04,.14,.6,VERDE); folha(.0,.07,z+.04,.14,1.9,VERDE)
    for x,y,r in ((.55,-.4,.5),): obj(bola(4,.02,1.2,1,.0),mat('#4f7a2c','#38601d',.5,.1,.6,12,.2),(x,y,.12),(0,0,r),(.25,.18,.12)); obj(bola(4,.01,1.2,1,.0),mat('#e6eea0','#c3d768',.35,.35,.05,3,.3),(x,y,.145),(0,0,r),(.225,.158,.115)); obj(bola(4,.02),mat('#9c6532','#7a4a20',.3,.2,.1,4,.5),(x-.03,y,.235),(0,0,r),(.085,.08,.06))
    [banana(-.6+.11*i,-.42-.04*i,.09+.02*i,.125) for i in range(3)]
@d(52)
def _():
    prato(); m=mat('#f6cd74','#e8ab44',.5,.3,.4,5,.15,tosta=('#b8742a',3.4,(.52,.78)))
    for i,(x,y) in enumerate(((-.36,.2),(0,.36),(.36,.2),(-.2,-.12),(.2,-.12),(0,-.42),(.42,-.36),(-.44,-.4))): obj(bola(4,.06,1.7,i,.1,.02),m,(x,y,.17),(0,0,i),(.175,.17,.135))
    obj(bola(4,.06,1.7,9,.1,.02),m,(0,.1,.34),(0,0,2),(.175,.17,.13))
@d(53)
def _(): prato(); arroz(Monte(-.34,.08,.35,.5,.2,.1)); D=Monte(.24,-.02,.43,.54,.15); monte(D,mat('#a3692f','#8a5424',.3,.2,.2,4,.5),.15,enc=1); espalha([bola(3,.03)],mat('#b98344','#93602c',.35,.25,.05,5,.35),420,D,(.034,.034,.014),.5); espalha(pecas(3,.08,1.5,.7),mat('#f58a2a','#e8700f',.35,.3,.1,5,.4),20,D,.042,.4,.02); salsa(D,40)
@d(54,inc=44,alvo=(0,0,.36),larg=2.0)
def _():
    prato(); L=LOUCA('#dff0fa'); obj(revol([(.001,.0),(.42,.0),(.47,.05),(.49,.62),(.5,.64),(.525,.64),(.535,.62),(.51,.02),(.45,-.03),(.001,-.03)],100),L,(0,0,.05)); tubo([(.5,.05,.56),(.72,.08,.55),(.8,.09,.38),(.7,.08,.22),(.5,.05,.2)],.045,L)
    monte(Monte(0,0,.455,.455,.17,0,.64,.4),mat('#ffd75f','#f8c03a',.4,.35,.6,5,.2,tosta=('#cf8a2c',4,(.58,.82))),.3,5,enc=1); D=Monte(0,0,.38,.38,.16,0,.665); espalha(pecas(3,.06,1.5,.6),mat('#f0573a','#e2331f',.25,.3,.1,5,.5),12,D,.04); queijo_ralado(D,24); salsa(D,34,alto=.02); folha(.02,.05,.83,.12,1,VERDE); fatia_pao(-.62,-.32,.1,.17,.3); tomatinho(.6,-.42,.12,.075)
@d(55)
def _():
    prato(); m=mat('#a4502e','#843a1f',.65,.15,.9,6,0); obj(bola(5,.05,1.2,4),m,(0,-.02,.2),(0,0,.35),(.62,.36,.23)); D=Monte(0,0,.5,.25,.12,.35,.34,.4); pure(D,('#f79a3c','#ee8024')); desfiado(Monte(0,0,.42,.2,.13,.35,.4),120); queijo_ralado(Monte(0,0,.36,.18,.13,.35,.47),24); salsa(Monte(0,0,.42,.2,.15,.35,.43),40); folha(.42,-.42,.07,.2,-.6); folha(.55,-.3,.07,.2,.2); tomatinho(-.5,.4,.13,.075)
@d(56,**TG)
def _():
    tigela(); D=Monte(0,0,.8,.8,.12,0,.3); monte(D,mat('#f7e6b0','#f0d48a',.4,.3),.1,enc=1); L=pecas(3,.06,1.5,.7)
    for c in (('#ffb02e','#f79314'),('#f25a4a','#e23a34'),('#a8d05a','#83b638'),('#f6f0c4','#ecdfa0')): espalha(L,mat(*c,.25,.4,.08,5,.5),17,D,.075,.6,.03)
    [morango(.45*math.cos(a),.42*math.sin(a),.5,.14,a+1) for a in (.4,2.5,4.5)]; [mirtilo(.3*math.cos(a),.3*math.sin(a),.52,.06) for a in (1.4,3.4,5.4)]; [banana(.5*math.cos(a),.5*math.sin(a),.48,.12) for a in (1.4,3.5,5.5)]; aveia(D,46,.036); folha(.0,.03,.52,.13,1,VERDE)
@d(57)
def _(): prato(); file(-.2,.12,.35,.46,.24,1,h=.11,m=mat('#d98a38','#bd6a24',.35,.2,.5,7,.5,tosta=('#8a4517',5,(.5,.74)))); batata_cubos(Monte(.42,.22,.24,.24,.08),9,.085); espalha(pecas(3,.1,1.5,.4),mat('#f58a2a','#e8700f',.35,.3,.1,5,.4),9,Monte(.42,-.2,.24,.24,.08),.07); brocolis(.05,-.42,.08,.16,1.2); brocolis(-.24,-.44,.08,.15,1.9); [tomatinho(*q) for q in ((.3,-.46,.12,.08),(-.5,-.28,.12,.08))]; salsa(Monte(-.2,.12,.4,.22,.2,.35,.1),20)
@d(58)
def _(): prato(); D=Monte(0,0,.66,.62,.13); pure(D,('#fff0bc','#f8df92')); moida(Monte(0,0,.4,.36,.17,0,.13),260); salsa(Monte(0,0,.45,.42,.2,0,.16),44); [tomatinho(.52*math.cos(a),.48*math.sin(a),.14,.07) for a in (.5,2.6,4.7)]
@d(59,inc=48,alvo=(0,0,.12),larg=1.86)
def _():
    def rec(T,z,r):
        for i in range(7): X=-.36+.12*i; x,y=T(X,-.24); folha(x,y,z-.02,.15,r-pi/2,('#5fae3a','#8fd05a'),.05,.1)
        for i in range(60): x,y=T(R.uniform(-.36,.36),R.uniform(-.27,.05)); obj(bola(3,.2,2,i%4,.2),R.choice([mat('#ffd34f','#f8b930',.35,.4),mat('#fffdf6','#f7f0dc',.35,.4),mat('#fffdf6','#f7f0dc',.35,.4)]),(x,y,z+.05+R.uniform(-.02,.03)),(R.random(),R.random(),R.random()*6),(.05,.042,.036))
    sand(rec)
if __name__=='__main__':
    dst=sys.argv[2]; q=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 and sys.argv[3] else sorted(PRATOS); am=int(sys.argv[4]) if len(sys.argv)>4 else 48
    import time
    for i in q:
        t=time.time(); R.seed(i*13+5); cena(); f,k=PRATOS[i]; f(); foto(f'{dst}/{i:02d}.png',am=am,**k); print('PRATO',i,round(time.time()-t,1),flush=True)
