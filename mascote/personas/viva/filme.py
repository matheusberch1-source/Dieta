import sys,math,subprocess,glob;pass
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import imageio_ffmpeg
W,H=1080,860;FN=sorted(f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in f and 'Sans' in f and 'Mono' not in f)[0];F=ImageFont.truetype(FN,44);G=ImageFont.truetype(FN,26)
def fundo(a,b,c):
    bg=Image.new('RGB',(W,H));d=ImageDraw.Draw(bg)
    for y in range(H):t=y/H;d.line((0,y,W,y),fill=tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3)))
    d.ellipse((-400,690,W+400,1250),fill=c);return bg
SOL=fundo((255,244,205),(255,214,120),(243,186,84));CEU=fundo((226,222,240),(196,186,220),(158,142,190))
p=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','12','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-r','24','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
def shot(tit,bg,L,rep=2):
    A=[sorted(glob.glob(f'f/{n}_*.png')) for n,_ in L];n=min(map(len,A));w=W//len(L);C=[]
    for k in range(n):
        f=bg.copy();d=ImageDraw.Draw(f);so=Image.new('L',(W,H));ds=ImageDraw.Draw(so)
        for i in range(len(L)):x=w*i+w//2;ds.ellipse((x-w*.40,722,x+w*.40,768),fill=80)
        f.paste((60,35,20),(0,0),so.filter(ImageFilter.GaussianBlur(10)))
        for i,(_,t) in enumerate(L):
            im=Image.open(A[i][k]);s=.76;im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS);f.paste(im,(w*i+w//2-im.width//2,int(752-805*s)),im);d.text((w*i+w//2,812),t,font=G,fill=(45,26,32),anchor='mm')
        d.text((W/2,62),tit,font=F,fill=(45,26,32),anchor='mm');C.append(f.tobytes())
    for _ in range(rep):
        for c in C:p.stdin.write(c)
T=('Desnutrido','Saudável','Fortão');U=('Desnutrida','Saudável','Fortona')
shot('Caramelo',SOL,[(f'cao{i}',T[i]) for i in range(3)]);shot('Amora',SOL,[(f'cadela{i}',U[i]) for i in range(3)]);shot('Brutus',CEU,[(f'pantero{i}',T[i]) for i in range(3)]);shot('Malva',CEU,[(f'pantera{i}',U[i]) for i in range(3)])
p.stdin.close();print(p.wait())
