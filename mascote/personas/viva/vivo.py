# a arte da folha não muda: o rosto é movido pelo LivePortrait, o corpo por uma deformação suave
from lp import *;from PIL import Image
K=3.072
# folha, caixa, rosto(x,y,lado), boca, raiz do rabo, caixa do rabo
F_={'cao0':('caes',(40,30,245,312),(168,92,160),(192,128),(98,205),(58,180,104,245)),'cao1':('caes',(35,325,240,635),(158,385,165),(180,417),(92,500),(42,440,96,525)),'cao2':('caes',(8,638,264,997),(158,705,170),(185,725),(80,860),(12,748,90,885)),
'cadela0':('caes',(268,35,462,312),(378,105,170),(405,142),(318,235),(275,222,306,272)),'cadela1':('caes',(268,340,472,635),(380,412,180),(408,425),(322,530),(272,490,320,560)),'cadela2':('caes',(266,646,484,997),(392,715,180),(425,738),(325,815),(268,755,325,880)),
'pantero0':('pan',(30,75,290,482),(222,135,150),(240,165),(155,410),(33,395,150,460)),'pantero1':('pan',(365,12,612,486),(528,78,155),(545,105),(462,430),(372,365,455,452)),'pantero2':('pan',(660,0,955,486),(828,62,150),(845,72),(745,380),(668,325,735,420)),
'pantera0':('pan',(22,532,270,992),(208,585,140),(225,615),(145,900),(28,895,140,980)),'pantera1':('pan',(355,500,610,996),(513,560,145),(528,592),(440,915),(362,840,440,930)),'pantera2':('pan',(676,486,960,997),(837,545,145),(850,570),(760,900),(685,820,745,918))}
sv=lambda t:(lambda t:t*t*(3-2*t))(np.clip(t,0,1))
class Fig:
    def __init__(s,n,H=900,W=720,alt=690):
        fo,s.b,s.h,s.m,s.rr,s.rb=F_[n];g=np.asarray(Image.open(fo+'2.png')).astype('f4');g=np.pad(g,((60,60),(60,60),(0,0)),'edge');x0,y0,x1,y1=s.b;s.e=min(alt/(y1-y0),600/(x1-x0)*1.0);s.W,s.H=W,H;cx=(x0+x1)/2;s.ox=cx-W/2/s.e;s.oy=y1-(H-95)/s.e
        # fundo da própria folha, sem os vizinhos
        yy,xx=np.mgrid[0:H,0:W].astype('f4');ux,uy=xx/s.e+s.ox,yy/s.e+s.oy;im=cv2.remap(g,ux*K+60,uy*K+60,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);d=np.maximum.reduce([x0-ux,ux-x1,y0-uy,uy-y1]);a=sv(-d/7+.15)[...,None];bg=np.median(np.concatenate([im[int((y0-s.oy)*s.e)+4:int((y0-s.oy)*s.e)+12,W//3:W//2].reshape(-1,3)]),0);s.im=im*a+bg*(1-a);s.bg=bg
        s.ux,s.uy,s.xx,s.yy=ux,uy,xx,yy;hx,hy,l=s.h;s.q=[int(round((hx-l/2-s.ox)*s.e)),int(round((hy-l/2-s.oy)*s.e)),int(round(l*s.e))];X,Y,L=s.q;M=cv2.warpAffine(s.im,np.float32([[512/L,0,-X*512/L],[0,512/L,-Y*512/L]]),(512,512),flags=cv2.INTER_AREA if L>512 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);s.src=M.clip(0,255).astype('u1');s.r=Rosto(s.src)
        t=np.linspace(-1,1,L);bx=sv((1-np.abs(t))/.16);s.mk=(bx[:,None]*bx[None])[...,None].astype('f4');s.base=cv2.resize(s.r.gera(),(L,L),interpolation=cv2.INTER_CUBIC).astype('f4')
        rx0,ry0,rx1,ry1=s.rb;s.wr=cv2.GaussianBlur(((ux>rx0-8)&(ux<rx1)&(uy>ry0-8)&(uy<ry1+4)).astype('f4'),(0,0),4*s.e);dr=np.hypot(ux-s.rr[0],uy-s.rr[1]);s.wr*=sv(dr/dr[(ux>rx0)&(ux<rx1)&(uy>ry0)&(uy<ry1)].max()*1.15)
    def quadro(s,rosto,resp=0,bal=0,rabo=0,sobe=0,incl=0,extra=None):
        X,Y,L=s.q;f=cv2.resize(s.r.gera(**rosto),(L,L),interpolation=cv2.INTER_CUBIC).astype('f4');im=s.im.copy();a,b=max(0,Y),max(0,X);c,d=min(s.H,Y+L),min(s.W,X+L);z=slice(a-Y,c-Y),slice(b-X,d-X);im[a:c,b:d]=im[a:c,b:d]*(1-s.mk[z])+f[z]*s.mk[z]
        if extra:extra(im,s)
        x0,y0,x1,y1=s.b;h=np.clip((y1-8-s.uy)/(y1-y0),0,1);px,py=(x0+x1)/2+(s.h[0]-(x0+x1)/2)*.6,s.h[1]+s.h[2]*.42+(y1-y0)*.10;R=(y1-y0)*.17;g=np.exp(-((s.ux-px)/R)**2-((s.uy-py)/R)**2);dx=bal*h**1.6+incl*h**2+resp*.020*(s.ux-px)*g;dy=-resp*.9*sv(h*1.6)+resp*.010*(s.uy-py)*g-sobe*sv(h*1.3)
        an=rabo*s.wr;co,si=np.cos(an),np.sin(an);rx,ry=s.ux-s.rr[0],s.uy-s.rr[1];tx,ty=rx*co+ry*si-rx,-rx*si+ry*co-ry
        return cv2.remap(im,(s.xx-dx*s.e+tx*s.e).astype('f4'),(s.yy-dy*s.e+ty*s.e).astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).clip(0,255).astype('u1')
