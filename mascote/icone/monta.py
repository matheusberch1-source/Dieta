"""Faz todos os tamanhos do ícone a partir das cabeças de icone.js: python3 -I mascote/icone/monta.py PASTA"""
import sys, io, re, math, base64, pathlib
from PIL import Image, ImageDraw, ImageChops
de = pathlib.Path(sys.argv[1]); R = pathlib.Path(__file__).resolve().parents[2]; res = R / 'android/res'
COR = {'careta': ('#1fb36b', '#2cc97e'), 'fome': ('#ff9f1c', '#ffb84d'), 'dorme': ('#27408b', '#3454ab')}
def cabeca(c): m = Image.open(de / (c + '.png')).convert('RGBA'); return m.crop(m.getbbox())
def fundo(n, a, b):
    k = Image.new('RGBA', (n * 2, n * 2), a); d = ImageDraw.Draw(k); x, y = n, n * 1.12
    for i in range(12):
        t = i * math.pi / 6; d.polygon([(x, y), (x + 3 * n * math.cos(t), y + 3 * n * math.sin(t)), (x + 3 * n * math.cos(t + math.pi / 12), y + 3 * n * math.sin(t + math.pi / 12))], fill=b)
    return k.resize((n, n), Image.LANCZOS)
def poe(k, m, larg, y):
    n = k.width; w = round(n * larg); m = m.resize((w, round(m.height * w / m.width)), Image.LANCZOS)
    k.paste(m, (round((n - w) / 2), round(n * y)), m); return k
def icone(c, n, larg=1.06, y=.10): return poe(fundo(n, *COR[c]), cabeca(c).rotate(-7, Image.BICUBIC, expand=True), larg, y)
for c, s, l in (('careta', '', 'frente'), ('fome', '_fome', 'fome'), ('dorme', '_dorme', 'dorme')):
    k = icone(c, 1024); masc = Image.new('L', (1024, 1024)); ImageDraw.Draw(masc).rounded_rectangle((0, 0, 1023, 1023), 230, fill=255); k.putalpha(masc)
    k.resize((512, 512), Image.LANCZOS).save(res / f'drawable/icon{s}.png', optimize=True)
    # ícone adaptável: o celular corta em círculo o meio de 72 dos 108
    icone(c, 864, .74, .225).resize((432, 432), Image.LANCZOS).convert('RGB').save(res / f'drawable-nodpi/logo_{l}.png', optimize=True)
# ícone de uma cor só (Android 13): a silhueta clara com os traços escuros vazados
m = cabeca('careta').rotate(-7, Image.BICUBIC, expand=True); luz = m.convert('L').point(lambda v: max(0, min(255, (v - 70) * 4))); a = ImageChops.multiply(luz, m.getchannel('A'))
b = Image.new('RGBA', m.size, 'white'); b.putalpha(a); k = Image.new('RGBA', (864, 864)); w = round(864 * .56); b = b.resize((w, round(b.height * w / b.width)), Image.LANCZOS); k.paste(b, ((864 - w) // 2, (864 - b.height) // 2)); k.resize((432, 432), Image.LANCZOS).save(res / 'drawable-nodpi/logo_mono.png', optimize=True)
q = icone('careta', 1024).convert('RGB')
for n in (180, 512): q.resize((n, n), Image.LANCZOS).save(R / f'iphone-{n}.png', optimize=True)
r = icone('careta', 1024); mm = Image.new('L', (1024, 1024)); ImageDraw.Draw(mm).rounded_rectangle((0, 0, 1023, 1023), 230, fill=255); r.putalpha(mm); o = io.BytesIO(); r.resize((96, 96), Image.LANCZOS).save(o, 'WEBP', quality=86, method=6)
h = (R / 'index.html').read_text(encoding='utf-8'); u = 'data:image/webp;base64,' + base64.b64encode(o.getvalue()).decode()
h, n1 = re.subn(r'(<link rel="icon" href=")data:[^"]+', lambda z: z[1] + u, h); h, n2 = re.subn(r'(<span id="logo"><img [^>]*src=")data:[^"]+', lambda z: z[1] + u, h); assert n1 == n2 == 1
(R / 'index.html').write_text(h, encoding='utf-8')
