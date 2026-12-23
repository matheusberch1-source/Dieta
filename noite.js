/* ---------- versão 35, sono e progresso: hora ideal, o que atrapalhou, despertador com missão, noites seguidas e você há um tempo ---------- */

/* ---- hora ideal de dormir ---- */
const minNoite=t=>{const d=new Date(t),m=d.getHours()*60+d.getMinutes();return m<720?m+1440:m}; // de madrugada conta depois das 24 h
/* quando você acorda no dia k: pelo despertador ligado ou pelo que costuma fazer nesse tipo de dia */
function acordaEm(k){
  const w=wakeState(),wd=new Date(k+"T12:00:00").getDay();if(w?.on&&w.w>>wd&1)return{m:w.h*60+w.m,como:"despertador"};
  const fds=d=>[0,6].includes(new Date(d+"T12:00:00").getDay()),l=Object.entries(xt().noite||{}).filter(([d,n])=>d>dayAt(-29)&&n?.ate&&fds(d)===fds(k)).map(([,n])=>{const d=new Date(n.ate);return d.getHours()*60+d.getMinutes()}).filter(m=>m>180&&m<780);return l.length>=3?{m:median(l),como:"costume"}:null;
}
function camaHoje(){
  const madruga=nowMin()<300,k=dayAt(madruga?0:1),hoje=dayAt(madruga?-1:0),a=acordaEm(k);if(!a)return null;
  const t=tr(),treinou=day(hoje).train||t.logs.some(l=>l.d===hoje)||t.runs.some(r=>r.d===hoje&&r.m>=1000),dv=sleepDebt().h>=3,quer=SONO_H*60+(treinou?30:0)+(dv?20:0),ideal=a.m+1440-quer-15,uso=Object.values(xt().noite||{}).length>=3?camaReal():null,m=Math.round((uso?Math.max(ideal,uso-60):ideal)/5)*5;
  const pq=[`Você acorda às ${hm(a.m)}`];if(treinou)pq.push("Treinou hoje: 30 min a mais");if(dv)pq.push("Tem sono atrasado: 20 min a mais");return{m,ideal,quer,acorda:a,pq,poucos:m>ideal+10};
}
const camaFrase=c=>`Hoje, deite às ${hm(c.m%1440)}`;
const camaPorque=c=>`${c.pq.join(". ")}.${c.poucos?" O ideal seria ainda mais cedo, mas vá aos poucos.":""}`;

/* ---- o que atrapalhou ---- */
const FATORES={janta:"Janta tarde",cafe:"Café tarde",cel:"Celular na cama",treino:"Treino tarde",alcool:"Bebida alcoólica",tarde:"Fora do horário"};
const ALCOOL=/\b(cerveja|chop+e?|vinho|caipirinha|vodka|whisky|uisque|gin|cachaca|drink|espumante|tequila|batida de)\b/;
function fatoresNoite(k){
  const n=xt().noite?.[k];if(!n?.de)return null;const o={},de=n.de,ini=de-10*36e5,ks=[...new Set([iso(new Date(ini)),iso(new Date(de))])];
  const its=ks.flatMap(d=>day(d).items.map(i=>({i,t:itemTime(i)}))).filter(q=>q.t>=ini&&q.t<=de+6e5);const com=its.filter(q=>q.i.k>=150).sort((a,b)=>b.t-a.t)[0];if(com&&de-com.t<9e6)o.janta=`comeu às ${hora(com.t)}, ${hText(Math.max(0,de-com.t)/36e5)} antes de dormir`;
  const al=its.find(q=>ALCOOL.test(norm(q.i.n))&&!/sem alcool|zero/.test(norm(q.i.n)));if(al)o.alcool=al.i.n.split(",")[0].toLowerCase();
  let mg=0,ult=0;for(const d of ks){const z=+new Date(d+"T00:00:00");for(const c of[...(xt().cafe?.[d]||[]).map(c=>[z+c.t*6e4,c.mg]),...day(d).items.map(i=>[itemTime(i),cafDe(i)])])if(c[1]&&c[0]&&c[0]<=de&&c[0]>de-864e5){mg+=c[1]*.5**((de-c[0])/18e6);ult=Math.max(ult,c[0])}}if(mg>=40)o.cafe=`ainda tinha uns ${Math.round(mg)} mg no corpo, o último foi às ${hora(ult)}`;
  if(num(n.v)>=2)o.cel=`pegou ${n.v} vezes durante a noite`;
  const f=[...tr().logs.map(l=>[l.h+num(l.min)*6e4]),...tr().runs.map(r=>[r.h+r.ms])].map(q=>q[0]).filter(t=>t<=de&&de-t<9e6).sort((a,b)=>b-a)[0];if(f)o.treino=`terminou às ${hora(f)}`;
  const uso=Object.entries(xt().noite).filter(([d,q])=>d<k&&d>maisDia(k,-15)&&q?.de).map(([,q])=>minNoite(q.de));if(uso.length>=4){const d=minNoite(de)-median(uso);if(d>60)o.tarde=`${Math.round(d/5)*5} min depois do seu costume`}return o;
}
/* compara as noites com e sem cada hábito; só mostra com pelo menos 3 de cada lado */
function vilaoSono(){
  const l=Object.keys(xt().noite||{}).filter(k=>k>dayAt(-61)&&xt().sleep[k]).map(k=>({k,f:fatoresNoite(k),h:xt().sleep[k],s:sleepScore(k)?.s})).filter(q=>q.f&&q.s!=null),md=(a,f)=>a.reduce((s,q)=>s+f(q),0)/a.length;
  const o=Object.keys(FATORES).map(id=>{const a=l.filter(q=>q.f[id]),b=l.filter(q=>!q.f[id]);return a.length<3||b.length<3?null:{id,n:a.length,min:Math.round((md(b,q=>q.h)-md(a,q=>q.h))*60),s:Math.round(md(b,q=>q.s)-md(a,q=>q.s))}}).filter(q=>q&&(q.min>=10||q.s>=5)).sort((a,b)=>b.s-a.s||b.min-a.min);return{l:o,noites:l.length};
}
function atrapalhouCard(){
  const k=todayK(),f=fatoresNoite(k),s=sleepScore(k),v=vilaoSono(),c=el("div","card","<h2>🔎 O que atrapalha seu sono</h2>");let tem=false;
  if(f&&s){const l=Object.entries(f);if(l.length&&s.s<85){tem=true;c.append(el("p",null,"<b>Nesta noite</b>"),...l.map(([id,t])=>el("p","fatS",`<b>${FATORES[id]}</b><small>${esc(t)}</small>`)))}else if(!l.length&&s.s<70){tem=true;c.append(el("p","note","Nesta noite não vi nada fora do normal. Pode ter sido barulho, calor ou preocupação."))}}
  if(v.l.length){tem=true;const m=v.l[0];c.append(el("p",null,`<b>Nos últimos 2 meses</b>`),...v.l.slice(0,4).map(q=>el("p","fatS",`<b>${FATORES[q.id]}</b><small>${q.min>=10?`${q.min} min a menos de sono`:`${q.s} pontos a menos na nota`}, em ${q.n} noites</small>`)),el("p","note",`Comece por um só: ${FATORES[m.id].toLowerCase()} é o que mais pesa para você.`))}
  else if(tem||f)c.append(el("p","note",v.noites<8?`Para achar o seu padrão, preciso de mais noites. Tenho ${v.noites}.`:"Comparando suas noites, ainda não apareceu um culpado claro."));return tem||f?c:null;
}

/* ---- noites boas seguidas ---- */
const noiteBoa=k=>{const s=sleepScore(k);return!!s&&(s.s>=75||xt().sleep[k]>=7)};
/* sem registro não quebra a sequência, mas duas noites sem nada, sim */
function sonoSeq(){let n=0,vazio=0,i=xt().sleep[todayK()]?0:1;for(;i<400;i++){const k=dayAt(-i);if(!xt().sleep[k]){if(++vazio>1)break;continue}if(!noiteBoa(k))break;vazio=0;n++}return n}
const SONO_FESTA=[3,5,7,10,14,21,30,45,60,90,120,180,365];
function sonoFesta(){
  if(!ready||zecaMode()==="sono"||!xt().sleep[todayK()])return;const n=sonoSeq(),x=xt(),ini=dayAt(-n);if(n>num(x.sonoRec))saveXt(y=>{y.sonoRec=n});const u=x.sonoFesta;if(!SONO_FESTA.includes(n)||u?.d===todayK()||u?.n===n&&u.d>dayAt(-n))return;saveXt(y=>{y.sonoFesta={d:todayK(),n};y.bonus=num(y.bonus)+n});
  setTimeout(()=>{const p=zecaVivo();if(p&&!calm())encadeia(p,festaDe("geral"));sfx("levelUp");self.zDiz(`${n} noites boas seguidas! +${n} 🍌`)},5200);
}
const seqTxt=n=>n===1?"1 noite boa":`${n} noites boas seguidas`;

/* ---- na tela do sono ---- */
const noiteAntes=nightBox;nightBox=function(...a){
  const r=noiteAntes(...a),o=$("sono_");if(!o)return r;const poe=()=>{if(o.querySelector(".seqS"))return;const c=[...o.children].find(n=>n.classList.contains("card"));if(!c)return;
    const n=sonoSeq(),b=camaHoje(),l=[];const s=el("div","card seqS",`<div class="seqN"><b>${n}</b><span>${n===1?"noite boa":"noites boas seguidas"}<small>${n?`recorde: ${Math.max(n,num(xt().sonoRec))}`:"vale com 7 h ou nota 75"}</small></span></div><div class="seqD">${[...Array(7)].map((_,i)=>{const k=dayAt(i-6),h=xt().sleep[k];return`<i class="${h?noiteBoa(k)?"ok":"nao":""}"><small>${DOW1[new Date(k+"T12:00:00").getDay()]}</small></i>`}).join("")}</div>`);l.push(s);
    if(b)l.unshift(el("div","card",`<h2>🌙 ${camaFrase(b)}</h2><p style="margin:0">${camaPorque(b)}</p>`));const v=atrapalhouCard();if(v)l.push(v);c.after(...l);
    const w=wakeState();if(w&&self.Android?.wakeMission){const al=el("div","card","<h2>🐾 Acordar com missão</h2><p class=\"note\">O despertador só para depois que você levanta e anda 20 passos com o celular na mão. Em emergência, segure o botão por 5 segundos.</p>");al.append(button(w.missao?"✅ Ligado":"Ligar",()=>{Android.wakeMission(!w.missao);if(!w.missao&&!w.on)toast("Falta ligar o despertador em Ajustes.");setTimeout(()=>nightBox(),350)},"wide"+(w.missao?"":" primary")));o.append(al)}};
  poe();new MutationObserver(poe).observe(o,{childList:true});return r};
const tilesNoite=corpoTiles;corpoTiles=()=>{tilesNoite();const g=$("corpo2");if(!g)return;const b=g.children[1],m=nowMin(),c=(m>=1140||m<180)&&camaHoje(),n=sonoSeq(),s=b?.querySelector("span small:last-child");if(s&&c)s.textContent="cama "+hm(c.m%1440);else if(s&&n>=2)s.textContent=`${n} noites boas`};
const slotsNoite=self.moreSlots;self.moreSlots=()=>{const s=slotsNoite(),e=s.find(q=>q.id==="dormir"),c=e&&camaHoje();if(c){e.t=(c.m-45+1440)%1440;e.txt=`Deite às ${hm(c.m%1440)} hoje. Luz baixa e celular longe 🌙`}return s};
const diaNoite=bomDia;bomDia=()=>{diaNoite();sonoFesta()};
const falaNoite=zecaResponde;zecaResponde=async t=>{const c=norm(t);if(ready&&/(que horas|quando).*(dormir|deitar|cama)|hora de (dormir|deitar)/.test(c)){const b=camaHoje();if(b)return{say:`${camaFrase(b)}. ${camaPorque(b)}`,items:[]}}
  if(ready&&/(por ?que|o que).*(dorm|sono|noite)/.test(c)){const f=fatoresNoite(todayK()),v=vilaoSono().l[0],l=f?Object.keys(f):[];if(l.length||v)return{say:`${l.length?`Nesta noite: ${l.map(i=>FATORES[i].toLowerCase()).join(", ")}.`:""}${v?` O que mais atrapalha você é ${FATORES[v.id].toLowerCase()}.`:""}`.trim(),items:[]}}return falaNoite(t)};
const topicsNoite=topics;topics=s=>{const t=topicsNoite(s),m=nowMin(),c=m>=1200||m<120?camaHoje():null,n=sonoSeq();if(c)t.push({id:"cama",peso:47,say:[`${camaFrase(c)}. ${camaPorque(c)}`]});if(n>=3&&m<720)t.push({id:"noites",peso:38,say:[`${seqTxt(n)}! A gente está descansado.`]});return t};

/* ---- você há um tempo ---- */
const TEMPO=[[1,"1 mês"],[3,"3 meses"],[6,"6 meses"]];
const mesesAtras=n=>{const d=new Date();d.setHours(12,0,0,0);const dia=d.getDate();d.setDate(1);d.setMonth(d.getMonth()-n);d.setDate(Math.min(dia,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
/* retrato de um dia: médias das duas semanas até k e o melhor das quatro semanas até k */
function retratoDe(k){
  const de=n=>maisDia(k,-n),t=tr(),dias=[...Array(14)].map((_,i)=>de(i)).filter(d=>data[d]),md=(l,f)=>l.length?l.reduce((s,q)=>s+f(q),0)/l.length:null,com=dias.filter(d=>day(d).items.length),and=dias.filter(d=>num(data[d].steps)>0),son=[...Array(14)].map((_,i)=>xt().sleep?.[de(i)]).filter(Boolean),logs=t.logs.filter(l=>l.d<=k&&l.d>de(28)),runs=t.runs.filter(r=>r.d<=k&&r.d>de(28)&&r.m>=1000),pz=(data.corpo?.log||[]).filter(e=>num(e.peso)>0&&e.d<=maisDia(k,k===todayK()?0:7)&&e.d>=de(16)).sort((a,b)=>Math.abs(diaN(a.d)-diaN(k))-Math.abs(diaN(b.d)-diaN(k)))[0],carga={};
  for(const l of logs)for(const e of l.ex)for(const s of e.sets){const v=num(s.kg)*(1+Math.min(12,num(s.reps))/30);if(num(s.kg)>0&&(!carga[e.id]||v>carga[e.id].v))carga[e.id]={v,kg:num(s.kg),reps:num(s.reps)}}
  return{k,peso:pz?num(pz.peso):null,prot:com.length>=4?md(com,d=>total(day(d),"p")):null,passos:and.length>=4?md(and,d=>data[d].steps):null,sono:son.length>=4?md(son,h=>h):null,treinos:t.logs.some(l=>l.d<=de(20))||t.runs.some(l=>l.d<=de(20))?(logs.length+runs.length)/4:null,ritmo:runs.length?Math.min(...runs.map(r=>r.ms/r.m*1000)):null,longe:runs.length?Math.max(...runs.map(r=>r.m)):null,carga};
}
function comparaTempo(n){
  const a=retratoDe(mesesAtras(n)),b=retratoDe(todayK()),l=[],um=v=>kgFmt(Math.round(v*10)/10);
  const put=(id,nome,x,y,f,sobe,min)=>{if(x==null||y==null)return;const d=y-x,igual=Math.abs(d)<min;l.push({id,nome,a:f(x),b:f(y),d,bom:igual||sobe==null?null:d>0===sobe,igual,rel:x?d/x:0})};
  const ex=Object.keys(b.carga).filter(i=>a.carga[i]).map(i=>({i,r:b.carga[i].v/a.carga[i].v-1,a:a.carga[i],b:b.carga[i]})).sort((p,q)=>q.r-p.r);
  if(ex.length){const m=ex.reduce((s,q)=>s+q.r,0)/ex.length;l.push({id:"forca",nome:"Força",a:"100%",b:`${Math.round(100+m*100)}%`,d:m,bom:Math.abs(m)<.02?null:m>0,igual:Math.abs(m)<.02,rel:m,x:ex[0].r>.02?`${exName(ex[0].i)}: ${kgFmt(ex[0].a.kg)} → ${kgFmt(ex[0].b.kg)} kg`:""})}
  put("peso","Peso",a.peso,b.peso,v=>um(v)+" kg",null,.3);put("ritmo","Ritmo na corrida",a.ritmo,b.ritmo,v=>clock(v)+" /km",false,3000);put("longe","Corrida mais longa",a.longe,b.longe,v=>um(v/1000)+" km",true,200);put("treinos","Treinos por semana",a.treinos,b.treinos,um,true,.3);put("passos","Passos por dia",a.passos,b.passos,v=>pt(Math.round(v)),true,300);put("prot","Proteína por dia",a.prot,b.prot,v=>pt(Math.round(v))+" g",true,5);put("sono","Sono por noite",a.sono,b.sono,hText,true,.15);
  return{l,ex,a,b};
}
function tempoFrase(q,nome){
  const e=q.ex[0],r=q.l.find(x=>x.id==="ritmo"&&x.bom);if(e?.r>.04)return`Há ${nome} eram ${kgFmt(e.a.kg)} kg em ${exName(e.i).toLowerCase()}. Hoje são ${kgFmt(e.b.kg)} kg!`;if(r)return`Você corre ${clock(-r.d)} por km mais rápido do que há ${nome}.`;const b=q.l.find(x=>x.bom);if(b)return`${b.nome}: de ${b.a} para ${b.b}. Isso é evolução!`;return q.l.some(x=>x.bom===false)?`Há ${nome} você estava num ritmo melhor. Dá para voltar, um treino de cada vez.`:"Você está firme, no mesmo nível. Vamos subir?";
}
let tempoN=0;
function tempoCard(){
  let c=$("tempoBox");if(!c){c=el("div","card");c.id="tempoBox";($("grafBox")||$("mesBox"))?.after(c)}const todos=TEMPO.map(([n,t])=>({n,t,q:comparaTempo(n)})),ok=todos.filter(x=>x.q.l.length>=2);c.hidden=!ok.length;if(c.hidden)return;const s=ok.find(x=>x.n===tempoN)||ok.findLast(x=>x.n<=3)||ok[0];tempoN=s.n;
  const e=(k)=>evoDe(tr().logs.filter(l=>l.d<=k),tr().runs.filter(r=>r.d<=k),k,xt().evoD0),x=e(s.q.a.k),y=evo();
  c.innerHTML=`<h2>🪞 Você há um tempo</h2><div class="grid3 tempoT"></div><div class="tempoZ"><div></div><span>→</span><div></div></div><p>${esc(tempoFrase(s.q,s.t))}</p><div class="tempoL">${s.q.l.map(r=>`<div><span>${r.nome}${r.x?`<small>${esc(r.x)}</small>`:""}</span><s>${r.a}</s><b class="${r.igual?"":r.bom?"sobe":r.bom===false?"cai":""}">${r.b}</b></div>`).join("")}</div>`;
  for(const v of todos){const b=button(v.t,()=>{tempoN=v.n;tempoCard()},v.n===s.n?"primary":"");b.disabled=!ok.includes(v);b.setAttribute("aria-pressed",v.n===s.n);c.querySelector(".tempoT").append(b)}
  const z=c.querySelectorAll(".tempoZ>div");[[x,"antes"],[y,"hoje"]].forEach(([v,t],i)=>z[i].append(figEvo([v.g,v.m,v.f],Math.round(56+54*v.cm/193)),el("small",null,`${t} · ${alturaTxt(v.cm)}`)));wear();
}
const showNoite=show;show=(...a)=>{const r=showNoite(...a);if(ready&&!$("v-hist").hidden)tempoCard();return r};
const readyNoite=self.afterReady;self.afterReady=()=>{readyNoite();if(!$("v-hist").hidden)tempoCard()};
(()=>{const css=document.createElement("style");css.textContent=`.fatS{margin:6px 0;display:flex;flex-direction:column;border-left:4px solid var(--orange);padding-left:10px}.fatS small{color:var(--muted)}.seqN{display:flex;align-items:center;gap:14px}.seqN>b{font-size:44px;font-weight:900;line-height:1}.seqN span{font-weight:800}.seqN small{display:block;color:var(--muted);font-weight:600}.seqD{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:12px}.seqD i{height:34px;border-radius:12px;border:2px solid var(--line);display:grid;place-items:center;font-style:normal}.seqD .ok{background:var(--blue);border-color:var(--blue)}.seqD .ok small{color:#06222c;font-weight:900}.seqD .nao{border-color:var(--orange)}
.tempoZ{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;justify-items:center;margin:14px 0 6px}.tempoZ>div{display:grid;justify-items:center}.tempoZ>span{align-self:center;font-size:26px;color:var(--muted)}.tempoZ small{color:var(--muted)}#tempoBox>p{font-weight:800;margin:8px 0}.tempoL>div{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding:9px 0;border-top:1px solid var(--line)}.tempoL span small{display:block;color:var(--muted);font-size:12.5px}.tempoL s{text-decoration:none;color:var(--muted)}.tempoL b{min-width:74px;text-align:right}.tempoL .sobe::before{content:"▲ ";color:var(--leaf)}.tempoL .cai::before{content:"▼ ";color:var(--orange)}`;document.head.append(css)})();
