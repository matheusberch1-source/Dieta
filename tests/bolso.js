// Testes da versão 41 (finanças e progresso): node tests/bolso.js (depois de python3 -I build.py). Com SHOT=pasta, salva as telas.
const {chromium} = require('playwright'), path = require('path'), din = require('../.claude/skills/cyberchomp/scripts/dinheiro_exemplo.js');
let fails = 0; const ok = (c, n, x) => { console.log((c ? 'ok    ' : 'FALHA ') + n + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true, colorScheme: process.env.TEMA || 'dark'}), errors = [];
  p.on('pageerror', e => errors.push(e.stack)); await p.route(/^https:/, r => r.abort());
  await p.clock.install({time: new Date('2026-08-14T10:00:00')}); // sexta-feira
  await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.clock.fastForward(900);
  const e = (f, a) => p.evaluate(f, a), run = n => p.clock.runFor(n), foto = async (n, full) => { if (process.env.SHOT) await p.screenshot({path: `${process.env.SHOT}/${n}.png`, fullPage: !!full}); };
  await e(t => { if (t) { pref('tema', t); document.documentElement.dataset.theme = t; } pref('festa', todayK()); pref('data', 'x'); pref('tour', '1'); pref('vista', 99); pref('bomdia', todayK()); $('party')?.remove(); if ($('dlg').open) $('dlg').close(); save('metas', {k: 2200, p: 150, w: 2500}); }, process.env.TEMA);
  await e(din); await e(() => show('fin')); await run(1200);
  let r;
  // tela limpa
  r = await e(() => ({t: [...$('finBox').children].map(c => c.tagName + (c.open ? '+' : '')), duo: [...document.querySelectorAll('.saldoG,.g3>summary')].map(x => x.innerText.replace(/\s+/g, ' ')), fim: document.querySelector('.fimF')?.textContent, aberto: [...document.querySelectorAll('#v-fin details')].filter(d => d.open).length, alt: $('finBox').offsetHeight}));
  ok(r.duo.length === 4 && /^Nas contas .*R\$/.test(r.duo[0]) && /^Gastos .*R\$/.test(r.duo[1]) && /^Contas e cartões .*R\$/.test(r.duo[2]) && /Guardado .*R\$/.test(r.duo[3]) && r.aberto === 0, 'no topo: posso gastar, contas, fatura e guardado, com o resto dobrado', r);
  ok(/^Seguindo assim, (o mês fecha com|vão faltar) R\$/.test(r.fim), 'diz como o mês deve fechar', r.fim); await foto('fin', 1);
  await e(() => abreF('cartoes')); await run(700); r = await e(() => document.querySelector('[data-d=cartoes]').closest('.g3').open && !!document.querySelector('[data-d=cartoes] .cartaoF')?.offsetHeight); ok(r, 'abre os cartões direto');
  await e(() => finDesenha()); r = await e(() => document.querySelector('[data-d=cartoes]').closest('.g3').open); ok(r, 'o que você abriu continua aberto');
  // posso comprar?
  r = await e(() => ['posso comprar um tênis de 300?', 'Posso comprar uma TV em 10x de 250', 'posso gastar 80 no mercado?', 'dá pra comprar um celular por 1.500 em 5 vezes', 'posso comprar pizza?', 'posso comer pizza?', 'quanto gastei hoje', 'posso gastar quanto hoje', 'vale a pena comprar uma bicicleta que custa 2 mil?'].map(t => { const c = leCompra(t); return c && [c.n, c.v, c.x]; }));
  ok(JSON.stringify(r) === JSON.stringify([['tênis', 300, 1], ['TV', 250, 10], ['mercado', 80, 1], ['celular', 1500, 5], ['pizza', 0, 1], null, null, null, ['bicicleta', 2000, 1]]), 'entende o que você quer comprar', r);
  r = await e(() => { const f = fimMes(), q = podeHoje(), resto = q.livre - q.antes - q.hoje; return {f: f.sobra, resto, v: q.v, pouco: (() => { const g = fin.guardar, r = fin.renda; fin.renda = 6000; const v = [veCompra({n: 'x', v: 50, x: 1}).r, veCompra({n: 'x', v: 900, x: 1}).r]; fin.renda = r; fin.guardar = g; return v.join(); })(), muito: veCompra({n: 'x', v: resto + 500, x: 1}).r, fala: respondeFin('posso comprar um tênis de 300?'), semv: respondeFin('posso comprar um tênis?')}; });
  ok(r.pouco === 'sim,sim' && r.muito === 'nao' && /^(Pode, sim|Dá, mas aperta|Este mês, melhor não)\./.test(r.fala) && /^Quanto custa tênis\?/.test(r.semv), 'responde com as suas contas', r);
  await e(() => { show('hoje'); understand('posso comprar um tênis de 300?'); }); await run(400); r = await e(() => ({o: $('dlg').open, t: $('dlg').innerText, n: day(todayK()).items.length})); ok(r.o && /Tênis · R\$.300/.test(r.t) && !r.n, 'pela tela Hoje também funciona e não vira comida', r); await foto('comprar');
  // desejos
  await e(() => [...$('dlg').querySelectorAll('button')].find(x => /desejos/.test(x.textContent)).click()); await run(300);
  r = await e(() => { show('fin'); const d = document.querySelector('[data-d=desejos]'); return {n: fin.desejos.length, t: d.innerText, o: d.open}; }); ok(r.n === 1 && r.o && /Tênis/.test(r.t) && /(meses|mês que vem|Hoje não sobra)/.test(r.t), 'lista de desejos diz quanto tempo falta', r);
  // calendário
  await e(() => { $('finContas').closest('.g3').open = true; $('finContas').closest('details').open = true; }); await run(400); r = await e(() => ({d: document.querySelectorAll('.gradeF button').length, foi: document.querySelectorAll('.gradeF .foi').length, tem: document.querySelectorAll('.gradeF .tem').length, t: document.querySelector('.somaF')?.innerText, rep: (() => { const l = contasMes('2026-08').map(x => x.d + x.n); return l.length - new Set(l).size; })()}));
  ok(r.d === 31 && r.foi >= 3 && r.tem >= 1 && !r.rep, 'calendário mostra o que venceu e o que falta', r); await e(() => $('finContas').scrollIntoView()); await foto('calendario');
  r = await e(() => { const b = document.querySelector('.gradeF .foi'); b.click(); return document.querySelector('.calF .item')?.innerText; }); ok(/pago/.test(r || ''), 'tocar no dia mostra a conta', r);
  r = await e(() => { document.querySelector('.calF .mesF button:last-child').click(); return {t: document.querySelector('.calF h2').textContent, n: contasMes('2026-09').length, k: contasMes('2026-09').map(x => x.n)}; }); ok(/setembro/i.test(r.t) && r.n >= 4, 'mês que vem já aparece', r);
  // loja, dia mais caro, subiu ou desceu
  r = await e(() => { const t = fin.tx.find(x => /Netflix/i.test(x.n) && sinal(x)); txBox(t); const q = document.querySelector('.lojaF')?.innerText; document.querySelector('.lojaF')?.click(); const o = $('loja_'); return {q, t: o?.innerText.slice(0, 90), n: o?.querySelectorAll('.tx').length, soma: cent(fin.tx.filter(x => lojaKey(x.n) === lojaKey(t.n) && sinal(x) && x.d <= todayK()).reduce((s, x) => s + sinal(x), 0))}; }); await run(500);
  ok(/nesta loja/.test(r.q || '') && r.n >= 5 && r.t.replace(/\D/g, '').includes(String(Math.round(r.soma * 100))), 'soma tudo o que já foi em uma loja', r); await foto('loja'); await e(() => closeLayer($('loja_'))); await run(400);
  await e(() => { $('finMeses').closest('.g3').open = true; $('finMeses').closest('details').open = true; }); await run(300); r = await e(() => ({c: diasCaros(), t: document.querySelector('.caroF')?.innerText})); ok(r.c && r.c.D[r.c.i] === Math.max(...r.c.D) && /custa uns/.test(r.t), 'mostra o dia da semana mais caro', r); await e(() => document.querySelector('.caroF').scrollIntoView({block: 'center'})); await foto('caro');
  await e(() => { document.querySelector('[data-d=tipos]').closest('.g3').open = true; fin.tx.push(poeTipo({id: 'z1', d: '2026-08-13', v: 400, s: '-', n: 'Supermercado Bom Preço', cc: 'k1', o: 'b', cat: ''})); finGuarda(); finDesenha(); }); await run(300);
  r = await e(() => ({s: [...document.querySelectorAll('.sdF')].map(x => x.textContent), n: self.tipoNormal('mercado', '2026-08')})); ok(r.s.length && /subiu R\$/.test(r.n), 'cada tipo de gasto comparado com o normal', r); await e(() => document.querySelector('[data-d=tipos]').scrollIntoView()); await foto('tipos');
  r = await e(() => { esconde(true); finDesenha(); const t = $('v-fin').innerText; esconde(false); finDesenha(); return t.match(/R\$ ?\d[\d.,]*/g); }); ok(!r, 'olho fechado esconde tudo', r);
  // por que mudou
  const peso = (d, s) => e(([d, s]) => { const L = [...Array(15)].map((_, i) => ({d: dayAt(i - 14), peso: 80, cintura: 0, braco: 0})); L.at(-1).peso = 80 + d; data.corpo = {log: L}; for (let i = 1; i < 16; i++) data[dayAt(-i)] = {items: [1, 2, 3].map(j => ({id: 'q' + i + j, n: 'Arroz', k: 750 + (i < 8 ? s.k || 0 : 0), p: 40, c: i === 1 ? s.c || 80 : 80, l: 20, na: i === 1 ? s.na || 500 : 500, meal: 'almoco'})), water: 2500}; const r = mudouPeso(); return r && {d: r.delta, n: r.dias, l: r.l.map(x => x.id)}; }, [d, s]);
  r = await peso(1.1, {na: 1600}); ok(r.d === 1.1 && r.n === 7 && r.l[0] === 'sal', 'subiu por causa do sal', r);
  r = await peso(1.1, {c: 170}); ok(r.l[0] === 'carbo', 'subiu por causa do carboidrato', r);
  r = await peso(.6, {k: 250}); ok(r.l.includes('mais'), 'subiu porque comeu mais', r);
  r = await peso(-.5, {k: -170}); ok(r.l[0] === 'menos', 'desceu porque a dieta funciona', r);
  r = await peso(0, {k: -210}); ok(r.l[0] === 'escondido', 'parado, mas a gordura está saindo', r);
  r = await e(async () => { const a = await zecaResponde('por que meu peso não desceu?'); return a.say; }); ok(/^Igual há 7 dias/.test(r), 'pergunte por que e ele responde', r);
  await peso(1.1, {na: 1600}); await e(() => { show('hist'); metric = 'peso'; span = 'mes'; chartCard(); $('grafBox').scrollIntoView(); }); await run(900); r = await e(() => document.querySelector('#grafBox .pqW')?.innerText); ok(/Subiu 1,1 kg em 7 dias/.test(r || '') && /Sal de ontem/.test(r), 'motivo aparece no gráfico de peso', r); await foto('peso');
  r = await e(() => { metric = Object.keys(GRAFS).find(x => x !== 'peso'); chartCard(); return !!document.querySelector('#grafBox .pqW'); }); ok(!r, 'e some nos outros gráficos');
  // dedo no gráfico não troca de aba
  r = await e(async () => { const s = document.querySelector('#grafBox .lchart svg'), q = s.getBoundingClientRect(), T = (t, x) => s.dispatchEvent(new TouchEvent(t, {bubbles: true, cancelable: true, touches: t === 'touchend' ? [] : [new Touch({identifier: 1, target: s, clientX: x, clientY: q.top + 40})], changedTouches: [new Touch({identifier: 1, target: s, clientX: x, clientY: q.top + 40})]})); T('touchstart', 300); for (let x = 290; x > 60; x -= 20) T('touchmove', x); T('touchend', 60); s.dispatchEvent(new PointerEvent('pointermove', {bubbles: true, clientX: q.left + q.width / 2, clientY: q.top + 40})); return {aba: TABS[tabNow()][0], drag: document.documentElement.classList.contains('arrasta')}; }); await run(600); ok(r.aba === 'hist' && !r.drag, 'dedo no gráfico lê os dias sem trocar de aba', r);
  // diário
  r = await e(() => { const v = []; for (const t of ['Diário, hoje foi um dia puxado', 'anota no diário que consegui treinar', 'comi 2 ovos', 'diário']) v.push(leDiario(t)); return v; }); ok(r[0] === 'hoje foi um dia puxado' && r[1] === 'consegui treinar' && !r[2] && !r[3], 'entende o que é para o diário', r);
  await e(() => self.conversa('Diário, hoje foi um dia puxado, mas consegui treinar')); await run(700); r = await e(() => { $('diarioB').click(); return {n: diario().length, t: $('diario_').innerText}; }); await run(500); ok(r.n === 1 && /Hoje foi um dia puxado/.test(r.t), 'guarda o que você contou', r); await foto('diario');
  r = await e(() => { closeLayer($('diario_')); return contaDia(todayK()); }); ok(/No diário: “Hoje foi/.test(r), 'e aparece no resumo do dia', r);
  r = await e(() => document.documentElement.scrollWidth); ok(r <= 390, 'nada passa da largura da tela', r);
  ok(!errors.length, 'sem erros ' + errors.join('\n').slice(0, 900)); await b.close(); console.log(fails ? fails + ' FALHA(S)' : 'TUDO CERTO'); process.exit(fails ? 1 : 0);
})();
