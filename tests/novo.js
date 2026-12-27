// Testes das novidades do Zeca: node tests/novo.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.stack));
  await p.route(/^https:/, r => r.abort());
  await p.addInitScript(() => {
    let water = {}, taken = [];
    window.GIVE = (w, t) => { water = w; taken = t; };
    window.Android = {speak() {}, update() {}, remindersOn: () => false, reminders() {}, steps() {}, shared: () => '', keepOn() {}, runState: () => '{"on":false}',
      creatine: () => '{"on":true,"h":9,"m":0,"taken":false}', booted() {}, canRollback: () => false, secretGet: () => '', secretSet: () => true, backupState: () => '{"on":false}', backupWrite() {}, mascot() {},
      rest() {}, runPlan() {}, runStart() {}, runVoice() {}, runVoiceOn: () => true, say() {}, listen() {}, healthState: () => 'velho',
      panel(j) { window.PANEL = JSON.parse(j); }, slots(j) { window.SLOTS = JSON.parse(j); }, slotsDone(d, j) { window.DONE = JSON.parse(j); }, notifyAsk() {}, workout(j) { window.LIVE = j; }, ghost(j) { window.GHOST = JSON.parse(j); }, shareImage() {},
      pending() { const o = {day: iso(new Date()), water, taken}; water = {}; taken = []; return JSON.stringify(o); }};
  });
  await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.join(__dirname, '..', 'app.html'));
  await p.waitForTimeout(700);
  const r = await p.evaluate(async () => {
    const o = {}, wait = n => new Promise(r => setTimeout(r, n)), at = dayAt;
    const clean = () => { for (const k of Object.keys(data)) delete data[k]; data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))}; };
    const food = (k, pr, meal, t) => ({n: 'Arroz', g: 100, k, p: pr, c: 0, l: 0, meal, ...(t ? {t} : {})});
    clean();
    // nutrientes: tabela, quantidade e peso corrigido
    const rice = search('arroz tipo 1 cozido', 1)[0]; addItems([scale(rice, 200)]);
    const it = day(at(0)).items[0]; o.nut = it.fi === r1(rice[5] * 2) && it.na === r1(rice[6] * 2);
    copyItems([it]); o.copy = day(at(0)).items[1].fi === it.fi;
    o.old = nut({fi: null, na: undefined}).fi === undefined && nutCard({items: [food(1, 1, 'cafe')]}).includes('Soma parcial');
    o.share = mealGoal('almoco', at(0)) === 700;
    // reserva: o que sai dos dias é igual ao que entra no dia
    clean(); render(); const f = planFeast(at(4), 800); o.feast = [f.sum, Object.values(f.cuts).join('+')].join();
    data.metas.k = 1550; const low = planFeast(at(4), 800); o.low = low.sum === 200 && Object.values(low.cuts).every(c => c === 50); data.metas.k = 2000;
    saveXt(x => { x.guard = {[at(0)]: -200, [at(4)]: 800}; x.feast = {d: at(4), k: 800}; }); o.goal = goals(at(0)).k === 1800 && goals(at(4)).k === 2800 && !$('feastBox').hidden;
    compensate({k: at(-1), over: 600}); o.cap = [1, 2, 3].every(n => goals(at(n)).k >= 1800); cancelFeast(); o.cancel = goals(at(4)).k === 2000;
    // delivery
    addSpend(49.9, 'Pizza'); o.spend = $('gastoBox').textContent.includes('49,90');
    // 1RM e carga sugerida
    o.rm = rm1([{kg: 100, reps: 1}]) === 100 && rm1([{kg: 90, reps: 10}]) === 120 && rm1([{kg: 50, reps: 30}]) === 0;
    const log = (e, dor) => { data.treino = {plans: [], runs: [], logs: [{d: at(-3), name: 'A', min: 50, ex: [{id: 'Leg_Press', ...(dor ? {dor} : {}), sets: [1, 2, 3].map(() => ({kg: 100, reps: 10, ...(e ? {e} : {})}))}]}]}; return newEx(['Leg_Press', 10]).sets[0].kg; };
    o.load = [log(0), log(3), log(1), log(0, 1), log(0, 2)].join();
    // fantasma: km 1 em 6 min, km 2 em 5 min, 500 m finais em 3 min
    const g = {m: 2500, ms: 840000, splits: [360000, 300000]};
    o.ghost = [timeAt(g, 1000), timeAt(g, 1500), distAt(g, 510000), distAt(g, 9e9), timeAt({m: 1000, ms: 300000}, 500)].join();
    // cafeína: 80 mg cinco horas antes de dormir viram 40
    o.caff = Math.round(caffLeft([{t: 1080, mg: 80}], 1380)) === 40 && caffLeft([{t: 1400, mg: 80}], 1380) === 0;
    // horários aprendidos, só com registro feito no próprio dia
    clean(); const time = (n, h, m) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(h, m, 0, 0); return d.getTime(); };
    for (let n = 1; n <= 5; n++) data[at(-n)] = {items: [food(300, 20, 'cafe', time(n, 7, 30 + n)), food(300, 20, 'janta', time(n - 1, 0, 5))]};
    const l = learned(); o.learn = [hm(l.cafe), l.janta === undefined].join();
    data[at(0)] = {items: [food(300, 20, 'cafe', Date.now())]}; saveXt(x => { x.supl = [{id: 's1', n: 'Ômega 3', h: '21:30'}]; });
    o.slots = SLOTS.find(s => s.id === 'cafe').t === 465 && SLOTS.find(s => s.id === 's1').sempre && DONE.includes('cafe');
    // botões do widget
    GIVE({[at(0)]: 500, lixo: 9}, ['s1', 'x']); takePending(); takePending(); o.pend = [day(at(0)).water, xt().suplOk[at(0)].join(), PANEL.ml].join();
    // chefão: dano, prêmio uma vez só
    clean(); const mon = mondayOf(at(-7)); for (const k of daysFrom(mon, 7)) data[k] = {water: 2500, items: [food(1900, 150, 'almoco')]};
    data.treino = {plans: [], runs: [], logs: [0, 2, 4].map(i => ({d: daysFrom(mon, 7)[i], name: 'A', min: 50, ex: []}))};
    o.boss = bossOf(mon).dmg; for (const k of daysFrom(mon, 7)) data[k].items = [food(300, 10, 'almoco')]; o.starve = bossOf(mon).dmg === 95;
    // humor
    clean(); render(); o.ask = !$('moodBox').hidden; $('moodBox').querySelectorAll('button')[3].click(); $('moodBox').querySelectorAll('button')[4].click(); o.mood = JSON.stringify(xt().mood[at(0)]) + $('moodBox').hidden;
    saveXt(x => { x.mood = {}; x.sleep = {}; for (let n = 0; n < 10; n++) { x.mood[at(-n)] = n % 2 ? {h: 4, e: 4} : {h: 2, e: 2}; x.sleep[at(-n)] = n % 2 ? 8 : 5; } }); o.moodFx = moodEffect();
    // medalhas e evolução: contam uma vez
    clean(); data.extra = {fase: 0}; ZecaVida.esquece(); for (let n = 0; n < 34; n++) data[at(-n)] = {water: 2500, items: [food(1900, 150, 'almoco')]};
    data.treino = {...tr(), logs: [...Array(24)].map((_, i) => ({d: at(-2 * (24 - i)), ex: []}))};
    render(); await wait(80); const n1 = Object.keys(xt().medals).length, b1 = xt().bonus; o.party = !!$('party'); render(); await wait(60); o.medals = n1 >= 5 && b1 === n1 * 3 && xt().bonus === b1 && xt().fase === evo().fase; $('party')?.remove();
    o.img = (await recapImage(at(0).slice(0, 7), true)).length > 50000;
    return o;
  });
  ok(r.nut && r.copy && r.old, 'fibra, sódio e açúcar acompanham o alimento');
  ok(r.share, 'meta por refeição');
  ok(r.feast === '800,200+200+200+200' && r.goal && r.cancel, 'reserva para o dia especial fecha a conta (' + r.feast + ')');
  ok(r.low && r.cap, 'reserva nunca passa do limite seguro');
  ok(r.spend, 'gasto com delivery'); ok(r.rm, '1RM estimado');
  ok(r.load === '105,100,105,90,70', 'carga sugerida ouve esforço e dor (' + r.load + ')');
  ok(r.ghost === '360000,510000,1500,2500,150000', 'corrida contra o melhor tempo (' + r.ghost + ')');
  ok(r.caff, 'cafeína que sobra na hora de dormir');
  ok(r.learn === '07:45,true' && r.slots, 'lembretes aprendem os horários (' + r.learn + ')');
  ok(r.pend === '500,s1,500', 'botões do widget entram uma vez só (' + r.pend + ')');
  ok(r.boss === 235 && r.starve, 'chefão perde vida com metas e não com jejum (' + r.boss + ')');
  ok(r.ask && r.mood === '{"h":4,"e":5}true' && /melhor com 7 h/.test(r.moodFx), 'humor e energia: ' + r.moodFx);
  ok(r.medals && r.party, 'medalhas e evolução contam uma vez'); ok(r.img, 'retrospectiva gera a imagem');
  await p.evaluate(() => { show('treino'); sub = 'musc'; startSession('T', [['Leg_Press', 10]]); });
  ok(await p.evaluate(() => JSON.parse(LIVE).x.startsWith('Série 1 de 3')), 'série atual vai para a tela bloqueada');
  ok(await p.locator('.eff:visible').count() === 0, 'pergunta de uma série feita só aparece quando falta responder');
  await p.click('.trio >> text=Difícil'); await p.click('text=Doeu?');
  ok(await p.evaluate(() => session().ex[0].sets[0].e === 3 && session().ex[0].dor === 1 && JSON.parse(LIVE).x.startsWith('Série 2 de 3')), 'esforço e dor são guardados');
  await p.click('text=Finalizar treino');
  ok(await p.evaluate(() => tr().logs.at(-1).ex[0].dor === 1 && tr().logs.at(-1).ex[0].sets[0].e === 3 && LIVE === ''), 'treino salvo e aviso da tela bloqueada some');
  // APK antigo sem as funções novas continua abrindo
  const q = await b.newPage(); q.on('pageerror', e => errors.push('antigo: ' + e.message)); await q.route(/^https:/, x => x.abort());
  await q.addInitScript(() => { window.Android = {widget() { window.W = 1; }, booted() { window.B = 1; }, shared: () => '', remindersOn: () => false, reminders() {}, steps() {}, secretGet: () => '', backupState: () => '{"on":false}', canRollback: () => false, creatine: () => '{"on":false,"h":9,"m":0}', runState: () => '{"on":false}', runStart() {}}; });
  await q.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await q.goto('file://' + path.join(__dirname, '..', 'app.html')); await q.waitForTimeout(600);
  ok(await q.evaluate(() => window.W && window.B && !!$('feastBox')), 'abre também no APK antigo');
  ok(errors.length === 0, 'sem erros de JavaScript ' + errors.join(' | '));
  await b.close(); process.exit(fails ? 1 : 0);
})();
