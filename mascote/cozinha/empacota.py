# junta os pratos e a cozinha: python empacota.py PASTA_DAS_IMAGENS REPO
import base64,io,json,sys
from PIL import Image
P,D=sys.argv[1]+'/',sys.argv[2]+'/'
def w(im,**k): b=io.BytesIO(); im.save(b,'WEBP',**k); return "data:image/webp;base64,"+base64.b64encode(b.getvalue()).decode()
import re; s=open(D+'fotos_pratos.js').read(); cab=s[:s.index('[')+1]; velhas=re.findall(r'"data:image[^"]*"',s)[:44]; assert len(velhas)==44
novos=[json.dumps(w(Image.open(P+f'c/{i}.png').convert('RGBA').resize((272,272),Image.LANCZOS),quality=74,alpha_quality=80,method=6)) for i in range(44,60)]
open(D+'fotos_pratos.js','w').write(cab+'\n'+',\n'.join(velhas+novos)+'\n];\n')
o={}
for m,n in(('on','on'),('off','off'),('mapa','map')):
    r=[]
    for k in range(11):
        im=Image.open(P+f'kf/{m}_{k:02d}.png').convert('RGBA')
        if n=='map':
            f=Image.new('RGBA',im.size,(0,0,0,255)); f.alpha_composite(im); im=f.convert('L').resize((640,588),Image.NEAREST).point(lambda v:min(8,round(v/28))*28).convert('RGB'); r.append(w(im,lossless=True,quality=100,method=6))
        else: r.append(w(im.resize((640,588),Image.LANCZOS),quality=68,alpha_quality=70,method=6))
    o[n]=r; print(n,sum(map(len,r))//1024,'KB')
open(D+'cozinha_fotos.js','w').write("/* A cozinha da aba Recipy: modelada em 3D para o Zeca (mascote/cozinha), 11 ângulos. on: tudo ligado; off: apagado; map: qual aparelho está em cada ponto */\nself.COZ_FOTO = {\n"+",\n".join(f'"{k}": '+json.dumps(v) for k,v in o.items())+"\n};\n")
