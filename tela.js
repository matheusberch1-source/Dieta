/* ---------- o Zeca usa o que está na tela: empurra cartão, se apoia no botão e olha o gráfico ---------- */
Z("empurrao","Empurrar o cartão","truque",1700,{a:"- frente frente frente frente -",b:"- meio meio meio meio -",e:"bravo bravo aperta feliz",m:"dentes dentes ri",r:"0 -8 -12 -12 -8 0",hx:"0 -10 -16 -16 0"});
Z("apoiabotao","Se apoiar no botão","truque",1900,{y:"0 -34 0 -26 0 0",sy:"1 1.05 .9 1.04 .93 1",a:"- lado baixo lado baixo -",b:"- esq2 - esq2 - -",e:"feliz grande feliz",m:"ri o ri",t:"0 -16 14 -12 8 0"});
Z("veografico","Olhar o gráfico","truque",3000,{a:"- lado lado queixo queixo -",e:"serio serio brilho feliz",m:"onda sorrisinho ri",h:"0 6 6 -4 0",hy:"0 6 6 0 0"});
const empurraCard=()=>{
  const d=Solto.poleiro,p=zecaVivo();if(!d?.el||d.casa||!p||p.now||calm()||!d.el.matches(".card,.fold,.plan"))return false;const lado=d.lado<0?1:-1;p.play("empurrao",{quiet:1});
  d.el.animate([{transform:"none"},{transform:`translateX(${lado*3}px)`,offset:.25},{transform:`translateX(${lado*9}px) rotate(${lado*.25}deg)`,offset:.6},{transform:`translateX(${-lado*2}px)`,offset:.82},{transform:"none"}],{duration:1700,easing:"ease-in-out"});self.somMov?.("pouso");return true};
const apoiaBotao=()=>{
  const d=Solto.poleiro,p=zecaVivo();if(!d?.el||d.casa||!p||p.now||calm()||!d.el.matches("button"))return false;p.play("apoiabotao",{quiet:1});
  for(const t of[760,1520])setTimeout(()=>{if(Solto.poleiro!==d||!d.el.isConnected)return;self.somMov?.("pouso");d.el.animate([{transform:"none"},{transform:"scale(.97) translateY(3px)"},{transform:"scale(1.01)"},{transform:"none"}],{duration:280,easing:"ease-out"})},t);return true};
const graficoAVista=()=>[...viewNow().querySelectorAll('svg[role="img"][aria-label]')].find(s=>{if(!/^Evolução|barras/.test(s.getAttribute("aria-label"))||!s.getClientRects().length)return false;const r=s.getBoundingClientRect();return r.width>innerWidth*.5&&r.height>60&&r.top>50&&r.bottom<navTopo()-10});
const olhaGrafico=()=>{
  const p=zecaVivo(),s=p&&!p.now&&!calm()&&graficoAVista();if(!s||Solto.olhou&&performance.now()-Solto.olhou<45000)return false;Solto.olhou=performance.now();
  const r=s.getBoundingClientRect(),d=Solto.poleiro,X=r.left+r.width*.9;if(d&&!d.lat&&!d.fora)p.lado=X>Solto.x?-1:1;const k=1/zUn(Solto.s);
  /* o olhar anda pelo gráfico, do começo ao último dia */
  const t0=performance.now(),segue=()=>{if(!p.root.isConnected||Solto.poleiro!==d||performance.now()-t0>2600)return p.aim(null);const u=Math.min(1,(performance.now()-t0)/2000),x=r.left+r.width*(.08+.84*u);p.aim([480+(x-Solto.x)*k*(p.lado<0?-1:1),960+(r.top+r.height/2-(Solto.y-scrollY))*k]);requestAnimationFrame(segue)};segue();p.play("veografico",{quiet:1});
  const g=s.querySelectorAll(".brs path");if(g.length)setTimeout(()=>g[g.length-1].animate?.([{opacity:1},{opacity:.45},{opacity:1}],{duration:700}),1900);return true};
const fazTela=atividade;atividade=()=>{const d=Solto.poleiro,p=zecaVivo();if(p&&d&&!d.lat&&!d.fora&&!Solto.some&&zecaMode()!=="sono"&&performance.now()>=(Solto.acorda||0)){const r=Math.random();if(r<.3&&olhaGrafico())return;if(r<.5&&apoiaBotao())return;if(r<.24&&empurraCard())return}fazTela()};
