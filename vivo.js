/* ---------- arrastar entre abas, tela inicial limpa, botão voltar e montagem ---------- */
const isShown=n=>n&&!n.hidden;
const tabNow=()=>TABS.findIndex(t=>!$("v-"+t[0]).hidden);
(()=>{
  const m=document.querySelector("main");let s=null;
  const ultima=()=>TABS.length-2;/* Ajustes abre pelo botão do alto */const scrolls=n=>{for(;n&&n!==m;n=n.parentElement){if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return true}return false};
  const clear=()=>{for(const[t]of TABS){const v=$("v-"+t);v.style.transform=v.style.transition=v.style.position=v.style.left=v.style.right=v.style.top="";v.classList.remove("desliza")}document.documentElement.classList.remove("arrasta")};
  addEventListener("touchstart",e=>{
    if(s?.lock||e.touches.length>1){if(s&&!s.done)finish(0);return}s=null;if($("dlg").open||document.querySelector("body>.jogao,body>.rx-tela,#studio,#party,#tour,#zen"))return;
    if(!e.target.closest("main")||e.target.closest("input,textarea,select,.stage,.z60-rive,.pega,.desl,input[type=range],svg[data-drag],.lchart svg,.cz")||scrolls(e.target))return;s={x:e.touches[0].clientX,y:e.touches[0].clientY,t:performance.now(),i:tabNow(),dx:0,lock:false};
  },{passive:true});
  addEventListener("touchmove",e=>{
    if(!s||s.done)return;const x=e.touches[0].clientX,y=e.touches[0].clientY,dx=x-s.x,dy=y-s.y;
    if(!s.lock){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx))return void(s=null);if(Math.abs(dx)<14||Math.abs(dx)<Math.abs(dy)*1.6)return;s.lock=true;s.x=x;s.w=innerWidth;document.documentElement.classList.add("arrasta");return}
    if(e.cancelable)e.preventDefault();s.dx=x-s.x;const d=s.dx<0?1:-1,j=s.i+d>ultima()||s.i>ultima()?-1:s.i+d,cur=$("v-"+TABS[s.i][0]);
    if(s.j!==j){if(s.j!=null&&TABS[s.j]){const o=$("v-"+TABS[s.j][0]);o.hidden=true;o.classList.remove("desliza");o.style.cssText=""}s.j=j;const n=TABS[j]&&$("v-"+TABS[j][0]);if(n){if(TABS[j][0]==="treino")renderTreino();n.hidden=false;n.classList.add("desliza");const r=cur.getBoundingClientRect();Object.assign(n.style,{position:"fixed",left:r.left+"px",width:r.width+"px",top:(self.ondeParou?.(TABS[j][0])?r.top+scrollY-ondeParou(TABS[j][0]):Math.max(70,$("top").getBoundingClientRect().bottom+12))+"px"})}}
    const n=TABS[j]&&$("v-"+TABS[j][0]),k=n?s.dx:s.dx*.25;cur.style.transform=`translateX(${k}px)`;self.arrastaZeca?.(k,s.w);if(n)n.style.transform=`translateX(${k+d*s.w}px)`;
  },{passive:false});
  const finish=vel=>{
    const q=s;if(!q)return;if(!q.lock||q.done){if(!q.done)s=null;return}q.done=true;const d=q.dx<0?1:-1,n=q.j===q.i+d&&TABS[q.j]&&$("v-"+TABS[q.j][0]),cur=$("v-"+TABS[q.i][0]),go=n&&q.dx&&(Math.abs(q.dx)>q.w*.3||vel*-d>.45);
    self.soltaZeca?.(!!go);const ms=calm()?0:200;for(const v of[cur,n])if(v)v.style.transition=`transform ${ms}ms cubic-bezier(.2,.8,.2,1)`;
    cur.style.transform=go?`translateX(${-d*q.w}px)`:"none";if(n)n.style.transform=go?"none":`translateX(${d*q.w}px)`;
    setTimeout(()=>{if(n)n.style.width="";clear();if(go){vib(12);$("v-"+TABS[q.j][0]).style.animation="none";show(TABS[q.j][0])}else if(n)n.hidden=true;s=null},ms+10)};
  addEventListener("touchend",()=>finish(s?s.dx/Math.max(1,performance.now()-s.t):0));addEventListener("touchcancel",()=>finish(0));
})();

/* tela inicial: Zeca, registrar, calorias, proteína e água. O resto fica recolhido embaixo */
function cleanHome(){
  if($("maisHoje"))return;
  const f=el("details","fold",'<summary>➕ Mais de hoje</summary><div class="miolo" id="maisHoje"></div>'),box=()=>f.querySelector("#maisHoje"),v=$("v-hoje"),foldOf=id=>$(id)?.closest("details");v.append(f);
  const eat=el("details","fold",'<summary>🍽️ O que comi hoje <small id="nComi"></small></summary><div class="miolo" id="comiBox"></div>');$("water").after(eat);eat.querySelector("#comiBox").append($("meals"));eat.open=pref("comi")==="1";eat.addEventListener("toggle",()=>pref("comi",eat.open?"1":"0"));
  eat.after(foldOf("sugg"));
  const g=el("div","grid2 ideias4"),s=$("suggest");s.className="primary";s.replaceWith(g);g.append(s,button("🍽️ Montar meu prato",plateBox,"montar"),button("🔮 E se eu comer…?",()=>askSim()),button("✨ Ideias da IA",aiDishes),button("📖 Foto do cardápio",menuPhoto),button("🧊 Foto da geladeira",fridge));
  const m=el("div","grid2");m.append(button("🏷️ Ler rótulo",label),button("🍕 Reservar para um dia",feast));box().append(m,$("hungry"));
  for(const n of[foldOf("missBox"),$("moodBox"),foldOf("suplBox")])if(n)box().append(n);
}
function homeZeca(){
  const st=$("zeca");if(!st)return;
  if(!st.dataset.toque){st.dataset.toque=1;st.onclick=null;let n=0;touchPet(st,{home:1,say:t=>self.zDiz(n++%2?t:speak(streakInfo()))})}
  const box=$("streak");let h=box.querySelector(".casa");if(!h){h=button("🏅",()=>zecaBox(),"casa");h.setAttribute("aria-label","Medalhas, álbum e mais dele");box.append(h)}
  let g=box.querySelector(".gift");if(giftWeek()){if(!g){g=button("🎁 Presente da semana",openGift,"wide gift");box.append(g)}}else g?.remove();
  const c=day(todayK()).items.length;$("nComi")&&($("nComi").textContent=c?`${c} ${c===1?"item":"itens"}`:"nada ainda");
}
/* conversa puxada por ele, uma por vez, também na tela inicial */
let papoKey="";
function homePapo(){
  let b=$("papo");if(!b){b=el("div");b.id="papo";$("streak").querySelector(".say").after(b)}
  const t=papo(),k=t?t.id+todayK():"";$("streak").classList.toggle("papeia",!!t&&!eating);if(!t){b.hidden=true;papoKey="";return}if(k===papoKey)return;papoKey=k;b.hidden=false;
  b.innerHTML=`<p>${esc(t.q)}</p><div class="chat"></div>`;for(const o of t.opts)b.lastChild.append(button(o.label,()=>{const r=o.run();act(r,"toque","fala");homePapo()}));
}
/* botão voltar do Android: fecha o que estiver aberto antes de sair */
self.onBack=()=>{
  if($("dlg").open){$("dlg").close();return true}
  for(const id of["tour","fotoz","prato","zen","party","studio"]){const n=$(id);if(n){const b=n.querySelector(".sair");b?b.click():id==="tour"?(pref("tour","1"),closeLayer(n)):[...n.querySelectorAll("button")].at(-1)?.click();if($(id)===n)closeLayer(n);return true}}
  if(tabNow()>0){show("hoje");return true}return false;
};
const vivoBefore=self.renderIdeias;self.renderIdeias=()=>{vivoBefore();if(!$("maisHoje"))return;homeZeca();homePapo();meters2()};
const readyMais=self.afterReady;
self.afterReady=()=>{readyMais();cleanHome();homeZeca();homePapo();refundHouse();meters2();wear();self.Android?.voice?.(voiceRate())};
/* vibração leve em todo botão */
document.addEventListener("click",e=>{const b=e.target.closest?.("button");if(b&&!b.closest(".jogao"))vib(6)},true);
(()=>{const css=document.createElement("style");css.textContent=`
html{overflow-x:clip}main{overflow-x:clip}.desliza{animation:none!important}.arrasta main .view{will-change:transform}
#streak{position:relative;padding:34px 14px 14px}#streak .top{display:block}#streak .spot{display:grid;place-items:center}
#streak .top>div:last-child{display:flex;gap:12px;align-items:center;margin-top:8px}#streak .n{font-size:26px;white-space:nowrap}#streak .status,#streak .lv{display:none}#streak .week{margin:0;flex:1}
#streak .say{text-align:center}#streak .say::before,#papo p::before{left:50%}#streak .gift,#streak .chest{margin-top:10px;padding:9px;font-size:14px}#streak .chest~.gift{display:none}#streak .casa{position:absolute;right:12px;top:12px;width:48px;height:48px;padding:0;border-radius:50%;display:grid;place-items:center}#streak .casa .ic{margin:0;width:24px;height:24px}
#streak.papeia .say{display:none}#papo p{margin:10px 0 8px;text-align:center;padding:10px 12px;border-radius:14px;background:var(--soft);font-size:14px;position:relative}#papo p::before{content:"";position:absolute;top:-7px;border:7px solid transparent;border-top:0;border-bottom-color:var(--soft)}#streak:not(.papeia) #papo{display:none}
.miolo{display:grid;gap:12px;padding:0 10px 12px}.miolo>.card,.miolo .fold{background:var(--soft);border:0}.miolo>.view{gap:8px}summary small{margin-left:8px}.ideias4 button{font-size:14px;padding:12px 6px}
.nutr{margin:10px 0 0}.nutr>summary{color:var(--muted);font-size:14px;font-weight:600;cursor:pointer;list-style:none;text-align:center}.nutr>summary::after{content:"›";display:inline-block;margin-left:6px;transform:rotate(90deg)}
`;document.head.append(css)})();
if(ready)self.afterReady();
