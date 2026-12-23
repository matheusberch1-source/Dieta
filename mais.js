/* ---------- versão 22: fila sem internet, fome, dias difíceis, voz na série, metas de carga, corrida, respiração, rotina, água, jogo, baú, festas, liga, temas, tour e perguntas ---------- */
(()=>{const css=document.createElement("style");css.textContent=`
#hungry{display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;align-items:center;margin-top:8px;font-size:13px;color:var(--muted)}#hungry button{font-size:13px;padding:8px 4px;color:var(--fg)}#hungry .primary{color:var(--ink)}
.rowbar{display:grid;grid-template-columns:84px 1fr 78px;gap:8px;align-items:center;font-size:13px;margin:6px 0}.rowbar .bar{margin:0;height:9px}.rowbar span:last-child{text-align:right;color:var(--muted)}
#zen,#jogo{position:fixed;inset:0;z-index:20;background:#0b1511fa;color:#e8f4ec;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center}
#zen .stage{width:min(280px,76vw)}#zen .big{font-size:38px;font-weight:900;color:#7dd666}#zen button,#jogo>button{width:100%;max-width:340px}
#jogo{background:linear-gradient(#123a5c,#1c5a3c 75%,#0f3a26);justify-content:space-between;touch-action:none;overflow:hidden;user-select:none}
#jogo .stage{position:absolute;left:0;bottom:90px;width:120px}#jogo .stage>.scene,#jogo .stage>.mama{display:none}#jogo>i{position:absolute;left:0;top:0;font-style:normal;font-size:38px;will-change:transform}
.buddy{display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:center}.buddy .stage{width:120px}.buddy .stage>.scene{display:none}
.anims{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}.anims button{font-size:13px;padding:9px 6px}
.themes{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.themes button{font-size:12px;padding:8px 2px}.themes i{display:block;height:26px;border-radius:8px;margin-bottom:5px}
#t-meta{position:relative}#t-meta .dot{position:absolute;top:8px;right:calc(50% - 26px);width:11px;height:11px;border-radius:50%;background:var(--red)}
#tour{position:fixed;inset:0;z-index:25}#tour .hole{position:absolute;border-radius:20px;box-shadow:0 0 0 9999px #000c;transition:all .3s;pointer-events:none}#tour .tip{position:absolute;left:14px;right:14px;max-width:452px;margin:auto;background:var(--card);border:1px solid var(--brand);border-radius:20px;padding:12px;display:grid;grid-template-columns:84px 1fr;gap:10px;align-items:center}#tour .stage{width:84px}#tour .stage>.scene{display:none}#tour .grid2{grid-column:1/-1}`;document.head.append(css)})();

const NEWS=["🌱 Horta, bichinho, viagens e truques novos para o Zeca","🛋️ Sala e piscina novas. Dá para mover os móveis e pintar paredes e piso","👨‍🍳 Cozinhe com ele receitas de verdade","🎮 Jogos novos: corrida com pulos, pênalti, quiz de comida e pescaria","🏋️ Treino: nota do dia, anilhas, séries por músculo, renovar exercícios e meta de km","🍽️ Diga \"troca o arroz por 200 gramas\" ou \"e se eu comer 3 fatias?\". Cada refeição ganhou nota","📅 Resumo de domingo e desafios de 30 dias","⏰ Com o APK novo: despertador, figurinhas e o seu Zeca no widget"];
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const novoApk=()=>!!self.Android?.lockState; // funções nativas do APK 15
const bedMin=()=>{const b=toMin(xt().cama||"23:00");return b<720?b+1440:b};
const nightNow=()=>{const m=nowMin();return m<720?m+1440:m};
const overlay=id=>{const o=el("div");o.id=id;document.body.append(o);return o};

/* ---- humor do Zeca pelo horário e pela fome ---- */
let modeAt=0,modeIs="normal",hungryFor="";
function calcMode(){
  hungryFor="";const m=nowMin();
  if(m<330||nightNow()>=bedMin()&&m>=720)return"sono"; // entre a hora de dormir e 5h30
  if(!ready)return"normal";
  const l=learned(),d=day(todayK()),due=[["cafe",480],["almoco",720],["janta",1200]].filter(([k,t])=>m>=(l[k]??t)+90).at(-1);
  if(due&&!d.items.some(i=>i.meal===due[0])&&Object.keys(data).some(k=>k<todayK()&&/^\d{4}-/.test(k))){hungryFor=due[0];return"fome"}
  return"normal";
}
self.zecaMode=p=>{if(p?.breath)return"quieto";if(Date.now()-modeAt>15000){modeAt=Date.now();modeIs=calcMode()}return modeIs};
self.zecaSays=()=>{const m=zecaMode();return m==="fome"?[`Minha barriga tá roncando… e o ${MEALS[hungryFor].replace(/^\S+ /,"").toLowerCase()}, o que foi?`]:m==="sono"?["Zzz… hora de dormir. Amanhã tem mais."]:[]};
self.sky=()=>{const m=nowMin(),e=t=>`<span data-emoji>${t}</span>`;
  return m<330||m>=1140?{id:"noite",bg:"radial-gradient(circle at 20% 30%,#fff 1px,transparent 2px),radial-gradient(circle at 60% 18%,#fff 1px,transparent 2px),radial-gradient(circle at 42% 55%,#cde 1px,transparent 2px),linear-gradient(#0b1440,#26356b)",html:e("🌙")}:m<480?{id:"aurora",bg:"linear-gradient(#f7a072,#fde2a8 70%,#6fae62 70%)",html:e("🌅")}:m<1020?{id:"dia",bg:"linear-gradient(#6cc7f5,#d3f0ff 72%,#6fbf5f 72%)",html:e("☀️")}:{id:"tarde",bg:"linear-gradient(#5b3a86,#ff8c61 68%,#3f6b45 68%)",html:e("🌇")}};

/* ---- datas especiais ---- */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,e=(32+2*(b%4)+2*Math.floor(c/4)-d-c%4)%7,f=d+e-7*Math.floor((a+11*d+22*e)/451)+114;return new Date(y,Math.floor(f/31)-1,f%31+1,12)}
function party_(k=todayK()){
  const md=k.slice(5),y=+k.slice(0,4),off=Math.round((new Date(k+"T12:00:00")-easter(y))/864e5);
  if(xt().niver===md)return{id:"niver",extra:"bolo",hat:"cartola",say:"Parabéns pra você! 🎂",anim:"parabens"};
  if(md>="12-30"||md==="01-01")return{id:"ano",extra:"festa",hat:"cartola",say:"Feliz ano novo! 🎉",anim:"fogos"};
  if(md>="12-08"&&md<="12-29"||md<="01-06")return{id:"natal",extra:"natal",neck:"cachecol",say:"Ho ho ho! Feliz Natal 🎄",anim:"natal"};
  if(off>=-51&&off<=-46)return{id:"carnaval",extra:"mascara",say:"É carnaval! Bora sambar 🎭",anim:"carnaval"};
  if(off>=-7&&off<=0)return{id:"pascoa",extra:"coelho",say:"Feliz Páscoa! Chocolate com moderação 🐰",anim:"guloso"};
  if(md>="06-10"&&md<="06-30")return{id:"junina",extra:"milho",hat:"palha",say:"Olha a cobra! É mentira 🌽",anim:"danca3"};
  if(md>="10-24"&&md<="10-31")return{id:"bruxas",extra:"abobora",say:"Doces ou… proteína? 🎃",anim:"susto"};
  return null;
}
self.festive=x=>{const f=party_();if(!f)return x;for(const k of["hat","neck"])if(f[k]&&!x[k])x[k]=f[k];x.extra=[f.extra,[110,850,230,0]];return x};

/* ---- fila sem internet ---- */
const box_=()=>new Promise((ok,no)=>{const r=indexedDB.open("cyberchomp",1);r.onupgradeneeded=()=>r.result.createObjectStore("fila",{keyPath:"id",autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function store(mode,f){const db=await box_();try{return await new Promise((ok,no)=>{const t=db.transaction("fila",mode),q=f(t.objectStore("fila"));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}}
const waiting=()=>store("readonly",s=>s.getAll()).catch(()=>[]);
self.queueLater=async o=>{try{await store("readwrite",s=>s.add({...o,day:todayK(),meal:$("meal").value,at:Date.now()}));msg("📶 Sem internet. Guardei e leio quando a conexão voltar.")}catch{msg("Sem internet, e não consegui guardar. Tente de novo mais tarde.")}queueCard()};
async function queueCard(){
  const l=await waiting(),b=$("queueBox");if(!b)return;b.hidden=!l.length;if(!l.length)return;
  const n=k=>l.filter(x=>x.kind===k).length;b.innerHTML=`<p style="margin:0 0 8px">📶 Na fila: ${[n("foto")&&n("foto")+" foto(s)",n("fala")&&n("fala")+" relato(s)"].filter(Boolean).join(" e ")}</p><div class="grid2"></div>`;
  b.lastChild.append(button("Ler agora",()=>drain(true),"primary"),button("Apagar fila",()=>form("Apagar o que está na fila?",[],async()=>{await store("readwrite",s=>s.clear());queueCard()})));
}
let draining=false;
async function drain(asked){
  if(draining||busy||!ready||!sample||$("dlg").open||document.hidden||$("party")||$("den"))return;
  const q=(await waiting())[0];if(!q||draining)return;draining=true;
  try{
    const r=q.kind==="foto"?await readPhoto(q.blob,q):await understand(q.text,q);
    if(r==="ok"){$("dlg").addEventListener("close",async()=>{await store("readwrite",s=>s.delete(q.id));queueCard();setTimeout(drain,600)},{once:true});if(q.day!==todayK())$("dlg").querySelector("h2")?.insertAdjacentText("beforeend"," · dia "+br(q.day))}
    else if(r==="vazio"){await store("readwrite",s=>s.delete(q.id));queueCard()}
    else if(asked&&r==="offline")msg("Ainda sem internet.");
    else if(r==="offline")msg("Tem coisa na fila esperando a internet voltar.");
  }finally{draining=false}
}

/* ---- fome antes de comer ---- */
function hungryRow(){
  const b=$("hungry");if(!b)return;const m=$("meal").value,now=(xt().fome||[]).find(f=>f.d===todayK()&&f.m===m)?.v;
  b.replaceChildren(el("span",null,"Antes de comer:"),...[["fome","Fome de verdade"],["vontade","Só vontade"]].map(([v,t])=>button(t,()=>{
    saveXt(x=>{x.fome=(x.fome||[]).filter(f=>!(f.d===todayK()&&f.m===m));if(now!==v)x.fome.push({d:todayK(),m,v});x.fome=x.fome.slice(-300)});
    if(v==="vontade"&&now!==v)toast("Tudo bem. Um copo d'água e 10 minutos ajudam a decidir.")},now===v?"primary":"")));
}
const rowbar=(l,p,t,c="--brand")=>`<div class="rowbar"><span>${l}</span><div class="bar"><i style="width:${Math.min(100,p)}%;background:var(${c})"></i></div><span>${t}</span></div>`;
function hungryCard(box){
  const f=xt().fome||[];if(f.length<6)return void(box.innerHTML=`<p class="note">Marque “fome” ou “vontade” antes de comer. Mostro o padrão com 6 marcações (tenho ${f.length}).</p>`);
  const pct=l=>Math.round(l.filter(x=>x.v==="vontade").length/l.length*100),by=Object.entries(MEALS).map(([k,t])=>[t.replace(/^\S+ /,""),f.filter(x=>x.m===k)]).filter(x=>x[1].length),top=by.filter(x=>x[1].length>=3).sort((a,b)=>pct(b[1])-pct(a[1]))[0];
  box.innerHTML=`<p>Em <b>${pct(f)}%</b> das vezes era vontade, não fome.</p>${by.map(([t,l])=>rowbar(t,pct(l),pct(l)+"% de "+l.length,"--orange")).join("")}<p class="note">${top&&pct(top[1])>=50?`Onde mais acontece: ${esc(top[0].toLowerCase())}.`:"Nenhuma refeição se destaca."}</p>`;
}

/* ---- dias mais difíceis ---- */
function hardDays(){
  const used=lastDays(57).slice(1).filter(d=>d.items.length&&total(d,"k")>=goals(d.key).k*.4),w=[...Array(7)].map(()=>[]);
  for(const d of used)w[new Date(d.key+"T12:00:00").getDay()].push(total(d,"k")>goals(d.key).k*1.05);
  const rows=w.map((l,i)=>({i,n:l.length,over:l.filter(Boolean).length})),worst=rows.filter(r=>r.n>=2&&r.over).sort((a,b)=>b.over/b.n-a.over/a.n)[0];
  const bad=used.filter(d=>total(d,"k")>goals(d.key).k*1.05),meals=Object.keys(MEALS).map(m=>[m,bad.length?mean(bad.map(d=>d.items.filter(i=>i.meal===m).reduce((s,i)=>s+i.k,0)-mealGoal(m,d.key))):0]).sort((a,b)=>b[1]-a[1])[0];
  const late=bad.flatMap(d=>d.items).filter(i=>i.t).map(i=>[new Date(i.t).getHours(),i.k]),night=late.filter(l=>l[0]>=21||l[0]<4).reduce((s,l)=>s+l[1],0),sum=late.reduce((s,l)=>s+l[1],0);
  return{used:used.length,rows,worst,bad:bad.length,meal:bad.length&&meals[1]>50?meals:null,night:sum?Math.round(night/sum*100):0};
}
function hardCard(box){
  const h=hardDays(),names=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
  if(h.used<10)return void(box.innerHTML=`<p class="note">Preciso de 10 dias registrados (tenho ${h.used}).</p>`);
  box.innerHTML=`<p>${h.worst?`Você passa mais da meta em: <b>${names[h.worst.i].toLowerCase()}</b> (${h.worst.over} de ${h.worst.n}).`:"Nenhum dia se destaca. Boa!"}</p>${[1,2,3,4,5,6,0].map(i=>{const r=h.rows[i];return rowbar(names[i],r.n?r.over/r.n*100:0,r.n?`${r.over} de ${r.n}`:"sem dados","--red")}).join("")}<p class="note">${h.meal?`Nos dias que passam, a refeição que mais pesa é ${esc(MEALS[h.meal[0]].replace(/^\S+ /,"").toLowerCase())} (+${pt(h.meal[1])} kcal).`:""}${h.night>=20?` ${h.night}% vem depois das 21h.`:""}</p>`;
}

/* ---- marcar série por voz ---- */
const UM={zero:0,um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,trezentos:300};
function digits(t){
  const out=[];let v=null,and=false;const flush=()=>{if(v!=null)out.push(String(v));if(and)out.push("e");v=null;and=false};
  for(const w of norm(t).replace(/(\d),(\d)/g,"$1.$2").replace(/(\d)(kg|x)/g,"$1 $2").replace(/x(\d)/g,"x $1").split(/[^a-z0-9.]+/).filter(Boolean)){
    const n=UM[w];
    if(n!=null){if(v!=null&&and&&n<(v%100?Math.min(10,v%10?0:10):100))v+=n;else{flush();v=n}and=false}
    else if(w==="e"&&v!=null)and=true;
    else if(/^mei[oa]$/.test(w)&&and&&v!=null){v+=.5;and=false}
    else if(/^mei[oa]$/.test(w)&&out.at(-1)==="e"&&!isNaN(out.at(-2))){out.pop();out.push(String(+out.pop()+.5))}
    else{flush();if(w==="e"&&!isNaN(out.at(-1)))out.push("e");else out.push(w)}
  }
  flush();return out.join(" ");
}
function parseSet(t){
  const s=digits(t).replace(/(\d+) (kg|quilos?|kilos?) e mei[oa]\b/,(_,a,b)=>+a+.5+" "+b),kg=s.match(/(\d+(?:\.\d+)?) (?:kg|kgs|quilos?|kilos?)\b/),rp=s.match(/(\d+) (?:repeticoes|repeticao|reps?|vezes)\b/),cross=s.match(/(\d+(?:\.\d+)?)(?: (?:kg|quilos?))? (?:x|por) (\d+)/);
  if(cross)return{kg:+cross[1],reps:+cross[2]};
  let k=kg&&+kg[1],r=rp&&+rp[1];const rest=(s.replace(kg?.[0]||"\0"," ").replace(rp?.[0]||"\0"," ").match(/\d+(?:\.\d+)?/g)||[]).map(Number);
  if(r==null&&rest.length)r=Math.round(rest.shift());if(k==null&&rest.length)k=rest.shift();
  if(r==null&&k==null)return/\b(feito|feita|pronto|ok|foi|terminei|marca)\b/.test(s)?{}:null;
  return{...(k!=null&&k<=600?{kg:k}:{}),...(r!=null&&r>0&&r<=100?{reps:r}:{})};
}
function voiceSet(text){
  const s=session();if(!s)return;const e=s.ex.find(x=>x.sets.some(q=>!q.ok));if(!e)return toast("Todas as séries já estão marcadas.");
  const p=parseSet(text);if(!p)return toast(`Ouvi “${text}”. Diga, por exemplo: dez com quarenta quilos.`);
  const st=e.sets.find(q=>!q.ok);Object.assign(st,p,{ok:true});mem.set("sessao",s);const sec=mem.get("descanso")||90;restEnd=Date.now()+sec*1000;self.Android?.rest?.(sec);renderTreino();buddyRest();
  toast(`✓ ${exName(e.id)}: ${st.reps} × ${num(st.kg)} kg`,()=>{const z=session(),q=z?.ex.find(x=>x.id===e.id)?.sets.findLast(q=>q.ok);if(q){q.ok=false;mem.set("sessao",z);renderTreino()}});speakOut(`${st.reps} com ${String(num(st.kg)).replace(".",",")} quilos. Marcado.`);
}

/* ---- Zeca treina junto ---- */
const exMove=id=>/Leg_Curl|Squat|Leg_Press|Lunge|Leg_Ext|Calf/i.test(id)?"agacha":/Crunch|Sit|Plank/i.test(id)?"along":/Curl/i.test(id)?"rosca":/Press|Bench|Push/i.test(id)?"supino":/Raise|Butterfly|Fly/i.test(id)?"polichinelo":/Row|Pull|Deadlift/i.test(id)?"peso":"musculo";
let buddyNext=0;
self.trainBuddy=s=>{
  const c=node('<div class="card buddy"></div>'),st=stage(myPet(streakInfo().best),false),r=el("div",null,'<b id="budT"></b>');st.onclick=()=>poke(st,"treino");
  if(self.Android)r.append(button("🎤 Marcar série falando",()=>{self.speechTo=voiceSet;if(!native("listen","Ex.: dez com quarenta quilos"))native("speak")},"primary wide"),el("small","note","“Dez com quarenta quilos” ou só “feito”."));
  c.append(st,r);buddyNext=0;return c;
};
self.buddyRest=()=>{const p=document.querySelector(".buddy .pet")?.puppet;if(p){p.play(p.pick("treino"));buddyNext=Date.now()+5000}};
self.trainTick=(s,rest)=>{
  const p=document.querySelector(".buddy .pet")?.puppet,t=$("budT");if(!p)return;const e=s.ex.find(x=>x.sets.some(q=>!q.ok));
  t.textContent=rest?"Descansa que eu também tô cansado":e?"Vamos juntos: "+exName(e.id):"Acabou! Pode finalizar 🎉";
  if(Date.now()<buddyNext)return;const l=rest?["suor","cansado","garrafa","suspiro"]:[e?exMove(e.id):"trofeu"],id=l[Math.floor(Math.random()*l.length)],z=ZECA.find(q=>q.id===id);p.play(z);buddyNext=Date.now()+z.ms+(rest?3500:1200);
};

/* ---- resumo do treino ---- */
const volume=l=>l.ex.flatMap(e=>e.sets).reduce((s,a)=>s+a.kg*a.reps,0);
self.workoutSummary=(l,was,records)=>{
  const v=volume(l),o=was&&volume(was),d=o?Math.round((v/o-1)*100):null,sets=l.ex.reduce((s,e)=>s+e.sets.length,0),up=was?l.ex.filter(e=>{const b=was.ex.find(x=>x.id===e.id);return b&&Math.max(...e.sets.map(s=>s.kg))>Math.max(...b.sets.map(s=>s.kg))}).map(e=>exName(e.id)):[];
  const a=dialog("Treino concluído 💪",`<div id="sumPet" style="display:grid;place-items:center"></div>${stats([[pt(v),"kg levantados"],[sets,"séries"],[l.min,"min"]])}<p>${d==null?"Primeira vez neste treino. Agora tenho com o que comparar.":d===0?"Mesmo volume da última vez.":`<b>${d>0?"+":""}${d}%</b> de volume comparado ao dia ${br(was.d)}.`}</p>${records.length?`<p>🏆 Recorde: ${esc(records.join(", "))}</p>`:""}${up.length?`<p class="note" style="text-align:left">Subiu a carga em: ${esc(up.join(", "))}</p>`:""}`);
  const st=stage(myPet(streakInfo().best),false);$("sumPet").append(st);setTimeout(()=>st.isConnected&&poke(st,records.length?"trofeu":"festa"),400);a.closeBtn();sound("festa");
};

/* ---- meta de carga ---- */
function loadPoints(id){return tr().logs.filter(l=>!l.leve).map(l=>({t:Date.parse(l.d+"T12:00:00Z")/864e5,s:l.ex.find(e=>e.id===id)?.sets})).filter(p=>p.s?.length).map(p=>({t:p.t,y:Math.max(...p.s.map(s=>s.kg))})).filter(p=>p.y>0)}
function loadForecast(id,goal){
  const p=loadPoints(id).slice(-12);if(p.some(x=>x.y>=goal))return`🏅 Você já chegou em ${goal} kg!`;
  if(p.length<4||p.at(-1).t-p[0].t<14)return`Para prever a data, preciso de 4 treinos deste exercício em 2 semanas (tenho ${p.length}).`;
  const w=slope(p)*7,now=p.at(-1).y;if(w<.1)return"A carga não está subindo agora. Tente +2,5 kg quando completar todas as repetições.";
  const weeks=(goal-now)/w;if(weeks>104)return"Neste ritmo leva mais de 2 anos.";const d=new Date();d.setDate(d.getDate()+Math.round(weeks*7));
  return`Subindo ${w.toFixed(1).replace(".",",")} kg por semana, você chega por volta de ${br(iso(d))}/${d.getFullYear()}. É uma estimativa: a subida costuma ficar mais lenta.`;
}
const evoBefore=exEvolution;
exEvolution=function(id){
  const b=evoBefore(id),g=xt().cargas?.[id],p=loadPoints(id),now=p.length?Math.max(...p.map(x=>x.y)):0;
  if(g)b.append(node(`<div><b>🎯 Meta: ${g} kg</b><div class="bar" style="margin:6px 0"><i style="width:${Math.min(100,now/g*100)}%"></i></div><p class="note" style="text-align:left">${esc(loadForecast(id,g))}</p></div>`));
  b.append(button(g?"Mudar meta de carga":"🎯 Definir meta de carga",()=>form("Meta em "+exName(id),[["g","Carga (kg). 0 = tirar a meta","number",g||now||""]],v=>{saveXt(x=>{x.cargas={...x.cargas};num(v.g)?x.cargas[id]=num(v.g):delete x.cargas[id]});renderTreino()}),"wide"));return b;
};

/* ---- recordes e zonas de corrida ---- */
function runBest(km){
  let best=null;
  for(const r of tr().runs){if(r.m<km*1000-10)continue;const s=r.splits||[];let ms=null;
    for(let i=0;i+km<=s.length;i++){const v=s.slice(i,i+km).reduce((a,b)=>a+b,0);if(v>0&&(ms==null||v<ms))ms=v}
    const est=ms==null;if(est)ms=r.ms/r.m*km*1000;if(!best||ms<best.ms)best={ms:Math.round(ms),d:r.d,est}}
  return best;
}
const refPace=()=>{const b=[1,3,5].map(k=>[k,runBest(k)]).filter(x=>x[1]).map(([k,b])=>b.ms/k*({1:1.1,3:1.03,5:1}[k]));return b.length?Math.min(...b):0};
/* leve, médio e forte em relação ao seu ritmo de prova estimado */
function zones(r,ref=refPace()){if(!ref||r.m<1000)return null;const z=[0,0,0];for(const[,,m,ms]of legs({m:r.m,ms:r.ms,splits:r.splits||[]})){const p=ms/m*1000;z[p<=ref*1.06?2:p<=ref*1.25?1:0]+=m}return z}
self.zoneText=r=>{const z=zones(r);return z?`Leve ${(z[0]/1000).toFixed(1)} km · médio ${(z[1]/1000).toFixed(1)} km · forte ${(z[2]/1000).toFixed(1)} km`.replace(/\.(\d) km/g,",$1 km"):""};
self.runCards=box=>{
  const b=[1,3,5].map(k=>[k,runBest(k)]);if(!b.some(x=>x[1]))return;
  const from=dayAt(-29),ref=refPace(),z=tr().runs.filter(r=>r.d>=from).map(r=>zones(r,ref)).filter(Boolean).reduce((a,x)=>a.map((v,i)=>v+x[i]),[0,0,0]),sum=z.reduce((a,b)=>a+b,0);
  box.append(node(`<div class="card"><h2>🏅 Seus recordes</h2>${stats(b.map(([k,r])=>[r?clock(r.ms)+(r.est?"*":""):"--",`${k} km${r?" · "+br(r.d):""}`]))}${b.some(x=>x[1]?.est)?'<p class="note">* pelo ritmo médio da corrida</p>':""}${sum?`<h2 style="margin-top:16px">Ritmo nos últimos 30 dias</h2>${[["Leve","--blue"],["Médio","--brand"],["Forte","--red"]].map(([t,c],i)=>rowbar(t,z[i]/sum*100,Math.round(z[i]/sum*100)+"%",c)).join("")}<p class="note">${z[0]/sum<.6?"Para evoluir com menos lesão, o comum é deixar a maior parte leve.":"Boa: a maior parte é leve, e isso ajuda a evoluir."}</p>`:""}</div>`));
};

/* ---- respiração guiada ---- */
function breathe(min){
  $("zen")?.remove();const o=overlay("zen"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,big=el("div","big","Prepare-se"),n=el("p",null,"");let t0=0,iv;
  const end=done=>{clearInterval(iv);closeLayer(o);self.Android?.keepOn?.(false);if(done)toast("Muito bem. Como você está agora?")};
  o.append(st,big,n,button("Parar",()=>end()));self.Android?.keepOn?.(true);wear();
  /* 4 s inspirando, 2 s segurando, 6 s soltando */
  p.deep=1;p.breath=now=>{if(!t0)return-1;const s=(now-t0)/1000%12;return s<4?-Math.cos(s/4*Math.PI):s<6?1:Math.cos((s-6)/6*Math.PI)};
  setTimeout(()=>{t0=performance.now();let was="";iv=setInterval(()=>{const e=(performance.now()-t0)/1000,s=e%12,w=s<4?"Inspire":s<6?"Segure":"Solte devagar";if(e>=min*60)return end(true);if(w!==was){was=w;big.textContent=w;vib(w==="Inspire"?40:20)}n.textContent=clock(Math.max(0,min*60000-e*1000))},200)},1200);
}
const breatheAsk=()=>{const a=dialog("Respirar com o Zeca",'<p class="note">Acompanhe o corpo dele. Se ficar tonto, pare e respire normal.</p>');for(const m of[1,3,5])a.append(button(m+" min",()=>{$("dlg").close();breathe(m)},m===3?"primary":""));a.closeBtn()};

/* ---- rotina de dormir, pausas e água ---- */
self.moreSlots=()=>{
  const x=xt(),s=[],extra=novoApk()?{sempre:true}:{};
  if(x.rotina)s.push({id:"dormir",t:(bedMin()-45)%1440,txt:"Hora de desacelerar: luz baixa e celular longe 🌙",...extra});
  if(x.pausa&&novoApk())for(let h=x.pausaDe??9;h<=(x.pausaAte??18);h++)s.push({id:"pausa",t:h*60+20,txt:"Levanta e anda 2 minutos! 🐵",sempre:true});
  return s;
};
function sleepCue(){
  const b=$("calmBox"),d=bedMin()-nightNow();b.hidden=!xt().rotina||d>45||d<-60||xt().calmo===todayK();if(b.hidden||b.firstChild)return;
  b.append(el("h2",null,"🌙 Hora de desacelerar"),el("p","note","Luz baixa, sem café e celular longe da cama."));const g=el("div","grid2");g.append(button("Respirar 3 min",()=>breathe(3),"primary"),button("Já estou indo",()=>saveXt(x=>{x.calmo=todayK()})));b.append(g);
}
const heatMl=t=>t>=32?700:t>=28?400:0;
function waterBonus(){
  const x=xt(),k=todayK(),t=x.clima?.d===k?x.clima.t:null,v=x.aguaAuto===false?0:(day(k).train?500:0)+(t!=null?heatMl(t):0);
  if((x.agua?.[k]||0)!==v)setTimeout(()=>saveXt(y=>{y.agua={...y.agua};v?y.agua[k]=v:delete y.agua[k];for(const q of Object.keys(y.agua))if(q<dayAt(-400))delete y.agua[q]}),0);
  if(v)$("water").append(el("p","note",`+${v} ml hoje${day(k).train?" pelo treino":""}${t!=null&&heatMl(t)?`${day(k).train?" e":""} pelo calor (${Math.round(t)} °C)`:""}`));
}
let climaAt=0;
async function weather(force){
  const x=xt();if(!x.cidade||x.aguaAuto===false||x.clima?.d===todayK()&&!force||Date.now()-climaAt<6e5&&!force)return;climaAt=Date.now();
  try{const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${x.cidade.a}&longitude=${x.cidade.o}&daily=temperature_2m_max&timezone=auto&forecast_days=1`,{signal:AbortSignal.timeout(12000)})).json(),t=+j.daily.temperature_2m_max[0];if(isFinite(t))saveXt(y=>{y.clima={d:todayK(),t}})}catch{if(force)toast("Não consegui ver a temperatura agora.")}
}
function pickCity(){form("Sua cidade",[["c","Só o nome da cidade vai para o serviço de clima","text",xt().cidade?.n||""]],async v=>{
  try{const j=await(await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=5&language=pt&name=${encodeURIComponent(v.c)}`,{signal:AbortSignal.timeout(12000)})).json(),l=j.results||[];if(!l.length)return toast("Não achei essa cidade.");
    const a=dialog("Qual delas?");for(const c of l)a.append(button(`${esc(c.name)}<small>${esc([c.admin1,c.country].filter(Boolean).join(", "))}</small>`,()=>{$("dlg").close();saveXt(x=>{x.cidade={n:String(c.name).slice(0,60),a:Math.round(c.latitude*100)/100,o:Math.round(c.longitude*100)/100}});weather(true)},"plan"));a.closeBtn()}
  catch{toast("Sem internet para buscar a cidade.")}})}
function routineCard(box){
  const x=xt();box.replaceChildren();const sw=(t,on,f)=>{const b=button((on?"✅ ":"⬜ ")+t,f,"wide");b.style.cssText="margin-bottom:8px;text-align:left";box.append(b)};
  sw("Mais água em dia de treino e de calor",x.aguaAuto!==false,()=>saveXt(y=>{y.aguaAuto=y.aguaAuto===false}));
  box.append(button(x.cidade?`🌡️ ${esc(x.cidade.n)}${x.clima?.d===todayK()?`: ${Math.round(x.clima.t)} °C hoje`:""}`:"🌡️ Escolher cidade (para o calor)",pickCity,"wide"),el("p","note","Treino: +500 ml. A partir de 28 °C: +400 ml. A partir de 32 °C: +700 ml. Clima: Open-Meteo.<br>&nbsp;"));
  sw(`Avisar 45 min antes de dormir (${esc(x.cama||"23:00")})`,!!x.rotina,()=>{saveXt(y=>{y.rotina=!y.rotina});if(xt().rotina)self.Android?.notifyAsk?.()});
  box.append(button("🌙 Mudar hora de dormir",()=>form("Que horas costuma dormir?",[["h","Horário","time",x.cama||"23:00"]],v=>saveXt(y=>{y.cama=v.h})),"wide"),el("p","note","&nbsp;"));
  sw("Lembrar de levantar a cada hora",!!x.pausa,()=>{if(!novoApk())return toast("Precisa do APK novo.");saveXt(y=>{y.pausa=!y.pausa});if(xt().pausa){Android.notifyAsk();Android.steps()}});
  if(x.pausa)box.append(button(`Das ${x.pausaDe??9}h às ${x.pausaAte??18}h`,()=>form("Horário das pausas",[["a","Começa às (hora)","number",x.pausaDe??9],["b","Termina às (hora)","number",x.pausaAte??18]],v=>{const a=Math.min(22,Math.round(num(v.a))),b=Math.min(22,Math.round(num(v.b)));if(b<a)return toast("O fim precisa ser depois do começo.");saveXt(y=>{y.pausaDe=a;y.pausaAte=b})}),"wide"));
  box.append(el("p","note","Se o celular contar que você já andou, o aviso não aparece."));
}

/* ---- jogo da banana ---- */
function game(){
  if(xt().jogo?.d===todayK())return toast(`Hoje você já jogou: ${xt().jogo.n} bananas. Volte amanhã!`);
  const o=overlay("jogo"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,head=el("h2",null,"🍌 0 · 30 s");head.style.color="#fff";head.dataset.emoji="";o.dataset.emoji="";
  const quit=button("Sair",()=>stop(false));o.append(head,st,quit);wear();
  let x=innerWidth/2,to=x,got=0,t0=performance.now(),last=t0,next=0,items=[],on=true;const move=e=>{to=e.clientX};o.addEventListener("pointerdown",move);o.addEventListener("pointermove",move);
  const stop=done=>{if(!on)return;on=false;closeLayer(o);if(!done)return;const win=Math.min(6,Math.ceil(got/5));saveXt(y=>{if(y.jogo?.d===todayK())return;y.jogo={d:todayK(),n:got,best:Math.max(got,y.jogo?.best||0)};y.bonus+=win});sound("festa");dialog("Fim de jogo!",`<p>Você pegou <b>${got}</b>. Prêmio: <b>${win} 🍌</b><br>Seu recorde: ${xt().jogo.best}</p>`).closeBtn();if($("den"))den()};
  const loop=t=>{
    if(!on||!o.isConnected)return;const dt=Math.min(50,t-last)/1000;if(t-last>1500)t0+=t-last;last=t;const e=(t-t0)/1000;if(e>=30)return stop(true);
    x+=(to-x)*Math.min(1,dt*12);st.style.transform=`translateX(${Math.max(0,Math.min(innerWidth-120,x-60))}px)`;
    if(t>next){next=t+Math.max(330,850-e*17);const bad=Math.random()<.18,i=el("i",null,bad?"🌶️":Math.random()<.08?"⭐":"🍌");o.append(i);items.push({i,bad,star:i.textContent==="⭐",x:20+Math.random()*(innerWidth-70),y:-40,v:210+e*8+Math.random()*90})}
    const floor=innerHeight-215;
    items=items.filter(b=>{b.y+=b.v*dt;b.i.style.transform=`translate(${b.x}px,${b.y}px)`;
      if(b.y>floor&&b.y<floor+80&&Math.abs(b.x+19-x)<58){b.i.remove();got=Math.max(0,got+(b.bad?-3:b.star?5:1));sound(b.bad?"ops":"toque");if(!p.now)p.play(b.bad?"espirro":"morder",{food:"🍌"});return false}
      if(b.y>innerHeight){b.i.remove();return false}return true});
    head.textContent=`🍌 ${got} · ${Math.ceil(30-e)} s`;requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
}
/* ---- baú diário ---- */
function chest(){
  let win=0;saveXt(x=>{if(x.bau===todayK()||!streakInfo().done)return;win=Math.random()<.1?10:1+Math.floor(Math.random()*4);x.bau=todayK();x.bonus+=win});if(!win)return;
  act(win===10?"BAÚ LENDÁRIO: +10 bananas! 🤯":`Tinha ${win} banana(s) no baú!`,"festa","bau");fly("🍌",$("streak").querySelector(".stage"));
}
function chestButton(){
  const box=$("streak");let b=box.querySelector(".chest");const can=streakInfo().done&&xt().bau!==todayK();
  if(!can)return b?.remove();if(!b){b=button("🎁 Abrir o baú de hoje",chest,"wide primary chest");b.style.marginTop="10px";box.querySelector(".lv").after(b)}
}
/* ---- lista de animações ---- */
const GROUPS={truque:"Truques",parado:"Parado",toque:"Carinho e toque",comer:"Comendo",agua:"Água",treino:"Treino",corrida:"Corrida",festa:"Festa e dança",ops:"Passou da meta",fome:"Com fome",sono:"Sono",fala:"Conversa",premio:"Prêmios",clima:"Clima e datas",nariz:"Nariz",olho:"Olhos",boca:"Boca",orelha:"Orelhas",carinho:"Cafuné",barriga:"Cócegas na barriga",rabo:"Rabo",mao:"Mãos",pe:"Pés",banho:"Banho",brincar:"Brincadeiras"};
function animList(){
  const a=dialog(`Animações do Zeca · ${ZECA.length}`,'<div id="anPet" style="display:grid;place-items:center;position:sticky;top:-18px;background:var(--card);z-index:1;padding:14px 0 6px"></div>'),st=stage("macaco",false);$("anPet").append(st);wear();
  for(const[g,t]of Object.entries(GROUPS)){a.append(el("h2",null,t));const d=el("div","anims");for(const z of zGroup(g))d.append(button(z.name,()=>{st.querySelector(".pet").puppet.play(z);sound("toque")}));a.append(d)}
  a.closeBtn();
}
const denBefore=den;
den=function(){denBefore();const d=$("den"),g=el("div","grid2");g.style.cssText="width:100%;max-width:340px;flex:none";g.append(button("🎮 Jogo da banana",()=>{closeLayer($("den"));game()}),button("🎭 Animações",animList),button("🌬️ Respirar",breatheAsk),button("🎂 Aniversário",()=>form("Quando é seu aniversário?",[["d","Data (o ano não importa)","date",""]],v=>{if(v.d)saveXt(x=>{x.niver=v.d.slice(5)});toast("O Zeca vai lembrar 🎂")})));d.querySelector(".friends").before(g)};

/* ---- liga contra você mesmo ---- */
const DIV=[["Bronze","🥉",0],["Prata","🥈",100],["Ouro","🥇",160],["Diamante","💎",220]],divOf=p=>DIV.findLast(d=>p>=d[2]);
function league(){const mon=mondayOf(todayK()),l=[];for(let n=0;n<8;n++){const d=new Date(mon+"T12:00:00");d.setDate(d.getDate()-n*7);const k=iso(d),pts=bossOf(k).dmg;if(n===0||pts)l.push({k,pts,now:n===0})}return l.sort((a,b)=>b.pts-a.pts||b.k.localeCompare(a.k))}
function leagueCard(box){
  const l=league(),me=l.find(x=>x.now),pos=l.indexOf(me)+1,d=divOf(me.pts),nx=DIV[DIV.indexOf(d)+1],up=l[pos-2];
  box.innerHTML=`<p data-emoji>${d[1]} Você está na liga <b>${d[0]}</b> com <b>${me.pts}</b> pontos.</p>${l.map((x,i)=>rowbar(`${i+1}º ${x.now?"<b>agora</b>":br(x.k)}`,x.pts/Math.max(1,l[0].pts)*100,x.pts+" pts",x.now?"--brand":"--line")).join("")}<p class="note">${up?`Faltam ${up.pts-me.pts+1} pontos para passar a semana de ${br(up.k)}.`:l.length>1?"É a sua melhor semana!":"As próximas semanas entram aqui."}${nx?` Faltam ${nx[2]-me.pts} para ${nx[0]}.`:""} Mesmos pontos do chefão.</p>`;
}

/* ---- perguntas aos próprios dados: a conta é feita aqui, a IA só entende a pergunta ---- */
const MONTHS=["janeiro","fevereiro","marco","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const METRICS={p:["proteína","g"],k:["calorias","kcal"],c:["carboidrato","g"],l:["gordura","g"],fi:["fibra","g"],na:["sódio","mg"],su:["açúcar adicionado","g"],agua:["água","ml"],treinos:["treinos",""],km:["corrida","km"],gasto:["gasto com delivery","R$"],sono:["sono","h"],peso:["peso","kg"],comida:["vezes",""]};
function parseAsk(t){
  const s=norm(t),now=new Date(),y=now.getFullYear(),range=(a,b)=>[iso(a),iso(b)],mon=(yy,m)=>range(new Date(yy,m,1,12),new Date(yy,m+1,0,12));let r=null,m;
  if(/\bhoje\b/.test(s))r=[todayK(),todayK()];else if(/anteontem/.test(s))r=[dayAt(-2),dayAt(-2)];else if(/ontem/.test(s))r=[dayAt(-1),dayAt(-1)];
  else if(m=s.match(/ultim\w+ (\d+) (dia|semana|mes)/))r=[dayAt(1-m[1]*({dia:1,semana:7,mes:30}[m[2]])),todayK()];
  else if(/semana passada/.test(s)){const a=daysFrom(mondayOf(dayAt(-7)),7);r=[a[0],a[6]]}else if(/semana/.test(s))r=[mondayOf(todayK()),todayK()];
  else if(/mes passado/.test(s))r=mon(y,now.getMonth()-1);else if((m=MONTHS.findIndex(n=>new RegExp("\\b"+n+"\\b").test(s)))>=0){const yy=+(s.match(/20\d\d/)?.[0]||(m>now.getMonth()?y-1:y));r=mon(yy,m)}
  else if(/\bmes\b/.test(s))r=mon(y,now.getMonth());else if(m=s.match(/20\d\d/))r=[m[0]+"-01-01",m[0]+"-12-31"];else if(/\bano\b/.test(s))r=[y+"-01-01",todayK()];
  const q=[["p",/prote/],["k",/calori|kcal/],["c",/carbo/],["l",/gordura/],["fi",/fibra/],["na",/sodio|\bsal\b/],["su",/acucar/],["agua",/agua|bebi\b/],["gasto",/gast|delivery|ifood|reais/],["treinos",/trein|academia|malhei/],["km",/corri|corrida|\bkm\b/],["sono",/dormi|sono/],["peso",/pes(ei|o|ava)\b/]].find(x=>x[1].test(s))?.[0];
  if(q)return{q,de:r?.[0],ate:r?.[1]};
  m=s.match(/(?:comi|tomei|como)\s+(?:de\s+)?(.+?)(?:\s+(?:hoje|ontem|anteontem|na|no|em|nos|nas|esse|este|essa|esta|semana)\b.*)?\??$/);if(m&&/vezes|quantas|quantos|quando/.test(s))return{q:"comida",x:m[1].trim(),de:r?.[0],ate:r?.[1]};
  return null;
}
function answer(a){
  const de=/^\d{4}-\d\d-\d\d$/.test(a?.de)?a.de:"0000-00-00",ate=/^\d{4}-\d\d-\d\d$/.test(a?.ate)?a.ate:todayK(),M=Object.hasOwn(METRICS,a?.q||"")?METRICS[a.q]:null;if(!M)return"Não entendi. Pergunte sobre comida, água, treino, corrida, sono, peso ou gasto.";
  const inn=k=>k>=de&&k<=ate,when=a.de?(de===ate?" em "+br(de):` de ${br(de)} a ${br(ate)}`):" desde o começo",days=Object.keys(data).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&inn(k)).map(k=>({k,...day(k)})),v1=(n,d=1)=>n.toLocaleString("pt-BR",{maximumFractionDigits:d});
  const sum=(l,f)=>l.reduce((s,x)=>s+f(x),0);
  if(["p","k","c","l",...NUT].includes(a.q)){const l=days.filter(d=>d.items.length);if(!l.length)return"Nenhuma comida registrada"+when+".";const v=l.map(d=>[d.k,sum(d.items,i=>i[a.q]||0)]),t=sum(v,x=>x[1]),mx=v.reduce((m,x)=>x[1]>m[1]?x:m);return de===ate?`${v1(t)} ${M[1]} de ${M[0]}${when}.`:`Média de ${v1(t/l.length)} ${M[1]} de ${M[0]} por dia${when}. Total: ${v1(t,0)} ${M[1]} em ${l.length} dia(s) registrados. Maior: ${br(mx[0])}, com ${v1(mx[1])} ${M[1]}.`}
  if(a.q==="agua"){const l=days.filter(d=>d.water);if(!l.length)return"Nenhuma água registrada"+when+".";const t=sum(l,d=>d.water);return`${v1(t/1000)} litros${when}, média de ${v1(t/l.length,0)} ml por dia.`}
  if(a.q==="treinos"){const l=tr().logs.filter(x=>inn(x.d));return`${l.length} treino(s)${when}${l.length?`, com ${pt(sum(l,volume))} kg levantados`:""}.`}
  if(a.q==="km"){const l=tr().runs.filter(x=>inn(x.d));return`${v1(sum(l,x=>x.m)/1000)} km em ${l.length} corrida(s)${when}.`}
  if(a.q==="gasto"){const l=(xt().gasto||[]).filter(x=>inn(x.d));return`${money(sum(l,x=>x.v))} em ${l.length} pedido(s)${when}.`}
  if(a.q==="sono"){const l=Object.entries(xt().sleep).filter(([k])=>inn(k));return l.length?`Média de ${v1(sum(l,x=>x[1])/l.length)} h por noite${when} (${l.length} noites).`:"Nenhum sono registrado"+when+"."}
  if(a.q==="peso"){const l=(data.corpo?.log||[]).filter(e=>inn(e.d)&&num(e.peso)>0).sort((x,y)=>x.d.localeCompare(y.d));return l.length?`De ${v1(l[0].peso)} kg (${br(l[0].d)}) para ${v1(l.at(-1).peso)} kg (${br(l.at(-1).d)}).`:"Nenhum peso registrado"+when+"."}
  const w=norm(String(a.x||"")).split(/\W+/).filter(Boolean).map(z=>z.length>3?z.replace(/s$/,""):z);if(!w.length)return"Diga o nome da comida.";
  const hit=days.flatMap(d=>d.items.filter(i=>{const n=norm(i.n);return w.every(z=>n.includes(z))}).map(i=>({...i,d:d.k})));return hit.length?`${hit.length} vez(es)${when}: ${v1(sum(hit,i=>i.k),0)} kcal somadas. Última: ${br(hit.map(h=>h.d).sort().at(-1))}.`:`Não achei “${a.x}”${when}.`;
}
function askData(){
  const a=dialog("Perguntar aos meus dados",'<form class="row" id="adF"><input id="adI" placeholder="Quanto comi de proteína em novembro?" autocomplete="off"><button class="primary">OK</button></form><p id="adR" role="status"></p>');
  const go=async t=>{if(!t.trim())return;$("adI").value=t;let q=parseAsk(t);if(!q&&sample&&!asking){asking=true;$("adR").textContent="Entendendo…";
      try{q=await sample.json(`Hoje é ${todayK()}. Converta a pergunta sobre um diário de dieta e treino em JSON. Responda só JSON: {"q":"p|k|c|l|fi|na|su|agua|treinos|km|gasto|sono|peso|comida","x":"nome da comida se q=comida","de":"AAAA-MM-DD","ate":"AAAA-MM-DD"}. Pergunta: ${JSON.stringify(t)}`)}catch{}finally{asking=false}}
    if($("adR")){$("adR").textContent=answer(q)}};
  $("adF").onsubmit=e=>{e.preventDefault();go($("adI").value)};
  for(const t of["Quanto comi de proteína este mês?","Quantos treinos fiz no mês passado?","Quantas vezes comi pizza este ano?"])a.append(button(t,()=>go(t),"plan"));
  if(self.Android)a.append(button("🎤 Falar",()=>{self.speechTo=go;if(!native("listen","O que você quer saber?"))native("speak")}));a.closeBtn();
}

/* ---- temas, trava, versão, novidades e tour ---- */
const THEMES={selva:["Selva","#18221d","#ffd23f","#0b1511"],oceano:["Oceano","#10222f","#4fd1ff","#06141f"],poente:["Pôr do sol","#2a181f","#ff9f5f","#1a0e13"],preto:["Preto","#000","#ffd23f","#000000"]};
function theme(t=pref("tema")||"selva"){if(!THEMES[t])t="selva";t==="selva"?delete document.documentElement.dataset.tema:document.documentElement.dataset.tema=t;self.Android?.bars?.(THEMES[t][3])}
function lookCard(box){
  const now=pref("tema")||"selva",g=el("div","themes");box.replaceChildren(g);
  for(const[k,[n,a,b]]of Object.entries(THEMES)){const x=button(`<i style="background:linear-gradient(90deg,${a} 60%,${b} 60%);border:1px solid var(--line)"></i>${n}`,()=>{pref("tema",k);theme();lookCard(box)},k===now?"primary":"");g.append(x)}
  const s=self.Android?.lockState?.(),l=button(s==="on"?"✅ Trancado com digital ou senha":"🔒 Trancar com digital ou senha",()=>{if(!s)return toast("Precisa do APK novo.");if(s==="sem")return toast("Primeiro ative um bloqueio de tela no celular.");Android.lockSet(s!=="on");setTimeout(()=>lookCard(box),300)},"wide");l.style.marginTop="10px";
  const r=el("div","grid2");r.style.marginTop="8px";r.append(button("🧭 Tour rápido",tour),button("✨ Novidades",news));box.append(l,r);
}
function news(){const a=dialog("Novidades da versão "+VERSAO,NEWS.map(n=>`<p style="margin:8px 0">${esc(n)}</p>`).join(""));a.append(button("🎭 Ver as animações do Zeca",animList,"primary"),button("🧭 Fazer o tour",()=>{$("dlg").close();tour()}));a.closeBtn()}
async function checkVersion(){
  if(!self.Android)return;
  try{const j=await(await fetch("https://raw.githubusercontent.com/matheusberch1-source/Dieta/main/versao.json?t="+Date.now(),{signal:AbortSignal.timeout(12000)})).json();newer(+j.v)}catch{}
}
function newer(v){const t=$("t-meta");t.querySelector(".dot")?.remove();if(!(v>VERSAO))return;const d=el("span","dot");d.setAttribute("aria-label","Atualização disponível");t.append(d);$("update").textContent=`🔄 Atualizar para a versão ${v}`;$("updMsg").textContent="Você está na versão "+VERSAO}
const TOUR=[["hoje","#streak","Oi! Eu sou o Zeca. Registre todo dia para manter o fogo aceso. Toque em mim!"],["hoje","#say","Fale ou digite o que comeu. Eu faço as contas."],["hoje","#photo","Print do iFood ou foto do prato? É aqui."],["hoje","#meters","Aqui você vê o que falta de calorias e proteína."],["treino","#treinoTabs","Musculação, corrida e histórico ficam aqui."],["hist","#week","Seu progresso, gráficos e perguntas aos seus dados."],["meta","#upd","Atualize o app sempre por aqui. Pronto!"]];
function tour(){
  $("tour")?.remove();const o=overlay("tour"),hole=el("div","hole"),tip=el("div","tip"),st=stage(myPet(streakInfo().best),false),txt=el("div"),g=el("div","grid2");o.append(hole,tip);tip.append(st,txt,g);wear();let i=0;
  const end=()=>{closeLayer(o);pref("tour","1");$("tourBox").hidden=true;show("hoje")};
  const step=()=>{while(TOUR[i]&&(show(TOUR[i][0]),!document.querySelector(TOUR[i][1])?.offsetParent))i++;const s=TOUR[i];if(!s)return end();const t=document.querySelector(s[1]);t.scrollIntoView({block:"center"});
    const r=t.getBoundingClientRect(),top=Math.max(6,r.top-6),bot=Math.min(innerHeight-6,r.bottom+6);hole.style.cssText=`left:${r.left-6}px;top:${top}px;width:${r.width+12}px;height:${bot-top}px`;txt.textContent=s[2];
    if((top+bot)/2>innerHeight/2){tip.style.top="16px";tip.style.bottom="auto"}else{tip.style.bottom="100px";tip.style.top="auto"}
    g.replaceChildren(button("Pular",end),button(i===TOUR.length-1?"Concluir":"Próximo",()=>{i++;step()},"primary"));st.querySelector(".pet").puppet.play(i?"professor":"oi")};
  step();
}

self.widgetSay=()=>phrase(streakInfo())[0];
/* ---- atalhos do ícone ---- */
function takeStart(){
  const a=self.Android?.start?.();if(!a)return;
  if(a==="treino"){sub="musc";show("treino")}else if(a==="corrida"){sub="run";show("treino")}
}

/* ---- montagem ---- */
function buildMais(){
  if($("queueBox"))return;
  const card=(id,before)=>{const c=el("div","card");c.id=id;c.hidden=true;before.before(c)};
  card("tourBox",$("streak"));card("calmBox",$("streak"));card("queueBox",$("meters"));
  const h=el("div");h.id="hungry";$("meal").after(h);$("meal").addEventListener("change",hungryRow);
  const q=button("🔎 Perguntar aos meus dados",askData,"wide");$("v-hist").prepend(q);
  $("v-hist").append(fold("🏆 Liga: você contra você","ligaBox"),fold("🧭 Dias mais difíceis","hardBox"),fold("🍽️ Fome ou vontade","fomeBox"));
  $("v-meta").prepend(fold("🎨 Aparência, trava e tour","lookBox"),fold("🌙 Rotina: água, pausas e sono","rotBox"));
  lookCard($("lookBox"));
  $("tourBox").append(el("p",null,"Primeira vez aqui? O Zeca mostra tudo em 1 minuto."));const g=el("div","grid2");g.append(button("Fazer o tour",tour,"primary"),button("Agora não",()=>{pref("tour","1");$("tourBox").hidden=true}));$("tourBox").append(g);
}
let modeWas="";
function renderMais(){
  if(!ready||!$("queueBox"))return;
  modeAt=0;const m=zecaMode();if(m!==modeWas){modeWas=m;renderMacaco()}
  const n=Object.keys(data).filter(k=>/^\d{4}-/.test(k)).length;$("tourBox").hidden=n>=3||pref("tour")==="1";
  hungryRow();hungryCard($("fomeBox"));hardCard($("hardBox"));leagueCard($("ligaBox"));routineCard($("rotBox"));waterBonus();chestButton();sleepCue();
}
const cyberBefore=self.renderIdeias;self.renderIdeias=()=>{cyberBefore();renderMais()};
const readyCyber=self.afterReady;
self.afterReady=()=>{
  buildMais();readyCyber();theme();queueCard();takeStart();weather();checkVersion();setTimeout(drain,2500);
  const seen=+pref("vista")||0,old=Object.keys(data).some(k=>/^\d{4}-/.test(k)&&k<todayK());pref("vista",VERSAO);if(seen<VERSAO&&old&&!$("dlg").open&&!self.Android?.sharedPending)setTimeout(()=>{if(!$("dlg").open&&!busy)news()},900);
  const f=party_();if(f&&pref("data")!==f.id+todayK()){pref("data",f.id+todayK());setTimeout(()=>{if(!$("party"))act(f.say,"toque",f.anim)},2200)}
};
setInterval(()=>{if(!ready||document.hidden)return;if(zecaMode()!==modeWas)renderMais();else sleepCue();self.wear();drain()},60000);
addEventListener("online",()=>setTimeout(drain,1500));
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ready){takeStart();weather();checkVersion();setTimeout(drain,1500);lookCard($("lookBox"))}});
theme();
/* os dados locais podem ficar prontos antes de este arquivo carregar */
if(ready)self.afterReady();
