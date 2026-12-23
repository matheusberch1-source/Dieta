# Gera app.html (arquivo único usado pelo app Android)
h = open('index.html', encoding='utf-8').read()
read = lambda f: open(f, encoding='utf-8').read().replace('</', '<\\/')
h = h.replace('<link rel="stylesheet" href="fonte.css">', '<style>' + open('fonte.css', encoding='utf-8').read() + '</style>', 1)
for js in ('icones.js', 'corpo.js', 'treino.js', 'vendor/lottie_light.min.js', 'animacoes.js', 'casa.js', 'macaco.js', 'solido.js', 'ideias.js', 'cyber.js'):
    tag = '<script src="%s"></script>' % js
    assert tag in h
    h = h.replace(tag, '<script>\n' + open(js, encoding='utf-8').read() + '</script>', 1)
for call, var, name, after in (('  fetch("exercicios.json")', 'exs', 'exercicios.json', 'renderTreino();'),
                               ('  fetch("alimentos.json")', 'taco', 'alimentos.json', '')):
    start = h.index(call)
    end = h.index('\n', start)
    h = h[:start] + '  ' + var + '=' + read(name) + ';' + after + h[end:]
open('app.html', 'w', encoding='utf-8').write(h)
