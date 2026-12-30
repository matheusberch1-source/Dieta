// Mandar foto e print, no Android e no navegador: node tests/envia.js [pasta das fotos]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), fotos = process.argv[2];
let ruim = 0; const ok = (c, n) => { console.log((c ? 'ok    ' : 'FALHA ') + n); if (!c) ruim = 1; };
const png = n => path.join(__dirname, 'prints', n + '.png');
async function caso(b, base, android) {
  const nome = android ? 'Android: ' : 'navegador: ', c = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }), p = await c.newPage(), erros = []; p.setDefaultTimeout(15000); p.on('pageerror', e => erros.push(e.message));
  let leitor = 0, cai = false, ia = 0;
  await c.route(/^https:/, r => { const u = r.request().url();
    if (/leitor\.bin/.test(u)) { if (cai) return r.abort(); leitor++; return r.fulfill({ path: R + '/offline/leitor.bin', headers: { 'access-control-allow-origin': '*' } }); }
    if (/generativelanguage.*models\?/.test(u)) return r.fulfill({ status: /ruim/.test(r.request().headers()['x-goog-api-key'] || '') ? 400 : 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: '{}' });
    if (/generativelanguage/.test(u)) { ia++; return r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ tipo: 'prato', total: 0, itens: [{ n: 'Arroz branco', unidade: 'porção', qtd: 1, g: 150, k: 190, p: 4, c: 42, l: 0 }] }) }] } }] }) }); }
    return r.abort(); });
  await p.addInitScript(a => { try { [localStorage.setItem('zeca_onboard_v66', '1'),localStorage.setItem('caramelo_v75','1')]; } catch {} if (a) { let k = ''; self.__s = ''; self.Android = { runState: () => '{"on":false}', slots() {}, slotsDone() {}, rest() {}, booted() {}, imagem: () => '', shared: () => { const s = self.__s; self.__s = ''; return s; }, secretGet: () => k, secretSet: v => { k = v; return true; } }; } }, android);
  await p.goto(base + '/app.html'); await p.waitForFunction(() => ready); await p.waitForTimeout(900);
  const limpa = () => p.evaluate(() => { if ($('dlg').open) $('dlg').close(); $('party')?.remove(); $('tour')?.remove(); data[todayK()] = { water: 0, items: [] }; render(); });
  await limpa();
  const escolhe = async f => { const [fc] = await Promise.all([p.waitForEvent('filechooser', { timeout: 5000 }), p.evaluate(() => { $('photo').click(); [...document.querySelectorAll('.env-2 button')].find(b => /Galeria/.test(b.textContent))?.click(); })]); await fc.setFiles(f); };
  ok(await p.evaluate(() => { show('hoje'); $('photo').scrollIntoView({ block: 'center' }); return !$('photo').hidden && $('photo').checkVisibility(); }), nome + 'o botão de foto aparece');
  if (fotos) await p.screenshot({ path: `${fotos}/e${+android}-botao.png` });
  // sem internet para baixar o leitor: avisa e deixa tentar de novo
  cai = true; await escolhe(png('lanche')); await p.waitForFunction(() => /Confira a internet/.test($('dlg').textContent)); ok(true, nome + 'sem baixar o leitor, explica o motivo'); cai = false; await limpa();
  // a MESMA imagem de novo, sem chave
  await escolhe(png('lanche')); await p.waitForTimeout(250); if (fotos) await p.screenshot({ path: `${fotos}/e${+android}-lendo.png` });
  await p.waitForSelector('#dlg .ped'); ok(leitor === 1 && await p.evaluate(() => document.querySelectorAll('#dlg .ped').length === 3), nome + 'sem chave, o print vira a lista do pedido');
  if (fotos) await p.screenshot({ path: `${fotos}/e${+android}-lista.png` });
  await p.click('#dlg >> text=Vou comer'); ok(await p.evaluate(() => day(todayK()).items.length > 0), nome + 'e entra no dia'); await limpa();
  await escolhe([png('lanche'), png('pizza')]); await p.waitForSelector('#dlg .ped'); ok(await p.evaluate(() => /Juntei 2 prints/.test($('dlg').textContent)), nome + 'dois prints de uma vez'); await limpa();
  if (android) { await p.evaluate(async b64 => { self.__s = b64; checkShared(); }, fs.readFileSync(png('pizza')).toString('base64')); await p.waitForSelector('#dlg .ped'); ok(true, nome + 'print compartilhado de outro app também entra'); await limpa(); }
  // foto sem texto: oferece ligar, e segue sozinha depois da chave
  const foto = Buffer.from((await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 400; const x = c.getContext('2d'); x.fillStyle = '#a63'; x.fillRect(0, 0, 400, 400); return c.toDataURL('image/png'); })).split(',')[1], 'base64');
  await escolhe({ name: 'prato.png', mimeType: 'image/png', buffer: foto }); await p.click('#dlg button:has-text("Ligar a leitura")'); if (fotos) await p.screenshot({ path: `${fotos}/e${+android}-chave.png` });
  await p.fill('#keyIn', 'ruim'); await p.click('#dlg button:has-text("Salvar")'); await p.waitForFunction(() => /não funcionou/.test($('keyMsg').textContent)); ok(true, nome + 'chave errada é avisada na hora, antes de salvar'); await p.fill('#keyIn', 'teste'); await p.click('#dlg button:has-text("Salvar")'); await p.waitForFunction(() => /Arroz/.test(($('prato') || $('dlg')).textContent)); ok(ia === 1, nome + 'foto de prato: liga e lê a mesma foto, sem escolher de novo');
  await limpa(); await p.evaluate(() => { $('prato') && closeLayer($('prato')); show('meta'); }); ok(await p.evaluate(() => !$('aiCard').hidden && /salva/.test($('aiKey').textContent)), nome + 'a chave fica em Ajustes');
  await escolhe({ name: 'x.heic', mimeType: 'image/heic', buffer: Buffer.from('nada') }); await p.waitForFunction(() => /Não deu para ler/.test($('dlg').textContent)); ok(true, nome + 'arquivo que não abre dá aviso, não trava'); await limpa();
  await escolhe({ name: 'prato.png', mimeType: 'image/png', buffer: foto }); await p.waitForFunction(() => /Arroz/.test(($('prato') || $('dlg')).textContent)); ok(true, nome + 'depois do erro continua funcionando');
  ok(!erros.length, nome + 'sem erros ' + erros.join(' | ').slice(0, 200)); await c.close();
}
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(R, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  await new Promise(k => s.on('listening', k)); const b = await chromium.launch();
  const r = await Promise.allSettled([caso(b, 'http://localhost:' + s.address().port, false), caso(b, 'file://' + R, true)]);
  for (const x of r) if (x.status === 'rejected') ok(false, 'parou: ' + x.reason.message.slice(0, 400));
  await b.close(); s.close(); process.exit(ruim);
})();
