/* ---------- o Zeca cresce com os seus treinos: nasce bebê e chega a 1,93 m; forte se você foca, gordinho se você para ---------- */
/* Tudo sai dos treinos registrados, então vale mesmo sem internet e volta igual em outro celular.
   Crescer: 150 treinos de musculação (perto de 1 ano com 3 por semana); cada corrida vale metade e só contam 4 por semana, para não dar para apressar.
   Músculo: sobe devagar a cada treino e começa a cair depois de 10 dias parado. Gordura: começa depois de 9 dias parado e sai treinando. A altura nunca volta. */
const EVO={fim:150,min:58,max:193,fases:[["Bebê",0],["Criança",.12],["Jovem",.38],["Adulto",.75]]};
let evoMemo=null;
function evoDe(logs,runs,hoje=todayK(),d0){
  const dia={};for(const r of runs)if(r.d<=hoje&&num(r.m)>=500)dia[r.d]=.5;for(const l of logs)if(l.d<=hoje)dia[l.d]=1;const ks=Object.keys(dia).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).sort(),ini=[ks[0],d0].filter(Boolean).sort()[0]||hoje;
  let n=0,m=0,f=0,par=0,sem="",s=0;const N=Math.min(4000,Math.round(diaN(hoje)-diaN(ini)));for(let i=0;i<=N;i++){const k=maisDia(ini,i),w=dia[k]||0,sg=mondayOf(k);if(sg!==sem){sem=sg;s=0}
    if(w){const c=Math.min(w,4-s);s+=c;n+=Math.max(0,c);m+=(1-m)*.012*w;f*=1-.13*w;par=0}else if(k<hoje){par++;if(par>10)m*=.985;if(par>9)f+=(1-f)*.02}}
  const g=clamp(n/EVO.fim,0,1),fase=EVO.fases.findLastIndex(q=>g>=q[1]);return{n,g,m,f,par,fase,cm:Math.round(EVO.min+(EVO.max-EVO.min)*g**.85),ini};
}
function evo(){const t=tr(),k=[todayK(),t.logs.length,t.runs.length,t.logs.at(-1)?.d,t.runs.at(-1)?.d,xt().evoD0].join();if(evoMemo?.k!==k)evoMemo={k,v:evoDe(t.logs,t.runs,todayK(),xt().evoD0)};return evoMemo.v}
const alturaTxt=cm=>cm<100?`${cm} cm`:`${(cm/100).toFixed(2).replace(".",",")} m`,evoEstado=e=>e.f>=.5?"gordinho":e.f>=.2?"ganhando barriga":e.m>=.7?"muito forte":e.m>=.4?"forte":e.m>=.15?"em forma":"começando";
/* as fases agora vêm do crescimento, não mais dos pontos */
phaseEvo=()=>evo().fase;
/* quando ele fica adulto, no ritmo das últimas 6 semanas */
function evoQuando(e=evo()){if(e.g>=1)return"";const n6=evoDe(tr().logs.filter(l=>l.d>dayAt(-42)),tr().runs.filter(r=>r.d>dayAt(-42))).n,sem=n6/6;if(tr().logs.length<4||sem<.5)return"";const d=new Date();d.setDate(d.getDate()+(EVO.fim-e.n)/sem*7);return`${MES[d.getMonth()]} de ${d.getFullYear()}`}

/* aplica no boneco: tamanho do corpo, cabeça grande de bebê, músculo e barriga */
const wearEvo=self.wear;wear=self.wear=()=>{wearEvo();if(!ready)return;const e=evo();document.querySelectorAll(".pet").forEach(b=>{const p=b.puppet;if(p?.rig)formaZeca(p,p.fixo||[e.g,e.m,e.f])})};
function formaZeca(p,[g,m,f]){
  const key=[g.toFixed(3),m.toFixed(2),f.toFixed(2),p.lookKey].join();if(p.evoKey===key)return;p.evoKey=key;m=m**.8;f=Math.min(1,f*1.5);const e=ease(g);p.evoG=.64+.36*e;p.evoK=1.3-.38*e-.07*m;p.musc=m;p.gordo=f;
  const w=Math.round(66+8*e+m*42+f*20),r=w/2;for(const k of["a","b"]){const q=p.q[k];q.children[0].setAttribute("stroke-width",w);q.children[1].setAttribute("stroke-width",Math.round(62+6*e+m*16+f*14));let o=q.querySelector(".muque");if(!o){o=document.createElementNS(ZSVG,"path");o.setAttribute("class","muque");o.setAttribute("fill","none");o.setAttribute("stroke-linecap","round");o.setAttribute("pathLength","100");o.setAttribute("stroke-dasharray","26 200");o.setAttribute("stroke-dashoffset","-18");q.insertBefore(o,q.children[1].nextSibling)}o.setAttribute("stroke",q.children[0].getAttribute("stroke"));o.setAttribute("stroke-width",Math.round(w+m*40));o.style.display=m>.25?"":"none"}
  if(!p.on)p.draw(performance.now());
}
/* altura da voz: bebê fala fino, adulto fala grosso */
self.evoVoz=()=>ready?1.36-.52*evo().g**.8:1;

/* ---- cartão da evolução ---- */
const figEvo=(q,alt)=>{const s=stage("macaco",false);s.classList.add("figE");s.style.setProperty("--t",alt+"px");const p=s.querySelector(".pet").puppet;p.fixo=q;p.quiet=1;p.nextIdle=1e12;p.pose0="mostra";return s};
function evoFrase(e=evo()){
  const pr=EVO.fases[e.fase+1],falta=pr?Math.ceil(pr[1]*EVO.fim-e.n):Math.ceil(EVO.fim-e.n),l=[];
  if(e.f>=.2)l.push(`${e.par} dias sem treinar, e a barriga apareceu. Voltando a treinar, ela some em poucas semanas.`);else if(e.par>=7)l.push(`Faz ${e.par} dias sem treino. Depois de 9, ele começa a engordar.`);else l.push(e.m>=.4?"Você está focado, e ele está ficando forte.":"Cada treino seu faz ele crescer um pouco.");
  if(e.g<1)l.push(pr?`Faltam ${falta} ${falta===1?"treino":"treinos"} para virar ${pr[0].toLowerCase()}.`:`Faltam ${falta} ${falta===1?"treino":"treinos"} para 1,93 m.`);else l.push("Chegou ao tamanho máximo. Agora é manter a força.");return l;
}
function evoCard(){
  const b=$("evoBox");if(!b||!ready)return;const e=evo(),k=JSON.stringify([e.n,e.m.toFixed(2),e.f.toFixed(2),e.par]);if(b.dataset.k===k)return;b.dataset.k=k;const q=evoQuando(e),[a,c]=evoFrase(e);
  b.innerHTML=`<h2>📏 O Zeca cresce com você</h2><div class="evoT"><div class="regua">${[193,150,100,50].map(v=>`<i style="bottom:${v/200*100}%">${v>=100?(v/100).toFixed(2).replace(".",","):v}</i>`).join("")}<u style="bottom:${e.cm/200*100}%"></u></div><div class="figsE"></div><div class="evoN"><b>${alturaTxt(e.cm)}</b><span>${EVO.fases[e.fase][0]}</span><small>${evoEstado(e)}</small></div></div>${rowbar("Altura",e.g*100,`${Math.round(e.g*100)}%`,"--blue")}${rowbar("Força",e.m*100,`${Math.round(e.m*100)}%`,"--leaf")}${rowbar("Barriga",e.f*100,`${Math.round(e.f*100)}%`,"--orange")}<p>${esc(a)} ${esc(c)}</p>${q?`<p class="note">No seu ritmo, ele chega a 1,93 m em ${q}.</p>`:""}`;
  const s=figEvo([e.g,e.m,e.f],1);b.querySelector(".figsE").append(s);wear();const p=s.querySelector(".pet").puppet;s.style.width=s.style.height="200px";for(let i=0;i<40;i++){p.ct=0;p.tn=0;p.draw(performance.now())}const R=p.root.getBoundingClientRect(),topo=Math.min(...[...p.q.head.querySelectorAll("path")].map(n=>n.getBoundingClientRect()).filter(r=>r.width>R.width*.2).map(r=>r.top)),alt=R.width?(R.top+R.height*.9375-topo)/R.height:0,w=e.cm/200*175/(alt>.2?alt:.86*p.evoG);s.style.cssText=`width:${w}px;height:${w}px;margin:0 0 ${-w*.06}px ${-w*.1}px`; /* a cabeça fica na altura certa da régua */
  wear();
}
function evoBox(){
  const e=evo(),o=folha("evo_","Evolução do Zeca"),c=el("div","card"),t=el("div","card","<h2>O caminho até 1,93 m</h2>"),l=el("div","etapas");c.id="evoBox_";o.append(c,t);t.append(l);
  c.innerHTML='<div class="atualE"></div>';c.firstChild.append(figEvo([e.g,e.m,e.f],210));const[a,d]=evoFrase(e),q=evoQuando(e);c.append(el("div","evoN",`<b>${alturaTxt(e.cm)}</b><span>${EVO.fases[e.fase][0]}, ${evoEstado(e)}</span>`),el("p",null,esc(a+" "+d)));if(q)c.append(el("p","note",`No seu ritmo, ele chega a 1,93 m em ${q}.`));
  EVO.fases.concat([["Adulto forte",1]]).forEach(([n,g],i)=>{const cm=Math.round(EVO.min+(EVO.max-EVO.min)*g**.85),x=el("div","etapa"+(e.g>=g?" ok":""));x.append(figEvo([g,[0,.1,.35,.6,.85][i],0],44+i*7),el("b",null,n),el("small",null,alturaTxt(cm)),el("small",null,i?`${Math.round(g*EVO.fim)} treinos`:"início"));l.append(x)});
  const p=el("div","card",'<h2>Se parar de treinar</h2>'),z=el("div","etapas tres");for(const[n,s,f]of[["Treinando","forte",[1,.85,0]],["3 semanas","barriga aparece",[1,.4,.35]],["2 meses","gordinho",[1,.05,.7]]]){const x=el("div","etapa ok");x.append(figEvo(f,100),el("b",null,n),el("small",null,s));z.append(x)}p.append(z,el("p","note","A altura nunca diminui. A barriga sai quando você volta. Corrida vale metade de um treino."));o.append(p);wear();
}
/* depois do treino: quanto ele cresceu; parado demais: ele avisa */
function evoAvisa(){
  if(!ready||!xt().evoD0)return;const e=evo(),cm=+(pref("evoCm")||0),f=e.f>=.5?2:e.f>=.2?1:0,af=+(pref("evoF")||0);if(!cm){pref("evoCm",e.cm);pref("evoF",f);return}
  if(e.cm>cm){pref("evoCm",e.cm);const d=e.cm-cm;setTimeout(()=>{const p=zecaVivo();if(p&&!calm()&&!session())self.zDiz(e.cm>=EVO.max?"Cheguei a 1,93 m! Obrigado, parceiro!":`Cresci ${d} cm! Agora tenho ${alturaTxt(e.cm)}.`)},4200)}
  if(f!==af){pref("evoF",f);setTimeout(()=>self.zDiz(f>af?f===2?"Olha a minha barriga… Bora voltar pra academia?":"Tô ganhando barriga. Sinto falta do treino!":f?"A barriga tá diminuindo!":"Olha só, a barriga sumiu! 💪"),5200)}
}
const topicsEvo=topics;topics=s=>{const t=topicsEvo(s),e=evo(),[a,c]=evoFrase(e);t.push({id:"evo",peso:e.f>=.2?50:e.par>=7?46:22,say:[e.f>=.2?"Faz tempo que a gente não treina… minha barriga já notou.":e.par>=7?`${e.par} dias sem treino. Eu cresço quando você treina!`:`Tenho ${alturaTxt(e.cm)}. ${c}`]});return t};
/* na tela Hoje: a altura fica no cartão dele */
const homeEvo=homeZeca;homeZeca=()=>{homeEvo();const b=$("streak")?.querySelector(".lv");if(!b)return;let c=$("evoChip");if(!c){c=button("",()=>evoBox());c.id="evoChip";b.before(c)}const e=evo(),k=EVO.fases[e.fase][0]+e.cm;if(c.dataset.k!==k){c.dataset.k=k;c.innerHTML=`📏 <b>${EVO.fases[e.fase][0]}</b> · ${alturaTxt(e.cm)}`}};
const renderEvo=self.renderIdeias;self.renderIdeias=()=>{renderEvo();if(!ready)return;evoAvisa();if(!$("v-hist").hidden)evoCard()};
const showEvo=show;show=(...a)=>{const r=showEvo(...a);if(!$("v-hist").hidden)evoCard();return r};
const readyEvo=self.afterReady;self.afterReady=()=>{if(!xt().evoD0)saveXt(x=>{x.evoD0=todayK();x.fase=evo().fase});readyEvo();if(!$("evoBox")){const c=el("div","card");c.id="evoBox";$("alvosBox").after(c)}evoCard();homeZeca();wear()};
(()=>{const css=document.createElement("style");css.textContent=`
#evoChip{display:block;white-space:nowrap;margin:8px 0 6px;padding:10px 12px;font-size:15px;font-weight:600;background:var(--soft);border:0;border-radius:99px}#evoChip b{font-weight:800}
.stage.figE{position:relative;width:calc(var(--t)*1.12);height:calc(var(--t)*1.12);margin:0 auto;pointer-events:none}.figE .z-extra,.figE>.scene,.figE>.mama,.figE>.fire{display:none!important}
.evoT{display:grid;grid-template-rows:175px;grid-template-columns:44px 1fr auto;gap:10px;height:175px;align-items:end;margin-bottom:12px}.regua{position:relative;height:100%;border-right:2px solid var(--line)}.regua i{position:absolute;right:6px;transform:translateY(50%);font-style:normal;font-size:13.5px;color:var(--muted)}.regua i::after{content:"";position:absolute;right:-6px;top:50%;width:6px;height:2px;background:var(--line)}.regua u{position:absolute;right:-2px;width:14px;height:4px;border-radius:2px;background:var(--brand);transform:translateY(50%)}.figsE{align-self:end;overflow:visible}
.evoN b{display:block;font-size:27px;line-height:1.1;white-space:nowrap;font-weight:900}.evoN span{display:block;font-weight:800}.evoN small{color:var(--muted);font-size:14.5px}.evoT .evoN{align-self:center;max-width:104px}.figsE{min-width:0}
#evo_{justify-content:flex-start;overflow:auto;gap:12px}#evo_>.card{width:100%;max-width:480px;text-align:left}#evoBox_{text-align:center!important}.atualE{height:236px;display:grid;align-items:end}.etapas{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;align-items:end}.etapas.tres{grid-template-columns:repeat(3,1fr)}.etapa{text-align:center;min-width:0}.etapa b{display:block;font-size:14.5px;line-height:1.2}.etapa small{display:block;color:var(--muted);font-size:14px;line-height:1.3}.etapa:not(.ok) .stage{filter:brightness(.25) opacity(.35)}
`;document.head.append(css)})();
if(ready)self.afterReady();
