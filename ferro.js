/* ---------- treino que responde: um toque por série, carga falada, recorde na hora, fim em cena, melhor dia e água pelo suor ---------- */
const ESF=["","Fácil","Certo","Difícil"];

/* ---- um toque: marca a série, diz como foi e já acerta a carga da próxima ---- */
function ajustaProxima(e,st){
  const resta=e.sets.filter(q=>!q.ok);if(!resta.length||light())return"";const alvo=num(e.alvo)||10,kg=num(st.kg),reps=num(st.reps);
  if(!kg){if(st.e===1&&reps>=alvo){for(const q of resta)q.reps=reps+2;return`Fácil? Na próxima, tente ${reps+2} repetições.`}return""}
  const p=stepOf(e.id,kg),novo=reps<=alvo-4||st.e===3&&reps<alvo-1?Math.max(p,kg-p):st.e===1&&reps>=alvo&&!e.dor?kg+p:kg;for(const q of resta)q.kg=novo;
  return novo===kg?"":novo>kg?`Sobrou força: a próxima vai com ${kgFmt(novo)} kg.`:`Para manter o movimento certo, a próxima vai com ${kgFmt(novo)} kg.`;
}
function feitaSerie(s,e,st,ef){
  const antes=JSON.stringify(s),i=s.ex.indexOf(e);st.ok=true;if(ef)st.e=ef;delete e.ver;s.cur=i;const m=ef?ajustaProxima(e,st):"",r=recordeAgora(s,e,st);mem.set("sessao",s);if(curEx(s)?.sets.some(q=>!q.ok))startRest(restFor(e,st));else{restEnd=0;self.Android?.rest?.(0)}renderTreino();
  if(r)festaRecorde(e,st,r);if(m)toast(m,()=>{if(!session())return;mem.set("sessao",JSON.parse(antes));restEnd=0;self.Android?.rest?.(0);renderTreino()});
}

/* ---- recorde: de carga, ou de repetições com a mesma carga ---- */
function recordeAgora(s,e,st){
  const kg=num(st.kg),reps=num(st.reps);if(!kg||!reps)return null;const ant=tr().logs.flatMap(l=>l.ex.filter(x=>x.id===e.id).flatMap(x=>x.sets.map(q=>({...q,d:l.d})))),hoje=e.sets.filter(q=>q.ok&&q!==st);if(!ant.length)return null;
  const top=ant.reduce((a,q)=>q.kg>a.kg?q:a),mh=Math.max(0,...hoje.map(q=>num(q.kg)));
  if(top.kg>0&&kg>top.kg&&kg>mh)return st.rec={tp:"kg",de:top.kg,d:top.d};
  const iguais=ant.filter(q=>q.kg>=kg),melhor_=iguais.reduce((a,q)=>q.reps>a.reps?q:a,{reps:0});
  if(iguais.length>=3&&kg>=top.kg*.9&&reps>melhor_.reps&&!hoje.some(q=>num(q.kg)>=kg&&num(q.reps)>=reps))return st.rec={tp:"reps",de:melhor_.reps,d:melhor_.d};return null;
}
function festaRecorde(e,st,r){
  $("recF")?.remove();const o=el("div","recF",`<b>🏆 Recorde!</b><span>${esc(exName(e.id))}: <b>${kgFmt(num(st.kg))} kg × ${num(st.reps)}</b></span><small>${r.tp==="kg"?`Antes: ${kgFmt(r.de)} kg`:`Antes: ${r.de} repetições com essa carga`}, em ${br(r.d)}</small>`);o.id="recF";o.setAttribute("role","status");document.body.append(o);
  const p=document.querySelector(".buddy .pet")?.puppet;p?.play(one(["trofeu","d_medalha","d_forca"]));buddyNext=Date.now()+7000;sfx("levelUp");vib([60,50,60,50,140]);setTimeout(()=>{o.classList.add("sai");setTimeout(()=>o.remove(),350)},4200);
}
/* todos os recordes de carga, com a data de cada um */
function recordes(){const o={},l=[];for(const g of tr().logs)for(const e of g.ex){const m=Math.max(0,...e.sets.map(q=>q.kg));if(!m)continue;const a=o[e.id];if(!a){o[e.id]={kg:m};continue}if(m>a.kg){l.push({id:e.id,kg:m,de:a.kg,d:g.d,reps:Math.max(...e.sets.filter(q=>q.kg===m).map(q=>q.reps))});a.kg=m}}return l.reverse()}
function recordesCard(){
  const l=recordes();if(!l.length)return null;const linha=r=>`<div class="item"><div class="t">${esc(exName(r.id))}<small>${br(r.d)} · antes ${kgFmt(r.de)} kg</small></div><b>${kgFmt(r.kg)} kg × ${r.reps}</b></div>`,c=node(`<div class="card"><h2>🏆 Últimos recordes</h2>${l.slice(0,3).map(linha).join("")}</div>`);
  if(l.length>3)c.append(button(`Ver todos (${l.length})`,()=>{const a=dialog("Seus recordes",l.slice(0,60).map(linha).join(""));a.closeBtn()},"wide"));return c;
}

/* ---- anotar falando: "30 quilos, 10 repetições", "supino 40 por 8, foi difícil", "3 séries de 10 com 30", "não, foram 8" ---- */
const FALTAE=[[3,/\b(dificil|pesad[oa]|sofrid[oa]|no limite|falhei|falha|quase nao)\b/],[1,/\b(facil|leve|tranquil[oa]|sobrou|mole)\b/],[2,/\b(certo|certinh[oa]|no ponto|bom|boa|normal)\b/]];
function falaTreino(text,s){
  const t=digits(text),nega=/^(nao|na verdade|errado|errei|corrig\w+|quer dizer|opa)\b/.test(t),ef=FALTAE.find(q=>q[1].test(t))?.[0]||0;let e=null,top=0;
  for(const x of s.ex){const w=norm(exName(x.id)).split(/[^a-z]+/).filter(q=>q.length>3),n=w.filter(q=>new RegExp("\\b"+q.replace(/s$/,"")).test(t)).length,v=n?n/w.length+(x.sets.some(q=>!q.ok)?.3:0)+(x===curEx(s)?.2:0)+n:0;if(v>top){top=v;e=x}}
  const m=t.match(/(\d+) series? (?:de )?(\d+)(?: (?:repeticoes |reps? |vezes )?(?:com|de|por) (\d+(?:\.\d+)?))?/),mais=!m&&t.match(/\b(mais|aumenta|sobe|coloca mais|menos|diminui|abaixa|baixa|tira) (?:mais )?(\d+(?:\.\d+)?) ?(?:kg|quilos?|kilos?)/);
  if(m)return{e,ef,vezes:Math.min(6,+m[1]),p:{reps:+m[2],...(m[3]?{kg:+m[3]}:{})}};
  if(mais)return{e,ef,dif:/^(menos|dimin|abaix|baix|tira)/.test(mais[1])?-mais[2]:+mais[2]};
  const limpo=t.replace(/\b(falhei|parei) n[ao]s? /,""),p=parseSet(limpo.replace(/^(nao|na verdade|errado|errei|quer dizer|opa) /,"")),igual=/\b(igual|mesma|mesmo|repete|repeti)\b/.test(t);
  if(!p&&!igual&&!ef)return e?{e,so:1}:null;return{e,ef,nega,p:p||{}};
}
voiceSet=function(text){
  const s=session();if(!s)return;const r=falaTreino(text,s),e=r?.e||curEx(s);
  if(!r)return toast(`Ouvi “${text}”. Diga, por exemplo: 30 quilos, 10 repetições, foi difícil.`);
  if(r.nega){const x=r.e||s.ex.filter(x=>x.sets.some(q=>q.ok)).find(x=>x===s.ex[s.cur])||s.ex.findLast(x=>x.sets.some(q=>q.ok)),q=x?.sets.findLast(q=>q.ok);if(!q)return toast("Ainda não tem série marcada para corrigir.");Object.assign(q,r.p,r.ef?{e:r.ef}:{});mem.set("sessao",s);renderTreino();return toast(`Corrigi: ${exName(x.id)}, ${kgFmt(num(q.kg))} kg × ${q.reps}`)}
  if(!e)return toast("Todas as séries já estão marcadas.");
  if(r.so){s.cur=s.ex.indexOf(e);mem.set("sessao",s);renderTreino();return toast(`Agora: ${exName(e.id)}`)}
  if(r.dif){for(const q of e.sets)if(!q.ok)q.kg=Math.max(0,num(q.kg)+r.dif);s.cur=s.ex.indexOf(e);mem.set("sessao",s);renderTreino();return toast(`Próxima com ${kgFmt(num(e.sets.find(q=>!q.ok)?.kg))} kg`)}
  const l=e.sets.filter(q=>!q.ok).slice(0,r.vezes||1);if(!l.length)return toast(`${exName(e.id)} já está completo.`);const antes=JSON.stringify(s);
  for(const q of l.slice(0,-1))Object.assign(q,r.p,{ok:true});const st=Object.assign(l.at(-1),r.p);if(r.p.kg!=null)for(const q of e.sets)if(!q.ok)q.kg=r.p.kg;feitaSerie(s,e,st,r.ef);
  toast(`✓ ${exName(e.id)}: ${l.length>1?l.length+" séries de ":""}${kgFmt(num(st.kg))} kg × ${st.reps}${r.ef?", "+ESF[r.ef].toLowerCase():""}`,()=>{if(session()){mem.set("sessao",JSON.parse(antes));restEnd=0;self.Android?.rest?.(0);renderTreino()}});
  if(!st.rec)speakOut(`${st.reps} com ${kgFmt(num(st.kg))} quilos. Marcado.`);
};

/* ---- água pelo suor: tempo, tipo de treino, peso e calor do dia ---- */
function suorDe(k=todayK()){
  const kg=clamp(bodyKg()/75,.6,1.7),t=xt().clima?.d===k?xt().clima.t:null,q=t==null?1:t>=32?1.4:t>=28?1.2:1,l=tr().logs.filter(x=>x.d===k),r=tr().runs.filter(x=>x.d===k);
  const ml=l.reduce((s,x)=>s+Math.min(150,x.min||0)*6,0)+r.reduce((s,x)=>s+Math.min(240,(x.ms||0)/6e4)*(x.ms&&x.m/(x.ms/36e5)>6500?12:7),0);
  return ml?clamp(Math.round(ml*kg*q/50)*50,100,1800):day(k).train?400:0;
}
waterBonus=function(){
  const x=xt(),k=todayK(),t=x.clima?.d===k?x.clima.t:null,on=x.aguaAuto!==false,s=on?suorDe(k):0,h=on&&t!=null?heatMl(t):0,v=s+h;
  if((x.agua?.[k]||0)!==v)setTimeout(()=>saveXt(y=>{y.agua={...y.agua};v?y.agua[k]=v:delete y.agua[k];for(const q of Object.keys(y.agua))if(q<dayAt(-400))delete y.agua[q]}),0);
  if(v)$("water").append(el("p","note",`+${pt(v)} ml hoje${s&&h?`: ${pt(s)} pelo suor do treino e ${pt(h)} pelo calor (${Math.round(t)} °C)`:s?" pelo suor do treino":` pelo calor (${Math.round(t)} °C)`}`));
};

/* ---- fim de treino em cena ---- */
function cenaTreino(l,was){
  const iguais=tr().logs.filter(x=>chaveO(x.name)===chaveO(l.name)&&!x.leve).slice(-6),v=volume(l),o=was&&volume(was),d=o?Math.round((v/o-1)*100):null,c=[],sets=l.ex.reduce((s,e)=>s+e.sets.length,0);
  c.push({a:"musculo",g:`${pt(v)}<i>kg</i>`,n:`levantados em ${l.min} min`,c:"--brand",v:iguais.map(volume),x:d?`${d>0?"▲":"▼"} ${Math.abs(d)}% ${d>0?"a mais":"a menos"} que em ${br(was.d)}`:"",fala:d==null?"Primeira vez neste treino. Agora tenho com o que comparar.":d>0?"Mais forte que da última vez!":d<0?"Hoje foi menos, e tudo bem. O que conta é voltar.":"Igual à última vez. Firme!"});
  const r=recordes().filter(x=>x.d===l.d&&l.ex.some(e=>e.id===x.id));if(r.length)c.push({a:"trofeu",g:`${kgFmt(r[0].kg)}<i>kg</i>`,n:exName(r[0].id),c:"--leaf",x:r.length>1?`e mais ${r.length-1} ${r.length>2?"recordes":"recorde"} hoje`:`antes: ${kgFmt(r[0].de)} kg`,fala:"Recorde! Essa eu guardei com a data."});
  const up=was?l.ex.map(e=>{const b=was.ex.find(x=>x.id===e.id),m=melhor(e.sets),n=b&&melhor(b.sets);return{e,kg:n?m.kg-n.kg:0,rp:b?e.sets.reduce((s,q)=>s+q.reps,0)-b.sets.reduce((s,q)=>s+q.reps,0):0}}).filter(x=>x.kg>0||x.kg===0&&x.rp>0).sort((a,b)=>b.kg-a.kg||b.rp-a.rp):[];
  if(up.length&&!r.some(x=>x.id===up[0].e.id))c.push({a:"orgulho",g:up[0].kg>0?`+${kgFmt(up[0].kg)}<i>kg</i>`:`+${up[0].rp}<i>${up[0].rp===1?"repetição":"repetições"}</i>`,n:exName(up[0].e.id),c:"--leaf",x:up.length>1?`${up.length} exercícios melhoraram`:"",fala:"Olha a evolução aparecendo."});
  const m={};for(const e of l.ex){const k=exById(e.id)?.[2];if(k)m[k]=(m[k]||0)+e.sets.length}const ms=Object.entries(m).sort((a,b)=>b[1]-a[1]);c.push({a:exMove(l.ex[0].id)==="agacha"?"agacha":"rosca",g:`${sets}<i>${sets===1?"série":"séries"}</i>`,n:ms.slice(0,3).map(x=>x[0].toLowerCase()).join(", ")||"completas",c:"--orange",fala:ms.length?`Hoje o trabalho pesado foi em ${ms[0][0].toLowerCase()}.`:"Trabalho feito."});
  const prox=l.ex.map(e=>({id:e.id,a:advice(e.id,e.alvo||10)})).filter(x=>x.a.act==="subir"),falta=Math.max(0,Math.round(left().p)),su=suorDe(l.d);c.push({a:"beber",g:`${pt(su)}<i>ml</i>`,n:"de água para repor o suor",c:"--blue",x:prox.length?`Na próxima, ${prox.length===1?`${exName(prox[0].id)} sobe para ${kgFmt(prox[0].a.kg)} kg`:`${prox.length} exercícios sobem de carga`}`:"",fala:falta>10?`E ainda faltam ${falta} g de proteína hoje. Bora comer?`:"Proteína em dia. Agora é descansar."});
  c.L=iguais.map(x=>x.d.slice(8));return c;
}
self.workoutSummary=(l,was)=>{
  const alvo=Object.fromEntries((plansNow().flatMap(p=>p[2]).map(par))),k={...l,ex:l.ex.map(e=>({...e,alvo:alvo[e.id]}))},o=emCena(cenaTreino(k,was),"fimT_","Treino concluído",()=>toast("Treino guardado 💪")),vs=versus(l,was);
  if(vs)o.append(button("Comparar com o último",()=>{const a=dialog("Hoje e o último");a.before(vs);a.closeBtn()},"link compT"));sound("festa");
};

/* ---- seu melhor dia e horário: quanto cada treino chegou perto do seu melhor recente ---- */
function melhorDia(){
  const L=tr().logs.filter(l=>!l.leve).slice(-120),hist={},n=[];
  for(const l of L){const v=[];for(const e of l.ex){const y=rm1(e.sets),h=hist[e.id]??=[];if(!y)continue;const a=h.filter(q=>q.d>=maisDia(l.d,-42)&&q.d<l.d);if(a.length>=2)v.push(y/Math.max(...a.map(q=>q.y)));h.push({d:l.d,y})}if(v.length>=2)n.push({w:new Date(l.d+"T12:00:00").getDay(),p:l.h&&iso(new Date(l.h))===l.d?(h=>h<12?"de manhã":h<18?"à tarde":"à noite")(new Date(l.h).getHours()):null,v:mean(v)})}
  const g=f=>{const o={};for(const x of n){const k=f(x);if(k!=null)(o[k]??=[]).push(x.v)}return Object.entries(o).filter(x=>x[1].length>=3).map(([k,l])=>({k,n:l.length,v:mean(l)*100})).sort((a,b)=>b.v-a.v)};
  const d=g(x=>x.w),h=g(x=>x.p),vale=l=>l.length>1&&l[0].v-l.at(-1).v>=1;return{n:n.length,d,h,dia:n.length>=9&&vale(d)?+d[0].k:null,hora:n.length>=9&&vale(h)?h[0].k:null};
}
function melhorDiaCard(){
  const r=melhorDia();if(r.n<9)return null;const nome=k=>["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"][k],c=node(`<div class="card"><h2>📅 Seu melhor dia</h2></div>`),ls=[...r.d.map(x=>[nome(x.k),x]),...(r.h.length>1?r.h.map(x=>[x.k[0].toUpperCase()+x.k.slice(1),x]):[])],mn=Math.min(...ls.map(x=>x[1].v)),mx=Math.max(...ls.map(x=>x[1].v));
  c.append(node(`<p style="margin:0 0 8px">${r.dia!=null||r.hora?`Você treina mais forte ${[r.dia!=null&&(r.dia%6?"na "+nome(r.dia).toLowerCase():"no "+nome(r.dia).toLowerCase()),r.hora].filter(Boolean).join(", ")}. Deixe o treino mais difícil para lá.`:"Você rende parecido em todos os dias. Isso é constância!"}</p>`));
  for(const[t,x]of ls)c.append(node(`<div class="rowbar"><span>${t}</span><div class="bar"><i style="width:${mx-mn<.5?80:(35+60*(x.v-mn)/(mx-mn)).toFixed(0)}%"></i></div><small>${x.v.toFixed(0)}%</small></div>`));c.append(node('<p class="note">Quanto cada treino chegou perto do seu melhor das 6 semanas anteriores.</p>'));return c;
}
const histFerro=historico;historico=function(box){histFerro(box);const c=[recordesCard(),melhorDiaCard()].filter(Boolean);box.children[1]?.after(...c)};
(()=>{const css=document.createElement("style");css.textContent=`
.agora .dica3 .selo{display:inline-block;margin:0 4px 6px 0;line-height:1.3}.trio{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.trio button{min-height:62px;padding:6px 4px;font-size:17px;font-weight:800;border-radius:18px}.trioT{text-align:center;color:var(--muted);font-size:14px;margin:14px 0 0}.foiS{display:flex;justify-content:center;align-items:center;gap:8px;margin:8px 0 0;color:var(--muted);font-size:14px}.foiS .link{padding:6px!important;margin:0}
.recF{position:fixed;z-index:60;left:16px;right:16px;top:calc(12px + env(safe-area-inset-top));max-width:420px;margin:auto;padding:14px 18px;border-radius:22px;background:var(--brand);color:var(--ink);display:grid;gap:2px;text-align:center;pointer-events:none;box-shadow:0 12px 34px #0006;animation:recE .5s cubic-bezier(.2,1.5,.4,1)}.recF>b{font-size:20px}.recF.sai{opacity:0;transform:translateY(-20px);transition:.35s}@keyframes recE{from{opacity:0;transform:translateY(-40px) scale(.9)}}
.compT{display:block;margin:4px auto!important}@media(prefers-reduced-motion:reduce){.recF{animation:none}}`;document.head.append(css)})();
