// Testes antes de cada atualização: node tests/test.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.route(/^https:/, r => r.request().url().includes('generativelanguage')
    ? r.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'},
        body: JSON.stringify({candidates: [{content: {parts: [{text: JSON.stringify([{n: 'Arroz', g: 100, k: 128, p: 3}])}]}}]})})
    : r.abort());
  await p.addInitScript(() => {
    let secret = 'chave';
    window.Android = {speak() {}, update() {}, remindersOn: () => false, reminders() {}, widget() {}, steps() {}, shared: () => '', keepOn() {},
      runState: () => '{"on":false}', creatine: () => '{"on":true,"h":9,"m":0,"taken":false}', creatineSet() {}, creatineTook() {}, creatineTest() {},
      booted() { window.BOOTED = true; }, canRollback: () => true, rollback() {}, secretGet: () => secret, secretSet(v) { secret = v; return true; },
      backupState: () => '{"on":true,"last":"","error":""}', backupWrite(j) { window.BACKUP = j; }, backupChoose() {}, mascot(m) { window.MOOD = m; }};
  });
  await p.goto('file://' + path.join(__dirname, '..', 'app.html'));
  await p.waitForTimeout(900);
  ok(await p.evaluate(() => window.BOOTED), 'o app abre e avisa que abriu');
  await p.fill('#text', 'arroz');
  await p.click('#say button');
  await p.waitForSelector('dialog [data-g]');
  ok(await p.locator('#meals .item').count() === 0, 'a IA não salva sem confirmação');
  await p.fill('dialog [data-g="0"]', '200');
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
    const pet = document.querySelector('#streak .pet');
    let empty = 0, frames = 0, on = true;
    const look = () => {
      const drawn = [...pet.querySelectorAll('.layer')].some(l => l.style.visibility !== 'hidden' && [...l.querySelectorAll('path')].some(x => x.getBoundingClientRect().width > 1));
      frames++; if (!drawn) empty++;
      if (on) requestAnimationFrame(look);
    };
    for (const name of Object.keys(ANIM)) { // fim da volta de cada animação
      if (name === 'festa' || name === 'fogo') continue;
      const a = anim(pet, name); await new Promise(r => setTimeout(r, 60));
      a.goToAndStop(a.totalFrames - .3, true); // ponto em que o desenho sumia
      if (![...pet.querySelectorAll('path')].some(x => x.getBoundingClientRect().width > 1)) empty++;
      a.goToAndPlay(a.totalFrames - 12, true); if (name === 'macaco') look();
      await new Promise(r => setTimeout(r, 500));
    }
    for (let i = 0; i < 8; i++) { tapPet(); await new Promise(r => setTimeout(r, 150)); }
    on = false;
    return {empty, frames};
  });
  ok(blank.frames > 60 && blank.empty === 0, `macaco não pisca (${blank.empty} de ${blank.frames} quadros vazios)`);
  for (const t of ['treino', 'hist', 'meta']) await p.click('#t-' + t);
  await p.click('#t-treino');
  ok(await p.locator('#treinoBody .plan').count() >= 3, 'os três treinos aparecem');
  await p.click('#treinoBody >> text=Segunda');
  ok(await p.locator('.set').count() === 21, 'treino de segunda tem 21 séries');
  await p.click('#t-hist');
  ok((await p.textContent('#report')).includes('Relatório'), 'relatório semanal aparece');
  ok(errors.length === 0, 'sem erros de JavaScript ' + errors.join(' | '));
  await b.close();
  process.exit(fails ? 1 : 0);
})();
