/* ---------- nota do dia, ano em cores, linha do tempo, o que funciona, números que correm, claro e escuro sozinho e backup em um toque ---------- */
/* cada parte vale até o peso dela; o que não foi medido no dia fica fora da conta */
function notaDia(k=todayK()){
  const d=day(k),g=goals(k),hoje=k===todayK(),h=xt().sleep?.[k],c=total(d,"k"),p=[];if(!d.items.length&&!d.water&&!d.steps&&!h)return null;
  if(d.items.length){const f=c/g.k,r=f>1.05?1-(f-1.05)/.35:hoje?f/.9:1-(.92-f)/.45;p.push(["Comida",30,clamp(r)],["Proteína",25,clamp(total(d,"p")/g.p)])}
  if(d.water||d.items.length)p.push(["Água",15,clamp(d.water/g.w)]);if(h)p.push(["Sono",15,clamp(1-Math.max(0,SONO_H-h)/3)]);if(d.steps)p.push(["Passos",15,clamp(d.steps/stepGoal(k))]);
  const wd=new Date(k+"T12:00:00").getDay(),tr_=d.train||tr().runs.some(r=>r.d===k)||tr().logs.some(l=>l.d===k);if(tr_||plansNow().some(q=>q[0]===wd))p.push(["Treino",15,tr_?1:0]);
  const w=p.reduce((s,x)=>s+x[1],0);return w<25?null:{n:Math.round(p.reduce((s,x)=>s+x[1]*x[2],0)/w*100),p,hoje};
}
const notaPalavra=n=>n>=90?"dia excelente":n>=75?"dia muito bom":n>=60?"dia bom":n>=40?"dá para melhorar":"dia difícil";
function notaCard(){
  const b=$("notaBox");if(!b||!ready)return;const x=notaDia(),o=notaDia(dayAt(-1));b.hidden=!x&&!o;if(b.hidden)return;const y=x||o;
  b.innerHTML=`<div class="grandao">${anel(y.n/100,"--leaf",y.n)}<div><b>${x?"Nota de hoje":"Nota de ontem"}</b><small>${x?"até agora":notaPalavra(y.n)}${x&&o?` · ontem ${o.n}, ${notaPalavra(o.n)}`:""}</small></div></div>${y.p.map(([t,,v])=>rowbar(t,v*100,Math.round(v*100)+"%","--leaf")).join("")}`;
}

/* ---- o ano em quadradinhos ---- */
const nivel=n=>n==null?0:n>=85?4:n>=70?3:n>=50?2:1;
function anoCard(){
  const b=$("anoBox");if(!b||b.dataset.k===todayK()+save.n)return;b.dataset.k=todayK()+save.n;const agora=todayK().slice(0,7);let dias=0,fortes=0;
  b.innerHTML=`<div class="ano">${[...Array(12)].map((_,i)=>monthAdd(agora,i-11)).map(k=>{const l=monthDays(k),v=(new Date(k+"-01T12:00:00").getDay()+6)%7;return`<button type="button" data-m="${k}" aria-label="${MES[+k.slice(5)-1]}"><small>${MES[+k.slice(5)-1].slice(0,3)}</small><span>${"<i></i>".repeat(v)}${l.map(d=>{const n=d<=todayK()?nivel(notaDia(d)?.n):-1;if(n>0)dias++;if(n===4)fortes++;return`<i class="q${n<0?" f":n}"></i>`}).join("")}</span></button>`}).join("")}</div><div class="anoL"><small>pior</small>${[1,2,3,4].map(n=>`<i class="q${n}"></i>`).join("")}<small>melhor</small></div><p class="note">${dias} dias com nota, ${fortes} deles excelentes. Toque em um mês para abrir.</p>`;
  b.querySelectorAll("[data-m]").forEach(x=>x.onclick=()=>{const[y,m]=x.dataset.m.split("-").map(Number);month=new Date(y,m-1,1,12);render();$("mesBox").scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"})});
}

/* ---- linha do tempo dos marcos ---- */
function marcos(){
  const out=[],put=(d,i,t,s)=>/^\d{4}-/.test(d||"")&&out.push({d,i,t,s}),t=tr(),dias=Object.keys(data).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&day(k).items.length).sort();
  if(dias.length)put(dias[0],"🌱","Primeiro dia registrado","Aqui tudo começou");
  for(const[id,d]of Object.entries(xt().medals||{})){const m=MEDALS.find(m=>m[0]===id);if(m)put(d,m[1],"Medalha: "+m[2],m[3])}
  const rec={};for(const l of t.logs)for(const e of l.ex){const s=melhor(e.sets);if(s?.kg>0&&(!rec[e.id]||s.kg>rec[e.id].kg)){const n=(rec[e.id]?.n||0)+1,z=rec[e.id]?.z??s.kg;rec[e.id]={...s,d:l.d,n,z}}}
  for(const[id,r]of Object.entries(rec))if(r.n>1)put(r.d,"🏆",`${exName(id)}: ${kgFmt(r.kg)} kg`,`Seu recorde. Começou com ${kgFmt(r.z)} kg`);
  const lg=t.runs.filter(r=>r.m>=500).sort((a,b)=>b.m-a.m)[0];if(lg)put(lg.d,"🏃",`Maior corrida: ${(lg.m/1000).toFixed(2).replace(".",",")} km`,clock(lg.ms));for(const km of[1,3,5]){const r=runBest(km);if(r)put(r.d,"⚡",`Melhor tempo em ${km} km`,clock(r.ms))}
  const sem={};for(const k of dias){const n=notaDia(k);if(n&&!n.hoje)(sem[mondayOf(k)]??=[]).push(n.n)}const ms=Object.entries(sem).filter(s=>s[1].length>=5).map(([k,l])=>[k,Math.round(l.reduce((a,b)=>a+b,0)/l.length)]).sort((a,b)=>b[1]-a[1])[0];if(ms)put(ms[0],"🌟","Sua melhor semana",`Nota média ${ms[1]}, a partir de ${br(ms[0])}`);
  const w=(data.corpo?.log||[]).filter(e=>num(e.peso)>0).sort((a,b)=>a.d<b.d?-1:1);if(w.length>1){const o=num(w[0].peso),dir=num(data.perfil?.obj)>0?1:-1;let z=2;for(const e of w)while((num(e.peso)-o)*dir>=z){put(e.d,"⚖️",`${z} kg ${dir>0?"ganhos":"a menos"}`,`Chegou a ${kgFmt(num(e.peso))} kg`);z+=2}}
  let mp=null;for(const k of Object.keys(data))if(/^\d{4}-/.test(k)){const s=day(k).steps;if(s>=5000&&(!mp||s>mp.s))mp={k,s}}if(mp)put(mp.k,"👣",`Dia que mais andou: ${pt(mp.s)} passos`,"");
  return out.sort((a,b)=>b.d.localeCompare(a.d));
}
let quantos=8;
function linhaCard(){
  const b=$("linhaBox");if(!b)return;const l=marcos();b.replaceChildren(el("p","note",l.length?"Seus marcos, do mais novo ao mais antigo.":"Os marcos aparecem aqui: recordes, medalhas e melhores semanas."));const o=el("ol","linhaT");let ano="";
  for(const m of l.slice(0,quantos)){const a=m.d.slice(0,7);if(a!==ano){ano=a;o.append(el("li","mesT",`${MES[+a.slice(5)-1]} de ${a.slice(0,4)}`))}o.append(el("li",null,`<i data-emoji>${m.i}</i><div><b>${esc(m.t)}</b><small>${br(m.d)}${m.s?" · "+esc(m.s):""}</small></div>`))}
  b.append(o);if(l.length>quantos)b.append(button(`Ver mais ${Math.min(12,l.length-quantos)}`,()=>{quantos+=12;linhaCard()},"wide"));
}

/* ---- o que funciona pra você: compara os seus próprios dias ---- */
function funciona(){
  const ks=[...Array(120)].map((_,i)=>dayAt(-1-i)).filter(k=>day(k).items.length),x=xt(),med=l=>l.reduce((a,b)=>a+b,0)/l.length,out=[];
  const carga={};for(const l of tr().logs)if(!l.leve){const o=tr().logs.filter(z=>chaveO(z.name)===chaveO(l.name)&&!z.leve&&z.d<l.d).slice(-4);if(o.length>1)carga[l.d]=volume(l)/med(o.map(volume))*100-100}
  const dentro=k=>{const f=total(day(k),"k")/goals(k).k;return f<=1.05&&f>=.8?100:0},prot=k=>total(day(k),"p")>=goals(k).p*.95?100:0,prox=k=>{const d=new Date(k+"T12:00:00");d.setDate(d.getDate()+1);return iso(d)},ant=k=>{const d=new Date(k+"T12:00:00");d.setDate(d.getDate()-1);return iso(d)};
  /* [pergunta, causa sim/não, efeito, frase, mínimo que importa] */
  const T=[["😴","dorme 7 h ou mais",k=>x.sleep?.[k]?x.sleep[k]>=7:null,dentro,"fecha as calorias na meta em",15,"%"],["😴","dorme 7 h ou mais",k=>x.sleep?.[k]?x.sleep[k]>=7:null,k=>carga[k]??null,"levanta mais peso no treino:",4,"p"],["🍗","bate a proteína na véspera",k=>day(ant(k)).items.length?!!prot(ant(k)):null,k=>carga[k]??null,"levanta mais peso no treino:",4,"p"],
    ["👣","bate a meta de passos",k=>day(k).steps?day(k).steps>=stepGoal(k):null,k=>x.sleep?.[prox(k)]??null,"dorme",.4,"h"],["👣","bate a meta de passos",k=>day(k).steps?day(k).steps>=stepGoal(k):null,dentro,"fecha as calorias na meta em",15,"%"],["🏋️","treina",k=>!!day(k).train,dentro,"fecha as calorias na meta em",15,"%"],
    ["☕","registra café da manhã",k=>day(k).items.some(i=>i.meal==="cafe"),dentro,"fecha as calorias na meta em",15,"%"],["💧","bate a meta de água",k=>day(k).water?day(k).water>=goals(k).w*.95:null,dentro,"fecha as calorias na meta em",15,"%"],["📅","está em dia de semana",k=>{const w=new Date(k+"T12:00:00").getDay();return w>0&&w<6},dentro,"fecha as calorias na meta em",15,"%"]];
  for(const[i,q,c,f,frase,min,u]of T){const a=[],b=[];for(const k of ks){const s=c(k),v=f(k);if(s==null||v==null)continue;(s?a:b).push(v)}if(a.length<8||b.length<8)continue;const ma=med(a),mb=med(b),dif=ma-mb,sd=Math.sqrt(med([...a.map(v=>(v-ma)**2),...b.map(v=>(v-mb)**2)]))||1,t=dif/(sd*Math.sqrt(1/a.length+1/b.length));
    if(dif<min||t<1.8)continue;out.push({i,t,q,txt:u==="%"?`Quando você ${q}, ${frase} <b>${Math.round(ma)}%</b> dos dias. Nos outros, ${Math.round(mb)}%.`:u==="h"?`Quando você ${q}, ${frase} <b>${hText(r1(ma))}</b>. Nos outros dias, ${hText(r1(mb))}.`:`Quando você ${q}, ${frase} <b>${r1(dif).toString().replace(".",",")}%</b> a mais.`,n:a.length+b.length})}
  return out.sort((a,b)=>b.t-a.t).slice(0,4);
}
function funcionaCard(){
  const b=$("funcBox");if(!b)return;const l=funciona();b.innerHTML=l.length?l.map(x=>`<div class="item func"><i data-emoji>${x.i}</i><div class="t">${x.txt}</div></div>`).join("")+'<p class="note">Comparação entre os seus próprios dias dos últimos 4 meses. Mostra o que anda junto, não prova a causa.</p>':'<p class="note">Ainda não achei um padrão claro. Preciso de pelo menos 16 dias com comida, sono, passos e treino registrados.</p>';
}
/* contas mais pesadas só quando a pessoa abre a parte */
function aoAbrir(id,fn){const d=$(id)?.closest("details");if(d&&!d.dataset.lz){d.dataset.lz=1;d.addEventListener("toggle",()=>d.open&&fn())}else if(d?.open)fn()}

/* ---- números que correm: do valor antigo para o novo ---- */
const contas={},contando={};
function corre(id,n,f){
  if(!n)return;const alvo=num(n.textContent.replace(/\./g,"")),de=contas[id],an=contando[id],segue=de===alvo&&an&&performance.now()<an.t0+an.ms;contas[id]=alvo;if(de==null&&id!=="k"&&id!=="p"||de===alvo&&!segue||calm()||document.hidden)return;const{o,t0,ms}=segue?an:contando[id]={o:de??0,t0:performance.now(),ms:Math.min(900,350+Math.abs(alvo-(de??0))*.5)};
  const t=now=>{if(!n.isConnected||contas[id]!==alvo)return;const u=Math.min(1,(now-t0)/ms),e=1-(1-u)**3;n.textContent=f(Math.round(o+(alvo-o)*e));if(u<1)requestAnimationFrame(t)};t(performance.now());
}
const barras_={};
function encheBarra(id,i){if(!i)return;const w=i.style.width,de=barras_[id]??"0%";barras_[id]=w;if(de===w||calm())return;i.style.transition="none";i.style.width=de;i.getBoundingClientRect();i.style.transition="";i.style.width=w}
function numeros(){
  const m=document.querySelectorAll("#meters .med");["k","p"].forEach((id,n)=>{corre(id,m[n]?.querySelector("b"),v=>String(v));encheBarra(id,m[n]?.querySelector(".bar i"))});
  corre("a",$("water")?.querySelector("b"),v=>String(v));encheBarra("a",$("water")?.querySelector(".bar i"));
}

/* ---- claro de dia, escuro à noite ---- */
const claroAgora=()=>{const m=nowMin();return m>=375&&m<1065};
const temaCor=theme;theme=function(t){
  const v=pref("claro")||"auto",claro=v==="1"||v==="auto"&&claroAgora(),r=document.documentElement;temaCor(t);if(claro){delete r.dataset.tema;r.dataset.theme="light";self.Android?.bars?.(self.Android.body?"#eef9f2":"#0b1511")}else delete r.dataset.theme;self.ceu?.();
};
let eraClaro=null;setInterval(()=>{if((pref("claro")||"auto")!=="auto")return;const c=claroAgora();if(eraClaro!=null&&c!==eraClaro&&!document.querySelector("body>.jogao,body>.rx-tela"))theme();eraClaro=c},30000);
const lookLivro=lookCard;lookCard=function(box){
  lookLivro(box);const now=pref("claro")||"auto",g=el("div","claros");for(const[k,t]of[["auto","🌗 Automático"],["1","☀️ Claro"],["0","🌙 Escuro"]])g.append(button(t,()=>{pref("claro",k);theme();lookCard(box)},k===now?"primary":""));box.prepend(g,el("p","note",now==="auto"?"Claro de dia e escuro à noite. A cor abaixo vale para o escuro.":"A cor abaixo vale para o escuro."));
  if(self.Android?.iconSet){const on=pref("iconeVivo")==="1";box.append(button((on?"✅":"⬜")+" Ícone do app muda com o humor dele",()=>{if(on){pref("iconeVivo","0");Android.iconSet("Main");return lookCard(box)}form("Ícone que muda",[],()=>{pref("iconeVivo","1");icone();lookCard(box)},"Ligar");$("dlg").querySelector("h2").after(el("p","note","A troca acontece quando você sai do app, no máximo algumas vezes por dia. Em alguns celulares, o atalho da tela inicial some e precisa ser colocado de novo."))},"wide"))}
};
/* fome perto da refeição, sono à noite; troca só ao sair do app */
function icone(){if(pref("iconeVivo")!=="1"||!self.Android?.iconSet)return;const m=nowMin(),z=self.vida?.(),n=m>=1350||m<330?"IconeDorme":z?.fome<.2?"IconeFome":"Main";if(Android.icon()!==n)Android.iconSet(n)}

/* ---- backup de tudo em um toque ---- */
const FORA=/^(gkey|dieta2:.*|erros|visual|sessao|esteira|fantasma|plano5k|testes)$/;
function pacoteTudo(){const p={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!FORA.test(k))p[k]=localStorage.getItem(k)}return{app:"zeca",versao:VERSAO,quando:new Date().toISOString(),dados:data,ajustes:p}}
function guardaTudo(){
  const nome=`zeca-${todayK()}-${hm(nowMin()).replace(":","h")}.json`,t=JSON.stringify(pacoteTudo());
  if(self.Android?.saveFile)return Android.saveFile(nome,t);if(self.Android)return self.Android.backupChoose?Android.backupChoose():$("export").click();
  const a=el("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);onSaved("");
}
self.onSaved=e=>{if(e)return toast(e);saveXt(x=>{x.bkp=todayK()});toast("💾 Tudo guardado em Downloads, pasta Zeca.");self.zecaVivo?.()?.play(Z_("joinha"));renderBkp()};
const Z_=id=>ZECA.find(z=>z.id===id);
/* o arquivo novo traz registros e ajustes; o texto antigo, só registros. Os dois voltam pelo mesmo botão */
function abreBackup(){
  const antes=$("import").onclick;$("import").onclick=e=>{
    let o;try{o=JSON.parse($("backup").value)}catch{return antes(e)}if(o?.app!=="zeca"||!o.dados)return antes(e);
    $("backup").value=JSON.stringify(o.dados);antes(e);const f=$("dlg").querySelector("form"),aj=Object.entries(o.ajustes||{}).filter(([k,v])=>typeof v==="string"&&/^[\w:.-]{1,60}$/.test(k)&&!FORA.test(k)&&v.length<200000);
    if(f&&$("dlg").open&&aj.length)f.addEventListener("submit",()=>{for(const[k,v]of aj)try{localStorage.setItem(k,v)}catch{}setTimeout(()=>{theme();render()},300)});
  };
}
function renderBkp(){
  const g=$("backup")?.closest(".grupo");if(!g)return;let c=$("bkp1");if(!c){c=el("div");c.id="bkp1";g.querySelector(".miolo").prepend(c)}
  const u=xt().bkp;c.replaceChildren(button(`💾 Guardar tudo em um toque<small>${u?"Último: "+br(u):"Registros, treinos e ajustes em um arquivo só"}</small>`,guardaTudo,"primary wide plan"),el("p","note","A chave da IA não vai no arquivo. Para voltar tudo em outro celular, use Restaurar de um arquivo."));
}

/* ---- montagem ---- */
const renderLivro=self.renderIdeias;self.renderIdeias=()=>{renderLivro();if(!ready||!$("maisHoje"))return;save.n=(save.n||0)+1;numeros();notaCard();icone();if($("v-hist").hidden)return;for(const[id,f]of LIVRO)if($(id)?.closest("details")?.open)f()};
const LIVRO=[["anoBox",anoCard],["funcBox",funcionaCard],["linhaBox",linhaCard]];
const readyLivro=self.afterReady;self.afterReady=()=>{readyLivro();
  if(!$("notaBox")){const c=el("div","card"),d=[el("div","card"),el("div","card"),el("div","card")];c.id="notaBox";["anoBox","funcBox","linhaBox"].forEach((id,i)=>d[i].id=id);$("mesBox").before(c);$("histMeals").after(group("📅 O ano em cores",[d[0]]),group("🔎 O que funciona pra você",[d[1]]),group("🏁 Linha do tempo",[d[2]]));for(const[id,f]of LIVRO)aoAbrir(id,f)}
  notaCard();renderBkp();abreBackup();theme();eraClaro=claroAgora();
};
const topicsLivro=topics;topics=s=>{const t=topicsLivro(s),o=notaDia(dayAt(-1));if(o&&new Date().getHours()<12)t.push({id:"nota",peso:40,say:[o.n>=75?`Ontem sua nota foi ${o.n}. Mandou bem!`:`Ontem a nota foi ${o.n}. Hoje a gente melhora!`]});return t};
(()=>{const css=document.createElement("style");css.textContent=`
.ano{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 12px}#anoBox .ano button{display:block;padding:0;border:0;background:none!important;text-align:left;min-height:0}#notaBox .grandao b{font-size:22px}.ano button{align-self:start}.ano small{display:block;color:var(--muted);font-size:13.5px;margin-bottom:4px}.ano span{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}.ano span i{aspect-ratio:1;border-radius:3px}
.q0{background:var(--line)}.q1{background:color-mix(in srgb,var(--leaf) 28%,var(--soft))}.q2{background:color-mix(in srgb,var(--leaf) 52%,var(--soft))}.q3{background:color-mix(in srgb,var(--leaf) 76%,var(--soft))}.q4{background:var(--leaf)}.ano .f{box-shadow:inset 0 0 0 1px var(--line)}
.anoL{display:flex;gap:4px;align-items:center;justify-content:flex-end;margin-top:12px;color:var(--muted)}.anoL i{width:13px;height:13px;border-radius:3px}
.linhaT{list-style:none;margin:0;padding:0 0 0 4px}.linhaT li{display:flex;gap:12px;align-items:center;padding:9px 0;position:relative}.linhaT li>i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--card);border:2px solid var(--line);font-style:normal;font-size:19px;flex:none;z-index:1}.linhaT li:not(.mesT)::before{content:"";position:absolute;left:18px;top:0;bottom:0;width:2px;background:var(--line)}.linhaT small{display:block;color:var(--muted)}.linhaT .mesT{font-weight:900;font-size:14px;color:var(--muted);display:block;padding:12px 0 4px}.linhaT .mesT::first-letter{text-transform:uppercase}
.func{align-items:flex-start}.func>i{font-style:normal;font-size:24px;margin-right:10px}.func .t{font-weight:500;line-height:1.4}
.claros{display:grid;grid-template-columns:1.6fr 1fr 1.1fr;gap:6px}.claros button{padding:10px 2px;font-size:14.5px}.med .bar i,#water .bar i{transition:width .7s cubic-bezier(.2,.8,.3,1)}
.sortable-fallback{background:var(--soft)!important;z-index:99}
`;document.head.append(css)})();
