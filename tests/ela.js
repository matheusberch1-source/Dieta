// Um personagem só: quem tinha outro mascote chega ao Caramelo sem perder nome escolhido, roupa nem registro · node tests/ela.js
const { chromium } = require('playwright'), path = require('path'); let ruim = 0; const ok = (c, n, d) => { console.log((c ? 'ok    ' : 'FALHA ') + n + (c || d === undefined ? '' : ' ' + JSON.stringify(d))); if (!c) ruim = 1; };
(async () => {
  const b = await chromium.launch();
  await Promise.all([['macaco', 'Zeca', 'Caramelo'], ['leao', 'Léa', 'Caramelo'], ['panda', 'Tuca', 'Tuca'], ['coala', 'Kika', 'Caramelo']].map(async ([especie, nome, quer]) => {
    const c = await b.newContext({ viewport: { width: 393, height: 851 } }), p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.stack.slice(0, 300))); await p.route(/^https?:/, r => r.abort());
    await p.addInitScript(([especie, nome]) => { localStorage.setItem('zeca_onboard_v66', '1'); localStorage.setItem('caramelo_v75', '1'); if (!localStorage.zeca_rive_v61) localStorage.setItem('zeca_rive_v61', JSON.stringify({ especie, nome, pele: 'neon', cabeca: 'coroa', roupa: 'capa', oculos: 'escuro' })); }, [especie, nome]);
    await p.goto('file://' + path.join(__dirname, '../app.html')); await p.waitForFunction(() => typeof ready !== 'undefined' && ready && document.getElementById('zpaPainel')); await p.waitForTimeout(700);
    const r = await p.evaluate(() => ({ c: ZECA_DUO.loadCfg(), t: document.querySelector('.zpa-topo b').textContent, nomes: zName(), velhos: ['ZecaRigs', 'ZecaMotor', 'ZecaAnims'].filter(n => self[n]) }));
    ok(r.c.especie === 'caramelo' && r.c.nome === quer && r.nomes === quer && r.t === quer, `${especie} ${nome} vira ${quer}`, r); ok(r.c.cabeca === 'coroa' && r.c.roupa === 'capa' && r.c.oculos === 'escuro' && r.c.pele === 'duo', 'roupa, chapéu e óculos continuam; ele chega na cor caramelo', r.c); ok(!r.velhos.length, 'mascotes antigos fora do app', r.velhos);
    ok(await p.evaluate(() => { for (const t of ['hoje', 'treino', 'fin', 'hist', 'meta']) show(t); return !/macaco|\bpanda\b|le[ãa]o\b|coala/i.test(document.body.innerText); }), 'nenhuma tela fala dos antigos'); ok(!err.length, 'sem erros', err); await c.close();
  })); await b.close(); process.exit(ruim);
})().catch(e => { console.log('FALHA ' + e.message.slice(0, 400)); process.exit(1); });
