// Tabela nutricional por foto: node tests/rotulo.js [pasta das fotos] (depois de python3 -I build.py)
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), R = path.join(__dirname, '..'), fotos = process.argv[2];
let ruim = 0; const ok = (c, n, x) => { console.log((c ? 'ok    ' : 'FALHA ') + n + (c || x === undefined ? '' : ' → ' + JSON.stringify(x))); if (!c) ruim = 1; };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: fotos ? 'dark' : 'light' }), p = await c.newPage(), erros = []; p.setDefaultTimeout(20000); p.on('pageerror', e => erros.push(e.message));
  let resposta = null, ia = 0;
  await c.route(/^https:/, r => { const u = r.request().url(), h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
    if (/leitor\.bin/.test(u)) return r.fulfill({ path: R + '/offline/leitor.bin', headers: h });
    if (/generativelanguage/.test(u) && resposta) { ia++; const x = resposta(ia); return r.fulfill({ status: x.status || 200, headers: h, contentType: 'application/json', body: x.cru ?? JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(x) }] } }] }) }); }
    return r.abort(); });
  await p.addInitScript(() => { localStorage.setItem('zeca_onboard_v66', '1'); localStorage.setItem('caramelo_v75', '1'); let k = ''; self.__s = ''; self.__heic = ''; self.Android = { runState: () => '{"on":false}', slots() {}, slotsDone() {}, rest() {}, booted() {}, healthOpen() {}, imagem: () => self.__heic, shared: () => { const s = self.__s; self.__s = ''; return s; }, secretGet: () => k, secretSet: v => { k = v; return true; } }; });
  await p.goto('file://' + R + '/app.html'); await p.waitForFunction(() => ready); await p.waitForTimeout(900);
  const limpa = () => p.evaluate(() => { if ($('dlg').open) $('dlg').close(); $('party')?.remove(); $('tour')?.remove(); $('prato') && closeLayer($('prato')); data.metas = { k: 2000, p: 150, w: 2500 }; data[todayK()] = { water: 0, items: [] }; render(); });
  const T = () => p.evaluate(() => $('dlg').textContent), tira = n => fotos && p.screenshot({ path: `${fotos}/r-${n}.png` }), modo = t => p.click(`.rot-m button:has-text("${t}")`), itens = () => p.evaluate(() => day(todayK()).items.map(i => [i.n, i.g, Math.round(i.k), r1(i.p)]));
  const manda = async (arq, onde = 'Galeria') => { await p.evaluate(() => $('photo').click()); if (fotos) { await p.waitForTimeout(600); await tira('escolha'); } await p.click('.env-2 button:has-text("Tabela nutricional")'); const [f] = await Promise.all([p.waitForEvent('filechooser'), p.click(`.env-2 button:has-text("${onde}")`)]); await f.setFiles(arq); };
  const png = path.join(__dirname, 'prints', 'rotulo.png');
  /* desenha uma embalagem, um pouco torta e em fundo colorido, como numa foto */
  const embala = l => p.evaluate(l => { const c = document.createElement('canvas'); c.width = 1200; c.height = 1500; const x = c.getContext('2d'); x.fillStyle = '#c9a66b'; x.fillRect(0, 0, 1200, 1500); x.translate(90, 90); x.rotate(.012); x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, 1000, 1250); x.fillStyle = '#222'; l.forEach((t, i) => { x.font = (i ? '' : 'bold ') + '40px Arial'; const [a, ...r] = t.split('|'); x.fillText(a, 40, 90 + i * 74); r.forEach((v, n) => x.fillText(v, 640 + n * 140, 90 + i * 74)); }); return c.toDataURL('image/jpeg', .8).split(',')[1]; }, l).then(d => ({ name: 'foto.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(d, 'base64') }));
  const caixa = () => p.waitForSelector('.rot-t');

  // sem chave: lê no próprio celular
  await limpa(); await manda(png); await caixa(); await tira('medida');
  ok(/118 kcal/.test(await T()) && /Colheres de sopa/.test(await T()), 'lê a tabela no celular e já mostra quanto dá a porção', await T());
  await modo('Tudo'); ok(/709 kcal/.test(await T()) && /para 709 de 2\.000/.test(await T()), 'comer tudo: 6 porções de 30 g = 180 g', await T()); await tira('tudo');
  await modo('Peso'); await p.fill('.rot-q input', '50'); ok(/197 kcal/.test(await T()), 'por peso: 50 g', await T()); await tira('peso');
  await modo('Porções'); await p.click('.rot-q button[aria-label=Mais]'); ok(/236 kcal/.test(await T()) && /porções/.test(await T()), 'duas porções', await T());
  await modo('Colheres'); await p.fill('.rot-q input', '1'); ok(/39 kcal/.test(await T()) && /colher de sopa/.test(await T()), 'uma colher, no singular', await T());
  await p.fill('#rotN', 'Aveia da caixa'); await p.click('#dlg >> text=Vou comer'); ok(JSON.stringify(await itens()) === '[["Aveia da caixa",10,39,1.4]]', 'entra no dia com o nome', await itens());
  ok(await p.evaluate(() => lib().foods.some(f => f.n === 'Aveia da caixa' && f.k === 394)), 'e o produto fica guardado para a próxima');

  // rótulo por porção, com unidade, pela câmera; e bebida em ml
  await limpa(); await manda(await embala(['INFORMAÇÃO NUTRICIONAL', 'Porções por embalagem: 4', 'Porção: 30 g (3 biscoitos)', '|100 g|30 g|%VD', 'Valor energético (kcal)|480|144|7', 'Carboidratos (g)|66|20|7', 'Proteínas (g)|7,0|2,1|4', 'Gorduras totais (g)|21|6,3|10', 'Sódio (mg)|300|90|5']), 'Tirar foto'); await caixa();
  await p.click('.rot-q button[aria-label=Mais]'); ok(/192 kcal/.test(await T()) && /biscoitos/.test(await T()), 'pela câmera: 4 biscoitos', await T()); await modo('Tudo'); ok(/576 kcal/.test(await T()), 'pacote inteiro de biscoito', await T());
  await limpa(); await manda(await embala(['INFORMAÇÃO NUTRICIONAL', 'Porção de 200 ml (1 copo)', 'Quantidade por porção', 'Valor energético|90 kcal', 'Carboidratos|22 g', 'Proteínas|0 g', 'Gorduras totais|0 g', 'Sódio|10 mg'])); await caixa();
  ok(/90 kcal/.test(await T()) && /1 copo|copo/.test(await T()), 'rótulo antigo, só por porção, em ml', await T()); await modo('Tudo'); ok(/Quanto pesa o pacote/.test(await T()) && await p.evaluate(() => [...$('dlg').querySelectorAll('button')].find(b => b.textContent === 'Vou comer').disabled), 'sem o peso do pacote, pergunta em vez de inventar', await T()); await p.fill('.rot-q input', '1000'); ok(/450 kcal/.test(await T()), 'e calcula com o que a pessoa disser', await T());

  // mandou a tabela pelo botão de foto comum, e compartilhada de outro app
  await limpa(); await p.evaluate(() => $('photo').click()); { const [f] = await Promise.all([p.waitForEvent('filechooser'), p.click('.env-2 button:has-text("Galeria")')]); await f.setFiles(png); } await caixa(); ok(/118 kcal/.test(await T()), 'pelo botão de foto comum, reconhece a tabela sozinho');
  await limpa(); await p.evaluate(b => { self.__s = b; checkShared(); }, fs.readFileSync(png).toString('base64')); await caixa(); ok(true, 'compartilhada de outro app também');

  // foto que não dá para ler: dá para digitar
  await limpa(); await manda(await embala(['oi'])); await p.click('#dlg >> text=Digitar os números'); await p.fill('[data-r=k]', '200'); await p.fill('[data-r=p]', '10'); await p.fill('[data-r=c]', '40'); await p.fill('.rot-q input', '150'); ok(/300 kcal/.test(await T()), 'sem leitura, dá para digitar', await T()); ok(await p.evaluate(() => ![...$('dlg').querySelectorAll('button')].find(b => b.textContent === 'Vou comer').disabled), 'e o botão de comer acende'); if (fotos) await p.waitForTimeout(500); await tira('digitar');

  // HEIC: a página não abre, o Android abre
  await limpa(); await p.evaluate(b => { self.__heic = b; }, fs.readFileSync(png).toString('base64')); await manda({ name: 'x.heic', mimeType: 'image/heic', buffer: Buffer.from('nada') }); await caixa(); ok(/118 kcal/.test(await T()), 'foto HEIC abre pelo Android'); await p.evaluate(() => { self.__heic = ''; });

  // com a chave: IA lê; resposta quebrada passa para o próximo modelo
  await limpa(); await p.evaluate(() => { setKey('k'); useKey(); }); const R0 = { n: 'Barra <b>x</b>', porcao: 22, porcoes: 3, total: 66, medida: 'barra', qtdMedida: 1, k: 400, p: 20, c: 45, l: 15 };
  resposta = n => n === 1 ? { cru: '{"candidates":[]}' } : R0; await manda(png); await caixa(); ok(ia === 2 && /88 kcal/.test(await T()) && await p.evaluate(() => $('rotN').value === 'Barra <b>x</b>' && !$('dlg').querySelector('.rot-m b')), 'com a chave, a IA lê, e resposta quebrada não derruba', [ia, await T()]);
  await p.click('.rot-q button[aria-label=Mais]'); ok(/2 ?barras|barras/.test(await T()) && /176 kcal/.test(await T()), 'duas barras', await T());
  await limpa(); ia = 0; resposta = n => n === 1 ? { tipo: 'rotulo', itens: [] } : R0; await p.evaluate(() => $('photo').click()); { const [f] = await Promise.all([p.waitForEvent('filechooser'), p.click('.env-2 button:has-text("Galeria")')]); await f.setFiles(png); } await caixa(); ok(/88 kcal/.test(await T()), 'pela foto comum, com a chave, também reconhece');
  await limpa(); ia = 0; resposta = () => ({ cru: JSON.stringify({ candidates: [{ content: { parts: [{ thought: true, text: 'pensando...' }, { text: JSON.stringify({ tipo: 'rotulo', rotulo: R0, itens: [] }) }] } }] }) }); await p.evaluate(() => $('photo').click()); { const [f] = await Promise.all([p.waitForEvent('filechooser'), p.click('.env-2 button:has-text("Galeria")')]); await f.setFiles(png); } await caixa(); ok(ia === 1 && /88 kcal/.test(await T()), 'rótulo já vem na primeira chamada e ignora parte de pensamento', ia);
  await limpa(); resposta = () => ({ status: 500, cru: '{}' }); await manda(png); await caixa(); ok(/118 kcal/.test(await T()), 'Google fora do ar: lê no celular');
  ok(await p.evaluate(() => $('dlg').scrollWidth <= $('dlg').clientWidth + 1), 'nada passa da largura da tela');
  await limpa(); ok(await p.evaluate(() => { const antes = $('file').multiple, i = Android.imagem; delete Android.imagem; afterReady(); const d = $('file').multiple; Android.imagem = i; return antes && !d; }), 'no app antigo, uma foto por vez: assim ela não some na galeria');
  ok(!erros.length, 'sem erros na página', erros.slice(0, 2)); await b.close(); process.exit(ruim);
})().catch(e => { console.log('FALHA parou: ' + e.message.slice(0, 500)); process.exit(1); });
