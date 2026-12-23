// Compara o tempo de abertura: node abertura.js antigo.html novo.html
const {chromium} = require('playwright'), seed = require('./exemplo.js'), path = require('path');
(async () => {
  const b = await chromium.launch();
  for (const f of process.argv.slice(2)) {
    const c = await b.newContext({viewport: {width: 390, height: 844}}), t = [];
    await c.route(/^https:/, r => r.abort());
    for (let i = 0; i < 5; i++) {
      const p = await c.newPage(), a = Date.now(); await p.goto('file://' + path.resolve(f)); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => setTimeout(r))));
      t.push(Date.now() - a); if (!i) await p.evaluate(seed); await p.close();
    }
    console.log(f, 'ms para abrir:', t.slice(1).join(' ')); await c.close();
  }
  await b.close();
})();
