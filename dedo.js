/* ---------- no dedo: porção que arrasta, item que desliza ou se segura, números que correm e telas que voltam onde estavam ---------- */
{
/* ---- porção arrastando: calorias e proteína mudam na hora ---- */
const parte=n=>String(n).match(/^(.*)\((\d+(?:[.,]\d+)?) ([^)]+)\)\s*$/),um=u=>u.replace(/ões$/,"ão").replace(/s$/,"");
self.porcao=(key,it)=>{
  const m=parte(it.n),q0=m?num(m[2]):0,un=q0>0,solto=!un&&!it.g,base=un?q0:solto?1:it.g,d=dialog(m?m[1].trim():it.n.split("(")[0].trim(),'<div class="porc"><label><input type="number" inputmode="decimal" min="0" step="any" aria-label="Quantidade"><span></span></label><small class="casa"></small><input type="range" autofocus aria-label="Arraste para mudar a porção"><div class="pv"><div><b></b><small>kcal</small></div><div><b></b><small>g de proteína</small></div></div></div>'),box=$("dlg").querySelector(".porc"),[n,r]=box.querySelectorAll("input"),[vk,vp]=box.querySelectorAll(".pv b"),step=un||solto?(un&&q0>=1?.5:.25):base>=60?5:1;
  let v=base;const med=!un&&!solto?entende(it.n.split(/[(]/)[0]).out[0]?._p?.m:null;
  r.min=0;r.step=step;r.max=un?Math.max(4,Math.ceil(q0*2.5)):solto?3:Math.ceil(Math.max(base*2.5,100)/50)*50;n.value=v;r.value=v;
  const pinta=()=>{const f=v/base;vk.textContent=pt(it.k*f);vp.textContent=pt(it.p*f);box.querySelector("label span").textContent=un?(v===1?um(m[3]):many(um(m[3]),2)):solto?"× a porção":"g";box.querySelector(".casa").textContent=un&&it.g?`${pt(it.g*f)} g`:med&&self.medidaCasa?medidaCasa({n:it.n},v,med):"";r.style.setProperty("--v",clamp(v/+r.max*100,0,100)+"%");ok.textContent=v>0?"Salvar":"Apagar"};
  let ult=v;r.oninput=()=>{v=+r.value;n.value=v;if(v!==ult){ult=v;vib(3)}pinta()};n.oninput=()=>{v=num(n.value);r.value=v;pinta()};n.onfocus=()=>n.select();
  const ok=button("Salvar",()=>{$("dlg").close();if(!(v>0))return apaga(key,it);if(v===base)return;const f=v/base,x=day(key),i=x.items.findIndex(q=>q.id===it.id);if(i<0)return;const novo={...x.items[i],...(it.g?reweigh(it,it.g*f):{k:Math.round(it.k*f),p:r1(it.p*f),c:r1(it.c*f),l:r1(it.l*f)}),id:it.id,n:un?`${m[1].trim()} (${r1(v)} ${v===1?um(m[3]):many(um(m[3]),2)})`:it.n};x.items[i]=novo;save(key,x);toast(`${novo.n.split(/[,(]/)[0].trim()}: ${novo.k} kcal`,()=>{const y=day(key);y.items=y.items.map(q=>q.id===it.id?it:q);save(key,y)})},"primary");
  d.append(ok,button("Mais opções",()=>{$("dlg").close();opcoes(key,it)},"link"));pinta()};
const apaga=(key,it)=>{const x=day(key),pos=x.items.findIndex(i=>i.id===it.id);if(pos<0)return;x.items.splice(pos,1);save(key,x);toast("Apagado: "+it.n.split(/[,(]/)[0].trim(),()=>{const y=day(key);y.items.splice(pos,0,it);save(key,y)})};
itemMenu=porcao;

/* ---- segurar para ver mais ---- */
const opcoes=self.opcoesItem=(key,it)=>{
  const nome=it.n.split(/[,(]/)[0].trim(),a=dialog(nome,`<p class="ml">${it.g?it.g+" g · ":""}${it.k} kcal · ${it.p} g prot</p>`),f=(t,fn,c)=>a.append(button(t,()=>{$("dlg").close();fn()},c));
  f("✏️ Nome, calorias e proteína",()=>edit(key,it));if(trocas(it).length)f("🔄 Troca parecida",()=>trocaBox(key,it));
  f("🕐 Foi em outra refeição",()=>{const b=dialog("Qual refeição?");for(const[m,t]of Object.entries(MEALS))if(m!==it.meal)b.append(button(t,()=>{$("dlg").close();const x=day(key),i=x.items.find(q=>q.id===it.id);if(!i)return;i.meal=m;mealOpen.add(key+m);save(key,x);toast(`${nome} foi para ${t.replace(/^\S+ /,"").toLowerCase()}`,()=>{const y=day(key),j=y.items.find(q=>q.id===it.id);if(j){j.meal=it.meal;save(key,y)}})},"plan"));b.closeBtn()});
  f("➕ Comi de novo agora",()=>{const{id,t,meal,...x}=it;addItems([{...x,meal:$("meal").value}])});
  f("📍 Guardar em um restaurante",()=>guardaBox(it));if(!naoQuer(it.n))f("🚫 Não sugerir mais",()=>{const antes=(xt().nao||[]).slice();guardaNao([nome.toLowerCase()]);toast(`Não sugiro mais ${nome.toLowerCase()}.`,()=>saveXt(x=>{x.nao=antes}))});
  f("🗑️ Apagar",()=>apaga(key,it));a.closeBtn()};

/* ---- arrastar para a esquerda apaga, para a direita corrige; parado meio segundo abre as opções ---- */
/* as opções abrem embaixo do dedo: só aceitam toque depois que ele sair da tela */
const dedoSolto=fim=>{const d=$("dlg"),ok=()=>{fim();removeEventListener("pointerup",ok,true);removeEventListener("pointercancel",ok,true);setTimeout(()=>d.style.pointerEvents="",80)};d.style.pointerEvents="none";addEventListener("pointerup",ok,true);addEventListener("pointercancel",ok,true);d.addEventListener("close",()=>{d.style.pointerEvents=""},{once:true})};
self.rowTouch=(w,row,key,it)=>{
  let s=null,hold=0,mudo=0;const solta=x=>{row.style.transition=calm()?"none":"transform .2s cubic-bezier(.2,.8,.2,1)";row.style.transform=x?`translateX(${x}px)`:"";if(!x)setTimeout(()=>w.classList.remove("vai"),210)};
  const clique=row.onclick;row.onclick=e=>{if(performance.now()<mudo){e.preventDefault();return}if(e.target.closest("span"))return opcoes(key,it);clique(e)};
  row.addEventListener("contextmenu",e=>{e.preventDefault();if(!s&&performance.now()>mudo)opcoes(key,it)});
  row.addEventListener("pointerdown",e=>{if(e.button)return;s={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,dx:0};clearTimeout(hold);hold=setTimeout(()=>{if(!s||s.on)return;s=null;mudo=Infinity;vib(18);opcoes(key,it);dedoSolto(()=>mudo=performance.now()+350)},480)});
  row.addEventListener("pointermove",e=>{if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(!s.on){if(Math.hypot(dx,dy)>9)clearTimeout(hold);if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){s=null;return}if(Math.abs(dx)<11)return;s.on=true;s.x+=Math.sign(dx)*11;s.w=w.clientWidth;w.classList.add("vai");row.style.transition="none";try{row.setPointerCapture(e.pointerId)}catch{}}
    s.dx=e.clientX-s.x;const passa=Math.abs(s.dx)>s.w*.36;if(passa!==s.passa){s.passa=passa;w.classList.toggle("passa",passa);if(passa)vib(12)}w.classList.toggle("dir",s.dx>0);row.style.transform=`translateX(${s.dx}px)`});
  const fim=e=>{clearTimeout(hold);const q=s;s=null;if(!q?.on)return;mudo=performance.now()+400;w.classList.remove("passa");const vel=q.dx/Math.max(1,performance.now()-q.t),vai=e.type==="pointerup"&&(Math.abs(q.dx)>q.w*.36||Math.abs(vel)>.7&&Math.abs(q.dx)>40);if(!vai)return solta(0);if(q.dx>0){solta(0);return porcao(key,it)}solta(-q.w-20);setTimeout(()=>apaga(key,it),calm()?0:180)};
  row.addEventListener("pointerup",fim);row.addEventListener("pointercancel",fim)};

/* ---- dinheiro também corre do valor antigo para o novo ---- */
const vR={},anda_={},lR=t=>{const m=t.match(/-?\s?R\$\s?-?[\d.]+(?:,\d+)?/);return m?num(m[0].replace(/[^\d,-]/g,"").replace(",",".")):null};
const correR=(id,n)=>{const v=n?lR(n.textContent):null,fim=n?.textContent;let de=vR[id];if(v==null){delete vR[id];return}const an=anda_[id];vR[id]=v;if(de==null||calm()||document.hidden)return;/* a tela pode redesenhar no meio: a contagem segue de onde estava */if(de===v&&!(an&&an.v===v&&performance.now()<an.t0+an.ms))return;const q=de===v?an:anda_[id]={v,de,t0:performance.now(),ms:clamp(350+Math.abs(v-de)*2,350,850)},{t0,ms}=q;de=q.de;const f=now=>{if(!n.isConnected||vR[id]!==v)return;const u=Math.min(1,(now-t0)/ms);n.textContent=u<1?R$(de+(v-de)*(1-(1-u)**3)):fim;if(u<1)requestAnimationFrame(f)};n.textContent=R$(de);f(performance.now())};
const finDedo=finDesenha;finDesenha=(...a)=>{finDedo(...a);correR("hoje"+($("finBox")?.querySelector(".finH small")?.textContent||""),$("finBox")?.querySelector(".finH>b"));$("finBox")?.querySelectorAll(".cartaoF").forEach((c,i)=>correR("f"+(c.querySelector(".cb")?.textContent||i),c.querySelector(".cv")))};

/* ---- cada aba volta onde parou; meia hora depois, volta ao começo ---- */
const parou={};self.ondeParou=t=>parou[t]&&Date.now()-parou[t].t<18e5?parou[t].y:0;
const showDedo=show;show=id=>{const de=TABS[tabNow()]?.[0],mesma=de===id;if(de&&!mesma)parou[de]={y:scrollY,t:Date.now()};const y=mesma?0:ondeParou(id);showDedo(id);if(y)scrollTo(0,y)};

document.head.append(Object.assign(document.createElement("style"),{textContent:`
details.meal{padding:0;overflow:hidden}details.meal>summary{display:flex;align-items:center;gap:10px;padding:12px 14px;list-style:none;cursor:pointer}details.meal>summary::-webkit-details-marker{display:none}.meal .mt{flex:1;min-width:0}.meal .mt h2{margin:0}.meal .mt small{display:block;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.meal>summary>b{white-space:nowrap;font-size:18px}.meal>summary>b small{display:inline;font-size:14px;font-weight:500;color:var(--muted);margin-left:4px}.meal[open]>summary .mt small{display:none}.meal .mc{padding:0 14px 10px}.ml{margin:0 0 8px;color:var(--muted)}.ml .notap{float:right}
.desl{position:relative;overflow:hidden;border-top:1px solid var(--line)}.desl .item{border:0;position:relative;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;padding:10px 2px}.desl>i{position:absolute;inset:0;display:none;align-items:center;padding:0 16px;font-style:normal;font-weight:800;border-radius:12px}.desl.vai .item{background:var(--card);will-change:transform}.desl.vai:not(.dir)>.d{display:flex;justify-content:flex-end;background:color-mix(in srgb,var(--red) 30%,var(--card));color:var(--fg)}.desl.vai.dir>.e{display:flex;background:color-mix(in srgb,var(--brand) 26%,var(--card));color:var(--fg)}.desl.vai.passa:not(.dir)>.d{background:var(--red);color:#fff}.desl.vai.passa.dir>.e{background:var(--brand);color:var(--ink)}.desl .item>span{padding:10px 8px;font-size:20px}
.porc{text-align:center}.porc label{display:flex;justify-content:center;align-items:baseline;gap:8px;margin:0}.porc input[type=number]{width:150px;field-sizing:content;font-size:44px;font-weight:900;text-align:center;border:0;background:none;padding:0;height:58px;-moz-appearance:textfield}.porc input::-webkit-inner-spin-button{display:none}.porc label span{font-size:20px;color:var(--muted)}.porc .casa{display:block;min-height:1.4em;color:var(--muted)}
.porc input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:48px;background:none;border:0;padding:0;margin:4px 0;touch-action:none}.porc input[type=range]::-webkit-slider-runnable-track{height:12px;border-radius:99px;background:linear-gradient(90deg,var(--brand) var(--v),var(--line) var(--v))}.porc input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:-11px;border-radius:50%;background:#fff;border:4px solid var(--brand);box-shadow:0 2px 8px #0005}
.porc .pv{display:grid;grid-template-columns:1fr 1fr;gap:10px}.porc .pv b{display:block;font-size:28px;font-variant-numeric:tabular-nums}.porc .pv small{color:var(--muted)}#dlg .acts .link{justify-self:center}`}));
if(ready)render();
}
