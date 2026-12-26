#!/usr/bin/env python3
"""Monta zeca_sons.js: os efeitos dos mascotes num arquivo só. Uso: python3 -I vozes/bichos.py [PASTA_ORIGINAIS]
Com a pasta, copia de novo os originais para vozes/bichos (mono, 32 kHz). Origem e licença de cada um: vozes/bichos/LICENCAS.md"""
import base64, json, os, subprocess, sys
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(AQUI, "bichos"); SR = 32000
S = "r_arianne_stendhal/data/sounds/"; L = S + "lossless_sources/"; Z = "r_zuujis-cc0_opengameart-sound-effect-"
W = Z + "10/100-cc0-metal-and-wood-sfx/100-CC0-wood-metal-SFX/"; M = Z + "10/202-more-sound-effects/MoreSounds/"; R = Z + "10/58-random-sound-effects/Sound Effects/"; B = Z + "11/action-sounds/actions/Actions/"; G = Z + "9/gorilla-sounds/gorilla/flac/"
ORIG = {"leao1": S+"lion-roar-01.ogg", "leao2": L+"lion-roar-02.flac", "rugidao": L+"roar-large-1.flac", "rosna1": L+"growl-large-3.flac", "rosna2": L+"grunt-large-1.flac", "rosna3": L+"grunt-large-2.flac",
 "tigre2": L+"tiger-snarl-02.flac", "tigre4": L+"tiger-snarl-04.flac", "ronrom": L+"cat-purr-1.flac", "urso1": L+"bear-01.flac", "urso2": L+"bear-02.flac", "cordeiro": L+"lamb-01.flac", "bale": Z+"8/baby-animals-sounds-pack/baby-animals_0/Bleat.ogg",
 "mac1": L+"monkey-1.flac", "mac2": L+"monkey-2.flac", "mac3": L+"monkey-3.flac", "gor_r": G+"gorilla_roar.flac", "gor_1": G+"gorilla_snarl_01.flac", "gor_3": G+"gorilla_snarl_03.flac", "gor_g": G+"gorilla_grunt.flac",
 "snorf": B+"Snorf.wav", "snorf1": B+"Snorf 1.wav", "soneca": B+"Sleep Snorf.wav", "bocejo": Z+"11/nhfea-sound/sound/sound/as_d_yawn.wav", "ofega": Z+"10/breathing-tired/breathing tired.wav", "arroto": Z+"12/rpg-sound-pack/rpg_sound_pack/RPG Sound Pack/misc/burp.wav", "soluco": L+"hiccup-01.flac",
 "gole1": M+"Drink/Drink_01.wav", "gole2": M+"Drink/Drink_02.wav", "gole3": M+"Drink/Drink_03.wav", "gole4": M+"Drink/Drink_04.wav", "goles": M+"Drink/Drink_05.wav", "enche": L+"liquid-fill-01.flac", "tampa": Z+"11/liquid-bottle-drink-set/qubodup-bottle-and-drink-sounds/qubodup-bottle-and-drink-sounds/bottle-open-03.flac",
 "croc1": R+"Crunch_01.wav", "croc2": R+"Crunch_02.wav", "croc3": R+"Crunch_03.wav", "coelho": Z+"10/rabbit-eating/RabbitEating.wav", "mastiga": Z+"12/scorchers-foley-sounds/animal_eating_breathing.wav",
 "pano1": M+"Cloth/Cloth_01.wav", "pano2": M+"Cloth/Cloth_02.wav", "vup1": Z+"12/swishes-sound-pack/swishes/swishes/swish-1.wav", "vup3": Z+"12/swishes-sound-pack/swishes/swishes/swish-3.wav", "bambu1": Z+"12/swish-bamboo-stick-weapon-swhoshes/swoshes/swosh-01.flac", "bambu3": Z+"12/swish-bamboo-stick-weapon-swhoshes/swoshes/swosh-03.flac",
 "ferro": L+"clang-metallic-1.flac", "ferro2": W+"metal_hit_03.ogg", "peso": W+"metal_close_01.ogg", "mola": W+"metal_spring_01.ogg", "pau1": W+"wood_hit_03.ogg", "pau2": W+"wood_hit_05.ogg", "tomba": W+"wood_falling_01.ogg", "range": W+"wood_cracking_02.ogg",
 "sino1": Z+"10/100-cc0-sfx/100-CC0-SFX_0/bell_01.ogg", "sino2": Z+"10/100-cc0-sfx/100-CC0-SFX_0/bell_02.ogg", "folhas": L+"shake-leaves-1.flac", "sobe": S+"player/level_up-01.ogg", "chaves": W+"keys_02.ogg", "tranca": Z+"10/door-lock-sounds/DoorLockSounds/DoorLockSounds/DoorLock.ogg", "torcida": Z+"8/cheers-0/cheers_1.ogg"}
# nome: [original, começo, duração, tom, grave cortado, agudo cortado, força em dB]
C = {
 # Léo
 "leao_rugido": ["leao1", 0, 2.17, .9, 45, 7000, -11], "leao_rugido2": ["leao2", .3, 1.4, .86, 45, 8000, -11], "leao_urro": ["rugidao", 0, 1.05, .8, 45, 8000, -11], "leao_rosna": ["rosna1", 0, .84, .84, 45, 7000, -15], "leao_rosna2": ["rosna2", 0, 1.18, .92, 45, 7000, -16],
 "leao_hum": ["rosna3", 0, .38, 1.05, 60, 5000, -17], "leao_hum2": ["rosna3", .4, .38, .92, 60, 5000, -17], "leao_bufa": ["tigre4", .7, .9, .82, 80, 8000, -16], "leao_ranzinza": ["tigre2", .9, 1.6, .88, 60, 8000, -16], "leao_ronrom": ["ronrom", .3, 2.6, .62, 35, 4000, -16],
 # Pipo: urso e o balido que o panda de verdade faz
 "panda_urso": ["urso1", .05, 1, 1.12, 70, 7000, -15], "panda_urso2": ["urso2", 0, 1.1, 1.2, 70, 7000, -14], "panda_hum": ["urso2", .15, .3, 1.32, 90, 5000, -17], "panda_hum2": ["urso1", .2, .3, 1.2, 90, 5000, -17], "panda_bale": ["bale", .05, .72, .74, 120, 6500, -16], "panda_bale2": ["cordeiro", .1, .8, .72, 120, 5500, -17], "panda_kiai": ["urso2", .1, .34, 1.65, 120, 8000, -13],
 # Zeca
 "zeca_grito": ["mac1", 0, 1.02, .92, 150, 9000, -14], "zeca_grito2": ["mac2", 0, 1.01, .92, 150, 9000, -14], "zeca_grito3": ["mac3", 0, 1.29, .94, 150, 9000, -14], "zeca_uh": ["mac3", 0, .3, .86, 120, 7000, -16], "zeca_uh2": ["mac2", 0, .22, .84, 120, 7000, -16], "zeca_gorila": ["gor_r", 0, .8, .95, 80, 9000, -12], "zeca_bronca": ["gor_1", 0, .95, 1, 80, 7000, -16], "zeca_resmunga": ["gor_3", 0, .8, .9, 80, 6000, -17], "zeca_ufa": ["gor_g", .0, .95, 1, 90, 6000, -18],
 # Kiko: o coala ronca e ressoa grave, é a voz dele de verdade
 "kiko_ronco": ["snorf", 0, .98, .74, 50, 5500, -15], "kiko_ronco2": ["snorf1", 0, 1.13, .7, 50, 5500, -15], "kiko_hum": ["snorf", .15, .32, .92, 70, 4500, -18], "kiko_hum2": ["snorf1", .3, .3, .84, 70, 4500, -18], "kiko_sono": ["soneca", 0, 1.05, .72, 45, 4000, -17], "kiko_assobio": ["soneca", 1.15, .85, .86, 200, 5000, -21], "kiko_urro": ["urso1", .05, .95, .82, 45, 4500, -14],
 # corpo
 "bocejo": ["bocejo", 0, 2.7, 1, 80, 7000, -17], "ofega": ["ofega", 0, 1.5, 1, 120, 8000, -20], "arroto": ["arroto", 0, .85, 1, 60, 6000, -17], "soluco": ["soluco", 0, .17, .8, 150, 8000, -16],
 # beber e comer
 "gole1": ["gole1", 0, .5, .95, 80, 8000, -16], "gole2": ["gole2", 0, .4, .95, 80, 8000, -16], "gole3": ["gole3", 0, .4, .95, 80, 8000, -16], "gole4": ["gole4", 0, .44, .95, 80, 8000, -16], "enche": ["enche", 1.3, 1.5, 1, 120, 9000, -20], "tampa": ["tampa", .6, .45, 1, 200, 10000, -20],
 "croc1": ["croc1", 0, .45, .95, 120, 10000, -16], "croc2": ["croc2", 0, .48, .95, 120, 10000, -16], "croc3": ["croc3", 0, .45, .9, 120, 10000, -16], "mastiga1": ["mastiga", .3, .5, .95, 90, 7000, -18], "mastiga2": ["mastiga", 1.1, .5, .95, 90, 7000, -18], "folhinha": ["coelho", 1, .9, .9, 200, 9000, -21],
 # movimento
 "vup": ["vup1", 0, .13, .8, 80, 9000, -19], "vup2": ["vup3", 0, .15, .55, 60, 9000, -18], "bastao": ["bambu1", 0, .28, .9, 60, 9000, -16], "bastao2": ["bambu3", 0, .4, .8, 60, 9000, -16], "pano": ["pano1", .1, .5, 1, 150, 9000, -23], "pano2": ["pano2", .1, .5, 1, 150, 9000, -23],
 "ferro": ["ferro", 0, .39, .8, 100, 10000, -18], "ferro2": ["ferro2", 0, .45, .85, 80, 9000, -19], "peso": ["peso", 0, .5, .75, 60, 7000, -17], "madeira": ["pau1", 0, .3, 1, 80, 8000, -18], "madeira2": ["pau2", 0, .3, .9, 80, 8000, -18], "tombo": ["tomba", 0, .6, .7, 45, 5000, -15], "range": ["range", 0, .7, .85, 80, 8000, -20], "folhas": ["folhas", .7, 1.3, 1, 250, 10000, -21],
 # festa e sinais
 "sino": ["sino1", 0, 1.1, 1, 200, 12000, -21], "sino2": ["sino2", 0, .5, 1, 300, 12000, -21], "sobe": ["sobe", 0, 3.1, 1, 80, 12000, -17], "chaves": ["chaves", 0, .45, 1, 300, 11000, -21], "tranca": ["tranca", 0, .6, .9, 80, 9000, -18], "torcida": ["torcida", .1, 1.7, 1, 120, 8000, -21]}

def le(f, ss=0, t=None):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", str(ss), *(["-t", str(t)] if t else []), "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)

def corta(x, lo, hi):   # corta grave e agudo com borda suave
    n = 1
    while n < len(x) + SR // 4: n *= 2
    f = np.fft.rfftfreq(n, 1 / SR); g = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 6)
    return np.fft.irfft(np.fft.rfft(x, n) * g, n)[:len(x)]

def rms(x, j=.05):
    n = int(SR * j); return max(np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, max(1, len(x) - n + 1), n // 2))

def clipe(nome):
    o, ss, t, tom, lo, hi, db = C[nome]; x = le(os.path.join(D, o + ".flac"), ss, t)
    if tom != 1: x = np.interp(np.arange(0, len(x) - 1, tom), np.arange(len(x)), x)
    x = corta(x, lo, hi); lim = rms(x) * .035; q = np.convolve(np.abs(x), np.ones(200) / 200, "same"); v = np.nonzero(q > lim)[0]; x = x[max(0, v[0] - 60):v[-1] + 400]
    a, b = min(len(x) // 8, int(.004 * SR)), min(len(x) // 3, int(.09 * SR)); x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b) ** 1.6
    x *= 10 ** (db / 20) / rms(x); return np.tanh(x * 1.05) / 1.05 if abs(x).max() > .7 else x

def feitos():   # o que se faz por conta: batida no peito, estalo de bolha, coração, brilho
    r = np.random.default_rng(7); s = lambda d: np.arange(int(d * SR)) / SR; o = {}
    for i, f in enumerate((118, 104)):
        t = s(.26); n = corta(r.normal(0, 1, len(t)), 90, 900) * np.exp(-t * 60); o["peito%d" % (i + 1)] = .55 * np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-t * 34)) / 34 * 3)) * np.exp(-t * 17) + n * .5
    t = s(.09); o["bolha"] = .32 * np.sin(2 * np.pi * (420 * t + 4200 * t * t)) * np.sin(np.pi * np.minimum(1, t / .09)) ** .6
    t = s(.34); o["carinho"] = .15 * (np.sin(2 * np.pi * 523.25 * t) * np.exp(-t * 14) + np.where(t > .1, np.sin(2 * np.pi * 783.99 * (t - .1)) * np.exp(-(t - .1) * 12), 0))
    t = s(.8); o["brilho"] = sum(.055 * np.where(t > k * .055, np.sin(2 * np.pi * h * (t - k * .055)) * np.exp(-np.maximum(0, t - k * .055) * 9), 0) for k, h in enumerate((1568, 1976, 2349, 3136)))
    t = s(.5); o["pesado"] = .42 * np.sin(2 * np.pi * (62 * t + 2.2 * (1 - np.exp(-t * 26)))) * np.exp(-t * 11) + corta(r.normal(0, 1, len(t)), 60, 1400) * np.exp(-t * 34) * .22
    t = s(.16); o["passo"] = .2 * np.sin(2 * np.pi * (95 * t + .8 * (1 - np.exp(-t * 50)))) * np.exp(-t * 34) + corta(r.normal(0, 1, len(t)), 200, 3000) * np.exp(-t * 60) * .09
    t = s(.5); o["perde"] = .16 * (np.sin(2 * np.pi * 311 * t) * np.exp(-t * 9) + np.where(t > .16, np.sin(2 * np.pi * 233 * (t - .16)) * np.exp(-(t - .16) * 8), 0))
    return o

if __name__ == "__main__":
    if len(sys.argv) > 1:
        os.makedirs(D, exist_ok=True)
        for k, p in ORIG.items(): subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(sys.argv[1], p), "-t", "5", "-ac", "1", "-ar", str(SR), "-sample_fmt", "s16", os.path.join(D, k + ".flac")], check=True)
    mapa, fita, t = {}, [np.zeros(int(.05 * SR))], .05
    for k, x in [(k, clipe(k)) for k in C] + list(feitos().items()):
        fade = min(len(x), 200); x = x.copy(); x[-fade:] *= np.linspace(1, 0, fade); mapa[k] = [round(t, 3), round(len(x) / SR, 3)]; fita += [x, np.zeros(int(.07 * SR))]; t += (len(x) + int(.07 * SR)) / SR
    y = np.clip(np.concatenate(fita), -1, 1); tmp = os.path.join(D, "_fita.mp3")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "72k", tmp], input=y.astype(np.float32).tobytes(), check=True)
    b = open(tmp, "rb").read(); os.remove(tmp)
    open(os.path.join(AQUI, "..", "zeca_sons.js"), "w").write("/* Efeitos dos mascotes: gravações livres (CC0 ou domínio público). Origem de cada uma em vozes/bichos/LICENCAS.md. Gerado por vozes/bichos.py */\nconst ZECA_FITA=" + json.dumps({"mapa": mapa, "mp3": base64.b64encode(b).decode()}, separators=(",", ":")) + ";\n")
    print(len(mapa), "sons,", round(t, 1), "s,", len(b) // 1024, "KB")
