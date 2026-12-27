// Versão 30: escala, pendura, empurra a água, rolagem, rotina, comemorações, sumiço, personal por nível, volume. node tests/vivaz.js [pasta das imagens]
const { chromium } = require('playwright'), path = require('path'), ex = require('../.claude/skills/cyberchomp/scripts/exemplo.js');
const pasta = process.argv[2]; let falhas = 0; const ok = (c, t, x = '') => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + t, typeof x === 'string' ? x : JSON.stringify(x)); if (!c) falhas++ };
(async () => {
  const b = await chromium.launch(), erros = [];
  const abre = async hora => {
    const c = await b.newContext({ viewport: { width: 393, height: 851 } }), p = await c.newPage(); p.on('pageerror', e => erros.push(e.stack.slice(0, 300))); await p.route(/^https?:/, r => r.abort());
    if (hora != null) await p.addInitScript(h => { const R = Date, t0 = R.now(), a = new R(); a.setHours(Math.floor(h), h % 1 * 60, 0, 0); const d = a - t0; class D extends R { constructor(...x) { x.length ? super(...x) : super(R.now() + d) } static now() { return R.now() + d } } self.Date = D }, hora);
    await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.resolve(__dirname, '../app.html')); await p.waitForTimeout(500); await p.evaluate(ex); await p.waitForTimeout(500); await p.evaluate(() => { self.userTouched = true; table = []; eating = false; zecaVivo().now && zecaVivo().finish() }); await p.waitForTimeout(900); return p
  };
  const partes = {
    async tela() {
      const p = await abre(15);
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500);
      const n = await p.evaluate(async () => { data[todayK()].items.push({ id: 'n1', n: 'Ovo', g: 100, k: 150, p: 13, c: 1, l: 10, meal: 'cafe', t: Date.now() }); render(); for (let i = 0; i < 90; i++) { await new Promise(r => setTimeout(r, 90)); if ($('znum')) { await new Promise(r => setTimeout(r, 600)); return $('znum').textContent } } return null });
      if (pasta) await p.screenshot({ path: pasta + '/numero.png' }); ok(/13 g/.test(n || ''), 'segura o número que subiu', n || 'nada');
      await p.close()
    },
    async dia() {
      const p = await abre(23.5), v = await p.evaluate(() => [self.volAgora(), horaDele()]); await p.close();
      const m = await abre(7), a = await m.evaluate(() => ({ h: horaDele(), v: self.volAgora(), ac: pref('acordou') === todayK() })); const ac = await m.evaluate(async () => { zecaVivo().now && zecaVivo().finish(); scrollTo(0, 0); await new Promise(r => setTimeout(r, 600)); pref('acordou', 'x'); acorda(); await new Promise(r => setTimeout(r, 2200)); return [zecaVivo().pose0, zecaVivo().now?.id] }); await m.evaluate(() => { zecaVivo().now && zecaVivo().finish(); pref('aberto', dayAt(-5)); localStorage.removeItem('acordou') }); const s = await m.evaluate(async () => { const d = sumico(); await new Promise(r => setTimeout(r, 1900)); return { d, anim: zecaVivo().now?.id, diz: $('streak').querySelector('.say').textContent } }); await m.close();
      const t = await abre(12), al = await t.evaluate(() => { data[todayK()].items = []; const h = horaDele(); mem.set('sessao', { name: 'x', t: Date.now(), ex: [] }); const v = self.volAgora(); mem.set('sessao', null); return [h, v] }); await t.close();
      ok(v[0] < .6 && v[1] === 'noite' && a.h === 'manha' && al[0] === 'almoco' && al[1] > 1.2, 'hora do dia muda o corpo e o volume', { v, a, al }); ok(s.d === 5 && /5 dias/.test(s.diz) && s.anim, 'percebe 5 dias sem abrir', s); ok(/bocejo|espreguica|along/.test(ac[1]), 'de manhã acorda se espreguiçando', ac)
    },
    async festa() {
      const p = await abre(15);
      const r = await p.evaluate(() => { const o = {}; for (const t in FESTAS) { const l = []; for (let i = 0; i < 12; i++) l.push(festaDe(t).join('+')); o[t] = [new Set(l).size, l.some((x, i) => i && x === l[i - 1])] } return o }); ok(Object.entries(r).every(([k, [n, rep]]) => n >= 2 && !rep), 'cada conquista varia e nunca repete a última dança', r);
      const g = await p.evaluate(async () => { act('Que corrida! 🏃', 'forca', 'corrida'); const a = zecaVivo().now?.id; await new Promise(r => setTimeout(r, 3300)); return [a, zecaVivo().now?.id, tipoFesta('Subi para o nível 3! 🎉', 'festa', 'festa')] }); ok(FEST(g), 'corrida tem festa própria, em sequência', g);
      const n = await p.evaluate(async () => { const o = {}; for (const id of ['calmo', 'firme', 'durao']) { pref('personal', id); poeNivel(); show('treino'); await new Promise(r => setTimeout(r, 250)); o[id] = [VOZ.estilo.alt, falasAba('treino').join('|'), JEITO.treino.cara.e || 'x'] } pref('personal', 'firme'); poeNivel(); return o }); ok(new Set(Object.values(n).map(x => x[0])).size === 3 && !/Sem enrolação/.test(n.calmo[1] + n.durao[1]), 'personal calmo, firme e durão falam diferente', Object.values(n).map(x => x[0]));
      const e = await p.evaluate(() => { const o = []; for (const q of plansNow()) for (const x of q[2]) { const id = Array.isArray(x) ? x[0] : x; const z = exGesto(id); if (z && !(z.familia_ in CP)) o.push(id) } return o }); ok(!e.length, 'só mostra o movimento que ele faz certo', e.join());
      const i = await p.evaluate(async () => { exInfo('Barbell_Squat'); await new Promise(r => setTimeout(r, 900)); const c = document.querySelector('.zmostra canvas'); return [c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v), document.querySelector('.zmostra p').textContent.length > 20] }); if (pasta) await p.screenshot({ path: pasta + '/exinfo.png' }); ok(i[0] && i[1], 'na explicação ele aparece e dá a dica', i);
      const s = await p.evaluate(async () => { const o = {}; for (const k of ['wahoo', 'resmunga', 'macaco']) { const a = await VOZ.grava(k, 22050); let m = 0; for (const x of a) m = Math.max(m, Math.abs(x)); o[k] = +m.toFixed(2) } VOZ.efeito('passo'); return { ...o, tipos: [...new Set(GRAOS.map(g => g[0]))].join('') } }); ok(s.wahoo > .05 && s.resmunga > .05 && /h/.test(s.tipos) && /p/.test(s.tipos), 'gravações novas tocam', s); await p.close()
    }
  };
  const FEST = g => /d_volta|chegada|pulos/.test(g[0]) && g[1] !== g[0] && g[2] === 'nivel';
  await Promise.all(Object.entries(partes).map(([n, f]) => f().catch(e => ok(false, n, String(e).slice(0, 300)))));
  ok(!erros.length, 'sem erro na página', erros.join('\n').slice(0, 900)); await b.close(); process.exit(falhas ? 1 : 0)
})();
