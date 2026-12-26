/* ---------- visual da versão 47: vidro colorido de dia, escuro com luz à noite, e movimentos de mola ---------- */
/* escolhido pela pessoa em fotos. As cores ficam numa folha parada atrás de tudo: a tela rola sem repintar o fundo. */

/* ---- a cor das barras do celular é a mesma do alto da tela ---- */
const BARRA_V={dia:"#cdeefb",noite:"#0b0d11"};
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

/* dia: vidro colorido */
${D}{--bg:#eaf6f5;--soft:#e1f0ef;--line:#d3e3e4;--fg:#10201c;--muted:#3b524b;--nav:#fff}
${D} #fundo{background:linear-gradient(#cdeefb,#cdeefb00 90px),linear-gradient(0deg,#cdeefb,#cdeefb00 70px),radial-gradient(90% 420px at 100% 0,#ffd98a,#ffd98a00),radial-gradient(100% 520px at 0 90px,#8fe6ff,#8fe6ff00),radial-gradient(110% 560px at 100% 62%,#b9a8ff99,#b9a8ff00),radial-gradient(110% 480px at 0 100%,#7ff0b8aa,#7ff0b800),#eaf6f5}
${D} :is(${C},${F},.g3){--soft:#ffffffc4;background:linear-gradient(150deg,#ffffffdb,#ffffff96);border:1.5px solid #ffffffe0;box-shadow:0 6px 18px #2a5a6a1f!important}${D} .g3{border-width:0 1.5px}${D} #g3_gastos{border-top-width:1.5px}${D} #g3_guardF{border-bottom-width:1.5px}
${D} :is(#treinoTabs button:not(.primary),#top button,.canto .diz,#streak .say,.casa,.papear,#maisOlhar,.maisL){background-color:#ffffffc4}${D} #reg input,${D} .finA input{background:#fff}
${D} nav{left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));padding:8px 6px;border-radius:32px;background:#fff;border:0;box-shadow:0 8px 24px #1b3b4b30;max-width:480px;margin:auto}
${D} main{padding-bottom:calc(124px + env(safe-area-inset-bottom))}${D} #mao{bottom:calc(118px + env(safe-area-inset-bottom))}#mao{bottom:calc(118px + env(safe-area-inset-bottom))!important}.maoL{bottom:calc(186px + env(safe-area-inset-bottom))}${D} #toast{bottom:calc(110px + env(safe-area-inset-bottom))}${D} body.comMao #toast{bottom:calc(182px + env(safe-area-inset-bottom))}
${D} #water .b{background:linear-gradient(140deg,#0b84d6,#1d5fe0);color:#fff;box-shadow:0 6px 16px #1d5fe03d}${D} #water .bar i{background:linear-gradient(90deg,#0b84d6,#25b8e8)}

${D} body::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(84px + env(safe-area-inset-bottom));z-index:3;pointer-events:none;background:linear-gradient(#cdeefb00,#cdeefb 62%)}
${D} .bar,${D} .correC #kmMes .trilha{background:#cfe0e2}${D} #streak .n{color:#b05400}${D} .aguaM .b{background:#0b62b8;color:#fff}

/* noite: escuro com luz */
${N}{--bg:#07090c;--card:#141920;--soft:#1f262f;--line:#2b3440;--fg:#f5f8fb;--muted:#aeb9c6;--nav:#0d1116;--blue:#3ad3ff;--leaf:#5ef08a;--kcal:#ffc53d}
${N} #fundo{background:linear-gradient(#0b0d11,#0b0d1100 70px),radial-gradient(120% 460px at 80% -60px,#ff7a1a5c,#ff7a1a00),radial-gradient(90% 420px at 0 0,#ffc53d30,#ffc53d00),radial-gradient(100% 420px at 0 100%,#1f6bff26,#1f6bff00),#07090c}
${N} :is(${C},${F},.g3){background:linear-gradient(180deg,#1a2028,#12161b);box-shadow:inset 0 1px 0 #ffffff14!important;border-color:transparent}${N} :is(#g3_contasF,#g3_guardF){box-shadow:none!important}
${N} nav{border:0;background:#0b0d11}
${N} #water .b{background:linear-gradient(135deg,#4be0ff,#2b95ff);color:#001a2c;box-shadow:0 0 22px #2aa6ff4d}${N} #water .bar i{background:linear-gradient(90deg,#1f8bff,#4be0ff);box-shadow:0 0 12px #2aa6ff99}

/* o botão principal é o mesmo nos dois */
${P} :is(.primary,#reg #send,#mao){--ink:#2a1600;background:linear-gradient(140deg,#ffd94f,#ff9f33);color:#2a1600;border-color:transparent}${P} nav button[aria-selected=true] b{background:linear-gradient(140deg,#ffd94f,#ff9f33);color:#2a1600}
${D} :is(.wide.primary,#send,.comeca){box-shadow:0 6px 16px #ff9d2e47}${N} :is(.wide.primary,#send,.comeca){box-shadow:0 0 22px #ff9a2e4d}${N} nav button[aria-selected=true] b{box-shadow:0 0 18px #ff9a2e59}
@media(prefers-reduced-motion:reduce){button,summary,button:active{transition:none!important}}
`}))})();
if(ready)theme();
