# Gera app.html (arquivo único usado pelo app Android)
h = open('index.html', encoding='utf-8').read()
read = lambda f: open(f, encoding='utf-8').read().replace('</', '<\\/')
h = h.replace('<link rel="stylesheet" href="fonte.css">', '<style>' + open('fonte.css', encoding='utf-8').read() + '</style>', 1)
import json, re
# o que é pesado vira dado dentro da página e só é lido quando for usado: assim o app abre mais rápido
DADOS = []
def dado(id, valor):
    DADOS.append('<script type="application/json" id="d-%s">%s</script>' % (id, json.dumps(valor, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
def enxuga(v):
    """desenho com 1024 pontos de lado: três casas decimais nas curvas e duas nas posições já é mais do que a tela mostra"""
    if isinstance(v, float):
        v = round(v, 3 if abs(v) < 10 else 2)
        return int(v) if v == int(v) else v
    if isinstance(v, list): return [enxuga(x) for x in v]
    if isinstance(v, dict): return {k: enxuga(x) for k, x in v.items() if k not in ('ix', 'mn', 'cix')}
    return v
# do desenho antigo: o macaco inteiro e as roupas não aparecem mais em lugar nenhum, então não pesam no app
FORA = ('macaco',)
# desligados de propósito (motor 3D): continua no repositório, mas não pesa no app
DESLIGADO = ('vendor/boneco3d.min.js',)
def som(js, texto):
    """gravações viram dado: só são lidas quando o primeiro som toca"""
    if js == 'zeca_sons.js':
        texto, n = re.subn(r'"?mp3"?: ?"([A-Za-z0-9+/=]+)"', lambda m: (dado('fita', m[1]), 'get mp3(){const n=document.getElementById("d-fita");return n?JSON.parse(n.textContent):""},set mp3(v){document.getElementById("d-fita")?.remove()}')[1], texto); assert n == 1
    if js == 'comida_fotos.js':  # fotos de comida: só são lidas quando a primeira aparece
        i = texto.index('self.COMIDA = '); dado('comida', json.loads(texto[i + 14:texto.rindex(';')])); texto = texto[:i] + 'Object.defineProperty(self,"COMIDA",{configurable:true,get(){const v=JSON.parse(document.getElementById("d-comida").textContent);Object.defineProperty(self,"COMIDA",{value:v});return v}});'
    if js == 'vozes.js':
        texto, n = re.subn(r'(?:const |, ?)GRAV ?= ?"(data:[^"]+)";', lambda m: (dado('grav', m[1]), ';Object.defineProperty(self,"GRAV",{get:()=>JSON.parse(document.getElementById("d-grav").textContent)});')[1], texto); assert n == 1
    return texto
ENFEITES = ('natal', 'festa', 'bolo', 'mascara', 'coelho', 'milho', 'abobora')  # estes ficam ao lado dele nas datas
def leve(js, texto):
    if js not in ('roupas.js', 'comodos.js', 'mundo_arte.js', 'casa.js'): return texto
    return re.sub(r'("(\w+)": ?\[?")data:image/webp;base64,[A-Za-z0-9+/=]+', lambda m: m[0] if m[2] in ENFEITES else m[1] + 'data:,', texto)
def arte(texto):
    """tira de ANIM as animações prontas e deixa no lugar um leitor sob demanda"""
    for abre, troca in (('const ANIM={', 'const ANIM={};'), ('Object.assign(ANIM,{', '')):
        i = texto.find(abre)
        if i < 0: continue
        obj, fim = json.JSONDecoder().raw_decode(texto, i + len(abre) - 1)
        obj = {k: a for k, a in obj.items() if k not in FORA}
        for nome, a in obj.items(): dado('anim-' + nome, enxuga(a))
        texto = texto[:i] + troca + 'for(const k of %s)Object.defineProperty(ANIM,k,{configurable:true,enumerable:true,get(){const v=JSON.parse(document.getElementById("d-anim-"+k).textContent);Object.defineProperty(ANIM,k,{value:v,enumerable:true});return v}})' % json.dumps(list(obj)) + texto[fim + (0 if troca else 1):]
    return texto
for js in ('icones.js', 'corpo.js', 'vendor/simplify.js', 'treino.js', 'vendor/lottie_light.min.js', 'animacoes.js', 'casa.js', 'roupas.js', 'zeca_arte.js', 'zeca.js', 'poses.js', 'volume.js', 'exercicio.js', 'macaco.js', 'solido.js', 'ideias.js', 'cyber.js', 'mais.js', 'sons.js', 'vozes.js', 'voz.js', 'comodos.js', 'criador.js', 'gestos.js', 'companheiro.js', 'foto.js', 'vivo.js', 'solto.js', 'mundo_arte.js', 'saude.js', 'fora.js', 'vendor/ufuzzy.min.js', 'comida.js', 'cardapio.js', 'unidades.js', 'progresso.js', 'offline.js', 'passos.js', 'vida.js', 'mesa.js', 'vendor/sortable.min.js', 'suor.js', 'livro.js', 'jeito.js', 'marmita.js', 'vivaz.js', 'corre.js', 'quadros.js', 'evolui.js', 'prosa.js', 'avisos.js', 'dinheiro.js', 'financas.js','tesouro.js', 'ferro.js', 'prato.js', 'trilha.js', 'noite.js', 'alma.js', 'perto.js', 'monta.js', 'tela.js', 'sabor.js', 'dedo.js', 'folego.js', 'bolso.js', 'porque.js', 'saldo.js', 'limpo.js', 'fala.js', 'pista.js', 'grana.js', 'vista.js', 'vendor/boneco3d.min.js', 'figura.js', 'fogo.js', 'arejado.js', 'liso.js', 'visual.js', 'melhorias48.js', 'festa.js', 'receitas.js', 'receitas_infinitas.js', 'cozinha_fotos.js', 'cozinha.js', 'recipy.js', 'caramelo.js', 'zeca_sons.js', 'zeca_som.js', 'zeca_vida.js', 'zeca_duo.js', 'zeca_palco.js','ferramentas.js', 'montador.js', 'jejum.js', 'comida_fotos.js', 'foto_certa.js', 'fotos.js', 'relogio.js', 'toque.js', 'barras.js', 'escreve.js', 'envia.js', 'rotulo.js', 'atualiza.js', 'iphone.js', 'zeca_onboarding.js'):
    tag = '<script src="%s"></script>' % js
    assert tag in h
    h = h.replace(tag, '' if js in DESLIGADO else '<script>\n' + som(js, arte(leve(js, open(js, encoding='utf-8').read()))) + '</script>', 1)
exs = json.load(open('exercicios.json', encoding='utf-8'))
import base64
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
dado('como', {e[0]: e[5] for e in exs})
dado('exs', [e[:5] + [None] + e[6:] for e in exs])
dado('pacote', json.load(open('offline/pacote.json')))
dado('taco', json.load(open('alimentos.json', encoding='utf-8')))
for call, var, after in (('  fetch("exercicios.json")', 'exs', 'renderTreino();'), ('  fetch("alimentos.json")', 'taco', '')):
    start = h.index(call)
    end = h.index('\n', start)
    h = h[:start] + '  %s=JSON.parse(document.getElementById("d-%s").textContent);%s' % (var, var, after) + h[end:]
h = h.replace('<script>', '\n'.join(DADOS) + '\n<script>', 1)
json.dump({'v': int(re.search(r'VERSAO=(\d+)', h).group(1)), 'n': json.loads(re.search(r'const NEWS=(\[.*?\]);', open('mais.js', encoding='utf-8').read()).group(1))}, open('versao.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False)
open('app.html', 'w', encoding='utf-8', newline='\n').write(h)
