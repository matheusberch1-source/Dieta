/* ---------- telas arejadas: um cartão para cada coisa, sem contorno, sem explicação à vista; o resto abre com um toque ---------- */

/* ---- Hoje: um lugar só para comida ---- */
temCard=function(){
  if(!ready)return;let c=$("temBox");if(!c){c=el("div");c.id="temBox";$("say").after(c)}
  const meal=refAgora(),ja=day(todayK()).items.some(i=>i.meal===meal);let v=null;try{v=JSON.parse(pref("temHoje")||"null")}catch{}if(v?.d!==todayK()||v.meal!==meal||ja)v=null;
  const k=[meal,ja,v?.txt||""].join("|");if(c.dataset.k===k)return;c.dataset.k=k;c.classList.toggle("feito",ja);
  c.replaceChildren(button(`🍽️ O que tem de ${REF_N[meal]}?`,()=>pedeTem(refAgora()),"wide falaT"));
  if(v)c.append(button(`<span>Você disse: ${esc(v.txt.length>60?v.txt.slice(0,58)+"…":v.txt)}</span><small>toque para ver o prato</small>`,()=>montaTem(v.txt,meal),"plan wide temV"));
};
/* água: um botão; segurar abre as outras quantidades */
function soma_agua(v){const t=todayK(),x=day(t);x.water=Math.max(0,x.water+v);save(t,x)}
function aguaMais(){const d=dialog("Água",'<div class="grid2 aguaM"></div>'),g=$("dlg").querySelector(".aguaM");for(const v of[500,350,750,1000,-250,-500])g.append(button(v>0?`+${v} ml`:`Tirar ${-v} ml`,()=>{$("dlg").close();soma_agua(v)},v>0?"b":""));d.closeBtn()}
function aguaUma(){
  const w=$("water"),box=w?.querySelector(".water");if(!box||box.dataset.uma)return;box.dataset.uma=1;box.classList.add("tres");const abreMais=()=>{vib(20);aguaMais()};box.replaceChildren();
  for(const v of self.FERR?.copos3()||[250,350,500]){let abriu=0,t=0;const larga=()=>clearTimeout(t),abre=()=>{larga();if(abriu)return;abriu=1;abreMais();setTimeout(()=>{abriu=0},700)};
    const b=button(`+${pt(v)} ml`,()=>{if(abriu){abriu=0;return}soma_agua(v);if(pref("aguaDica")!=="1"){pref("aguaDica","1");toast("Segure um botão para outras quantidades ou para tirar.")}},"b");b.setAttribute("aria-label",`Somar ${v} ml de água. Segure para outras quantidades`);
    b.onpointerdown=()=>{larga();t=setTimeout(abre,480)};b.onpointerup=b.onpointerleave=b.onpointercancel=larga;b.oncontextmenu=e=>{e.preventDefault();abre()};box.append(b)}
  self.FERR?.linhaAgua();
}
/* dias seguidos: só o fogo e o número; a semana aparece ao tocar */
function fogoToca(){const b=$("streak"),n=b?.querySelector(".n");if(!n||n.dataset.toca)return;n.dataset.toca=1;n.setAttribute("role","button");n.tabIndex=0;n.setAttribute("aria-label","Dias seguidos. Toque para ver a semana");const f=()=>{const a=b.classList.toggle("sem_");n.setAttribute("aria-expanded",a);self.confere?.(true);setTimeout(()=>confere(true),60)};n.onclick=f;n.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}}

/* ---- explicação só para quem quer: um "?" ao lado do título ---- */
function dicas(caixa){
  if(!caixa)return;for(const c of caixa.querySelectorAll(".card")){if(c.dataset.dica&&c.id!=="water")continue;const h=c.querySelector(":scope>h2,:scope>.top"),l=[...c.querySelectorAll(":scope>.note")].filter(n=>n.textContent.trim()&&!n.querySelector("b,button,input"));if(!h||!l.length)continue;
    c.dataset.dica=1;l.forEach(n=>n.classList.add("dicaT"));if(c.id==="water"){const b=h.firstElementChild;b.classList.add("temDica");b.onclick=()=>c.classList.toggle("dicaA");continue}
    const b=button("?",()=>b.setAttribute("aria-expanded",c.classList.toggle("dicaA")),"dicaB");b.setAttribute("aria-label","Saber mais");b.setAttribute("aria-expanded",false);h.append(b)}
}

/* ---- Treino: na frente só o do dia; tudo mais em "Outros treinos" ---- */
const muscAr=musculacao;musculacao=function(box){
  muscAr(box);if(session())return;const c=box.querySelector(".comeca")?.closest(".card"),o=c?.querySelector(".outros");if(!o)return;c.classList.add("doDia");c.querySelector(":scope>h2")?.classList.add("sr");
  const m=o.querySelector(".miolo");for(const q of[...c.querySelectorAll(":scope>.p12b,:scope>.cargas")])m.prepend(q);
  o.open=!!mostra_.treino;o.ontoggle=()=>{if(!!mostra_.treino!==o.open){mostra_.treino=o.open;enxugaTudo()}};
};
/* faltou: uma linha e um botão */
const remontaAr=remontaCard;remontaCard=function(){
  const c=remontaAr();if(!c)return null;const r=remonta(),l=el("div","card remonta umaL");l.append(el("b",null,`Faltou ${r.foi.join(" e ")}`),button("Rearrumar",()=>{const d=dialog("A semana fica assim","");for(const n of[...c.children].slice(1))d.append(n);d.classList?.add("remontaD");d.addEventListener("click",e=>{if(e.target.closest(".grid2 button"))$("dlg").close()});d.closeBtn()},"primary"));return l;
};
/* ---- Corrida: botão e meta do mês em um cartão; o resto guardado ---- */
USA.corrida=c=>c.matches(".correC")||!!c.querySelector(".correC");MAIS_T.corrida="Mais da corrida";
function correUm(){
  const B=$("treinoBody"),c=B.querySelector(".correC");if(!c)return false;const k=$("kmMes");
  if(k&&k.parentNode!==c){k.classList.remove("card");k.querySelector("h2")?.remove();k.querySelector(".note")?.classList.add("dicaT");const b=k.querySelector("button");if(k.querySelector(".trilha")){b.remove();const q=k.querySelector(".stage");if(q){closeLayer(q)}k.querySelector(".trilha span")?.remove();k.setAttribute("role","button");k.tabIndex=0;k.setAttribute("aria-label","Meta de km do mês. Toque para mudar");k.onclick=askKm;k.onkeydown=e=>{if(e.key==="Enter")askKm()}}else b.className="wide";c.append(k)}
  return true;
}
const enxAr=enxugaTudo;enxugaTudo=function(){
  enxAr();if(!ready)return;const B=$("treinoBody"),livre=!session()&&!gps()?.on&&!tread();
  if(sub==="run"&&livre&&correUm()){enxuga("corrida",B);const pd=B.nextElementSibling;if(pd?.matches("details"))pd.classList.toggle("fora_",!mostra_.corrida&&pref("olhar")!=="0")}
  if(sub==="musc"&&livre){const o=B.querySelector(".outros");if(o&&o.open!==!!mostra_.treino)o.open=!!mostra_.treino;B.querySelector(":scope>.maisL")?.classList.add("sr");dicas(B)}
};
const vaiAr=vaiPara;vaiPara=function(t,alvo){if(t==="treino"&&alvo&&alvo!=="Corrida")mostra_.corrida=true;return vaiAr(t,alvo)};

/* ---- o botão + fica só na tela Hoje ---- */
const dedaoAr=dedao;dedao=function(){dedaoAr();const b=$("mao");if(b&&tabNow()!==0){b.hidden=true;fechaMao()}};
const showAr=show;show=(...a)=>{const r=showAr(...a);if(ready){dedao();enxugaTudo()}return r};
const renderAr=self.renderIdeias;self.renderIdeias=()=>{renderAr();if(!ready)return;aguaUma();fogoToca();dicas($("water").parentNode)};
const readyAr=self.afterReady;self.afterReady=()=>{readyAr();if(!ready)return;aguaUma();fogoToca();dicas($("v-hoje"));enxugaTudo();dedao()};

document.head.append(Object.assign(document.createElement("style"),{textContent:`
#logo{display:none}
main,.view{gap:16px}.card,.fold,.g3,.p12>div,#temBox.feito{border-color:transparent}nav,dialog{border-color:transparent}button,input,select{border-color:transparent}:root[data-theme=light] .card,:root[data-theme=light] .fold{box-shadow:0 1px 2px #1b3b2f0d}#v-hoje>#streak{box-shadow:none}
#streak .say,.canto .diz{border-color:transparent!important}.card .item:first-of-type{border-top-color:transparent}
.cal .has{border-color:transparent;background:color-mix(in srgb,var(--leaf) 26%,var(--card));font-weight:700}.cal button:not(.has):not(.primary){background:none}.cal .primary{background:var(--brand)}#treinoTabs button{white-space:nowrap;padding-inline:2px;font-size:14px;letter-spacing:-.2px}#treinoTabs .ic{margin-right:.25em}#kmMes .trilha{height:16px;margin:0}
#reg{padding:14px}#temBox{border:0;margin-top:10px}#temBox .falaT{min-height:54px;font-size:18px;font-weight:800;border-radius:99px;margin:0;background:color-mix(in srgb,var(--brand) 24%,var(--card))}#temBox.feito .falaT{min-height:48px;font-size:16px;margin:0;background:var(--soft)}
#streak .week{display:none}#streak.sem_ .week{display:flex}#streak .n{cursor:pointer;padding:6px 10px 6px 0;min-height:44px;display:inline-flex;align-items:center}
#water .top{align-items:center}#water .water{grid-template-columns:1fr}#water .water .b{min-height:54px;font-size:18px;font-weight:800;border-radius:99px;touch-action:manipulation;-webkit-touch-callout:none;user-select:none}#water .bar{margin-bottom:12px}.temDica{cursor:pointer}.aguaM button{min-height:56px;font-size:17px}.aguaM .b{background:var(--blue);color:#04202e}
.dicaT{display:none!important}.dicaA .dicaT{display:block!important}.dicaB{width:32px;height:32px;padding:0;border-radius:50%;font-size:15px;margin-left:8px;color:var(--muted);vertical-align:middle;position:relative}.dicaB::after{content:"";position:absolute;inset:-8px}
.sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0;padding:0;min-height:0!important}
.doDia{display:grid;gap:6px}.doDia .comeca{padding:24px 20px;font-size:23px;font-weight:900;border-radius:20px;margin:0}.doDia .comeca small{font-size:15px;margin-top:4px}.doDia .outros{background:none;margin:0}.doDia .outros>summary{padding:14px 6px 4px}
.umaL{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 10px 10px 18px}.umaL button{min-height:46px;padding:0 20px}
.correC #kmMes{padding-top:16px;cursor:pointer;min-width:0}.correC>.note{display:none}
#g3_gastos{border-radius:22px 22px 0 0}#g3_contasF{border-radius:0}#g3_guardF{border-radius:0 0 22px 22px}.g3{margin-bottom:0;border:0;box-shadow:none!important}#g3_contasF,#g3_guardF{margin-top:-16px}#g3_contasF>summary,#g3_guardF>summary{position:relative}#g3_contasF>summary::before,#g3_guardF>summary::before{content:""!important;position:absolute;left:60px;right:18px;top:0;height:1px;background:var(--line);opacity:.6}
`}));
