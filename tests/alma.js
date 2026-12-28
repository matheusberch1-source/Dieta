// Versão 36: poses novas, rosto, idade, comida, troca de aba, datas, álbum. node tests/alma.js [pasta das imagens]
const { chromium } = require('playwright'), path = require('path'), ex = require('../.claude/skills/cyberchomp/scripts/exemplo.js');
const pasta = process.argv[2]; let falhas = 0; const ok = (c, t, x = '') => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + t, typeof x === 'string' ? x : JSON.stringify(x)); if (!c) falhas++ };
(async () => {
  const b = await chromium.launch(), erros = [];
  const abre = async (hora, tema) => {
    const c = await b.newContext({ viewport: { width: 393, height: 851 }, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => erros.push(e.stack.slice(0, 300))); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(h => { const R = Date, t0 = R.now(), a = new R(); a.setHours(Math.floor(h), h % 1 * 60, 0, 0); const d = a - t0; class D extends R { constructor(...x) { x.length ? super(...x) : super(R.now() + d) } static now() { return R.now() + d } } self.Date = D }, hora);
    await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.resolve(__dirname, '../app.html')); await p.waitForTimeout(500); await p.evaluate(ex); await p.waitForTimeout(500);
    if (tema) await p.evaluate(() => { pref('claro', '1'); theme() }); await p.evaluate(() => { self.userTouched = true; table = []; eating = false; zecaVivo().now && zecaVivo().finish() }); return p
  };
  const treinos = (p, n, cada = 2) => p.evaluate(([n, cada]) => { const m = tr().logs.at(-1); data.treino.logs = [...Array(n)].map((_, i) => ({ ...m, id: 'x' + i, d: dayAt(-(n - 1 - i) * cada) })); data.treino.runs = []; saveXt(x => { x.evoD0 = dayAt(-(n - 1) * cada - 3) }); evoMemo = null; render(); wear() }, [n, cada]);

  /* a fase vem dos dias bem cuidados (zeca_vida.js), não do treino */
  const cuidados = (p, n) => p.evaluate(n => { for (const k of Object.keys(data)) if (/^\d{4}-/.test(k)) delete data[k]; for (let i = 1; i <= n; i++) { const k = dayAt(-i); data[k] = { water: goals(k).w, items: [{ id: 'c' + i, n: 'Arroz', g: 100, k: goals(k).k, p: goals(k).p, c: 0, l: 0, meal: 'almoco', t: Date.now() - i * 864e5 }] }; } ZecaVida.esquece(); render(); }, n);
  let p = await abre(15);
  const poses = await p.evaluate(() => Object.keys(POSES2).map(id => [id, CAIXA[id]?.length === 2, CAIXA[id]?.flat().every(Number.isFinite)]).filter(q => !q[1] || !q[2]));
  ok(poses.length === 0 && await p.evaluate(() => Object.keys(POSES2).length) === 30, '30 poses novas, todas com o espaço medido', poses);
  const sem = await p.evaluate(() => { const l = []; for (const [k, v] of Object.entries(POSES_ABA)) for (const id in v) if (!CORPOS[id]) l.push(k + ':' + id); return l }); ok(!sem.length, 'cada aba só usa pose que existe', sem);
  /* comida */
  const com = await p.evaluate(() => Object.fromEntries(['Sopa de legumes', 'Sorvete de creme', 'Picanha grelhada', 'Limonada', 'Macarrão ao sugo', 'Ovo cozido', 'Whey protein', 'Pipoca', 'Brigadeiro', 'Arroz com feijão', 'Curry de frango', 'Abobrinha', 'Café com leite', 'Chá mate gelado'].map(n => [n, self.reacao(n)?.[0] || '-'])));
  ok(JSON.stringify(Object.values(com)) === JSON.stringify(['quente', 'frio', 'churrasco', 'azedo', 'fio', 'ovo', 'forca', 'croc', 'doce', 'prato', 'ardeu', '-', 'quente', 'frio']), 'cada comida tem a sua reação', com);
  const falta = await p.evaluate(() => REACOES.flatMap(r => [r[2], r[4][0]]).filter(id => !ZECA.some(z => z.id === id))); ok(!falta.length, 'todas as reações existem', falta);
  const come = await p.evaluate(async () => { show('hoje'); await new Promise(r => setTimeout(r, 1500)); table = []; eating = false; const v = []; const o = Puppet.prototype.play; Puppet.prototype.play = function (z, q) { v.push(typeof z === 'string' ? z : z.id); return o.call(this, z, q) }; petEats([{ n: 'Picanha', k: 300, p: 30 }]); for (let i = 0; i < 90 && !v.includes('r_dedos'); i++) await new Promise(r => setTimeout(r, 100)); Puppet.prototype.play = o; return v }); ok(come.includes('c_carne') && come.includes('r_dedos'), 'lambe os dedos depois do churrasco', come); await p.close();

  /* idade */
  p = await abre(15); await cuidados(p, 5);
  const bebe = await p.evaluate(() => ({ f: faseZ(), q: self.idade().quatro, p: self.posesAgora(), tom: self.passoTom() })); await cuidados(p, 120);
  const adulto = await p.evaluate(() => ({ f: faseZ(), q: self.idade().quatro, p: self.posesAgora(), tom: self.passoTom() }));
  ok(bebe.f === 0 && bebe.q && adulto.f === 2 && !adulto.q && bebe.p.criancinha > adulto.p.criancinha * 3 && bebe.tom > adulto.tom, 'bebê engatinha de passo leve; adulto anda firme', { bebe: bebe.tom, adulto: adulto.tom });
  await p.close();

  /* som e hora */
  const n = await abre(23.4), so = await n.evaluate(() => [self.sonsAgora(), self.horaVoz()]); await n.close(); const d = await abre(15), sd = await d.evaluate(() => { const a = self.horaVoz(); mem.set('sessao', { name: 'x', t: Date.now(), ex: [] }); const b = [self.sonsAgora().includes('wahoo'), self.horaVoz()]; mem.set('sessao', null); return [a, b] });
  ok(so[0].includes('ronrom') && !so[0].includes('wahoo') && so[1].ritmo > 1.2 && sd[1][0] && sd[1][1].ritmo < 1, 'à noite calmo, no treino animado', { so, sd });

  /* datas */
  await treinos(d, 100); const marco = await d.evaluate(async () => { pref('data', ''); saveXt(x => { x.niver = '' }); const m = marcoDe(); render(); await new Promise(r => setTimeout(r, 1900)); return [m?.id, party_()?.id, pref('data'), $('streak').querySelector('.say').textContent] }); ok(marco[0] === 'treino100' && /treino100/.test(marco[2]), 'festeja 100 treinos no dia', marco);
  if (pasta) await d.screenshot({ path: pasta + '/cem.png' });
  const ano = await d.evaluate(() => [tempoApp('2025-01-31', '2025-02-28'), tempoApp('2025-03-10', '2026-03-10'), tempoApp('2025-03-10', '2026-03-11'), tempoApp('2024-02-29', '2025-02-28')]); ok(ano.join() === '1,12,0,12', '1 mês e 1 ano de app no dia certo', ano);
  const niver = await d.evaluate(() => { saveXt(x => { x.niver = todayK().slice(5) }); return party_()?.id }); ok(niver === 'niver', 'aniversário vem primeiro', niver);

  /* álbum */
  await cuidados(d, 40); await d.evaluate(() => { show('hist'); mostra_.hist = true; enxugaTudo() }); await d.waitForTimeout(900); await d.click('#evoBox .albB'); await d.waitForTimeout(600);
  const alb = await d.evaluate(() => ({ f: [...document.querySelectorAll('.foto')].map(q => q.textContent), l: albumDe().map(q => q.d || q.falta), d: datasNossas().length })); const ds = alb.l.filter(q => typeof q === 'string'); ok(alb.f.length === 7 && ds.length >= 4 && ds.length < 7 && ds.every((q, i) => !i || ds[i - 1] <= q) && /faltam/.test(alb.f[6]) && alb.d > 3, 'álbum com a data de cada fase', alb);
  if (pasta) { await d.screenshot({ path: pasta + '/album.png' }); await d.evaluate(() => { $('album_').scrollTop = 9999 }); await d.waitForTimeout(200); await d.screenshot({ path: pasta + '/album2.png' }) }
  await d.close();
  if (pasta) for (const [t, k] of [['hoje', 1], ['treino'], ['hist'], ['fin'], ['meta', 1]]) { const q = await abre(15, k); await q.evaluate(t => show(t), t); await q.waitForTimeout(3500); await q.screenshot({ path: pasta + '/' + t + '.png' }); await q.evaluate(() => scrollTo(0, 620)); await q.waitForTimeout(4200); await q.screenshot({ path: pasta + '/' + t + '2.png' }); await q.close() }
  ok(!erros.length, 'sem erros', erros.slice(0, 3)); await b.close(); console.log(falhas ? falhas + ' FALHA(S)' : 'TUDO CERTO'); process.exit(falhas ? 1 : 0)
})();
