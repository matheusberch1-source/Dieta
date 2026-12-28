"""Peças soltas das fotos de receita: cada comida sai sozinha, transparente e com a própria sombra, sempre com a mesma câmera.
O app empilha as peças (receitas_infinitas.js) e a foto fica igual aos ingredientes da receita.
  python camadas.py PASTA [ids,separados]      # renderiza
  python camadas.py --junta PASTA camadas_fotos.js   # empacota em webp"""
import sys, os
if sys.argv[1] == '--junta':
    import base64, io, json
    from PIL import Image, ImageMath
    o = {}
    for f in sorted(os.listdir(sys.argv[2])):
        if not f.endswith('.png'): continue
        i = Image.open(os.path.join(sys.argv[2], f)).convert('RGBA'); r, g, b_, al = i.split(); m = ImageMath.lambda_eval(lambda k: k['convert'](k['a'] * (1 - .5 * ((k['r'] + k['g'] + k['b']) < 60) * (k['a'] < 250)), 'L'), a=al, r=r, g=g, b=b_) if f[:-4] in ('b_folhas', 'b_batata', 'b_batatai', 'n_banana', 'n_cacau') else al; i.putalpha(m)  # sombra mais leve
        c = i.getchannel('A').point(lambda a: 255 if a > 4 else 0).getbbox(); i = i.crop(c); b = io.BytesIO(); i.save(b, 'WEBP', quality=66, alpha_quality=50, method=6); o[f[:-4]] = [c[0], c[1], base64.b64encode(b.getvalue()).decode()]
    open(sys.argv[3], 'w').write('/* Peças das fotos de receita, modeladas em 3D para o Zeca (mascote/pratos/camadas.py): id: [x, y, webp], em um quadro de 288 pontos */\nself.CAMADAS = ' + json.dumps(o, separators=(',', ':')) + ';\n'); print(len(o), os.path.getsize(sys.argv[3])); sys.exit()
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cozinha import *
VERDE = ('#3f8f2b', '#62b13f'); CAM = {}
P = {}; T = dict(larg=2.2, alvo=(0, 0, .32), inc=26); C = dict(inc=46, alvo=(0, 0, .62), larg=2.3)
def c(id, cam=P, chao=None):
    def w(f): CAM[id] = (f, cam, chao); return f
    return w
def poe(id, f, cam=P, chao=None): CAM[id] = (f, cam, chao)
def lado(n, x, y, r, z, f): [f(x + r * math.sqrt((i + .5) / n) * math.cos(i * 2.4), y + r * math.sqrt((i + .5) / n) * math.sin(i * 2.4) * .9, z, i) for i in range(n)]
# ---- materiais que se repetem
FR = lambda: mat('#e6b06a', '#d08f45', .4, .2, .35, 7, .35, tosta=('#8f4d1d', 5, (.52, .74)))
BIFE = lambda: mat('#7a4327', '#5d2f1b', .4, .15, .4, 7, .4, tosta=('#3c1c10', 5, (.5, .75)), borda=('#b5624a', .25, .6))
LOMBO = lambda: mat('#d79a68', '#b87343', .4, .2, .35, 6, .4, tosta=('#7e431d', 5, (.52, .76)), borda=('#f2d3bd', .25, .6))
BDOCE = lambda: mat('#f28c32', '#e06f1c', .4, .3, .25, 7, .25, tosta=('#a8501a', 6, (.6, .8)))
BATATA = lambda: mat('#f6d27a', '#e8b34a', .45, .25, .3, 6, .25, tosta=('#b06a22', 5, (.52, .76)))
MAND = lambda: mat('#fbefb8', '#f2dc8c', .5, .35, .35, 8, .1, tosta=('#d9a548', 4, (.62, .85)))
CENOURA = lambda: mat('#f58a2a', '#ea7018', .35, .3, .12, 6, .4)
BETER = lambda: mat('#a01e4e', '#7a1238', .25, .3, .12, 6, .6)
MILHO = lambda: mat('#ffd34f', '#f8b930', .3, .4, .05, 5, .4)
MUSSA = lambda: mat('#ffe08a', '#f8c64f', .3, .35, .3, 4, .4, tosta=('#e08a35', 4, (.6, .8)))
MINAS = lambda: mat('#fffdf6', '#f5efdf', .45, .45, .15, 7, .1)
PRES = lambda: mat('#f2a3a0', '#e58784', .4, .35, .15, 6, .3)
ATUM = lambda: mat('#edc7ad', '#d9a384', .45, .3, .4, 8, .2)
SARD = lambda: mat('#b9b3a8', '#8f8a86', .3, .2, .3, 6, .5, borda=('#d9b89a', .2, .6))
GRAO = lambda: mat('#efd39a', '#dcb56c', .4, .25, .15, 6, .3)
CAMAR = lambda: mat('#ff9d6e', '#f47a4c', .3, .4, .15, 6, .5, borda=('#ffd9c2', .1, .7))
def disco(m, borda=.1): return revol([(.001, .12), (.86, .12), (1, .06), (1, -.06), (.86, -.12), (.001, -.12)], 40, .02)
def roda(x, y, z, s, m, inc=.12, me=None): obj(me or disco(m), m, (x, y, z), (R.uniform(-inc, inc), R.uniform(-inc, inc), R.uniform(0, 6)), s)
def abobr(x, y, z, s): roda(x, y, z, s, mat('#e6eeb0', '#cfe08c', .3, .35, .15, 5, .4, tosta=('#c08a3a', 4, (.62, .86)), borda=('#3f7d2a', .3, .7)))
def camarao(x, y, z, s, rot):
    p = [(math.cos(a) * s, math.sin(a) * s) for a in np.linspace(-.4, 3.9, 9)]; k = [.24, .3, .33, .34, .32, .28, .22, .15, .08]; L = pecas(3, .03)
    for i, ((X, Y), q) in enumerate(zip(p, k)): c_, s_ = math.cos(rot), math.sin(rot); obj(L[i % 4], CAMAR(), (x + X * c_ - Y * s_, y + X * s_ + Y * c_, z), (0, 0, 0), s * q * 1.35)
    X, Y = p[-1]; c_, s_ = math.cos(rot), math.sin(rot); [obj(bola(3), mat('#f0562e', '#e0441f', .3, .3, .1), (x + (X + d * s * .22) * c_ - (Y - s * .25) * s_, y + (X + d * s * .22) * s_ + (Y - s * .25) * c_, z), (0, 0, rot + d * .5), (s * .13, s * .3, s * .05)) for d in (-1, 1)]
def ovo_meio(x, y, z, s, rot):
    v, f = ico(5); v = [(p[0], p[1] * (1 - .12 * p[0]), min(p[2], .0) * .8 + (.03 if p[2] > 0 else 0)) for p in v]; obj(malha(v, f), mat('#ffffff', '#fbf8f0', .25, .4, .03, 4, .5), (x, y, z), (.12, 0, rot), (s * 1.28, s * 1.02, s)); obj(bola(4, .02), mat('#ffbe32', '#f7a71c', .35, .4, .1, 6, .2), (x, y, z + s * .03), (.12, 0, rot), (s * .64, s * .6, s * .16))
def vagem(x, y, z, l, rot): a = R.uniform(-.25, .25); tubo([(x - l * math.cos(rot), y - l * math.sin(rot), z), (x + a * l * math.sin(rot), y - a * l * math.cos(rot), z + .015), (x + l * math.cos(rot), y + l * math.sin(rot), z)], .021, mat('#5da83a', '#3f8a2b', .3, .25, .1, 6, .4))
def anel_cebola(x, y, z, s, m=None): p = [(x + s * math.cos(a) * (1 + .1 * math.sin(3 * a)), y + s * math.sin(a), z + .02 * math.sin(2 * a + x * 9)) for a in np.linspace(.0, R.uniform(4.5, 6.2), 14)]; tubo(p, .014, m or mat('#f6e3c4', '#d9a763', .25, .4, .05, 5, .5))
def murcha(D, n, s=.09, cor=('#2f6e22', '#4c9234')):
    for i in range(n): r = .85 * math.sqrt((i + .5) / n); a = i * 2.4; x, y, z = D.em(r * math.cos(a), r * math.sin(a)); folha(x, y, z - .01, s * R.uniform(.8, 1.3), R.uniform(0, 6), cor, .12, .12)
def almond(x, y, z, s): obj(bola(4, .07, 2, R.randrange(9), 0, .05), mat('#85482a', '#643019', .4, .12, .5, 8, .35, tosta=('#3f1f11', 5, (.55, .78))), (x, y, z), (0, 0, R.random() * 6), (s, s, s * .85))
def coxa(x, y, z, rot, s=1):
    v, f = ico(4); o = []
    for p in v: t = (p[0] + 1) / 2; k = 1 - .72 * t ** 1.6; o.append((p[0] * 1.55, p[1] * k, p[2] * k * .85))
    obj(malha(o, f), mat('#d8893e', '#b8621f', .32, .2, .3, 5, .6, tosta=('#74340f', 4, (.5, .76))), (x, y, z), (0, 0, rot), .19 * s); q = Vector((math.cos(rot), math.sin(rot), 0)); m = mat('#fbf3e2', '#efe2c6', .4, .3, .05); tubo([(x + q.x * .26 * s, y + q.y * .26 * s, z), (x + q.x * .42 * s, y + q.y * .42 * s, z + .01)], .032 * s, m); [obj(bola(3), m, (x + q.x * .43 * s - q.y * d, y + q.y * .43 * s + q.x * d, z + .01), (0, 0, 0), .042 * s) for d in (-.025, .025)]
def cusc(D, n=900): m = mat('#ffdf66', '#ffcb3d', .7, .35, .25, 14); monte(D, m, .15, enc=1); espalha(pecas(2, .2), m, n, D, (.02, .017, .015), .5, .003, .5)
# ---- PRATO FEITO: quatro lugares no mesmo prato
c('prato')(lambda: prato())
A = lambda h=.2: Monte(-.3, .2, .4, .36, h, .3); B = lambda h=.12: Monte(.3, .27, .35, .3, h, -.3)
for id, f in dict(arroz=lambda: arroz(A()), arrozi=lambda: arroz(A(), ('#d9b27a', '#b98a4e')), macarrao=lambda: macarrao(A(.22), 70), pure=lambda: (pure(A(.17), ('#fff0bc', '#f8df92')), salsa(A(.19), 14)), batatai=lambda: (cubos(A(.12), 26, .078, BATATA()), salsa(A(.16), 14)), batata=lambda: (cubos(A(.12), 26, .078, BDOCE()), salsa(A(.16), 10)), cuscuz=lambda: cusc(A()), abobora=lambda: (pure(A(.17), ('#f59a35', '#e87f1f')), salsa(A(.19), 14)), mandioca=lambda: [obj(bola(4, .06, 1.2, i, .5), MAND(), (*A(.1).em(r * math.cos(a), r * math.sin(a))[:2], .1 + .07 * (i % 3 == 0)), (0, .08, R.uniform(-.5, .9)), (.17, .068, .06)) for i in range(11) for r, a in [(.78 * math.sqrt((i + .5) / 11), i * 2.4)]]).items(): poe('c_' + id, f, P, 'prato')
for id, f in dict(feijao=lambda: feijao(B()), lentilha=lambda: feijao(B(), 260, ('#9c7440', '#7d5628'), '#7c5a2c'), grao=lambda: espalha(pecas(3, .06), GRAO(), 120, B(.12), .042, .5, .02), brocolis=lambda: [brocolis(.3 + .16 * math.cos(a), .27 + .13 * math.sin(a), .07, .13, a) for a in (.4, 2.4, 4.4)], cenoura=lambda: lado(17, .3, .27, .29, .08, lambda x, y, z, i: roda(x, y, z + .02 * (i % 3), .075, CENOURA())), abobrinha=lambda: lado(13, .3, .27, .27, .08, lambda x, y, z, i: abobr(x, y, z + .02 * (i % 3), .1)), vagem=lambda: lado(24, .3, .27, .2, .08, lambda x, y, z, i: vagem(x, y, z + .025 * (i % 3), .13, R.uniform(-.6, .4))), couve=lambda: murcha(B(.1), 46, .1, ('#2c7a28', '#4fa03a')), beterraba=lambda: cubos(B(.1), 26, .055, BETER()), milho=lambda: espalha(pecas(3, .1), MILHO(), 170, B(.12), (.033, .028, .024), .6, .01)).items(): poe('s_' + id, f, P, 'prato')
FF = lambda h=.12: Monte(-.12, -.36, .42, .22, h, .12)
def meias(n, f): [f(-.12 + (i - (n - 1) / 2) * .86 / n, -.36 + (i - (n - 1) / 2) * .1 / n, i) for i in range(n)]
for id, f in dict(frango=lambda: file(-.12, -.36, .12, .4, .19, 6), bife=lambda: file(-.12, -.36, .12, .4, .19, 6, m=BIFE()), lombo=lambda: file(-.12, -.36, .12, .4, .19, 5, m=LOMBO()), tilapia=lambda: obj(bola(5, .09, 1.3, 3, .12, .04), mat('#f9e3b4', '#ecc47c', .38, .35, .45, 5, .4, tosta=('#b87028', 3.6, (.44, .7))), (-.12, -.36, .11), (0, .03, .12), (.42, .2, .075)), patinho=lambda: moida(FF(.13), 230), ovo=lambda: meias(2, lambda x, y, i: ovofrito(x, y, .07, .26)), ovoc=lambda: meias(4, lambda x, y, i: ovo_meio(x, y, .1, .1, 1.45 + .12 * i)), sardinha=lambda: meias(3, lambda x, y, i: obj(bola(4, .04, 1.2, i), SARD(), (x, y, .09), (0, 0, 1.2), (.21, .075, .055))), almondega=lambda: meias(4, lambda x, y, i: almond(x, y + .05 * (-1) ** i, .12, .105)), coxa=lambda: (coxa(-.32, -.36, .14, -.35), coxa(.02, -.33, .14, -.6)), desfiado=lambda: desfiado(FF(.14), 170), cubos=lambda: cubos(FF(.12), 26, .068, FR()), camarao=lambda: meias(6, lambda x, y, i: camarao(x, y + .07 * (-1) ** i, .09, .1, i * 1.1)), atum=lambda: espalha(pecas(3, .22, 2, .2), ATUM(), 44, FF(.11), (.075, .052, .042))).items(): poe('p_' + id, f, P, 'prato')
def molhoP(cor): m = mat(*cor, .12, .3, .15, 4, .9); monte(Monte(-.12, -.36, .3, .16, .06, .12, .15), m, .35, 4, enc=1)
poe('e_molho', lambda: (molhoP(('#c8351a', '#a82710')), salsa(Monte(-.12, -.36, .26, .13, .06, .12, .17), 9)), P, 'baixo'); poe('e_cebola', lambda: [anel_cebola(-.12 + R.uniform(-.27, .27), -.36 + R.uniform(-.09, .09), .19 + .01 * i % 3, R.uniform(.05, .1)) for i in range(17)], P, 'baixo')
poe('e_ervas', lambda: (salsa(Monte(-.12, -.36, .36, .15, .03, .12, .17), 34), roda(-.02, -.34, .2, .11, mat('#fff0a0', '#ffe066', .2, .4, .1, 5, .6, borda=('#f7c81e', .3, .7))), roda(-.2, -.36, .195, .11, mat('#fff0a0', '#ffe066', .2, .4, .1, 5, .6, borda=('#f7c81e', .3, .7)))), P, 'baixo'); poe('e_queijo', lambda: monte(Monte(-.12, -.36, .33, .17, .07, .12, .14), MUSSA(), .28, 4, enc=1), P, 'baixo')
for id, f in dict(alface=lambda: salada(Monte(.5, -.24, .16, .16, .05), 6, .18), alftom=lambda: (salada(Monte(.5, -.24, .16, .16, .05), 5, .17), tomatinho(.52, -.2, .14, .07), tomatinho(.44, -.35, .13, .066)), tomate=lambda: [rodela(.5 + .09 * math.cos(a), -.25 + .11 * math.sin(a), .08 + .02 * i, .115, (.1, .15)) for i, a in enumerate((.3, 2.3, 4.5))], pepino=lambda: [roda(.5 + .12 * math.cos(a), -.25 + .14 * math.sin(a), .08 + .012 * i, .09, mat('#e9f5cc', '#d3eaa6', .25, .4, .1, 5, .5, borda=('#3c7a2c', .3, .7))) for i, a in enumerate(np.linspace(0, 5.2, 6))], cenoura=lambda: queijo_ralado(Monte(.5, -.25, .2, .2, .1, 0, .04), 80, ('#f9923a', '#ec7419'), .06)).items(): poe('f_' + id, f, P, 'prato')
# ---- PRATO INTEIRO: base que cobre o prato e pedaços espalhados
for id, f in dict(macarrao=lambda: macarrao(Monte(0, 0, .67, .65, .22), 130), arroz=lambda: arroz(Monte(0, 0, .66, .63, .2), n=1700), arrozi=lambda: arroz(Monte(0, 0, .66, .63, .2), ('#d9b27a', '#b98a4e'), 1700), cuscuz=lambda: cusc(Monte(0, 0, .65, .62, .19), 2300), folhas=lambda: salada(Monte(0, 0, .82, .8, .05), 34, .23), omelete=lambda: omelete(Monte(0, 0, .7, .7, .13, 0, .03, .28), mat('#fbd05a', '#f0b438', .38, .3, .45, 4, .3, tosta=('#b56c20', 4.5, (.54, .78)))), pizza=lambda: (obj(revol([(.001, .05), (.68, .05), (.72, .1), (.78, .1), (.82, .05), (.82, .01), (.001, .0)], 120, .012), mat('#e9b566', '#d9923d', .55, .15, .3, 4, .1, tosta=('#9c5a20', 4, (.5, .75))), (0, 0, .09)), monte(Monte(0, 0, .74, .74, .02, 0, .13, .3), mat('#c93a1c', '#ad2a12', .25, .25, .3, 5, .5), .15, 5, enc=1), monte(Monte(0, 0, .66, .66, .03, 0, .14, .3), MUSSA(), .3, 5, enc=1))).items(): poe('b_' + id, f, P, 'prato')
def bacata(m): # batata assada aberta, com a barriga pronta para o recheio
    obj(bola(5, .05, 1.2, 4, .1, .02), m[0], (0, 0, .16), (0, 0, .25), (.68, .42, .2)); monte(Monte(0, 0, .53, .27, .09, .25, .32), m[1], .25, 6, enc=1)
poe('b_batatai', lambda: bacata((mat('#c08a4a', '#9a6528', .6, .1, .5, 7, .1), mat('#fff0bc', '#f8df92', .45, .35, .3, 6, .15))), P, 'prato'); poe('b_batata', lambda: bacata((mat('#a8543c', '#8a3c30', .6, .1, .5, 7, .1), mat('#f7963c', '#ec7a20', .45, .35, .3, 6, .15))), P, 'prato')
def cobre(cor, br=.6): m = mat(*cor, .2, .3, .2, 5, br); monte(Monte(0, .02, .44, .4, .1, 0, .22), m, .35, 4, enc=1)
poe('m_tomate', lambda: cobre(('#c8351a', '#a82710')), P, 'meio'); poe('m_branco', lambda: cobre(('#fff7e2', '#f6e6be'))  , P, 'meio'); poe('m_verde', lambda: cobre(('#6fa83a', '#4c8a28')), P, 'meio')
S = lambda h=.1: Monte(0, 0, .5, .48, h, 0, .2)
def esp(n, giro, f, r=.5):
    for i in range(n): q = r * math.sqrt((i + .4) / n); a = i * 2.39996 + giro; f(q * math.cos(a), q * math.sin(a) * .95, .3 - .16 * q, i)
for id, f in dict(frango=lambda: esp(15, .2, lambda x, y, z, i: obj(pecas(3, .08, 1.5, .7, .02)[i % 4], FR(), (x, y, z), (R.uniform(-.3, .3), R.uniform(-.3, .3), R.random() * 6), (.078, .064, .055))), carne=lambda: espalha(pecas(3, .28, 1.8, 0, .12), mat('#7d3a20', '#a0502c', .35, .15, .4, 8, .5), 130, S(), (.045, .036, .03), .8, .005, .35), atum=lambda: espalha(pecas(3, .22, 2, .2), ATUM(), 30, S(), (.08, .055, .045)), sardinha=lambda: esp(6, .6, lambda x, y, z, i: obj(bola(4, .04, 1.2, i), SARD(), (x, y, z), (0, 0, i * 1.3), (.15, .06, .045))), camarao=lambda: esp(8, .9, lambda x, y, z, i: camarao(x, y, z, .085, i * 1.7)), almondega=lambda: esp(6, .3, lambda x, y, z, i: almond(x, y, z + .03, .1)), presunto=lambda: esp(16, .5, lambda x, y, z, i: obj(bola(3, .04, 1.2, i, .9), PRES(), (x, y, z), (R.uniform(-.3, .3), R.uniform(-.3, .3), R.random() * 6), (.06, .055, .02))), ovo=lambda: esp(5, 1.1, lambda x, y, z, i: ovo_meio(x, y, z, .095, i * 1.2)), grao=lambda: espalha(pecas(3, .06), GRAO(), 60, S(), .04, .5, .02), bife=lambda: esp(12, .2, lambda x, y, z, i: obj(pecas(3, .08, 1.5, .5, .02)[i % 4], BIFE(), (x, y, z), (0, 0, R.random() * 6), (.12, .038, .035)))).items(): poe('x_' + id, f, P, 'meio')
for id, f in dict(tomate=lambda: esp(6, 1.9, lambda x, y, z, i: tomatinho(x, y, z + .02, .075), .56), brocolis=lambda: esp(6, 2.7, lambda x, y, z, i: brocolis(x, y, z, .09, i * 1.4), .56), milho=lambda: espalha(pecas(3, .1), MILHO(), 60, Monte(0, 0, .56, .54, .1, 0, .2), (.034, .029, .025), .6, .015), espinafre=lambda: murcha(Monte(0, 0, .58, .55, .1, 0, .22), 20, .12), cenoura=lambda: esp(11, 3.5, lambda x, y, z, i: roda(x, y, z, .055, CENOURA()), .57), abobrinha=lambda: esp(9, 4.3, lambda x, y, z, i: abobr(x, y, z, .085), .57), cebola=lambda: esp(11, 5.1, lambda x, y, z, i: anel_cebola(x, y, z + .02, .07, mat('#e7c3dc', '#b76aa0', .25, .4, .05, 5, .5)), .56), pimentao=lambda: esp(12, 5.8, lambda x, y, z, i: tubo([(x - .06, y, z), (x, y + .04 * (-1) ** i, z + .02), (x + .07, y + .01, z)], .018, mat(*[('#e23a22', '#c92c16'), ('#f7b920', '#eb9f10'), ('#4f9f35', '#3b8627')][i % 3], .2, .3, .05, 5, .6)), .56), beterraba=lambda: esp(12, .8, lambda x, y, z, i: obj(pecas(3, .04, 1.5, .8)[i % 4], BETER(), (x, y, z), (0, 0, R.random() * 6), .042), .57), vagem=lambda: esp(11, 1.3, lambda x, y, z, i: vagem(x, y, z, .08, R.random() * 6), .55), pepino=lambda: esp(9, 2.2, lambda x, y, z, i: roda(x, y, z, .08, mat('#e9f5cc', '#d3eaa6', .25, .4, .1, 5, .5, borda=('#3c7a2c', .3, .7))), .57), abacate=lambda: esp(7, 3.1, lambda x, y, z, i: obj(bola(4, .02, 1.2, 1, .4), mat('#dcea9a', '#a9cc5c', .35, .35, .05, 2.2, .3), (x, y, z), (0, 0, i * 1.1), (.08, .04, .035)), .55)).items(): poe('v_' + id, f, P, 'meio')
poe('q_mussarela', lambda: queijo_ralado(Monte(0, 0, .5, .47, .1, 0, .24), 90), P, 'meio'); poe('q_minas', lambda: esp(11, 4.8, lambda x, y, z, i: obj(pecas(3, .03, 1.2, .8)[i % 4], MINAS(), (x, y, z + .02), (0, .1, R.random() * 6), .043), .55), P, 'meio'); poe('q_salsa', lambda: salsa(Monte(0, 0, .56, .54, .1, 0, .24), 34), P, 'meio')
# ---- TIGELA: cremes e caldos; frutas à esquerda (e) e à direita (d)
def vaso(c1, c2, am=.014, br=.3): tigela(); liquido(.36, .89, mat(c1, c2, .35, .4, .2, 5, br), am)
for id, cor in dict(iogurte=('#fffdf8', '#f7f1e4'), mingau=('#f0dfba', '#e2c892'), cacau=('#7a4a2c', '#5c351e'), bananac=('#fdf0bd', '#f6e196'), rosa=('#f7b3c0', '#ee93a6'), manga=('#ffc94f', '#f9b32c'), abobora=('#f59a35', '#e87f1f'), feijao=('#7f4a2c', '#653820'), legumes=('#f0c85a', '#dfae3a'), batata=('#fbecb8', '#f3dc92'), lentilha=('#b98645', '#9a6a30'), verde=('#8fb84a', '#74a035')).items(): poe('t_' + id, (lambda k: lambda: vaso(*k, .03 if id in ('mingau',) else .016))(cor), T)
poe('t_cottage', lambda: (vaso('#fffdf6', '#f6eedd'), espalha(pecas(3, .12), mat('#fffefa', '#f6efe0', .35, .45, .1, 6, .35), 240, Monte(0, 0, .76, .76, .1, 0, .34), (.055, .05, .045))), T)
def cubf(cores, n=9, s=.075): return lambda x: lado(n, x, .12, .24, .43, lambda X, Y, z, i: obj(pecas(3, .05, 1.4, .7)[i % 4], mat(*cores, .28, .4, .1, 5, .5), (X, Y, z + .03 * (i % 2)), (R.uniform(-.4, .4), R.uniform(-.4, .4), R.random() * 6), s))
def kiwi(x, y, z, s): e = (R.uniform(-.2, .2), R.uniform(-.2, .2), 0); obj(disco(0), mat('#9ccf3e', '#7fb82c', .25, .4, .1, 6, .5, borda=('#8a6a3a', .3, .7)), (x, y, z), e, s); q = Euler(e).to_matrix(); p = q @ Vector((0, 0, .12 * s)); obj(bola(3), mat('#f1f3c8'), (x + p.x, y + p.y, z + p.z), e, (s * .27, s * .2, s * .05)); [obj(bola(2), mat('#20160e', rough=.3), (x + (q @ Vector((math.cos(a) * .42 * s, math.sin(a) * .42 * s, .13 * s))).x, y + (q @ Vector((math.cos(a) * .42 * s, math.sin(a) * .42 * s, .13 * s))).y, z + (q @ Vector((math.cos(a) * .42 * s, math.sin(a) * .42 * s, .13 * s))).z), (0, 0, a), (s * .06, s * .025, s * .02)) for a in np.linspace(0, 6, 16)]
def gomo(x, y, z, s): e = (R.uniform(-.2, .2), R.uniform(-.2, .2), R.random() * 6); obj(disco(0), mat('#ffb347', '#ff9d20', .2, .45, .1, 6, .6, borda=('#f57c00', .3, .7)), (x, y, z), e, s); q = Euler(e).to_matrix(); [obj(bola(3), mat('#ffc766', '#ffab2e', .15, .5, .1, 9, .7), Vector((x, y, z)) + q @ Vector((math.cos(a) * .5 * s, math.sin(a) * .5 * s, .1 * s)), (e[0], e[1], e[2] + a), (s * .32, s * .17, s * .06)) for a in np.linspace(0, 5.5, 8)]
def maracuja(x): m = Monte(x, .1, .27, .24, .03, 0, .37); monte(m, mat('#f7a81c', '#ee8f0c', .08, .5, .05, 4, 1), .25, enc=1); espalha([bola(3, .03)], mat('#2a1a12', '#3b261a', .15, 0, 0, 5, .8), 15, Monte(x, .1, .23, .2, .03, 0, .39), (.035, .023, .016))
FRUTA = dict(banana=lambda x: lado(6, x, .12, .24, .42, lambda X, Y, z, i: banana(X, Y, z + .02 * (i % 3), .125)), morango=lambda x: lado(4, x, .12, .2, .44, lambda X, Y, z, i: morango(X, Y, z, .14, i * 1.4)), mamao=cubf(('#ff8b4a', '#f4702c')), maca=lambda x: lado(8, x, .12, .23, .43, lambda X, Y, z, i: obj(pecas(3, .04, 1.3, .6)[i % 4], mat('#fdf3cf', '#f6e3a4', .35, .4, .1, 6, .3, borda=('#d3302a', .05, .5)), (X, Y, z + .02 * (i % 2)), (R.uniform(-.3, .3), R.uniform(-.3, .3), R.random() * 6), (.085, .06, .055))), manga=cubf(('#ffb52e', '#f99a12')), abacaxi=cubf(('#fff08a', '#ffdc4a'), 9, .072), uva=lambda x: lado(9, x, .12, .23, .43, lambda X, Y, z, i: obj(bola(4, .01), mat('#7a2d6e', '#54194f', .2, .4, .03, 4, .7), (X, Y, z + .02 * (i % 2)), (0, 0, R.random() * 6), (.082, .07, .068))), kiwi=lambda x: lado(5, x, .12, .22, .42, lambda X, Y, z, i: kiwi(X, Y, z + .02 * (i % 3), .125)), laranja=lambda x: lado(5, x, .12, .22, .42, lambda X, Y, z, i: gomo(X, Y, z + .02 * (i % 3), .13)), maracuja=maracuja)
for id, f in FRUTA.items(): poe('e_f_' + id, (lambda f: lambda: f(-.33))(f), T, 'creme'); poe('d_f_' + id, (lambda f: lambda: f(.33))(f), T, 'creme')
K = lambda: Monte(0, -.4, .4, .22, .06, 0, .35); fioz = lambda c1, c2, r=.017: tubo([(-.48, -.3, .4), (-.2, -.12, .41), (.0, -.42, .42), (.18, -.16, .42), (.38, -.42, .41), (.5, -.22, .4)], r, mat(c1, c2, .08, .4, 0, 3, 1))
for id, f in dict(aveia=lambda: aveia(K(), 90, .045), chia=lambda: espalha([bola(2, .1)], mat('#3a332e', '#8a8078', .4, 0, 0), 150, K(), (.015, .011, .009)), castanha=lambda: espalha(pecas(3, .15, 1.4, .3), mat('#e9c790', '#c99455', .5, .15, .3, 7, .1), 22, K(), (.055, .04, .035)), cacau=lambda: espalha(pecas(2, .25, 2), mat('#3a2013', '#54301c', .5, 0, .3), 70, K(), .02), mel=lambda: fioz('#d98a1c', '#c9750f'), amendoim=lambda: fioz('#c98a48', '#a9692c', .024)).items(): poe('g_' + id, f, T, 'creme')
# ---- COPO
for id, cor in dict(banana=('#fbeec2', '#f3dc9a'), morango=('#e25a7a', '#cf4366'), mamao=('#ff9a5c', '#f5823e'), maca=('#f3e6b0', '#e6d38c'), manga=('#ffbe3c', '#f8a51f'), abacaxi=('#fff0a0', '#f9e070'), uva=('#8d4a86', '#70336c'), kiwi=('#a9cf58', '#8cb93c'), laranja=('#ffa938', '#fb931c'), maracuja=('#fbc93c', '#f3b41e'), abacate=('#c9dc8c', '#afc96a'), cacau=('#7d5136', '#633c26')).items(): poe('k_' + id, (lambda k: lambda: (prato(), copo(*k, 1.3, .5)))(cor), C)
# ---- DOBRADAS: recheio na metade esquerda (l) e direita (r)
def dobra(c1, c2, t): meialua(mat(c1, c2, .55, .3, .5, 8, .05, tosta=(t, 3.2, (.58, .85))), lambda: None, .68, .15, 0, 0, .2)
poe('d_tapioca', lambda: dobra('#fdfbf4', '#f1ead9', '#e2c48a'), P, 'prato'); poe('d_crepioca', lambda: dobra('#f0cf8c', '#dfb062', '#b0702a'), P, 'prato'); poe('d_aveia', lambda: dobra('#d9a45c', '#bf8238', '#84501c'), P, 'prato')
for l, x in (('l', -.25), ('r', .25)):
    M = (lambda x: lambda h=.13: Monte(x, .2, .3, .13, h, 0, .1))(x); fil = (lambda x: lambda n, f: [f(x + (i - (n - 1) / 2) * .5 / n, .24 + .03 * (-1) ** i, .2, i) for i in range(n)])(x)
    for id, f in dict(frango=lambda M, fil: desfiado(M(), 70), carne=lambda M, fil: moida(M(), 110), ovo=lambda M, fil: espalha(pecas(3, .2, 1.5), mat('#ffdc62', '#f7c23c', .3, .4, .2, 6, .4), 32, M(.12), (.06, .045, .04)), mussarela=lambda M, fil: (monte(M(.1), MUSSA(), .3, 4, enc=1), queijo_ralado(M(.14), 34)), minas=lambda M, fil: espalha(pecas(3, .03, 1.2, .8), MINAS(), 18, M(.12), .045, .3, .02), tomate=lambda M, fil: fil(5, lambda x, y, z, i: rodela(x, y, z, .095, (.5, .1))), espinafre=lambda M, fil: murcha(M(.14), 18, .1), presunto=lambda M, fil: fil(6, lambda x, y, z, i: obj(bola(3, .06, 1.2, i, .8), PRES(), (x, y, z), (.6, .1, i), (.075, .065, .02))), atum=lambda M, fil: espalha(pecas(3, .22, 2, .2), ATUM(), 26, M(.12), (.06, .045, .038)), milho=lambda M, fil: espalha(pecas(3, .1), MILHO(), 60, M(.12), (.032, .028, .024), .6, .01)).items(): poe(f'{l}_{id}', (lambda f, M, fil: lambda: f(M, fil))(f, M, fil), P, 'dobra')
# ---- PANQUECAS EMPILHADAS
def pilha(m=None):
    for i in range(4):
        o = panqueca(R.uniform(-.03, .03), R.uniform(-.03, .03), .1 + i * .12, .56 - .012 * i, .062, i)
        if m: o.material_slots[0].material = m
poe('n_banana', lambda: pilha(), P, 'prato'); poe('n_cacau', lambda: pilha(mat('#7a4526', '#5c3018', .55, .12, .2, 3, .1, tosta=('#40200f', 2.6, (.45, .8)), borda=('#8f5a36', .35, .8))), P, 'prato')
def escorre(cor, br=1):
    m = mat(*cor, .1 if br else .4, .4, 0, 3, br); z = .53; monte(Monte(0, 0, .4, .36, .03, 0, z - .01), m, .3, enc=1)
    for a in (-2.1, -1.5, -.7): tubo([(.34 * math.cos(a), .32 * math.sin(a), z), (.5 * math.cos(a), .5 * math.sin(a), z - .02), (.575 * math.cos(a), .575 * math.sin(a), z - .1), (.585 * math.cos(a), .585 * math.sin(a), z - .26)], .03, m)
for id, cor in dict(mel=('#c26a12', '#a9540a'), amendoim=('#c98a48', '#a9692c'), iogurte=('#fffdf8', '#f5eee0'), cacau=('#3a1d10', '#2a1209')).items(): poe('o_' + id, (lambda k: lambda: escorre(k, .7))(cor), P, 'pilha')
# ---- TORRADAS: duas fatias abertas
FT = ((-.31, .16, .2), (.31, -.14, .2)); duas = lambda f: [f(x, y, z, i) for i, (x, y, z) in enumerate(FT)]
poe('b_torrada', lambda: duas(lambda x, y, z, i: fatia_pao(x, y, .1, .33, -.2 + .1 * i)), P, 'prato')
for id, cor in dict(requeijao=('#fffaf0', '#f8eed8'), abacate=('#b9d36a', '#94b944'), amendoim=('#cf9450', '#b0702f'), molho=('#c8351a', '#a82710')).items(): poe('u_' + id, (lambda k: lambda: duas(lambda x, y, z, i: monte(Monte(x, y, .28, .28, .035, 0, .165, .3), mat(*k, .35, .35, .35, 5, .35), .22, 7, enc=1)))(cor), P, 'torrada')
poe('u_cottage', lambda: duas(lambda x, y, z, i: espalha(pecas(3, .12), mat('#fffefa', '#f6efe0', .35, .45, .1, 6, .35), 70, Monte(x, y, .28, .28, .04, 0, .16, .3), (.04, .036, .032))), P, 'torrada')
Z = lambda x, y, h=.05: Monte(x, y, .23, .23, h, 0, .19)
for id, f in dict(ovo=lambda x, y, z, i: ovofrito(x, y, .21, .23), tomate=lambda x, y, z, i: [rodela(x + .11 * math.cos(a), y + .11 * math.sin(a), .215 + .008 * j, .1) for j, a in enumerate((.5, 2.6, 4.7))], banana=lambda x, y, z, i: [banana(x + .125 * math.cos(a), y + .125 * math.sin(a), .22 + .006 * j, .095, (.05, .05, a)) for j, a in enumerate((.4, 1.9, 3.5, 5))], morango=lambda x, y, z, i: [morango(x + .12 * math.cos(a), y + .12 * math.sin(a), .23, .085, a, True) for a in (.5, 2.6, 4.7)], frango=lambda x, y, z, i: desfiado(Z(x, y, .08), 55), atum=lambda x, y, z, i: espalha(pecas(3, .22, 2, .2), ATUM(), 18, Z(x, y), (.06, .045, .038)), presunto=lambda x, y, z, i: [obj(bola(3, .08, 1.4, j, .5), PRES(), (x + .07 * (j - 1), y + .05 * (-1) ** j, .22 + .015 * j), (.15, .1, j), (.15, .13, .016)) for j in range(3)], mussarela=lambda x, y, z, i: monte(Monte(x, y, .26, .26, .04, 0, .18, .3), MUSSA(), .25, 5, enc=1), minas=lambda x, y, z, i: espalha(pecas(3, .03, 1.2, .8), MINAS(), 11, Z(x, y), .04, .2, .02)).items(): poe('w_' + id, (lambda f: lambda: duas(f))(f), P, 'torrada')
# ---- o que recebe a sombra (e não aparece)
def raso(z, r=.8): obj(malha([(-r, -r, z), (r, -r, z), (r, r, z), (-r, r, z)], [(0, 1, 2, 3)]), LOUCA())
CHAO = dict(prato=prato, baixo=lambda: raso(.13, .62), meio=lambda: obj(monte(Monte(0, 0, .62, .6, .18, 0, .1), LOUCA(), 0, enc=1).data, None), creme=lambda: liquido(.36, .88, LOUCA(), 0), dobra=lambda: raso(.1, .66), pilha=lambda: None, torrada=lambda: duas(lambda x, y, z, i: raso_(x, y)))
def raso_(x, y): r = .29; obj(malha([(x - r, y - r, .165), (x + r, y - r, .165), (x + r, y + r, .165), (x - r, y + r, .165)], [(0, 1, 2, 3)]), LOUCA())
if __name__ == '__main__':
    import time
    dst = sys.argv[1]; os.makedirs(dst, exist_ok=True)
    for id in (sys.argv[2].split(',') if len(sys.argv) > 2 else CAM):
        f, cam, chao = CAM[id]; arq = f'{dst}/{id}.png'
        if os.path.exists(arq) and len(sys.argv) < 3: continue
        t = time.time(); R.seed(sum(map(ord, id)) * 13 + 5); cena()
        if chao: CHAO[chao]()
        for o in bpy.context.scene.collection.all_objects:
            if o.type == 'MESH': o.is_shadow_catcher = True
        f(); foto(arq, am=40, **cam); print('PECA', id, round(time.time() - t, 1), flush=True)
    print('FIM', len(CAM))
