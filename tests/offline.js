// Testes do modo sem internet (versão 27): node tests/offline.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path'), fs = require('fs');
let fails = 0; const R = path.join(__dirname, '..');
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({viewport: {width: 390, height: 844}}), p = await c.newPage(), errors = []; let pedidos = 0, estraga = true;
  p.on('pageerror', e => errors.push(e.stack));
  await c.route(/^https:/, r => { const m = r.request().url().match(/\/offline\/(\w+\.bin)/); if (!m) return r.abort(); pedidos++; let body = fs.readFileSync(R + '/offline/' + m[1]); if (estraga) { body = Buffer.from(body); body[999] ^= 1; } r.fulfill({body, headers: {'access-control-allow-origin': '*'}}); });
  await c.addInitScript(() => { self.Android = {runState: () => '{"on":false}', slots() {}, slotsDone() {}, rest() {}, booted() {}, shared: () => '', secretGet: () => 'k', secretSet() {}}; });
  await p.goto('file://' + R + '/app.html'); await p.waitForTimeout(700);
  const $e = (f, a) => p.evaluate(f, a), limpar = () => $e(() => { data[todayK()] = {water: 0, items: []}; render(); if ($('dlg').open) $('dlg').close(); $('party')?.remove(); $('tour')?.remove(); });
  await $e(() => { data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))}; pref('festa', todayK()); pref('tour', '1'); pref('vista', 99); }); await limpar();
  // lista de comidas
  ok(await $e(() => PRATOS.length > 200 && PRATOS.every(x => { const v = valores(x); return v && v.slice(1, 5).every(n => n == null || isFinite(n)) && x.g > 0 && Object.values(x.m).every(n => n > 0); })), 'toda comida da lista tem valores e medidas');
  const F = f => $e(f => { const r = entende(f); return {t: r.out.map(i => `${i.n} ${i.g}${i.meal ? ' ' + i.meal : ''}`).join(', '), certo: r.certo, miss: r.miss}; }, f);
  const casos = {
    'almocei arroz, feijão e frango grelhado': 'Arroz branco 100 almoco, Feijão 100 almoco, Peito de frango grelhado 120 almoco',
    '3 fatias de pizza de calabresa e uma coca zero': 'Pizza de calabresa 360, Refrigerante zero 350',
    'uma pizza grande de frango com catupiry': 'Pizza de frango com catupiry 1000',
    'uma pizza meia calabresa meia portuguesa': 'Pizza de calabresa 480, Pizza portuguesa 500',
    '4 colheres de arroz, 1 concha e meia de feijão e 2 bifes': 'Arroz branco 100, Feijão 150, Bife 240',
    'duzentos e cinquenta gramas de frango': 'Peito de frango grelhado 250',
    'arroz 100g feijão 80g frango 150g': 'Arroz branco 100, Feijão 80, Peito de frango grelhado 150',
    '5 esfihas de carne e 2 de queijo': 'Esfiha de carne 400, Esfiha de queijo 160',
    '1 x-bacon e um copo de suco de laranja': 'X-bacon 260, Suco de laranja 240',
    'um scoop de whey com 300 ml de leite desnatado e uma banana': 'Whey 30, Leite desnatado 300, Banana 80',
    'café com leite e dois pães de queijo': 'Café com leite 200, Pão de queijo 80',
    'meia dúzia de ovos': 'Ovo cozido 300',
  };
  const ruim = []; for (const [f, t] of Object.entries(casos)) { const r = await F(f); if (r.t !== t || !r.certo) ruim.push(f + ' → ' + r.t); }
  ok(!ruim.length, 'entende as frases do dia a dia sem a IA' + (ruim.length ? ': ' + ruim.join(' | ') : ''));
  ok((r => !r.certo && r.miss.length === 1 && !r.t)(await F('xyzabc')) && (r => !r.certo && /Peito de frango/.test(r.t))(await F('frnago grelhado')), 'não inventa comida e desconfia de erro de digitação');
  // pacote: arquivo trocado não entra; o certo entra e continua lá depois
  await $e(() => baixaPacote(true)); ok(await $e(() => !pac.leitor && !pac.fotos && /parou/.test(pacErro)), 'arquivo diferente do assinado é recusado');
  estraga = false; await $e(() => baixaPacote(true)); ok(await $e(() => pac.leitor && pac.fotos && /Tudo guardado/.test($('offCard').textContent)), 'baixa e guarda o pacote');
  ok(await $e(async () => { const x = [new Uint8Array(0), new Uint8Array(55).fill(7), new Uint8Array(64).fill(1), new Uint8Array(await pac.leitor.arrayBuffer())], hex = b => [...b].join(); for (const m of x) if (hex(sha256(m)) !== hex(new Uint8Array(await crypto.subtle.digest('SHA-256', m)))) return false; return true; }), 'a conferência do arquivo dá o mesmo resultado nos dois jeitos');
  await c.setOffline(true); const antes = pedidos; await p.reload(); await p.waitForTimeout(900); await limpar();
  ok(await $e(() => navigator.onLine === false && !!pac.leitor && !!pac.fotos && !$('netChip').hidden) && pedidos === antes, 'abre sem internet com tudo guardado e avisa no topo');
  // registrar sem internet, com chave do Gemini salva
  await $e(() => understand('comi 2 ovos e um pão francês')); ok(await $e(() => day(todayK()).items.map(i => i.n + i.g).join() === 'Ovo cozido100,Pão francês50'), 'registra na hora, sem internet');
  await limpar(); await $e(() => understand('arroz e xyzabc')); await p.waitForTimeout(200); ok(await $e(async () => day(todayK()).items.length === 1 && (await waiting()).length === 1 && (await waiting())[0].text === 'xyzabc'), 'o que não conhece fica na fila, o resto entra'); await $e(() => store('readwrite', s => s.clear()));
  // prints
  const ler = (n, f) => $e(async ([d, f]) => { const x = await textoDe(await (await fetch('data:image/png;base64,' + d)).blob()); return f === 'r' ? leRotulo(x) : lePedido(x); }, [fs.readFileSync(__dirname + '/prints/' + n + '.png').toString('base64'), f]);
  const T = r => r.itens.map(i => `${i.qtd} ${i.unidade} ${i.n}`).join(', ') + ' ' + r.total, t = {pizza: '4 fatia Pizza de calabresa, 4 fatia Pizza de frango com catupiry, 1 lata Refrigerante 72.39', lanche: '2 unidade X-bacon, 1 unidade Batata frita, 1 lata Refrigerante zero 86.69', sushi: '20 peça Combinado japonês, 1 unidade Temaki 102.89'};
  for (const n in t) { const r = T(await ler(n)); ok(r === t[n], `lê o print sem internet: ${n}` + (r === t[n] ? '' : ' → ' + r)); }
  const rot = await ler('rotulo', 'r'); ok(rot.k === 394 && rot.p === 13.9 && rot.c === 67 && rot.l === 8.5 && rot.na === 5, 'lê o rótulo sem internet');
  await limpar(); await p.setInputFiles('#file', __dirname + '/prints/lanche.png'); await p.waitForSelector('dialog .ped', {timeout: 20000});
  ok(await $e(() => document.querySelectorAll('dialog .ped').length === 3 && /Lido no celular/.test($('dlg').textContent)), 'mandar o print abre a escolha dos itens'); await p.click('dialog >> text=Vou comer'); ok(await $e(() => day(todayK()).items.length > 0), 'e registra o que vai comer');
  // exercícios
  await limpar(); ok(await $e(() => exs.length === 897 && exs.every(e => e[4] === 1 && e[1]) && !exs.some(e => /\b(the|your|with)\b/i.test(exHow(e).join(' ')))), 'os 897 exercícios estão em português');
  await $e(() => exInfo('Leg_Press')); await p.waitForFunction(() => !document.querySelector('.mov').hidden, null, {timeout: 5000}).catch(() => {}); ok(await $e(() => { const i = [...document.querySelectorAll('.mov img')]; return i.length === 2 && i.every(x => x.src.startsWith('blob:') && x.naturalWidth === 400) && !document.querySelector('.mov').hidden; }), 'fotos do exercício aparecem sem internet');
  // conversa
  await limpar(); const z = q => $e(q => zecaAqui(q), q);
  ok(/^Pode!/.test((await z('posso comer 2 fatias de pizza?')).fala) && /Sobram 2\.000 kcal/.test((await z('quanto falta hoje?')).fala) && /Que tal/.test((await z('o que eu posso comer agora?')).fala) && (await z('comi 2 ovos')).itens.length === 1, 'o Zeca responde sem internet com os números do dia');
  await p.evaluate(() => simulate('e se eu comer 1 x-bacon')); ok(await $e(() => /715 kcal/.test($('dlg').textContent)), 'simular funciona sem internet');
  ok(!errors.length, 'sem erros na página' + (errors.length ? ': ' + errors[0].slice(0, 300) : ''));
  await b.close(); process.exit(fails ? 1 : 0);
})();
