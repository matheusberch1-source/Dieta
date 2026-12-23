/* ---------- arrastar entre abas, tela inicial limpa, botão voltar e montagem ---------- */
const isShown=n=>n&&!n.hidden;
const tabNow=()=>TABS.findIndex(t=>!$("v-"+t[0]).hidden);
(()=>{
  const m=document.querySelector("main");let s=null;
  const scrolls=n=>{for(;n&&n!==m;n=n.parentElement){if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return true}return false};
  const clear=()=>{for(const[t]of TABS){const v=$("v-"+t);v.style.transform=v.style.transition=v.style.position=v.style.left=v.style.right=v.style.top="";v.classList.remove("desliza")}document.documentElement.classList.remove("arrasta")};
  addEventListener("touchstart",e=>{
    if(s?.lock||e.touches.length>1){if(s&&!s.done)finish(0);return}s=null;if($("dlg").open||document.querySelector("body>#den,body>.jogao,#studio,#party,#tour,#jogo,#zen"))return;
    if(!e.target.closest("main")||e.target.closest("input,textarea,select,.stage,svg[data-drag]")||scrolls(e.target))return;s={x:e.touches[0].clientX,y:e.touches[0].clientY,t:performance.now(),i:tabNow(),dx:0,lock:false};
  },{passive:true});
  addEventListener("touchmove",e=>{
    if(!s||s.done)return;const x=e.touches[0].clientX,y=e.touches[0].clientY,dx=x-s.x,dy=y-s.y;
    if(!s.lock){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx))return void(s=null);if(Math.abs(dx)<14||Math.abs(dx)<Math.abs(dy)*1.6)return;s.lock=true;s.x=x;s.w=innerWidth;document.documentElement.classList.add("arrasta");return}
    if(e.cancelable)e.preventDefault();s.dx=x-s.x;const d=s.dx<0?1:-1,j=s.i+d,cur=$("v-"+TABS[s.i][0]);
    if(s.j!==j){if(s.j!=null&&TABS[s.j]){const o=$("v-"+TABS[s.j][0]);o.hidden=true;o.classList.remove("desliza");o.style.cssText=""}s.j=j;const n=TABS[j]&&$("v-"+TABS[j][0]);if(n){if(TABS[j][0]==="treino")renderTreino();n.hidden=false;n.classList.add("desliza");const r=cur.getBoundingClientRect();Object.assign(n.style,{position:"fixed",left:r.left+"px",width:r.width+"px",top:Math.max(70,$("top").getBoundingClientRect().bottom+12)+"px"})}}
    const n=TABS[j]&&$("v-"+TABS[j][0]),k=n?s.dx:s.dx*.25;cur.style.transform=`translateX(${k}px)`;if(n)n.style.transform=`translateX(${k+d*s.w}px)`;
  },{passive:false});
  const finish=vel=>{
    const q=s;if(!q)return;if(!q.lock||q.done){if(!q.done)s=null;return}q.done=true;const d=q.dx<0?1:-1,n=q.j===q.i+d&&TABS[q.j]&&$("v-"+TABS[q.j][0]),cur=$("v-"+TABS[q.i][0]),go=n&&q.dx&&(Math.abs(q.dx)>q.w*.3||vel*-d>.45);
    const ms=calm()?0:200;for(const v of[cur,n])if(v)v.style.transition=`transform ${ms}ms cubic-bezier(.2,.8,.2,1)`;
    cur.style.transform=go?`translateX(${-d*q.w}px)`:"none";if(n)n.style.transform=go?"none":`translateX(${d*q.w}px)`;
    setTimeout(()=>{if(n)n.style.width="";clear();if(go){vib(12);$("v-"+TABS[q.j][0]).style.animation="none";show(TABS[q.j][0])}else if(n)n.hidden=true;s=null},ms+10)};
  addEventListener("touchend",()=>finish(s?s.dx/Math.max(1,performance.now()-s.t):0));addEventListener("touchcancel",()=>finish(0));
})();

/* tela inicial: Zeca grande em cima, o essencial embaixo e o resto recolhido */
function cleanHome(){
  if($("maisHoje"))return;
  const f=el("details","fold",'<summary>➕ Mais de hoje</summary><div class="miolo" id="maisHoje"></div>'),box=()=>f.querySelector("#maisHoje"),v=$("v-hoje");v.append(f);
  const foldOf=id=>$(id)?.closest("details");
  const eat=el("details","fold",'<summary>🍽️ O que comi hoje <small id="nComi"></small></summary><div class="miolo" id="comiBox"></div>');$("water").after(eat);eat.querySelector("#comiBox").append($("meals"));eat.open=pref("comi")!=="0";eat.addEventListener("toggle",()=>pref("comi",eat.open?"1":"0"));
  eat.after(foldOf("sugg"));$("sugg").closest(".card").prepend(button("🍽️ Montar meu prato",plateBox,"wide primary montar"));
  for(const n of[foldOf("missBox"),$("moodBox"),foldOf("suplBox")])if(n)box().append(n);
  const h=$("photo");h.after($("quick"));
  for(const b of document.querySelectorAll("#v-hoje button"))if(b.textContent.includes("Cantinho"))b.remove();
}
function homeZeca(){
  const st=$("streak")?.querySelector(".stage");if(!st)return;
  if(!st.dataset.toque){st.dataset.toque=1;st.onclick=null;let n=0;touchPet(st,{home:1,care:careSoon,say:t=>{const b=$("streak").querySelector(".say"),l=phrase(streakInfo());b.textContent=n++%2?l[(n>>1)%l.length]:t;b.style.animation="none";void b.offsetWidth;b.style.animation=""}})}
  const box=$("streak");let h=box.querySelector(".casa");if(!h){h=button("🏠 Brincar com o "+zName(),()=>den(),"wide casa");box.append(h)}const t="Brincar com o "+zName();if(h.dataset.t!==t){h.dataset.t=t;h.innerHTML="🏠 "+esc(t)}
  let g=box.querySelector(".gift");if(giftWeek()){if(!g){g=button("🎁 Presente da semana!",openGift,"wide primary gift");box.append(g)}}else g?.remove();
  const c=day(todayK()).items.length;$("nComi")&&($("nComi").textContent=c?`${c} ${c===1?"item":"itens"}`:"nada ainda");
}
/* conversa puxada por ele, uma por vez, também na tela inicial */
let papoKey="";
function homePapo(){
  let b=$("papo");if(!b){b=el("div","card");b.id="papo";$("streak").after(b)}
  const t=papo(),k=t?t.id+todayK():"";if(!t){b.hidden=true;papoKey="";return}if(k===papoKey)return;papoKey=k;b.hidden=false;
  b.innerHTML=`<p><b>${esc(zName())}:</b> ${esc(t.q)}</p><div class="chat"></div>`;for(const o of t.opts)b.lastChild.append(button(o.label,()=>{const r=o.run();act(r,"toque","fala");homePapo()}));
}
/* botão voltar do Android: fecha o que estiver aberto antes de sair */
self.onBack=()=>{
  if($("dlg").open){$("dlg").close();return true}
  for(const id of["tour","fotoz","cipo","memoria","tambor","prato","jogo","zen","party","studio"]){const n=$(id);if(n){const b=n.querySelector(".sair");b?b.click():id==="tour"?(pref("tour","1"),closeLayer(n)):[...n.querySelectorAll("button")].at(-1)?.click();if($(id)===n)closeLayer(n);return true}}
  if($("den")){closeDen();return true}
  if(tabNow()>0){show("hoje");return true}return false;
};
const vivoBefore=self.renderIdeias;self.renderIdeias=()=>{vivoBefore();if(!$("maisHoje"))return;homeZeca();homePapo()};
const readyMais=self.afterReady;
self.afterReady=()=>{readyMais();cleanHome();homeZeca();homePapo();wear();self.Android?.voice?.(voiceRate())};
/* vibração leve em todo botão */
document.addEventListener("click",e=>{const b=e.target.closest?.("button");if(b&&!b.closest(".jogao,#den"))vib(6)},true);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&parrotOn){parrotOn=false;self.Android?.parrot?.(false);drawDen()}});
/* o macaco no meio da barra leva para a casa dele */
(()=>{const b=node('<button type="button" id="t-zeca" aria-label="Casa do Zeca"><b><span data-emoji>🐵</span></b>Zeca</button>');b.onclick=()=>{if(ready)den()};$("t-treino").after(b)})();
(()=>{const css=document.createElement("style");css.textContent=`
html{overflow-x:clip}main{overflow-x:clip}.desliza{animation:none!important}.arrasta main .view{will-change:transform}
#streak .top{display:block;text-align:center}#streak .spot{display:grid;place-items:center}#streak .stage{width:min(62vw,250px)}#streak .top>div:last-child{display:grid;grid-template-columns:auto 1fr;gap:0 12px;align-items:center;text-align:left;margin-top:4px}#streak .n{font-size:34px}#streak .status{grid-row:2;grid-column:1/3}#streak .week{margin:0}
#streak .say{text-align:center}#streak .say::before{left:50%}#streak{padding-top:34px}#streak .casa,#streak .gift{margin-top:10px}
#papo p{margin:0;text-align:center}.miolo{display:grid;gap:12px;padding:0 10px 12px}summary small{margin-left:8px}
#v-hoje #mic{width:92px;height:92px;margin-bottom:10px}
nav button{padding:8px 0}nav b{width:52px}
`;document.head.append(css)})();
if(ready)self.afterReady();
