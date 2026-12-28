"""Recorta as folhas dos quatro personagens e grava personas_arte.js.
python3 recorta.py CACHORROS.jpg PANTERAS.jpg isnet-general-use.onnx   (modelo do projeto rembg; precisa de onnxruntime, scipy e pillow)
Olhos, boca, rabo e pescoço foram marcados à mão, em pixels de cada recorte."""
import sys
import numpy as np,onnxruntime as ort
from PIL import Image
from scipy import ndimage as nd
D=Image.open(sys.argv[1]).convert('RGB');P=Image.open(sys.argv[2]).convert('RGB')
C={}
for i,(y0,y1) in enumerate([(30,482),(505,975),(985,1530)]):
    C[f'cao{i}']=(D,(10,y0,402,y1));C[f'cadela{i}']=(D,(402,y0,745,y1))
C['cao0']=(D,(70,30,400,482))
for i,(x0,x1) in enumerate([(30,470),(560,930),(1010,1490)]):
    C[f'pantero{i}']=(P,(x0,0,x1,745));C[f'pantera{i}']=(P,(x0,750,x1,1530))
s=ort.InferenceSession(sys.argv[3],providers=['CPUExecutionProvider'])
for n,(im,b) in C.items():
    a=im.crop(b);w,h=a.size;L=max(w,h)+60;q=Image.new('RGB',(L,L),im.getpixel((5,5)));ox,oy=(L-w)//2,(L-h)//2;q.paste(a,(ox,oy))
    x=np.asarray(q.resize((1024,1024),Image.LANCZOS)).astype('f4')/255-.5
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0];m=(m-m.min())/(m.max()-m.min())
    m=np.asarray(Image.fromarray((m*255).astype('u1')).resize((L,L),Image.LANCZOS)).astype('f4')[oy:oy+h,ox:ox+w]/255
    m=np.clip((m-.12)/.76,0,1)
    l,k=nd.label(m>.3);t=nd.sum(m,l,range(1,k+1));m=m*nd.binary_dilation(l==1+int(np.argmax(t)),iterations=2)
    c=np.asarray(a).astype('f4');bg=np.array(im.getpixel((5,5)),'f4')
    # tira o creme das bordas
    A=np.maximum(m,.15)[...,None];f=np.clip((c-bg*(1-A))/A,0,255);c=np.where((m<.98)[...,None],f,c)
    o=Image.fromarray(np.dstack([c,m*255]).astype('u1'),'RGBA');bb=Image.fromarray((m*255).astype('u1')).point(lambda v:255*(v>20)).getbbox();o=o.crop(bb);o.save(f'{n}.png');print(n,o.size)

# limpeza e marcas
import numpy as np,json,base64,io
from PIL import Image
from scipy import ndimage as nd
OL=dict(cao0=[[162,76,15,11],[214,76,10,10]],cao1=[[171,75,16,16],[222,68,12,15]],cao2=[[223,65,14,12],[275,62,10,12]],
cadela0=[[165,75,18,13],[217,84,12,13]],cadela1=[[167,69,17,15],[221,75,13,14]],cadela2=[[203,63,15,13],[256,71,12,13]],
pantero0=[[278,68,12,8],[332,76,10,7]],pantero1=[[215,56,12,8],[267,70,11,7]],pantero2=[[233,48,12,6],[291,60,9,6]],
pantera0=[[271,65,13,9],[318,75,11,8]],pantera1=[[218,67,14,11],[270,81,11,9]],pantera2=[[222,50,13,8],[274,63,9,7]])
BO=dict(cao0=[190,137],cao1=[200,125],cao2=[258,114],cadela0=[187,133],cadela1=[190,115],cadela2=[230,105],pantero0=[282,118],pantero1=[235,108],pantero2=[252,88],pantera0=[269,117],pantera1=[235,112],pantera2=[247,90])
RA=dict(cao0=[45,220,315],cao1=[62,180,295],cao2=[85,165,330],cadela0=[45,262,385],cadela1=[68,215,335],cadela2=[90,200,350],pantero0=[0,0,0],pantero1=[75,535,670],pantero2=[95,500,650],pantera0=[130,550,670],pantera1=[90,510,650],pantera2=[90,505,650])
PE=dict(cao0=150,cao1=165,cao2=165,cadela0=150,cadela1=150,cadela2=160,pantero0=165,pantero1=150,pantero2=165,pantera0=170,pantera1=165,pantera2=165) # altura do pescoço
MAN=dict(cao0=[(100,258,17,26,0)],cao1=[(110,300,17,18,0)],cadela0=[(93,273,15,20,0)],cadela1=[(110,298,17,24,0),(138,292,16,26,1)],cadela2=[(140,350,17,30,0)])
out={}
for n in OL:
    a=np.asarray(Image.open(n+'.png')).astype('f4');c,m=a[...,:3].copy(),a[...,3]/255;h,w=m.shape;yy,xx=np.mgrid[:h,:w]
    for(cx,cy,rx,ry,t)in MAN.get(n,[]):
        d=((xx-cx)/rx)**2+((yy-cy)/ry)**2;k=np.clip((1.35-d)/.7,0,1)[...,None]
        L=c.mean(2);ba=nd.gaussian_filter(L,7);de=L-nd.gaussian_filter(L,2.5)
        if t: l=np.full_like(L,186)+de*1.2;tint=np.array([1.33,.99,.63])
        else: l=ba*.45+118*.55+de*.8;tint=np.array([1.52,.90,.40])
        c=c*(1-k)+np.clip(l[...,None]*tint,0,255)*k
    if n=='cadela2': m[(xx<30)&(yy>478)]=0;m[(xx>50)&(xx<84)&(yy>222)&(yy<264)&(c.min(2)>175)&(c[...,2]>c[...,0]*.78)]=0
    m=np.clip((m-.42)/.5,0,1);m=np.minimum(m,nd.gaussian_filter(np.minimum(m,nd.minimum_filter(m,3)*.75+m*.25),.6))
    claro=n[:2]=='ca'
    # a borda herda a cor de dentro, sem o halo creme
    dentro=nd.binary_erosion(m>.95,iterations=2 if claro else 1);i=nd.distance_transform_edt(~dentro,return_distances=False,return_indices=True);cf=c[i[0],i[1]];r=(nd.distance_transform_edt(~dentro)<4)[...,None]&~dentro[...,None]
    c=np.where(r,cf*.8+c*.2,cf*(~dentro[...,None])+c*dentro[...,None])
    pe=m[int(h*.93):];cols=np.where(pe.max(0)>.5)[0];cx=float((cols.min()+cols.max())/2)
    if n in('cao0','cadela0','pantero0'):cx=float(np.average(np.arange(w),weights=(m[int(h*.5):]).sum(0)))
    ol=[]
    for(x,y,rx,ry)in OL[n]:
        d=((xx-x)/rx)**2+((yy-y)/ry)**2;q=(d>1.9)&(d<3.2)&(yy>y)&(m>.9);v=np.median(c[q],0);ol.append([x,y,rx,ry]+[int(z) for z in v])
    im=Image.fromarray(np.dstack([np.clip(c,0,255),m*255]).astype('u1'),'RGBA');im.save(n+'_l.png');b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6,alpha_quality=90)
    out.setdefault(n[:-1],[]).append(dict(w=w,h=h,cx=round(cx),pe=PE[n],olhos=ol,boca=BO[n],rabo=RA[n],s='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()))
    print(n,w,h,round(cx),len(b.getvalue()),ol[0][4:])
open('personas_arte.js','w').write('/* arte dos quatro personagens, em três corpos cada (mascote/personas/recorta.py) */\nconst PERSONA_ARTE='+json.dumps(out,separators=(',',':'))+';\n')
