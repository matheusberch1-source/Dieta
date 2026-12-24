/* ---------- versão 40: descanso que aprende, semana remontada, volta com calma, tempo do treino, plano de 12 semanas, corrida em números grandes, passos por hora e sono em uma frase ---------- */
const diasEntre=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5),mmss=s=>`${Math.floor(s/60)}:${String(Math.round(s)%60).padStart(2,"0")}`;

/* ---- descanso que aprende: compara a pausa planejada com a que a pessoa faz de verdade ---- */
const pausaBase=restFor,grupoP=id=>isolado(id)?"leve":"forte",durSerie=q=>num(q.reps)*3.5+12;
const fatorPausa=id=>{const l=xt().pausa?.[grupoP(id)]||[];return l.length<6?1:clamp(median(l),.7,1.35)};
restFor=function(e,q){const s=pausaBase(e,q);if(!e||mem.get("descanso")||light())return s;const f=fatorPausa(e.id);return f===1?s:clamp(Math.round(s*f/5)*5,40,210)};
const feitaFol=feitaSerie;feitaSerie=function(s,e,st,ef){st.t=Date.now();return feitaFol(s,e,st,ef)};
/* pausas reais desta sessão: só entre séries seguidas do mesmo exercício */
function pausasDe(s){
  const o=[];for(const e of s?.ex||[]){const l=e.sets.filter(q=>q.ok&&q.t);for(let i=1;i<l.length;i++){const p=(l[i].t-l[i-1].t)/1000-durSerie(l[i]);if(p>10&&p<420)o.push({id:e.id,p,r:p/pausaBase(e,l[i-1])})}}return o;
}
function aprendePausa(s){const l=pausasDe(s);if(!l.length||light()||mem.get("descanso"))return;saveXt(x=>{x.pausa={...x.pausa};for(const q of l){const g=grupoP(q.id);x.pausa[g]=[...(x.pausa[g]||[]),+q.r.toFixed(2)].slice(-20)}})}

/* ---- onde foi o tempo ---- */
function tempoTr(s){
  const l=(s?.ex||[]).flatMap(e=>e.sets).filter(q=>q.ok);if(l.filter(q=>q.t).length<4||l.some(q=>!q.t))return null;
  const tot=(Date.now()-s.start)/1000,w=Math.min(tot,l.reduce((a,q)=>a+durSerie(q),0)),r=Math.min(tot-w,pausasDe(s).reduce((a,q)=>a+q.p,0));return tot<300?null:{tot,w,r,o:Math.max(0,tot-w-r)};
}
const minT=s=>Math.round(s/60);
function tempoCena(t){
  const p=[["Séries",t.w,"--leaf"],["Descanso",t.r,"--blue"],["Entre aparelhos",t.o,"--orange"]],f=t.o/t.tot;
  return{a:"cintura",g:`${minT(t.tot)}<i>min</i>`,n:"onde foi o tempo",c:"--brand",x:`<span class="tempoB">${p.map(q=>`<i style="flex:${Math.max(1,q[1]).toFixed(0)};background:var(${q[2]})"></i>`).join("")}</span><span class="tempoL">${p.map(q=>`<span><i style="background:var(${q[2]})"></i>${q[0]} <b>${minT(q[1])} min</b></span>`).join("")}</span>`,
    fala:f>.35?"Muito tempo foi entre um aparelho e outro. Já separe o próximo.":t.r>t.w*2.6?"O descanso foi longo. Fique de olho na contagem.":"Tempo bem usado hoje."};
}
let tempoFim=null;const cenaFol=cenaTreino;cenaTreino=function(l,was){const c=cenaFol(l,was);if(tempoFim)c.splice(Math.max(1,c.length-1),0,tempoCena(tempoFim));return c};
const fimFol=finishSession;finishSession=function(){const s=session();if(s?.ex.some(e=>e.sets.some(q=>q.ok))){tempoFim=tempoTr(s);aprendePausa(s)}try{return fimFol()}finally{tempoFim=null}};

/* ---- volta depois de parar: a carga desce conforme o tempo fora e sobe a cada treino ---- */
function paradaAgora(){
  const L=tr().logs,h=todayK();for(let i=L.length-1;i>=0&&L[i].d>dayAt(-120);i--){const v=L[i+1]?.d||h,g=diasEntre(L[i].d,v);if(g>=10)return diasEntre(v,h)>45?null:{i,g,passos:g<14?1:g<21?2:g<35?3:4,k:g<14?.9:g<21?.85:g<35?.8:g<60?.7:.6}}return null;
}
function voltaDe(id){
  const p=paradaAgora();if(!p)return null;const L=tr().logs,topo=l=>Math.max(0,...l.ex.find(e=>e.id===id).sets.map(q=>num(q.kg))),tem=l=>!l.leve&&l.ex.some(e=>e.id===id),a=L.slice(0,p.i+1).filter(tem).at(-1),d=L.slice(p.i+1).filter(tem),de=a?topo(a):0;
  if(!de||d.length>=p.passos)return null;const u=d.length?topo(d.at(-1)):0,alvo=de*(p.k+(1-p.k)*d.length/p.passos),st=/Halteres/.test(exById(id)?.[3]||"")||de<20?1:2.5,kg=Math.max(u,Math.round(alvo/st)*st);return kg>=de?null:{kg,de,g:p.g,falta:p.passos-d.length};
}
ACT.volta=["🔁 Voltando","var(--blue)"];
const conselhoFol=advice;advice=function(id,reps){const a=conselhoFol(id,reps);if(["dor","leve","nova"].includes(a.act))return a;const v=voltaDe(id);return v?{act:"volta",kg:v.kg,from:v.de,why:`Você ficou ${v.g} dias parado. ${v.falta>1?`Em ${v.falta} treinos volta ao normal`:"No próximo treino volta ao normal"}.`}:a};

/* ---- plano de 12 semanas: 3 blocos de 4, com semanas leves na 4 e na 8 ---- */
const BLOCOS=[["Base","Mais repetições, com carga que dá para controlar."],["Construção","As repetições de sempre, subindo a carga."],["Força","Menos repetições e mais carga."]];
function planoSem(k=todayK()){const i=xt().plano12?.ini;if(!i)return 0;const n=Math.floor(diasEntre(i,k)/7)+1;return n>12?0:n<1?-1:n}
const blocoDe=s=>Math.floor((s-1)/4),leveS=s=>s===4||s===8;
const repPlano=(id,r,s)=>{const b=blocoDe(s),z=isolado(id);return b===0?Math.min(z?18:15,r+(z?3:2)):b===2?Math.min(r,Math.max(z?8:5,r-2)):r};
const semTxt=s=>leveS(s)?"Semana leve: 60% da carga":s===12?"Última: mostre o que ganhou":BLOCOS[blocoDe(s)][1];
/* na semana leve do plano, a carga já vem menor */
function planoLeve(){const s=planoSem();if(!leveS(s))return;const fim=maisDia(xt().plano12.ini,s*7-1);if(xt().leveAte!==fim)saveXt(x=>{x.leveAte=fim})}
/* quanto subiu o melhor de cada exercício, do começo ao fim do plano */
function ganhoPlano(){
  const i=xt().plano12?.ini;if(!i)return[];const m=(a,b)=>{const o={};for(const l of tr().logs)if(!l.leve&&l.d>=a&&l.d<=b)for(const e of l.ex)o[e.id]=Math.max(o[e.id]||0,rm1(e.sets));return o},a=m(i,maisDia(i,20)),b=m(maisDia(i,28),maisDia(i,90));
  return Object.keys(b).filter(k=>a[k]&&b[k]).map(k=>({id:k,p:Math.round((b[k]/a[k]-1)*100)})).sort((x,y)=>y.p-x.p);
}
function plano12Box(){
  const s=planoSem(),on=!!xt().plano12&&s,g=on?ganhoPlano().filter(q=>q.p>0).slice(0,3):[],a=dialog("Plano de 12 semanas",`<p>${on?s<0?`Começa na segunda, ${br(xt().plano12.ini)}.`:`<b>Semana ${s}: ${leveS(s)?"leve":BLOCOS[blocoDe(s)][0]}</b><br>${semTxt(s)}`:"O mesmo treino, mudando aos poucos: primeiro repetições, depois carga."}</p>
    <div class="p12">${BLOCOS.map(([n,t],b)=>`<div class="${on&&s>0&&blocoDe(s)===b?"on":""}"><b>${n}</b><span>${[1,2,3,4].map(i=>{const q=b*4+i;return`<i class="${on&&q<s?"ok":""}${q===s?" eu":""}${leveS(q)?" lv":""}">${q}</i>`}).join("")}</span><small>${t}</small></div>`).join("")}</div>${g.length?`<p>Já subiu: ${g.map(q=>`${esc(exName(q.id))} <b>+${q.p}%</b>`).join(", ")}.</p>`:""}<p class="note">As semanas 4 e 8 são leves, para o corpo recuperar. Os exercícios continuam os mesmos.</p>`);
  const vai=(f,t)=>{$("dlg").close();saveXt(f);planoLeve();renderTreino();toast(t)};
  if(on)a.append(button("Sair do plano",()=>{vai(x=>{delete x.plano12;if(leveS(s))delete x.leveAte},"Voltei ao treino de sempre.")}));
  else{const seg=mondayOf(todayK()),ini=diasEntre(seg,todayK())<3?seg:maisDia(seg,7);a.append(button(`Começar ${ini===seg?"nesta semana":"na segunda"}`,()=>vai(x=>{x.plano12={ini}},"Plano de 12 semanas ligado 💪"),"primary"))}
  a.closeBtn();
}

/* ---- faltou: o resto da semana se reorganiza ---- */
const DIAS7=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"],posD=wd=>(wd+6)%7;
const planosFol=self.plansNow;
self.plansNow=()=>{
  let P=planosFol();const s=planoSem();if(s>0&&!leveS(s))P=P.map(([d,n,ids])=>[d,n,ids.map(par).map(([id,r])=>[id,repPlano(id,r,s)])]);
  const t=xt().semT;if(t?.seg===mondayOf(todayK()))P=P.map(([d,n,ids])=>{const q=t.d[chaveO(n)];return q==null?[d,n,ids]:[(q+1)%7,`${DIAS7[q]} · ${chaveO(n)}`,ids]}).sort((a,b)=>posD(a[0])-posD(b[0]));return P;
};
function remonta(){
  const L=tr().logs,h=todayK(),seg=mondayOf(h),wd=diasEntre(seg,h);if(!L.length||L.at(-1).d<dayAt(-28))return null;
  const sem=L.filter(l=>l.d>=seg),fez=new Set(sem.map(l=>chaveO(l.name))),hoje=sem.some(l=>l.d===h),P=plansNow().map(p=>({k:chaveO(p[1]),d:posD(p[0])})),pend=P.filter(p=>!fez.has(p.k)),foi=pend.filter(p=>p.d<wd);if(!foi.length||sem.length>=P.length)return null;
  const id=seg+foi.map(p=>p.k).join();if(xt().semNao===id)return null;
  const ini=wd+(hoje?1:0),livres=7-ini;if(livres<1)return null;const n=Math.min(pend.length,livres),fila=[...pend].sort((a,b)=>a.d-b.d),usados=new Set(sem.map(l=>diasEntre(seg,l.d)));let bom=null;
  for(let m=1;m<128;m++){const d=[...Array(7).keys()].filter(i=>m>>i&1);if(d.length!==n||d[0]<ini)continue;let v=0;d.forEach((x,i)=>{if(d.includes(x-1)||usados.has(x-1))v+=10;v+=x===6?4:x===5?1.5:0;v+=Math.abs(x-fila[i].d)*.5});if(!bom||v<bom.v)bom={v,d}}
  return{id,seg,l:fila.slice(0,n).map((p,i)=>({k:p.k,d:bom.d[i]})),fora:fila.slice(n).map(p=>p.k),foi:foi.map(p=>DIAS7[p.d].toLowerCase()),junto:bom.d.some(x=>bom.d.includes(x-1))};
}
function remontaCard(){
  const r=remonta();if(!r)return null;const c=node(`<div class="card remonta"><h2>Faltou ${r.foi.join(" e ")}? A semana fica assim</h2><div class="sem7">${r.l.map(q=>`<div><small>${DIAS7[q.d]}</small><b>${esc(q.k)}</b></div>`).join("")}</div>${r.fora.length?`<p class="note">${esc(r.fora.join(" e "))} fica para a semana que vem.</p>`:r.junto?'<p class="note">Tem dois dias seguidos. Durma bem entre eles.</p>':""}<div class="grid2"></div></div>`);
  c.lastChild.append(button("Usar assim",()=>{saveXt(x=>{x.semT={seg:r.seg,d:Object.fromEntries(r.l.map(q=>[q.k,q.d]))};if(r.fora.length)x.semNao=r.id});renderTreino();self.manda?.();toast("Semana reorganizada 👍")},"primary"),button("Deixar como está",()=>{saveXt(x=>{x.semNao=r.id});renderTreino()}));return c;
}
const muscFol=musculacao;musculacao=function(box){
  muscFol(box);if(session())return;const c=box.querySelector(".comeca")?.closest(".card"),s=planoSem(),p=paradaAgora();
  if(c&&p&&!light()&&tr().logs.length-1-p.i<p.passos)c.querySelector("h2").after(node(`<p class="note voltaN">🔁 Você ficou ${p.g} dias fora. As cargas voltam mais leves e sobem em ${p.passos} treino${p.passos>1?"s":""}.</p>`));
  if(c&&s){const b=button(s<0?`Plano de 12 semanas<small>começa segunda</small>`:`Semana ${s} de 12 · ${leveS(s)?"leve":BLOCOS[blocoDe(s)][0]}<small>${semTxt(s)}</small><span class="bar"><i style="width:${s/12*100}%"></i></span>`,plano12Box,"plan wide p12b");c.querySelector(".comeca").after(b)}
  else box.querySelector(".outros .miolo")?.append(button("📅 Plano de 12 semanas<small>o treino muda sozinho até a semana 12</small>",plano12Box,"plan"));
  const r=remontaCard();if(r)box.prepend(r);
};

/* ---- treino mais limpo: na tela, só o exercício da vez ---- */
let filaAberta=false;
const sessFol=sessionView;sessionView=function(box,s){
  sessFol(box,s);const f=box.querySelector(".filaS");if(!f)return;const all=s.ex.flatMap(e=>e.sets),fim=all.length&&all.every(q=>q.ok),e=curEx(s),i=s.ex.indexOf(e),prox=s.ex.slice(i+1).concat(s.ex.slice(0,Math.max(0,i))).find(x=>x!==e&&x.sets.some(q=>!q.ok));
  const d=node(`<details class="card filaD"><summary><span><small>${fim?"Tudo feito":prox?"Depois":"Último exercício"}</small><b>${fim?"Pode finalizar 💪":prox?esc(exName(prox.id)):"Falta pouco!"}</b></span></summary></details>`);
  d.open=filaAberta;d.ontoggle=()=>filaAberta=d.open;f.before(d);f.classList.remove("card");f.querySelector("h2")?.remove();d.append(f);const canc=[...box.children].at(-1);if(canc?.classList.contains("fraco"))d.append(canc);
  const rc=box.querySelector("#restCard small");if(rc&&e&&fatorPausa(e.id)!==1&&!mem.get("descanso"))rc.textContent="Descanso no seu ritmo";
  const a=box.querySelector(".agora .acoes");if(a&&a.children.length>3){const m=[...a.children].find(q=>/Falar/.test(q.textContent));if(m)m.childNodes.forEach?.(n=>{if(n.nodeType===3)n.data=n.data.replace("Falar a carga","Falar")})}
};
const iniciaFol=startSession;startSession=function(n,i){filaAberta=false;return iniciaFol(n,i)};

/* na esteira os lembretes também esperam */
const corridaCalma=corrida;corrida=box=>{corridaCalma(box);self.Android?.calma?.(!!tread()&&!tread().paused)};

/* ---- resumo falado da corrida ---- */
const falaTempo=ms=>{const m=Math.round(ms/6e4),h=Math.floor(m/60);return`${h?`${h} hora${h>1?"s":""} e `:""}${m%60} minuto${m%60===1?"":"s"}`},falaRitmo=s=>`${Math.floor(s/60)} e ${String(Math.round(s)%60).padStart(2,"0")}`;
function falaCorrida(r,ant){
  const km=r.m/1000,rt=r.ms/1000/km,p=[`Você ${r.tipo==="Esteira"?"fez":"correu"} ${kmText(km)} quilômetros em ${falaTempo(r.ms)}.`,`Ritmo de ${falaRitmo(rt)} por quilômetro.`],pares=ant.filter(q=>q.m>=1000&&q.tipo===r.tipo&&q.m>=r.m*.6&&q.m<=r.m*1.7).slice(-8);
  if(pares.length>=2){const d=Math.round(median(pares.map(q=>q.ms/q.m))-rt);p.push(Math.abs(d)<4?"Igual ao seu costume.":d>0?`${d} segundos mais rápido que o seu costume.`:`${-d} segundos mais lento que o seu costume.`)}
  if(ant.length>=3&&r.m>Math.max(...ant.map(q=>q.m)))p.push("Foi a sua corrida mais longa. Parabéns!");
  else if(r.splits?.length>=3){const b=r.splits.indexOf(Math.min(...r.splits));p.push(`O quilômetro ${b+1} foi o melhor.`)}return p.join(" ");
}
const saveFol=saveRun;saveRun=function(r){const ant=tr().runs.slice();const v=saveFol(r);if(r.m>=300&&!r.dito&&tr().runs.length&&self.Android?.say&&(!Android.runVoiceOn||Android.runVoiceOn()))setTimeout(()=>Android.say(falaCorrida(r,ant)),700);return v};

/* ---- corrida que não se perde: o celular guardou e a pessoa decide ---- */
function corridaSalva(){
  if(!self.Android?.runSaved||gps()?.on||$("dlg").open)return;let g;try{g=JSON.parse(Android.runSaved()||"null")}catch{}if(!(g?.m>=50))return;
  const a=dialog("Sua corrida está guardada",`<p>O celular parou no meio: <b>${kmText(g.m/1000)} km</b> em <b>${clock(g.ms)}</b>.</p>`),fecha=f=>()=>{$("dlg").close();f()};
  a.append(button("▶ Continuar de onde parou",fecha(()=>{Android.runResume();setTimeout(()=>{show("treino");sub="run";renderTreino()},700)}),"primary"),button("🏁 Salvar assim",fecha(()=>{Android.runForget();saveRun({tipo:"Rua",ms:g.ms,m:Math.round(g.m),kcal:Math.round(bodyKg()*g.m/1000),splits:g.splits||[],points:cleanPath(g.points),h:g.fim?g.fim-g.ms:Date.now()-g.ms});renderTreino()})),button("Apagar",fecha(()=>Android.runForget()),"fraco"));
}
/* esteira aberta e esquecida: não soma horas que ninguém correu */
function esteiraSalva(){
  const t=tread();if(!t||t.paused||Date.now()-t.at<20*6e4||$("dlg").open)return;const at=t.at;t.paused=true;mem.set("esteira",t);
  const a=dialog("Ainda estava na esteira?",`<p>O app ficou fechado ${falaTempo(Date.now()-at)}.</p>`);a.append(button("Parei ali",()=>{$("dlg").close();renderTreino()},"primary"),button("Continuei correndo",()=>{$("dlg").close();const x=tread();x.paused=false;x.at=at;mem.set("esteira",treadTick(x));renderTreino()}));
}

/* ---- meta de passos que cresce: sobe um pouco quando você bate, espera quando não ---- */
const metaIni=stepGoal,seteDe=seg=>[...Array(7)].map((_,i)=>data[maisDia(seg,i)]?.steps||0).filter(n=>n>500);
function proxMeta(g,l){
  if(l.length<3)return{g,m:0};const b=l.filter(n=>n>=g).length;if(b>=4||b>=l.length*.6)return{g:Math.min(15000,g+clamp(Math.round(g*.05/250)*250,250,500)),m:1,b,n:l.length};
  return b<=1&&median(l)<g*.7?{g:Math.max(3000,g-250),m:-1,b,n:l.length}:{g,m:0,b,n:l.length};
}
function metaSemana(seg){
  const r=xt().metaP||{};if(r[seg])return r[seg];const a=Object.keys(r).filter(k=>k<seg).sort().at(-1);if(!a||diasEntre(a,seg)>70)return null;let g=r[a];for(let k=a;k<seg;k=maisDia(k,7))g=proxMeta(g,seteDe(k)).g;return g;
}
stepGoal=function(k=todayK()){return xt().passosMeta>0?xt().passosMeta:metaSemana(mondayOf(k))||metaIni(k)};
function guardaMeta(){const seg=mondayOf(todayK());if(xt().passosMeta>0||xt().metaP?.[seg])return;let n=0;for(let i=1;i<=21;i++)if((data[maisDia(seg,-i)]?.steps||0)>500)n++;if(n<4)return;const g=stepGoal();saveXt(x=>{x.metaP={...x.metaP,[seg]:g};for(const k of Object.keys(x.metaP).sort().slice(0,-14))delete x.metaP[k]})}
function metaTxt(){
  if(xt().passosMeta)return"Meta fixa, escolhida por você.";const seg=mondayOf(todayK()),a=maisDia(seg,-7),g=xt().metaP?.[a];if(!g)return"A meta sobe aos poucos, toda segunda, quando você bate a da semana.";const q=proxMeta(g,seteDe(a));
  return q.m>0?`Você bateu ${q.b} de ${q.n} dias, então a meta subiu para ${pt(stepGoal())}.`:q.m<0?`Semana difícil. A meta desceu para ${pt(stepGoal())}, para você voltar a bater.`:q.n?`Você bateu ${q.b} de ${q.n} dias. A meta espera em ${pt(stepGoal())} até ficar fácil.`:`A meta continua em ${pt(stepGoal())}.`;
}
/* ---- passos por hora: hoje e o seu normal ---- */
function horasNormais(){
  const l=Object.entries(corpoZ?.dias||{}).filter(([k,h])=>k<todayK()&&Array.isArray(h)&&h.reduce((a,v)=>a+num(v),0)>500).map(q=>q[1]);if(l.length<3)return null;return[...Array(24)].map((_,i)=>l.reduce((a,h)=>a+num(h[i]),0)/l.length);
}
function horaFrase(h){
  const p=h.map((v,i)=>[v,i]).filter(q=>q[1]>5&&q[1]<23),t=p.filter(q=>q[0]>250).sort((a,b)=>b[0]-a[0]).slice(0,2).map(q=>q[1]).sort((a,b)=>a-b);let best=0,at=0,run=0;for(let i=8;i<22;i++){if(h[i]<130){if(++run>best){best=run;at=i-run+1}}else run=0}
  return`${t.length?`Você anda mais às ${t.join("h e às ")}h.`:""}${best>=3?` Das ${at}h às ${at+best}h quase não levanta.`:""}`.trim();
}
function horasFaixa(h,n){
  const mx=Math.max(400,...(h||[]),...(n||[])),ag=new Date().getHours(),lin=(t,l,hj)=>`<div><small>${t}</small>${[...Array(18)].map((_,j)=>{const i=j+6,v=num(l[i]);return`<i class="${hj&&i>ag?"fut":v<100?"par":""}" data-t="${i}h às ${i+1}h: ${pt(v)} passos" style="--p:${Math.round(25+75*Math.min(1,v/mx))}%"></i>`}).join("")}</div>`;
  const d=el("div","faixaH",`${lin("Hoje",h||[],true)}${n?lin("Normal",n):""}<p><small></small><span>6h</span><span>12h</span><span>18h</span><span>23h</span></p><output></output>`);d.onpointerdown=d.onpointermove=e=>{const i=document.elementFromPoint(e.clientX,e.clientY)?.dataset?.t;if(i)d.lastChild.textContent=i};return d;
}

/* ---- a noite em uma frase ---- */
const FEZ_N={alcool:"bebeu álcool",cafe:"tomou café tarde",janta:"jantou tarde",cel:"mexeu no celular na cama",tarde:"deitou fora do seu horário",treino:"treinou tarde"};
function noiteFrase(k=todayK()){
  const h=xt().sleep[k],s=sleepScore(k);if(!h||!s)return"";const f=fatoresNoite(k)||{},v=vilaoSono().l.map(q=>q.id),c=[...v,"alcool","cafe","janta","cel","tarde","treino"].find(i=>f[i]),cama=camaHoje(),b=cama?cama.m:bedMin(),H=m=>hm(((m%1440)+1440)%1440);
  if(s.s>=80&&h>=7)return c?`${hText(h)} de sono, noite boa. E olha que você ${FEZ_N[c]}.`:`${hText(h)} de sono, noite boa. Repita o horário de ontem.`;
  const faz={alcool:"hoje, deixe a bebida para outro dia",cafe:`hoje, o último café é até ${H(b-480)}`,janta:`hoje, jante até ${H(b-150)}`,cel:"hoje, largue o celular antes de deitar",tarde:`hoje, deite às ${H(b)}`,treino:"hoje, treine mais cedo ou relaxe antes de deitar"};
  return`${hText(h)} de sono${h<7?" é pouco":""}${c?`: você ${FEZ_N[c]}. ${faz[c][0].toUpperCase()+faz[c].slice(1)}`:`. Hoje, deite às ${H(b)}`}.`;
}
/* ---- sono em dívida: quanto falta e em quantas noites resolve ---- */
function planoSono(d){
  const o=[];let r=Math.round(d*60);for(let i=0;i<14&&r>0;i++){const k=dayAt(i),fds=[5,6].includes(new Date(k+"T12:00:00").getDay()),a=Math.min(r,fds?60:30);r-=a;o.push({k,a})}return{l:o,ok:r<=0};
}
function dividaCard(){
  const d=sleepDebt(),c=el("div","divida");if(d.n<2)return c;if(d.h<1){c.innerHTML="<p><b>Sono em dia nesta semana.</b></p>";return c}
  const p=planoSono(d.h),u=p.l.at(-1),dia=k=>k===todayK()?"hoje":DIAS7[posD(new Date(k+"T12:00:00").getDay())].toLowerCase(),cama=camaHoje();
  c.innerHTML=`<div class="dvT"><b>${hText(d.h)}</b><small>de sono faltando<br>nos últimos 7 dias</small></div><div class="dvN">${p.l.slice(0,7).map(q=>`<div><i style="height:${Math.round(q.a/60*100)}%"></i><small>${dia(q.k).slice(0,3)}</small></div>`).join("")}</div><p>${cama?`<b>Hoje, deite às ${hm(cama.m%1440)}.</b> `:""}Durma 30 min a mais por noite, e 1 h na sexta e no sábado: ${p.ok?p.l.length<=7?`em dia até ${dia(u.k)}.`:`em dia em ${p.l.length} noites.`:"em duas semanas já melhora muito."}</p>`;return c;
}
const tilesFol=corpoTiles;corpoTiles=function(){tilesFol();const g=$("corpo2");if(!g)return;g.querySelector(".fraseN")?.remove();const t=nowMin()<720&&xt().sleep[todayK()]?noiteFrase():"";if(t)g.append(el("p","note fraseN",esc(t)))};

const readyFol=self.afterReady;self.afterReady=()=>{readyFol();planoLeve();guardaMeta();setTimeout(()=>{corridaSalva();esteiraSalva()},1200)};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ready)setTimeout(corridaSalva,600)});

(()=>{const css=document.createElement("style");css.textContent=`
.tempoB{display:flex;gap:2px;height:16px;border-radius:8px;overflow:hidden;margin:14px auto 10px;width:min(280px,76vw)}.tempoB i{display:block}.tempoL{display:grid;gap:5px;justify-content:center;font-size:15px}.tempoL>span{display:flex;align-items:center;gap:7px}.tempoL i{width:10px;height:10px;border-radius:50%}.tempoL b{margin-left:auto;padding-left:14px}
.p12{display:grid;gap:8px;margin:12px 0}.p12>div{border:1px solid var(--line);border-radius:14px;padding:10px 12px}.p12>div.on{border-color:var(--brand)}.p12 span{display:flex;gap:6px;margin:7px 0 6px}.p12 span i{flex:1;font-style:normal;font-weight:800;font-size:14px;text-align:center;padding:5px 0;border-radius:8px;background:var(--soft);color:var(--muted)}.p12 i.lv{border:1px dashed var(--blue)}.p12 i.ok{background:var(--leaf);color:var(--ink)}.p12 i.eu{background:var(--brand);color:var(--ink)}.p12 small{color:var(--muted)}.p12b{margin-bottom:10px}.p12b .bar{display:block;margin-top:8px}.p12b .bar i{display:block}
.remonta h2{font-size:18px}.sem7{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin:4px 0 12px}.sem7>div{background:var(--soft);border-radius:12px;padding:10px 6px;text-align:center}.sem7 small{display:block;color:var(--muted);font-size:14px}.voltaN{text-align:left;margin:0 0 10px}
.filaD>summary{list-style:none;display:flex;align-items:center;cursor:pointer}.filaD>summary::-webkit-details-marker{display:none}.filaD>summary::after{content:"›";margin-left:auto;font-size:24px;color:var(--muted);transform:rotate(90deg)}.filaD[open]>summary::after{transform:rotate(-90deg)}.filaD>summary small{display:block;color:var(--muted);font-size:14px}.filaD .filaS{margin-top:10px}.filaD>.fraco{width:100%;margin-top:6px}
.giga{text-align:center;padding:4px 0 8px}.giga div{padding:6px 0}.giga b{display:block;font-weight:900;line-height:.95;font-variant-numeric:tabular-nums;letter-spacing:-.03em;font-size:clamp(58px,20vw,92px)}.giga div:first-child b{font-size:clamp(84px,30vw,136px)}.giga small{color:var(--muted);font-size:17px;font-weight:700}#treinoBody .maisR{margin-top:8px}
.faixaH{margin:12px 0 4px}.faixaH>div,.faixaH>p{display:grid;grid-template-columns:52px repeat(18,1fr);gap:2px;align-items:center;margin:0 0 4px}.faixaH small{font-size:13.5px;color:var(--muted)}.faixaH i{height:34px;border-radius:5px;background:color-mix(in srgb,var(--orange) var(--p),var(--soft))}.faixaH i.par{background:var(--line)}.faixaH i.fut{background:none;border:1px dashed var(--line)}.faixaH{touch-action:pan-y}.faixaH output{display:block;min-height:20px;text-align:center;font-size:14px;font-weight:700}.faixaH p span{font-size:13px;color:var(--muted);grid-column:span 6}.faixaH p span:nth-child(4){grid-column:span 5}.faixaH p span:last-child{grid-column:span 1;justify-self:end}
.fraseG{font-size:18px;font-weight:700;line-height:1.35;margin:14px 0 6px}.dvT{display:flex;gap:12px;align-items:center;margin-top:12px}.dvT b{font-size:34px;font-variant-numeric:tabular-nums}.dvT small{color:var(--muted);line-height:1.3}.dvN{display:flex;gap:8px;height:74px;margin:10px 0}.dvN>div{flex:1;max-width:44px;display:flex;flex-direction:column;justify-content:flex-end;text-align:center}.dvN i{display:block;background:var(--blue);border-radius:4px 4px 0 0;max-height:52px}.dvN small{font-size:13.5px;color:var(--muted);height:18px}
`;document.head.append(css)})();
if(ready)self.afterReady();
