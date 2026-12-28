/* ---------- versão 43: treino esquecido fecha sozinho, histórico enxuto, caminhadas juntas, um botão de correr, voz escolhida e ritmo leve ---------- */

/* ---- treino esquecido aberto: fecha com a hora da última série ---- */
const ESQUECE=90*6e4,TUDOFEITO=5*6e4; /* todas as séries marcadas: finaliza sozinho em 5 min */
function fechaEsquecido(){
  const s=session();if(!ready||!s||s.ficou>Date.now()-ESQUECE)return false;const t=s.ex.flatMap(e=>e.sets.filter(q=>q.ok&&q.t).map(q=>q.t)),feitas=s.ex.some(e=>e.sets.some(q=>q.ok)),fim=t.length?Math.max(...t):s.start+(feitas?s.ex.flatMap(e=>e.sets).filter(q=>q.ok).length*3*6e4:0);
  const tudo=feitas&&s.ex.every(e=>e.sets.every(q=>q.ok))&&t.length>0;if(Date.now()-fim<(tudo?TUDOFEITO:ESQUECE))return false;const limpaS=()=>{mem.set("sessao",null);restEnd=0;self.Android?.rest?.(0);self.Android?.workout?.("")},volta=()=>{mem.set("sessao",{...s,ficou:Date.now()});show("treino");sub="musc";renderTreino()};
  if(!feitas){limpaS();renderTreino();toast("Fechei um treino que ficou aberto sem nenhuma série.",volta);return true}
  const ex=s.ex.map(e=>({id:e.id,sets:e.sets.filter(x=>x.ok).map(({kg,reps,e:f})=>({kg,reps,...(f?{e:f}:{})})),...(e.dor?{dor:e.dor}:{})})).filter(e=>e.sets.length),x=tr(),d=iso(new Date(fim));
  x.logs.push({d,h:s.start,name:s.name,min:Math.max(1,Math.round((fim-s.start)/6e4)+1),ex,...(light()?{leve:true}:{})});x.logs.sort((a,b)=>a.h-b.h);x.logs=x.logs.slice(-300);saveTr(x);const D=day(d);if(!D.train){D.train=true;save(d,D)}limpaS();renderTreino();
  toast(tudo?`${tituloTr(s.name)} finalizado 💪`:`Você esqueceu o treino aberto. Salvei com fim às ${hora(fim)}.`,()=>{const y=tr();y.logs=y.logs.filter(l=>l.h!==s.start);saveTr(y);volta()});return true;
}
setInterval(()=>{if(!document.hidden)fechaEsquecido()},6e4);document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(fechaEsquecido,900)});

/* ---- histórico: a semana e os últimos treinos; o resto abre num toque ---- */
USA.log=c=>/^(?:Últimos 7 dias|Treinos e corridas)/.test((c.matches("h2")?c:c.querySelector("h2"))?.textContent||"")||c.matches("details.fold,.semNada")||/^Ver mais \d/.test(c.textContent)||c.matches(".canto");
MAIS_T.log="Gráficos, recordes e músculos";
const enxugaPista=enxugaTudo;enxugaTudo=function(){enxugaPista();if(ready&&sub==="log")enxuga("log",$("treinoBody"));else if(sub==="run"){const b=$("treinoBody").querySelector(":scope>.maisL");b?.remove();for(const c of $("treinoBody").children)c.classList.remove("fora_","extra_")}};
/* caminhadas: um cartão só, uma linha por dia */
function andouCard(){
  const l=Object.entries(xt().andou||{}).map(([d,v])=>({d,v:v.filter(w=>semCorrida(d,w))})).filter(q=>q.v.length).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,14);if(!l.length)return null;
  const min=v=>Math.round(v.reduce((s,w)=>s+w[1]-w[0],0)/6e4),ps=v=>v.reduce((s,w)=>s+w[2],0),q=l[0],c=node(`<details class="fold andouC"><summary><span>🚶 Caminhadas<small>${br(q.d)}: ${min(q.v)} min · ${pt(ps(q.v))} passos</small></span></summary><div class="card"></div></details>`);
  for(const x of l)c.lastChild.append(node(`<div class="item"><div class="t">${br(x.d)}<small>${x.v.length>1?`${x.v.length} caminhadas`:`das ${hora(x.v[0][0])} às ${hora(x.v[0][1])}`}</small></div><b>${min(x.v)} min · ${pt(ps(x.v))}</b></div>`));c.lastChild.append(node('<p class="note">Anotadas sozinhas pelo celular.</p>'));return c;
}
const histPista=historico;historico=function(box){histPista(box);const c=andouCard();if(!c)return;const u=[...box.children].filter(q=>q.matches("details.fold")||/^Ver mais \d/.test(q.textContent)).at(-1)||box.lastChild;u?u.after(c):box.append(c)};

/* ---- ritmo leve ---- */
const leveRitmo=()=>{const r=refPace();return r?Math.round(r*1.25/5000)*5:0};/* segundos por km */
const ritmoTxt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
/* ---- um botão de correr: escolhe e sai ---- */
const saiPista=saiRua;saiRua=function(f,s,gh,m){if(s?.tipo==="tiros")pref("ultTiro",JSON.stringify(s.q));if(s?.tipo==="volta")pref("ultVolta",JSON.stringify(s));return saiPista(f,s,gh,m)};
const lePref=k=>{try{return JSON.parse(pref(k)||"null")}catch{return null}};
function correBox(partes){
  const d=dialog("Correr",'<div class="corre"></div>'),g=$("dlg").querySelector(".corre"),A=self.Android?.runStart,sai=f=>()=>{$("dlg").close();f()};
  const linha=(ic,t,s,f,muda)=>{const r=el("div","correL"),b=button(`<i aria-hidden="true">${ic}</i><span><b>${t}</b><small>${s}</small></span>`,f,"correB");r.append(b);if(muda){const m=button("Mudar",()=>{$("dlg").close();setTimeout(muda,60)},"link");m.setAttribute("aria-label","Mudar "+t);r.append(m)}g.append(r)};
  if(A){
    linha("🛰️","Na rua","livre, com GPS",sai(()=>partes.rua.click()));const l=leveRitmo();
    linha("🪶","Leve na rua",l?`até ${ritmoTxt(l)} por km · aviso se passar`:"num ritmo em que dá para conversar",()=>saiLeve(l));
  }
  linha("🏃","Na esteira","livre",sai(()=>partes.esteira.click()));
  if(A&&self.Android.runPlan){const q=lePref("ultTiro")||TIROS[0][2],v=lePref("ultVolta")||{tipo:"volta",min:30};
    linha("⚡","Tiros",`${q[0]} × ${clock(q[1]*1000)} rápido · ${tiroMin(q)} min`,()=>saiRua(fasesTiro(q),{tipo:"tiros",q}),tirosBox);
    linha("↩️","Ida e volta",v.min?`${v.min} min, aviso na metade`:`${kgFmt(v.m/1000)} km, aviso na metade`,()=>v.min?saiRua([[v.min*30,"Pode ir"],[v.min*30,"Metade do caminho. Hora de voltar, correndo"]],{tipo:"volta",min:v.min}):saiRua(null,{tipo:"volta",m:v.m},null,v.m),voltaBox)}
  if(partes.mais.length){const m=node('<details class="maisC"><summary>Outros jeitos</summary><div></div></details>');for(const b of partes.mais)m.lastChild.append(b);d.append(m)}
  if(!A)d.append(el("p","note","Para correr na rua com GPS, instale o arquivo novo do app."));d.closeBtn();
}
function saiLeve(l){self.Android?.runEasy?.(l||0);saiRua(null,{tipo:"leve",l})}
/* o que a voz diz a cada km */
const FALA_KM=[["distancia","Distância"],["ritmo","Ritmo"],["tempo","Tempo"]];
function vozCard(){
  if(!self.Android?.runVoice)return null;const novo=!!Android.runSay,c=node('<div class="card vozC"><h2>🔊 O que eu falo a cada km</h2><div class="chips"></div></div>'),g=c.lastChild;
  const draw=()=>{g.replaceChildren();const on=Android.runVoiceOn(),l=novo?Android.runSaying().split(",").filter(Boolean):["distancia","ritmo","tempo"];
    if(novo)for(const[k,n]of FALA_KM){const a=on&&l.includes(k),b=button(n,()=>{const x=new Set(on?l:[]);x.has(k)?x.delete(k):x.add(k);Android.runSay(FALA_KM.map(q=>q[0]).filter(q=>x.has(q)).join());Android.runVoice(x.size>0);draw()},a?"primary":"");b.setAttribute("aria-pressed",a);g.append(b)}
    else g.append(button(on?"Ligado":"Desligado",()=>{Android.runVoice(!on);draw()},on?"primary":""))};
  draw();return c;
}
const corridaPista=corrida;corrida=function(box){
  corridaPista(box);if(tread()||gps()?.on)return;const acha=r=>[...box.children].find(c=>r.test(c.querySelector("h2")?.textContent||"")),rua=acha(/Correr na rua/),est=acha(/Correr na esteira/);if(!est)return;
  const bt=(c,r)=>c&&[...c.querySelectorAll("button")].find(b=>r.test(b.textContent)),mais=[bt(rua,/Contra meu/),bt(est,/Intervalado/),bt(est,/Contra meu/)].filter(Boolean),partes={rua:bt(rua,/Iniciar com GPS/),esteira:bt(est,/Livre/),mais};
  if(mais[0]&&rua?.contains(mais[0]))mais[0].firstChild.textContent="👻 Contra meu melhor na rua";const g=bt(est,/Contra meu/);if(g)g.firstChild.textContent="👻 Contra meu melhor na esteira";
  const c=el("div","card correC"),u=tr().runs.at(-1);c.append(button("🏃 Correr",()=>correBox(partes),"primary wide correG"));if(u)c.append(el("p","note",`Última: ${kgFmt(Math.round(u.m/10)/100)} km em ${clock(u.ms)} · ${br(u.d)}`));
  const h=box.querySelector(".horaC");(rua||est).before(c);rua?.remove();est.remove();box.prepend(c);const v=vozCard();if(v)box.append(v);if(h)c.after(h);
};
/* na tela: ritmo leve e agora */
const tickPista=liveTick;liveTick=function(){
  tickPista();const g=$("gGhost")&&gps(),s=mem.get("saida");if(!g?.on||s?.tipo!=="leve")return;let n=$("gLeve");if(!n){n=el("p","voltaL");n.id="gLeve";$("gGhost").after(n)}
  const a=trail.length>1?(()=>{const[t,m]=trail[0],D=g.m-m;return D>20?(g.ms-t)/D:0})():0,l=s.l;const r=a>0&&l&&a<l*.97&&g.ms>6e4;n.textContent=l?r?`🪶 Segure: leve é até ${ritmoTxt(l)}`:`🪶 Leve: até ${ritmoTxt(l)} por km`:"🪶 Leve: dá para conversar";n.style.color=r?"var(--orange)":"";
  if(r&&!self.Android?.runEasy&&Date.now()-(s.av||0)>75e3){mem.set("saida",{...s,av:Date.now()});vib([200,100,200]);self.Android?.say?.("Está rápido para um dia leve. Segure um pouco.")}
};
/* a corrida leve volta com o resultado dela */
const savePista=saveRun;saveRun=function(r){const s=mem.get("saida"),o=savePista(r);if(s?.tipo==="leve"&&s.l&&r.m>=1000){const p=r.ms/r.m;setTimeout(()=>toast(p>=s.l*.97?"🪶 Leve de verdade. É assim que se ganha fôlego!":`Foi mais rápido que o leve: ${ritmoTxt(Math.round(p))} por km. Na próxima, segure.`),1500)}return o};
const readyPista=self.afterReady;self.afterReady=()=>{readyPista();setTimeout(fechaEsquecido,1500)};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
.correG{min-height:64px;font-size:21px;font-weight:900}.correC .note{margin:10px 0 0}.corre{display:grid;gap:8px;margin:4px 0 12px}.correL{display:flex;align-items:center;gap:4px;background:var(--soft);border-radius:16px}.correB{flex:1;display:flex;align-items:center;gap:14px;text-align:left;background:none;border:0;min-height:64px;padding:8px 14px;color:var(--fg)}.correB i{font-style:normal;font-size:26px;width:32px;text-align:center}.correB b,.correB small{display:block}.correB b{font-size:18px}.correB small{color:var(--muted);font-size:14px;font-weight:600}.correL .link{padding:12px 14px;min-height:48px}
.maisC{margin-bottom:12px}.maisC summary{padding:12px 4px;font-weight:700;color:var(--muted)}.maisC>div{display:grid;gap:8px}.vozC .chips{margin-top:8px}`}));
