import struct,io,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
S='/tmp/claude-0/s/773512344282/scratchpad/masc/'
def P(n):return np.asarray(Image.open(S+f'pecas/{n}.webp').convert('RGBA')).astype(float)
def out(a):return Image.fromarray(np.clip(a,0,255).round().astype('uint8'),'RGBA')
def ramp(t,cs):
    x=np.linspace(0,1,len(cs));t=np.clip(t,0,1);return np.stack([np.interp(t,x,[c[i] for c in cs]) for i in range(3)],-1)
FOGO=[(196,52,8),(236,92,14),(255,132,24),(255,166,44),(255,200,84)]
PELE=[(214,130,84),(244,178,124),(255,209,160),(255,224,184),(255,236,206)]
VELHO='velho' in sys.argv
def luz(a):return np.clip((a[...,1]-105)/(252-105),0,1)
def verde(a):  # quanto o ponto e do corpo verde
    r,g,b=a[...,0],a[...,1],a[...,2];return np.clip((g-np.maximum(b,r*.9)-6)/45,0,1)
def ell(shape,c,r,soft):
    y,x=np.mgrid[:shape[0],:shape[1]];d=np.hypot((x-c[0])/r[0],(y-c[1])/r[1]);return np.clip((1-d)*min(r)/soft+.5,0,1)
def smax(*m):
    r=m[0]
    for q in m[1:]:r=1-(1-r)*(1-q)
    return r
N={}
# corpo: menor dentro da caixa, para caberem as orelhas dos lados e o cabelo em cima
a0=P(4);H,W=a0.shape[:2];BW,BH=584,604;BX,BY=(W-BW)//2+8,H-BH
g=np.zeros((H,W,4));pm=a0.copy();pm[...,:3]*=pm[...,3:]/255
im_=np.stack([np.asarray(Image.fromarray(pm[...,k].astype('float32'),'F').resize((BW,BH),Image.LANCZOS)) for k in range(4)],-1);g[BY:,BX:BX+BW]=im_;al=np.clip(g[...,3:],0,255);g[...,:3]=np.where(al>1,g[...,:3]*255/np.maximum(al,1),0);a=g;a[...,3]=al[...,0]
yy,xx=np.mgrid[:H,:W].astype(float);y=yy/H;t=luz(a)
def corfogo(yy,t):  # em cima vermelho, embaixo amarelo
    u=np.clip((yy-20)/600,0,1)
    if VELHO:
        base=ramp(u,[(246,244,242),(224,219,216),(206,198,194),(236,142,58),(250,150,44),(238,184,128),(228,220,214),(238,233,229),(248,246,244)]);return np.clip(base*(.72+.30*np.clip(t,0,1)[...,None]),0,255)
    base=ramp(u,[(255,74,20),(255,98,20),(255,126,22),(255,146,28),(255,166,40),(255,186,58)]);return np.clip(base*(.80+.24*np.clip(t,0,1)[...,None]),0,255)
f=corfogo(yy,t)
def over(b,q,m):return b*(1-m[...,None])+q*m[...,None]
def linguas(L,W,H,ox=0,oy=0,k=3):  # labaredas macias: cada uma e uma curva que afina ate a ponta
    X,Y=np.meshgrid((np.arange(W*k)+.5)/k+ox,(np.arange(H*k)+.5)/k+oy);D=np.full(X.shape,1e3);K=18.
    for(p0,p1,p2,r)in L:
        E=np.full(X.shape,1e3)
        for u in np.linspace(0,1,40):
            c=[(1-u)**2*p0[q]+2*u*(1-u)*p1[q]+u*u*p2[q] for q in(0,1)];R=max(.8,r*(1-u)**.72);E=np.minimum(E,np.hypot(X-c[0],Y-c[1])-R)
        h=np.clip(K-np.abs(D-E),0,None)/K;D=np.minimum(D,E)-h*h*K*.25
    m=np.clip(.5-D*k,0,1);de=np.clip(-D/46,0,1);tt=.62+.42*de**.7
    c=corfogo(Y,tt);yel=np.clip((-D-10)/40,0,1)*np.clip((Y-60)/170,0,1);yel=yel*(.0 if VELHO else 1);c=c*(1-.55*yel[...,None])+np.array([255,206,84.])*.55*yel[...,None]
    I=lambda z:np.asarray(Image.fromarray(z.astype('float32'),'F').resize((W,H),Image.BOX));mm=I(m);return np.stack([I(c[...,q]) for q in range(3)],-1),mm
b=np.zeros((H,W,3));A=np.zeros((H,W))
def poe(q,m):
    global b,A
    Z=m+A*(1-m);b=np.where(Z[...,None]>1e-4,(q*m[...,None]+b*(A*(1-m))[...,None])/np.maximum(Z,1e-4)[...,None],q);A=Z
def orelhinha(cx,cy,r,lado):
    k=3;X,Y=np.meshgrid((np.arange(W*k)+.5)/k,(np.arange(H*k)+.5)/k);dx,dy=(X-cx)/r,(Y-cy)/(r*1.1);R=np.hypot(dx,dy);m=np.clip((1-R)*r*k+.5,0,1)
    c=corfogo(Y-30,.86-.30*dy-.7*np.clip(R-.72,0,1));ix,iy=(dx-lado*.10)/.66,(dy-.04)/.68;R2=np.hypot(ix,iy);m2=np.clip((1-R2)*r*.66*k+.5,0,1);c=c*(1-m2[...,None])+ramp(.66+.26*iy-.5*np.clip(R2-.5,0,1),PELE)*m2[...,None]
    I=lambda z:np.asarray(Image.fromarray(z.astype('float32'),'F').resize((W,H),Image.BOX));poe(np.stack([I(c[...,q]) for q in range(3)],-1),I(m))
orelhinha(72,372,70,1);orelhinha(W-68,350,67,-1)
poe(*linguas([((330,230),(270,120),(392,6),78),((210,235),(150,150),(196,64),52),((455,235),(520,150),(478,74),50),((275,215),(235,120),(262,38),44),((395,215),(440,120),(424,44),42)],W,H))
corpoA=a[...,3]/255
sh=Image.new('L',(W*2,H*2),0);d=ImageDraw.Draw(sh)
def e(cx,cy,rx,ry):d.ellipse([2*(cx-rx),2*(cy-ry),2*(cx+rx),2*(cy+ry)],fill=255)
e(174,338,106,128);e(500,306,106,126);e(338,476,206,122)
d.polygon([2*v for v in (80,390,584,366,540,470,136,490)],fill=255)
m=np.asarray(sh.filter(ImageFilter.GaussianBlur(16)).point(lambda v:max(0,min(255,(v-128)*7+128))).resize((W,H),Image.LANCZOS))/255.
p=ramp(.34+t*.5,PELE)
# rosto: sombra leve na beirada, bochechas e nariz
borda=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(18)))/255.;p*= (0.90+.10*np.clip((borda-.5)*2,0,1))[...,None]
q=f*(1-m[...,None])+p*m[...,None]
raiz=np.clip((yy-BY-95-np.abs(xx-338)*.10)/70,0,1);poe(q,corpoA*np.maximum(raiz,m))
n=ell(a.shape,(352,392),(33,22),1.6);nc=np.array([92,38,20.])+ell(a.shape,(344,384),(15,7),9)[...,None]*np.array([130,95,75.]);b=b*(1-n[...,None])+nc*n[...,None]
if VELHO: # sobrancelhas brancas e bigode
    X,Y=np.meshgrid(np.arange(W)+.5,np.arange(H)+.5)
    for(x0,y0,x1,y1,r)in((104,262,226,226,17),(448,206,566,220,17),(250,436,346,420,17),(456,424,360,420,17)):
        u=np.clip(((X-x0)*(x1-x0)+(Y-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2),0,1);d=np.hypot(X-x0-u*(x1-x0),Y-y0-u*(y1-y0)-9*np.sin(u*3.1));mm=np.clip((r*(.62+.5*np.sin(u*3.1))-d)/2+.5,0,1);cc=np.array([250,248,246.])*(1-.16*np.clip((Y-y0+10)/30,0,1))[...,None];b=b*(1-mm[...,None])+cc*mm[...,None]
N[4]=np.dstack([b,A*255])
# palpebras: cor do rosto
for i in(9,11,16,18):
    a=P(i);h,w=a.shape[:2];q=ramp(.30+luz(a)*.55,PELE);al=a[...,3]*ell(a.shape,(w/2-(10 if i>14 else 0),h/2),(w*.43,h*(.47 if i>14 else .6)),7);N[i]=np.dstack([q,al])
# olhos, boca e riscos
def escuro(a):
    L=a[...,:3].mean(-1)/255.;return ramp(L*1.15,[(24,9,6),(74,30,16),(150,84,50),(225,200,180),(255,252,246)])
for i in(7,12,14,19,21,10,13,17,20,22,23,24,25):
    a=P(i)
    if i<21: # olhos um pouco menores; o direito vem para dentro
        k=.87;h,w=a.shape[:2];pm=a.copy();pm[...,:3]*=pm[...,3:]/255;im=np.stack([np.asarray(Image.fromarray(pm[...,c].astype('float32'),'F').resize((round(w*k),round(h*k)),Image.LANCZOS)) for c in range(4)],-1);g=np.zeros((h,w,4));ox=round((w-im.shape[1])/2)-(min(9,round((w-im.shape[1])/2)) if i in(14,17,19,20) else 0);oy=(h-im.shape[0])//2;g[oy:oy+im.shape[0],ox:ox+im.shape[1]]=im;al=np.clip(g[...,3:],0,255);g[...,:3]=np.where(al>1,g[...,:3]*255/np.maximum(al,1),0);g[...,3]=al[...,0];a=g
    v=verde(a);q=escuro(a)
    if i==21:
        h,w=a.shape[:2];lg=ell(a.shape,(w*.47,h*.98),(w*.24,h*.36),2.5)*(a[...,:3].mean(-1)<120);q=q*(1-lg[...,None])+np.array([240,104,92.])*lg[...,None]
    q=q*(1-v[...,None])+ramp(.25+luz(a)*.4,PELE)*v[...,None];N[i]=np.dstack([q,a[...,3]*(1-v*(1 if i<21 else .75))])
for i in(8,15):
    a=P(i);N[i]=np.dstack([np.full(a.shape[:2]+(3,),(255,96,70.)),a[...,3]*.9])
# chifres viram labaredas que balancam sozinhas
q,m_=linguas([((172,164),(96,150),(104,34),46),((196,176),(140,120),(168,56),32)],183,218,56,0);N[5]=np.dstack([q,m_*255])
q,m_=linguas([((524,166),(592,150),(562,80),34)],120,135,487,71);N[6]=np.dstack([q,m_*255])
# grava
b=open(S+'free-rive-mascots/characters/gummo/gummo.riv','rb').read();o=b'';pos=0;i=0;n=0
def vu(v):
    r=b''
    while True:
        r+=bytes([(v&127)|(128 if v>127 else 0)]);v>>=7
        if not v:return r
while True:
    i=b.find(b'RIFF',i)
    if i<0:break
    if b[i+8:i+12]!=b'WEBP':i+=4;continue
    L=struct.unpack('<I',b[i+4:i+8])[0]+8;v=vu(L);assert b[i-len(v):i]==v,(n,L,b[i-4:i])
    if n in N:
        io_=io.BytesIO();out(N[n]).save(io_,'WEBP',quality=88,method=6);d=io_.getvalue();out(N[n]).save(S+f'novo{n}.png') if not VELHO else open(S+f'velho{n}.webp','wb').write(d)
    else:d=b[i:i+L]
    o+=b[pos:i-len(v)]+vu(len(d))+d;pos=i+L;i=pos;n+=1
o+=b[pos:];open(S+('velho.riv' if VELHO else 'zeca.riv'),'wb').write(o);print(n,len(b),len(o))
