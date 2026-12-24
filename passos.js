/* ---------- passos e sono contados sozinhos pelo celular ---------- */
const bodyNow=()=>{try{return JSON.parse(self.Android?.body?.()||"null")}catch{return null}};
let corpoZ=null;
const SONO_H=7.5,hText=h=>{const m=Math.round(h*60);return`${Math.floor(m/60)}h${String(m%60).padStart(2,"0")}`},hora=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
const kmSteps=n=>n*(num(data.perfil?.altura)||172)*.415/1e5;

/* meta que se ajusta: 8% acima do que a pessoa já anda; muda só na segunda-feira */
function stepGoal(k=todayK()){
  if(xt().passosMeta>0)return xt().passosMeta;const seg=mondayOf(k),l=[];for(let i=1;i<=21;i++){const d=new Date(seg+"T12:00:00");d.setDate(d.getDate()-i);const n=day(iso(d)).steps;if(n>500)l.push(n)}
  if(l.length<4)return 6000;l.sort((a,b)=>a-b);return clamp(Math.round(l[Math.floor(l.length/2)]*1.08/250)*250,3000,12000);
}
/* só conta o que passou do normal do dia, porque a meta de calorias já inclui um pouco de movimento */
const baseSteps=()=>{const a=num(data.perfil?.ativ);return a>=1.7?9000:a>=1.5?7000:a&&a<1.3?3500:5000};
self.walkKcal=(k=todayK())=>{const n=data[k]?.steps||0;if(!n||data.extra?.passosKcal===false)return 0;return clamp(Math.round((n-baseSteps())*bodyKg()*.00035/10)*10,0,350)};

/* nota da noite: horas (60), regularidade (25) e vezes que pegou o celular (15) */
const meio=n=>{const d=new Date((n.de+n.ate)/2);let m=d.getHours()*60+d.getMinutes();return m>1080?m-1440:m};
function sleepScore(k=todayK()){
  const h=xt().sleep[k],n=xt().noite?.[k];if(!h)return null;const horas=60*clamp(h/SONO_H,0,1)-(h>10?10:0);
  if(!n)return{s:Math.round(clamp(horas/60,0,1)*100),horas:Math.round(horas),so:true};
  const prev=[...Array(7)].map((_,i)=>{const d=new Date(k+"T12:00:00");d.setDate(d.getDate()-i-1);return xt().noite?.[iso(d)]}).filter(Boolean).map(meio),dev=prev.length>=2?Math.abs(meio(n)-prev.reduce((a,b)=>a+b,0)/prev.length):null;
  const reg=dev==null?20:25*clamp(1-Math.max(0,dev-20)/120,0,1),cel=clamp(15-5*(n.v||0),0,15);return{s:Math.round(horas+reg+cel),horas:Math.round(horas),reg:Math.round(reg),cel,dev};
}
const sleepWord=s=>s>=85?"ótima":s>=70?"boa":s>=50?"mais ou menos":"ruim";
function sleepDebt(){let d=0,n=0;for(let i=0;i<7;i++){const h=xt().sleep[dayAt(-i)];if(h){n++;d+=SONO_H-h}}return{h:Math.max(0,Math.round(d*10)/10),n}}
const debtTip=h=>{if(h<1)return"Sono em dia nesta semana.";const n=Math.ceil(h/.75);return n<=7?`Você está devendo ${hText(h)}. Deitar 45 min mais cedo por ${n} noite${n>1?"s":""} resolve.`:`Você está devendo ${hText(h)}. Vá aos poucos: 45 min mais cedo por noite já começa a recuperar.`};

/* traz do celular o que ele contou; o que a pessoa corrigiu na mão fica como ela deixou */
self.onBody=()=>{
  const b=corpoZ=bodyNow();if(!b||!ready)return;let muda=false;
  for(const[k,h]of Object.entries(b.dias||{})){if(!/^\d{4}-\d\d-\d\d$/.test(k)||!Array.isArray(h))continue;const n=k===todayK()?Math.max(num(b.hoje),h.reduce((a,v)=>a+num(v),0)):h.reduce((a,v)=>a+num(v),0),was=data[k]?.steps||0;if(n>was&&(k!==todayK()||n-was>=20||!was)){const x=day(k);x.steps=Math.round(n);save(k,x);muda=true}}
  const x=xt(),novas=[],aj=self.sonoAj?.()||{de:0,ate:0};
  for(const[k,n]of Object.entries(b.noites||{})){if(!/^\d{4}-\d\d-\d\d$/.test(k)||!(n?.ate>n?.de))continue;const de=n.de+aj.de*6e4,ate=Math.min(Math.max(n.ate,Date.now()),n.ate+aj.ate*6e4),h=r1((ate-de-num(n.acordado))/36e5),old=x.noite?.[k];if(h<2||h>16||old?.m||(old&&(old.r1??old.ate)===n.ate&&(old.r0??old.de)===n.de))continue;novas.push([k,{de,ate,r0:n.de,r1:n.ate,v:num(n.vezes),h,...(Array.isArray(n.pegou)?{p:n.pegou.slice(0,12)}:{})},x.sleep[k]==null||x.sleep[k]===old?.h])}
  if(novas.length){saveXt(y=>{y.noite={...y.noite};for(const[k,n,usa]of novas){y.noite[k]=n;if(usa)y.sleep[k]=n.h}for(const k of Object.keys(y.noite))if(k<dayAt(-60))delete y.noite[k]})}
  else if(!muda)corpoTiles();
  bomDia();
};
/* de manhã ele acorda junto */
function bomDia(){const k=todayK(),h=xt().sleep[k],n=xt().noite?.[k];if(!n||!h||pref("bomdia")===k||new Date().getHours()>=13||zecaMode()==="sono")return;pref("bomdia",k);const s=sleepScore(k);setTimeout(()=>{zecaVivo()?.play("espreguica");self.zDiz(`${s.s>=70?"Dormimos bem":"Uaaah… dormimos pouco"}: ${hText(h)}. Nota ${s.s}!`)},2600)}

/* tela cheia com o fundo do app */
function folha(id,t){$(id)&&closeLayer($(id));const o=fullLayer(id,t);o.classList.add("folha");return o}
const anel=(p,cor,txt)=>`<svg class="anel" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="32" cy="32" r="27" fill="none" stroke="var(${cor})" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(169.6*clamp(p,0,1)).toFixed(1)} 170" transform="rotate(-90 32 32)" ${p>0?"":'opacity="0"'}/><text x="32" y="37" text-anchor="middle" font-size="15" font-weight="900" fill="var(--fg)">${txt}</text></svg>`;
/* dois quadrinhos na tela Hoje: passos e sono */
function corpoTiles(){
  const m=$("meters");if(!m||!ready)return;let g=$("corpo2");if(!g){g=el("div","corpo2");g.id="corpo2"}if(g.parentNode!==m)m.querySelector(".meds")?.after(g);
  const n=day(todayK()).steps,meta=stepGoal(),h=xt().sleep[todayK()],s=sleepScore(),k=walkKcal(),liga=self.Android?.body&&!corpoZ?.on&&!n;
  const a=button(`${anel(n/meta,"--orange",n?Math.round(n/meta*100)+"%":"👣")}<span><small>Passos</small><b data-n>${pt(n)}</b><small>${liga?"toque para ligar":n>=meta?"meta batida!":"de "+pt(meta)}</small></span>`,()=>stepsBox()),b=button(`${anel(s?s.s/100:0,"--blue",s?s.s:"💤")}<span><small>Sono</small><b>${h?hText(h):"–"}</b><small>${s?"noite "+sleepWord(s.s):"toque para ver"}</small></span>`,()=>nightBox());
  a.setAttribute("aria-label",`Passos: ${n} de ${meta}`);b.setAttribute("aria-label",`Sono: ${h?hText(h):"sem registro"}`);g.replaceChildren(a,b);if(k)g.append(el("p","note",`🚶 Você andou bastante: <b>+${k} kcal</b> na meta de hoje`));
}

/* ligar a contagem: um toque, e o que fazer se o celular segurar */
function ligaCorpo(box,feito){
  const b=corpoZ=bodyNow();box.replaceChildren();if(!self.Android)return;if(!self.Android.body)return void box.append(el("p","note","Para contar sozinho, instale o arquivo novo do Zeca que te mandei. É só uma vez."));
  const toca=f=>()=>{f();setTimeout(()=>{ligaCorpo(box,feito);corpoTiles()},900)};
  if(!b.on||!b.pode)box.append(el("p","note","O celular conta seus passos e percebe seu sono, mesmo com o app fechado. Tudo fica no aparelho."),button("👣 Contar passos e sono sozinho",toca(()=>{self.userTouched=true;Android.bodySet(true)}),"primary wide"));
  else{
    if(!b.sensor)box.append(el("p","note","⚠️ Este celular não tem contador de passos. O sono funciona normalmente."));
    if(!b.vivo)box.append(el("p","note","⚠️ O celular parou a contagem. Toque para religar."),button("Religar",toca(()=>Android.bodySet(true)),"primary wide"));
    if(!b.livre)box.append(el("p","note","Para o celular não parar a contagem quando a tela apaga, libere a bateria para o Zeca."),button("🔋 Liberar bateria",toca(()=>Android.bodyFree()),"wide"));
    box.append(button("✅ Contando sozinho (toque para desligar)",toca(()=>Android.bodySet(false)),"wide fraco"));
  }
}
const barras=(l,meta,cor,fmt)=>{const top=Math.max(meta*1.25,...l.map(q=>q.v||0),1);return`<div class="barras" style="--m:${(100-meta/top*100).toFixed(1)}%">${l.map(q=>`<div><span><i style="height:${((q.v||0)/top*100).toFixed(1)}%;background:var(${cor(q.v||0)})"></i></span><small>${q.l}</small><b>${q.v?fmt(q.v):""}</b></div>`).join("")}</div>`};
const semana=f=>[...Array(7)].map((_,i)=>{const k=dayAt(i-6);return{l:DOW1[new Date(k+"T12:00:00").getDay()],v:f(k)}});
function caminhadas(k=todayK()){const r=tr().runs.filter(x=>x.d===k&&x.h);return(corpoZ?.andou||[]).filter(([a,b])=>iso(new Date(a))===k&&!r.some(x=>x.h<b&&x.h+x.ms>a))}
function stepsBox(){
  const o=folha("passos_","Passos"),draw=()=>{
    corpoZ=bodyNow();const k=todayK(),n=day(k).steps,meta=stepGoal(),h=corpoZ?.dias?.[k],cam=caminhadas(),kc=walkKcal(),c=el("div","card"),liga=el("div");
    c.innerHTML=`<div class="grandao">${anel(n/meta,"--orange",Math.round(n/meta*100)+"%")}<div><b>${pt(n)}</b><small>de ${pt(meta)} passos</small>${n<meta?`<small><b class="fA">Faltam ${faltaAndar()} min</b> andando</small>`:""}<small>${kmText?kmSteps(n).toFixed(1).replace(".",","):""} km · cerca de ${Math.round(n*bodyKg()*.00035)} kcal</small></div></div>`;
    const horas=el("div","card","<h2>Por hora</h2>");{const n=horasNormais(),fr=n&&horaFrase(n);if(h?.some(v=>v)||n)horas.append(horasFaixa(h,n));const par=fr||(h?.some(v=>v)&&paradas(h));if(par)horas.append(el("p","note",par))}if(!h?.some(v=>v)&&!horasNormais())horas.append(el("p","note","As horas aparecem aqui conforme você anda com o celular."));
    const cm=el("div","card","<h2>Caminhadas</h2>");cm.append(...(cam.length?cam.map(([a,b,s])=>el("div","item",`<div class="t">🚶 ${hora(a)} às ${hora(b)}<small>${Math.round((b-a)/6e4)} min · ${pt(s)} passos · ${kmSteps(s).toFixed(1).replace(".",",")} km</small></div>`)):[el("p","note","Andou mais de 10 minutos seguidos, aparece aqui sozinho.")]));
    const sem=el("div","card",`<h2>Semana</h2>${barras(semana(q=>day(q).steps),meta,v=>v>=meta?"--leaf":"--orange",v=>(v/1000).toFixed(1).replace(".",","))}<p class="note">Em milhares de passos. ${metaTxt()}</p>`);
    const g=el("div","grid2");g.append(button("🎯 Mudar meta",()=>form("Meta de passos (0 = ajustar sozinha)",[["m","Passos por dia","number",xt().passosMeta||0]],v=>{const m=Math.round(num(v.m));saveXt(x=>{m>=1000?x.passosMeta=Math.min(40000,m):delete x.passosMeta});draw();manda()})),button("✏️ Corrigir hoje",()=>form("Passos de hoje",[["s","Total de passos","number",n||""]],v=>{const x=day(k);x.steps=Math.round(num(v.s));save(k,x);draw()})));sem.append(g,button((xt().passosKcal===false?"⬜":"✅")+" Somar a caminhada nas calorias"+(kc?` (hoje +${kc})`:""),()=>{saveXt(x=>{x.passosKcal=x.passosKcal===false});render();draw()},"wide"));
    ligaCorpo(liga);while(o.children.length>1)o.lastChild.remove();o.append(c,horas,cm,sem,liga);
  };draw();
}
/* maior tempo parado entre 8h e 22h */
function paradas(h){let best=0,at=0,run=0;const now=new Date().getHours();for(let i=8;i<Math.min(22,now);i++){if(h[i]<100){run++;if(run>best){best=run;at=i-run+1}}else run=0}return best>=2?`Maior tempo parado: das ${at}h às ${at+best}h. Uma volta de 5 minutos já ajuda.`:""}
function nightBox(){
  const o=folha("sono_","Sono"),draw=()=>{
    corpoZ=bodyNow();const k=todayK(),x=xt(),h=x.sleep[k],n=x.noite?.[k],s=sleepScore(),d=sleepDebt(),c=el("div","card"),liga=el("div");
    c.innerHTML=h?`<div class="grandao">${anel(s.s/100,"--blue",s.s)}<div><b>${hText(h)}</b><small>noite ${sleepWord(s.s)}</small></div></div><p class="fraseG">${esc(noiteFrase())}</p>${n?noiteSvg(n):""}${s.so?'<p class="note">Nota só pelas horas. Com a contagem ligada, ela também olha o horário e o celular.</p>':`<details class="fold"><summary>Como fiz a nota</summary><div class="miolo">${rowbar("Horas",s.horas/60*100,`${s.horas} de 60`,"--blue")}${rowbar("Horário",s.reg/25*100,`${s.reg} de 25`,"--blue")}${rowbar("Celular",s.cel/15*100,`${s.cel} de 15`,"--blue")}<p class="note">${n.v?`Você pegou o celular ${n.v} vez${n.v>1?"es":""} na noite.`:"Não pegou o celular durante a noite."}${s.dev>45?` Dormiu ${Math.round(s.dev)} min fora do seu horário de costume.`:""}</p></div></details>`}`:'<p class="note">Ainda não tenho a sua noite. Durma com o celular por perto, que eu percebo sozinho.</p>';
    c.append(button(h?"✏️ Corrigir a noite":"✏️ Colocar na mão",()=>corrigeNoite(k,()=>setTimeout(draw,60)),"wide"));
    const sem=el("div","card",`<h2>Semana</h2>${noitesSvg()||barras(semana(q=>x.sleep[q]),SONO_H,v=>v>=7?"--blue":"--orange",v=>v.toFixed(1).replace(".",","))}<p class="note">${esc(sleepEffect())}</p>`),w=wakeState(),al=el("div","card");
    if(self.Android?.wakeLight&&w){al.append(el("h2",null,"⏰ Acordar na hora leve"),el("p","note","Se você já estiver se mexendo nos 30 minutos antes do despertador, ele toca ali. Deixe o celular no colchão, ao lado do travesseiro."),button(w.leve?"✅ Ligado":"Ligar",()=>{Android.wakeLight(!w.leve);if(!w.leve&&!w.on)toast("Falta ligar o despertador em Ajustes.");setTimeout(draw,300)},"wide"+(w.leve?"":" primary")))}
    sem.querySelector(".note").before(dividaCard());ligaCorpo(liga);while(o.children.length>1)o.lastChild.remove();o.append(c,sem);if(al.firstChild)o.append(al);o.append(liga);
  };draw();
}
/* manda para a notificação e para o widget */
function manda(){render()}
self.panelMais=()=>{const h=xt().sleep[todayK()];return{passos:day(todayK()).steps,sono:h?hText(h):"",meta:stepGoal()}};

/* treino pelo sono: dormiu mal, segura a carga; muito mal, tira também a última série */
self.sleepTrain=ex=>{const h=xt().sleep[todayK()];if(!h||h>=6||pref("treinoSono")==="0")return null;const forte=h<5;for(const e of ex){if(e.ad?.act==="subir"){e.ad={act:"manter",kg:e.ad.from??e.ad.kg,from:e.ad.from};const id=e.id,last=lastSets(id);e.sets.forEach((s,i)=>{s.kg=(last[i]||last.at(-1))?.kg||s.kg})}if(forte&&e.sets.length>2){e.sets.pop();for(const s of e.sets)s.kg=Math.round(s.kg*.9/2.5)*2.5||s.kg}e.tip=forte?"Noite curta: menos uma série e carga mais leve.":"Noite curta: hoje só repita a carga."}return`Você dormiu ${hText(h)}. ${forte?"Deixei 2 séries e a carga mais leve.":"Hoje é para repetir a carga, sem subir."}`};
const startSono=startSession;startSession=(name,ids)=>{startSono(name,ids);const s=session();if(!s?.ex.length)return;const antes=JSON.stringify(s),t=sleepTrain(s.ex);if(!t)return;mem.set("sessao",s);renderTreino();toast("😴 "+t,()=>{mem.set("sessao",JSON.parse(antes));renderTreino()})};

const renderPassos=self.renderIdeias;self.renderIdeias=()=>{renderPassos();corpoTiles()};
const readyPassos=self.afterReady;self.afterReady=()=>{readyPassos();self.onBody();corpoTiles();sleepHome()};
/* o cartão do sono em Progresso abre a tela nova */
function sleepHome(){const b=$("sleepBox");if(b&&!$("passosHist")){const g=button("👣 Passos e sono em detalhes",()=>stepsBox(),"wide");g.id="passosHist";b.closest("details").before(g)}}
sleepCard=box=>{const d=sleepDebt(),s=sleepScore();box.innerHTML=`${s?`<p>Esta noite: <b>${hText(xt().sleep[todayK()])}</b>, nota <b>${s.s}</b></p>`:""}${barras(semana(q=>xt().sleep[q]),SONO_H,v=>v>=7?"--blue":"--orange",v=>v.toFixed(1).replace(".",","))}<p class="note">${esc(debtTip(d.h))}</p>`;box.append(button("💤 Ver tudo do sono",nightBox,"wide"))};
MISSIONS.passos=["Bater a meta de passos 👟",d=>d.steps>=stepGoal()];
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ready)self.onBody()});setInterval(()=>{if(ready&&!document.hidden&&corpoZ?.on)self.onBody()},45000);
/* voltar fecha qualquer tela cheia */
const backPassos=self.onBack;self.onBack=()=>{if($("dlg").open)return backPassos();const o=[...document.querySelectorAll("body>.jogao")].at(-1);if(o&&!["fotoz","prato","zen"].includes(o.id)){closeLayer(o);return true}return backPassos()};
(()=>{const css=document.createElement("style");css.textContent=`
.corpo2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.corpo2 button{display:flex;gap:10px;align-items:center;text-align:left;padding:8px 10px;background:var(--soft);border:0;min-width:0}.corpo2 span{min-width:0}.corpo2 b{display:block;font-size:19px;line-height:1.15;font-variant-numeric:tabular-nums}.corpo2 small{display:block;color:var(--muted);font-size:13px;font-weight:600;line-height:1.25;white-space:nowrap}.corpo2 .note{grid-column:1/-1;margin:0;text-align:center}
.anel{width:50px;height:50px;flex:none}.anel circle{transition:stroke-dasharray .6s}.grandao{display:flex;gap:18px;align-items:center}.grandao .anel{width:112px;height:112px}.grandao b{display:block;font-size:40px;line-height:1.05;font-weight:900;font-variant-numeric:tabular-nums}.grandao small b.fA{display:inline;font-size:15px;color:var(--fg)}.grandao small{display:block;color:var(--muted);font-size:15px;margin-top:3px}
.barras{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin:10px 0}.barras span{height:96px;display:flex;align-items:flex-end;justify-content:center;border-bottom:1px solid var(--line)}.barras i{width:20px;border-radius:5px 5px 0 0;min-height:0}.barras small,.barras b{display:block;text-align:center;font-size:13.5px;color:var(--muted)}.barras b{color:var(--fg);min-height:16px;font-variant-numeric:tabular-nums}
.folha{background:var(--bg)!important;color:var(--fg)!important;touch-action:pan-y!important}.folha .gtop button{background:var(--soft);color:var(--fg)}#passos_,#sono_{justify-content:flex-start;overflow:auto;gap:12px}#passos_>.card,#sono_>.card,#passos_>div:last-child,#sono_>div:last-child{width:100%;max-width:480px;text-align:left}
`;document.head.append(css)})();
if(ready)self.afterReady();
