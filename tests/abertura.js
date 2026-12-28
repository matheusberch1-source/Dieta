/* barras do celular na cor da tela, volta para a tela principal e a cara do widget */
const { chromium } = require('playwright'), path = require('path'); let ruim = 0; const ok = (c, m, x = '') => { console.log(c ? 'ok' : 'FALHOU', m, c ? '' : x); if (!c) ruim++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 }, colorScheme: 'light' }), erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.route(/^https?:/, r => r.abort());
  await p.addInitScript(() => { localStorage.setItem('zeca_onboard_v66', '1'); localStorage.setItem('caramelo_v75', '1'); window.B = []; window.Android = new Proxy({ barras: (a, b) => B.push([a, b]), runState: () => 'null' }, { get: (o, k) => k in o ? o[k] : undefined, has: (o, k) => k in o }); });
  await p.goto('file://' + path.join(__dirname, '../app.html')); await p.waitForFunction(() => ready); await p.waitForTimeout(3200);
  const d = await p.evaluate(() => ({ b: B, bg: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(), y: scrollY, hoje: !$('v-hoje').hidden, r: $('streak').querySelector('canvas')?.getBoundingClientRect().top }));
  ok(d.hoje && d.y === 0, 'abre na tela principal, no alto', JSON.stringify(d));
  ok(d.b.length && d.b.at(-1)[0] !== d.bg && d.b.at(-1)[1] === d.bg, 'a barra de cima leva a cor do céu e a de baixo a da página', JSON.stringify(d));
  await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(250); ok(await p.evaluate(() => B.at(-1)[0] === B.at(-1)[1]), 'rolou a tela: a barra de cima vira a da página');
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(250);
  const n = await p.evaluate(() => B.length); await p.waitForTimeout(1500); ok(await p.evaluate(n => B.length - n <= 1, n), 'não fica repintando à toa');
  await p.evaluate(() => show('rec')); await p.waitForTimeout(250); ok(await p.evaluate(() => B.at(-1)[0] === B.at(-1)[1]), 'outra aba: barras da página');
  ok(await p.evaluate(() => { scrollTo(0, 500); return voltaInicio() && !$('v-hoje').hidden && scrollY === 0; }), 'voltou para o app: tela principal, no alto');
  await p.evaluate(() => { show('rec'); [...document.querySelectorAll('#v-rec button')].find(b => /Receitas sem fim/.test(b.textContent)).click(); }); await p.waitForTimeout(700);
  ok(await p.evaluate(() => voltaInicio() === false && $('v-hoje').hidden), 'receita aberta: não tira a pessoa de lá');
  await p.evaluate(() => { while (onBack() && $('v-hoje').hidden); show('hoje'); }); await p.waitForTimeout(300);
  await p.evaluate(() => { startSession('Teste', ['supino']); show('treino'); }); ok(await p.evaluate(() => !session() || voltaInicio() === false), 'treino em andamento: fica no treino');
  ok(!erros.length, 'sem erro na página', erros.join(' | '));
  /* as quatro caras do widget são mesmo diferentes */
  const c = await p.evaluate(() => TOQUE.HW.map(([id, c, t]) => TOQUE.busto(c, t).toDataURL().length)); ok(new Set(c).size === 4 && Math.min(...c) > 5000, 'widget: quatro caras', c.join());
  await b.close(); process.exit(ruim ? 1 : 0);
})();
