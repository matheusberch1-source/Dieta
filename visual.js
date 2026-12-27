/* ---------- visual do app: cartões chapados, tinta escura e movimentos de mola ---------- */
/* escolhido pela pessoa em fotos. As cores ficam numa folha parada atrás de tudo: a tela rola sem repintar o fundo. */

/* ---- a cor das barras do celular é a mesma do alto da tela ---- */
const BARRA_V={dia:"#f6f3f0",noite:"#16100f"};
const temaVisual=theme;theme=function(...a){
  const r=temaVisual(...a),d=document.documentElement,dia=d.dataset.theme==="light";if(dia||!d.dataset.tema)self.Android?.bars?.(dia?self.Android.body?BARRA_V.dia:"#0b1511":BARRA_V.noite);return r;
};

/* ---- mola: vai, passa um pouco do ponto e assenta. Tudo em "transform" e "opacity", que o celular anima sozinho, no ritmo da tela dele ---- */
const MOLA=(()=>{const n=40,z=.62,w=2*Math.PI*1.15,wd=w*Math.sqrt(1-z*z),l=[];for(let i=0;i<=n;i++){const t=i/n;l.push(i===n?1:+(1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))).toFixed(4))}const s=`linear(${l.join()})`;return self.CSS?.supports?.("transition-timing-function",s)?s:"cubic-bezier(.2,1.25,.35,1)"})();
document.documentElement.style.setProperty("--mola",MOLA);
/* os cartões que estão à vista sobem um depois do outro; o canto do Zeca fica no lugar, para ele não perder o chão */
function molaCartoes(v){
  if(calm()||!v)return;const l=[];for(const n of v.children)n.classList.contains("view")?l.push(...n.children):l.push(n);let i=0;
  for(const n of l){if(n.matches(".canto,#streak,#solto")||!n.offsetHeight)continue;const r=n.getBoundingClientRect();if(r.top>innerHeight)break;if(r.bottom<0)continue;
    n.animate([{transform:"translateY(44px) scale(.97)",opacity:0},{opacity:1,offset:.3},{transform:"none",opacity:1}],{duration:560,delay:i++*38,easing:MOLA,fill:"backwards"})}
}
/* anéis e barras enchem do zero */
function encheTudo(v){
  if(calm()||!v)return;const vis=n=>{const r=n.getBoundingClientRect();return r.height&&r.top<innerHeight&&r.bottom>0};
  let i=0;for(const c of v.querySelectorAll(".dia4 circle[stroke-dasharray],.anel circle[stroke-dasharray]"))if(vis(c)){const[,t]=c.getAttribute("stroke-dasharray").split(" ");c.animate([{strokeDasharray:`0 ${t}`},{strokeDasharray:c.getAttribute("stroke-dasharray")}],{duration:900,delay:120+i++*70,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"})}
  for(const b of v.querySelectorAll(".bar>i"))if(vis(b.parentNode))b.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:800,delay:120,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"});
}
const entraTela=(cartoes=true)=>{const v=viewNow();if(cartoes)molaCartoes(v);encheTudo(v)};
const showVisual=show;show=(...a)=>{const de=tabNow(),dedo=document.documentElement.classList.contains("arrasta"),r=showVisual(...a);if(ready&&!trocando&&de!==tabNow())entraTela(!dedo);return r};
const readyVisual=self.afterReady;self.afterReady=()=>{
  readyVisual();if(!ready)return;
  /* quem tinha outro tema passa uma vez para o par novo; depois disso vale o que escolher em Ajustes */
  if(pref("visual47")!=="1"){pref("visual47","1");pref("claro","auto");pref("tema","selva");theme()}
  requestAnimationFrame(()=>entraTela());
};
if(!$("fundo")){const f=el("div");f.id="fundo";f.setAttribute("aria-hidden","true");document.body.prepend(f)}

(()=>{const P=":root:not([data-tema=oceano]):not([data-tema=poente]):not([data-tema=preto])",D=`${P}[data-theme=light]`,N=`${P}:not([data-theme=light])`,C="main .card:not(#streak):not(.fold .card):not(.g3 .card):not(.card .card)",F="main .fold:not(.card .fold):not(.g3 .fold):not(.fold .fold)";
document.head.append(Object.assign(document.createElement("style"),{textContent:`
#fundo{position:fixed;inset:0;z-index:-2;pointer-events:none;transform:translateZ(0)}
/* formas, para todos os temas */
main,.view{gap:14px}.view{animation:none}.card,.fold{border-radius:28px}main .card:not(details){padding:18px}#reg.card{padding:14px}#v-hoje>#streak.card{padding:0}:is(.fold,.g3) .card:not(details){padding:0 16px 16px}main .card.umaL{padding:12px 12px 12px 20px}
#top h1{font-size:31px;font-weight:900;letter-spacing:-1px}#g3_gastos{border-radius:28px 28px 0 0}#g3_guardF{border-radius:0 0 28px 28px}#v-fin{gap:14px}#g3_contasF,#g3_guardF{margin-top:-14px}
.wide:not(.plan),#quick button,#treinoTabs button,.refe select{border-radius:99px}.doDia .comeca{border-radius:26px;text-align:center;padding:28px 18px;font-size:25px}.finH>b{font-weight:900;letter-spacing:-2px}#water .top b{font-weight:900}
nav b{height:36px;width:62px}.dia4 b{font-weight:800}dialog{border-radius:28px}
button{transition:transform .5s var(--mola)}button:not(#mao):not(.view button[disabled]):active{transform:scale(.93);transition:transform .07s}summary{transition:transform .5s var(--mola)}summary:active{transform:scale(.98);transition:transform .07s}.bar>i{transform-origin:0 50%}
${P} #ceu:not(.cena){display:none}${P} body{background:var(--bg)}

/* cores da versão 75: branco quente, tinta escura e cartões chapados */
${P}{--brand:#ffb02e;--ink:#2b1a1f;--prot:#ff6b57;--carb:#ffc52e;--gord:#a98bff;--agua:#45aefc}
${D}{--bg:#f6f3f0;--card:#fff;--soft:#f1ece8;--line:#e4dcd7;--fg:#2b1a1f;--muted:#6b5d61;--nav:#fff;--tinta:#2b1a1f;--papel:#fff;--leaf:#17834a;--blue:#1377c9;--kcal:#d97a00;--orange:#c46200;--red:#cf3f2a;--copo:#e6f3fc}
${N}{--bg:#16100f;--card:#251b1a;--soft:#352826;--line:#453633;--fg:#fff5ef;--muted:#cdbcb5;--nav:#251b1a;--tinta:#fff5ef;--papel:#2b1a1f;--leaf:#5fdc92;--blue:#64bcff;--kcal:#ffc04a;--orange:#ffa75c;--red:#ff8a75;--copo:#22384a}
${P} #fundo{background:var(--bg)!important}
${P} :is(${C},${F},.g3){background:var(--card);border-color:transparent;box-shadow:none!important}
${D} #reg input,${D} .finA input{background:var(--soft)}
nav{left:14px!important;right:14px!important;bottom:calc(12px + env(safe-area-inset-bottom))!important;padding:7px 6px!important;border-radius:99px!important;border:0!important;background:var(--nav)!important;box-shadow:0 8px 26px #2b140a29!important;max-width:480px;margin:auto}${N} nav{box-shadow:0 6px 18px #0006!important}
main{padding-bottom:calc(120px + env(safe-area-inset-bottom))!important}#mao{bottom:calc(112px + env(safe-area-inset-bottom))!important}.maoL{bottom:calc(182px + env(safe-area-inset-bottom))}#toast{bottom:calc(106px + env(safe-area-inset-bottom))}body.comMao #toast{bottom:calc(182px + env(safe-area-inset-bottom))}#toast{background:#2b1a1f!important;color:#fff!important;border:0!important;padding:12px 18px;box-shadow:0 8px 24px #0004}#toast button{background:transparent!important;color:inherit!important;border:1.5px solid currentColor!important;box-shadow:none!important}
${P} body::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(78px + env(safe-area-inset-bottom));z-index:3;pointer-events:none;background:linear-gradient(transparent,var(--bg) 70%)}
${P} .bar,${P} .correC #kmMes .trilha{background:var(--soft)}
${P} #water .b{background:color-mix(in srgb,var(--agua) 22%,var(--card));color:var(--fg);border-color:transparent;box-shadow:none}${P} #water .bar i{background:var(--agua)}${D} .aguaM .b{background:#0b62b8;color:#fff}
/* o botão principal é o mesmo nos dois */
${P} :is(.primary,#reg #send,#mao){--ink:var(--papel);background:var(--tinta);color:var(--papel);border-color:transparent;box-shadow:none}${P} :is(.primary,#reg #send,#mao) .ic{color:inherit}
${P} nav button[aria-selected=true] b{background:var(--tinta);color:var(--papel);box-shadow:none}${P} nav button[aria-selected=true] b .ic{color:inherit}
:is(.wide.primary,.comeca){border-radius:99px!important;font-weight:900}
@media(prefers-reduced-motion:reduce){button,summary,button:active{transition:none!important}}
`}))})();
if(ready)theme();
