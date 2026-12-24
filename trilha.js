/* ---------- versão 35, corrida: melhor hora do dia, tiros com voz, rota de sempre e hora de voltar ---------- */

/* ---- chuva e calor antes ---- */
/* clima.hs: 48 horas a partir da meia-noite de hoje, [graus, chance de chuva, milímetros] */
function melhorCorrer(agora=nowMin()){
  const c=xt().clima;if(c?.d!==todayK()||!Array.isArray(c.hs))return null;const l=[];
  c.hs.forEach((q,i)=>{const h=i%24,dia=i<24?0:1;if(!q||h<5||h>21||!dia&&i*60<agora-20)return;const[t,p,mm]=q;l.push({i,h,dia,t,p:num(p),mm:num(mm),v:Math.max(0,t-18)+Math.max(0,11-t)*.7+num(p)/8+Math.min(3,num(mm))*6+(h<6||h>20?1.5:0)})});
  const hoje=l.filter(q=>!q.dia),bom=a=>a.length?a.reduce((m,q)=>q.v<m.v-.4?q:m):null;let b=bom(hoje);const am=bom(l.filter(q=>q.dia));if(!b||molha(b)&&am&&!molha(am))b=am||b;if(!b)return null;
  const quente=hoje.filter(q=>q.t>=30).map(q=>q.h),lista=(b.dia?l.filter(q=>q.dia):hoje);return{...b,l:lista,quente:quente.length?[quente[0],quente.at(-1)+1]:null,molhado:hoje.length>0&&hoje.every(molha)};
}
const molha=q=>q.p>=55||q.mm>=.5;
const correFrase=b=>molha(b)?"Chuva o dia todo. Melhor correr na esteira.":`${b.dia?"Amanhã, das":"Das"} ${b.h}h às ${b.h+1}h: ${Math.round(b.t)} °C${b.p>=25?`, ${b.p}% de chance de chuva`:" e sem chuva"}`;
function horaCard(){
  if(!xt().cidade)return node('<div class="card horaC"><h2>🌦️ Melhor hora para correr</h2></div>');const b=melhorCorrer();if(!b)return null;
  let v=b.l;if(v.length>8){const k=v.indexOf(v.find(q=>q.i===b.i)),p=Math.ceil(v.length/8),f=v.filter((_,i)=>(i-k)%p===0);v=f}
  return node(`<div class="card horaC"><h2>🌦️ Melhor hora para correr</h2><p><b>${correFrase(b)}</b></p><div class="horasC">${v.map(q=>`<div class="${q.i===b.i&&!molha(b)?"boa":""}"><small>${q.h}h</small><b>${Math.round(q.t)}°</b><small class="${molha(q)?"chu":""}">${q.p>=15?`💧${q.p}%`:"&nbsp;"}</small></div>`).join("")}</div>${b.quente&&!b.dia?`<p class="note">Evite das ${b.quente[0]}h às ${b.quente[1]}h: passa de 30 °C.</p>`:""}</div>`);
}

/* ---- tiros com voz ---- */
const TIROS=[["Leve","8 × 30 s rápido, 1 min devagar",[8,30,60]],["Médio","6 × 1 min rápido, 1 min 30 devagar",[6,60,90]],["Forte","5 × 3 min rápido, 2 min devagar",[5,180,120]]];
const fasesTiro=([n,on,off])=>[[300,"Aqueça, correndo leve"],...Array.from({length:n},(_,i)=>[[on,`Tiro ${i+1} de ${n}. Rápido`],...(i<n-1?[[off,"Devagar"]]:[])]).flat(),[300,"Solte o corpo, bem leve"]];
const tiroMin=q=>Math.round(fasesTiro(q).reduce((s,f)=>s+f[0],0)/60);
/* sai para a rua com um plano falado; saida diz o que olhar no fim */
function saiRua(fases,saida,gh,metros){mem.set("plano5k",null);mem.set("fantasma",gh?ghostOf(gh):null);mem.set("saida",{...saida,at:Date.now()});Android.ghost?.(JSON.stringify(gh?[...Array(Math.floor(gh.m/1000))].map((_,i)=>Math.round(timeAt(ghostOf(gh),(i+1)*1000))):[]));Android.runPlan?.(JSON.stringify(fases||[]));Android.runBack?.(metros||0);Android.runStart();if($("dlg").open)$("dlg").close();setTimeout(renderTreino,600)}
function tirosBox(){
  const d=dialog("Tiros com voz",'<p class="note">Eu falo a hora de correr rápido e a hora de ir devagar, mesmo com a tela apagada. Já inclui 5 min para aquecer e 5 para soltar.</p>'),meu=xt().tiros,l=[...TIROS,...(meu?[["O meu",`${meu[0]} × ${clock(meu[1]*1000)} rápido, ${clock(meu[2]*1000)} devagar`,meu]]:[])];
  for(const[n,t,q]of l)d.append(button(`${n} · ${tiroMin(q)} min<small>${t}</small>`,()=>saiRua(fasesTiro(q),{tipo:"tiros",q}),"plan wide"));
  d.append(button("✏️ Montar o meu",()=>form("Meus tiros",[["n","Quantos tiros","number",meu?.[0]||6],["on","Segundos rápido","number",meu?.[1]||45],["off","Segundos devagar","number",meu?.[2]||75]],v=>{const q=[clamp(Math.round(num(v.n)),1,30),clamp(Math.round(num(v.on)),10,1200),clamp(Math.round(num(v.off)),10,1200)];saveXt(x=>{x.tiros=q});setTimeout(tirosBox,60)}),"wide"));d.closeBtn();
}
/* distância de cada tiro: soma o caminho e lê a posição no começo e no fim de cada trecho */
function tirosDe(pontos,fases,total){
  const p=(pontos||[]).filter(q=>q?.length>2);if(p.length<5)return[];const m=[0];for(let i=1;i<p.length;i++)m.push(m[i-1]+meters([p[i-1],p[i]]));const k=(total||m.at(-1))/(m.at(-1)||1),em=s=>{let i=p.findIndex(q=>q[2]>=s);if(i<0)return m.at(-1)*k;if(!i)return 0;const a=p[i-1][2],b=p[i][2];return(m[i-1]+(m[i]-m[i-1])*(b>a?(s-a)/(b-a):1))*k};
  const out=[],fim=p.at(-1)[2];let s=0;for(const[d,n]of fases){if(/^Tiro/.test(n)&&s+d<=fim+3)out.push([d,Math.round(em(s+d)-em(s))]);s+=d}return out.filter(q=>q[1]>=20);
}
const tiroRitmo=([s,m])=>pace(s*1000,m).replace(" /km","");
function tirosFrase(l){if(l.length<2)return"";const v=q=>q[0]/q[1]*1000,meio=Math.floor(l.length/2),md=a=>a.reduce((s,q)=>s+v(q),0)/a.length,d=Math.round(md(l.slice(-meio))-md(l.slice(0,meio)));return Math.abs(d)<=8?"Ritmo igual do começo ao fim. É assim que se faz tiro!":d<0?`Você acelerou ${-d} s por km na segunda metade.`:`Você caiu ${d} s por km na segunda metade. Comece um pouco mais leve.`}
/* na esteira ele também comanda */
let tiroAviso="";
const tickTiro=treadTick;treadTick=t=>{const a=t.int&&t.int.run+"|"+t.int.n,r=tickTiro(t),b=r.int,fala=s=>self.Android?.say?.(s);if(a&&!b){fala("Acabou. Muito bem!");return r}if(!b)return r;const k=b.run+"|"+b.n;if(k!==a)fala(b.run?`Tiro ${b.n} de ${b.reps}. Rápido, ${kgFmt(b.fast)} por hora`:`Devagar, ${kgFmt(b.slow)} por hora`);
  const falta=(b.run?b.on:b.off)-b.t/1000;if(falta<=5&&(b.run?b.on:b.off)>20&&tiroAviso!==k){tiroAviso=k;fala("Prepara.")}return r};

/* ---- hora de voltar ---- */
function voltaBox(){
  const d=dialog("Ida e volta",'<p class="note">Escolha até onde vai. Na metade eu aviso, na voz, que é hora de voltar.</p>'),t=el("div","grid3"),k=el("div","grid3");
  for(const m of[20,30,45])t.append(button(m+" min",()=>saiRua([[m*30,"Pode ir"],[m*30,"Metade do caminho. Hora de voltar, correndo"]],{tipo:"volta",min:m}),"plan"));
  for(const q of[3,5,8])k.append(button(q+" km",()=>saiRua(null,{tipo:"volta",m:q*1000},null,q*1000),"plan"));
  d.append(el("b",null,"Por tempo"),t,el("b",null,"Por distância"),k,button("✏️ Outro valor",()=>form("Ida e volta",[["v","Quanto?","number",5],["u","Minutos ou km? (min ou km)","text","km"]],v=>{const n=num(v.v);if(!(n>0))return toast("Confira o número.");/min/i.test(v.u)?saiRua([[Math.round(clamp(n,4,300)*30),"Pode ir"],[Math.round(clamp(n,4,300)*30),"Metade do caminho. Hora de voltar, correndo"]],{tipo:"volta",min:clamp(n,4,300)}):saiRua(null,{tipo:"volta",m:clamp(n,.5,60)*1000},null,clamp(n,.5,60)*1000)}),"wide"));
  if(!self.Android?.runBack)d.append(el("p","note","Por distância, com este arquivo do app a voz só avisa com a tela acesa."));d.closeBtn();
}
const voltaLinha=(s,g)=>{const tot=s.m||s.min*6e4,v=s.m?g.m:g.ms,f=tot/2-v,u=x=>s.m?`${kgFmt(Math.ceil(x/10)/100)} km`:clock(x);return f>0?`↩️ Volte em ${u(f)}`:v<tot?`🏠 Hora de voltar: faltam ${u(tot-v)}`:"✅ Ida e volta completa"};
const tickVolta=liveTick;liveTick=()=>{tickVolta();const g=$("gGhost")&&gps(),s=mem.get("saida");if(!g?.on||s?.tipo!=="volta")return;let n=$("gVolta");if(!n){n=el("p","voltaL");n.id="gVolta";$("gGhost").after(n)}n.textContent=voltaLinha(s,g);
  if(s.m&&!self.Android?.runBack){const f=g.m>=s.m?2:g.m>=s.m/2?1:0;if(f>(s.dito||0)){mem.set("saida",{...s,dito:f});vib([400,150,400]);self.Android?.say?.(f===1?"Metade do caminho. Hora de voltar.":"Você completou a distância. Parabéns!")}}};

/* ---- rota de sempre ---- */
/* distância de Fréchet entre dois trajetos: o maior afastamento andando nos dois ao mesmo tempo (adaptado de curve-matcher, MIT) */
function frechet(a,b,d){let ant=[];for(let i=0;i<a.length;i++){const at=[];for(let j=0;j<b.length;j++){const v=d(a[i],b[j]);at.push(!i&&!j?v:!j?Math.max(ant[0],v):!i?Math.max(at[j-1],v):Math.max(Math.min(ant[j],ant[j-1],at[j-1]),v))}ant=at}return ant.at(-1)}
const rotaMemo=new Map();
function tracoDe(r,n=32){
  const k=r.h+"|"+r.points?.length;if(rotaMemo.has(k))return rotaMemo.get(k);const p=(r.points||[]).filter(q=>isFinite(q?.[0])&&isFinite(q?.[1]));let o=null;
  if(p.length>=5){const kx=Math.cos(p[0][0]*Math.PI/180)*111320,q=p.map(a=>[a[1]*kx,a[0]*110540]),m=[0];for(let i=1;i<q.length;i++)m.push(m[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const T=m.at(-1);if(T>300){o=[];let i=1;for(let s=0;s<n;s++){const x=T*s/(n-1);while(i<m.length-1&&m[i]<x)i++;const f=m[i]>m[i-1]?(x-m[i-1])/(m[i]-m[i-1]):0;o.push([q[i-1][0]+(q[i][0]-q[i-1][0])*f,q[i-1][1]+(q[i][1]-q[i-1][1])*f])}}}
  if(rotaMemo.size>400)rotaMemo.clear();rotaMemo.set(k,o);return o;
}
function mesmaRota(a,b){
  if(a.tipo!=="Rua"||b.tipo!=="Rua"||Math.abs(a.m-b.m)>Math.max(a.m,b.m)*.12)return false;const x=tracoDe(a),y=tracoDe(b);if(!x||!y)return false;const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),lim=clamp(a.m*.03,90,160);if(d(x[0],y[0])>250&&d(x[0],y.at(-1))>250)return false;return frechet(x,y,d)<=lim||frechet(x,[...y].reverse(),d)<=lim;
}
function rotas(){const g=[];for(const r of tr().runs){if(r.tipo!=="Rua"||!r.points)continue;const q=g.find(o=>mesmaRota(o.l[0],r));q?q.l.push(r):g.push({l:[r]})}return g.filter(o=>o.l.length>1).map(rotaInfo).sort((a,b)=>b.l.length-a.l.length)}
/* tempos na mesma distância: o GPS mede uns metros a mais ou a menos a cada vez */
function rotaInfo(o){const m=median(o.l.map(r=>r.m)),t=r=>r.ms*m/r.m,best=o.l.reduce((a,b)=>t(b)<t(a)?b:a);return{...o,m,t,best,nome:o.l.findLast(r=>r.rota)?.rota||`Rota de ${kgFmt(Math.round(m/100)/10)} km`}}
const rotaDesenho=r=>{const p=tracoDe(r,32);if(!p)return"";const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),s=48/Math.max(Math.max(...xs)-x0,Math.max(...ys)-y0,1),l=p.map(a=>`${(6+(a[0]-x0)*s).toFixed(1)},${(54-(a[1]-y0)*s).toFixed(1)}`);return`<svg class="rotaD" viewBox="0 0 60 60" aria-hidden="true"><polyline points="${l.join(" ")}" fill="none" stroke="var(--orange)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${l[0].split(",")[0]}" cy="${l[0].split(",")[1]}" r="4.5" fill="var(--leaf)"/></svg>`};
/* a última corrida contra as anteriores da mesma rota */
function rotaFim(r){const o=rotas().find(o=>o.l.some(q=>q.h===r.h&&q.d===r.d));if(!o)return null;const antes=o.l.filter(q=>q!==r&&!(q.h===r.h&&q.d===r.d));if(!antes.length)return null;const b=Math.min(...antes.map(o.t)),d=Math.round((o.t(r)-b)/1000);return{o,n:o.l.length,d,b}}
const rotaFrase=f=>f.d<0?`Recorde nesta rota: ${clock(-f.d*1000)} mais rápido!`:f.d<=2?"Igualou o seu melhor nesta rota.":`${clock(f.d*1000)} atrás do seu melhor aqui (${clock(f.b)}).`;
function rotasCard(){
  const l=rotas();if(!l.length)return null;const c=node('<div class="card"><h2>🗺️ Suas rotas de sempre</h2></div>');for(const o of l.slice(0,4)){const u=o.l.at(-1),b=button(`${rotaDesenho(o.best)}<span><b>${esc(o.nome)}</b><small>${o.l.length} vezes · melhor ${clock(o.t(o.best))}</small><small>${u===o.best?`a última foi a melhor`:`última: ${clock(o.t(u))}`}</small></span>`,()=>rotaBox(o),"rotaB");c.append(b)}return c;
}
function rotaBox(o){
  const l=o.l.slice(-8),mx=Math.max(...l.map(o.t)),d=dialog(o.nome,`<p class="note">${kgFmt(Math.round(o.m/10)/100)} km · ${o.l.length} vezes</p><div class="rotaT">${l.map(r=>`<div><small>${br(r.d)}</small><span><i class="${r===o.best?"m":""}" style="width:${(o.t(r)/mx*100).toFixed(1)}%"></i></span><b>${clock(o.t(r))}</b></div>`).join("")}</div><p class="note">Barra menor = mais rápido. O verde é o seu melhor.</p>`);
  if(self.Android?.runStart)d.append(button("👻 Correr contra o melhor daqui",()=>saiRua(null,{tipo:"rota"},o.best),"primary"));
  d.append(button("✏️ Dar um nome",()=>form("Nome da rota",[["n","Nome","text",o.nome]],v=>{const n=v.n.trim().slice(0,30);if(!n)return;const x=tr(),k=new Set(o.l.map(r=>r.h+r.d));for(const r of x.runs)if(k.has(r.h+r.d))r.rota=n;saveTr(x);renderTreino()})));d.closeBtn();
}

/* ---- fim da corrida: tiros e rota numa janela só ---- */
const saveTrilha=saveRun;saveRun=r=>{
  const s=mem.get("saida"),n=tr().runs.length,bruto=r.tipo==="Rua"&&s?.tipo==="tiros"?gps()?.points||r.points:null;mem.set("saida",null);const tiros=bruto?tirosDe(bruto,fasesTiro(s.q),r.m):[];const o=saveTrilha({...r,...(tiros.length?{tiros}:{})});
  if(tr().runs.length<=n)return o;const u=tr().runs.at(-1),f=u.tipo==="Rua"?rotaFim(u):null;if(f?.o.l.some(q=>q.rota)&&!u.rota){const x=tr();x.runs.at(-1).rota=f.o.nome;saveTr(x)}
  if(tiros.length||f)setTimeout(()=>fimTrilha(u,tiros,f),650);return o;
};
function fimTrilha(r,tiros,f){
  if($("dlg").open)return;const mn=Math.min(...tiros.map(q=>q[0]/q[1])),d=dialog(f&&f.d<0?"🏆 Recorde na rota!":"Corrida guardada",`${f?`<div class="rotaF">${rotaDesenho(r)}<div><b>${esc(f.o.nome)}</b><small>${f.n}ª vez · ${clock(f.o.t(r))}</small></div></div><p>${rotaFrase(f)}</p>`:""}${tiros.length?`<h3>Seus tiros</h3><div class="rotaT">${tiros.map((q,i)=>`<div><small>${i+1}º</small><span><i class="${q[0]/q[1]===mn?"m":""}" style="width:${(mn/(q[0]/q[1])*100).toFixed(1)}%"></i></span><b>${tiroRitmo(q)}</b></div>`).join("")}</div><p>${tirosFrase(tiros)}</p>`:""}`);
  if(f&&f.d<0){sfx("levelUp");encadeia(zecaVivo(),festaDe("corrida"))}d.append(button("📤 Imagem para postar",()=>{$("dlg").close();postar(r)},"primary"));d.closeBtn();
}
const zonaTrilha=self.zoneText;self.zoneText=r=>[r.rota?`Rota: ${r.rota}`:"",r.tiros?.length?`Tiros: ${r.tiros.map(tiroRitmo).join(" · ")}`:"",zonaTrilha?.(r)||""].filter(Boolean).join(". ");

/* ---- na aba Corrida ---- */
const corridaTrilha=corrida;corrida=box=>{
  corridaTrilha(box);if(tread()||gps()?.on)return;weather();const rua=box.firstChild,h=horaCard();if(h){if(!xt().cidade)h.append(button("📍 Ver pelo tempo da sua cidade",pickCity,"wide"));box.prepend(h)}
  if(self.Android?.runPlan&&self.Android.runStart){const g=el("div","grid2");g.style.marginTop="8px";g.append(button("⚡ Tiros com voz<small>rápido e devagar</small>",tirosBox,"plan"),button("↩️ Ida e volta<small>aviso na metade</small>",voltaBox,"plan"));rua.querySelector(".note")?.before(g)}
  const c=rotasCard();if(c)rua.after(c);
};
const topicsTrilha=topics;topics=s=>{const t=topicsTrilha(s),b=tr().runs.some(r=>r.d>=dayAt(-21))&&!tr().runs.some(r=>r.d===todayK())?melhorCorrer():null;if(b&&!b.dia&&!molha(b)&&b.l.length>2)t.push({id:"horacorre",peso:42,say:[`Se for correr hoje, vá às ${b.h}h: ${Math.round(b.t)} °C${b.p<25?", sem chuva":""}.`]});return t};
(()=>{const css=document.createElement("style");css.textContent=`.horaC p{margin:0 0 10px}.horasC{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4px}.horasC>div{text-align:center;padding:8px 0;border-radius:12px;border:1px solid transparent}.horasC b{display:block;font-size:17px;margin:2px 0}.horasC small{font-size:13.5px;color:var(--muted);white-space:nowrap}.horasC .chu{color:var(--blue);font-weight:800}.horasC .boa{background:color-mix(in srgb,var(--leaf) 20%,transparent);border-color:var(--leaf)}.horaC .note{margin:10px 0 0;text-align:left}.voltaL{text-align:center;font-weight:900;font-size:19px;margin:6px 0}
.rotaB{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin-top:8px}.rotaB small{display:block;color:var(--muted);margin-top:2px}.rotaD{width:58px;height:58px;flex:none;background:var(--soft);border-radius:12px}.rotaT{display:grid;gap:8px;margin:10px 0}.rotaT>div{display:grid;grid-template-columns:52px 1fr 58px;gap:8px;align-items:center}.rotaT span{height:12px;border-radius:6px;background:var(--line);overflow:hidden}.rotaT i{display:block;height:100%;border-radius:6px;background:var(--orange)}.rotaT i.m{background:var(--leaf)}.rotaT b{text-align:right}.rotaF{display:flex;gap:12px;align-items:center;margin-bottom:8px}.rotaF small{display:block;color:var(--muted)}`;document.head.append(css)})();
