"""Recorta as fotos de comida e escreve comida_fotos.js: python3 -I mascote/fotos/monta.py PASTA_COM_AS_FOTOS
As fotos são do acervo gratuito do Adobe Stock (licença do próprio Adobe); o número é o código da foto lá, e o arquivo se chama NUMERO.jpg.
Cada linha: código, tipos de prato em que serve, o que aparece nela e o recorte (meio x, meio y, lado) em uma foto de 224 de largura (ou 160 de altura)."""
import sys, io, base64, json, pathlib
from PIL import Image
T = '''
420605632 prato arroz,feijao,bife,batatai,salada,tomate 103,74,124
440340241 prato arroz,feijao,bife,cebola,cenoura,batatai 115,75,132
545483539 prato arroz,feijao,frango,molho,mussarela,batatai,salada,tomate 103,82,142
521721485 prato arroz,feijao,bife,batatai,salada 60,72,116
577072725 prato arroz,bife,brocolis,cenoura,tomate 128,98,102
303927153 prato arrozi,frango,brocolis 112,67,133
214757943 prato arrozi,frango,ovo,brocolis,abobora,salada 136,100,98
452259472 prato,panela arroz,frango,brocolis 168,95,110
284310072 prato,salada frango,salada,tomate 153,75,122
484567932 prato tilapia,batatai,cenoura,vagem 88,80,158
495130381 prato tilapia,arroz 122,78,128
439699869 prato,salada tilapia,salada,tomate 147,76,128
598303077 prato almondega,pure,molho,abobora 120,78,142
112455920 prato,panela almondega,molho 97,90,112
564317833 panela,prato macarrao,patinho,molho 112,74,149
414844316 panela,prato macarrao,frango,tomate,molho 153,57,104
708642306 panela,prato macarrao,frango,espinafre 125,75,149
442188543 panela macarrao,atum,tomate,vagem 150,85,126
137946296 panela,prato arroz,camarao,ovo,milho,cenoura 112,74,149
249545415 salada frango,bife,salada,tomate 112,74,140
387340327 salada frango,salada,abacate,milho,tomate 112,72,140
301415166 salada atum,ovo,salada,tomate,cebola,pepino 115,73,122
1222210371 salada atum,ovo,salada,tomate,cebola 115,67,134
330351922 omelete,dobra ovo,tomate,crepioca,aveia 140,75,145
357949236 omelete ovo,presunto,tomate,pimentao 78,80,140
232189281 omelete ovo,brocolis,mussarela,cebola 130,82,132
426278914 omelete ovo,espinafre,tomate 112,79,110
477899875 pizza presunto,mussarela 80,78,152
529619021 pizza tomate,mussarela 108,78,138
183347505 batata batatai,mussarela,frango 112,70,140
302114098 batata batatai,mussarela,presunto 110,72,126
494342585 dobra crepioca,frango,tomate,cenoura 140,68,126
139566532 dobra tapioca,mussarela,minas 111,75,142
475644167 dobra tapioca,morango,cacau,banana 112,70,140
961509028 dobra aveia,crepioca,frango,presunto,mussarela 125,78,132
198312607 sopa legumes,batata,frango,cenoura 150,83,118
259861727 sopa legumes,frango,cenoura,espinafre 141,78,142
295666143 sopa abobora 122,85,92
138728290 sopa lentilha,tomate,cenoura 145,75,142
110037301 sopa feijao,presunto 115,70,140
230422665 sopa feijao,bife,patinho 167,76,108
571563653 tigela iogurte,morango,aveia,chia 70,57,108
244947519 tigela iogurte,banana,aveia,castanha,laranja 136,86,90
1707237283 tigela iogurte,banana,morango,uva,aveia 102,70,106
334305665 tigela mingau,aveia,banana,castanha 112,73,94
305401636 tigela cacau,banana,amendoim,aveia 115,73,140
440729957 copo morango,iogurte 110,78,132
273415269 copo morango,leite 150,82,132
218204850 pilha banana,amendoim 122,80,122
298468980 prato bife,batatai,tomate,salada 112,70,132
398114311 prato bife,batatai 112,74,147
471076262 prato acem,batatai,cenoura,molho 105,75,124
500548145 prato lombo 105,75,150
211370669 prato,salada sardinha 112,74,147
1093240524 prato,panela arroz,ovo,couve,cenoura 80,80,142
266269259 panela,prato cuscuz,frango,pimentao,tomate,cenoura 73,75,122
546517761 so frango 72,66,140
300616730 so patinho 103,73,150
586489830 torrada,so atum 112,72,140
411009865 torrada,so presunto,mussarela 125,70,126
566265251 so frango,arroz 112,75,142
396529925 tigela,so morango,kiwi,manga,laranja,uva,abacaxi,mamao 87,74,120
211062867 tigela,copo cacau,aveia,morango 112,75,142
265180643 copo manga,laranja,maracuja,mamao 110,104,96
284168827 copo abacate 125,75,136
261743836 copo kiwi,banana 54,75,106
334361169 so cacau 172,103,90
192420929 salada,panela grao,tomate,cebola,pepino 162,62,100
252551053 torrada ovo,abacate 80,75,150
193927123 tigela rosa,morango,banana,chia,iogurte 148,75,132
588358145 torrada amendoim,banana 125,85,122
87110084 torrada tomate,molho 110,75,146
474335180 torrada,so ovo,presunto 70,75,130
351351644 so polvilho 145,75,148
291812473 so,prato patinho,pure,cenoura 135,70,140
178290098 so,tigela maracuja 95,65,114
316952811 copo cacau,leite 38,82,158
1869683327 prato frango,batatai,salada 112,75,132
331504216 prato coxa 172,72,104
284802647 salada salada,tomate 150,92,100
437196908 salada camarao,salada,pepino 127,102,82
144872400 tigela cottage,morango 120,75,142
261058876 panela,salada macarrao,atum,tomate,cebola 112,72,142
565499533 sopa abobora 85,80,134
231299112 copo abacaxi 54,85,158
137980159 prato arroz,bife,tomate,salada,batatai 110,88,134
295050270 sopa verde,brocolis 67,89,92
351356553 prato coxa,frango 112,74,148
285891273 copo banana,leite 150,82,132
338170332 copo laranja,maracuja 130,92,112
457948285 copo uva 125,100,100
235762576 pilha morango,mel 124,78,140
196028305 pilha morango,uva 50,115,90
221039549 pilha cacau 81,77,150
138225970 copo kiwi 157,100,96
157251004 pizza tomate,pimentao,brocolis,cebola,mussarela 108,78,122
420400721 batata batata,grao,espinafre 146,72,120
479945091 tigela iogurte,kiwi,morango,uva,manga 118,75,140
472518709 tigela iogurte,banana,kiwi,chia,morango 111,76,106
209939215 sopa batata 57,84,82
239944785 pizza frango,presunto,brocolis,tomate,mussarela 146,72,126
120238455 prato bife,batatai,brocolis,cenoura 100,72,142
182899767 pilha morango,uva 112,76,140
204148163 salada,prato frango,arrozi,abacate,brocolis,pepino,salada 128,70,116
205601968 tigela aveia,iogurte,maca,uva 88,77,120
235664851 omelete ovo,tomate,espinafre 138,76,122
240479031 salada atum,ovo,salada,tomate 105,75,148
249980203 copo verde,couve,kiwi,abacate 112,72,104
255373754 batata batata,presunto,mussarela 122,74,142
259293152 panela,prato macarrao,almondega,patinho,molho 112,76,150
268276071 sopa frango,lentilha,cenoura 112,78,142
279717475 sopa frango,macarrao,cenoura,vagem 118,76,140
282099305 panela,prato arroz,frango,pimentao,milho,tomate 150,82,130
282625631 copo manga 80,86,140
284502020 panela,prato macarrao,patinho,molho,tomate 100,72,130
284686513 prato bife,pimentao,abobrinha 122,75,136
290525051 prato tilapia,cenoura 112,74,146
292154028 tigela iogurte,aveia,banana,morango,uva 108,62,116
294341563 pilha aveia,mel,uva 145,85,124
297668744 torrada ovo,abacate,tomate 102,74,112
299995963 copo morango,uva,iogurte 54,84,104
302118890 prato bife,acem,molho,vagem,abobora 128,82,132
309195533 omelete ovo,presunto,mussarela,tomate 104,74,146
317489197 prato tilapia 118,80,150
329060030 panela,prato arroz,frango,pimentao 159,78,108
331614775 prato,salada tilapia,salada,tomate 112,75,142
363474961 dobra aveia,crepioca,espinafre,mussarela 100,76,144
375212823 pilha morango,uva,aveia 82,80,130
384711519 sopa bife,patinho,batata,cenoura,tomate 128,82,136
437402089 prato tilapia,batata,batatai,tomate 86,82,136
443540998 torrada ovo 110,75,124
456486892 salada atum,ovo,salada,tomate,cebola,abacate 114,81,114
562767748 batata batata,batatai,presunto,mussarela 74,76,140
591267757 tigela iogurte,aveia,uva 138,78,70
592065682 omelete ovo,brocolis 86,82,136
594270694 prato frango,arroz,salada 108,75,142
602928333 salada,prato frango,salada,tomate,abobrinha,pimentao,espinafre 142,74,134
645722813 prato frango,arroz 93,80,146
675145285 sopa grao,bife,patinho,cenoura,lentilha 133,74,126
744888037 copo morango,banana 52,82,154
807059863 salada frango,ovo,salada,tomate,abacate,presunto 118,76,138
'''.strip().splitlines()
de = pathlib.Path(sys.argv[1]); lado = 400; ficha = {}; dado = {}
for l in T:
    n, tipos, tem, c = l.split(); x, y, s = map(float, c.split(','))
    m = Image.open(de / (n + '.jpg')).convert('RGB'); e = max(m.width / 224, m.height / 160); s *= e; x *= e; y *= e
    if s <= min(m.size): x = min(max(x, s / 2), m.width - s / 2); y = min(max(y, s / 2), m.height - s / 2)
    q = Image.new('RGB', (round(s), round(s)), m.getpixel((3, 3))); q.paste(m, (-round(x - s / 2), -round(y - s / 2)))
    b = io.BytesIO(); q.resize((lado, lado), Image.LANCZOS).save(b, 'WEBP', quality=60, method=6)
    ficha[n] = [tipos, tem]; dado[n] = base64.b64encode(b.getvalue()).decode()
R = pathlib.Path(__file__).resolve().parents[2]
(R / 'comida_fotos.js').write_text('/* fotos de comida, feitas por mascote/fotos/monta.py: [tipos de prato, o que aparece] e a imagem */\nself.COMIDA_TEM = ' + json.dumps(ficha, separators=(',', ':')) + ';\nself.COMIDA = ' + json.dumps(dado, separators=(',', ':')) + ';\n')
print(len(dado), sum(map(len, dado.values())) // 1024, 'KB')
