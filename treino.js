/* ---------- aba Treino: musculação, corrida (GPS e esteira) e histórico ---------- */
/* treino padrão: corpo inteiro em 3 dias, 3 séries por exercício, cerca de 1 h. [exercício, repetições] */
const PLANS=[
 [1,"Segunda · Treino A",[["Barbell_Squat",8],["Barbell_Bench_Press_-_Medium_Grip",8],["Wide-Grip_Lat_Pulldown",10],["Romanian_Deadlift",10],["Dumbbell_Shoulder_Press",10],["Triceps_Pushdown",12],["Barbell_Curl",10]]],
 [3,"Quarta · Treino B",[["Leg_Press",12],["Incline_Dumbbell_Press",10],["Seated_Cable_Rows",10],["Lying_Leg_Curls",12],["Side_Lateral_Raise",15],["Hammer_Curls",12],["Cable_Crunch",15]]],
 [5,"Sexta · Treino C",[["Barbell_Deadlift",6],["Dumbbell_Lunges",10],["Butterfly",12],["Bent_Over_Barbell_Row",8],["Face_Pull",15],["Lying_Triceps_Press",10],["Standing_Calf_Raises",15]]]];
const IMG="https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
let exs=[],sub="musc",filter={q:"",m:"",e:""},restEnd=0,restFull=90;
const tr=()=>({plans:[],logs:[],runs:[],...data.treino});
const saveTr=x=>save("treino",x);
const mem={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const exById=id=>exs.find(e=>e[0]===id);
const exName=id=>exById(id)?.[1]||id.replace(/_/g," ");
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
/* progressão dupla: fecha as repetições em todas as séries, depois sobe. O passo depende do aparelho e do músculo */
function stepOf(id,kg){
  const e=exById(id),leg=/Quadr|Posterior|Glúteo|Lombar/.test(e?.[2]||"")&&/Barra|Máquina/.test(e?.[3]||""),s=/Halteres/.test(e?.[3]||"")?2:leg?5:2.5;return!kg||s<=kg*.125?s:/Barra|Máquina|Polia/.test(e?.[3]||"")&&kg>=15?2.5:1;
}
const kgFmt=n=>String(Math.round(n*100)/100).replace(".",",");
function advice(id,reps){
  const l=tr().logs.filter(l=>!l.leve).map(l=>l.ex.find(e=>e.id===id)).filter(Boolean).slice(-2),e=l.at(-1),sets=e?.sets||[],top=Math.max(0,...sets.map(s=>s.kg)),r5=v=>Math.round(v/2.5)*2.5,did=sets.map(s=>s.reps).join(", ");
  if(!sets.length||!top)return{act:"nova",kg:0,from:0,why:sets.length?`Da última vez: ${did} repetições.`:"Primeira vez: comece leve e anote a carga."};
  if(light())return{act:"leve",kg:r5(top*.6),from:top,k:.6,why:"Semana leve: 60% da carga, sem chegar no limite."};
  if(e.dor)return{act:"dor",kg:r5(top*(e.dor===2?.7:.9)),from:top,k:e.dor===2?.7:.9,why:e.dor===2?"Doeu forte da última vez. Melhor trocar este exercício; se a dor continuar, procure um profissional.":"Doeu da última vez: carga 10% menor. Pare se doer de novo."};
  const full=sets.length>=3&&sets.every(s=>s.reps>=reps),hard=sets.every(s=>s.e===3),easy=sets.length>=3&&sets.every(s=>s.e===1),st=stepOf(id,top);
  if(full&&!hard||easy)return{act:"subir",add:st,kg:top+st,from:top,why:full?`Você fechou ${reps} repetições em todas as séries.`:"Todas as séries foram leves."};
  if(full)return{act:"manter",kg:top,from:top,why:"Fechou tudo, mas foi pesado. Repita antes de subir."};
  const low=x=>x&&x.sets.filter(s=>s.reps<=reps-3).length>=2;
  if(l.length>1&&low(e)&&low(l[0]))return{act:"baixar",kg:Math.min(top-st,r5(top*.9)),from:top,k:.9,why:`Faltaram 3 ou mais repetições em dois treinos seguidos (${did}). Baixe, feche ${reps} e volte a subir.`};
  return{act:"manter",kg:top,from:top,why:`Feche ${reps} repetições nas ${Math.max(3,sets.length)} séries para subir. Da última vez: ${did}.`};
}
const ACT={subir:["⬆️ Subir","var(--leaf)"],manter:["➡️ Manter","var(--brand)"],baixar:["⬇️ Baixar","var(--orange)"],dor:["🩹 Aliviar","var(--red)"],leve:["🪶 Leve","var(--blue)"],nova:["🆕 Começar","var(--blue)"]};
const loadText=a=>a.act==="nova"?ACT.nova[0]:a.act==="manter"?`${ACT.manter[0]} ${kgFmt(a.kg)} kg`:`${ACT[a.act][0]} ${kgFmt(a.from)} → ${kgFmt(a.kg)} kg`;
/* passo a passo do exercício: na versão montada fica guardado à parte e só é lido quando a pessoa abre */
const exHow=e=>e[5]||(exHow.all??=JSON.parse($("d-como").textContent))[e[0]]||[];
const newEx=(x)=>{
  const[id,reps]=Array.isArray(x)?x:[x,10],last=lastSets(id),a=advice(id,reps),r5=v=>Math.round(v/2.5)*2.5;
  return{id,alvo:reps,tip:a.why,ad:{act:a.act,kg:a.kg,from:a.from},sets:[0,1,2].map(n=>{const s=last[n]||last.at(-1),kg=s?.kg||0;return{kg:!kg?0:a.act==="volta"?a.kg:a.act==="subir"?kg+a.add:a.act==="baixar"?Math.min(kg,a.kg):a.k?r5(kg*a.k):kg,reps:a.act==="manter"&&s?.reps?s.reps:reps,ok:false}})};
};
/* o que muda no próximo treino, exercício por exercício */
function nextLoads(ids){
  const l=ids.map(x=>{const[id,r]=Array.isArray(x)?x:[x,10];return{id,r,a:advice(id,r)}}),up=l.filter(x=>x.a.act==="subir").length;
  const d=node(`<details class="cargas"><summary>${up?`⬆️ ${up} exercício${up>1?"s":""} para subir a carga`:"Ver as cargas de hoje"}</summary></details>`);
  for(const{id,r,a}of l)d.append(node(`<div class="item"><div class="t">${esc(exName(id))}<small>${esc(a.why)}</small></div><b class="selo" data-emoji style="--c:${ACT[a.act][1]}">${loadText(a)}</b></div>`));
  return d;
}
function startSession(name,ids){const c=ids.length?cabe(ids):{l:ids,fora:[]};ids=c.l;if(c.fora.length)setTimeout(()=>toast(`Tirei ${c.fora.map(exName).join(" e ")} para caber em ${horaMax()} min.`,()=>{const z=session();if(z){z.ex.push(...c.fora.map(id=>newEx(id)));mem.set("sessao",z);renderTreino()}}),500);mem.set("sessao",{name,start:Date.now(),ex:ids.map(x=>newEx(x))});renderTreino();scrollTo(0,0)}
function finishSession(){
  const s=session(),ex=s.ex.map(e=>({id:e.id,sets:e.sets.filter(x=>x.ok).map(({kg,reps,e:f})=>({kg,reps,...(f?{e:f}:{})})),...(e.dor?{dor:e.dor}:{})})).filter(e=>e.sets.length);
  if(!ex.length)return toast("Marque pelo menos uma série com ✓ antes de finalizar.");
  const x=tr(),records=ex.filter(e=>best(e.id)>0&&Math.max(...e.sets.map(a=>a.kg))>best(e.id)).map(e=>exName(e.id));
  x.logs.push({d:iso(new Date()),h:s.start,name:s.name,min:Math.max(1,Math.round((Date.now()-s.start)/60000)),ex,...(light()?{leve:true}:{})});
  x.logs=x.logs.slice(-300);saveTr(x);mem.set("sessao",null);restEnd=0;self.Android?.rest?.(0);self.Android?.workout?.("");markTrain();renderTreino();
  self.workoutSummary?workoutSummary(x.logs.at(-1),x.logs.slice(0,-1).reverse().find(l=>chaveO(l.name)===chaveO(s.name)&&!l.leve),records):toast("Treino salvo 💪");
}
/* mostra a série atual na tela bloqueada */
let liveKey="";
/* exercício da vez: o que a pessoa escolheu, ou o primeiro com série por fazer */
const curEx=s=>{const c=s.ex[s.cur];return c?.sets.some(q=>!q.ok)?c:s.ex.find(x=>x.sets.some(q=>!q.ok))};
function startRest(sec){if(!sec){const s=session(),e=s&&s.ex[s.cur];sec=restFor(e,e?.sets.findLast(q=>q.ok))}restFull=sec;restEnd=Date.now()+sec*1000;self.Android?.rest?.(sec);self.buddyRest?.()}
function live(s){
  if(!self.Android?.workout)return;
  const e=curEx(s),n=e?e.sets.findIndex(q=>!q.ok):0;
  const j=JSON.stringify({t:e?exName(e.id):s.ex.length?"Tudo feito! 💪":s.name,x:e?`Série ${n+1} de ${e.sets.length} · ${kgFmt(num(e.sets[n].kg))} kg × ${num(e.sets[n].reps)}`:"Abra o app para finalizar",s:s.start,r:e?restFor(e,e.sets[n]):90,n:s.ex.reduce((t,x)=>t+x.sets.filter(q=>!q.ok).length,0)});
  if(j!==liveKey){liveKey=j;Android.workout(j)}
}
function sessionView(box,s){
  const put=()=>{mem.set("sessao",s);live(s)},redo=()=>{put();renderTreino()};live(s);
  const all=s.ex.flatMap(e=>e.sets),ok=all.filter(q=>q.ok).length,e=curEx(s)||s.ex[s.cur]||s.ex.at(-1),i=s.ex.indexOf(e);
  const top=node(`<div class="card sess"><div class="linhaS"><div class="lugar"></div><div><small>${esc(s.name)}</small><b id="sClock">00:00</b><small id="sFim"></small></div><small>${ok} de ${all.length}<br>séries</small></div><div class="bar"><i style="width:${all.length?ok/all.length*100:0}%"></i></div></div>`);
  const falta=faltaMin(s),passou=(Date.now()-s.start)/6e4;if(falta&&ok<all.length)top.querySelector("#sFim").textContent=`faltam cerca de ${falta} min`;
  if(self.trainBuddy)top.querySelector(".lugar").append(trainBuddy(s));box.append(top);const tudo=all.length&&ok===all.length;if(tudo)box.append(button("🏁 Finalizar treino",finishSession,"primary wide fimJa"));
  if(falta&&passou>15&&passou+falta>horaMax()+5&&!s.semCorte){const r=s.ex.filter(x=>x.sets.every(q=>!q.ok)).map(x=>x.id),id=r.length>1&&menosImportante(["",...r]);if(id){const c=node(`<div class="card"><p style="margin:0 0 8px">⏱️ Neste ritmo passa de ${horaMax()} min. Pular <b>${esc(exName(id))}</b>?</p><div class="grid2"></div></div>`);c.lastChild.append(button("Pular",()=>{s.ex.splice(s.ex.findIndex(x=>x.id===id),1);delete s.cur;redo()},"primary"),button("Vou fazer tudo",()=>{s.semCorte=1;redo()}));box.append(c)}}
  if(e){
    const n=e.sets.findIndex(q=>!q.ok),at=e.ver!=null&&e.sets[e.ver]?e.ver:n<0?e.sets.length-1:n,st=e.sets[at],last=lastSets(e.id),lastDone=e.sets.findLastIndex(q=>q.ok),bst=best(e.id);
    const c=node(`<div class="card agora"><button type="button" class="link nomeEx">${esc(exName(e.id))} ⓘ</button>${e.ad?`<p class="dica3"><b class="selo" data-emoji style="--c:${ACT[e.ad.act][1]}">${loadText(e.ad)}</b> ${esc(e.tip||"")}</p>`:e.tip?`<p class="dica3">${esc(e.tip)}</p>`:""}<div class="series"></div><div class="gira"></div><p class="ult">${last.length?`Última vez: <b>${last.map(q=>kgFmt(q.kg)+" × "+q.reps).join(" · ")}</b>`:"Primeira vez neste exercício"}${bst?`<br>Recorde: <b>${kgFmt(bst)} kg</b>${rm1(last)?` · 1RM estimado: ${kgFmt(rm1(last))} kg`:""}`:""}</p></div>`);
    c.querySelector(".link").onclick=()=>exInfo(e.id);
    e.sets.forEach((q,k)=>{const b=button(`<small>Série ${k+1}</small>${q.ok?`✓ ${kgFmt(num(q.kg))}×${num(q.reps)}`:k===at?"agora":"–"}`,()=>{e.ver=k;redo()},"set"+(q.ok?" done":"")+(k===at?" sel":""));c.querySelector(".series").append(b)});
    const g=c.querySelector(".gira"),big=(label,key,by,mode)=>{
      const r=node(`<div class="grande"><span>${label}</span><div></div></div>`),inp=node(`<input type="number" inputmode="${mode}" min="0" step="any" aria-label="${key==="kg"?"Carga em kg":"Repetições"}" value="${num(st[key])}">`),set=v=>{st[key]=Math.max(0,Math.round(v*100)/100);inp.value=st[key];if(!st.ok)for(const q of e.sets.slice(at+1))if(!q.ok&&key==="kg")q.kg=st.kg;put()};
      inp.oninput=()=>{st[key]=num(inp.value);if(!st.ok&&key==="kg")for(const q of e.sets.slice(at+1))if(!q.ok)q.kg=st.kg;put()};inp.onfocus=()=>inp.select();
      const m=button("−",()=>set(num(st[key])-by)),p=button("+",()=>set(num(st[key])+by));m.setAttribute("aria-label",`Menos ${label}`);p.setAttribute("aria-label",`Mais ${label}`);r.lastChild.append(m,inp,p);return r};
    g.append(big("kg","kg",stepOf(e.id,num(st.kg)||20)===1?1:/Halteres/.test(exById(e.id)?.[3]||"")?2:2.5,"decimal"),big("reps","reps",1,"numeric"));
    if(st.ok)c.append(button("Desmarcar esta série",()=>{st.ok=false;delete st.rec;delete e.ver;redo()},"marcaS"));
    else{const t=node('<div class="trio"></div>');["Fácil","Certo","Difícil"].forEach((x,k)=>t.append(button("✓ "+x,()=>feitaSerie(s,e,st,k+1),k===1?"marcaS primary":"")));c.append(node('<p class="trioT">Fez a série? Toque em como foi</p>'),t)}
    /* a resposta de uma série já feita: aparece se faltou responder ou se a pessoa quer mudar */
    const daVez=st.ok?at:lastDone;if(daVez>=0&&(st.ok||!e.sets[daVez].e)){const q=e.sets[daVez],f=node(`<div class="eff"><small>Como foi a série ${daVez+1}?</small></div>`);["Fácil","Certo","Difícil"].forEach((t,k)=>f.append(button(t,()=>{const was=restFor(e,q);q.e=q.e===k+1?0:k+1;const dif=restFor(e,q)-was;if(dif&&restEnd>Date.now()){const l=Math.max(1,Math.ceil((restEnd-Date.now())/1000)+dif);restFull=Math.max(1,restFull+dif);restEnd=Date.now()+l*1000;self.Android?.rest?.(l)}delete e.ver;redo()},q.e===k+1?"primary":"")));c.append(f)}
    else if(daVez>=0){const p=node(`<p class="foiS">Série ${daVez+1}: ${ESF[e.sets[daVez].e].toLowerCase()}</p>`);p.append(button("mudar",()=>{e.ver=daVez;redo()},"link"));c.append(p)}
    const more=node('<div class="acoes"></div>');
    if(self.Android&&self.voiceSet)more.append(button("🎤 Falar a carga",()=>{self.speechTo=voiceSet;if(!native("listen","Ex.: 30 quilos, 10 repetições, foi fácil"))native("speak")}));
    more.append(button("🔄 Trocar",()=>swapEx(s,i,put)),button(e.dor?`🩹 Dor ${e.dor===2?"forte":"leve"}`:"🩹 Doeu?",()=>{e.dor=((e.dor||0)+1)%3;redo();if(e.dor===2)toast("Dor forte: pare este exercício. Se continuar, procure um profissional.")},e.dor?"primary":""),
      button("⋯ Mais",()=>{const a=dialog(exName(e.id)),go=f=>()=>{$("dlg").close();f()};a.append(button("➕ Mais uma série",go(()=>{e.sets.push({...e.sets.at(-1),ok:false,e:0});redo()})));if(self.Android?.reps&&e.sets.some(q=>!q.ok))a.append(button("🔢 Contar repetições sozinho<small>experimental</small>",go(()=>contador(s,e))));if(e.sets.length>1)a.append(button("Tirar uma série",go(()=>{e.sets.pop();delete e.ver;redo()})));if(self.usesBar?.(e.id))a.append(button("🏋️ Conta das anilhas",()=>platesBox(num(st.kg))));a.append(button("Remover este exercício",go(()=>{s.ex.splice(i,1);delete s.cur;redo()})));a.closeBtn()}));
    c.append(more);
    const rest=node(`<div class="card pausaS" id="restCard" hidden><small>Descanso</small><b id="sRest"></b><div class="bar"><i></i></div><div class="grid3"></div></div>`),jump=v=>{const left=Math.max(1,Math.ceil((restEnd-Date.now())/1000)+v);restEnd=Date.now()+left*1000;self.Android?.rest?.(left);liveTick()};
    rest.lastChild.append(button("−15 s",()=>jump(-15)),button("Pular",()=>{restEnd=0;self.Android?.rest?.(0);liveTick()},"primary"),button("+15 s",()=>jump(15)));box.append(rest,c);
  }
  const list=node('<div class="card filaS"><h2>Exercícios</h2><div class="ordemS"></div></div>');
  s.ex.forEach((x,k)=>{const b=button(`<span class="t">${esc(exName(x.id))}<small>${x.sets.every(q=>q.ok)?"feito":`${kgFmt(num(x.sets.find(q=>!q.ok).kg))} kg × ${num(x.sets.find(q=>!q.ok).reps)}`}</small></span><span class="pts" aria-label="${x.sets.filter(q=>q.ok).length} de ${x.sets.length} séries">${x.sets.map(q=>`<i class="${q.ok?"ok":""}"></i>`).join("")}</span>${alca}`,()=>{s.cur=k;delete x.ver;redo();scrollTo({top:0,behavior:calm()?"auto":"smooth"})},"item"+(x===e?" sel":""));list.querySelector(".ordemS").append(b)});
  arrasta(list.querySelector(".ordemS"),".item",(a,b)=>{const c=s.ex[s.cur];mexe(s.ex,a,b);if(c)s.cur=s.ex.indexOf(c);saveXt(y=>{y.ordem={...y.ordem,[chaveO(s.name)]:s.ex.map(z=>z.id)}});redo()});
  const sel=node(`<select aria-label="Descanso entre séries"><option value="0">Pausa automática</option>${[45,60,90,120,180].map(v=>`<option value="${v}">Pausa: ${v} s</option>`).join("")}</select>`);
  sel.value=mem.get("descanso")||0;sel.onchange=()=>{mem.set("descanso",+sel.value||null);redo()};const g2=node('<div class="grid2" style="margin-top:10px"></div>');g2.append(sel,button("➕ Exercício",()=>library(id=>{s.ex.push(newEx(id));redo()})));list.append(g2);
  box.append(list,...(tudo?[]:[button("🏁 Finalizar treino",finishSession)]),
    button("Cancelar treino",()=>form("Cancelar o treino? Nada será salvo.",[],()=>{mem.set("sessao",null);restEnd=0;self.Android?.rest?.(0);self.Android?.workout?.("");renderTreino()},"Sim, cancelar"),"fraco"));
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
  return node(`<div class="card"><h2>🗺️ Músculos nos últimos 7 dias</h2><div style="display:flex;justify-content:space-around">${draw("front")}${draw("back")}</div><p class="note"><span style="color:#7dd666">●</span> 1 a 4 séries <span style="color:#ffd23f">●</span> 5 a 8 <span style="color:#ffa033">●</span> 9 ou mais</p></div>`);
}
/* plano de 5 km: 8 semanas, 3 corridas por semana. [repetições, segundos correndo, segundos andando] */
const RUN5K=[[8,60,90],[8,60,90],[8,75,90],[6,90,120],[6,90,90],[7,90,90],[6,120,90],[6,150,90],[5,180,90],[5,180,90],[4,300,120],[4,300,120],[4,300,90],[3,420,120],[3,480,120],[2,720,180],[3,600,120],[2,840,120],[2,960,120],[1,1200,0],[2,960,60],[1,1500,0],[1,1680,0],[1,1800,0]];
const runPhases=([n,on,off])=>[[300,"Caminhe para aquecer"],...Array.from({length:n},(_,i)=>[[on,"Corra"],...(i<n-1&&off?[[off,"Caminhe"]]:[])]).flat(),[300,"Caminhe para desacelerar"]];
const runLabel=([n,on,off])=>n===1?`Correr ${Math.round(on/60)} min sem parar`:`${n} × (${clock(on*1000)} correndo + ${clock(off*1000)} andando)`;
let planDone=()=>{const x=JSON.parse(JSON.stringify(data.extra||{}));x.run5k=(x.run5k||0)+1;save("extra",x);toast(x.run5k>=RUN5K.length?"🏅 Plano de 5 km completo!":"Corrida do plano concluída 👏")};
function plan5k(){
  const n=data.extra?.run5k||0,c=node('<div class="card"><h2>🎽 Plano para correr 5 km</h2><div style="display:grid;gap:8px"></div></div>'),b=c.lastChild;
  if(n>=RUN5K.length){b.append(node('<p class="note">🏅 Plano completo!</p>'),button("Recomeçar",()=>{const x={...data.extra,run5k:0};save("extra",x);renderTreino()}));return c}
  b.append(node(`<p class="note" style="text-align:left">Semana ${Math.floor(n/3)+1} de 8 · corrida ${n%3+1} de 3<br><b>${runLabel(planoDe(n))}</b><br>Mais 5 min andando antes e depois. Deixe um dia de folga entre as corridas.</p>`));
  if(self.Android?.runPlan)b.append(button("▶ Começar com GPS e voz",()=>{mem.set("fantasma",null);mem.set("saida",null);Android.ghost?.("[]");mem.set("plano5k",n);Android.runPlan(JSON.stringify(runPhases(planoDe(n))));Android.runStart();setTimeout(renderTreino,600)},"primary"));
  else if(self.Android)b.append(node('<p class="note">O guia por voz precisa do APK novo.</p>'));
  b.append(button("✅ Já fiz (esteira)",()=>form("Marcar esta corrida como feita?",[],()=>{planDone();renderTreino()},"Já fiz")));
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

  $("exq").value=filter.q;$("exm").value=filter.m;$("exe").value=filter.e;
  $("exq").oninput=$("exm").onchange=$("exe").onchange=list;$("exx").onclick=()=>d.close();
  list();if(!d.open)d.showModal();
}
function exInfo(id,back){
  const e=exById(id);if(!e)return;const d=$("dlg");
    d.innerHTML=`<h2>${esc(exName(id))}</h2><p class="note">${esc(e[2])} · ${esc(e[3])}</p><div id="exMov"></div><div id="exEvo"></div><ol id="how">${exHow(e).map(t=>`<li>${esc(t)}</li>`).join("")}</ol><div style="display:grid;gap:8px"></div>`;
  $("exMov").append(movimento(id));const acts=d.lastChild;if(lastSets(id).length)$("exEvo").append(exEvolution(id));

  acts.append(button("Voltar",()=>{d.close();back?.()}));
  if(!d.open)d.showModal();
}
function planEditor(plan,index){
  const d=$("dlg");
  d.innerHTML=`<h2>Meu treino</h2><input id="pn" maxlength="40" placeholder="Nome do treino" value="${esc(plan.n)}"><div id="pl"></div><div style="display:grid;gap:8px;margin-top:8px" id="pa"></div>`;
  plan.ids.forEach((id,i)=>{const r=node(`<div class="item">${alca}<div class="t">${esc(exName(id))}</div></div>`);r.append(button("🗑️",()=>{plan.n=$("pn").value;plan.ids.splice(i,1);planEditor(plan,index)}));$("pl").append(r)});arrasta($("pl"),".item",(a,b)=>{mexe(plan.ids,a,b)});
  $("pa").append(button("➕ Exercício",()=>{plan.n=$("pn").value;d.close();library(id=>{plan.ids.push(id);planEditor(plan,index)})}),
    button("Salvar",()=>{if(!plan.ids.length)return toast("Adicione um exercício.");const x=tr(),p={n:$("pn").value.trim()||"Meu treino",ids:plan.ids};index<0?x.plans.push(p):x.plans[index]=p;saveTr(x);d.close();renderTreino()},"primary"),
    ...(index<0?[]:[button("Apagar treino",()=>{const x=tr();x.plans.splice(index,1);saveTr(x);d.close();renderTreino()})]),button("Fechar",()=>d.close()));
  if(!d.open)d.showModal();
}
/* treino já feito hoje: mostra "Treino de segunda finalizado" no lugar do botão de começar */
const feitoHoje=()=>tr().logs.filter(l=>l.d===todayK()).at(-1),tituloTr=n=>{const m=/^(Segunda|Terça|Quarta|Quinta|Sexta|Sábado|Domingo)\b/.exec(n||"");return m?"Treino de "+m[1].toLowerCase():n||"Treino"};
function feitoBtn(l){return button(`✅ ${esc(tituloTr(l.name))} finalizado<small>${[/·/.test(l.name)?esc(chaveO(l.name)):"",nDe(l.ex.length,"exercício"),l.min?l.min+" min":""].filter(Boolean).join(" · ")}</small>`,()=>{show("treino");sub="log";renderTreino();scrollTo(0,0)},"plan wide comeca feito")}
function musculacao(box){
  const s=session();if(s)return sessionView(box,s);
  const c=node('<div class="card"><h2>Seu treino</h2><details class="fold outros"><summary>Outros treinos</summary><div class="miolo"></div></details></div>'),list=c.querySelector(".miolo");
  if(light())box.append(node(`<div class="card"><p class="note" style="margin:0">🪶 Semana leve até ${br(data.extra.leveAte)}: as cargas já vêm com 60%.</p></div>`));
  else{const n=stalled(),rise=(self.plansNow?.()||PLANS).flatMap(p=>p[2]).map(q=>Array.isArray(q)?q:[q,10]).filter(q=>advice(...q).act==="subir").length;if(n>=3&&n>rise){const w=node(`<div class="card"><h2>🪶 Hora de uma semana leve?</h2><p class="note" style="text-align:left">${n} exercícios estão com a carga travada há 3 treinos. Uma semana com 60% da carga ajuda a recuperar e voltar a subir.</p></div>`);w.append(button("Começar semana leve",()=>{const x={...data.extra,leveAte:iso(new Date(Date.now()+6*864e5))};save("extra",x);renderTreino()},"primary wide"));box.append(w)}}
  const all=self.plansNow?.()||PLANS,wd=new Date().getDay(),feito=feitoHoje(),next=!feito&&all.find(p=>p[0]===wd)||all.find(p=>p[0]>wd)||all[0],hoje=next[0]===wd&&!feito;
  c.querySelector("h2").after(nextLoads(next[2]));if(feito)c.querySelector("h2").after(feitoBtn(feito),node(`<div class="proxT">Próximo: <b>${esc(next[1])}</b></div>`));else c.querySelector("h2").after(button(`▶ ${esc(next[1])}<small>${hoje?"É hoje":"Próximo"} · ${cabe(next[2]).l.length} exercícios · cerca de ${minutos(cabe(next[2]).l)} min</small>`,()=>startSession(next[1],next[2]),"plan primary wide comeca"));
  for(const[,n,ids]of all)if(feito||n!==next[1])list.append(button(`▶ ${esc(n)}<small>${cabe(ids).l.length} exercícios · cerca de ${minutos(cabe(ids).l)} min</small>`,()=>startSession(n,ids),"plan"));
  tr().plans.forEach((p,i)=>{const r=node('<div class="row"></div>');const b=button(`▶ ${esc(p.n)}<small>${p.ids.length} exercícios</small>`,()=>startSession(p.n,p.ids),"plan");b.style.flex=1;r.append(b,button("✏️",()=>planEditor({n:p.n,ids:[...p.ids]},i)));list.append(r)});
  list.append(button("Treino livre",()=>startSession("Treino livre",[])),button("➕ Montar meu treino",()=>planEditor({n:"",ids:[]},-1)));
  if(self.renewBox&&Object.keys(xt().troca||{}).length+weeksOnPlan()>0&&weeksOnPlan()<8)list.append(button("🔁 Renovar exercícios",renewBox));
  if(self.renewBox&&weeksOnPlan()>=8&&!box.children.length){const w=node(`<div class="card"><h2>🔁 Hora de renovar o treino?</h2><p class="note" style="text-align:left">Você está há ${weeksOnPlan()} semanas com os mesmos exercícios. Trocar uma parte ajuda a continuar evoluindo.</p></div>`);w.append(button("Ver sugestões",renewBox,"primary wide"));box.append(w)}
  box.prepend(c);if(self.readyCard)box.append(readyCard());const g=node('<div class="grid2"></div>');g.append(button("🏋️ Anilhas",()=>platesBox()),button("📚 Exercícios",()=>library()));box.append(g);
}

(()=>{const css=document.createElement("style");css.textContent=`
.linhaS{display:flex;justify-content:space-between;align-items:flex-end}.linhaS b{display:block;font-size:30px;line-height:1.1;font-variant-numeric:tabular-nums}.linhaS small{color:var(--muted)}.sess .bar{margin:8px 0 0}.linhaS>div:nth-child(2){flex:1}.sess{padding:10px 14px 14px}.sess .linhaS{gap:12px;align-items:center}.sess .linhaS>small{text-align:right}.sess .buddy{display:block}.sess .buddy .stage{width:70px}
.agora .nomeEx{font-size:23px;font-weight:900;line-height:1.2;width:100%}.dica3{margin:8px 0 0;font-size:14px;color:var(--muted)}.selo{display:inline-block;color:var(--fg);background:color-mix(in srgb,var(--c) 22%,transparent);border:1px solid var(--c);border-radius:99px;padding:3px 10px;font-size:14px;white-space:nowrap}
.series{display:flex;gap:8px;margin:14px 0 4px}#treinoBody .series .set{display:block;flex:1;margin:0;padding:8px 2px;font-size:14px;font-weight:800;color:var(--muted)}.series small{display:block;font-size:13px;font-weight:600;color:inherit}#treinoBody .series .set.done{background:var(--leaf);color:var(--ink);border-color:var(--leaf)}#treinoBody .series .set.sel{outline:3px solid var(--brand);outline-offset:1px;color:var(--fg)}#treinoBody .series .set.done.sel{color:var(--ink)}
.grande{margin-top:10px}.grande>span{display:block;text-align:center;font-size:14px;color:var(--muted);font-weight:700}.grande>div{display:grid;grid-template-columns:72px 1fr 72px;gap:8px}.grande button{font-size:32px;padding:0;height:68px}.grande input{height:68px;text-align:center;font-size:40px;font-weight:900;padding:0;font-variant-numeric:tabular-nums}
.ult{text-align:center;margin:12px 0;font-size:15px;color:var(--muted)}.ult b{color:var(--fg)}.marcaS{width:100%;min-height:66px;font-size:21px;font-weight:900}.agora .eff{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.agora .eff small{grid-column:1/-1;text-align:center;color:var(--muted)}.agora .eff button{padding:12px 2px}
.acoes{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;margin-top:12px}.acoes button{font-size:14px;padding:9px 2px;background:none}.acoes .ic{display:block;margin:0 auto 3px}
.pausaS{text-align:center;border-color:var(--blue)}.pausaS[hidden]{display:none}.pausaS>b{display:block;font-size:64px;line-height:1.05;font-variant-numeric:tabular-nums}.pausaS .bar i{background:var(--blue);transition:width 1s linear}.pausaS button{min-height:50px}
.filaS .item{display:flex;padding:11px 8px}.filaS .item.sel{background:var(--soft);border-radius:12px}.pts{display:flex;gap:5px}.pts i{width:12px;height:12px;border-radius:50%;border:2px solid var(--muted)}.pts i.ok{background:var(--leaf);border-color:var(--leaf)}.fraco{background:none;border:0;color:var(--muted)}
.kmz{text-align:center}.kmz b{font-size:68px;line-height:1;font-variant-numeric:tabular-nums}.kmz small{color:var(--muted);margin-left:6px;font-size:18px}.comeca.feito{background:color-mix(in srgb,var(--leaf) 22%,var(--soft))!important;color:var(--fg)!important;border:2px solid var(--leaf)!important}.comeca.feito small{color:var(--muted)!important}.proxT{text-align:center;color:var(--muted);margin:2px 0 8px}.fimJa{min-height:62px;font-size:19px;margin-bottom:10px}.comeca{padding:16px;font-size:18px;margin-bottom:10px}.cargas .item{flex-wrap:wrap;gap:6px 12px;padding:11px 0}.cargas .item .t{flex:1 1 160px;overflow-wrap:break-word}.cargas>summary{cursor:pointer;padding:8px 2px;font-size:14px;list-style:none;color:var(--fg)}.cargas>summary::after{content:"›";margin-left:auto;transform:rotate(90deg)}.cargas>summary{display:flex}.cargas .item{align-items:flex-start}.cargas .item b{flex:none}.outros{background:var(--soft);border:0;margin-top:8px}
`;document.head.append(css)})();

/* corrida: rua (GPS, gravado pelo Android) e esteira */
const tread=()=>mem.get("esteira");
function gps(){try{return JSON.parse(self.Android?.runState?.()||"null")}catch{return null}}
/* tira os espinhos do GPS e guarda as curvas (simplify-js, BSD) */
function cleanPath(points,max=300,todos){
  const p=(points||[]).filter(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1]));if(p.length<5)return p;
  const far=(a,b)=>meters([a,b]),ok=p.filter((q,i)=>!i||i===p.length-1||!(far(p[i-1],q)>25&&far(q,p[i+1])>25&&far(p[i-1],p[i+1])<15));
  const s=ok.map((q,i)=>i&&i<ok.length-1?[(ok[i-1][0]+2*q[0]+ok[i+1][0])/4,(ok[i-1][1]+2*q[1]+ok[i+1][1])/4,q[2]]:q),kx=Math.cos(s[0][0]*Math.PI/180)*111320;
  let l=s.map(q=>({x:q[1]*kx,y:q[0]*110540,q})),t=1.5;if(self.simplify&&!todos)while((l=simplify(l,t,true)).length>max)t*=1.5;else l=l.filter((_,i)=>i%Math.ceil(l.length/max)===0||i===l.length-1);
  return l.map(o=>[+o.q[0].toFixed(5),+o.q[1].toFixed(5),...(o.q[2]!=null?[o.q[2]]:[])]);
}
/* distância em metros entre pontos seguidos */
function meters(l){let m=0;for(let i=1;i<l.length;i++){const k=Math.PI/180,a=l[i-1],b=l[i],u=Math.sin((b[0]-a[0])*k/2)**2+Math.cos(a[0]*k)*Math.cos(b[0]*k)*Math.sin((b[1]-a[1])*k/2)**2;m+=12742e3*Math.asin(Math.sqrt(u))}return m}
/* quadro do mapa para uma lista de pontos: as imagens de fundo e a posição de cada ponto */
function mapBase(points){
  const xy=(p,z)=>{const n=256*2**z,r=p[0]*Math.PI/180;return[(p[1]+180)/360*n,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n]};
  let z=17,px,w,h;
  do{px=points.map(p=>xy(p,z));w=Math.max(...px.map(a=>a[0]))-Math.min(...px.map(a=>a[0]));h=Math.max(...px.map(a=>a[1]))-Math.min(...px.map(a=>a[1]));if(w<=520&&h<=360)break}while(--z>2);
  const x0=Math.min(...px.map(a=>a[0]))+w/2-300,y0=Math.min(...px.map(a=>a[1]))+h/2-210,q=px.map(a=>[+(a[0]-x0).toFixed(1),+(a[1]-y0).toFixed(1)]);
  let tiles="";
  for(let tx=Math.floor(x0/256);tx<=Math.floor((x0+600)/256);tx++)for(let ty=Math.floor(y0/256);ty<=Math.floor((y0+420)/256);ty++)
    tiles+=`<image href="https://tile.openstreetmap.org/${z}/${tx}/${ty}.png" x="${tx*256-x0}" y="${ty*256-y0}" width="257" height="257"/>`;
  return{tiles,q,xy:p=>{const a=xy(p,z);return[+(a[0]-x0).toFixed(1),+(a[1]-y0).toFixed(1)]}};
}
function route(raw){
  if(!raw||raw.length<2)return"";const points=cleanPath(raw,400),{tiles,q}=mapBase(points);
  const line=q.map(a=>a.join()).join(" "),dot=(a,c,t)=>`<circle cx="${a[0]}" cy="${a[1]}" r="13" fill="${c}" stroke="#fff" stroke-width="4"/>${t?`<text x="${a[0]}" y="${a[1]+5}" font-size="14" font-weight="900" text-anchor="middle" fill="#fff">${t}</text>`:""}`;
  let km="",sum=0;for(let i=1;i<points.length;i++){const d=meters([points[i-1],points[i]]),to=Math.min(99,Math.floor((sum+d)/1000));for(let n=Math.floor(sum/1000)+1;n<=to;n++){const f=(n*1000-sum)/d;km+=dot([q[i-1][0]+(q[i][0]-q[i-1][0])*f,q[i-1][1]+(q[i][1]-q[i-1][1])*f],"#3b1600",n)}sum+=d}
  return`<svg viewBox="0 0 600 420" width="100%" style="border-radius:12px;background:var(--soft)" role="img" aria-label="Percurso no mapa">${tiles}<g fill="none" stroke-linejoin="round" stroke-linecap="round"><polyline stroke="#fff" stroke-width="13" opacity=".85" points="${line}"/><polyline stroke="#e8590c" stroke-width="7" points="${line}"/></g>${km}${dot(q[0],"#2f9e44","")}${dot(q.at(-1),"#d6336c","")}</svg><small>🟢 início · 🔴 fim · © OpenStreetMap</small>`;
}
/* ritmo de agora: últimos 30 segundos em movimento */
let trail=[];
function paceNow(g){
  if(trail.length&&g.ms<trail.at(-1)[0]-2000)trail=[];if(!trail.length||g.ms-trail.at(-1)[0]>=900)trail.push([g.ms,g.m]);while(trail.length>2&&g.ms-trail[1][0]>30000)trail.shift();
  const[a,b]=trail[0],t=g.ms-a,d=g.m-b;return g.paused||g.auto||t<8000||d<8?"--":pace(t,d);
}
const stats=(a)=>`<div class="stats">${a.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join("")}</div>`;
function saveRun(r){
  if(r.m<50)return toast("Corrida muito curta, não salvei.");
  const x=tr();x.runs.push({d:iso(new Date()),h:Date.now()-r.ms,...r});x.runs=x.runs.slice(-150);
  for(const old of x.runs.slice(0,-20))if(old.points?.length>60)old.points=cleanPath(old.points,60).map(p=>p.slice(0,2)); // as antigas ficam com o traçado resumido
  saveTr(x);markTrain();const fim=x.runs.at(-1);toast(`Salvo: ${kmTxt(r.m)} km em ${clock(r.ms)}`);if(r.m>=1000&&!r.dito&&!mem.get("fantasma"))setTimeout(()=>{if(!$("dlg").open)postar(fim)},900);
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
    box.append(node('<div class="card"><div id="tStats"></div><details class="fold maisR"><summary>Mais</summary><div class="miolo" id="tMais"></div></details></div>'));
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
    box.append(node('<div class="card"><div id="gStats"></div><p id="gGhost" style="text-align:center;font-weight:800"></p><p class="note" id="gSignal"></p><details class="fold maisR"><summary>Mapa e mais</summary><div class="miolo"><div id="gMais"></div><div id="gMap"></div></div></details></div>'));
    box.append(button(g.paused?"▶ Continuar":"⏸ Pausar",()=>{Android.runPause(!g.paused);setTimeout(renderTreino,200)}),
      button("🏁 Finalizar",()=>{const x=gps();Android.runStop();self.Android?.keepOn?.(false);if(mem.get("plano5k")!=null){const i=mem.get("plano5k"),all=runPhases(planoDe(i)).reduce((a,p)=>a+p[0],0)*1000;mem.set("plano5k",null);if(x.ms>=all*.8&&(data.extra?.run5k||0)===i)planDone();else toast("Corrida curta demais para contar no plano.")}saveRun({tipo:"Rua",ms:x.ms,m:Math.round(x.m),kcal:Math.round(bodyKg()*x.m/1000),splits:x.splits,...(x.sobe||x.desce?{sobe:x.sobe,desce:x.desce}:{}),...(x.cadm?{cad:x.cadm}:{}),points:cleanPath(x.points)});ghostEnd(x);setTimeout(renderTreino,200)},"primary"));
    return;
  }
  const a=node('<div class="card"><h2>🛰️ Correr na rua</h2></div>');
  const gr=bestRun("Rua"),gt=bestRun("Esteira"),go=r=>{mem.set("plano5k",null);mem.set("saida",null);mem.set("fantasma",r&&ghostOf(r));Android.runPlan?.("[]");Android.ghost?.(JSON.stringify(r?[...Array(Math.floor(r.m/1000))].map((_,i)=>Math.round(timeAt(ghostOf(r),(i+1)*1000))):[]));Android.runStart();setTimeout(renderTreino,600)};
  if(self.Android?.runStart)a.append(button("▶ Iniciar com GPS",()=>go(null),"primary wide"),...(gr?[button(`👻 Contra meu melhor<small>${kmTxt(gr.m)} km · ${pace(gr.ms,gr.m)}</small>`,()=>go(gr),"plan wide")]:[]),node('<p class="note">Continua gravando com a tela apagada. Espere o sinal do GPS antes de sair.</p>'));
  else a.append(node('<p class="note">O GPS precisa do app Android novo (APK).</p>'));
  const b=node('<div class="card"><h2>🏃 Correr na esteira</h2><div style="display:grid;gap:8px"></div></div>');
  const begin=(int,gh)=>{mem.set("fantasma",gh?ghostOf(gh):null);mem.set("esteira",{kmh:int?int.fast:6,incl:1,ms:0,m:0,kcal:0,at:Date.now(),paused:false,int});self.Android?.keepOn?.(true);renderTreino()};
  b.lastChild.append(button("▶ Livre",()=>begin(null),"primary"),button("⏱️ Intervalado",()=>form("Intervalado",[["fast","Velocidade forte (km/h)","number",11],["on","Segundos forte","number",60],["slow","Velocidade leve (km/h)","number",6],["off","Segundos leve","number",90],["reps","Repetições","number",8]],
    v=>begin({fast:num(v.fast),slow:num(v.slow),on:Math.max(5,num(v.on)),off:Math.max(5,num(v.off)),reps:Math.max(1,Math.round(num(v.reps))),t:0,n:1,run:true}))));
  if(gt)b.lastChild.append(button(`👻 Contra meu melhor<small>${kmTxt(gt.m)} km · ${pace(gt.ms,gt.m)}</small>`,()=>begin(null,gt),"plan"));
  if(self.Android?.runVoice){const v=button("",()=>{Android.runVoice(!Android.runVoiceOn());lab()},"wide"),lab=()=>{v.textContent=Android.runVoiceOn()?"🔊 Voz a cada km: ligada":"🔇 Voz a cada km: desligada"};v.style.marginTop="8px";lab();a.append(v)}
  box.append(a,b,plan5k());if(self.kmCard)box.append(kmCard());self.runCards?.(box);
}
function historico(box){
  const x=tr(),since=new Date();since.setDate(since.getDate()-6);const k=iso(since);
  const logs=x.logs.filter(l=>l.d>=k),runs=x.runs.filter(r=>r.d>=k);
  const vol=logs.flatMap(l=>l.ex.flatMap(e=>e.sets)).reduce((s,a)=>s+a.kg*a.reps,0);
  box.append(node(`<div class="card"><h2>Últimos 7 dias</h2>${stats([[logs.length,"treinos"],[Math.round(vol).toLocaleString("pt-BR"),"kg levantados"],[kgFmt(Math.round(runs.reduce((s,r)=>s+r.m,0)/100)/10),"km corridos"]])}</div>`));
  const map=bodyMap();box.append(evolutionCard(),map);if(self.muscleCard){const d=node("<details class=\"tabela\"><summary>Ver séries por músculo</summary></details>"),m=muscleCard();m.className="";m.querySelector("h2").remove();d.append(m);map.append(d)}
  const mt=mapaTudo();if(mt)box.append(mt);box.append(node('<h2 style="margin:8px 4px 0">Treinos e corridas</h2>'));
  const all=[...x.logs.map((l,i)=>({d:l.d,i,key:"logs",t:l.name,s:`${l.min} min · ${l.ex.length} exercícios`,more:l.ex.map(e=>`${exName(e.id)}: ${e.sets.map(a=>a.kg+"×"+a.reps).join(", ")}`)})),
    ...x.runs.map((r,i)=>({d:r.d,i,key:"runs",t:r.tipo==="Rua"?"Corrida na rua":"Esteira",s:`${kmTxt(r.m)} km · ${clock(r.ms)} · ${pace(r.ms,r.m)} · ${r.kcal} kcal`,more:[...(r.splits||[]).map((ms,n)=>`km ${n+1}: ${clock(ms)}`),sobeTxt(r),r.cad?`🦶 ${r.cad} passos por minuto. ${cadFrase(r.cad)}`:"",...(self.zoneText?[zoneText(r)]:[])].filter(Boolean),points:r.points,run:r}))].sort((a,b)=>b.d.localeCompare(a.d)||b.i-a.i);
  if(!all.length)box.append(node('<p class="note semNada">Nenhum treino ainda.</p>'));
  for(const it of all.slice(0,logShow)){
    const c=node(`<details class="fold"><summary><span>${br(it.d)} · ${esc(it.t)}<small>${esc(it.s)}</small></span></summary><div class="card">${it.points?.length>1?`<div class="rmapa"></div>`:""}${it.more.map(m=>`<p class="note" style="text-align:left">${esc(m)}</p>`).join("")}</div></details>`);
    if(it.points?.length>1)c.addEventListener("toggle",()=>{const m=c.querySelector(".rmapa");if(c.open&&m&&!m.firstChild)m.append(corridaMapa(it.run))});
    if(it.run)c.lastChild.append(button("📤 Imagem para postar",()=>postar(it.run),"primary"));if(it.key)c.lastChild.append(button("Apagar",()=>form("Apagar este treino?",[],()=>{const y=tr();y[it.key].splice(it.i,1);saveTr(y);renderTreino()},"Apagar")));
    box.append(c);
  }
  if(all.length>logShow)box.append(button(`Ver mais ${Math.min(20,all.length-logShow)}`,()=>{logShow+=20;renderTreino()},"wide"));
}
let logShow=6;
function renderTreino(){
  const box=$("treinoBody");if(!box)return;
  if(box.contains(document.activeElement)&&document.activeElement.tagName==="INPUT")return;
  box.replaceChildren();({musc:musculacao,run:corrida,log:historico})[sub](box);
  for(const b of $("treinoTabs").children)b.className=b.dataset.s===sub?"primary":"";
  liveTick();
}
const giga=(m,ms,p)=>`<div class="giga"><div><b>${(Math.floor(m/10)/100).toFixed(2).replace(".",",")}</b><small>km</small></div><div><b>${clock(ms)}</b><small>tempo</small></div><div><b>${p.replace(" /km","")}</b><small>ritmo por km</small></div></div>`;
function liveTick(){
  if($("v-treino").hidden)return;
  const s=session();
  if(s&&$("sClock")){$("sClock").textContent=clock(Date.now()-s.start);const r=Math.ceil((restEnd-Date.now())/1000);
    self.trainTick?.(s,r>0);const rc=$("restCard");if(rc){rc.hidden=!(r>0);$("sRest").textContent=r>0?clock(r*1000):"";rc.querySelector(".bar i").style.width=Math.min(100,r/restFull*100)+"%"}if(restEnd&&r<=0){restEnd=0;vib([400,150,400]);toast("Descanso acabou. Próxima série!")}}
  if(tread()&&$("tStats")){const t=treadTick(tread());mem.set("esteira",t);
    $("tMais").innerHTML=stats([[Math.round(t.kcal),"kcal"]]);$("tStats").innerHTML=giga(t.m,t.ms,pace(t.ms,t.m))+(t.int?`<p class="note">${t.int.run?"🔥 FORTE":"🚶 leve"} · ${Math.ceil((t.int.run?t.int.on:t.int.off)-t.int.t/1000)} s · ${t.int.n} de ${t.int.reps}</p>`:"")+(mem.get("fantasma")?`<p style="text-align:center;font-weight:800">${ghostLine(t.ms,t.m)}</p>`:"")}
  const g=$("gStats")&&gps();
  if(g){$("gStats").innerHTML=giga(g.m,g.ms,paceNow(g));$("gMais").innerHTML=stats([[pace(g.ms,g.m).replace(" /km",""),"ritmo médio"]])+(sobeTxt(g)?`<p class="note">${sobeTxt(g)}</p>`:"");
    $("gGhost").textContent=ghostLine(g.ms,g.m);
    $("gSignal").textContent=(g.fase?`${g.fase} · ${clock(g.falta*1000)} · `:"")+(g.paused?"Pausado":g.auto?"⏸ Pausa automática: você parou":g.acc<0?"Procurando o GPS… Espere antes de sair.":g.acc>25?`🔴 Sinal fraco (±${g.acc} m). Vá para um lugar aberto.`:g.acc>12?`🟡 Sinal médio (±${g.acc} m)`:`🟢 Sinal bom (±${g.acc} m)`);
    if($("gMap").dataset.n!=g.points.length){$("gMap").dataset.n=g.points.length;$("gMap").innerHTML=route(g.points)}}
}
function wireTreino(){
  for(const[id,label]of[["musc","🏋️ Musculação"],["run","🏃 Corrida"],["log","📒 Histórico"]]){const b=button(label,()=>{sub=id;renderTreino()});b.dataset.s=id;$("treinoTabs").append(b)}
  if(tread())sub="run";if(gps()?.on)sub="run";
  setInterval(liveTick,1000);
}
