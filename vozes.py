#!/usr/bin/env python3
"""Recorta os gritinhos de vozes/ e monta vozes.js (um áudio só, com o lugar de cada um): python3 -I vozes.py
monkey-1..3: Jordan Irwin (AntumDeluge), CC0, opengameart.org/node/81240 · babuino: Frédéric Berthommier, MIT, github.com/FBerthommier/baboon-acoustics"""
import subprocess, base64, json, os, tempfile
import numpy as np
SR = 44100
AQUI = os.path.dirname(os.path.abspath(__file__))
# [arquivo, começo, duração, tipo]: u = fechado, a = aberto, g = grunhido, b = latido
LISTA = [('monkey-1', .062, .20, 'a'), ('monkey-1', .318, .09, 'u'), ('monkey-1', .458, .15, 'u'), ('monkey-1', .668, .14, 'u'),
         ('monkey-2', .048, .09, 'u'), ('monkey-2', .208, .12, 'u'), ('monkey-2', .378, .12, 'a'), ('monkey-2', .704, .14, 'a'),
         ('monkey-3', .076, .10, 'u'), ('monkey-3', .262, .09, 'u'), ('monkey-3', .420, .15, 'u'), ('monkey-3', .612, .12, 'a'), ('monkey-3', .786, .15, 'a'), ('monkey-3', .998, .18, 'a'),
         ('babuino', .165, .80, 'b'), ('babuino', 2.715, .66, 'b'), ('babuino', 6.405, .62, 'b'), ('babuino', 4.93, .27, 'g'), ('babuino', 5.755, .52, 'g')]
def abre(n):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{AQUI}/vozes/{n}.flac', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).astype(float)
def grave(x, f=170):  # tira o ronco de fundo
    a = np.exp(-2 * np.pi * f / SR); y = np.zeros_like(x); p = q = 0.
    for i, v in enumerate(x): q = a * (q + v - p); p = v; y[i] = q
    return y
def sprite():
    som = {}; partes = []; mapa = []; t = 0
    for n, ini, dur, tipo in LISTA:
        x = som.setdefault(n, None)
        if x is None: x = som[n] = grave(abre(n))
        g = x[int(ini * SR):int((ini + dur) * SR)].copy(); e = int(.006 * SR); s = min(len(g) // 3, int(.05 * SR))
        g[:e] *= np.linspace(0, 1, e); g[-s:] *= np.linspace(1, 0, s) ** 1.5
        rms = np.sqrt(np.sort(g * g)[-len(g) // 3:].mean()); g *= min(.16 / rms, .85 / np.abs(g).max())
        partes += [g, np.zeros(int(.08 * SR))]; mapa.append([tipo, round(t, 4), round(len(g) / SR, 4)]); t += len(g) / SR + int(.08 * SR) / SR
    return np.concatenate([np.zeros(0)] + partes), mapa
if __name__ == '__main__':
    x, mapa = sprite()
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', d + '/v.mp3'], input=x.astype(np.float32).tobytes(), check=True)
        b = open(d + '/v.mp3', 'rb').read()
    open(AQUI + '/vozes.js', 'w').write('/* Gravações reais de macaco: Jordan Irwin (AntumDeluge), CC0; babuíno: Frédéric Berthommier, MIT. Gerado por vozes.py */\nconst GRAOS=' + json.dumps(mapa, separators=(',', ':')) + ',GRAV="data:audio/mpeg;base64,' + base64.b64encode(b).decode() + '";\n')
    print(len(b), 'bytes', round(len(x) / SR, 2), 's')
