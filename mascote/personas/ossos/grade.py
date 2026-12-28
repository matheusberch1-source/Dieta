import sys;sys.path.insert(0,'py')
from PIL import Image,ImageDraw
n=sys.argv[1];x0,y0,x1,y1=map(int,sys.argv[2:6]);k=int(sys.argv[6]);o=Image.open(f'recortes/{n}_l.png').crop((x0,y0,x1,y1));o=o.resize((o.width*k,o.height*k),3);F=Image.new('RGB',o.size,(70,110,200));F.paste(o,(0,0),o);d=ImageDraw.Draw(F,'RGBA')
for g in range((x0+9)//10*10,x1,10):d.line(((g-x0)*k,0,(g-x0)*k,F.height),fill=(0,255,255,200 if g%50==0 else 70));g%50==0 and d.text(((g-x0)*k+2,2),str(g),fill='white')
for g in range((y0+9)//10*10,y1,10):d.line((0,(g-y0)*k,F.width,(g-y0)*k),fill=(0,255,255,200 if g%50==0 else 70));g%50==0 and d.text((2,(g-y0)*k+2),str(g),fill='yellow')
F.save(sys.argv[7])
