/* ---------- aba Treino: musculação, corrida (GPS e esteira) e histórico ---------- */
/* treino padrão: corpo inteiro em 3 dias, 3 séries por exercício, cerca de 1 h. [exercício, repetições] */
const PLANS=[
 [1,"Segunda · Treino A",[["Barbell_Squat",8],["Barbell_Bench_Press_-_Medium_Grip",8],["Wide-Grip_Lat_Pulldown",10],["Romanian_Deadlift",10],["Dumbbell_Shoulder_Press",10],["Triceps_Pushdown",12],["Barbell_Curl",10]]],
 [3,"Quarta · Treino B",[["Leg_Press",12],["Incline_Dumbbell_Press",10],["Seated_Cable_Rows",10],["Lying_Leg_Curls",12],["Side_Lateral_Raise",15],["Hammer_Curls",12],["Cable_Crunch",15]]],
 [5,"Sexta · Treino C",[["Barbell_Deadlift",6],["Dumbbell_Lunges",10],["Butterfly",12],["Bent_Over_Barbell_Row",8],["Face_Pull",15],["Lying_Triceps_Press",10],["Standing_Calf_Raises",15]]]];
const IMG="https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
let exs=[],sub="musc",filter={q:"",m:"",e:""},restEnd=0;
const tr=()=>({plans:[],logs:[],runs:[],...data.treino});
const saveTr=x=>save("treino",x);
const mem={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const exById=id=>exs.find(e=>e[0]===id);
const exName=id=>mem.get("nomes")?.[id]||exById(id)?.[1]||id.replace(/_/g," ");
const bodyKg=()=>data.corpo?.log?.at(-1)?.peso||+data.perfil?.peso||75;
const clock=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600);return(h?h+":":"")+String(Math.floor(s/60)%60).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const pace=(ms,m)=>m>20?clock(ms/(m/1000))+" /km":"--";
const vib=ms=>{if(pref("vibra")!=="0")try{navigator.vibrate?.(ms)}catch{}};
function node(html){const d=document.createElement("div");d.innerHTML=html.trim();return d.firstChild}
function button(label,fn,cls){const b=node(`<button type="button" class="${cls||""}">${label}</button>`);b.onclick=fn;return b}
function markTrain(){const k=iso(new Date()),x=day(k);if(!x.train){x.train=true;save(k,x)}}

/* sessão de musculação (fica guardada se o app fechar) */
const session=()=>mem.get("sessao");
function lastSets(id){for(const l of[...tr().logs].reverse()){if(l.leve)continue;const e=l.ex.find(x=>x.id===id);if(e)return e.sets}return[]}
const lastEx=id=>[...tr().logs].reverse().find(l=>!l.leve&&l.ex.some(x=>x.id===id))?.ex.find(x=>x.id===id);
/* máximo estimado em 1 repetição (fórmula de Epley), só com séries de até 12 */
const rm1=sets=>{const v=sets.filter(s=>s.kg>0&&s.reps>=1&&s.reps<=12).map(s=>s.reps===1?s.kg:s.kg*(1+s.reps/30));return v.length?Math.round(Math.max(...v)*2)/2:0};
const best=id=>Math.max(0,...tr().logs.flatMap(l=>l.ex.filter(e=>e.id===id).flatMap(e=>e.sets.map(s=>s.kg))));
/* sempre 3 séries, com a carga da última vez */
const light=()=>(data.extra?.leveAte||"")>=iso(new Date());
const newEx=(x)=>{const[id,reps]=Array.isArray(x)?x:[x,10],last=lastSets(id);
  if(light())return{id,tip:"Semana leve: 60% da carga, sem chegar no limite.",sets:[0,1,2].map(n=>({kg:Math.round((last[n]||last.at(-1)||{kg:0}).kg*.6/2.5)*2.5,reps,ok:false}))};
  const pain=lastEx(id)?.dor||0;
  if(pain)return{id,tip:pain===2?"Doeu forte da última vez. Melhor trocar este exercício; se a dor continuar, procure um profissional.":"Doeu da última vez: carga 10% menor. Pare se doer de novo.",sets:[0,1,2].map(n=>({kg:Math.round((last[n]||last.at(-1)||{kg:0}).kg*(pain===2?.7:.9)/2.5)*2.5,reps,ok:false}))};
  const full=last.length>=3&&last.every(s=>s.kg>0&&s.reps>=reps),hard=full&&last.every(s=>s.e===3),easy=last.length>=3&&last.every(s=>s.kg>0&&s.e===1),up=full&&!hard||easy;
  return{id,tip:up?(full?`Você completou ${reps} reps em todas: carga sugerida +2,5 kg.`:"Foi leve da última vez: carga sugerida +2,5 kg."):hard?"Completou tudo, mas foi pesado. Repita a carga antes de subir.":"",sets:[0,1,2].map(n=>{const s=last[n]||last.at(-1);return{kg:s?.kg?s.kg+(up?2.5:0):0,reps:up?reps:s?.reps||reps,ok:false}})}};
function startSession(name,ids){mem.set("sessao",{name,start:Date.now(),ex:ids.map(x=>newEx(x))});renderTreino();scrollTo(0,0)}
function finishSession(){
  const s=session(),ex=s.ex.map(e=>({id:e.id,sets:e.sets.filter(x=>x.ok).map(({kg,reps,e:f})=>({kg,reps,...(f?{e:f}:{})})),...(e.dor?{dor:e.dor}:{})})).filter(e=>e.sets.length);
  if(!ex.length)return toast("Marque pelo menos uma série com ✓ antes de finalizar.");
  const x=tr(),records=ex.filter(e=>best(e.id)>0&&Math.max(...e.sets.map(a=>a.kg))>best(e.id)).map(e=>exName(e.id));
  x.logs.push({d:iso(new Date()),h:s.start,name:s.name,min:Math.max(1,Math.round((Date.now()-s.start)/60000)),ex,...(light()?{leve:true}:{})});
  x.logs=x.logs.slice(-300);saveTr(x);mem.set("sessao",null);restEnd=0;self.Android?.rest?.(0);self.Android?.workout?.("");markTrain();renderTreino();
  self.workoutSummary?workoutSummary(x.logs.at(-1),x.logs.slice(0,-1).reverse().find(l=>l.name===s.name&&!l.leve),records):toast("Treino salvo 💪");
}
/* mostra a série atual na tela bloqueada */
let liveKey="";
function live(s){
  if(!self.Android?.workout)return;
  const e=s.ex.find(x=>x.sets.some(q=>!q.ok)),n=e?e.sets.findIndex(q=>!q.ok):0;
  const j=JSON.stringify({t:e?exName(e.id):s.ex.length?"Tudo feito! 💪":s.name,x:e?`Série ${n+1} de ${e.sets.length} · ${num(e.sets[n].kg)} kg × ${num(e.sets[n].reps)}`:"Abra o app para finalizar",s:s.start});
  if(j!==liveKey){liveKey=j;Android.workout(j)}
}
function sessionView(box,s){
  const put=()=>{mem.set("sessao",s);live(s)};live(s);
  box.append(node(`<div class="card"><h2>${esc(s.name)}</h2><div class="top"><b id="sClock">00:00</b><span id="sRest"></span></div></div>`));
  if(self.trainBuddy)box.append(trainBuddy(s,put));
  s.ex.forEach((e,i)=>{
    const c=node(`<div class="card"><div class="row"><button type="button" class="link">${esc(exName(e.id))} ⓘ</button></div><p class="note" style="text-align:left">${best(e.id)?"Seu recorde: "+best(e.id)+" kg"+(rm1(lastSets(e.id))?" · 1RM estimado: "+rm1(lastSets(e.id))+" kg":""):"Primeira vez: comece leve."}${e.tip?"<br>📈 "+esc(e.tip):""}</p></div>`);
    c.querySelector(".link").onclick=()=>exInfo(e.id);
    e.sets.forEach((st,n)=>{
      const r=node(`<div class="set${st.ok?" done":""}"><span>${n+1}</span><input type="number" inputmode="decimal" min="0" step="0.5" aria-label="Carga em kg" value="${num(st.kg)}"><small>kg</small><input type="number" inputmode="numeric" min="0" aria-label="Repetições" value="${num(st.reps)}"><small>reps</small></div>`);
      const[kg,reps]=r.querySelectorAll("input");
      kg.oninput=()=>{st.kg=num(kg.value);put()};reps.oninput=()=>{st.reps=num(reps.value);put()};
      r.append(button("✓",()=>{st.ok=!st.ok;put();if(st.ok){const sec=mem.get("descanso")||90;restEnd=Date.now()+sec*1000;self.Android?.rest?.(sec);self.buddyRest?.()}r.classList.toggle("done",st.ok);f.hidden=!st.ok}));
      const f=node('<div class="eff"></div>');f.hidden=!st.ok;
      ["Leve","No ponto","Pesado"].forEach((t,q)=>{const b=button(t,()=>{st.e=st.e===q+1?0:q+1;put();[...f.children].forEach((y,z)=>y.className=st.e===z+1?"primary":"")},st.e===q+1?"primary":"");f.append(b)});
      c.append(r,f);
    });
    const g=node('<div class="grid2" style="margin-top:8px"></div>');
    g.append(button(e.dor?`🩹 Dor ${e.dor===2?"forte":"leve"}`:"🩹 Doeu?",()=>{e.dor=((e.dor||0)+1)%3;put();renderTreino();if(e.dor===2)toast("Dor forte: pare este exercício. Se continuar, procure um profissional.")},e.dor?"primary":""),button("🔄 Trocar",()=>swapEx(s,i,put)),button("➕ Série",()=>{e.sets.push({...e.sets.at(-1),ok:false});put();renderTreino()}),button("Remover",()=>{s.ex.splice(i,1);put();renderTreino()}));
    if(self.usesBar?.(e.id))g.append(button("🏋️ Anilhas",()=>platesBox(num((e.sets.find(q=>!q.ok)||e.sets.at(-1))?.kg))));
    c.append(g);box.append(c);
  });
  const sel=node(`<select aria-label="Descanso entre séries">${[45,60,90,120,180].map(v=>`<option value="${v}">Descanso: ${v} s</option>`).join("")}</select>`);
  sel.value=mem.get("descanso")||90;sel.onchange=()=>mem.set("descanso",+sel.value);
  box.append(sel,button("➕ Adicionar exercício",()=>library(id=>{s.ex.push(newEx(id));put();renderTreino()})),button("🏁 Finalizar treino",finishSession,"primary"),
    button("Cancelar treino",()=>form("Cancelar o treino? Nada será salvo.",[],()=>{mem.set("sessao",null);restEnd=0;self.Android?.rest?.(0);self.Android?.workout?.("");renderTreino()})));
}

/* aparelho ocupado: outros exercícios para o mesmo músculo */
function swapEx(s,i,put){
  const id=s.ex[i].id,e=exById(id);if(!e)return library(n=>{s.ex[i]=newEx(n);put();renderTreino()});
  const known=new Set([...(self.plansNow?.()||PLANS).flatMap(p=>p[2].map(x=>x[0])),...tr().logs.flatMap(l=>l.ex.map(x=>x.id))]),inUse=new Set(s.ex.map(x=>x.id));
  const list=exs.filter(x=>x[2]===e[2]&&!inUse.has(x[0])).map(x=>({x,score:(known.has(x[0])?4:0)+(x[4]?2:0)+(x[3]!==e[3]?1:0)+(["Halteres","Barra","Máquina","Polia","Peso do corpo"].includes(x[3])?1:0)})).sort((a,b)=>b.score-a.score).slice(0,8);
  const d=$("dlg");d.innerHTML=`<h2>No lugar de ${esc(exName(id))}</h2><p class="note">Mesmo músculo: ${esc(e[2])}</p><div style="display:grid;gap:8px"></div>`;
  for(const{x}of list)d.lastChild.append(button(`${esc(exName(x[0]))}<small>${esc(x[3])}</small>`,()=>{d.close();s.ex[i]=newEx([x[0],s.ex[i].sets[0]?.reps||10]);put();renderTreino()},"plan"));
  d.lastChild.append(button("📚 Ver todos",()=>{d.close();library(n=>{s.ex[i]=newEx(n);put();renderTreino()})}),button("Fechar",()=>d.close()));d.showModal();
}
/* cargas travadas há 3 treinos em 3 ou mais exercícios pedem uma semana leve */
function stalled(){
  if((data.extra?.leveAte||"")>=iso(new Date(Date.now()-35*864e5)))return 0;
  const from=iso(new Date(Date.now()-42*864e5)),by={};
  for(const l of tr().logs)if(l.d>=from&&!l.leve)for(const e of l.ex)(by[e.id]??=[]).push([Math.max(...e.sets.map(s=>s.kg)),e.sets.reduce((a,s)=>a+s.kg*s.reps,0)]);
  return Object.values(by).filter(a=>a.length>=3&&a.at(-1)[0]>0&&a.at(-1)[0]<=a.at(-3)[0]&&a.at(-1)[1]<=a.at(-3)[1]).length;
}
/* mapa do corpo: séries por músculo nos últimos 7 dias */
const MUSCLES={"Peito":["chest"],"Ombros":["front-deltoids","back-deltoids"],"Costas":["upper-back"],"Dorsais":["upper-back"],"Trapézio":["trapezius"],"Lombar":["lower-back"],"Bíceps":["biceps"],"Tríceps":["triceps"],"Antebraço":["forearm"],"Abdômen":["abs","obliques"],"Quadríceps":["quadriceps"],"Posterior de coxa":["hamstring"],"Glúteos":["gluteal"],"Panturrilha":["calves","left-soleus","right-soleus"],"Adutores":["adductor"],"Abdutores":["abductors"],"Pescoço":["neck"]};
function bodyMap(){
  const from=iso(new Date(Date.now()-6*864e5)),sets={},part={};
  for(const l of tr().logs)if(l.d>=from)for(const e of l.ex){const m=exById(e.id)?.[2];if(m)sets[m]=(sets[m]||0)+e.sets.length}
  for(const[m,n]of Object.entries(sets))for(const p of MUSCLES[m]||[])part[p]=(part[p]||0)+n;
  const color=p=>{const n=part[p]||0;return n>=9?"#ffa033":n>=5?"#ffd23f":n?"#7dd666":"#33463e"};
  const draw=v=>`<svg viewBox="0 0 100 200" width="46%" aria-hidden="true">${BODY[v].map(([m,ps])=>ps.map(p=>`<polygon points="${p}" fill="${color(m)}"/>`).join("")).join("")}</svg>`;
  const main=["Peito","Costas","Dorsais","Ombros","Bíceps","Tríceps","Abdômen","Quadríceps","Posterior de coxa","Panturrilha"],miss=main.filter(m=>!sets[m]);
  return node(`<div class="card"><h2>🗺️ Músculos nos últimos 7 dias</h2><div style="display:flex;justify-content:space-around">${draw("front")}${draw("back")}</div><p class="note"><span style="color:#7dd666">●</span> 1 a 4 séries <span style="color:#ffd23f">●</span> 5 a 8 <span style="color:#ffa033">●</span> 9 ou mais</p><p class="note">${esc(Object.entries(sets).sort((a,b)=>b[1]-a[1]).map(([m,n])=>m+" "+n).join(" · ")||"Nenhuma série ainda.")}</p>${miss.length&&miss.length<main.length?`<p class="note">Sem treino direto: ${esc(miss.join(", "))}</p>`:""}</div>`);
}
/* plano de 5 km: 8 semanas, 3 corridas por semana. [repetições, segundos correndo, segundos andando] */
const RUN5K=[[8,60,90],[8,60,90],[8,75,90],[6,90,120],[6,90,90],[7,90,90],[6,120,90],[6,150,90],[5,180,90],[5,180,90],[4,300,120],[4,300,120],[4,300,90],[3,420,120],[3,480,120],[2,720,180],[3,600,120],[2,840,120],[2,960,120],[1,1200,0],[2,960,60],[1,1500,0],[1,1680,0],[1,1800,0]];
const runPhases=([n,on,off])=>[[300,"Caminhe para aquecer"],...Array.from({length:n},(_,i)=>[[on,"Corra"],...(i<n-1&&off?[[off,"Caminhe"]]:[])]).flat(),[300,"Caminhe para desacelerar"]];
const runLabel=([n,on,off])=>n===1?`Correr ${Math.round(on/60)} min sem parar`:`${n} × (${clock(on*1000)} correndo + ${clock(off*1000)} andando)`;
const planDone=()=>{const x=JSON.parse(JSON.stringify(data.extra||{}));x.run5k=(x.run5k||0)+1;save("extra",x);toast(x.run5k>=RUN5K.length?"🏅 Plano de 5 km completo!":"Corrida do plano concluída 👏")};
function plan5k(){
  const n=data.extra?.run5k||0,c=node('<div class="card"><h2>🎽 Plano para correr 5 km</h2><div style="display:grid;gap:8px"></div></div>'),b=c.lastChild;
  if(n>=RUN5K.length){b.append(node('<p class="note">🏅 Plano completo!</p>'),button("Recomeçar",()=>{const x={...data.extra,run5k:0};save("extra",x);renderTreino()}));return c}
  b.append(node(`<p class="note" style="text-align:left">Semana ${Math.floor(n/3)+1} de 8 · corrida ${n%3+1} de 3<br><b>${runLabel(RUN5K[n])}</b><br>Mais 5 min andando antes e depois. Deixe um dia de folga entre as corridas.</p>`));
  if(self.Android?.runPlan)b.append(button("▶ Começar com GPS e voz",()=>{mem.set("fantasma",null);Android.ghost?.("[]");mem.set("plano5k",n);Android.runPlan(JSON.stringify(runPhases(RUN5K[n])));Android.runStart();setTimeout(renderTreino,600)},"primary"));
  else if(self.Android)b.append(node('<p class="note">O guia por voz precisa do APK novo.</p>'));
  b.append(button("✅ Já fiz (esteira)",()=>form("Marcar esta corrida como feita?",[],()=>{planDone();renderTreino()})));
  return c;
}

/* biblioteca de exercícios */
function library(pick){
  const d=$("dlg"),opts=(i,all)=>`<option value="">${all}</option>`+[...new Set(exs.map(e=>e[i]))].sort().map(v=>`<option>${esc(v)}</option>`).join("");
  d.innerHTML=`<h2>Exercícios (${exs.length})</h2><input id="exq" placeholder="buscar: supino, agachamento, curl…"><div class="grid2" style="margin:8px 0"><select id="exm">${opts(2,"Todos os músculos")}</select><select id="exe">${opts(3,"Equipamento")}</select></div><div id="exl"></div><button type="button" class="wide" id="exx">Fechar</button>`;
  const list=()=>{
    filter={q:$("exq").value,m:$("exm").value,e:$("exe").value};
    const words=norm(filter.q).split(/\s+/).filter(Boolean);
    const found=exs.filter(e=>(!filter.m||e[2]===filter.m)&&(!filter.e||e[3]===filter.e)&&words.every(w=>norm(exName(e[0])+" "+e[1]+" "+e[0]).includes(w)));
    $("exl").replaceChildren(...found.slice(0,40).map(e=>{
      const row=node(`<div class="item"><div class="t">${esc(exName(e[0]))}<small>${esc(e[2])} · ${esc(e[3])}</small></div></div>`);
      row.firstChild.onclick=()=>exInfo(e[0],()=>library(pick));
      row.append(button(pick?"➕":"ⓘ",()=>{if(pick){d.close();pick(e[0])}else exInfo(e[0],()=>library(pick))}));return row;
    }));
    if(found.length>40)$("exl").append(node(`<p class="note">Mais ${found.length-40}. Use a busca ou os filtros.</p>`));
  };
  if(sample&&exs.some(e=>!e[4]&&!mem.get("nomes")?.[e[0]]))$("exx").before(button("🌐 Traduzir todos os nomes",async ev=>{
    const b=ev.currentTarget;b.disabled=true;
    try{for(;;){const names=mem.get("nomes")||{},todo=exs.filter(e=>!e[4]&&!names[e[0]]).slice(0,120);if(!todo.length)break;
      b.textContent=`Traduzindo… faltam ${exs.filter(e=>!e[4]&&!names[e[0]]).length}`;
      const r=await sample.json("Traduza para português do Brasil estes nomes de exercícios de academia. Responda só com um array JSON de strings, mesma ordem e mesmo tamanho. "+JSON.stringify(todo.map(e=>e[1])));
      if(!Array.isArray(r)||r.length!==todo.length)throw 0;todo.forEach((e,i)=>names[e[0]]=String(r[i]).slice(0,80));mem.set("nomes",names);list()}
      b.remove()}catch{b.disabled=false;b.textContent="Parou. Tocar para continuar"}},"wide"));
  $("exq").value=filter.q;$("exm").value=filter.m;$("exe").value=filter.e;
  $("exq").oninput=$("exm").onchange=$("exe").onchange=list;$("exx").onclick=()=>d.close();
  list();if(!d.open)d.showModal();
}
function exInfo(id,back){
  const e=exById(id);if(!e)return;const d=$("dlg");
    d.innerHTML=`<h2>${esc(exName(id))}</h2><p class="note">${esc(e[2])} · ${esc(e[3])}</p><div class="grid2"><img alt="Posição inicial" src="${IMG+encodeURI(id)}/0.jpg"><img alt="Posição final" src="${IMG+encodeURI(id)}/1.jpg"></div><div id="exEvo"></div><ol id="how">${e[5].map(t=>`<li>${esc(t)}</li>`).join("")}</ol><div style="display:grid;gap:8px"></div>`;
  const acts=d.lastChild;if(lastSets(id).length)$("exEvo").append(exEvolution(id));
  if(sample)acts.append(button("🌐 Traduzir para português",async ev=>{
    const b=ev.currentTarget;b.disabled=true;b.textContent="Traduzindo…";
    try{const r=await sample.json("Traduza para português do Brasil estas instruções de exercício. Responda só com um array JSON de strings. "+JSON.stringify(e[5]));$("how").innerHTML=r.map(t=>`<li>${esc(t)}</li>`).join("");b.remove()}
    catch{b.disabled=false;b.textContent="Não consegui traduzir. Tentar de novo"}
  }));
  acts.append(button("Voltar",()=>{d.close();back?.()}));
  if(!d.open)d.showModal();
}
function planEditor(plan,index){
  const d=$("dlg");
  d.innerHTML=`<h2>Meu treino</h2><input id="pn" maxlength="40" placeholder="Nome do treino" value="${esc(plan.n)}"><div id="pl"></div><div style="display:grid;gap:8px;margin-top:8px" id="pa"></div>`;
  plan.ids.forEach((id,i)=>{const r=node(`<div class="item"><div class="t">${esc(exName(id))}</div></div>`);r.append(button("🗑️",()=>{plan.n=$("pn").value;plan.ids.splice(i,1);planEditor(plan,index)}));$("pl").append(r)});
  $("pa").append(button("➕ Exercício",()=>{plan.n=$("pn").value;d.close();library(id=>{plan.ids.push(id);planEditor(plan,index)})}),
    button("Salvar",()=>{if(!plan.ids.length)return toast("Adicione um exercício.");const x=tr(),p={n:$("pn").value.trim()||"Meu treino",ids:plan.ids};index<0?x.plans.push(p):x.plans[index]=p;saveTr(x);d.close();renderTreino()},"primary"),
    ...(index<0?[]:[button("Apagar treino",()=>{const x=tr();x.plans.splice(index,1);saveTr(x);d.close();renderTreino()})]),button("Fechar",()=>d.close()));
  if(!d.open)d.showModal();
}
function musculacao(box){
  const s=session();if(s)return sessionView(box,s);
  const c=node('<div class="card"><h2>Seu treino</h2><p class="note" style="text-align:left">Aqueça 8 min antes. 3 séries, descanso de 90 s. Quando completar as repetições nas 3, aumente a carga.</p><div style="display:grid;gap:8px"></div></div>'),list=c.lastChild;
  if(light())box.append(node(`<div class="card"><p class="note" style="margin:0">🪶 Semana leve até ${br(data.extra.leveAte)}: as cargas já vêm com 60%.</p></div>`));
  else{const n=stalled();if(n>=3){const w=node(`<div class="card"><h2>🪶 Hora de uma semana leve?</h2><p class="note" style="text-align:left">${n} exercícios estão com a carga travada há 3 treinos. Uma semana com 60% da carga ajuda a recuperar e voltar a subir.</p></div>`);w.append(button("Começar semana leve",()=>{const x={...data.extra,leveAte:iso(new Date(Date.now()+6*864e5))};save("extra",x);renderTreino()},"primary wide"));box.append(w)}}
  for(const[dia,n,ids]of self.plansNow?.()||PLANS){const hoje=new Date().getDay()===dia;list.append(button(`▶ ${esc(n)}${hoje?" · HOJE":""}<small>${ids.length} exercícios · cerca de 1 h</small>`,()=>startSession(n,ids),"plan"+(hoje?" primary":"")))}
  tr().plans.forEach((p,i)=>{const r=node('<div class="row"></div>');const b=button(`▶ ${esc(p.n)}<small>${p.ids.length} exercícios</small>`,()=>startSession(p.n,p.ids),"plan");b.style.flex=1;r.append(b,button("✏️",()=>planEditor({n:p.n,ids:[...p.ids]},i)));list.append(r)});
  list.append(button("Treino livre",()=>startSession("Treino livre",[])),button("➕ Montar meu treino",()=>planEditor({n:"",ids:[]},-1)));
  if(self.renewBox&&Object.keys(xt().troca||{}).length+weeksOnPlan()>0&&weeksOnPlan()<8)list.append(button("🔁 Renovar exercícios",renewBox));
  if(self.renewBox&&weeksOnPlan()>=8){const w=node(`<div class="card"><h2>🔁 Hora de renovar o treino?</h2><p class="note" style="text-align:left">Você está há ${weeksOnPlan()} semanas com os mesmos exercícios. Trocar uma parte ajuda a continuar evoluindo.</p></div>`);w.append(button("Ver sugestões",renewBox,"primary wide"));box.append(w)}
  if(self.readyCard)box.append(readyCard());
  box.append(c,button("🏋️ Conta das anilhas",()=>platesBox(),"wide"),button("📚 Biblioteca de exercícios",()=>library()));
}

/* corrida: rua (GPS, gravado pelo Android) e esteira */
const tread=()=>mem.get("esteira");
function gps(){try{return JSON.parse(self.Android?.runState?.()||"null")}catch{return null}}
function route(points){
  if(!points||points.length<2)return"";
  const xy=(p,z)=>{const n=256*2**z,r=p[0]*Math.PI/180;return[(p[1]+180)/360*n,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n]};
  let z=17,px,w,h;
  do{px=points.map(p=>xy(p,z));w=Math.max(...px.map(a=>a[0]))-Math.min(...px.map(a=>a[0]));h=Math.max(...px.map(a=>a[1]))-Math.min(...px.map(a=>a[1]));if(w<=520&&h<=360)break}while(--z>2);
  const x0=Math.min(...px.map(a=>a[0]))+w/2-300,y0=Math.min(...px.map(a=>a[1]))+h/2-210;
  let tiles="";
  for(let tx=Math.floor(x0/256);tx<=Math.floor((x0+600)/256);tx++)for(let ty=Math.floor(y0/256);ty<=Math.floor((y0+420)/256);ty++)
    tiles+=`<image href="https://tile.openstreetmap.org/${z}/${tx}/${ty}.png" x="${tx*256-x0}" y="${ty*256-y0}" width="256" height="256"/>`;
  return`<svg viewBox="0 0 600 420" width="100%" style="border-radius:12px;background:var(--soft)" aria-label="Percurso no mapa">${tiles}<polyline fill="none" stroke="#ffa033" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" points="${px.map(a=>`${(a[0]-x0).toFixed(1)},${(a[1]-y0).toFixed(1)}`).join(" ")}"/></svg><small>© OpenStreetMap</small>`;
}
const stats=(a)=>`<div class="stats">${a.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join("")}</div>`;
function saveRun(r){
  if(r.m<50)return toast("Corrida muito curta, não salvei.");
  const x=tr();x.runs.push({d:iso(new Date()),...r});x.runs=x.runs.slice(-150);
  for(const old of x.runs.slice(0,-20))delete old.points; // só as 20 últimas guardam o mapa
  saveTr(x);markTrain();toast(`Salvo: ${(r.m/1000).toFixed(2)} km em ${clock(r.ms)}`);
}
/* gasto na esteira pela fórmula do ACSM (inclui o gasto em repouso) */
function vo2(kmh,incl){const v=kmh*1000/60,g=incl/100;return kmh>=8?.2*v+.9*v*g+3.5:.1*v+1.8*v*g+3.5}
function treadTick(t){
  const now=Date.now();if(t.paused){t.at=now;return t}
  let left=now-t.at;
  while(left>0){
    let step=Math.min(left,1000);
    if(t.int){const phase=t.int.run?t.int.on:t.int.off,remain=phase*1000-t.int.t;step=Math.min(step,remain);t.int.t+=step;
      if(t.int.t>=phase*1000){t.int.t=0;t.int.run=!t.int.run;if(t.int.run)t.int.n++;vib([300,100,300]);t.kmh=t.int.run?t.int.fast:t.int.slow}}
    t.ms+=step;t.m+=t.kmh/3.6*step/1000;t.kcal+=vo2(t.kmh,t.incl)*bodyKg()/200*step/60000;left-=step;
    while(Math.floor(t.m/1000)>(t.splits??=[]).length)t.splits.push(Math.round(t.ms-t.splits.reduce((a,b)=>a+b,0)));
    if(t.int&&t.int.n>t.int.reps){t.int=null;toast("Intervalado concluído 👏")}
  }
  t.at=now;return t;
}
function corrida(box){
  const t=tread(),g=gps();
  if(t){
    box.append(node('<div class="card"><h2>🏃 Esteira</h2><div id="tStats"></div></div>'));
    const c=node('<div class="card"></div>');
    for(const[label,key,step,unit]of[["Velocidade","kmh",.5,"km/h"],["Inclinação","incl",1,"%"]]){
      const r=node(`<div class="row stepper"><span>${label}</span><b>${t[key]} ${unit}</b></div>`);
      const change=v=>{const x=treadTick(tread());x[key]=Math.max(0,Math.min(key==="kmh"?22:15,Math.round((x[key]+v)*10)/10));mem.set("esteira",x);renderTreino()};
      r.append(button("−",()=>change(-step)),button("+",()=>change(step)));c.append(r);
    }
    box.append(c,button(t.paused?"▶ Continuar":"⏸ Pausar",()=>{const x=treadTick(tread());x.paused=!x.paused;mem.set("esteira",x);renderTreino()}),
      button("🏁 Finalizar",()=>{const x=treadTick(tread());mem.set("esteira",null);self.Android?.keepOn?.(false);saveRun({tipo:"Esteira",ms:Math.round(x.ms),m:Math.round(x.m),kcal:Math.round(x.kcal),splits:x.splits||[]});ghostEnd(x);renderTreino()},"primary"));
    return;
  }
  if(g?.on){
    box.append(node('<div class="card"><h2>🛰️ Corrida na rua</h2><div id="gStats"></div><p id="gGhost" style="text-align:center;font-weight:800"></p><p class="note" id="gSignal"></p><div id="gMap"></div></div>'));
    box.append(button(g.paused?"▶ Continuar":"⏸ Pausar",()=>{Android.runPause(!g.paused);setTimeout(renderTreino,200)}),
      button("🏁 Finalizar",()=>{const x=gps();Android.runStop();self.Android?.keepOn?.(false);if(mem.get("plano5k")!=null){const i=mem.get("plano5k"),all=runPhases(RUN5K[i]).reduce((a,p)=>a+p[0],0)*1000;mem.set("plano5k",null);if(x.ms>=all*.8&&(data.extra?.run5k||0)===i)planDone();else toast("Corrida curta demais para contar no plano.")}saveRun({tipo:"Rua",ms:x.ms,m:Math.round(x.m),kcal:Math.round(bodyKg()*x.m/1000),splits:x.splits,points:x.points.filter((_,i)=>i%Math.ceil(x.points.length/300)===0)});ghostEnd(x);setTimeout(renderTreino,200)},"primary"));
    return;
  }
  const a=node('<div class="card"><h2>🛰️ Correr na rua</h2></div>');
  const gr=bestRun("Rua"),gt=bestRun("Esteira"),go=r=>{mem.set("plano5k",null);mem.set("fantasma",r&&ghostOf(r));Android.runPlan?.("[]");Android.ghost?.(JSON.stringify(r?[...Array(Math.floor(r.m/1000))].map((_,i)=>Math.round(timeAt(ghostOf(r),(i+1)*1000))):[]));Android.runStart();setTimeout(renderTreino,600)};
  if(self.Android?.runStart)a.append(button("▶ Iniciar com GPS",()=>go(null),"primary wide"),...(gr?[button(`👻 Contra meu melhor<small>${(gr.m/1000).toFixed(2)} km · ${pace(gr.ms,gr.m)}</small>`,()=>go(gr),"plan wide")]:[]),node('<p class="note">Continua gravando com a tela apagada. Espere o sinal do GPS antes de sair.</p>'));
  else a.append(node('<p class="note">O GPS precisa do app Android novo (APK).</p>'));
  const b=node('<div class="card"><h2>🏃 Correr na esteira</h2><div style="display:grid;gap:8px"></div></div>');
  const begin=(int,gh)=>{mem.set("fantasma",gh?ghostOf(gh):null);mem.set("esteira",{kmh:int?int.fast:6,incl:1,ms:0,m:0,kcal:0,at:Date.now(),paused:false,int});self.Android?.keepOn?.(true);renderTreino()};
  b.lastChild.append(button("▶ Livre",()=>begin(null),"primary"),button("⏱️ Intervalado",()=>form("Intervalado",[["fast","Velocidade forte (km/h)","number",11],["on","Segundos forte","number",60],["slow","Velocidade leve (km/h)","number",6],["off","Segundos leve","number",90],["reps","Repetições","number",8]],
    v=>begin({fast:num(v.fast),slow:num(v.slow),on:Math.max(5,num(v.on)),off:Math.max(5,num(v.off)),reps:Math.max(1,Math.round(num(v.reps))),t:0,n:1,run:true}))));
  if(gt)b.lastChild.append(button(`👻 Contra meu melhor<small>${(gt.m/1000).toFixed(2)} km · ${pace(gt.ms,gt.m)}</small>`,()=>begin(null,gt),"plan"));
  if(self.Android?.runVoice){const v=button("",()=>{Android.runVoice(!Android.runVoiceOn());lab()},"wide"),lab=()=>{v.textContent=Android.runVoiceOn()?"🔊 Voz a cada km: ligada":"🔇 Voz a cada km: desligada"};v.style.marginTop="8px";lab();a.append(v)}
  if(self.kmCard)box.append(kmCard());box.append(plan5k(),a,b);self.runCards?.(box);
}
function historico(box){
  const x=tr(),since=new Date();since.setDate(since.getDate()-6);const k=iso(since);
  const logs=x.logs.filter(l=>l.d>=k),runs=x.runs.filter(r=>r.d>=k);
  const vol=logs.flatMap(l=>l.ex.flatMap(e=>e.sets)).reduce((s,a)=>s+a.kg*a.reps,0);
  box.append(node(`<div class="card"><h2>Últimos 7 dias</h2>${stats([[logs.length,"treinos"],[Math.round(vol).toLocaleString("pt-BR"),"kg levantados"],[(runs.reduce((s,r)=>s+r.m,0)/1000).toFixed(1),"km corridos"]])}</div>`));
  box.append(evolutionCard(),bodyMap());if(self.muscleCard)box.append(muscleCard());
  const all=[...x.logs.map((l,i)=>({d:l.d,i,key:"logs",t:l.name,s:`${l.min} min · ${l.ex.length} exercícios`,more:l.ex.map(e=>`${exName(e.id)}: ${e.sets.map(a=>a.kg+"×"+a.reps).join(", ")}`)})),
    ...x.runs.map((r,i)=>({d:r.d,i,key:"runs",t:r.tipo==="Rua"?"Corrida na rua":"Esteira",s:`${(r.m/1000).toFixed(2)} km · ${clock(r.ms)} · ${pace(r.ms,r.m)} · ${r.kcal} kcal`,more:[...(r.splits||[]).map((ms,n)=>`km ${n+1}: ${clock(ms)}`),...(self.zoneText?[zoneText(r)]:[])].filter(Boolean),points:r.points}))].sort((a,b)=>b.d.localeCompare(a.d)||b.i-a.i);
  if(!all.length)box.append(node('<p class="note">Nenhum treino ainda.</p>'));
  for(const it of all.slice(0,40)){
    const c=node(`<details class="fold"><summary><span>${br(it.d)} · ${esc(it.t)}<small>${esc(it.s)}</small></span></summary><div class="card">${route(it.points)}${it.more.map(m=>`<p class="note" style="text-align:left">${esc(m)}</p>`).join("")}</div></details>`);
    c.lastChild.append(button("Apagar",()=>form("Apagar este treino?",[],()=>{const y=tr();y[it.key].splice(it.i,1);saveTr(y);renderTreino()})));
    box.append(c);
  }
}
function renderTreino(){
  const box=$("treinoBody");if(!box)return;
  if(box.contains(document.activeElement)&&document.activeElement.tagName==="INPUT")return;
  box.replaceChildren();({musc:musculacao,run:corrida,log:historico})[sub](box);
  for(const b of $("treinoTabs").children)b.className=b.dataset.s===sub?"primary":"";
  liveTick();
}
function liveTick(){
  if($("v-treino").hidden)return;
  const s=session();
  if(s&&$("sClock")){$("sClock").textContent=clock(Date.now()-s.start);const r=Math.ceil((restEnd-Date.now())/1000);
    self.trainTick?.(s,r>0);$("sRest").textContent=r>0?"Descanso: "+r+" s":"";if(restEnd&&r<=0){restEnd=0;vib([400,150,400]);toast("Descanso acabou. Próxima série!")}}
  if(tread()&&$("tStats")){const t=treadTick(tread());mem.set("esteira",t);
    $("tStats").innerHTML=stats([[clock(t.ms),"tempo"],[(t.m/1000).toFixed(2),"km"],[pace(t.ms,t.m),"ritmo"],[Math.round(t.kcal),"kcal"]])+(t.int?`<p class="note">${t.int.run?"🔥 FORTE":"🚶 leve"} · ${Math.ceil((t.int.run?t.int.on:t.int.off)-t.int.t/1000)} s · ${t.int.n} de ${t.int.reps}</p>`:"")+(mem.get("fantasma")?`<p style="text-align:center;font-weight:800">${ghostLine(t.ms,t.m)}</p>`:"")}
  const g=$("gStats")&&gps();
  if(g){$("gStats").innerHTML=stats([[clock(g.ms),"tempo"],[(g.m/1000).toFixed(2),"km"],[pace(g.ms,g.m),"ritmo médio"],[Math.round(bodyKg()*g.m/1000),"kcal"]]);
    $("gGhost").textContent=ghostLine(g.ms,g.m);
    $("gSignal").textContent=(g.fase?`${g.fase} · ${clock(g.falta*1000)} · `:"")+(g.paused?"Pausado":g.auto?"⏸ Pausa automática: você parou":g.acc<0?"Procurando o GPS…":g.acc>25?`Sinal fraco (±${g.acc} m). Vá para um lugar aberto.`:`GPS ok (±${g.acc} m)`);
    if($("gMap").dataset.n!=g.points.length){$("gMap").dataset.n=g.points.length;$("gMap").innerHTML=route(g.points)}}
}
function wireTreino(){
  for(const[id,label]of[["musc","🏋️ Musculação"],["run","🏃 Corrida"],["log","📒 Histórico"]]){const b=button(label,()=>{sub=id;renderTreino()});b.dataset.s=id;$("treinoTabs").append(b)}
  if(tread())sub="run";if(gps()?.on)sub="run";
  setInterval(liveTick,1000);
}
