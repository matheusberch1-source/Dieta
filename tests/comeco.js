// Começo do app: uma pergunta por tela, tudo cabe na tela, plano certo e sem corte de comida para menor de 18
const { chromium } = require('playwright'), path = require('path'), pasta = process.argv[2];
let ruim = 0; const ok = (c, t, x) => { console.log((c ? 'ok    ' : 'FALHA ') + t + (c ? '' : ' ' + JSON.stringify(x))); if (!c) ruim = 1; };
(async () => {
  const b = await chromium.launch();
  await Promise.all([[393, 851, 'adulto'], [360, 640, 'jovem']].map(async ([width, height, quem]) => {
    const c = await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true }), p = await c.newPage(), err = []; p.setDefaultTimeout(8000);
    p.on('pageerror', e => err.push(e.message)); await p.route(/^https?:/, r => r.abort()); await p.addInitScript(() => { self.pediu = 0; });
    await p.goto('file://' + path.join(__dirname, '../app.html')); await p.waitForSelector('#zobNext'); let n = 0;
    const olha = async t => { await p.waitForTimeout(900); const r = await p.evaluate(() => { const c = document.querySelector('.zob-corpo'), b = document.querySelector('.zob-pri').getBoundingClientRect(); return { sobra: c.scrollHeight - c.clientHeight, larg: c.scrollWidth - c.clientWidth, botao: b.bottom <= innerHeight, corta: [...document.querySelectorAll('.zob-corpo b,.zob-corpo small,.zob-corpo h1')].filter(q => q.scrollWidth > q.clientWidth + 1 && q.clientWidth).map(q => q.textContent) }; }); ok(r.larg <= 1 && r.botao && !r.corta.length && (quem === 'jovem' || r.sobra <= 2), quem + ': ' + t + ' cabe na tela', r); if (pasta) await p.screenshot({ path: `${pasta}/c_${quem}_${n++}.png` }); };
    const seguir = () => p.click('#zobNext');
    await olha('boas-vindas'); await seguir(); await olha('parceiro');
    ok(await p.isDisabled('#zobNext'), quem + ': pede homem ou mulher'); await p.click('[data-s=m]'); await p.click('[data-sp=leao]'); ok(await p.inputValue('.zob-nome input') === 'Léo', quem + ': nome acompanha o mascote'); await seguir();
    ok(await p.isDisabled('#zobNext'), quem + ': só segue depois de escolher'); await p.click('[data-v="-500"]'); await olha('objetivo'); await seguir(); await p.click('[data-v="1.55"]'); await olha('treinos'); await seguir();
    if (quem === 'jovem') await p.$eval('[data-n=idade] input', i => { i.value = 16; i.dispatchEvent(new Event('input')); }); else { await p.click('[data-n=peso] [data-d="0.5"]'); await p.click('[data-n=peso] [data-d="0.5"]'); await p.click('[data-n=peso] [data-d="-0.5"]'); }
    await olha('sobre você'); await seguir(); await p.waitForTimeout(500); if (pasta) await p.screenshot({ path: `${pasta}/c_${quem}_${n++}.png` }); await p.waitForSelector('.zob-plano'); await olha('plano'); await seguir(); await p.waitForTimeout(1300); if (pasta) await p.screenshot({ path: `${pasta}/c_${quem}_${n++}.png` });
    const r = await p.evaluate(() => ({ p: data.perfil, g: data.metas, nome: zName(), sp: ZECA_DUO.loadCfg().especie, some: document.getElementById('zecaOnboard').hidden, obj: $('obj').value }));
    ok(r.some && r.sp === 'leao' && r.nome === 'Léo' && r.obj !== '', quem + ': guarda mascote, nome e objetivo', r);
    const conta = quem === 'adulto' ? Math.round(((10 * 70.5 + 6.25 * 170 - 5 * 22 + 5) * 1.55 - 500) / 50) * 50 : Math.round((10 * 70 + 6.25 * 170 - 5 * 16 + 5) * 1.55 / 50) * 50; ok(r.g.k === conta && (quem === 'adulto' ? r.p.obj === '-500' : r.p.obj === '0'), quem === 'adulto' ? 'adulto: calorias certas' : 'jovem: plano não corta comida', [r, conta]);
    await p.reload(); await p.waitForTimeout(1500); ok(!await p.isVisible('#zecaOnboard').catch(() => false), quem + ': não pergunta de novo'); ok(!err.length, quem + ': sem erro', err);
  }));
  const p = await b.newPage(); await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + path.join(__dirname, '../app.html')); await p.click('#zobSkip'); ok(await p.evaluate(() => !$('v-meta').hidden && $('backup').getBoundingClientRect().height > 0), 'quem já usou vai direto para o backup');
  await b.close(); process.exit(ruim);
})().catch(e => { console.log('FALHA ' + e.message.slice(0, 500)); process.exit(1); });
