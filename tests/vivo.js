// Testes da versão 23 (Zeca vivo): node tests/vivo.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}), errors = [];
  p.on('pageerror', e => errors.push(e.stack));
  await p.route(/^https:/, r => r.abort());
  await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.waitForTimeout(700);
  const wait = n => p.waitForTimeout(n), $e = (f, a) => p.evaluate(f, a);
  await $e(() => { data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, bonus: 300, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))};
    data[todayK()] = {water: 2500, items: [{id: 'x1', n: 'Pizza', g: 100, k: 400, p: 30, meal: 'almoco', t: Date.now()}]}; pref('festa', todayK()); pref('data', party_()?.id + todayK()); render(); $('party')?.remove(); if ($('dlg').open) $('dlg').close(); show('hoje'); scrollTo(0, 0); });
  await wait(300);
  // tela inicial
  ok(await $e(() => $('comiBox').contains($('meals')) && $('maisHoje').contains($('missBox')) && !!$('streak').querySelector('.casa') && !$('streak').textContent.includes('Cantinho')), 'tela inicial limpa, com o resto recolhido');
  // arrastar entre abas, com toques de verdade
  const cdp = await p.context().newCDPSession(p), touch = (t, x, y) => cdp.send('Input.dispatchTouchEvent', {type: t, touchPoints: t === 'touchEnd' ? [] : [{x, y}]});
  const drag = async (x0, y0, x1, y1) => { await touch('touchStart', x0, y0); for (let i = 1; i <= 10; i++) { await touch('touchMove', x0 + (x1 - x0) * i / 10, y0 + (y1 - y0) * i / 10); await wait(12); } await touch('touchEnd'); await wait(450); };
  const tab = () => $e(() => TABS.filter(t => !$('v-' + t[0]).hidden).map(t => t[0]).join());
  const seq = []; const y = await $e(() => { const r = $('streak').querySelector('.lv').getBoundingClientRect(); return r.top + 5; });
  await drag(330, y, 60, y); seq.push(await tab()); await drag(330, 400, 60, 410); seq.push(await tab()); await drag(60, 400, 330, 400); seq.push(await tab()); await drag(200, 600, 190, 300); seq.push(await tab()); await drag(200, 400, 160, 400); seq.push(await tab()); await drag(60, 400, 330, 400); seq.push(await tab()); await drag(60, y, 330, y); seq.push(await tab());
  ok(seq.join('>') === 'treino>hist>treino>treino>treino>hoje>hoje', 'arrastar troca de aba (' + seq.join('>') + ')');
  ok(await $e(() => TABS.every(t => !$('v-' + t[0]).style.transform && !$('v-' + t[0]).style.position) && $('t-hoje').getAttribute('aria-selected') === 'true'), 'abas voltam ao normal depois de arrastar');
  // casa: tocar em cada parte
  await $e(() => { scrollTo(0, 0); den('cozinha'); }); await wait(900);
  const at = (x, y) => $e(([x, y]) => { const q = $('den').querySelector('.pet'), r = q.getBoundingClientRect(), g = q.puppet.G || 1; return [r.left + (480 + (x - 480) * g) / 1024 * r.width, r.top + (960 + (y - 960) * g) / 1024 * r.height]; }, [x, y]).then(v => v);
  const zones = {nariz: [360, 428], olho: [272, 384], boca: [375, 498], orelha: [92, 462], carinho: [400, 200], barriga: [480, 780], pe: [300, 930], rabo: [800, 600]}, got = [];
  for (const [z, c] of Object.entries(zones)) { const [x, y] = await at(...c); await $e(() => { homePet().now && homePet().finish(); homePet().sp.x.v = homePet().sp.y.v = 0; }); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); got.push(await $e(() => homePet().now?.group) === z ? '' : z + ':' + await $e(() => homePet().now?.id)); await wait(420); }
  ok(!got.join(''), 'cada parte do corpo reage de um jeito ' + got.join(' '));
  // carinho, colo e queda
  const path_ = async (pts, before) => { await p.mouse.move(...pts[0]); await p.mouse.down(); for (const q of pts.slice(1)) { await p.mouse.move(...q, {steps: 4}); await wait(15); } const r = before && await $e(before); await p.mouse.up(); return r; };
  const [hx, hy] = await at(400, 210), rub = [[hx, hy]]; for (let i = 0; i < 8; i++) rub.push([hx + (i % 2 ? -45 : 45), hy + i % 3]);
  ok(await path_(rub, () => homePet().hold_?.e === 'fecha' && homePet().aura.length > 0), 'cafuné fecha os olhos e solta corações');
  await wait(300); const [bx, by] = await at(440, 720);
  ok(await path_([[bx, by], [bx, by - 60], [bx + 10, by - 170], [bx + 10, by - 200]], async () => { await new Promise(r => setTimeout(r, 250)); return homePet().held && homePet().sp.y.v < -150; }), 'dá para pegar no colo');
  await wait(1500); ok(await $e(() => !homePet().held && Math.abs(homePet().sp.y.v) < 12), 'ele cai e volta para o lugar');
  // comer: arrasta o alimento registrado até a boca
  const thing = async (n, pts) => { const r = await p.locator('#den .thing').nth(n).boundingBox(), s = [r.x + r.width / 2, r.y + r.height / 2]; return path_([s, ...pts]); };
  let m = await at(372, 540); await thing(0, [[m[0], m[1] + 10]]); await wait(200);
  ok(await $e(() => served().join() === 'x1' && homePet().now?.id === 'morder' && !$('den').querySelector('.tray').textContent.includes('Pizza')), 'comida registrada vai na boca e sai da mesa');
  const ban = await $e(() => progress().bananas); await thing(0, [[m[0], m[1] + 10]]); await wait(150); ok(await $e(() => progress().bananas) === ban - 1, 'banana gasta uma só');
  // banho
  await $e(() => goRoom('banheiro')); await wait(1200); const grid = []; for (let y = 250; y < 900; y += 75) for (const x of (y / 75 | 0) % 2 ? [180, 330, 480, 620] : [620, 480, 330, 180]) grid.push(await at(x, y));
  await thing(0, grid); const foam = await $e(() => homePet().foam.length); await wait(150); const wash = []; for (let y = 60; y < 700; y += 90) for (const x of [140, 300, 460, 620]) wash.push(await at(x, y));
  await thing(1, wash); await wait(500); ok(foam >= 14 && await $e(() => !homePet().foam.length && Date.now() - xt().zeca.banho < 9e3), `banho: ${foam} bolhas de espuma e o chuveiro limpa`);
  // dormir e acordar
  await $e(() => goRoom('quarto')); await wait(300); await p.locator('#den .thing').first().click(); await wait(200); const slept = await $e(() => homePet().asleep && $('den').classList.contains('escuro')); await p.locator('#den .thing').first().click(); ok(slept && await $e(() => !homePet().asleep), 'apagar a luz faz dormir, acender acorda');
  // cômodos trocam arrastando o fundo
  const rb = await p.locator('#den .room').boundingBox(); await p.mouse.move(rb.x + 300, rb.y + 90); await p.mouse.down(); await p.mouse.move(rb.x + 100, rb.y + 90, {steps: 5}); await p.mouse.up(); ok(await $e(() => roomNow === 'academia'), 'arrastar o fundo troca de cômodo');
  // voz: a boca acompanha
  ok(await $e(() => { onParrot('ouvindo', null); const a = homePet().hold_?.m === 'reta'; onParrot('falando', [0, .9, .9, .9, .9, .9]); const v = homePet().talk(performance.now() + 120); onParrot('parado', null); return a && v > .5 && !homePet().talk; }), 'boca acompanha a voz repetida');
  // voltar do Android
  ok(await $e(() => { gamesBox(); const a = onBack() && !$('dlg').open && !!$('den'); studio(); const c = onBack() && !$('studio') && !!$('den'); const d = onBack() && !$('den'); show('meta'); const e = onBack() && !$('v-hoje').hidden; return a && c && d && e && onBack() === false; }), 'botão voltar fecha uma coisa de cada vez');
  const r = await $e(async () => {
    const o = {}, at = dayAt;
    // criador: tudo aplica sem erro e fica salvo
    o.n = optionCount(); studio('pelo'); const pet = $('studio').querySelector('.pet').puppet; let bad = [];
    for (const k of CREATE) for (const id of Object.keys(LOOK[k][1])) { saveXt(x => { x.look = {...x.look, [k]: id}; }); wear(); if (/undefined|NaN|"C"|"H"/.test(pet.root.outerHTML.replace(/data:[^"]+/g, ''))) bad.push(k + ':' + id); }
    for (const s of SHOP) { saveXt(x => { x.own.push(s[0]); x[s[4]] = s[0]; }); wear(); if (/undefined|NaN/.test(pet.root.outerHTML.replace(/data:[^"]+/g, ''))) bad.push(s[0]); const q = {hat: 'hat', face: 'face', neck: 'neck', back: 'back'}[s[4]]; if (q && !document.querySelector('#studio .z-' + q)?.innerHTML.trim()) bad.push('vazio ' + s[0]); }
    for (const [t] of TILES) { tile = t; } o.bad = bad.join(); o.dup = SHOP.length === new Set(SHOP.map(s => s[0])).size;
    saveXt(x => { x.look = {pelo: 'azul'}; x.hat = x.face = x.neck = x.back = x.shirt = x.scene = ''; }); wear(); o.fur = pet.root.style.getPropertyValue('--pelo') === '#4d8fe0'; onBack();
    // a vida dele segue a do usuário
    const v0 = vida().forca; data.treino = {plans: [], runs: [], logs: [0, 2, 4, 6, 8, 10].map(n => ({d: at(-n), name: 'A', min: 50, ex: []}))}; o.life = v0 === 0 && vida().forca === 1; saveXt(x => { x.sleep = {[todayK()]: 3}; }); o.tired = vida().energia < .5;
    // presente: uma vez por semana, só se cumpriu
    const mon = mondayOf(at(-7)); data.treino.logs = []; for (const k of daysFrom(mon, 7)) data[k] = {water: 0, items: [{id: k, n: 'Arroz', k: 500, p: 20, meal: 'almoco'}]}; o.noGift = !giftWeek(); data.treino.logs = [0, 2, 4].map(i => ({d: daysFrom(mon, 7)[i], name: 'A', min: 50, ex: []})); saveXt(x => { x.own = []; }); o.gift = giftWeek() === mon; openGift(); $('dlg').close(); const own = xt().own.length; openGift(); $('dlg').close(); o.once = own === 1 && xt().own.length === 1 && RAROS.includes(xt().own[0]);
    // diário não muda de um olhar para o outro
    const a = JSON.stringify(diaryOf(mon)); o.diary = a === JSON.stringify(diaryOf(mon)) && diaryOf(mon)[0].includes('arroz') && diaryOf(at(-20)) === null;
    // prato
    const f = search('arroz tipo 1 cozido', 1)[0]; o.plate = plateSum([{f, g: 200}]).k === Math.round(f[1] * 2); plate = [{f, g: 200}]; const n0 = day(todayK()).items.length; plateBox(); [...$('prato').querySelectorAll('button')].at(-1).click(); o.ate = day(todayK()).items.length === n0 + 1 && !$('prato') && !plate.length;
    // jogos: cipó dá para jogar, tambor julga o tempo, prêmio uma vez por dia
    let best = 0; for (let g = 0; g < 6; g++) { const G = new Vines(650); let last = 0; for (let t = 0; t < 7200 && !G.dead; t++) { G.step(1 / 60); if (G.on >= 0 && G.t - last > .5) { const c = Object.assign(Object.create(Vines.prototype), JSON.parse(JSON.stringify(G))); c.jump(); let hit = false; for (let i = 0; i < 150 && !c.dead; i++) if (c.step(1 / 60) === 'pega') { hit = true; break; } if (hit) { G.jump(); last = G.t; } } } best = Math.max(best, G.n); } o.vines = best;
    const N = [{t: 1, k: 0}, {t: 2, k: 1}]; o.drum = [judge(N, 0, 1.05), judge(N, 0, 1.05), judge(N, 1, 2.15), judge([{t: 1, k: 0}], 0, 1.5)].join(); const b0 = xt().bonus; prize('cipo', 9, 3); prize('cipo', 12, 4); o.prize = xt().bonus - b0 === 3 && xt().jogos.cipo.best === 12;
    // conversa
    saveXt(x => { x.papo = null; x.sleep = {}; }); const q = []; for (let i = 0; i < 9; i++) { const t = papo(); if (!t) break; q.push(t.id); t.opts.at(-1).run(); } o.papo = q.length <= 4 && new Set(q).size === q.length;
    o.img = (await petImage(POSES[1], 'arcoiris', 540)).length; return o;
  });
  ok(r.n >= 100 && r.dup, `${r.n} opções para o macaco`); ok(!r.bad && r.fur, 'todas as opções desenham ' + r.bad);
  ok(r.life && r.tired, 'treino deixa forte e sono ruim cansa'); ok(r.noGift && r.gift && r.once, 'presente da semana só com a meta e uma vez'); ok(r.diary, 'diário do Zeca');
  ok(r.plate && r.ate, 'montar o prato soma e registra'); ok(r.vines >= 8, `cipó dá para jogar (${r.vines} cipós)`); ok(r.drum === '2,0,1,0', 'tambor julga o tempo (' + r.drum + ')'); ok(r.prize, 'prêmio do jogo uma vez por dia'); ok(r.papo, 'conversa sem repetir e com limite'); ok(r.img > 30000, 'foto do Zeca');
  // telas dos jogos abrem e fecham
  for (const g of ['vines', 'memory', 'drums', 'photoBox', 'plateBox']) { await p.evaluate(g => eval(g)(), g); await wait(250); ok(await $e(() => onBack() && !document.querySelector('.jogao')), 'abre e fecha: ' + g); }
  ok(!errors.length, 'nenhum erro na página ' + errors.slice(0, 3).join('\n'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
