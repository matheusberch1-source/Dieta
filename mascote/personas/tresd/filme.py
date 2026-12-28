import sys,math,subprocess,os;sys.path.insert(0,'../rig/py')
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import imageio_ffmpeg,glob
R=[(0,'triste',2,'Sem cuidado: desnutrido e triste'),(0,'parado',1,'Começo: bem magrinho'),(1,'oi',2,'30 dias bons: saudável'),(1,'come',1,'Comendo'),(1,'bebe',1,'Bebendo água'),(1,'corre',5,'Correndo'),(2,'treina',3,'90 dias bons: fortão'),(2,'festa',4,'Bateu a meta'),(1,'dorme',2,'Dormindo')]
W,H=720,900;bg=Image.new('RGB',(W,H));d=ImageDraw.Draw(bg)
for y in range(H):t=y/H;d.line((0,y,W,y),fill=(255,int(236-28*t),int(176-90*t)))
r=Image.new('RGBA',(W,H));q=ImageDraw.Draw(r)
for i in range(0,24,2):a,b=i*math.pi/12,(i+1)*math.pi/12;q.polygon([(360,430),(360+1500*math.cos(a),430+1500*math.sin(a)),(360+1500*math.cos(b),430+1500*math.sin(b))],fill=(255,255,255,46))
bg.paste(r,(0,0),r);d.ellipse((-330,735,1050,1150),fill=(245,182,45))
fs=[f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in f and 'Sans' in f and 'Mono' not in f];F=ImageFont.truetype(sorted(fs)[0],32)
p=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','15','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
for i,n,k,t in R:
    L=sorted(glob.glob(f'f/{i}_{n}_*.png'));C=[]
    for a in L:
        im=Image.open(a);im=im.resize((700,round(700*im.height/im.width)),Image.LANCZOS);f=bg.copy();s=Image.new('L',(W,H));ImageDraw.Draw(s).ellipse((225,742,495,782),fill=75);f.paste((70,35,10),(0,0),s.filter(ImageFilter.GaussianBlur(9)));f.paste(im,(10,112),im);g=ImageDraw.Draw(f);g.text((W/2,62),t,font=F,fill=(43,26,32),anchor='mm');C.append(f.tobytes())
    for _ in range(k):
        for c in C:p.stdin.write(c)
p.stdin.close();print(p.wait())
