# junta f_on, f_off e f_mapa (frente.py) em cozinha_fotos.js: python empacota.py PASTA SAIDA.js
import sys, io, base64, json
import numpy as np
from PIL import Image, ImageFilter
P, S = sys.argv[1:3]; IDS = ['fogao', 'forno', 'micro', 'airfryer', 'liquidificador', 'pressao', 'sanduicheira', 'geladeira']
on, off, mp = (Image.open(f'{P}/f_{m}.png').convert('RGBA') for m in ('on', 'off', 'mapa'))
x0, y0, x1, y1 = off.getbbox(); W, H = x1 - x0, y1 - y0; on, off, mp = (i.crop((x0, y0, x1, y1)) for i in (on, off, mp)); M = np.rint(np.array(mp)[:, :, 0] / 28).astype(int)
def uri(i, q): b = io.BytesIO(); i.save(b, 'WEBP', quality=q, method=6, alpha_quality=90); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
pc = {}
for n, k in enumerate(IDS, 1):
    # a peça acesa, com 2 px de folga e borda macia para não deixar halo branco; o vizinho não entra
    m = Image.fromarray(((M == n) * 255).astype('uint8')); g = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1)); viz = (M > 0) & (M != n); a = np.array(g); a[viz] = 0; a[np.array(m) > 0] = 255
    i = on.copy(); i.putalpha(Image.fromarray(np.minimum(a, np.array(on)[:, :, 3]))); b = Image.fromarray(a).getbbox(); c = m.getbbox()
    pc[k] = {'c': [round(v, 2) for v in (b[0] / W * 100, b[1] / H * 100, (b[2] - b[0]) / W * 100, (b[3] - b[1]) / H * 100)], 't': [round(v, 2) for v in (c[0] / W * 100, c[1] / H * 100, (c[2] - c[0]) / W * 100, (c[3] - c[1]) / H * 100)], 'i': uri(i.crop(b), 86)}
open(S, 'w').write('/* A cozinha da aba Recipy, modelada em 3D para o Zeca (mascote/cozinha). f: tudo apagado; p: cada aparelho aceso (c: onde fica, t: onde toca, em %) */\nself.COZ_FOTO = ' + json.dumps({'w': W, 'h': H, 'f': uri(off, 84), 'p': pc}, separators=(',', ':')) + ';\n')
print(W, H, {k: v['t'] for k, v in pc.items()})
