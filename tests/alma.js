// Versão 36: poses novas, rosto, idade, comida, troca de aba, datas, álbum. node tests/alma.js [pasta das imagens]
const { chromium } = require('playwright'), path = require('path'), ex = require('../.claude/skills/cyberchomp/scripts/exemplo.js');
const pasta = process.argv[2]; let falhas = 0; const ok = (c, t, x = '') => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + t, typeof x === 'string' ? x : JSON.stringify(x)); if (!c) falhas++ };
(async () => {
  const b = await chromium.launch(), erros = [];
  const abre = async (hora, tema) => {
    const c = await b.newContext({ viewport: { width: 393, height: 851 }, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => erros.push(e.stack.slice(0, 300))); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(h => { const R = Date, t0 = R.now(), a = new R(); a.setHours(Math.floor(h), h % 1 * 60, 0, 0); const d = a - t0; class D extends R { constructor(...x) { x.length ? super(...x) : super(R.now() + d) } static now() { return R.now() + d } } self.Date = D }, hora);
    await p.goto('file://' + path.resolve(__dirname, '../app.html')); await p.waitForTimeout(500); await p.evaluate(ex); await p.waitForTimeout(500);
    if (tema) await p.evaluate(() => { pref('claro', '1'); theme() }); await p.evaluate(() => { self.userTouched = true; table = []; eating = false; zecaVivo().now && zecaVivo().finish() }); return p
  };
  const treinos = (p, n, cada = 2) => p.evaluate(([n, cada]) => { const m = tr().logs.at(-1); data.treino.logs = [...Array(n)].map((_, i) => ({ ...m, id: 'x' + i, d: dayAt(-(n - 1 - i) * cada) })); data.treino.runs = []; saveXt(x => { x.evoD0 = dayAt(-(n - 1) * cada - 3) }); evoMemo = null; render(); wear() }, [n, cada]);

  let p = await abre(15);
  const poses = await p.evaluate(() => Object.keys(POSES2).map(id => [id, CAIXA[id]?.length === 2, CAIXA[id]?.flat().every(Number.isFinite)]).filter(q => !q[1] || !q[2]));
  ok(poses.length === 0 && await p.evaluate(() => Object.keys(POSES2).length) === 30, '30 poses novas, todas com o espaço medido', poses);
  const sem = await p.evaluate(() => { const l = []; for (const [k, v] of Object.entries(POSES_ABA)) for (const id in v) if (!CORPOS[id]) l.push(k + ':' + id); return l }); ok(!sem.length, 'cada aba só usa pose que existe', sem);
  /* parado, nunca cobre texto nem botão, em todas as abas */
  const usadas = await p.evaluate(async () => {
    const out = { usadas: {}, tapa: [], fora: [] }, v = async t => { show(t); await new Promise(r => setTimeout(r, 260)); for (const y of [0, 500, 900, 1400]) { scrollTo(0, y); for (let i = 0; i < 6; i++) { Solto.uso = []; for (const d of poleiros().slice(0, 4)) { out.usadas[d.pose] = 1; const oc = ocupa(d.x, d.y, d.s, d.pose, d.lado); if (custo(tapados(), oc) > LIVRE * 1.5) out.tapa.push([t, d.pose]); if (oc[0].left < -8 || oc[0].right > innerWidth + 8) out.fora.push([t, d.pose, oc[0]]) } } } };
    for (const t of ['hoje', 'treino', 'hist', 'fin', 'meta']) await v(t); out.usadas = Object.keys(out.usadas); return out
  });
  ok(usadas.usadas.length >= 14 && !usadas.tapa.length && !usadas.fora.length, 'usa muitas poses e nunca cobre nada', { n: usadas.usadas.length, novas: usadas.usadas.filter(q => /encost|umamao|encolh|barra/.test(q)), tapa: usadas.tapa.slice(0, 3), fora: usadas.fora.slice(0, 3) });

  /* rosto */
  const rosto = await p.evaluate(() => { const q = zecaVivo(); q.now && q.finish(); const ver = (e, m) => { q.hold_ = { e, m }; q.tn = 0; q.draw(performance.now()); q.tn = 0; q.draw(performance.now()); const g = q.q.brow.firstElementChild; return [q.q.brow.getAttribute('opacity'), g.children[0].getAttribute('transform'), g.children[1].getAttribute('transform'), q.q.boch.children[0].getAttribute('opacity')] }; const r = [ver('grande', 'uau'), ver('desconfia', 'torto'), ver('feliz', 'bico'), ver('bravo', 'dentes')]; q.hold_ = null; return r });
  ok(+rosto[0][0] > .9 && rosto[1][1].split(')')[0] !== rosto[1][2].split(')')[0] && +rosto[2][3] > .3 && rosto[3][0] === '0', 'sobrancelhas e bochechas mudam com a emoção', rosto);

  /* comida */
  const com = await p.evaluate(() => Object.fromEntries(['Sopa de legumes', 'Sorvete de creme', 'Picanha grelhada', 'Limonada', 'Macarrão ao sugo', 'Ovo cozido', 'Whey protein', 'Pipoca', 'Brigadeiro', 'Arroz com feijão', 'Curry de frango', 'Abobrinha', 'Café com leite', 'Chá mate gelado'].map(n => [n, self.reacao(n)?.[0] || '-'])));
  ok(JSON.stringify(Object.values(com)) === JSON.stringify(['quente', 'frio', 'churrasco', 'azedo', 'fio', 'ovo', 'forca', 'croc', 'doce', 'prato', 'ardeu', '-', 'quente', 'frio']), 'cada comida tem a sua reação', com);
  const falta = await p.evaluate(() => REACOES.flatMap(r => [r[2], r[4][0]]).filter(id => !ZECA.some(z => z.id === id))); ok(!falta.length, 'todas as reações existem', falta);
  const come = await p.evaluate(async () => { show('hoje'); await new Promise(r => setTimeout(r, 1500)); table = []; eating = false; const v = []; const o = Puppet.prototype.play; Puppet.prototype.play = function (z, q) { v.push(typeof z === 'string' ? z : z.id); return o.call(this, z, q) }; petEats([{ n: 'Picanha', k: 300, p: 30 }]); for (let i = 0; i < 90 && !v.includes('r_dedos'); i++) await new Promise(r => setTimeout(r, 100)); Puppet.prototype.play = o; return v }); ok(come.includes('c_carne') && come.includes('r_dedos'), 'lambe os dedos depois do churrasco', come); await p.close();

  /* idade */
  p = await abre(15); await treinos(p, 6);
  const bebe = await p.evaluate(() => ({ f: faseZ(), q: self.idade().quatro, voz: self.evoVoz(), p: self.posesAgora(), tom: self.passoTom() })); await treinos(p, 150);
  const adulto = await p.evaluate(() => ({ f: faseZ(), q: self.idade().quatro, voz: self.evoVoz(), p: self.posesAgora(), tom: self.passoTom() }));
  ok(bebe.f === 0 && bebe.q && bebe.voz > 1.25 && adulto.f === 3 && adulto.q === false && adulto.voz < .9 && bebe.p.criancinha > adulto.p.criancinha * 3 && bebe.tom > adulto.tom, 'bebê engatinha e fala fino; adulto anda firme e fala grosso', { bebe: [bebe.voz, bebe.tom], adulto: [adulto.voz, adulto.tom] });
  await treinos(p, 6); const anda = await p.evaluate(async () => { show('hoje'); await new Promise(r => setTimeout(r, 2500)); while (Solto.run) await new Promise(r => setTimeout(r, 50)); const d = { x: Solto.x > 200 ? 80 : 300, y: Solto.y, s: Solto.s, pose: 'sentado', lado: 1 }; Solto.poleiro = d; caminha(d); await new Promise(r => setTimeout(r, 350)); const v = [zecaVivo().pose0, Math.abs(Solto.r) > .05]; return v }); ok(anda[0] === 'quatro' && anda[1], 'bebê anda engatinhando e bambeando', anda); await p.close();

  /* troca de aba */
  p = await abre(15); let pula; for (let v = 0; v < 3 && !(pula?.l.some(q => q[1])); v++) pula = await p.evaluate(async () => {
    const w = n => new Promise(r => setTimeout(r, n)); show('hoje'); for (let i = 0; i < 80 && (Solto.run || !Solto.poleiro || eating || !aVista()); i++) await w(100); await w(500); const x0 = Solto.x, l = []; document.getElementById('t-treino').click();
    for (let i = 0; i < 30; i++) { await new Promise(r => requestAnimationFrame(r)); l.push([Math.round(Solto.x), zecaVivo().passo != null]) } for (let i = 0; i < 40 && (Solto.run || !Solto.poleiro || Solto.poleiro.aba); i++) await w(100); return { x0: Math.round(x0), l: l.filter((_, i) => i % 6 === 0), fim: [!!Solto.poleiro, Solto.run, zecaVivo().passo, Solto.r] }
  });
  ok(pula.l.some(q => q[1]) && pula.fim[0] && !pula.fim[1] && pula.fim[2] == null, 'corre e pula junto quando troca de aba', pula);
  const cdp = await p.context().newCDPSession(p), toque = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await p.evaluate(async () => { show('hoje'); await new Promise(r => setTimeout(r, 3500)) });
  await toque('touchStart', 180, 365); for (let x = 165; x > 8; x -= 12) { await toque('touchMove', x, 365); await p.waitForTimeout(16) } const meio = await p.evaluate(() => [levado && true, zecaVivo().passo, zecaVivo().lado, tabNow()]); if (pasta) await p.screenshot({ path: pasta + '/arrasta.png' }); await toque('touchEnd'); await p.waitForTimeout(2600);
  const fimA = await p.evaluate(() => [tabNow(), !!levado, zecaVivo().passo, !!Solto.poleiro]); ok(meio[0] && meio[1] < -1 && meio[2] === -1 && fimA[0] === 1 && !fimA[1] && fimA[2] == null && fimA[3], 'arrastando a tela, ele corre com o dedo e chega na outra aba', { meio, fimA }); await p.close();

  /* som e hora */
  const n = await abre(23.4), so = await n.evaluate(() => [self.sonsAgora(), self.horaVoz()]); await n.close(); const d = await abre(15), sd = await d.evaluate(() => { const a = self.horaVoz(); mem.set('sessao', { name: 'x', t: Date.now(), ex: [] }); const b = [self.sonsAgora().includes('wahoo'), self.horaVoz()]; mem.set('sessao', null); return [a, b] });
  ok(so[0].includes('ronrom') && !so[0].includes('wahoo') && so[1].ritmo > 1.2 && sd[1][0] && sd[1][1].ritmo < 1, 'à noite calmo, no treino animado', { so, sd });

  /* datas */
  await treinos(d, 100); const marco = await d.evaluate(async () => { pref('data', ''); saveXt(x => { x.niver = '' }); const m = marcoDe(); render(); await new Promise(r => setTimeout(r, 1900)); return [m?.id, party_()?.id, pref('data'), $('streak').querySelector('.say').textContent] }); ok(marco[0] === 'treino100' && /treino100/.test(marco[2]), 'festeja 100 treinos no dia', marco);
  if (pasta) await d.screenshot({ path: pasta + '/cem.png' });
  const ano = await d.evaluate(() => [tempoApp('2025-01-31', '2025-02-28'), tempoApp('2025-03-10', '2026-03-10'), tempoApp('2025-03-10', '2026-03-11'), tempoApp('2024-02-29', '2025-02-28')]); ok(ano.join() === '1,12,0,12', '1 mês e 1 ano de app no dia certo', ano);
  const niver = await d.evaluate(() => { saveXt(x => { x.niver = todayK().slice(5) }); return party_()?.id }); ok(niver === 'niver', 'aniversário vem primeiro', niver);

  /* álbum */
  await treinos(d, 60); await d.evaluate(() => { show('hist'); mostra_.hist = true; enxugaTudo() }); await d.waitForTimeout(900); await d.click('#evoBox .albB'); await d.waitForTimeout(600);
  const alb = await d.evaluate(() => ({ f: [...document.querySelectorAll('.foto')].map(q => q.textContent), l: albumDe().map(q => q.d || q.falta), d: datasNossas().length })); const ds = alb.l.filter(q => typeof q === 'string'); ok(alb.f.length === 8 && ds.length >= 4 && ds.every((q, i) => !i || ds[i - 1] <= q) && /faltam/.test(alb.f[7]) && alb.d > 3, 'álbum com a data de cada fase', alb);
  if (pasta) { await d.screenshot({ path: pasta + '/album.png' }); await d.evaluate(() => { $('album_').scrollTop = 9999 }); await d.waitForTimeout(200); await d.screenshot({ path: pasta + '/album2.png' }) }
  await d.close();
  if (pasta) for (const [t, k] of [['hoje', 1], ['treino'], ['hist'], ['fin'], ['meta', 1]]) { const q = await abre(15, k); await q.evaluate(t => show(t), t); await q.waitForTimeout(3500); await q.screenshot({ path: pasta + '/' + t + '.png' }); await q.evaluate(() => scrollTo(0, 620)); await q.waitForTimeout(4200); await q.screenshot({ path: pasta + '/' + t + '2.png' }); await q.close() }
  ok(!erros.length, 'sem erros', erros.slice(0, 3)); await b.close(); console.log(falhas ? falhas + ' FALHA(S)' : 'TUDO CERTO'); process.exit(falhas ? 1 : 0)
})();
