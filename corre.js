/* ---------- treino e corrida da versão 30 ---------- */
/* ---- músculo esquecido ---- */
function diasDoMusculo(){
  const u={};for(const l of tr().logs)for(const e of l.ex){const x=exById(e.id);if(!x)continue;const m=PART[x[2]]||x[2];if(MAIN.includes(m)&&(!u[m]||l.d>u[m]))u[m]=l.d}
  return Object.fromEntries(MAIN.map(m=>[m,u[m]?Math.round((Date.parse(todayK())-Date.parse(u[m]))/864e5):null]));
}
/* um exercício conhecido do músculo: primeiro do plano, depois os que a pessoa já fez, depois os comuns */
function exercicioDe(m,fora=[]){
  const plano=new Set(plansNow().flatMap(p=>p[2].map(x=>Array.isArray(x)?x[0]:x))),fez=new Set(tr().logs.flatMap(l=>l.ex.map(e=>e.id)));
  return exs.filter(e=>(PART[e[2]]||e[2])===m&&!fora.includes(e[0])&&exFamilia(e[0])).map(e=>[e[0],(plano.has(e[0])?6:0)+(fez.has(e[0])?4:0)+(e[4]?2:0)+(/Halteres|Barra|Máquina|Polia/.test(e[3])?1:0)]).sort((a,b)=>b[1]-a[1])[0]?.[0];
}
function esquecido(){
  const logs=tr().logs;if(logs.length<4||logs.at(-1).d<dayAt(-9)||light())return null;const pula=xt().musculoNao||{},desde=Math.round((Date.parse(todayK())-Date.parse(logs[0].d))/864e5);
  const l=Object.entries(diasDoMusculo()).map(([m,d])=>[m,d??desde,d==null]).filter(([m,d])=>d>=10&&!(pula[m]>=dayAt(-7))).sort((a,b)=>b[1]-a[1]);if(!l.length)return null;const[m,dias,nunca]=l[0],id=exercicioDe(m);return id?{m,dias,nunca,id,outros:l.slice(1).map(x=>x[0])}:null;
}
function esquecidoCard(){
  const q=esquecido(),ja=xt().extraEx;if(ja?.id)return node(`<div class="card" id="esquecido"><p style="margin:0" data-emoji>➕ No próximo treino entra <b>${esc(exName(ja.id))}</b>, para ${esc(ja.m.toLowerCase())}.</p></div>`);if(!q)return null;
  const c=node(`<div class="card" id="esquecido"><h2>🔎 ${esc(q.m)} ficou para trás</h2><p style="margin:0 0 10px">${q.nunca?`Ainda não apareceu em nenhum treino seu.`:`Faz <b>${q.dias} dias</b> que você não treina.`} Sugiro <b>${esc(exName(q.id))}</b>, 3 séries no próximo treino.</p><div class="grid2"></div></div>`);
  c.lastChild.append(button("➕ Pôr no treino",()=>{const s=session();if(s){s.ex.push(newEx([q.id,12]));mem.set("sessao",s);toast(exName(q.id)+" entrou no treino.")}else saveXt(x=>{x.extraEx={id:q.id,m:q.m}});renderTreino()},"primary"),button("Agora não",()=>{saveXt(x=>{x.musculoNao={...x.musculoNao,[q.m]:todayK()}});renderTreino()}));
  const z=button("Ver o movimento",()=>exInfo(q.id),"link");c.append(z);return c;
}
const iniciaCorre=startSession;startSession=(name,ids)=>{iniciaCorre(name,ids);const x=xt().extraEx,s=session();if(!x?.id||!s||!ids.length)return;saveXt(y=>{delete y.extraEx});if(!s.ex.some(e=>e.id===x.id)){s.ex.push(newEx([x.id,12]));mem.set("sessao",s);renderTreino()}};

/* ---- por que a carga subiu, ficou ou baixou ---- */
function porque(id,reps){
  const a=advice(id,reps),h=tr().logs.filter(l=>!l.leve&&l.ex.some(e=>e.id===id)).slice(-3).map(l=>[l.d,l.ex.find(e=>e.id===id)]),t={nova:"Primeira vez aqui",leve:"Por que mais leve?",dor:"Por que aliviar?",subir:`Por que subir para ${kgFmt(a.kg)} kg?`,manter:`Por que manter ${kgFmt(a.kg)} kg?`,baixar:`Por que baixar para ${kgFmt(a.kg)} kg?`}[a.act];
  const regra={nova:"Escolha uma carga em que sobrem 2 repetições no fim. Na próxima eu já calculo.",leve:"Descansar o corpo uma semana faz a carga voltar a subir.",dor:"Quando não doer mais, a carga volta aos poucos.",subir:`Subo só ${kgFmt(a.add||0)} kg de cada vez, para a postura não piorar.`,manter:`Quando você fechar ${reps} em todas as séries, sem ficar no limite, eu subo ${kgFmt(stepOf(id,a.kg))} kg.`,baixar:`Feche ${reps} repetições com essa carga e a gente volta a subir.`}[a.act];
  const r=readyScore(),d=dialog(t,`<p class="note">${esc(exName(id))}</p>${h.length?`<div class="hist3">${h.map(([d,e])=>{const ok=e.sets.filter(s=>s.reps>=reps).length;return`<div><small>${br(d)}</small><b>${kgFmt(Math.max(...e.sets.map(s=>s.kg)))} kg</b><span>${e.sets.map(s=>`<i class="${s.reps>=reps?"ok":""}">${s.reps}</i>`).join("")}</span><small>${ok} de ${e.sets.length} fechadas</small></div>`}).join("")}</div>`:""}<p>${esc(a.why)}</p><p>${esc(regra)}</p>${r.known&&r.s<60?`<p class="note" data-emoji>😴 Hoje seu corpo está em ${r.s} de 100. Se travar, é normal.</p>`:""}`);d.append(button("Ver o movimento",()=>exInfo(id,()=>porque(id,reps))));d.closeBtn();
}
const seloToca=(n,id,reps)=>{if(!n)return;n.setAttribute("role","button");n.tabIndex=0;n.classList.add("toca");n.setAttribute("aria-label",n.textContent+". Ver por quê");n.onclick=e=>{e.preventDefault();porque(id,reps)};n.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")n.onclick(e)}};
const cargasCorre=nextLoads;nextLoads=ids=>{const d=cargasCorre(ids);d.querySelectorAll(".item").forEach((n,i)=>{const x=ids[i];if(x)seloToca(n.querySelector(".selo"),...(Array.isArray(x)?x:[x,10]))});return d};
const sessCorre=sessionView;sessionView=(box,s)=>{sessCorre(box,s);const e=s.ex.find(q=>esc(exName(q.id))+" ⓘ"===box.querySelector(".nomeEx")?.innerHTML);if(e?.ad)seloToca(box.querySelector(".agora .selo"),e.id,e.alvo||10)};
const muscCorre=musculacao;musculacao=box=>{muscCorre(box);if(session())return;const c=esquecidoCard(),t=testeCard();const base=box.children[1]||null;if(t)box.insertBefore(t,base);if(c)box.insertBefore(c,base);const g=[...box.querySelectorAll(".grid2")].at(-1);g?.append(button("📏 Teste do mês",testeAbre))};

/* ---- mapa com o ritmo em cores e o Zeca correndo no caminho ---- */
const RITMOS=[["#1f5fb8","bem mais lento"],["#6ba1e6","mais lento"],["#85847f","na média"],["#ee8a5c","mais rápido"],["#cf3434","bem mais rápido"]];
function pistaDe(run){
  const raw=run.points||[];if(raw.length<2)return null;const p=cleanPath(raw,260,true),tem=p.every(q=>q[2]!=null)&&p.at(-1)[2]>p[0][2],{tiles,q}=mapBase(p),m=[0];for(let i=1;i<p.length;i++)m.push(m[i-1]+meters([p[i-1],p[i]]));
  const total=m.at(-1)||1,k=(run.m||total)/total,t0=p[0][2]||0,t=p.map((a,i)=>tem?(a[2]-t0)*1000:run.ms*m[i]/total),med=total/Math.max(1,t.at(-1));
  /* ritmo de cada trecho: pega vizinhos até juntar 25 segundos, para o tremor do GPS não virar cor */
  const v=p.slice(1).map((_,i)=>{let a=i,b=i+1;while(t[b]-t[a]<25000&&(a>0||b<p.length-1)){if(a>0)a--;if(b<p.length-1)b++}return(m[b]-m[a])/Math.max(1,t[b]-t[a])/med}),cor=v.map(x=>!tem?2:x<.88?0:x<.96?1:x<=1.04?2:x<=1.12?3:4);
  return{tiles,q,t,cor,tem,m:m.map(x=>x*k)};
}
function corridaMapa(run){
  const P=pistaDe(run),box=node(`<div class="replay"></div>`);if(!P)return box;const{q,t,m,cor}=P,fim=t.at(-1),pts=q.map(a=>a.join()).join(" ");
  let km="";for(let i=1,n=1;i<m.length;i++)while(m[i]>=n*1000&&n<100){const f=(n*1000-m[i-1])/(m[i]-m[i-1]||1),x=q[i-1][0]+(q[i][0]-q[i-1][0])*f,y=q[i-1][1]+(q[i][1]-q[i-1][1])*f;km+=`<circle cx="${n1(x)}" cy="${n1(y)}" r="12" fill="#2b2b2a" stroke="#fff" stroke-width="3"/><text x="${n1(x)}" y="${n1(y+5)}" font-size="14" font-weight="900" text-anchor="middle" fill="#fff">${n}</text>`;n++}
  box.innerHTML=`<div class="rmap"><svg viewBox="0 0 600 420" width="100%" role="img" aria-label="Percurso no mapa, com o ritmo em cores">${P.tiles}<g fill="none" stroke-linejoin="round" stroke-linecap="round"><polyline stroke="#fff" stroke-width="14" opacity=".9" points="${pts}"/><polyline class="fundoP" stroke="#c9c7c0" stroke-width="7" points="${pts}"/><g class="feitoP" stroke-width="8">${cor.map((c,i)=>`<line x1="${q[i][0]}" y1="${q[i][1]}" x2="${q[i+1][0]}" y2="${q[i+1][1]}" stroke="${RITMOS[c][0]}"/>`).join("")}</g></g>${km}<circle cx="${q[0][0]}" cy="${q[0][1]}" r="9" fill="#fff" stroke="#2b2b2a" stroke-width="5"/></svg></div>${P.tem?`<div class="legR"><span>${RITMOS.map(r=>`<i style="background:${r[0]}"></i>`).join("")}</span><small>mais lento</small><small>sua média</small><small>mais rápido</small></div>`:""}<div class="ctlR"></div><p class="agoraR" role="status"></p><small class="note">© OpenStreetMap</small>`;
  const map=box.querySelector(".rmap"),seg=[...box.querySelectorAll(".feitoP line")],txt=box.querySelector(".agoraR"),st=stage(myPet(streakInfo().best),false);st.classList.add("zmapa");st.hidden=true;map.append(st);const p=st.querySelector(".pet").puppet;p.quiet=1;
  const dur=clamp(run.ms/6e4*.7,9,20)*1000;let u=1,roda=null,ult=0;
  const range=node('<input type="range" min="0" max="1000" value="1000" aria-label="Ponto da corrida">'),play=button("▶ Ver o Zeca correr",()=>{if(roda){para();return}if(u>=1)u=0;st.hidden=false;ult=performance.now();p.postura("empe");roda=1;play.textContent="⏸ Pausar";requestAnimationFrame(passo)},"primary");box.querySelector(".ctlR").append(play,range);
  const para=()=>{roda=null;p.passo=null;play.textContent=u>=1?"▶ Ver de novo":"▶ Continuar"};
  const poeR=()=>{const at=u*fim;let i=1;while(i<t.length-1&&t[i]<at)i++;const f=clamp((at-t[i-1])/Math.max(1,t[i]-t[i-1]),0,1),x=q[i-1][0]+(q[i][0]-q[i-1][0])*f,y=q[i-1][1]+(q[i][1]-q[i-1][1])*f,d=m[i-1]+(m[i]-m[i-1])*f,dx=q[i][0]-q[i-1][0];seg.forEach((n,j)=>{const v=j<i-1||u>=1?"":"none";if(n.style.display!==v)n.style.display=v});st.style.left=x/6+"%";st.style.top=y/4.2+"%";if(Math.abs(dx)>1)p.lado=dx>0?-1:1;range.value=u*1000;
    const c=RITMOS[cor[i-1]];txt.textContent=`${kgFmt(Math.round(d/10)/100)} km · ${clock(at)}${P.tem&&u<1?` · ${c[1]}`:""}`};
  const passo=n=>{if(!roda||!box.isConnected)return;u=Math.min(1,u+(n-ult)/dur);p.passo=(p.passo||0)-(n-ult)/1000*2.6*[.75,.88,1,1.15,1.3][cor[Math.min(cor.length-1,Math.floor(u*cor.length))]];ult=n;poeR();if(u>=1){para();if(!calm())encadeia(p,festaDe("corrida"));return}requestAnimationFrame(passo)};
  range.oninput=()=>{if(roda)para();u=range.value/1000;st.hidden=false;p.postura("empe");poeR()};if(calm())play.hidden=true;poeR();return box;
}
/* na corrida ao vivo ele corre na ponta do trajeto */
let vivoMapa=null;
const tickCorre=liveTick;liveTick=()=>{tickCorre();const m=$("gMap"),s=m?.querySelector("svg");if(!s||calm())return;const c=[...s.querySelectorAll("circle")].at(-1);if(!c)return;
  if(vivoMapa&&!vivoMapa.querySelector(".pet")?.puppet?.on)vivoMapa=(vivoMapa.remove(),null);
  if(!vivoMapa?.isConnected||vivoMapa.parentNode!==m){vivoMapa??=(()=>{const v=stage(myPet(streakInfo().best),false);v.classList.add("zmapa");v.querySelector(".pet").puppet.quiet=1;return v})();m.style.position="relative";m.append(vivoMapa)}
  const g=gps(),p=vivoMapa.querySelector(".pet").puppet,l=g?.points||[],para=!g||g.paused||g.auto,r=s.getBoundingClientRect(),b=m.getBoundingClientRect();vivoMapa.style.left=c.getAttribute("cx")/600*r.width+"px";vivoMapa.style.top=r.top-b.top+c.getAttribute("cy")/420*r.height+"px";
  p.postura("empe");if(l.length>3){const dx=l.at(-1)[1]-l.at(-4)[1];if(Math.abs(dx)>1e-5)p.lado=dx>0?-1:1}if(para){p.passo=null}else if(p.passo==null){let t0=performance.now();const roda=t=>{if(p.passo==null)return;if(!vivoMapa?.isConnected)return void(p.passo=null);p.passo-=(t-t0)/1000*2.4;t0=t;requestAnimationFrame(roda)};p.passo=0;requestAnimationFrame(roda)}};

/* ---- cadência: passos por minuto ---- */
const cadFrase=c=>c>=170?"Passo leve e rápido. Está ótimo.":c>=155?"Bom ritmo de passos.":"Tente passos mais curtos e rápidos: cansa menos o joelho.";
let cadEst=0,cadRef=0,cadBaixa=0,cadAviso=0,cadL=[];
self.onCadence=n=>{cadEst=n;const t=tread();if(!t||t.paused||n<130){cadBaixa=0;return}cadL.push(n);if(cadL.length>900)cadL.shift();cadRef=cadRef?cadRef+(n-cadRef)*.02:n;const now=Date.now();
  if(cadL.length>60&&n<cadRef*.94){cadBaixa||=now;if(now-cadBaixa>15000&&now-cadAviso>15e4){cadAviso=now;const f=`Seus passos caíram para ${n} por minuto. Passo mais curto e rápido.`;toast("🦶 "+f);self.Android?.say?.(f)}}else cadBaixa=0};
const cadTick=liveTick;liveTick=()=>{cadTick();const g=$("gStats")&&gps(),n=g?.cad||0,a=$("gMais")||$("tMais");if(!a||!self.Android)return;const v=$("gStats")?n:cadEst;if($("gStats")?g?.passos==null:!self.Android.cadence)return;let l=a.querySelector(".cadL");if(!l){l=node('<p class="cadL"></p>');a.append(l)}l.innerHTML=v>=60?`🦶 <b>${v}</b> passos por minuto`:"🦶 Contando seus passos…"};
const saveCorre=saveRun;saveRun=r=>{const g=r.tipo==="Rua"?null:cadL,cad=r.cad||(g?.length>60?Math.round(g.reduce((s,x)=>s+x,0)/g.length):0);cadL=[];cadRef=cadBaixa=cadEst=0;self.Android?.cadence?.(false);return saveCorre({...r,...(cad?{cad}:{})})};
/* na esteira o celular no bolso conta os passos */
const corridaCorre=corrida;corrida=box=>{corridaCorre(box);self.Android?.cadence?.(!!tread()&&!tread().paused);if(tread()&&self.Android?.cadence&&!mem.get("cadDica")){mem.set("cadDica",1);toast("Com o celular no bolso eu conto seus passos por minuto.")}};

/* ---- plano de 5 km que se adapta ---- */
/* aj: -1 mais leve, 0 normal */
function planoDe(n){
  const base=RUN5K[n],aj=xt().plano5?.n===n?xt().plano5.aj:0;if(!base||!aj)return base;const r15=v=>Math.max(30,Math.round(v/15)*15);let[q,on,off]=base;
  if(q===1){return[2,r15(on*.42),90]}return[q,r15(on*.85),r15(off*1.25)];
}
planDone=()=>{
  const n=xt().run5k||0,d=dialog("Corrida do plano feita! 👏",'<p>Como foi? Eu ajusto a próxima.</p>'),vai=(nota)=>{
    let prox=n+1,aj=0,msg="Seguimos no plano.";const era=xt().plano5?.n===n?xt().plano5.aj:0,facil=xt().plano5?.facil||0;
    if(nota==="dificil"){prox=n;aj=-1;msg=era?"A próxima continua mais leve, até ficar confortável.":"A próxima repete esta, com menos corrida e mais pausa."}
    else if(era){prox=nota==="facil"?n+1:n;aj=0;msg=nota==="facil"?"Ótimo, volto ao plano normal e sigo em frente.":"Boa. Na próxima tentamos a versão normal desta corrida."}
    else if(nota==="facil"&&facil>=1&&n+2<RUN5K.length){prox=n+2;msg="Duas fáceis seguidas: pulei uma corrida."}
    saveXt(x=>{x.run5k=prox;x.plano5={n:prox,aj,facil:nota==="facil"&&prox!==n+2?facil+1:0,l:[...(x.plano5?.l||[]),[todayK(),n,nota]].slice(-30)}});$("dlg").close();toast(prox>=RUN5K.length?"🏅 Plano de 5 km completo!":msg);renderTreino()};
  d.append(button("😌 Fácil",()=>vai("facil")),button("👍 Na medida",()=>vai("boa"),"primary"),button("🥵 Difícil",()=>vai("dificil")));
};
const planoCorre=plan5k;plan5k=()=>{const c=planoCorre(),q=xt().plano5,n=xt().run5k||0;if(q?.n===n&&q.aj&&n<RUN5K.length)c.querySelector("h2").after(node('<p class="note" style="text-align:left">🪶 Ajustada: mais leve, porque a última foi difícil.</p>'));return c};

/* ---- teste do mês ---- */
const TESTES=[["f","Flexões","Quantas você faz sem parar, com o peito perto do chão. Pode apoiar o joelho, mas faça sempre igual.","vezes","flexao"],["p","Prancha","Corpo reto, apoiado nos antebraços. Pare quando o quadril cair.","s","prancha"],["m","Marcha de 2 minutos","Marche no lugar por 2 minutos, com o joelho na altura do quadril. Conte só o joelho direito.","vezes","correr"]];
const testes=()=>xt().testes||[],testeDia=()=>testes().at(-1)?.d;
const testeVence=()=>{const d=testeDia();return tr().logs.length+tr().runs.length>=4&&(!d||d<=dayAt(-28))};
function testeCard(){
  if(!testeVence()||xt().testeNao>=dayAt(-6))return null;const c=node(`<div class="card" id="testeMes"><h2>📏 Teste do mês</h2><p style="margin:0 0 10px">Flexão, prancha e fôlego, em 6 minutos. ${testes().length?"Vamos ver quanto você evoluiu?":"É o ponto de partida para medir sua evolução."}</p><div class="grid2"></div></div>`);c.lastChild.append(button("▶ Fazer agora",()=>testePasso(0,{}),"primary"),button("Outro dia",()=>{saveXt(x=>{x.testeNao=todayK()});renderTreino()}));return c;
}
const testeTxt=(k,v)=>v==null?"–":k==="p"?clock(v*1000):String(v);
function testeAbre(){
  const l=testes(),d=dialog("Teste do mês",l.length?`<table class="tteste"><tr><th></th>${l.slice(-4).map(t=>`<th>${br(t.d)}</th>`).join("")}</tr>${TESTES.map(([k,n])=>`<tr><th>${n}</th>${l.slice(-4).map(t=>`<td>${testeTxt(k,t[k])}</td>`).join("")}</tr>`).join("")}</table>`:"<p>Três provas rápidas, uma vez por mês: flexão, prancha e fôlego. Eu guardo e comparo.</p>");
  d.append(button(testeVence()||!l.length?"▶ Fazer agora":"▶ Refazer hoje",()=>testePasso(0,{}),"primary"));d.closeBtn();
}
function testePasso(i,r){
  if(i>=TESTES.length)return testeFim(r);const[k,n,como,un,z]=TESTES[i],ant=testes().filter(t=>t.d!==todayK()).at(-1)?.[k],seg=k==="p"?0:k==="m"?120:null;
  const d=dialog(`${i+1} de 3 · ${n}`,`<div class="zteste"></div><p>${como}</p>${ant!=null?`<p class="note">Da última vez: ${testeTxt(k,ant)}</p>`:""}${seg!=null?'<b class="relT">0:00</b>':""}${k!=="p"?`<label>${n==="Flexões"?"Quantas flexões?":"Quantas vezes o joelho direito subiu?"}<input id="tVal" type="number" inputmode="numeric" min="0" max="500"></label>`:""}${i?"":'<p class="note">Aqueça antes. Pare se sentir dor, tontura ou falta de ar forte.</p>'}`);
  const st=stage(myPet(streakInfo().best),false);$("dlg").querySelector(".zteste").append(st);const p=st.querySelector(".pet").puppet;p.nextIdle=1e12;const g=z==="correr"?ZECA.find(q=>q.id==="correr"):exGesto(z==="flexao"?"Pushups":"Plank",z==="flexao"?20:40),mostra=()=>{if(p.root.isConnected&&!calm()){p.play(g,{quiet:1});setTimeout(mostra,g.ms+80)}};mostra();
  let t0=0,on=null;const rel=$("dlg").querySelector(".relT"),vai=v=>{if(v==null||!(v>=0)){return toast("Escreva o número.")}clearInterval(on);r[k]=Math.round(v);testePasso(i+1,r)},conta=()=>{const s=(Date.now()-t0)/1000;rel.textContent=clock((seg?Math.max(0,seg-s):s)*1000);if(seg&&s>=seg){clearInterval(on);on=null;vib([400,150,400]);self.Android?.say?.("Acabou! Anote quantas vezes.");$("tVal")?.focus()}};
  if(rel){rel.textContent=clock((seg||0)*1000);const b=button("▶ Começar",()=>{if(k==="p"&&on){const s=(Date.now()-t0)/1000;return vai(s)}t0=Date.now();clearInterval(on);on=setInterval(()=>{if(!rel.isConnected)return clearInterval(on);conta()},250);b.textContent=k==="p"?"⏹ Caí! Parar":"↻ Recomeçar"},"primary");d.append(b)}
  if(k!=="p")d.append(button("Próximo",()=>vai($("tVal").value===""?null:num($("tVal").value)),rel?"":"primary"));d.append(button("Pular esta",()=>{clearInterval(on);testePasso(i+1,r)}),button("Sair",()=>{clearInterval(on);$("dlg").close()}));
}
function testeFim(r){
  if(!Object.keys(r).length)return $("dlg").close();const ant=testes().filter(t=>t.d!==todayK()).at(-1);saveXt(x=>{x.testes=[...(x.testes||[]).filter(t=>t.d!==todayK()),{d:todayK(),...r}].slice(-24)});
  const l=TESTES.filter(t=>r[t[0]]!=null).map(([k,n])=>{const a=ant?.[k],q=r[k]-(a??0);return`<div class="item"><div class="t">${n}<small>${a==null?"Primeira medida":q>0?`${testeTxt(k,q)} a mais que em ${br(ant.d)}`:q<0?`${testeTxt(k,-q)} a menos que em ${br(ant.d)}`:"Igual à última vez"}</small></div><b>${testeTxt(k,r[k])}</b></div>`}).join(""),sub=TESTES.filter(([k])=>ant?.[k]!=null&&r[k]>ant[k]).length;
  const d=dialog(sub?"Você evoluiu! 🏅":"Anotado!",`<div class="zteste"></div>${l}<p class="note">O próximo é daqui a um mês.</p>`),st=stage(myPet(streakInfo().best),false);$("dlg").querySelector(".zteste").append(st);setTimeout(()=>st.isConnected&&poke(st,sub?"trofeu":"festa"),300);d.closeBtn();renderTreino();
}
(()=>{const css=document.createElement("style");css.textContent=`.selo.toca{cursor:pointer;text-decoration:underline dotted;text-underline-offset:4px;padding:10px 12px;margin:-6px 0;text-decoration:none}
.hist3{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin:0 0 12px}.hist3>div{background:var(--soft);border-radius:14px;padding:10px 6px;text-align:center;display:grid;gap:4px}.hist3 small{color:var(--muted)}.hist3 i{display:inline-block;font-style:normal;font-weight:700;min-width:26px;padding:3px 0;margin:0 1px;border-radius:8px;border:1px solid var(--line)}.hist3 i.ok{background:var(--leaf);border-color:transparent;color:#fff}
.rmap{position:relative;margin-top:14px}.rmap:has(.zmapa:not([hidden])),#gMap{margin-top:52px}.rmap>svg{display:block;border-radius:14px;background:var(--soft)}.stage.zmapa{position:absolute;width:74px;height:74px;margin:0;transform:translate(-47%,-94%);pointer-events:none;z-index:1}.stage.zmapa[hidden]{display:none}.zmapa>.scene,.zmapa>.fire,.zmapa .z-extra,.zteste .z-extra,.zbox .z-extra{display:none!important}
.legR{display:grid;grid-template-columns:repeat(3,1fr);margin:8px 0 0}.legR span{grid-column:1/-1;display:grid;grid-template-columns:repeat(5,1fr);gap:2px}.legR i{height:7px}.legR i:first-child{border-radius:4px 0 0 4px}.legR i:last-child{border-radius:0 4px 4px 0}.legR small{color:var(--muted);font-size:14px}.legR small:nth-of-type(2){text-align:center}.legR small:nth-of-type(3){text-align:right}
.ctlR{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;margin-top:10px}.ctlR input{width:100%;accent-color:var(--brand)}.agoraR{margin:8px 0 0;font-weight:800;font-variant-numeric:tabular-nums;text-align:center}.cadL{text-align:center;margin:8px 0 0}.cadL b{font-size:20px}
.zteste{display:grid;place-items:center}.zteste .stage{width:150px;height:150px}.zteste .scene{display:none}.relT{display:block;text-align:center;font-size:56px;line-height:1.1;font-variant-numeric:tabular-nums;margin:0 0 8px}.tteste{width:100%;border-collapse:collapse}.tteste th,.tteste td{padding:8px 4px;text-align:right;border-bottom:1px solid var(--line)}.tteste th:first-child{text-align:left}`;document.head.append(css)})();
