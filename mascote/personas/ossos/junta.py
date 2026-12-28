import sys,glob,io,base64,json,os;sys.path.insert(0,'py')
from PIL import Image
o={}
for f in sorted(glob.glob('obj/*.png')):
    i=Image.open(f).convert('RGBA');b=i.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();i=i.crop(b);z=io.BytesIO();i.save(z,'WEBP',quality=88,method=6);o[os.path.basename(f)[:-4]]=[i.width,i.height,'data:image/webp;base64,'+base64.b64encode(z.getvalue()).decode()]
open('rig_obj.js','w').write('self.RIG_OBJ='+json.dumps(o,separators=(',',':'))+';');print(len(open('rig_obj.js').read()),{k:v[:2] for k,v in o.items()})
