// Testes antes de cada atualização: node tests/test.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.stack));
  await p.route(/^https:/, r => r.request().url().includes('generativelanguage')
    ? r.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'},
        body: JSON.stringify({candidates: [{content: {parts: [{text: JSON.stringify([{n: 'Arroz', g: 100, k: 128, p: 3}])}]}}]})})
    : r.abort());
  await p.addInitScript(() => {
    let secret = 'chave';
    window.Android = {speak() {}, update() {}, remindersOn: () => false, reminders() {}, widget() {}, steps() {}, shared: () => '', keepOn() {},
      runState: () => '{"on":false}', creatine: () => '{"on":true,"h":9,"m":0,"taken":false}', creatineSet() {}, creatineTook() {}, creatineTest() {},
      booted() { window.BOOTED = true; }, canRollback: () => true, rollback() {}, secretGet: () => secret, secretSet(v) { secret = v; return true; },
      backupState: () => '{"on":true,"last":"","error":""}', backupWrite(j) { window.BACKUP = j; }, backupChoose() {}, mascot(m) { window.MOOD = m; },
      rest(s) { window.REST = s; }, runPlan(j) { window.PLAN = JSON.parse(j); }, runStart() {}, runVoice() {}, runVoiceOn: () => true, say(t) { window.SAID = t; }, listen() {},
      healthState: () => 'ligado', healthSync() {}};
  });
  await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')];localStorage.setItem('montou','0')/* fica no treino padrão */}catch{}});await p.goto('file://' + path.join(__dirname, '..', 'app.html'));
  await p.waitForTimeout(900);
  ok(await p.evaluate(() => window.BOOTED), 'o app abre e avisa que abriu');
  ok(await p.evaluate(() => !!$('quick') && !!$('report') && !$('solid').hidden), 'todas as partes carregam ao abrir');
  await p.fill('#text', 'arroz');
  await p.click('#send');
  await p.waitForFunction(() => day(todayK()).items.length === 1 && !$('toast').hidden);
  ok((await p.textContent('#toast')).includes('Desfazer'), 'digitou, registrou: dá para desfazer ou ajustar');
  await p.click('#toast >> text=Ajustar');
  for (let i = 0; i < 4; i++) await p.click('dialog .passo >> text=+');
  await p.click('dialog .primary');
  ok((await p.textContent('#meals')).includes('256 kcal'), 'peso corrigido recalcula as calorias');
  if (await p.locator('#party').count()) await p.click('#party button');
  ok(await p.evaluate(() => window.MOOD === 'feliz'), 'macaco feliz depois de registrar');
  await p.waitForTimeout(3500);
  ok(await p.evaluate(() => (window.BACKUP || '').includes('Arroz')), 'backup automático grava');
  ok(!(await p.evaluate(() => window.BACKUP || '')).includes('chave'), 'backup não leva a chave');
  const s = await p.evaluate(() => {
    const at = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return iso(d); };
    for (const k of Object.keys(data)) if (/^\d/.test(k)) delete data[k];
    for (let n = 0; n <= 9; n++) if (n !== 2) data[at(n)] = {items: [{n: 'x', k: 1, p: 1}]};
    return streakInfo();
  });
  ok(s.n === 9, 'um protetor salva um dia perdido depois de 7 seguidos (' + s.n + ')');
  const blank = await p.evaluate(async () => {
    const pet = document.querySelector('#zeca .pet');
    let empty = 0, frames = 0, on = true;
    const look = () => {
      const drawn = [...pet.querySelectorAll('.layer')].some(l => getComputedStyle(l).visibility !== 'hidden' && ([...l.querySelectorAll('path')].some(x => x.getBoundingClientRect().width > 1) || (l.querySelector('canvas.fogo')?.width > 1 && (l.puppetOk ??= 1) && !!pet.puppet?.fig?.s)));
      frames++; if (!drawn) empty++;
      if (on) requestAnimationFrame(look);
    };
    look();
    for (const name of ['macaco', 'gorila', 'orango', 'boca', 'macaco']) { anim(pet, name); await new Promise(r => setTimeout(r, 300)); }
    for (const id of ['estrelinha', 'mortal', 'morder']) { pet.puppet.play(id); await new Promise(r => setTimeout(r, 1900)); }
    for (let i = 0; i < 8; i++) { tapPet(); await new Promise(r => setTimeout(r, 150)); }
    on = false;
    return {empty, frames};
  });
  ok(blank.frames > 60 && blank.empty === 0, `macaco não pisca (${blank.empty} de ${blank.frames} quadros vazios)`);
  await p.waitForFunction(() => !eating); await p.evaluate(() => $('party')?.remove());
  for (const t of ['treino', 'hist', 'meta']) await p.click('#t-' + t);
  await p.click('#t-treino');
  ok(await p.locator('#treinoBody .plan').count() >= 3, 'os três treinos aparecem');
  await p.evaluate(() => document.querySelectorAll('#treinoBody details').forEach(d => d.open = true)); await p.click('#treinoBody .plan >> text=Segunda');
  ok(await p.locator('.pts i').count() === 21, 'treino de segunda tem 21 séries');
  await p.click('#t-hist');
  ok((await p.textContent('#report')).includes('Relatório'), 'relatório semanal aparece');
  /* ---- as 20 ideias ---- */
  const r = await p.evaluate(() => {
    const out = {}, at = n => dayAt(n), clean = () => { for (const k of Object.keys(data)) delete data[k]; save('metas', {k: 2000, p: 150, w: 2500}); };
    const food = (k, pr, meal) => ({n: 'Arroz, cozido', g: 100, k, p: pr, c: 0, l: 0, meal});
    clean();
    const dishes = rankDishes('janta', {k: 700, p: 50});
    out.dishes = dishes.length > 1 && dishes.every(d => d.k <= 700 && d.p > 15);
    out.none = rankDishes('janta', {k: 50, p: 50}).length === 0;
    save(at(-1), {items: [food(2600, 100, 'janta')]});
    copyItems(day(at(-1)).items); out.repeat = total(day(at(0)), 'k') === 2600;
    save(at(0), {items: []});
    const e = excess(); out.excess = e.over === 600; compensate(e);
    out.cut = [goals(at(1)).k, goals(at(3)).k, goals(at(4)).k].join(); out.once = excess() === null;
    clean();
    // come 2000 kcal e perde 0,5 kg por semana: gasto real de 2550
    for (let n = 1; n <= 28; n++) data[at(-n)] = {items: [food(2000, 100, 'almoco')]};
    save('corpo', {log: [28, 21, 14, 7, 0].map((n, i) => ({d: at(-n), peso: 80 - i * .5}))});
    const b = realBurn(); out.burn = b.burn; saveXt(x => { x.goalKg = 75; x.auto = true; });
    out.forecast = forecast(b).includes('6 semanas') ; autoGoal(); out.goal = goals().base; autoGoal(); out.goalOnce = goals().base;
    // sono
    data.treino = {plans: [], runs: [], logs: []}; const sl = {};
    for (let i = 0; i < 6; i++) { data.treino.logs.push({d: at(-i * 2), name: 'A', min: 50, ex: [{id: 'Barbell_Squat', sets: [{kg: i % 2 ? 80 : 100, reps: 10}]}]}); sl[at(-i * 2)] = i % 2 ? 5 : 8; }
    saveXt(x => { x.sleep = sl; }); out.sleep = sleepEffect();
    // cargas travadas e semana leve
    const ids = ['Barbell_Squat', 'Leg_Press', 'Butterfly'];
    data.treino.logs = [21, 14, 7].map(n => ({d: at(-n), name: 'A', min: 50, ex: ids.map(id => ({id, sets: [1, 2, 3].map(() => ({kg: 50, reps: 8}))}))}));
    out.stalled = stalled(); saveXt(x => { x.leveAte = at(6); }); out.light = newEx(['Leg_Press', 12]).sets[0].kg; saveXt(x => { x.leveAte = ''; });
    out.run = RUN5K.length === 24 && RUN5K.every(w => runPhases(w).reduce((a, q) => a + q[0], 0) < 3600);
    // relógio
    onHealth({steps: {[at(0)]: 7000}, sleep: {[at(-1)]: 7.26}, weight: [{d: at(-3), kg: 78.4}, {d: '<b>', kg: 80}]});
    out.health = [day(at(0)).steps, xt().sleep[at(-1)], data.corpo.log.filter(w => w.d === at(-3))[0]?.peso, data.corpo.log.length].join();
    // missões e loja
    const before = progress().bananas; saveXt(x => { x.bonus = 40; }); out.bonus = progress().bananas - before;
    out.missions = missions().length >= 3;
    return out;
  });
  ok(r.dishes && r.none, 'pratos cabem nas calorias que faltam');
  ok(r.repeat, 'repetir um dia copia os alimentos');
  ok(r.excess && r.cut === '1800,1800,2000' && r.once, 'exagero de 600 kcal vira 3 dias de 200 a menos (' + r.cut + ')');
  ok(r.burn === 2550 && r.forecast, 'gasto real e previsão de peso (' + r.burn + ')');
  ok(r.goal === 2050 && r.goalOnce === 2050, 'meta automática muda uma vez por semana (' + r.goal + ')');
  ok(/2\d% a mais/.test(r.sleep), 'sono comparado ao treino: ' + r.sleep);
  ok(r.stalled === 3 && r.light === 30, 'cargas travadas e semana leve');
  ok(r.run, 'plano de 5 km tem 24 corridas de menos de 1 h');
  ok(r.health === '7000,7.3,78.4,6', 'dados do relógio entram e lixo é ignorado (' + r.health + ')');
  ok(r.bonus === 40 && r.missions, 'missões e bananas');
  await p.evaluate(() => { $('party')?.remove(); show('hoje'); chat(); });
  await p.unroute(/^https:/);
  await p.route(/^https:/, q => q.request().url().includes('generativelanguage')
    ? q.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'}, body: JSON.stringify({candidates: [{content: {parts: [{text: '{"fala":"Pode sim! 🍕","itens":[{"n":"Pizza","g":100,"k":270,"p":11}]}'}]}}]})}) : q.abort());
  await p.evaluate(() => { const f = VOZ.fala; VOZ.fala = (t, ...a) => { window.SAID = t; return f(t, ...a); }; });
  await p.fill('#talkI', 'comi uma fatia de pizza'); await p.click('#talkF button');
  await p.waitForSelector('text=Registrar o que comi');
  ok(await p.evaluate(() => window.SAID.trim() === 'Pode sim!'), 'macaco responde com a voz dele');
  ok(await p.evaluate(() => { self.zDiz('um comentário solto'); return window.SAID.trim() === 'Pode sim!'; }), 'comentário solto não fala por cima da conversa');
  await p.click('text=Registrar o que comi'); ok(await p.locator('dialog [data-g]').count() === 1, 'comida contada na conversa pede confirmação');
  await p.click('dialog button[type=button]');
  await p.evaluate(() => shop()); await p.click('#studio .chips >> text=' + await p.evaluate(() => KINDS.scene)); await p.click('#studio .opts >> text=Praia'); await p.click('#studio >> text=Pronto');
  await p.waitForTimeout(400);
  ok(await p.evaluate(() => !!$('ceu').dataset.k), 'cenário aparece no céu');
  await p.evaluate(() => { show('treino'); sub = 'musc'; startSession('T', [['Leg_Press', 10]]); });
  await p.evaluate(() => $('party')?.remove());
  await p.click('.marcaS'); ok(await p.evaluate(() => window.REST === restFor(session().ex[0], session().ex[0].sets[0])), 'descanso vai para a notificação');
  await p.click('text=Trocar'); await p.locator('dialog .plan').first().click();
  ok(await p.evaluate(() => session().ex[0].id !== 'Leg_Press' && exById(session().ex[0].id)[2] === 'Quadríceps'), 'troca por exercício do mesmo músculo');
  ok(await p.evaluate(() => document.querySelectorAll('nav .ic').length === 5 && document.querySelector('#top #logo').offsetWidth === 0 && document.fonts.check('800 16px Nunito')), 'logo, ícones e fonte carregam sem internet');
  ok(errors.length === 0, 'sem erros de JavaScript ' + errors.join(' | '));
  await b.close();
  process.exit(fails ? 1 : 0);
})();
