/* Desenha os widgets do Android a partir dos próprios arquivos de layout, para ver como ficam e gerar a prévia da lista de widgets.
   node mascote/widgets/previa.js FOLHA.png          (folha com todos, em todos os humores)
   node mascote/widgets/previa.js --previas          (escreve android/res/drawable-nodpi/wp_*.webp) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '../../android/res');
const le = f => fs.readFileSync(f, 'utf8'), acha = n => ['drawable', 'drawable-nodpi'].flatMap(d => ['xml', 'png', 'webp'].map(e => `${R}/${d}/${n}.${e}`)).find(fs.existsSync);
const TAM = { widget: [328, 156], widget_dia: [328, 292], widget_corpo: [328, 140], widget_dinheiro: [328, 140], widget_zeca: [328, 140], widget_fome: [156, 156], widget_agua: [156, 156], widget_treino: [156, 156], widget_fogo: [156, 156] };
const FUNDO = ['wf_bem', 'wf_espera', 'wf_triste', 'wf_noite'], PET = ['hw_bem', 'hw_espera', 'hw_triste', 'hw_noite'];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1400, height: 1500 }, deviceScaleFactor: process.argv[2] === '--previas' ? 2 : 1 });
  const res = {}; for (const d of ['drawable', 'drawable-nodpi']) for (const f of fs.readdirSync(`${R}/${d}`)) if (/^(wf_|hw_|painel|botao)/.test(f)) { const [n, e] = f.split('.'); res[n] = e === 'xml' ? le(`${R}/${d}/${f}`) : 'data:image/' + e + ';base64,' + fs.readFileSync(`${R}/${d}/${f}`).toString('base64'); }
  const lay = Object.fromEntries(Object.keys(TAM).map(n => [n, le(`${R}/layout/${n}.xml`)]));
  await p.setContent('<body style="margin:0;padding:12px;background:#8d99a6;display:flex;flex-wrap:wrap;gap:12px;font-family:Roboto,Arial"></body>');
  await p.evaluate(({ lay, res, TAM, FUNDO, PET }) => {
    const A = (n, k) => n.getAttribute('android:' + k), px = v => v == null ? '' : v === 'match_parent' ? '100%' : v === 'wrap_content' ? 'auto' : parseFloat(v) + 'px';
    const cor = c => c.length === 9 ? '#' + c.slice(3) + c.slice(1, 3) : c;
    const forma = (s, x) => { const d = new DOMParser().parseFromString(x, 'text/xml'), g = d.querySelector('gradient'), so = d.querySelector('solid'), c = d.querySelector('corners'); if (g) { const a = +(A(g, 'angle') || 0); s.background = `linear-gradient(${90 - a}deg,${cor(A(g, 'startColor'))},${cor(A(g, 'endColor'))})`; } if (so) s.background = cor(A(so, 'color')); if (c) s.borderRadius = px(A(c, 'radius')); };
    function faz(n, pai, hum) {
      const t = n.tagName, e = document.createElement(t === 'ImageView' ? 'img' : 'div'), s = e.style; let w = A(n, 'layout_width'), h = A(n, 'layout_height'); const g = A(n, 'gravity') || '', id = (A(n, 'id') || '').split('/')[1];
      s.boxSizing = 'border-box'; s.width = px(w); s.height = px(h); s.minWidth = 0; s.minHeight = 0; s.flexShrink = 0; if (A(n, 'layout_weight')) { s.flex = '1 1 0'; }
      for (const q of ['Left', 'Right', 'Top', 'Bottom']) { const m = A(n, 'layout_margin' + q), pd = A(n, 'padding' + q) || A(n, 'padding'); if (m) s['margin' + q] = px(m); if (pd) s['padding' + q] = px(pd); }
      let bg = (A(n, 'background') || '').split('/')[1]; if (hum != null && pai === null && (hum || !/agua|treino|fogo/.test(bg))) bg = FUNDO[hum]; if (bg) forma(s, res[bg]);
      if (A(n, 'visibility') === 'gone' && !(id === 'wfCeu' && hum > 1)) s.display = 'none';
      if (pai && pai.tagName === 'FrameLayout') { s.position = 'absolute'; const lg = A(n, 'layout_gravity') || ''; if (/end/.test(lg)) { s.right = 0; s.bottom = 0; } else { s.left = 0; s.top = 0; } }
      if (t === 'FrameLayout') { s.position = 'relative'; s.overflow = 'hidden'; }
      if (t === 'LinearLayout') { const v = A(n, 'orientation') === 'vertical'; s.display = 'flex'; s.flexDirection = v ? 'column' : 'row'; if (/center_vertical|center$/.test(g)) s[v ? 'justifyContent' : 'alignItems'] = 'center'; if (/center_horizontal|center$/.test(g)) s[v ? 'alignItems' : 'justifyContent'] = 'center'; if (/bottom/.test(g)) s.alignItems = 'flex-end'; }
      if (t === 'ImageView') { let src = A(n, 'src').split('/')[1]; if (hum != null && /^hw_/.test(src)) src = PET[hum]; if (id === 'wfCeu') src = hum === 3 ? 'wf_estrelas' : 'wf_gotas'; e.src = res[src]?.startsWith('data') ? res[src] : ''; s.objectFit = /Crop/.test(A(n, 'scaleType')) ? 'cover' : 'contain'; s.objectPosition = 'right bottom'; }
      if (t === 'TextView') { e.textContent = A(n, 'text'); s.fontSize = parseFloat(A(n, 'textSize')) + 'px'; s.fontWeight = /black/.test(A(n, 'fontFamily') || '') ? 900 : 700; const fora = !n.closest('[*|background="@drawable/painel"],[*|background="@drawable/botao"]') && bg !== 'botao', c = A(n, 'textColor'); s.color = hum > 1 && fora ? '#fff' : c ? cor(c) : '#2b1a1f'; const ml = +A(n, 'maxLines'); s.overflow = 'hidden'; if (ml === 1) { s.whiteSpace = 'nowrap'; s.textOverflow = 'ellipsis'; } if (/center/.test(g)) { s.display = 'flex'; s.alignItems = 'center'; s.justifyContent = 'center'; } s.lineHeight = 1.17; }
      if (t === 'ProgressBar') { const c = A(n, 'progressTint'); s.background = `linear-gradient(90deg,${c} ${A(n, 'progress')}%,#2b1a1f22 0)`; s.borderRadius = '9px'; }
      for (const f of n.children) e.append(faz(f, n, hum)); return e;
    }
    const dentroDoPainel = n => { for (let q = n; q; q = q.parentElement) if (/painel|botao/.test(A(q, 'background') || '')) return true; return false; };
    Element.prototype.closest = function () { return dentroDoPainel(this) ? this : null; };
    for (const n in lay) for (const hum of [0, 1, 2, 3]) { const x = new DOMParser().parseFromString(lay[n], 'text/xml').documentElement, c = document.createElement('div'); c.id = n + '_' + hum; c.style.cssText = `width:${TAM[n][0]}px;height:${TAM[n][1]}px;overflow:hidden;border-radius:28px`; c.append(faz(x, null, hum)); document.body.append(c); }
  }, { lay, res, TAM, FUNDO, PET });
  await p.waitForTimeout(500);
  if (process.argv[2] === '--previas') {
    const { execFileSync } = require('child_process'); await p.evaluate(() => { document.body.style.background = 'transparent'; });
    for (const [n, q] of [['widget', 'completo'], ['widget_dia', 'dia'], ['widget_corpo', 'corpo'], ['widget_dinheiro', 'dinheiro'], ['widget_zeca', 'zeca'], ['widget_agua', 'agua'], ['widget_treino', 'treino'], ['widget_fogo', 'fogo']]) {
      const f = `${require('os').tmpdir()}/wp_${process.pid}.png`; await (await p.$(`#${n}_0`)).screenshot({ path: f, omitBackground: true });
      execFileSync('python3', ['-I', '-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=86,method=6)', f, `${R}/drawable-nodpi/wp_${q}.webp`]); fs.unlinkSync(f);
    }
  } else await p.screenshot({ path: process.argv[2], fullPage: true });
  await b.close();
})();
