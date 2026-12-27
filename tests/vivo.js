// Testes da versão 23 (Zeca vivo): node tests/vivo.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}), errors = [];
  p.on('pageerror', e => errors.push(e.stack));
  await p.route(/^https:/, r => r.abort());
  await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.waitForTimeout(700);
  const wait = n => p.waitForTimeout(n), $e = (f, a) => p.evaluate(f, a);
  await $e(() => { data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, bonus: 300, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))};
    data[todayK()] = {water: 2500, items: [{id: 'x1', n: 'Pizza', g: 100, k: 400, p: 30, meal: 'almoco', t: Date.now()}]}; pref('festa', todayK()); pref('data', party_()?.id + todayK()); render(); $('party')?.remove(); if ($('dlg').open) $('dlg').close(); show('hoje'); scrollTo(0, 0); });
  await wait(300);
  // tela inicial
  ok(await $e(() => $('comiBox').contains($('meals')) && $('maisHoje').contains($('missBox')) && !!$('streak').querySelector('.casa') && !$('streak').textContent.includes('Cantinho')), 'tela inicial limpa, com o resto recolhido');
  // arrastar entre abas, com toques de verdade
  const cdp = await p.context().newCDPSession(p), touch = (t, x, y) => cdp.send('Input.dispatchTouchEvent', {type: t, touchPoints: t === 'touchEnd' ? [] : [{x, y}]});
  const drag = async (x0, y0, x1, y1) => { await touch('touchStart', x0, y0); for (let i = 1; i <= 10; i++) { await touch('touchMove', x0 + (x1 - x0) * i / 10, y0 + (y1 - y0) * i / 10); await wait(12); } await touch('touchEnd'); await p.waitForFunction(() => !document.documentElement.classList.contains('arrasta'), null, {timeout: 5000}); await wait(450); };
  const tab = () => $e(() => TABS.filter(t => !$('v-' + t[0]).hidden).map(t => t[0]).join());
  await $e(() => { const c = document.createElement('style'); c.id = 'semZeca'; c.textContent = '#solto,#solto *,#zeca,#zeca *,.stage,.stage *{pointer-events:none!important}'; document.head.append(c); }); // o Zeca passeia: arrastar em cima dele é carinho
  const seq = []; const y = await $e(() => { const r = $('streak').querySelector('.status').getBoundingClientRect(); return r.top + 5; });
  await drag(330, y, 60, y); seq.push(await tab()); await drag(330, 400, 60, 410); seq.push(await tab()); await drag(60, 330, 330, 330); seq.push(await tab()); await drag(200, 600, 190, 300); seq.push(await tab()); await drag(200, 400, 160, 400); seq.push(await tab()); await drag(60, 400, 330, 400); seq.push(await tab()); await drag(60, y, 330, y); seq.push(await tab());
  ok(seq.join('>') === 'treino>fin>treino>treino>treino>hoje>hoje', 'arrastar troca de aba (' + seq.join('>') + ')');
  await $e(() => $('semZeca').remove());
  ok(await $e(() => TABS.every(t => !$('v-' + t[0]).style.transform && !$('v-' + t[0]).style.position) && $('t-hoje').getAttribute('aria-selected') === 'true'), 'abas voltam ao normal depois de arrastar');
  // tocar em cada parte, no ateliê
  await $e(() => { self.homePet = () => $('studio')?.querySelector('.pet')?.puppet; });
  await $e(() => { scrollTo(0, 0); studio(); homePet().fixo = [.6, .4, 0]; }); await wait(1500);
  const at = (x, y) => $e(([x, y]) => { const q = $('studio').querySelector('.pet'), l = q.puppet.root.getBoundingClientRect(), f = q.puppet.fig, m = f.medida(); return [l.left + (512 + x * m.h) / 1024 * l.width, l.top + (960 + f.pescY + y * m.h) / 1024 * l.height]; }, [x, y]);
  const zones = {nariz: [0, -228], olho: [-95, -270], boca: [16, -160], orelha: [-290, -230], carinho: [40, -455], barriga: [0, 110]}, got = [];
  for (const [z, c] of Object.entries(zones)) { await $e(() => { homePet().now && homePet().finish(); homePet().sp.x.v = homePet().sp.y.v = 0; }); await wait(700); const [x, y] = await at(...c); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); got.push(await $e(() => homePet().now?.group) === z ? '' : z + ':' + await $e(() => homePet().now?.id)); await wait(420); }
  ok(!got.join(''), 'cada parte do corpo reage de um jeito ' + got.join(' '));
  // carinho, colo e queda
  const path_ = async (pts, before) => { await p.mouse.move(...pts[0]); await p.mouse.down(); for (const q of pts.slice(1)) { await p.mouse.move(...q, {steps: 4}); await wait(15); } const r = before && await $e(before); await p.mouse.up(); return r; };
  const [hx, hy] = await at(40, -440), rub = [[hx, hy]]; for (let i = 0; i < 8; i++) rub.push([hx + (i % 2 ? -45 : 45), hy + i % 3]);
  ok(await path_(rub, () => homePet().hold_?.e === 'fecha' && homePet().aura.length > 0), 'cafuné fecha os olhos e solta corações');
  await wait(300); await $e(() => { homePet().now && homePet().finish(); }); await wait(800); const [bx, by] = await at(0, 110);
  ok(await path_([[bx, by], [bx, by - 60], [bx + 10, by - 170], [bx + 10, by - 200]], async () => { await new Promise(r => setTimeout(r, 250)); return homePet().held && homePet().sp.y.v < -150; }), 'dá para pegar no colo');
  await wait(1500); ok(await $e(() => !homePet().held && Math.abs(homePet().sp.y.v) < 12), 'ele cai e volta para o lugar');
  await $e(() => onBack());
  // voltar do Android
  ok(await $e(() => { animList(); const a = onBack() && !$('dlg').open; studio(); const c = onBack() && !$('studio'); const d = !$('t-zeca') && !$('den'); zecaBox(); const z = $('dlg').textContent; if (!/cenário/.test(z) || /Banho|Horta|Decorar/i.test(z)) return false; onBack(); show('meta'); const e = onBack() && !$('v-hoje').hidden; return a && c && d && e && onBack() === false; }), 'botão voltar fecha uma coisa de cada vez');
  const r = await $e(async () => {
    const o = {}, at = dayAt;
    // criador: tudo aplica sem erro e fica salvo
    o.n = optionCount(); studio('pelo'); const pet = $('studio').querySelector('.pet').puppet; let bad = [];
    for (const k of CREATE) for (const id of Object.keys(LOOK[k][1])) { saveXt(x => { x.look = {...x.look, [k]: id}; }); wear(); if (/undefined|NaN|"C"|"H"/.test(pet.root.outerHTML.replace(/data:[^"]+/g, ''))) bad.push(k + ':' + id); }
    for (const s of SHOP) { saveXt(x => { x.own.push(s[0]); x[s[4]] = s[0]; }); wear(); if (/undefined|NaN/.test(pet.root.outerHTML.replace(/data:[^"]+/g, ''))) bad.push(s[0]); const q = {hat: 'hat', face: 'face', neck: 'neck', back: 'back'}[s[4]];  }
    for (const [t] of TILES) { tile = t; } o.bad = bad.join(); o.dup = SHOP.length === new Set(SHOP.map(s => s[0])).size;
    saveXt(x => { x.look = {pelo: 'azul'}; x.hat = x.face = x.neck = x.back = x.shirt = x.scene = ''; }); wear(); o.fur = pet.root.style.getPropertyValue('--pelo') === '#4d8fe0'; onBack();
    // a vida dele segue a do usuário
    const v0 = vida().forca; data.treino = {plans: [], runs: [], logs: [0, 2, 4, 6, 8, 10].map(n => ({d: at(-n), name: 'A', min: 50, ex: []}))}; o.life = v0 === 0 && vida().forca === 1; saveXt(x => { x.sleep = {[todayK()]: 3}; }); o.tired = vida().energia < .5;
    // presente: uma vez por semana, só se cumpriu
    const mon = mondayOf(at(-7)); data.treino.logs = []; for (const k of daysFrom(mon, 7)) data[k] = {water: 0, items: [{id: k, n: 'Arroz', k: 500, p: 20, meal: 'almoco'}]}; o.noGift = !giftWeek(); data.treino.logs = [0, 2, 4].map(i => ({d: daysFrom(mon, 7)[i], name: 'A', min: 50, ex: []})); saveXt(x => { x.own = []; }); o.gift = giftWeek() === mon; const b0 = xt().bonus || 0; openGift(); $('dlg').close(); const own = xt().bonus; openGift(); $('dlg').close(); o.once = own === b0 + 25 && xt().bonus === own;
    // diário não muda de um olhar para o outro
    const a = JSON.stringify(diaryOf(mon)); o.diary = a === JSON.stringify(diaryOf(mon)) && diaryOf(mon)[0].includes('arroz') && diaryOf(at(-20)) === null;
    // prato
    const f = search('arroz tipo 1 cozido', 1)[0]; o.plate = plateSum([{f, g: 200}]).k === Math.round(f[1] * 2); plate = [{f, g: 200}]; const n0 = day(todayK()).items.length; plateBox(); [...$('prato').querySelectorAll('button')].at(-1).click(); o.ate = day(todayK()).items.length === n0 + 1 && !$('prato') && !plate.length;
    // conversa
    saveXt(x => { x.papo = null; x.sleep = {}; }); const q = []; for (let i = 0; i < 9; i++) { const t = papo(); if (!t) break; q.push(t.id); t.opts.at(-1).run(); } o.papo = q.length <= 2 && new Set(q).size === q.length;
    o.img = (await petImage(POSES[1], 'arcoiris', 540)).length; return o;
  });
  ok(r.n >= 100 && r.dup, `${r.n} opções guardadas`); ok(!r.bad && r.fur, 'todas as opções desenham ' + r.bad);
  ok(r.life && r.tired, 'treino deixa forte e sono ruim cansa'); ok(r.noGift && r.gift && r.once, 'presente da semana só com a meta e uma vez'); ok(r.diary, 'diário do Zeca');
  ok(r.plate && r.ate, 'montar o prato soma e registra'); ok(r.papo, 'conversa sem repetir e com limite'); ok(r.img > 30000, 'foto do Zeca');
  // telas cheias abrem e fecham
  for (const g of ['photoBox', 'plateBox']) { await p.evaluate(g => eval(g)(), g); await wait(250); ok(await $e(() => onBack() && !document.querySelector('.jogao')), 'abre e fecha: ' + g); }
  ok(!errors.length, 'nenhum erro na página ' + errors.slice(0, 3).join('\n'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
