from PIL import Image,ImageDraw,ImageFilter
import numpy as np
A='/tmp/arte/arte/';R='./android/res/'
FU={'frente':(0xFF,0xD2,0x3F),'fome':(0xFF,0x9A,0x3C),'dorme':(0x24,0x40,0x7A)}
import sys;exec(sys.argv[1]) if len(sys.argv)>1 else None
for n in('frente','fome','dorme'):
    im=Image.open(A+n+'.png').convert('RGBA');a=np.array(im)[...,3];ys,xs=np.where(a>140)
    top,l,r=ys.min(),xs.min(),xs.max();cx=(l+r)/2;larg=r-l
    def monta(T,vis,topo):
        # vis = largura visível; orelhas ocupam 88% dela e o corpo sai por baixo
        k=vis*.885/larg;w=round(im.width*k);j=im.resize((w,w),Image.LANCZOS);c=Image.new('RGBA',(T,T));c.alpha_composite(j,(max(0,0),0)) if False else None
        x=round(T/2-cx*k);y=round((T-vis)/2+vis*topo-top*k);t=Image.new('RGBA',(T,T));t.paste(j,(x,y));return t
    f=monta(432,300,.075);f.save(R+'drawable-nodpi/logo_%s.png'%n,optimize=True)
    if n=='frente':
        q=np.array(monta(864,600,.075)).astype(float);mx=q[...,:3].max(-1);mn=q[...,:3].min(-1);creme=np.clip((mn/np.maximum(mx,1)-.40)/.12,0,1)*np.clip((mx-150)/50,0,1)
        al=q[...,3]*(1-creme);o=np.zeros_like(q,dtype=np.uint8);o[...,:3]=255;o[...,3]=al.astype(np.uint8);al2=Image.fromarray(al.astype(np.uint8)).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(3)).point(lambda v:max(0,min(255,(v-96)*4)));o[...,3]=np.array(al2);m=Image.fromarray(o).resize((432,432),Image.LANCZOS);m.save(R+'drawable-nodpi/logo_mono.png',optimize=True)
    G=768;g=monta(G,G,.075);b=Image.new('RGBA',(G,G),FU[n]+(255,));b.alpha_composite(g);ma=Image.new('L',(G,G));ImageDraw.Draw(ma).rounded_rectangle((0,0,G-1,G-1),radius=int(G*.24),fill=255);b.putalpha(ma)
    b.resize((192,192),Image.LANCZOS).save(R+'drawable/icon%s.png'%('' if n=='frente' else '_'+n),optimize=True)
    if n=='frente':b.resize((160,160),Image.LANCZOS).save(A+'logo.webp',quality=90);b.resize((512,512),Image.LANCZOS).save(A+'icone512.png')
# folha de conferência
s=Image.new('RGBA',(1500,560),(90,100,110,255))
for i,n in enumerate(('frente','fome','dorme')):
    b=Image.new('RGBA',(432,432),FU[n]+(255,));b.alpha_composite(Image.open(R+'drawable-nodpi/logo_%s.png'%n).convert('RGBA'));m=Image.new('L',(432,432));ImageDraw.Draw(m).ellipse((72,72,360,360),fill=255);s.paste(b,(i*300-60,-60),m);s.alpha_composite(Image.open(R+'drawable/icon%s.png'%('' if n=='frente' else '_'+n)).convert('RGBA'),(i*220+20,330))
b=Image.new('RGBA',(432,432),(30,70,50,255));b.alpha_composite(Image.open(R+'drawable-nodpi/logo_mono.png'));m=Image.new('L',(432,432));ImageDraw.Draw(m).ellipse((72,72,360,360),fill=255);s.paste(b,(900-60,-60),m)
