#!/usr/bin/env python3
"""Monta os dois arquivos do modo sem internet: python3 -I offline.py PASTA_DO_FREE_EXERCISE_DB PASTA_DO_TESSERACT_JS PASTA_DO_CORE POR.TRAINEDDATA
   offline/fotos.bin   fotos dos exercícios em AVIF (free-exercise-db, domínio público)
   offline/leitor.bin  leitor de texto em imagem (tesseract.js, tesseract.js-core e tessdata_fast, Apache-2.0), comprimido"""
import sys, os, io, json, gzip, struct, hashlib
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
def foto(f):
    im = Image.open(f).convert('RGB'); im = im.resize((400, round(im.height * 400 / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'AVIF', quality=38, speed=4); return b.getvalue()
def pacote(partes):
    """4 bytes com o tamanho do índice, índice em JSON {nome: [início, tamanho]} e os arquivos em seguida"""
    idx, at = {}, 0
    for nome, dado in partes: idx[nome] = [at, len(dado)]; at += len(dado)
    j = json.dumps(idx, separators=(',', ':')).encode()
    return struct.pack('<I', len(j)) + j + b''.join(d for _, d in partes)
if __name__ == '__main__':
    db, js, core, por = sys.argv[1:5]
    ids = [e[0] for e in json.load(open('exercicios.json', encoding='utf-8'))]
    nomes = [(f'{i}/{n}', f'{db}/exercises/{i}/{n}.jpg') for i in ids for n in (0, 1)]
    nomes = [x for x in nomes if os.path.exists(x[1])]
    with ProcessPoolExecutor() as p: fotos = list(p.map(foto, [f for _, f in nomes], chunksize=20))
    saida = {'fotos': pacote(list(zip([n for n, _ in nomes], fotos)))}
    ler = lambda f: open(f, 'rb').read()
    saida['leitor'] = gzip.compress(pacote([('api', ler(js + '/dist/tesseract.min.js')), ('worker', ler(core + '/tesseract-core-simd-lstm.wasm.js') + b'\n;' + ler(js + '/dist/worker.min.js')), ('por', ler(por))]), 9, mtime=0)
    for n, d in saida.items(): open(f'offline/{n}.bin', 'wb').write(d)
    json.dump({n: [len(d), hashlib.sha256(d).hexdigest()] for n, d in saida.items()}, open('offline/pacote.json', 'w'))
    print({n: len(d) for n, d in saida.items()}, len(nomes))
