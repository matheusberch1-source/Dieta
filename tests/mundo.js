// Testes da versão 24: node tests/mundo.js 1 e node tests/mundo.js 2 (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
const part = process.argv[2] || '12';
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}), errors = [];
  p.on('pageerror', e => errors.push(e.stack));
  await p.route(/^https:/, r => r.abort());
  await p.addInitScript(() => { const L = self.LOG = []; self.Android = new Proxy({look: (n, b) => L.push([n, b.length]), lookDone: () => { L.push(['pronto']); return true; }, stickers: (n, t, j) => { self.PACK = {n, t, l: JSON.parse(j)}; return ''; }, wake: () => JSON.stringify(self.WK || {on: false, h: 6, m: 30, w: 62, next: ''}), wakeSet: (on, h, m, w, s) => { self.WK = {on, h, m, w, next: on ? 'segunda-feira, 06:30' : ''}; self.SAY = JSON.parse(s); }, wakeTest() {}, slots: s => self.SLOTS = JSON.parse(s), slotsDone() {}, notifyAsk() {}, hush() {}, say() {}, creatine: () => '{"on":false,"h":9,"m":0,"taken":false}', shareImage: s => self.SHARED = s}, {get: (t, k) => t[k], has: (t, k) => k in t}); });
  await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.waitForTimeout(700);
  const wait = n => p.waitForTimeout(n), $e = (f, a) => p.evaluate(f, a), close = () => $e(() => { if ($('dlg').open) $('dlg').close(); $('party')?.remove(); });
  await $e(() => { ready = true; data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {bonus: 300, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))}; pref('festa', todayK()); pref('data', party_()?.id + todayK()); pref('vista', 99); render(); self.afterReady(); });
  await wait(400); await close();
  if (part.includes('1')) {
  // anilhas
  ok(await $e(() => loadBar(100).out.join() === '25,15' && loadBar(62.5).out.join() === '20,1.25' && loadBar(61).rest === 1 && loadBar(15).low && loadBar(100, 20, [20, 10]).out.join() === '20,20'), 'anilhas de cada lado');
  await $e(() => platesBox(80)); ok(await $e(() => $('anTxt').textContent.includes('1× 25 + 1× 5') && $('anBar').querySelectorAll('i').length === 2), 'tela das anilhas'); await close();
  // treino
  await $e(() => { const L = (d, ids) => ({d: dayAt(d), h: 1, name: 'x', min: 50, ex: ids.map(id => ({id, sets: [1, 2, 3].map(() => ({kg: 50, reps: 8, e: 2}))}))}); save('treino', {plans: [], logs: [L(-60, ['Barbell_Squat']), ...[-9, -7, -5, -2].map(d => L(d, ['Barbell_Bench_Press_-_Medium_Grip', 'Barbell_Curl', 'Seated_Cable_Rows']))], runs: [{d: todayK(), tipo: 'Esteira', m: 9000, ms: 3e6, kcal: 500, splits: []}]}); });
  ok(await $e(() => { const n = muscleSets(); return n.Peito === 6 && n['Tríceps'] === 3 && n['Bíceps'] === 9 && n.Panturrilha === 0; }), 'séries por músculo, compostos contam meia');
  ok(await $e(() => { const l = renewIdeas(), now = plansNow(); return l.length >= 6 && l.every(o => o.to !== o.from && exById(o.to)[2] === exById(o.from)[2] ) && new Set(l.map(o => o.to)).size === l.length && weeksOnPlan() === 8; }), 'renovar sugere trocas do mesmo músculo após 8 semanas');
  await $e(() => { show('treino'); sub = 'musc'; renderTreino(); }); ok(await $e(() => $('treinoBody').textContent.includes('Hora de renovar') && $('treinoBody').textContent.includes('Pronto para treinar')), 'cartões na aba Treino');
  await $e(() => { renewBox(); [...$('dlg').querySelectorAll('button')].find(b => b.textContent.includes('Trocar os')).click(); });
  ok(await $e(() => plansNow().flat(2).join() !== PLANS.flat(2).join() && plansNow()[0][2][0][0] === 'Barbell_Squat' && weeksOnPlan() === 0 && !$('treinoBody').textContent.includes('Hora de renovar')), 'troca vale no treino e mantém os principais');
  ok(await $e(() => { saveXt(x => { x.sleep[todayK()] = 8; x.corpo = {d: todayK(), v: 0}; }); const a = readyScore().s; saveXt(x => { x.sleep[todayK()] = 4; x.corpo.v = 2; }); const b = readyScore(); return a >= 90 && b.s < 40 && /profissional/.test(b.tip); }), 'nota do dia muda com sono e dor');
  await $e(() => { saveXt(x => { x.kmMeta = 30; }); sub = 'run'; renderTreino(); }); await wait(400);
  ok(await $e(() => $('kmMes').textContent.includes('9,0 de 30 km') && $('kmMes').querySelector('.feito').style.width === '30%'), 'meta de km do mês');
  // comida
  const day0 = () => $e(() => { data[todayK()] = {water: 0, items: [{id: 'a', n: 'Arroz, tipo 1, cozido', g: 100, k: 128, p: 2.5, c: 28, l: .2, fi: 1.6, na: 1, meal: 'almoco', t: 1}, {id: 'b', n: 'Ovo, de galinha, inteiro, cozido', g: 50, k: 73, p: 6.5, c: .3, l: 4.8, meal: 'almoco', t: 2}]}; render(); });
  await day0(); await $e(() => understand('Troca o arroz por 200 gramas'));
  ok(await $e(() => { const i = day(todayK()).items[0]; return i.g === 200 && i.k === 256 && i.fi === 3.2; }), 'corrigir falando: novo peso');
  await $e(() => $('toast').querySelector('button').click()); ok(await $e(() => day(todayK()).items[0].g === 100), 'desfazer a correção');
  await $e(() => understand('tira o ovo')); ok(await $e(() => day(todayK()).items.length === 1), 'corrigir falando: tirar');
  await $e(() => understand('trocar arroz por batata doce cozida')); ok(await $e(() => { const i = day(todayK()).items[0]; return /Batata/.test(i.n) && i.g === 100 && i.meal === 'almoco'; }), 'corrigir falando: trocar o alimento');
  ok(await $e(() => { const l = [{id: 1, n: 'Ovo cozido', g: 50}]; return parseFix('troca o ovo por 3', l).g === 150 && parseFix('comi 2 ovos', l) === null && parseFix('tira a pizza', l).op === 'nada'; }), 'frases normais não viram correção');
  await day0(); await $e(() => understand('E se eu comer 200 g de frango?')); await wait(100);
  ok(await $e(() => $('dlg').open && $('dlg').textContent.includes('Nada foi registrado') && $('dlg').textContent.includes('Cabe') && day(todayK()).items.length === 2), 'simular não registra'); await close();
  ok(await $e(() => { const good = mealScore([{n: 'a', k: 500, p: 45, fi: 9, na: 500}]), bad = mealScore([{n: 'a', k: 500, p: 10, fi: 1, na: 1500}]), semDado = mealScore([{n: 'a', k: 500, p: 40}]); return good.n >= 8.5 && bad.n < 4 && semDado.fi === null && mealScore([{n: 'café', k: 5, p: 0}]) === null; }), 'nota do prato');
  ok(await $e(() => !!$('meals').querySelector('.notap')), 'nota aparece na refeição');
  await $e(() => { sample = {json: async () => [{n: 'Picanha', k: 3000, p: 90}, {n: 'Salada com frango', k: 400, p: 40, porque: 'cabe'}]}; self.pickImage = pickImage = async () => new Blob(); return menuPhoto(); });
  ok(await $e(() => { const t = $('dlg').textContent; return t.indexOf('Salada') >= 0 && t.indexOf('Salada') < t.indexOf('Picanha') && /passa [\d.]+ kcal/.test(t); }), 'cardápio mostra o que cabe'); await close(); await $e(() => { sample = null; });
  // progresso
  await $e(() => { for (let n = 1; n < 27; n++) data[dayAt(-n)] = {water: 2600, steps: 100, items: [{id: 'z' + n, n: 'Frango', g: 400, k: 1800, p: 150, meal: 'almoco', t: 1}]}; saveXt(x => { x.desafio = {id: 'agua', ini: dayAt(-26)}; }); });
  ok(await $e(() => challenge().won && challenge().ok === 26 && $('desafioBox').textContent.includes('Receber o prêmio') && $('desafioHoje').textContent.includes('26 de 25')), 'desafio de 30 dias conta os dias');
  const before = await $e(() => xt().bonus); await $e(() => [...$('desafioBox').querySelectorAll('button')].find(b => b.textContent.includes('Receber')).click());
  ok(await $e(b => xt().own.includes('golfinho') && xt().bonus >= b + 30 && !xt().desafio, before), 'prêmio do desafio');
  ok(await $e(() => { const s = weekStory(); return s.length >= 4 && !s.some(x => /NaN|undefined/.test(x[1])) && s.every(x => ZECA.some(z => z.id === x[0])) && !!s.focus; }), 'resumo da semana');
  await $e(() => weekBox()); await wait(200); for (let i = 0; i < 6; i++) await $e(() => [...document.querySelectorAll('#semana_ .primary')].at(-1)?.click()); ok(await $e(() => !$('semana_') && xt().foco?.t && !weekDue()), 'ver o resumo até o fim guarda o foco');
  }
  if (part.includes('2')) {
  await $e(() => { save('treino', {plans: [], logs: [-9, -7, -5, -2].map(d => ({d: dayAt(d), h: 1, name: 'x', min: 50, ex: [{id: 'Barbell_Curl', sets: [{kg: 20, reps: 8}]}]})), runs: [{d: todayK(), tipo: 'Esteira', m: 9000, ms: 3e6, kcal: 500, splits: []}]}); for (let n = 0; n < 9; n++) data[dayAt(-n)] = {water: 2600, items: [1, 2].map(i => ({id: 'z' + n + i, n: 'Salada', g: 100, k: 100, p: 2, meal: 'almoco', t: 1}))}; render(); });
  // mundo
  await $e(() => { saveXt(x => { x.horta = [{p: 'cenoura', d: dayAt(-5)}, null, null]; }); den('quintal'); }); await wait(500);
  ok(await $e(() => garden()[0].g === GROW && !!$('den').querySelector('.horta img')), 'horta cresce com água e fibra');
  await $e(() => gardenBox()); await $e(() => $('dlg').querySelector('.plan').click()); await wait(200); ok(await $e(() => xt().colhi.cenoura === 1 && !xt().horta[0]), 'colher'); await close();
  ok(await $e(() => kmTotal() === 9 && TRIPS.filter(t => kmTotal() >= t[0]).length === 2 && tricksOpen() === 1 && TRICKS().length === 12), 'viagens e truques seguem os treinos');
  for (const r of ['sala', 'piscina']) { await $e(r => den(r), r); await wait(350); ok(await $e(r => roomNow === r && $('den').querySelectorAll('.thing').length >= 3, r), 'cômodo ' + r); }
  await $e(() => { den('sala'); moveMode(true); }); await wait(200);
  const f = await p.locator('#den .bg img').first().boundingBox(); await p.mouse.move(f.x + 20, f.y + 20); await p.mouse.down(); await p.mouse.move(f.x + 100, f.y - 40, {steps: 5}); await p.mouse.up();
  ok(await $e(() => { const k = Object.keys(xt().pos || {})[0]; return k?.startsWith('sala:') && xt().pos[k][0] > 10 && roomNow === 'sala'; }), 'arrastar um móvel guarda o lugar'); await $e(() => moveMode(false));
  await $e(() => { const b = progress().bananas; paintBox(); [...$('dlg').querySelectorAll('button')].find(x => x.textContent.includes('Menta')).click(); self.GASTO = b - progress().bananas; }); ok(await $e(() => xt().parede.sala === 'menta' && GASTO === 6), 'pintar a parede custa bananas'); await close();
  await $e(() => { saveXt(x => { x.bicho = {id: 'gato', n: 'Mimi', dias: 0, d: ''}; }); drawDen(); }); await wait(200); await $e(() => $('den').querySelector('.bicho').click()); ok(await $e(() => xt().bicho.dias === 1), 'carinho no bichinho');
  await $e(() => closeDen());
  // cozinha: arrasta tudo para a panela e mexe
  await $e(() => cookBox(DISHES.find(d => d[0] === 'Arroz, feijão e frango'))); await wait(400);
  const pot = await p.locator('.panelao').boundingBox(), px = pot.x + pot.width / 2, py = pot.y + pot.height / 2;
  for (let i = 0; i < 8; i++) { const n = await $e(() => [...document.querySelectorAll('.ingred .thing')].findIndex(t => /Arroz|Feijão|Frango|Salada/.test(t.textContent))); if (n < 0) break; const q = await p.locator('.ingred .thing').nth(n).boundingBox(); await p.mouse.move(q.x + 20, q.y + 20); await p.mouse.down(); await p.mouse.move(px, py, {steps: 3}); await p.mouse.up(); await wait(40); }
  await p.mouse.move(px, py); await p.mouse.down(); for (let i = 0; i < 130; i++) await p.mouse.move(px + Math.cos(i / 2) * 45, py + Math.sin(i / 2) * 45); await p.mouse.up(); await wait(1600);
  ok(await $e(() => $('dlg').open && $('dlg').textContent.includes('Ficou pronto') && day(todayK()).items.length === 2), 'cozinhar a receita inteira'); await close();
  // jogos: a física sozinha
  ok(await $e(() => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, G = new Run(r); for (let i = 0; i < 3600 && !G.dead; i++) { if (G.obs.some(o => !o.off && o.k !== 'banana' && o.x - 82 < G.v * .24 && o.x > 82)) G.jump(); G.step(1 / 60); } const H = new Run(r); for (let i = 0; i < 6000 && !H.dead; i++) H.step(1 / 60); return !G.dead && G.score() > 200 && H.dead; }), 'corrida: dá para passar pulando e perde parado');
  ok(await $e(() => aimShot(0, 40, 100) === null && shotResult(aimShot(60, -200, 160), -.8) === 'gol' && shotResult({x: 0, y: .4}, .1) === 'defesa' && shotResult({x: 1.3, y: .4}, 0) === 'fora'), 'pênalti: gol, defesa e fora');
  ok(await $e(() => quizFoods().length >= 25 && [...Array(60)].every(() => { const q = quizAsk(), v = [q.a, q.b].map(f => f[q.key]); return v[q.win] > v[1 - q.win]; })), 'quiz: resposta certa pela tabela');
  ok(await $e(() => { const run = h => { const R = new Reel(h); let pull = true; for (let i = 0; i < 9000 && !R.end; i++) { if (R.ten > .75) pull = false; else if (R.ten < .35) pull = true; R.step(1 / 60, pull); } return R.end; }, bad = new Reel(5); for (let i = 0; i < 900 && !bad.end; i++) bad.step(1 / 60, true); return FISH.every(f => run(f[3]) === 'pegou') && bad.end === 'arrebentou'; }), 'pescaria: todo peixe pode ser pego, e puxar sem parar arrebenta');
  for (const g of ['runner', 'penalty', 'quiz', 'fishing']) { await $e(g => self[g](), g); await wait(350); ok(await $e(() => !!document.querySelector('body>.jogao') && onBack() && !document.querySelector('body>.jogao')), 'abre e fecha com voltar: ' + g); }
  await $e(() => penalty()); await wait(300); for (let i = 0; i < 5; i++) { const q = await p.locator('.bola').boundingBox(); await p.mouse.move(q.x + 40, q.y + 40); await p.mouse.down(); await p.mouse.move(q.x + 90, q.y - 120, {steps: 4}); await p.mouse.up(); await wait(1850); } ok(await $e(() => $('dlg').open && $('dlg').textContent.includes('Fim de jogo') && !!xt().jogos.penalti), 'pênalti: 5 chutes com o dedo'); await close();
  // fora do app
  await $e(() => { mem.set('visual', null); }); await p.waitForFunction(() => !lookBusy); await $e(() => { clearTimeout(lookTimer); LOG.length = 0; mem.set('visual', null); return sendLook(); }); ok(await $e(() => LOG.filter(l => l[1] > 800 && l[1] < 9e5).length === 27 && LOG.at(-1)[0] === 'pronto' && new Set(LOG.map(l => l[0])).size === 28), 'visual vai para o widget');
  await $e(() => { LOG.length = 0; return sendLook(); }); ok(await $e(() => !LOG.length), 'não reenvia sem mudança');
  await $e(() => stickerBox()); await p.waitForFunction(() => !document.querySelector('#figuras>.primary').disabled, null, {timeout: 60000}); await $e(() => document.querySelector('#figuras>.primary').click()); await wait(1500);
  ok(await $e(async () => { const im = async (t, s) => { const i = new Image(); i.src = `data:image/${t};base64,` + s; await i.decode(); return i; }; const a = await im('webp', PACK.l[0].w), t = await im('png', PACK.t); return PACK.l.length === 16 && PACK.l.every(s => s.w.length * .75 < 1e5 && s.e) && a.width === 512 && a.height === 512 && t.width === 96 && PACK.t.length * .75 < 5e4; }), 'figurinhas no formato do WhatsApp');
  await $e(() => onBack()); await $e(() => { show('meta'); [...$('wakeBox').querySelectorAll('button')].find(b => b.textContent.includes('Ligar')).click(); }); await wait(400);
  ok(await $e(() => WK.on && SAY.length === 5 && $('wakeBox').textContent.includes('segunda-feira')), 'despertador liga'); await $e(() => $('wakeBox').querySelector('.dias button').click()); await wait(350); ok(await $e(() => WK.w === 63), 'despertador: dias da semana');
  ok(await $e(() => SLOTS?.some(s => s.id === 'resumo' && s.w[0] === '0')), 'aviso do resumo no domingo');
  }
  await $e(() => { for (const t of TABS) { show(t[0]); } }); ok(await $e(() => !/NaN|undefined|\[object/.test(document.body.innerText)), 'sem textos quebrados');
  ok(!errors.length, 'sem erros de página ' + errors.slice(0, 3).join('\n'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
