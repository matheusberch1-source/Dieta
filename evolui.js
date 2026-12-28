/* ---------- o Caramelo cresce com o seu cuidado: filhote, jovem e adulto forte ---------- */
/* Tudo sai dos registros (zeca_vida.js), então vale sem internet e volta igual em outro celular.
   30 dias bem cuidados: jovem. 90 dias (uns 3 meses): adulto. Ele nunca volta de fase; com descuido fica fraco, e se recupera em poucos dias bons. */
const EVO={get fases(){return self.ZecaVida.FASES},fim:90};
function evo(){const V=self.ZecaVida,e=V.estado(),c=V.corpo();return{n:e.cresce,g:c.fase,m:c.fase,f:c.seco,seco:c.seco,par:e.falha,fase:V.faseAgora(e.cresce),ini:diaUm_()}}
const diaUm_=()=>Object.keys(data).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&(data[k].items?.length||data[k].water)).sort()[0]||todayK();
const evoEstado=e=>self.ZecaVida.gen(e.seco>=.55?"fraco e desidratado":e.seco>=.2?"cansado":e.par>=2?"com saudade":"saudável"),diasBons=n=>`${n} ${n===1?"dia bem cuidado":"dias bem cuidados"}`;
phaseEvo=()=>ready?evo().fase:0;
/* quando ele fica adulto, no ritmo dos últimos 14 dias */
function evoQuando(e=evo()){if(e.g>=1)return"";const V=self.ZecaVida;let b=0,n=0;for(let i=1;i<=14;i++){const q=V.nota(dayAt(-i));n++;b+=q>=.7?1:q>=.4?.4:0}if(b<4)return"";const d=new Date();d.setDate(d.getDate()+(EVO.fim-e.n)/(b/n));return`${MES[d.getMonth()]} de ${d.getFullYear()}`}
const evoState=()=>self.ZecaVida.corpo();
/* ele na fase e no estado pedidos. vivo=1 fica animado; outro número é a altura em px, e ele é desenhado uma vez, na pose da cena pedida */
const figEvo=(corpo,vivo,cena,em)=>{const s=el("div","stage figE"),c=document.createElement("canvas");c.className="z60-rive solta";s.append(c);if(vivo>1)s.style.width=Math.round(vivo)+"px";const liga=()=>{const Z=self.ZECA_DUO;if(!Z)return void setTimeout(liga,300);const st=Z.newState();if(cena)Z.triggerAct(st,cena);Z.palcos.add({cv:c,getModo:()=>"oi",st,ov:()=>({corpo}),uma:vivo!==1,em:em||.4});Z.iniciaLoop()};requestAnimationFrame(liga);return s};
function evoFrase(e=evo()){
  const pr=EVO.fases[e.fase+1],falta=Math.max(1,Math.ceil((pr?pr[1]:0)-e.n)),l=[];
  if(e.seco>=.2)l.push("Ele está fraco e com sede. Dois dias comendo bem e bebendo água, e ele se recupera.");else if(e.par>=2)l.push(`Faz ${e.par} dias sem cuidado. No terceiro ele começa a enfraquecer.`);else l.push("Cada dia comendo bem e bebendo água faz ele crescer.");
  l.push(pr?`${falta===1?"Falta":"Faltam"} ${diasBons(falta)} para ficar ${pr[0].toLowerCase()}.`:"Ele já está fortão. Agora é manter.");return l.map(self.ZecaVida.gen);
}
/* a mesma frase, dita por ele */
const evoEu=t=>t.replace(/El[ea] está frac/,"Estou frac").replace(/e el[ea] se recupera/,"e eu me recupero").replace(/No terceiro el[ea] começa/,"No terceiro eu começo").replace(/faz el[ea] crescer/,"me faz crescer").replace(/El[ea] já está/,"Já estou").replace("para ficar","para eu ficar");
const trilhaE=e=>`<div class="trilhaE" role="img" aria-label="${Math.round(e.g*100)}% do caminho até o corpo forte">${[0,.5].map(a=>`<i><b style="width:${Math.round(clamp((e.g-a)*2,0,1)*100)}%"></b></i>`).join("")}</div>`;
function evoCard(){
  const b=$("evoBox");if(!b||!ready)return;const e=evo(),k=JSON.stringify([e.n.toFixed(1),e.seco.toFixed(2),e.par,nomeEvo()]);if(b.dataset.k===k)return;b.dataset.k=k;const q=evoQuando(e),[a,c]=evoFrase(e);
  b.innerHTML=`<h2>${esc(nomeEvo())} cresce com você</h2><div class="evoT"><div class="figsE"></div><div class="evoN"><b>${EVO.fases[e.fase][0]}</b><span>${evoEstado(e)}</span><small>${diasBons(Math.floor(e.n))}</small></div></div>${trilhaE(e)}<p>${esc(a)} ${esc(c)}</p>${q?`<p class="note">No seu ritmo, fica fortão em ${q}.</p>`:""}`;
  b.querySelector(".figsE").append(figEvo(evoState(),1));
}
const faseN=n=>n,nomeEvo=()=>self.ZECA_DUO?.loadCfg().nome||"Caramelo";
function evoBox(){
  const e=evo(),o=folha("evo_",nomeEvo()+" está crescendo"),c=el("div","card"),t=el("div","card","<h2>As três fases</h2>"),l=el("div","etapas");c.id="evoBox_";o.append(c,t);t.append(l);
  c.innerHTML='<div class="atualE"></div>';c.firstChild.append(figEvo(evoState(),1));const[a,d]=evoFrase(e),q=evoQuando(e);c.append(el("div","evoN",`<b>${EVO.fases[e.fase][0]}</b><span>${evoEstado(e)}, ${diasBons(Math.floor(e.n))}</span>`),el("div",null,trilhaE(e)),el("p",null,esc(a+" "+d)));if(q)c.append(el("p","note",self.ZecaVida.gen(`No seu ritmo, fica fortão em ${q}.`)));
  EVO.fases.forEach(([n,d],i)=>{const x=el("div","etapa"+(e.fase>=i?" ok":""));x.append(figEvo({fase:i/2,seco:0},0),el("b",null,n),el("small",null,i?`${d} dias`:"começo"));l.append(x)});
  const p=el("div","card","<h2>Se ficar sem cuidado</h2>"),z=el("div","etapas tres");for(const[n,s,f,cena]of[["Cuidado","animado",0,"oi"],["4 dias",self.ZecaVida.gen("cansado"),.4,"triste"],["1 semana",self.ZecaVida.gen("fraco e com sede"),1,"fraco"]]){const x=el("div","etapa ok");x.append(figEvo({fase:e.g,seco:f},0,cena,1.1),el("b",null,n),el("small",null,s));z.append(x)}p.append(z,el("p","note",self.ZecaVida.gen("Sem cuidado ele emagrece de novo, mas não perde o que já conquistou. Dois dias bem cuidados e ele volta.")));o.append(p);
}
/* cresceu ou enfraqueceu desde a última vez: ele conta */
function evoAvisa(){
  if(!ready||!xt().evoD0)return;const e=evo(),f=e.seco>=.55?2:e.seco>=.2?1:0,af=+(pref("carSeco")||0);if(f!==af){pref("carSeco",f);setTimeout(()=>self.zDiz(f>af?f===2?"Tô sem forças… Me dá um copo de água?":"Tô meio fraquinho. Vamos comer direito hoje?":f?"Já tô melhorando!":"Olha só, tô novinho em folha! 💪"),4200)}
}
const topicsEvo=topics;topics=s=>{const t=topicsEvo(s),e=evo(),[a,c]=evoFrase(e);t.push({id:"evo",peso:e.seco>=.2?66:e.par>=2?50:22,say:[e.seco>=.2?"Tô com sede e sem forças. Bora se cuidar hoje?":evoEu(c)]});return t};
const homeEvo=homeZeca;homeZeca=()=>{homeEvo();const b=$("streak")?.querySelector(".lv");if(!b)return;let c=$("evoChip");if(!c){c=button("",()=>evoBox());c.id="evoChip";b.before(c)}const e=evo(),k=e.fase+"|"+Math.floor(e.n)+"|"+e.seco.toFixed(1);if(c.dataset.k!==k){c.dataset.k=k;const pr=EVO.fases[e.fase+1];c.innerHTML=`<b>${EVO.fases[e.fase][0]}</b><span>${pr?`${pr[0].toLowerCase()} em ${Math.ceil(pr[1]-e.n)} ${Math.ceil(pr[1]-e.n)===1?"dia bom":"dias bons"} ›`:"Corpo no máximo"}</span>`}};
const renderEvo=self.renderIdeias;self.renderIdeias=()=>{renderEvo();if(!ready)return;evoAvisa();if(!$("v-hist").hidden)evoCard()};
const showEvo=show;show=(...a)=>{const r=showEvo(...a);if(!$("v-hist").hidden)evoCard();return r};
/* quem vem das versões antigas tinha outra contagem de fase: acerta sem fazer festa */
const readyEvo=self.afterReady;self.afterReady=()=>{if(!xt().evoD0||!xt().caramelo)saveXt(x=>{x.evoD0??=todayK();x.caramelo=1;x.fase=evo().fase});readyEvo();if(!$("evoBox")){const c=el("div","card");c.id="evoBox";$("alvosBox").after(c)}evoCard();homeZeca()};
(()=>{const css=document.createElement("style");css.textContent=`
#evoChip{display:block;white-space:nowrap;margin:8px 0 6px;padding:10px 12px;font-size:15px;font-weight:600;background:var(--soft);border:0;border-radius:99px}#evoChip b{font-weight:800}
.stage.figE{position:relative;width:100%;height:auto;aspect-ratio:1/1;margin:0 auto;pointer-events:none}.figE canvas.z60-rive{position:absolute;inset:0;width:100%;height:100%}.atualE .figE{width:222px}.figsE .figE{width:min(100%,166px)}
.evoT{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;margin-bottom:12px}.figsE{align-self:end;overflow:visible}
.evoN b{display:block;font-size:27px;line-height:1.1;white-space:nowrap;font-weight:900}.evoN span{display:block;font-weight:800}.evoN small{color:var(--muted);font-size:14.5px}.evoT .evoN{align-self:center}.figsE{min-width:0}
#evo_{justify-content:flex-start;overflow:auto;gap:12px}#evo_>.card{width:100%;max-width:480px;text-align:left}#evoBox_{text-align:center!important}.atualE{height:226px;justify-items:center;display:grid;align-items:end}.etapas{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-items:end}.etapas.tres{grid-template-columns:repeat(3,1fr)}.etapa{text-align:center;min-width:0}.etapa b{display:block;font-size:14.5px;line-height:1.2}.etapa small{display:block;color:var(--muted);font-size:14px;line-height:1.3}.etapa:not(.ok) .stage{filter:brightness(0) invert(.5) opacity(.4)}.trilhaE{display:flex;gap:5px;margin:4px 0 10px}.trilhaE i{flex:1;height:11px;border-radius:9px;background:var(--soft);overflow:hidden}.trilhaE i b{display:block;height:100%;border-radius:9px;background:var(--leaf)}
`;document.head.append(css)})();
if(ready)self.afterReady();
