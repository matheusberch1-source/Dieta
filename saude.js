/* ---------- treino, comida e progresso da versão 24 ---------- */
/* anilhas: o que pôr de cada lado, da maior para a menor */
const DISCS=[[25,"#d9484d",96],[20,"#3f7fd6",90],[15,"#e8b62c",80],[10,"#3f9a4e",70],[5,"#e9edf0",56],[2.5,"#30363b",46],[1.25,"#8f979d",38]];
function loadBar(kg,bar=20,have=DISCS.map(d=>d[0])){
  let side=(kg-bar)/2;const out=[];if(side<0)return{out,rest:0,low:true};
  for(const d of[...have].sort((a,b)=>b-a))while(side>=d-1e-6){out.push(d);side-=d}
  return{out,rest:Math.round(side*200)/100,low:false};
}
const kgText=n=>String(Math.round(n*100)/100).replace(".",",");
function platesBox(kg){
  const x=xt(),cfg={bar:20,have:DISCS.map(d=>d[0]),...x.anilhas};let v=kg>0?kg:60;const a=dialog("Conta das anilhas",'<label>Peso total, com a barra (kg)<input id="anKg" type="number" inputmode="decimal" min="0" step="0.5"></label><div id="anBar"></div><p id="anTxt" style="text-align:center"></p><small class="note">Barra</small><div class="chips" id="anB"></div><small class="note">Anilhas que a sua academia tem</small><div class="chips" id="anH"></div>');$("anKg").value=v;
  const keep=()=>saveXt(y=>{y.anilhas={bar:cfg.bar,have:cfg.have}});
  const draw=()=>{const r=loadBar(v,cfg.bar,cfg.have),count=[...new Set(r.out)].map(d=>`${r.out.filter(q=>q===d).length}× ${kgText(d)}`);
    $("anBar").innerHTML=`<div class="barra"><s></s><b></b>${r.out.map(d=>{const q=DISCS.find(z=>z[0]===d);return`<i style="height:${q[2]}px;background:${q[1]};color:${d===5||d===15||d===1.25?"#111":"#fff"}">${kgText(d)}</i>`}).join("")}<s class="pt"></s></div>`;
    $("anTxt").innerHTML=r.low?`Menos que a barra (${kgText(cfg.bar)} kg).`:r.out.length?`<b>De cada lado: ${count.join(" + ")}</b>${r.rest?`<br>⚠️ Com estas anilhas dá ${kgText(v-r.rest)} kg. Faltam ${kgText(r.rest)} kg.`:""}`:r.rest?`⚠️ Com estas anilhas dá só a barra. Faltam ${kgText(r.rest)} kg.`:"Só a barra.";
    $("anB").replaceChildren(...[20,15,10,8].map(b=>button(b+" kg",()=>{cfg.bar=b;keep();draw()},b===cfg.bar?"primary":"")));
    $("anH").replaceChildren(...DISCS.map(([d])=>button(kgText(d),()=>{cfg.have=cfg.have.includes(d)?cfg.have.filter(q=>q!==d):[...cfg.have,d];keep();draw()},cfg.have.includes(d)?"primary":"")))};
  $("anKg").oninput=()=>{v=num($("anKg").value);draw()};draw();a.closeBtn();
}
function usesBar(id){return/^Barra/.test(exById(id)?.[3]||"")}

/* séries por músculo na semana. Supino, paralela, remada e puxada contam meia série no braço */
const PART={"Dorsais":"Costas","Trapézio":"Costas","Antebraço":"Bíceps"},MAIN=["Peito","Costas","Ombros","Bíceps","Tríceps","Quadríceps","Posterior de coxa","Glúteos","Panturrilha","Abdômen"];
function muscleSets(from=dayAt(-6),to=todayK()){
  const n=Object.fromEntries(MAIN.map(m=>[m,0])),add=(m,v)=>{if(m in n)n[m]+=v};
  for(const l of tr().logs)if(l.d>=from&&l.d<=to)for(const e of l.ex){const x=exById(e.id);if(!x)continue;const s=e.sets.length,m=PART[x[2]]||x[2];add(m,s);if(m==="Peito"&&!/Fly|Crossover|Butterfly/i.test(x[0]))add("Tríceps",s/2);if(m==="Costas"&&/Row|Pull|Chin/i.test(x[0]))add("Bíceps",s/2);if(m==="Quadríceps"&&/Squat|Lunge|Press/i.test(x[0]))add("Glúteos",s/2);if(/Deadlift/i.test(x[0])&&m!=="Glúteos")add("Glúteos",s/2)}
  return n;
}
const setLevel=n=>n>20?["muito","--red"]:n>=10?["ótimo","--leaf"]:n>=5?["bom","--brand"]:n>0?["pouco","--blue"]:["nada","--line"];
function muscleCard(){
  const n=muscleSets(),l=Object.entries(n).sort((a,b)=>b[1]-a[1]),low=l.filter(x=>x[1]<5).map(x=>x[0].toLowerCase()),hi=l.filter(x=>x[1]>20).map(x=>x[0].toLowerCase());
  return node(`<div class="card" id="porMusculo"><h2>💪 Séries por músculo (7 dias)</h2>${l.map(([m,v])=>{const[t,c]=setLevel(v);return rowbar(m,v/20*100,`${kgText(v)} · ${t}`,c)}).join("")}<p class="note">${hi.length?`Muito volume em ${hi.join(" e ")}: tire algumas séries. `:""}${l.every(x=>!x[1])?"Registre um treino para ver aqui.":low.length?`Faltou: ${low.slice(0,3).join(", ")}.`:"Tudo equilibrado."} Referência comum: 10 a 20 séries por músculo na semana. Exercícios compostos contam meia série para o músculo que ajuda.</p></div>`);
}

/* renovar: a cada 8 semanas sugere trocar os exercícios de apoio, mantendo os principais */
self.plansNow=()=>{const t=xt().troca||{};return PLANS.map(([d,n,ids])=>[d,n,ids.map(([id,r])=>[t[id]||id,r])])};
const weeksOnPlan=()=>{if(xt().plano12)return 0;const first=xt().renov||tr().logs[0]?.d;return first?Math.floor((Date.parse(todayK())-Date.parse(first))/6048e5):0};
/* trocas do mesmo movimento, para o treino continuar completo */
const SWAPS={"Wide-Grip_Lat_Pulldown":["Close-Grip_Front_Lat_Pulldown","Pullups"],"Romanian_Deadlift":["Stiff-Legged_Barbell_Deadlift"],"Dumbbell_Shoulder_Press":["Arnold_Dumbbell_Press","Barbell_Shoulder_Press"],"Triceps_Pushdown":["Triceps_Pushdown_-_Rope_Attachment","Bench_Dips"],"Barbell_Curl":["EZ-Bar_Curl","Preacher_Curl"],"Incline_Dumbbell_Press":["Barbell_Incline_Bench_Press_-_Medium_Grip","Dumbbell_Bench_Press"],"Seated_Cable_Rows":["One-Arm_Dumbbell_Row","T-Bar_Row_with_Handle"],"Lying_Leg_Curls":["Seated_Leg_Curl"],"Side_Lateral_Raise":["Front_Dumbbell_Raise"],"Hammer_Curls":["Incline_Dumbbell_Curl","Concentration_Curls"],"Cable_Crunch":["Hanging_Leg_Raise","Crunches"],"Dumbbell_Lunges":["Barbell_Lunge","Goblet_Squat"],"Butterfly":["Cable_Crossover","Dumbbell_Flyes"],"Face_Pull":["Reverse_Flyes"],"Lying_Triceps_Press":["Standing_Dumbbell_Triceps_Extension","Close-Grip_Barbell_Bench_Press"],"Standing_Calf_Raises":["Seated_Calf_Raise"]};
function renewIdeas(){
  /* 3 por dia, começando pelos que estão há mais tempo sem mudar */
  const t=xt().troca||{};return PLANS.flatMap((p,d)=>p[2].map(x=>x[0]).filter(b=>SWAPS[b]).map(base=>{const all=[base,...SWAPS[base]],from=t[base]||base;return{d,base,from,to:all[(all.indexOf(from)+1)%all.length]}}).sort((a,b)=>(a.from!==a.base)-(b.from!==b.base)).slice(0,3));
}
function renewBox(){
  const l=renewIdeas(),a=dialog("Renovar o treino",`<p class="note">Os exercícios principais ficam, para você continuar subindo carga. Marque o que quer trocar.</p>${l.map((o,i)=>`<label class="row" style="gap:10px;font-weight:600"><input type="checkbox" data-r="${i}" checked style="width:24px;height:24px;flex:none"><span>${esc(PLANS[o.d][1].split(" · ")[1]||PLANS[o.d][1])}: ${esc(exName(o.from))} → <b>${esc(exName(o.to))}</b></span></label>`).join("")||"<p>Não achei trocas novas agora.</p>"}`);
  if(l.length)a.append(button("Trocar os marcados",()=>{const pick=l.filter((_,i)=>document.querySelector(`[data-r="${i}"]`).checked);if(!pick.length)return toast("Marque pelo menos um.");const old=xt().troca||{};saveXt(x=>{x.troca={...x.troca};for(const o of pick)x.troca[o.base]=o.to;x.renov=todayK()});$("dlg").close();renderTreino();toast(`${pick.length} exercício(s) novos no treino.`,()=>{saveXt(x=>{x.troca=old});renderTreino()})},"primary"));
  if(Object.keys(xt().troca||{}).length)a.append(button("↩️ Voltar ao treino original",()=>{saveXt(x=>{x.troca={};x.renov=todayK()});$("dlg").close();renderTreino()}));
  a.append(button("Lembrar daqui a 8 semanas",()=>{saveXt(x=>{x.renov=todayK()});$("dlg").close();renderTreino()}));a.closeBtn();
}

/* pronto para treinar: sono, dor e treinos recentes. É uma conta simples, não um exame */
function readyScore(){
  const x=xt(),k=todayK(),h=x.sleep[k],pain=x.corpo?.d===k?x.corpo.v:null,logs=tr().logs.filter(l=>!l.leve),why=[];let s=100;
  if(h){const lost=h>=7?0:h>=6?12:h>=5?25:38;s-=lost;why.push([lost?"😴":"✅",`Dormiu ${kgText(h)} h`])}else why.push(["❔","Sono não registrado"]);
  if(pain!=null){s-=[0,14,45][pain];why.push([pain?"🩹":"✅",["Sem dor hoje","Dor leve hoje","Dor forte hoje"][pain]])}
  const last=logs.at(-1),gap=last?Math.round((Date.parse(k)-Date.parse(last.d))/864e5):null,trains=new Set([...logs,...tr().runs].filter(l=>l.d>=dayAt(-4)&&l.d<k).map(l=>l.d)).size,sets=last?last.ex.flatMap(e=>e.sets):[],hard=sets.length&&sets.filter(q=>q.e===3).length/sets.length>.5;
  if(gap===0){s-=25;why.push(["🏋️","Já treinou hoje"])}else if(gap===1){s-=hard?18:10;why.push(["🏋️",hard?"Treino pesado ontem":"Treinou ontem"])}else if(gap!=null)why.push(["✅",gap>10?`Parado há ${gap} dias: volte leve`:`${gap} dias de descanso da musculação`]);
  if(gap>10)s-=10;if(trains>=4){s-=12;why.push(["🔥","Treinou 4 dias seguidos"])}
  s=clamp(Math.round(s),5,100);const known=!!h+(pain!=null)+(gap!=null);
  return{s,why,known,tip:pain===2?"Hoje não force: descanse a parte que dói. Se continuar, procure um profissional.":s>=80?"Pode treinar normal e tentar subir carga.":s>=60?"Treine normal, sem buscar recorde.":s>=40?"Treine leve: tire 1 série de cada ou use menos carga.":"Melhor descansar ou só caminhar hoje."};
}
function readyCard(){
  const r=readyScore(),x=xt(),c=node(`<div class="card pronto"><div class="anel" style="--v:${r.known?r.s:0};--c:var(${r.s>=80?"--leaf":r.s>=60?"--brand":r.s>=40?"--orange":"--red"})"><b>${r.known?r.s:"?"}</b></div><div><h2>Pronto para treinar?</h2><p>${r.known?esc(r.tip):"Responda abaixo para eu calcular."}</p></div><p class="note" data-emoji>${r.why.map(w=>w[0]+" "+esc(w[1])).join(" · ")}</p><div class="chips"></div></div>`),b=c.lastChild;
  if(!x.sleep[todayK()])b.append(button("😴 Quanto dormi",askSleep));
  ["Sem dor","Dor leve","Dor forte"].forEach((t,i)=>b.append(button(t,()=>{saveXt(y=>{y.corpo={d:todayK(),v:i}});renderTreino()},x.corpo?.d===todayK()&&x.corpo.v===i?"primary":"")));return c;
}

/* meta de km do mês: o Zeca corre até a chegada */
const monthKm=(m=todayK().slice(0,7))=>tr().runs.filter(r=>r.d.startsWith(m)).reduce((s,r)=>s+r.m,0)/1000;
const askKm=()=>form("Meta de corrida do mês",[["k","Quantos km por mês?","number",xt().kmMeta||30]],v=>{const k=Math.round(num(v.k));if(k<1||k>1000)return toast("Coloque entre 1 e 1000 km.");saveXt(x=>{x.kmMeta=k});renderTreino()});
function kmCard(){
  const g=xt().kmMeta,c=node('<div class="card" id="kmMes"><h2>🏁 Meta de km do mês</h2></div>');if(!g){c.append(node('<p class="note">Escolha quantos km quer correr por mês.</p>'),button("Definir meta",askKm,"wide primary"));return c}
  const km=monthKm(),d=new Date(),days=new Date(d.getFullYear(),d.getMonth()+1,0).getDate()-d.getDate()+1,u=clamp(km/g),st=stage(myPet(streakInfo().best),false),t=el("div","trilha",`<u></u><u class="feito" style="width:${u*100}%"></u><span data-emoji>🏁</span>`);st.style.left=`calc(${u} * (100% - 104px))`;t.append(st);c.append(t);
  const p=st.querySelector(".pet").puppet;if(p){p.quiet=1;setTimeout(()=>p.play("correr",{quiet:true}),300)}
  c.append(node(`<p style="text-align:center;margin:6px 0"><b>${kmText(km)}</b> de ${g} km</p>`),node(`<p class="note">${km>=g?"Meta batida! 🎉":`Faltam ${kmText(g-km)} km em ${days} dia${days>1?"s":""}: cerca de ${kmText((g-km)/Math.max(1,days/7))} km por semana.`}</p>`),button("Mudar a meta",askKm,"wide"));return c;
}

/* corrigir falando: "troca o arroz por 200 gramas", "tira o ovo", "troca arroz por batata" */
const FIX=/^(troca|trocar|troque|muda|mudar|mude|corrige|corrigir|corrija|ajusta|ajuste|tira|tirar|tire|remove|remova|apaga|apagar|apague|exclui|exclua)\b/;
function findItem(items,name){const w=norm(name).replace(/\b(o|a|os|as|do|da|dos|das|de|meu|minha)\b/g," ").split(/\W+/).filter(Boolean).map(q=>q.length>3?q.replace(/s$/,""):q);if(!w.length)return null;return items.findLast(i=>{const n=" "+norm(i.n).replace(/\W+/g," ");return w.every(q=>n.includes(" "+q))})||null}
function parseFix(text,items){
  const t=norm(text).replace(/[.!?]+$/,"").trim();if(!FIX.test(t))return null;const body=t.replace(FIX,"").trim();
  if(/^(tir|remov|apag|exclu)/.test(t)){const it=findItem(items,body);return it?{op:"tira",it}:{op:"nada",name:body}}
  const m=body.match(/^(.+?)\s+(?:por|para|pra)\s+(.+)$/);if(!m)return{op:"nada",name:body};const it=findItem(items,m[1]);if(!it)return{op:"nada",name:m[1]};
  const q=m[2].match(/^(\d+(?:[.,]\d+)?)\s*(g|gramas?|ml|kg|quilos?)?$/);if(q){const n=+q[1].replace(",","."),kg=/^(kg|quilo)/.test(q[2]||""),u=UNITS[norm(it.n).split(/\W/)[0]];return{op:"peso",it,g:kg?n*1000:!q[2]&&n<=10&&u?n*u[0]:n}}
  return{op:"troca",it,by:m[2]};
}
const reweigh=(i,g)=>{const f=i.g?g/i.g:1;return{...i,g:Math.round(g),k:Math.round(i.k*f),p:r1(i.p*f),c:r1(i.c*f),l:r1(i.l*f),...nut(i,f)}};
function applyFix(text,key=todayK()){
  const d=day(key),r=parseFix(text,d.items);if(!r)return false;if(r.op==="nada"){msg(`Não achei "${r.name}" no que você comeu hoje.`);return true}
  const back=JSON.parse(JSON.stringify(d.items)),undo=()=>{const y=day(key);y.items=back;save(key,y)},put=(list,t)=>{const y=day(key);y.items=y.items.flatMap(i=>i.id===r.it.id?list:[i]);save(key,y);toast(t,undo);$("text").value="";msg("Corrigido.")};
  if(r.op==="tira")put([],"Tirei: "+r.it.n);
  else if(r.op==="peso"){if(!r.g||r.g>5000){msg("Não entendi o peso.");return true}if(!r.it.g){msg("Esse item não tem peso. Toque nele para editar.");return true}put([reweigh(r.it,r.g)],`${r.it.n}: agora ${Math.round(r.g)} g`)}
  else{const has=/^\d|^(um|uma|dois|duas|tres|quatro|cinco|seis)\b/.test(r.by),n=parseLocal(r.by).out;if(!n.length){msg(`Não achei "${r.by}" na tabela.`);return true}const l=(has||!r.it.g?n:n.map(i=>{const f=search(i.n,1)[0];return f?scale(f,r.it.g):i})).map((i,j)=>({...i,id:j?uid():r.it.id,g:Math.round(i.g),k:Math.round(i.k),p:r1(i.p),c:r1(i.c),l:r1(i.l),t:r.it.t,meal:r.it.meal}));put(l,`Troquei ${r.it.n} por ${l.map(i=>`${i.n} (${i.g} g)`).join(", ")}`)}
  return true;
}

/* simular: mostra o dia com a comida, sem registrar */
const SIM=/^e se\b/;
async function simulate(text){
  const t=String(text||"").replace(/^\s*e se\s+(eu\s+)?(comer|comesse|tomar|tomasse|beber|bebesse)?\s*/i,"").replace(/\?+\s*$/,"").trim();if(!t)return;let l=[];
  if(sample){const r=await ai("Simulando",`Você é um nutricionista brasileiro. Estime os alimentos deste texto, usando a tabela TACO e porções caseiras. Responda só JSON: [{"n":"nome","g":gramas totais,"k":kcal totais,"p":proteína g,"c":carboidrato g,"l":gordura g,"fi":fibra g,"na":sódio mg,"su":açúcar adicionado g}]. Texto: ${JSON.stringify(t)}`);if(!r)l=parseLocal(t).out;else l=(Array.isArray(r)?r:[]).filter(i=>i&&i.n)}else l=parseLocal(t).out;
  if(!l.length){if($("dlg").open)$("dlg").close();return msg("Não reconheci essa comida. Tente com o nome mais simples.")}
  const d=day(todayK()),g=goals(),s=f=>l.reduce((a,i)=>a+num(i[f]),0),k0=total(d,"k"),p0=total(d,"p"),k=k0+s("k"),p=p0+s("p"),line=(n,a,b,m,u,bad)=>`<div class="sim"><b>${n}</b><div class="bar"><i style="width:${Math.min(100,a/m*100)}%;background:var(--muted)"></i><i style="left:${Math.min(100,a/m*100)}%;width:${Math.max(0,Math.min(100,b/m*100)-Math.min(100,a/m*100))}%;background:var(${bad&&b>m?"--red":"--leaf"})"></i></div><small>${pt(a)} → <b>${pt(b)}</b> de ${pt(m)} ${u}</small></div>`;
  const a=dialog("E se você comer?",`<p>${l.map(i=>`${esc(i.n)}${num(i.g)?` (${Math.round(i.g)} g)`:""}`).join(", ")}: <b>${pt(s("k"))} kcal · ${pt(s("p"))} g de proteína</b></p>${line("Calorias",k0,k,g.k,"kcal",1)}${line("Proteína",p0,p,g.p,"g")}<p>${k<=g.k?`✅ Cabe. Ainda sobram ${pt(g.k-k)} kcal hoje.`:`⚠️ Passa ${pt(k-g.k)} kcal da meta.${k0<g.k&&s("k")?` Para caber, coma cerca de ${Math.floor((g.k-k0)/s("k")*100)}% disso.`:""}`}</p><p class="note">Nada foi registrado.</p>`);
  a.append(button("Vou comer: registrar",()=>{$("dlg").close();confirmItems(l.map(i=>({...i,meal:$("meal").value})))},"primary"));a.closeBtn();$("text").value="";
}
function askSim(){const go=v=>simulate(v),a=dialog("E se eu comer…?",'<input id="simT" placeholder="Ex.: 3 fatias de pizza" autocomplete="off"><p class="note">Só para ver. Nada é registrado.</p>');a.append(button("Ver como fica",()=>{const v=$("simT").value;if(!v.trim())return toast("Escreva a comida.");$("dlg").close();go(v)},"primary"));if(self.Android)a.append(button("🎤 Falar",()=>{$("dlg").close();self.speechTo=go;if(!native("listen","E se eu comer…"))native("speak")}));a.closeBtn();$("simT").focus()}
/* o campo e o microfone de sempre entendem os dois casos */
const understandBase=understand;
understand=async function(text,q){const t=norm(String(text||"")).trim();if(!q&&ready&&!busy){if(SIM.test(t))return simulate(text);if(FIX.test(t)&&applyFix(text))return}return understandBase(text,q)};

/* nota do prato: proteína, fibra e sódio por refeição */
function mealScore(items){
  const s=f=>items.reduce((a,i)=>a+num(i[f]),0),k=s("k"),p=s("p");if(k<150)return null;
  const has=f=>items.filter(i=>i[f]!=null).reduce((a,i)=>a+i.k,0)>=k*.7,fi=has("fi")?s("fi"):null,na=has("na")?s("na"):null,parts=[clamp(p*4/k/.28)];if(fi!=null)parts.push(clamp(fi/k*1000/13));if(na!=null)parts.push(clamp(1-(na/k-1)/1.6));
  const n=Math.round(parts.reduce((a,b)=>a+b,0)/parts.length*100)/10,low=parts.indexOf(Math.min(...parts)),kind=["p",...(fi!=null?["fi"]:[]),...(na!=null?["na"]:[])][low];
  return{n,p:Math.round(p),fi,na,tip:n>=8.5?"Prato muito bom. Continue assim.":{p:"Faltou proteína: some frango, ovo, peixe, iogurte ou whey.",fi:"Faltou fibra: some salada, feijão, legumes ou uma fruta com casca.",na:"Muito sódio: diminua embutido, molho pronto e queijo salgado."}[kind]};
}
function scoreBox(title,list){const r=mealScore(list),row=(n,v)=>`<p style="margin:6px 0"><b>${n}:</b> ${v}</p>`,a=dialog(`${title}: nota ${kgText(r.n)}`,`${row("Proteína",r.p+" g")}${row("Fibra",r.fi==null?"sem dado suficiente":kgText(r1(r.fi))+" g")}${row("Sódio",r.na==null?"sem dado suficiente":pt(r.na)+" mg")}<p>💡 ${r.tip}</p><p class="note">A nota olha proteína, fibra e sódio em relação às calorias. O que não tem dado fica fora da conta.</p>`);a.closeBtn()}
self.mealGrade=(c,title,list)=>{const r=mealScore(list);if(!r)return;const b=button(`Nota ${kgText(r.n)}`,()=>scoreBox(title.replace(/^\S+ /,""),list),"notap");b.style.setProperty("--c",`var(${r.n>=7?"--leaf":r.n>=5?"--brand":"--orange"})`);c.querySelector("h2").append(b)};

/* resumo de domingo: o Zeca conta a semana e escolhe o foco da próxima */
function weekFacts(end=todayK()){
  const keys=[...Array(7)].map((_,i)=>iso(new Date(Date.parse(end+"T12:00:00")-(6-i)*864e5))),ds=keys.map(k=>({k,...day(k)})),eat_=ds.filter(d=>d.items.length),g=goals(),t=tr(),avg=f=>eat_.length?eat_.reduce((s,d)=>s+total(d,f),0)/eat_.length:0,nights=keys.map(k=>xt().sleep[k]).filter(Boolean);
  return{keys,dias:eat_.length,k:avg("k"),p:avg("p"),prot:eat_.filter(d=>total(d,"p")>=g.p*.9).length,agua:ds.filter(d=>d.water>=goals(d.k).w).length,treinos:t.logs.filter(l=>keys.includes(l.d)).length,km:t.runs.filter(r=>keys.includes(r.d)).reduce((s,r)=>s+r.m,0)/1000,sono:nights.length?nights.reduce((a,b)=>a+b,0)/nights.length:null,g};
}
function weekStory(f=weekFacts()){
  const s=[],P=n=>`${n} ${n===1?"dia":"dias"}`;s.push(["oi",`Oi! Vamos ver a sua semana. Você registrou ${P(f.dias)} de 7.`]);
  if(f.dias)s.push([f.prot>=5?"orgulho":"queixo",`Média de ${pt(f.k)} kcal e ${pt(f.p)} g de proteína. A proteína fechou em ${P(f.prot)}.`]);
  s.push([f.treinos>=3?"rosca":"olha",f.treinos||f.km?`${f.treinos} ${f.treinos===1?"treino":"treinos"} de musculação${f.km?` e ${kmText(f.km)} km de corrida`:""}.`:"Nenhum treino registrado nesta semana."]);
  s.push([f.agua>=4?"beber":"olha",`Meta de água batida em ${P(f.agua)}.${f.sono?` Sono médio: ${kgText(r1(f.sono))} h.`:""}`]);
  const focus=f.dias<5?["Registrar todo dia","Anote pelo menos 3 refeições por dia. Sem isso, as contas não ajudam."]:f.treinos<3?["Completar os 3 treinos","Marque segunda, quarta e sexta e proteja esse horário."]:f.prot<5?["Fechar a proteína",`Faltam em média ${pt(Math.max(5,f.g.p-f.p))} g por dia. Uma porção a mais no café ou no lanche resolve.`]:f.agua<5?["Beber mais água","Deixe uma garrafa cheia à vista e beba um copo a cada refeição."]:f.sono&&f.sono<7?["Dormir mais","Tente deitar 30 minutos mais cedo."]:["Manter o ritmo","Foi uma semana ótima. Repita e tente subir uma carga."];
  s.push(["professor",`Foco da próxima semana: ${focus[0].toLowerCase()}. ${focus[1]}`]);s.focus=focus[0];return s;
}
function weekBox(){
  const o=fullLayer("semana_","Resumo da semana"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,t=el("p","fala"),dots=el("div","pontos"),g=el("div","grid2"),l=weekStory();let i=0;o.append(st,t,dots,g);wear();touchPet(st,{full:1});
  const step=()=>{const[a,s]=l[i];t.textContent=s;dots.innerHTML=l.map((_,j)=>`<i class="${j===i?"on":""}"></i>`).join("");p.play(ZECA.some(z=>z.id===a)?a:"oi");self.Android?.hush?.();speakOut(s);g.replaceChildren(button("Voltar",()=>i?(i--,step()):closeLayer(o)),button(i===l.length-1?"Combinado!":"Próximo",()=>{if(i<l.length-1){i++;return step()}saveXt(x=>{x.foco={d:todayK(),t:l.focus};x.resumo=weekKey()});closeLayer(o);sfx("levelUp");toast("Foco da semana: "+l.focus)},"primary"))};step();
}
/* aparece no domingo e fica até segunda, se não foi visto */
const weekKey=()=>{const w=new Date(todayK()+"T12:00:00").getDay();return mondayOf(dayAt(w===1?-1:0))};
const weekDue=()=>{const w=new Date(todayK()+"T12:00:00").getDay();return(w===0&&nowMin()>=600||w===1)&&xt().resumo!==weekKey()&&Object.keys(data).some(k=>/^\d{4}-/.test(k)&&k<dayAt(-2))};

/* desafios de 30 dias: vale com 25 dias cumpridos */
const CHALL=[["agua","💧","Água","Bater a meta de água",d=>d.water>=goals(d.k).w,"golfinho","Golfinho"],["prot","🍗","Proteína","Fechar 90% da proteína",d=>total(d,"p")>=goals(d.k).p*.9,"leao","Juba de leão"],["passos","👟","Passos","Dar 8 mil passos",d=>d.steps>=8000,"raio","Raio nas costas"]],NEED=25;
function challenge(){
  const c=xt().desafio;if(!c)return null;const def=CHALL.find(q=>q[0]===c.id);if(!def)return null;const days=[...Array(30)].map((_,i)=>{const k=iso(new Date(Date.parse(c.ini+"T12:00:00")+i*864e5));return{k,ok:k<=todayK()&&!!def[4]({k,...day(k)}),past:k<todayK()}}),ok=days.filter(d=>d.ok).length,miss=days.filter(d=>d.past&&!d.ok).length;
  return{c,def,days,ok,miss,won:ok>=NEED,lost:miss>30-NEED};
}
function challengeCard(box){
  const q=challenge(),own=xt().own;box.replaceChildren();
  if(!q){box.append(el("p","note",`Escolha um. Em 30 dias, cumpra pelo menos ${NEED} e o ${esc(zName())} ganha um item que não está à venda, mais 30 bananas.`));for(const[id,e,n,t,,it,pn]of CHALL)box.append(button(`${e} ${n}<small>${t}. ${own.includes(it)?"Prêmio já ganho: vale as bananas":"Prêmio: "+pn}</small>`,()=>saveXt(x=>{x.desafio={id,ini:todayK()}}),"plan wide"));return}
  box.append(node(`<div><p><b>${q.def[1]} ${q.def[3]}</b><br>${q.ok} de ${NEED} dias cumpridos · pode falhar ${30-NEED}, falhou ${q.miss}</p><div class="trinta">${q.days.map((d,i)=>`<i class="${d.ok?"ok":d.past?"nao":d.k===todayK()?"hoje":""}" title="${br(d.k)}">${i+1}</i>`).join("")}</div></div>`));
  if(q.won)box.append(button("🎁 Receber o prêmio",()=>{let got=false;saveXt(x=>{if(!x.desafio)return;got=true;if(!x.own.includes(q.def[5]))x.own.push(q.def[5]);x.bonus+=30;delete x.desafio;x.desafios=(x.desafios||0)+1});if(!got)return;sfx("achievement");act(`Desafio completo! Ganhei: ${q.def[6]} e 30 bananas!`,"premio","festa");toast(`🏁 ${q.def[6]} liberado em Criar o macaco.`)},"primary wide"));
  else if(q.lost)box.append(el("p","note","Passou do limite de falhas. Tudo bem: recomece hoje."),button("Recomeçar",()=>saveXt(x=>{x.desafio={id:q.c.id,ini:todayK()}}),"primary wide"));
  if(!q.won)box.append(button("Desistir",()=>form("Desistir deste desafio?",[],()=>saveXt(x=>{delete x.desafio})),"wide"));
}
(()=>{const css=document.createElement("style");css.textContent=`
#anH,#anB{flex-wrap:wrap}.barra{display:flex;align-items:center;height:112px;margin:10px 0;overflow-x:auto}.barra s{flex:none;width:58px;height:12px;background:#9aa4ab;border-radius:6px 0 0 6px}.barra b{flex:none;width:9px;height:30px;background:#c4ccd1;border-radius:3px}.barra i{flex:none;display:grid;place-items:center;min-width:25px;margin-right:2px;border-radius:6px;font:800 11px Nunito,sans-serif;writing-mode:vertical-rl;border:1px solid #0004}.barra .pt{width:40px;border-radius:0 6px 6px 0}
.pronto{display:grid;grid-template-columns:86px 1fr;gap:6px 14px;align-items:center}.pronto h2,.pronto p{margin:0}.pronto .note,.pronto .chips{grid-column:1/-1;text-align:left}.anel{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(var(--card) 58%,transparent 59%),conic-gradient(var(--c) calc(var(--v)*1%),var(--line) 0)}.anel b{font-size:28px;font-weight:900}
.trilha{position:relative;height:118px;margin-top:4px}.trilha u{position:absolute;left:0;right:0;bottom:4px;height:12px;border-radius:8px;background:var(--line)}.trilha .feito{right:auto;background:var(--leaf)}.trilha span{position:absolute;right:0;bottom:16px;font-size:38px;line-height:1}.trilha .stage{position:absolute;bottom:8px;width:104px;margin:0}.trilha .stage>.scene,.trilha .mama,.trilha .z-extra{display:none}.trilha .stage>.pet{inset:0}
.sim{margin:10px 0}.sim .bar{position:relative;overflow:hidden}.sim .bar i{position:absolute;top:0;bottom:0;border-radius:0}.sim small{color:var(--muted)}
.meal h2{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.notap{margin-left:auto;padding:5px 11px;font-size:13px;border:2px solid var(--c);background:none;color:var(--fg);border-radius:14px}
#semana_{justify-content:center}#semana_ .stage{width:min(70vw,40vh)}#semana_ .fala{font-size:18px;max-width:420px;min-height:92px;display:grid;place-items:center}#semana_ .grid2{width:100%;max-width:420px;margin-top:auto}.pontos{display:flex;gap:8px}.pontos i{width:9px;height:9px;border-radius:50%;background:#0003}.pontos .on{background:#0b1511}
.trinta{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;margin:10px 0}.trinta i{aspect-ratio:1;display:grid;place-items:center;font:700 11px Nunito,sans-serif;border-radius:8px;background:var(--soft);color:var(--muted)}.trinta .ok{background:#2d831d;color:#fff}.trinta .nao{background:none;border:1px solid var(--line);text-decoration:line-through}.trinta .hoje{border:2px solid var(--brand);color:var(--fg)}
`;document.head.append(css)})();
