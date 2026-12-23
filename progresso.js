/* ---------- aba Progresso: o mês em números, um gráfico só com seletor e o resto em três grupos ---------- */
const MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const monthKey=(d=month)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`,monthAdd=(k,n)=>{const[y,m]=k.split("-").map(Number);return monthKey(new Date(y,m-1+n,1,12))};
const monthDays=k=>{const[y,m]=k.split("-").map(Number);return[...Array(new Date(y,m,0).getDate())].map((_,i)=>`${k}-${String(i+1).padStart(2,"0")}`)};
function monthSum(k){
  const all=monthDays(k).filter(d=>d<=todayK()).map(d=>({k:d,...day(d)})),used=all.filter(d=>d.items.length),wet=all.filter(d=>d.water),avg=(l,f)=>l.length?l.reduce((s,d)=>s+f(d),0)/l.length:null,logs=tr().logs.filter(l=>l.d.startsWith(k)),runs=tr().runs.filter(r=>r.d.startsWith(k)),w=(data.corpo?.log||[]).filter(e=>e.d.startsWith(k)&&num(e.peso)).sort((a,b)=>a.d<b.d?-1:1);
  return{dias:used.length,kcal:avg(used,d=>total(d,"k")),prot:avg(used,d=>total(d,"p")),agua:avg(wet,d=>d.water),treino:logs.length+runs.length,carga:logs.reduce((s,l)=>s+l.ex.reduce((a,e)=>a+e.sets.reduce((b,q)=>b+num(q.kg)*num(q.reps),0),0),0),km:runs.reduce((s,r)=>s+r.m,0)/1000,peso:w.length?num(w.at(-1).peso):null};
}
/* o que o gráfico mostra: [nome, unidade, cor, valor do dia, meta do dia, valor do mês] */
const GRAFS={kcal:["Calorias","kcal","--brand",d=>total(day(d),"k"),d=>goals(d).k,m=>m.kcal,"média por dia"],prot:["Proteína","g","--leaf",d=>total(day(d),"p"),d=>goals(d).p,m=>m.prot,"média por dia"],agua:["Água","ml","--blue",d=>day(d).water,d=>goals(d).w,m=>m.agua,"média por dia"],
  peso:["Peso","kg","--leaf",d=>num((data.corpo?.log||[]).findLast(e=>e.d===d)?.peso)||null,null,m=>m.peso,"último do mês"],treino:["Carga","kg","--orange",d=>tr().logs.filter(l=>l.d===d).reduce((s,l)=>s+l.ex.reduce((a,e)=>a+e.sets.reduce((b,q)=>b+num(q.kg)*num(q.reps),0),0),0),null,m=>m.carga,"total levantado"],km:["Corrida","km","--blue",d=>r1(tr().runs.filter(r=>r.d===d).reduce((s,r)=>s+r.m,0)/1000),null,m=>m.km,"total corrido"]};
const chartTip=(box,svg,W,xs,show_)=>{const at=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W;let i=0;xs.forEach((v,n)=>{if(Math.abs(v-x)<Math.abs(xs[i]-x))i=n});show_(i,box.querySelector("output"),Math.max(18,Math.min(82,xs[i]/W*100)))};svg.onpointerdown=svg.onpointermove=at};
/* barras finas, um eixo, meta tracejada e toque para ver o valor */
function barChart(points,unit,color,goal){
  const box=node('<div class="lchart"></div>'),W=340,H=170,L=36,R=6,T=26,B=22,v=points.map(p=>p.v||0),max=Math.max(1,goal||0,...v),pow=10**Math.floor(Math.log10(max)),hi=[1,1.5,2,3,4,5,7.5,10].map(x=>x*pow).find(x=>x>=max)||max,w=(W-L-R)/points.length,bw=Math.min(26,Math.max(2,w-2)),Y=n=>T+(1-n/hi)*(H-T-B),short=n=>n>=10000?pt(n/1000)+" mil":String(r1(n)).replace(".",",");
  const bar=(p,i)=>{if(!p.v)return"";const x=L+i*w+(w-bw)/2,y=Y(p.v),h=H-B-y,r=Math.min(4,bw/2,h);return`<path data-i="${i}" fill="var(${color})" d="M${x},${H-B}V${y+r}Q${x},${y} ${x+r},${y}H${x+bw-r}Q${x+bw},${y} ${x+bw},${y+r}V${H-B}Z"/>`};
  const every=points.length>12?7:1;
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${points.filter(p=>p.v).length} barras, de ${short(Math.min(...v.filter(Boolean),hi))} a ${short(Math.max(...v))} ${unit}">${[0,hi/2,hi].map(n=>`<line x1="${L}" x2="${W-R}" y1="${Y(n)}" y2="${Y(n)}" stroke="var(--line)"/><text x="${L-5}" y="${Y(n)+3}" text-anchor="end" font-size="10" fill="var(--muted)">${short(n)}</text>`).join("")}${points.map(bar).join("")}${goal?`<line x1="${L}" x2="${W-R}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="var(--fg)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W-R}" y="${Y(goal)-5}" text-anchor="end" font-size="11" font-weight="800" fill="var(--fg)" stroke="var(--card)" stroke-width="3" paint-order="stroke">meta ${short(goal)}</text>`:""}${points.map((p,i)=>i%every===0||every===1?`<text x="${L+i*w+w/2}" y="${H-6}" text-anchor="middle" font-size="10" fill="var(--muted)">${p.l}</text>`:"").join("")}</svg><output hidden></output>`;
  const svg=box.firstChild;chartTip(box,svg,W,points.map((_,i)=>L+i*w+w/2),(i,tip,left)=>{svg.querySelectorAll("path").forEach(p=>p.style.opacity=+p.dataset.i===i?1:.4);tip.hidden=false;tip.style.left=left+"%";tip.textContent=`${points[i].t}: ${points[i].v?pt(r1(points[i].v))+" "+unit:"sem registro"}`});return box;
}
let metric="kcal",span="mes";
function monthCard(){
  const box=$("mesBox");if(!box||!ready)return;const k=monthKey(),a=monthSum(k),b=monthSum(monthAdd(k,-1)),now=k===todayK().slice(0,7),[y,m]=k.split("-").map(Number);
  const tile=(v,t,x,z,f=n=>pt(Math.round(n)))=>{const d=v!=null&&x!=null&&x!==0?v-x:null,s=d==null||f(Math.abs(d))==="0"?"":(d>0?"▲ ":"▼ ")+f(Math.abs(d));return`<div class="tile"><small>${t}</small><b>${v==null?"–":f(v)}<i>${z}</i></b><small>${s||"&nbsp;"}</small></div>`},one=n=>String(r1(n)).replace(".",",");
  box.innerHTML=`<div class="mesTopo"></div><div class="tiles">${tile(a.kcal,"Calorias por dia",b.kcal,"kcal")}${tile(a.prot,"Proteína por dia",b.prot,"g")}${tile(a.agua==null?null:a.agua/1000,"Água por dia",b.agua==null?null:b.agua/1000,"L",one)}${tile(a.treino,"Treinos",b.treino,"")}${tile(a.km,"Corrida",b.km,"km",one)}${tile(a.peso,"Peso",b.peso,"kg",one)}</div><p class="note">${a.dias} dia${a.dias===1?"":"s"} registrado${a.dias===1?"":"s"}. ▲▼ comparado a ${MES[(m+10)%12]}${now?" inteiro":""}.</p>`;
  const h=box.firstChild,t=el("strong",null,`${MES[m-1][0].toUpperCase()+MES[m-1].slice(1)} ${y}`),go=n=>()=>{month=new Date(y,m-1+n,1,12);render()},next=btn("›","Próximo mês",go(1));next.disabled=now;h.append(btn("‹","Mês anterior",go(-1)),t,next);
}
function chartCard(){
  const box=$("grafBox");if(!box||!ready)return;const M=GRAFS[metric],k=monthKey(),chips=el("div","chips rola"),sw=el("div","grid2 dois"),body=el("div");
  for(const[id,x]of Object.entries(GRAFS))chips.append(button(x[0],()=>{metric=id;chartCard()},id===metric?"primary":""));for(const[id,t]of[["mes","Dia a dia"],["ano","Mês a mês"]])sw.append(button(t,()=>{span=id;chartCard()},id===span?"primary":""));
  const short=q=>MES[+q.slice(5)-1].slice(0,3);let pts,goal=0;
  if(span==="mes"){pts=monthDays(k).map(d=>({d,l:+d.slice(8),t:br(d),v:d<=todayK()?M[3](d):null}));goal=M[4]?M[4](k===todayK().slice(0,7)?todayK():k+"-15"):0}
  else pts=[...Array(12)].map((_,i)=>monthAdd(k,i-11)).map(q=>({d:q+"-01",l:short(q)[0].toUpperCase(),t:`${short(q)}/${q.slice(2,4)}`,v:M[5](monthSum(q))}));
  const full=pts.filter(p=>p.v);if(!full.length)body.append(el("p","note",`Sem registro de ${M[0].toLowerCase()} neste período.`));
  else if(metric==="peso"&&full.length>1)body.append(lineChart(full.map(p=>({d:p.d,v:p.v})),"kg"));
  else body.append(barChart(pts,M[1],M[2],goal));
  if(full.length){const l=full.map(p=>p.v),best=full.reduce((a,p)=>p.v>a.v?p:a),f=n=>pt(r1(n))+" "+M[1];body.append(el("p","note",span==="mes"?metric==="peso"?`De ${f(l[0])} para ${f(l.at(-1))}.`:goal?`${metric==="kcal"?`${l.filter(v=>v<=goal*1.05).length} de ${l.length} dias dentro da meta`:`${l.filter(v=>v>=goal*.95).length} de ${l.length} dias com a meta batida`}. Média: ${f(l.reduce((a,b)=>a+b,0)/l.length)}.`:`Total do mês: ${f(l.reduce((a,b)=>a+b,0))}.`:`Cada barra é um mês (${M[6]}). Maior: ${best.t}, com ${f(best.v)}.`));
    const d=el("details","tabela","<summary>Ver em tabela</summary>");d.ontoggle=()=>{if(d.open&&!d.querySelector("table"))d.append(node(`<table>${full.map(p=>`<tr><td>${p.t}</td><td>${f(p.v)}</td></tr>`).join("")}</table>`))};body.append(d)}
  box.replaceChildren(chips,sw,body);
}
/* abre o grupo e a parte de dentro, e rola até lá */
function openPart(id){const n=$(id);for(let d=n?.closest("details");d;d=d.parentElement.closest("details"))d.open=true;n?.closest("details")?.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"})}
function group(title,ids){const f=el("details","fold grupo",`<summary>${title}</summary><div class="miolo"></div>`);for(const id of ids){const n=typeof id==="string"?$(id)?.closest("details")||$(id):id;if(n)f.lastChild.append(n)}f.hidden=[...f.lastChild.children].every(n=>n.hidden);return f}
function buildProgress(){
  if($("mesBox"))return;const v=$("v-hist"),a=el("div","card"),b=el("div","card");a.id="mesBox";b.id="grafBox";
  const ask=[...v.children].find(n=>n.tagName==="BUTTON"),cal=[$("calendar"),$("summary"),$("histMeals")];
  v.prepend(a,b,...cal,group("📋 Resumo da semana",["report","week"]),group("⚖️ Corpo e saúde",["body","weightBox","sleepBox","healthBox","humorBox"]),group("🍽️ Hábitos com comida",["hardBox","fomeBox","gastoBox"]),group("🏅 Conquistas",["desafioBox","ligaBox","recapBox"]));if(ask)v.append(ask);
}
/* Ajustes: seis grupos no lugar de quinze blocos */
function buildSettings(){
  if($("ajMetas"))return;const v=$("v-meta"),bare=id=>{const n=$(id),f=n?.closest("details");if(!n)return null;if(f&&f.contains(n)&&!f.classList.contains("grupo")){const w=el("div");w.append(n);f.remove();return w}return n};
  const m=group("🎯 Metas e seus dados",["goals","profile"]);m.id="ajMetas";
  const ai=group("🤖 Leitura de fotos e fala",["aiCard"]);if(!sample)ai.open=!!self.Android;
  v.prepend($("upd"),m,group("🔔 Avisos e despertador",["remFold",$("creCfg"),"rotBox","wakeBox"]),group("🎨 Aparência, som e trava",[bare("lookBox")]),ai,group("🛡️ Backup e segurança",[$("solid"),"backup"]),group("🛒 Compras",["addShop","addPrice"]));
}
(()=>{const css=document.createElement("style");css.textContent=`
.grupo>.miolo>.card,.grupo>.miolo .fold,.grupo>.miolo>div>.card{background:var(--soft);border:0}.grupo .miolo button:not(.primary),.grupo .miolo input,.grupo .miolo select,.grupo .miolo textarea,.miolo .fold button:not(.primary){background:var(--card)!important}
.mesTopo{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.mesTopo strong{font-size:19px;font-weight:900}.mesTopo button{width:48px;height:44px;padding:0;font-size:22px}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tile{background:var(--soft);border-radius:14px;padding:10px 8px}.tile small{display:block;color:var(--muted);font-size:11.5px;line-height:1.2}.tile b{display:block;font-size:22px;line-height:1.25;letter-spacing:-.5px}.tile i{font-style:normal;font-size:12px;color:var(--muted);margin-left:3px;letter-spacing:0}
.chips.rola{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;overflow:visible}.chips.rola button{padding:9px 4px;font-size:14px;border-radius:99px}.dois{margin-bottom:8px}.dois button{padding:8px;font-size:14px}.dois .primary{background:var(--soft);color:var(--fg);border-color:var(--brand)}
.lchart svg{touch-action:pan-y;display:block}.lchart path{transition:opacity .15s}.tabela>summary{cursor:pointer;color:var(--muted);font-size:13px;padding:6px;text-align:center;justify-content:center}.tabela table{width:100%;font-size:14px;border-collapse:collapse}.tabela td{border-top:1px solid var(--line);padding:6px}.tabela td:last-child{text-align:right;font-variant-numeric:tabular-nums}
`;document.head.append(css)})();
const progRender=self.renderIdeias,progReady=self.afterReady;
self.renderIdeias=()=>{progRender?.();monthCard();if(!$("v-hist").hidden)chartCard()};
self.afterReady=()=>{progReady?.();buildProgress();buildSettings();monthCard();chartCard()};
const showTab=show;show=id=>{showTab(id);if(id==="hist"&&ready){monthCard();chartCard()}};
if(ready)self.afterReady();
