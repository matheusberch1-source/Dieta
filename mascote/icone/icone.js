// Ícone do app: o Caramelo filhote fazendo careta (pedido da pessoa, versão 83). node mascote/icone/icone.js PASTA
// Usa o desenho de caramelo.js; só a careta (piscada e língua) é daqui. Grava as cabeças grandes, transparentes; monta.py faz os tamanhos.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), out = process.argv[2];
const CARAS = {
  careta: { pisca: 1, lingua: 1, abre: .5, sorr: 1.25, larg: 1.1, brilho: .7, sob: .7, lx: .15, ly: .1, vira: .12 },
  vesgo: { vesgo: 1, lingua: 1, abre: .42, sorr: 1.2, larg: 1.05, sob: 1, vira: 0 },
  riso: { feliz: 1, lingua: 1, abre: .62, sorr: 1.3, larg: 1.2, sob: .6 },
  fome: { pena: 1, brilho: 1, abre: .16, sorr: .2, larg: .8, ly: -.5, sob: .9, lingua: .45 },
  dorme: { fecha: 1, nome: 'dormir', abre: .14, sorr: .7, larg: .7, sob: -.2, sono: .4 }
};
(async () => {
  let s = fs.readFileSync(path.join(__dirname, '../../caramelo.js'), 'utf8'); const troca = (a, b) => { if (s.split(a).length !== 2) throw Error('mudou: ' + a); s = s.replace(a, b); };
  troca('function cabeca(p){', 'function cabeca(p){if(self.CARA)p={...p,...self.CARA};');
  /* língua de fora, por cima da boca e para um lado */
  troca("fi(n,T);st(n,3);X.globalAlpha=1-p.seco*.8;", "if(p.lingua)em(p.vesgo?0:5,38,p.vesgo?0:-.12,()=>{const l=p.lingua,q=pt(`M-14 4C-16 ${20*l} -17 ${44*l} 0 ${46*l}C17 ${44*l} 16 ${20*l} 14 4C8 7 -8 7 -14 4Z`);st(q,11);fi(q,'#ff7f8c');clip(q,()=>{X.globalAlpha=.55;fi(el(12,26*l,8,24*l),'#e85a70');X.globalAlpha=1;fi(el(-7,30*l,3.4,8*l,.1),'#ffc2c6')});st(pt(`M0 8V${27*l}`),3.6,'#c9405a')});fi(n,T);st(n,3);X.globalAlpha=1-p.seco*.8;");
  troca('ix=p.lx*7-k*3,', 'ix=p.vesgo?-k*10:p.lx*7-k*3,');
  const b = await chromium.launch(), p = await b.newPage(); await p.route(/^https?:/, r => r.abort());
  const app = fs.readFileSync(path.join(__dirname, '../../app.html'), 'utf8'), orig = fs.readFileSync(path.join(__dirname, '../../caramelo.js'), 'utf8').trim(); if (!app.includes(orig)) throw Error('app.html não tem o caramelo.js de agora: rode build.py');
  const t = path.join(out, 'app-icone.html'); fs.writeFileSync(t, app.split(orig).join(s.trim())); await p.goto('file://' + t); await p.waitForFunction(() => typeof ready !== 'undefined' && ready); await p.waitForTimeout(500);
  for (const [n, c] of Object.entries(CARAS)) { const u = await p.evaluate(async c => { self.CARA = c; const v = await petSnap('parado', 0, { size: 1600, breath: 0 }); return v.toDataURL(); }, c); fs.writeFileSync(path.join(out, n + '.png'), Buffer.from(u.split(',')[1], 'base64')); }
  fs.unlinkSync(t); await b.close();
})();
