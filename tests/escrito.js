/* comida só por escrito, foto ou print: nenhum microfone de comida */
const { chromium } = require('playwright'), path = require('path'), ex = require('../.claude/skills/cyberchomp/scripts/exemplo.js'); let ruim = 0; const ok = (c, m, x = '') => { console.log(c ? 'ok' : 'FALHA', m, c ? '' : JSON.stringify(x)); if (!c) ruim++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true }), erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.route(/^https?:/, r => r.abort());
  await p.addInitScript(() => { localStorage.setItem('zeca_onboard_v66', '1'); localStorage.setItem('caramelo_v75', '1'); window.OUV = []; window.TEC = 0; window.INI = '';
    window.Android = new Proxy({ listen: t => OUV.push(t), speak: () => OUV.push('speak'), ouvePara() {}, runState: () => 'null', teclado: () => TEC++, start: () => { const s = INI; INI = ''; return s; } }, { get: (o, k) => o[k], has: (o, k) => k in o }); });
  await p.goto('file://' + path.join(__dirname, '../app.html')); await p.waitForFunction(() => ready); await p.evaluate(ex); await p.waitForTimeout(900);
  const e = (f, a) => p.evaluate(f, a); await e(() => { $('dlg').open && $('dlg').close(); $('party')?.remove(); show('hoje'); });
  let r = await e(() => { const v = n => n && getComputedStyle(n).display !== 'none' && !n.hidden; return { mic: !!$('mic'), foto: v($('photo')), manda: v($('send')), t: [...document.querySelectorAll('#v-hoje button')].filter(b => /🎤|[Ff]alar o que|microphone/.test(b.innerHTML + b.ariaLabel)).map(b => b.textContent) }; });
  ok(!r.mic && r.foto && r.manda && !r.t.length, 'Hoje: sem microfone, com foto e enviar', r);
  await e(() => pedeTem('janta')); await p.waitForTimeout(200); r = await e(() => ({ o: OUV, d: $('dlg').open, c: !!$('dlg').querySelector('input'), f: !!$('dlg').querySelector('.fotoTem') })); ok(!r.o.length && r.d && r.c && r.f, 'o que tem de janta: escreve ou manda foto, sem ouvir', r);
  if (process.argv[2]) await p.screenshot({ path: process.argv[2] + '/es_janta.png' });
  const n0 = await e(() => day(todayK()).items.length);
  await p.fill('#dlg input', 'arroz, feijão e frango'); await e(() => $('dlg').querySelector('form').requestSubmit()); await p.waitForTimeout(500);
  r = await e(() => ({ a: $('dlg').open, t: $('dlg').textContent })); ok(r.a && /[Aa]rroz/.test(r.t) && /[Ff]rango/.test(r.t), 'escreveu: o prato aparece', r);
  if (process.argv[2]) await p.screenshot({ path: process.argv[2] + '/es_prato.png' });
  await e(() => { $('dlg').close(); pedeTem('janta'); $('dlg').querySelector('.fotoTem').click(); }); await p.waitForTimeout(200);
  r = await e(() => { const L = parseLocal('100 g de arroz, 100 g de feijão e 1 ovo').out; choose(L, 0); return { l: L.length, t: $('dlg').textContent, a: $('dlg').open }; }); ok(r.l === 3 && r.a && /[Oo]vo/.test(r.t) && /prato|Mais comida/i.test(r.t), 'mandou a foto da janta: monta o prato', r);
  ok(await e(n => day(todayK()).items.length === n, n0), 'montar o prato não registra nada sozinho');
  r = await e(() => { $('dlg').close(); choose(parseLocal('100 g de arroz').out, 0); const t = $('dlg').textContent; $('dlg').close(); return t; }); ok(!/Mais comida/.test(r), 'a próxima foto volta a ser registro', r);
  r = await e(() => { show('treino'); INI = 'escrever'; takeStart(); return { h: !$('v-hoje').hidden, f: document.activeElement?.id, k: TEC }; }); ok(r.h && r.f === 'text' && r.k === 1, 'widget e atalho Escrever: campo pronto com teclado', r);
  r = await e(() => { $('text').blur(); show('treino'); onOuve('abre', 'O que você comeu?'); return { o: !!$('ouve'), f: document.activeElement?.id }; }); ok(!r.o && r.f === 'text', 'widget do app antigo: não ouve, abre o campo', r);
  await e(() => { $('text').blur(); abreMao(); }); r = await e(() => { const t = $('maoM').textContent; fechaMao(); return t; }); ok(/Escrever o que comi/.test(r) && /Foto ou print/.test(r) && !/Falar/.test(r), 'botão +: escrever e foto', r);
  await e(() => askSim()); r = await e(() => { const t = $('dlg').textContent; $('dlg').close(); return t; }); ok(!/Falar/.test(r), 'e se eu comer: só escrito', r);
  r = await e(() => { show('rec'); [...document.querySelectorAll('#v-rec button')].find(b => /Tenho em casa/.test(b.textContent)).click(); return !!document.querySelector('.rx-mic'); }); ok(!r, 'tenho em casa: sem microfone');
  ok(!(await e(() => OUV.length)), 'nada pediu o microfone'); ok(!erros.length, 'sem erro na página', erros);
  await b.close(); process.exit(ruim ? 1 : 0);
})();
