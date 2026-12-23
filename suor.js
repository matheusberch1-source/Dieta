/* ---------- treino e corrida: descanso certo, tempo previsto, carga travada, comparação, ordem, foto grande, contagem e mapas ---------- */
/* exercício que usa várias articulações cansa mais e pede mais descanso */
const isolado=id=>/Triceps|Curl|Raise|Butterfly|Fly|Crunch|Face_Pull|Calf|Leg_Ext|Sit-?Up|Plank/i.test(id);
/* pausa de cada série: força (poucas repetições) descansa mais; a resposta "leve/pesado" e a falta de repetições ajustam */
function restFor(e,q){
  const fix=mem.get("descanso");if(fix)return fix;if(!e)return 90;
  const r=e.alvo||num(q?.reps)||10,iso_=isolado(e.id);let s=iso_?(r>=15?45:60):r<=6?165:r<=8?150:r<=10?105:90;
  if(light())s-=15;if(q){if(q.e===3)s+=30;if(q.e===1)s-=20;if(num(q.reps)<=r-3)s+=15}return clamp(Math.round(s/15)*15,45,180);
}
/* tempo previsto: execução, pausas e a troca de aparelho; o seu ritmo real corrige a conta */
function duracao(l){return l.reduce((s,x)=>s+x.n*(x.r*3.5+12)+Math.max(0,x.n-1)*x.p+100,0)/60}
function seuRitmo(){
  const f=tr().logs.filter(l=>!l.leve&&l.min>=15&&l.min<=150&&l.ex.length>2).slice(-6).map(l=>l.min/duracao(l.ex.map(e=>({n:e.sets.length,r:e.sets[0].reps,p:restFor({id:e.id,alvo:e.sets[0].reps})})))).sort((a,b)=>a-b);
  return f.length<2?1:clamp(f[f.length>>1],.75,1.4);
}
const par=x=>Array.isArray(x)?x:[x,10],minutos=ids=>Math.round(duracao(ids.map(par).map(([id,r])=>({n:3,r,p:restFor({id,alvo:r})})))*seuRitmo());
const faltaMin=s=>Math.max(0,Math.round(s.ex.reduce((t,e)=>{const l=e.sets.filter(q=>!q.ok);return t+(l.length?duracao([{n:l.length,r:num(l[0].reps)||10,p:restFor(e)}]):0)},0)*seuRitmo()));
const horaMax=()=>xt().horaMax||60;
/* o menos importante: isolado, do músculo que já trabalhou mais, do fim para o começo */
function menosImportante(l){
  const c={};for(const id of l){const m=exById(id)?.[2];c[m]=(c[m]||0)+1}const from=dayAt(-6);for(const g of tr().logs)if(g.d>=from)for(const e of g.ex){const m=exById(e.id)?.[2];if(m)c[m]=(c[m]||0)+e.sets.length/3}
  const ok=l.map((id,i)=>({id,i,v:(isolado(id)?10:0)+(c[exById(id)?.[2]]||0)+i*.1})).filter(x=>isolado(x.id)&&x.i);return ok.sort((a,b)=>b.v-a.v)[0]?.id;
}
function cabe(ids){const l=[...ids],fora=[];while(l.length>4&&minutos(l)>horaMax()+2){const id=menosImportante(l.map(q=>par(q)[0]));if(!id)break;fora.push(id);l.splice(l.findIndex(q=>par(q)[0]===id),1)}return{l,fora}}

/* ---- ordem que a pessoa arrastou vale para os próximos treinos ---- */
const chaveO=n=>n.split("·").at(-1).trim(),emOrdem=(n,ids)=>{const o=xt().ordem?.[chaveO(n)];return o?[...ids].map((x,i)=>[x,o.indexOf(par(x)[0]),i]).sort((a,b)=>(a[1]<0?99:a[1])-(b[1]<0?99:b[1])||a[2]-b[2]).map(x=>x[0]):ids};
const planosBase=self.plansNow;self.plansNow=()=>(planosBase?.()||PLANS).map(([d,n,ids])=>[d,n,emOrdem(n,ids)]);
const alca='<span class="pega" role="img" aria-label="Segure e arraste para mudar a ordem"><svg viewBox="0 0 24 24" width="22" fill="currentColor"><circle cx="8" cy="6" r="1.8"/><circle cx="16" cy="6" r="1.8"/><circle cx="8" cy="12" r="1.8"/><circle cx="16" cy="12" r="1.8"/><circle cx="8" cy="18" r="1.8"/><circle cx="16" cy="18" r="1.8"/></svg></span>';
function arrasta(box,item,fim){if(!self.Sortable)return;Sortable.create(box,{draggable:item,handle:".pega",animation:calm()?0:160,ghostClass:"vago",forceFallback:true,fallbackTolerance:3,scrollSensitivity:90,onStart:()=>vib(20),onEnd:e=>{if(e.oldDraggableIndex!==e.newDraggableIndex)fim(e.oldDraggableIndex,e.newDraggableIndex)}})}
const mexe=(l,a,b)=>{l.splice(b,0,l.splice(a,1)[0]);return l};

/* ---- carga parada há 3 semanas ---- */
function travados(){
  const o={};for(const l of tr().logs)if(!l.leve&&l.d>=dayAt(-70))for(const e of l.ex)if(e.sets.length)(o[e.id]??=[]).push({d:l.d,kg:Math.max(...e.sets.map(s=>s.kg)),rm:rm1(e.sets)});
  return Object.entries(o).map(([id,l])=>{const c=xt().destrava?.[id];if(c)l=l.filter(x=>x.d>c);const z=l.at(-1);if(!z||!z.kg||z.d<dayAt(-13))return null;
    let i=l.length-1;while(i>0&&l[i-1].kg===z.kg)i--;const s=l.slice(i),sem=Math.round((Date.parse(z.d)-Date.parse(s[0].d))/6048e5);
    return s.length>=3&&sem>=3&&z.rm<=s[0].rm*1.02?{id,kg:z.kg,sem,n:s.length}:null}).filter(Boolean).sort((a,b)=>b.sem-a.sem);
}
const conselho=advice;advice=function(id,reps){
  const c=xt().destrava?.[id],a=conselho(id,reps);if(!c||!["manter","baixar"].includes(a.act)||tr().logs.some(l=>l.d>c&&!l.leve&&l.ex.some(e=>e.id===id)))return a;
  return{act:"baixar",kg:Math.round(a.from*.9/2.5)*2.5,from:a.from,k:.9,why:"Para destravar: 10% menos, movimento bem feito, e volta a subir."};
};
function destravaCard(){
  const l=travados().filter(x=>xt().travaVisto?.[x.id]!==mondayOf(todayK())).slice(0,2);if(!l.length||light())return null;const c=el("div","card");c.innerHTML="<h2>🔓 Carga parada</h2>";
  for(const x of l){const r=el("div");r.className="trava";r.append(el("p",null,`<b>${esc(exName(x.id))}</b> está em ${kgFmt(x.kg)} kg há ${x.sem} semanas.`));const g=el("div","grid2");
    g.append(button("Baixar 10% e voltar",()=>{saveXt(y=>{y.destrava={...y.destrava,[x.id]:todayK()}});toast("Pronto. No próximo treino a carga já vem menor.");renderTreino()},"primary"),button("Trocar exercício",()=>trocaPor(x.id)));r.append(g,button("Agora não",()=>{saveXt(y=>{y.travaVisto={...y.travaVisto,[x.id]:mondayOf(todayK())}});renderTreino()},"fraco"));c.append(r)}
  c.append(el("p","note","Outras coisas que costumam destravar: descansar mais entre as séries, dormir bem e bater a proteína."));return c;
}
function trocaPor(id){
  const base=PLANS.flatMap(p=>p[2]).map(x=>x[0]).find(b=>(xt().troca?.[b]||b)===id),e=exById(id),uso=new Set(plansNow().flatMap(p=>p[2].map(x=>par(x)[0])));if(!base||!e)return library();
  const a=dialog("No lugar de "+exName(id),`<p class="note">Mesmo músculo: ${esc(e[2])}. Dá para voltar depois em Renovar exercícios.</p>`);
  for(const x of exs.filter(x=>x[2]===e[2]&&!uso.has(x[0])&&["Halteres","Barra","Máquina","Polia"].includes(x[3])&&isolado(x[0])===isolado(id)).sort((m,n)=>(n[4]?1:0)-(m[4]?1:0)).slice(0,7))a.append(button(`${esc(exName(x[0]))}<small>${esc(x[3])}</small>`,()=>{saveXt(y=>{y.troca={...y.troca,[base]:x[0]}});$("dlg").close();toast("Trocado nos próximos treinos.");renderTreino()},"plan"));a.closeBtn();
}
const muscSuor=musculacao;musculacao=function(box){
  muscSuor(box);if(session())return;const c=destravaCard();if(c)box.firstChild?.after(c);
};

/* ---- comparar com o último treino igual ---- */
const melhor=s=>[...s].sort((a,b)=>b.kg-a.kg||b.reps-a.reps)[0];
function versus(l,was){
  if(!was)return null;const d=el("div","versus",`<div class="vh"><span></span><small>${br(was.d)}</small><small>hoje</small></div>`);let up=0,down=0;
  for(const e of l.ex){const b=was.ex.find(x=>x.id===e.id),m=melhor(e.sets),o=b&&melhor(b.sets),f=s=>s?(s.kg?kgFmt(s.kg)+" × ":"")+s.reps:"–",v=!o?0:m.kg-o.kg||(e.sets.reduce((s,q)=>s+q.reps,0)-b.sets.reduce((s,q)=>s+q.reps,0));if(o)v>0?up++:v<0?down++:0;
    d.append(el("div","vl"+(v>0?" up":v<0?" down":""),`<span>${esc(exName(e.id))}</span><small>${f(o)}</small><b>${v>0?"▲ ":v<0?"▼ ":""}${f(m)}</b>`))}
  d.prepend(el("p",null,`<b>${up} subi${up===1?"u":"ram"}</b>, ${down} caí${down===1?"u":"ram"}. Melhor série de cada um:`));return d;
}

/* ---- foto grande, com o movimento devagar ---- */
const movPequeno=movimento;movimento=function(id){const d=movPequeno(id);d.onclick=()=>fotoGrande(id);d.setAttribute("role","button");d.setAttribute("aria-label","Ver o movimento em tela cheia");return d};
function fotoGrande(id){
  $("dlg").open&&$("dlg").close();const o=folha("fotoEx",exName(id)),e=exById(id),q=el("div","fotona");let parado=calm(),i=0;o.append(q);
  for(const n of[0,1]){const m=new Image();m.alt=n?"Posição final":"Posição inicial";fotoEx(id,n).then(u=>m.src=u).catch(()=>{});m.onload=()=>{if(m.src.startsWith("blob:"))setTimeout(()=>URL.revokeObjectURL(m.src),0)};q.append(m)}
  const l=el("p","passoF",""),poe=()=>{q.dataset.n=i;l.textContent=i?"Posição final":"Posição inicial"},b=button("",()=>{parado=!parado;t()},"primary"),t=()=>{b.textContent=parado?"▶ Mover devagar":"⏸ Parar"};
  const iv=setInterval(()=>{if(!o.isConnected)return clearInterval(iv);if(!parado){i^=1;poe()}},2600);q.onclick=()=>{parado=true;i^=1;poe();t()};poe();t();
  o.append(l,b,el("ol","comoF",exHow(e).map(x=>`<li>${esc(x)}</li>`).join("")));
}

/* ---- contar repetição sozinho (experimental) ---- */
let conta=null;
self.onRep=n=>{if(!conta||conta.espera)return;conta.n=n+conta.mais;conta.poe();sfx("tick",.5);if(conta.n===conta.alvo){speakOut("Fechou!");conta.pet?.play(conta.pet.pick("festa"))}};
function contador(s,e){
  const q=e.sets.find(q=>!q.ok);if(!q)return;const alvo=num(q.reps)||10,o=folha("contaRep","Contar repetições"),big=el("b","nrep","5"),sub=el("p","note","Prenda o celular no braço ou guarde no bolso de quem se move. Comece quando ele vibrar."),st=stage(myPet(streakInfo().best),false);
  conta={n:0,mais:0,alvo,espera:true,pet:st.querySelector(".pet").puppet,poe:()=>{big.textContent=conta.n;sub.textContent=`Meta: ${alvo}. Se errar a conta, corrija aqui.`}};
  const fim=()=>{clearInterval(iv);Android.reps(false,0);self.Android?.keepOn?.(false);conta=null},g=el("div","grid2"),muda=v=>{if(!conta||conta.espera)return;conta.mais+=v;conta.n=Math.max(0,conta.n+v);conta.poe()};let c=5;
  const iv=setInterval(()=>{if(!o.isConnected)return fim();if(!conta.espera)return;if(--c>0){big.textContent=c;return}conta.espera=false;conta.poe();vib(300);Android.reps(true,alvo)},1000);
  g.append(button("−1",()=>muda(-1)),button("+1",()=>muda(1)));Android.keepOn?.(true);
  o.append(st,big,sub,g,button("✓ Marcar a série",()=>{const n=conta?.n;fim();closeLayer(o);if(!n)return toast("Não contei nenhuma repetição.");const z=session(),x=z&&curEx(z),y=x?.sets.find(q=>!q.ok);if(!y)return;Object.assign(y,{reps:n,ok:true});z.cur=z.ex.indexOf(x);mem.set("sessao",z);startRest(restFor(x,y));renderTreino()},"primary"),el("p","note","Experimental: conta melhor em movimentos grandes, como rosca, supino e agachamento."));
}

/* ---- marcar a série pela notificação ---- */
self.takeSets=()=>{
  if(!self.Android?.sets||!ready)return;let r;try{r=JSON.parse(Android.sets())}catch{return}const s=session();if(!s||!(r.n>0))return;
  let e,q,n=Math.min(r.n,20),f=0;while(n-->0&&(e=curEx(s))){q=e.sets.find(q=>!q.ok);q.ok=true;delete e.ver;s.cur=s.ex.indexOf(e);f++}if(!f)return;mem.set("sessao",s);
  const p=restFor(e||s.ex[s.cur],q),passou=(Date.now()-r.at)/1000;if(passou<3)startRest(p);else if(passou<p){restFull=p;restEnd=r.at+p*1000}renderTreino();live(s);
};
self.skipRest=()=>{restEnd=0;renderTreino()};
const pendSuor=takePending;takePending=function(){pendSuor();takeSets()};

/* ---- caminhada automática fica guardada ---- */
self.guardaAndou=()=>{
  const l=corpoZ?.andou||[];if(!l.length)return;const a=xt().andou||{},novo={};for(const[de,ate,s]of l){if(ate-de<6e5)continue;const k=iso(new Date(de));(novo[k]??=[]).push([de,ate,s])}
  const muda=Object.keys(novo).filter(k=>JSON.stringify(a[k])!==JSON.stringify(novo[k]));if(!muda.length)return;const zero=xt().andou;
  saveXt(x=>{x.andou={...x.andou};for(const k of muda){const tem=new Map((x.andou[k]||[]).map(w=>[w[0],w]));for(const w of novo[k])tem.set(w[0],w);x.andou[k]=[...tem.values()].sort((m,n)=>m[0]-n[0])}for(const k of Object.keys(x.andou))if(k<dayAt(-120))delete x.andou[k]});
  const w=novo[todayK()]?.at(-1);if(zero&&w&&Date.now()-w[1]<9e5&&!(a[todayK()]||[]).some(z=>z[0]===w[0]))toast(`🚶 Anotei sua caminhada: ${Math.round((w[1]-w[0])/6e4)} min`);
};
const corpoSuor=self.onBody;self.onBody=(...a)=>{corpoSuor?.(...a);guardaAndou()};
const semCorrida=(k,w)=>!tr().runs.some(r=>r.d===k&&r.h&&r.h<w[1]&&r.h+r.ms>w[0]);
caminhadas=function(k=todayK()){return(xt().andou?.[k]||[]).filter(w=>semCorrida(k,w)).concat((corpoZ?.andou||[]).filter(w=>iso(new Date(w[0]))===k&&semCorrida(k,w)&&!(xt().andou?.[k]||[]).some(z=>z[0]===w[0])))};

/* ---- mapa de tudo que já correu ---- */
const sobeTxt=r=>r.sobe||r.desce?`⛰️ Subiu ${r.sobe||0} m · desceu ${r.desce||0} m`:"";
function mapaTudo(){
  const l=tr().runs.filter(r=>r.points?.length>1);if(!l.length)return null;const c0=l.at(-1).points[0],perto=l.filter(r=>meters([c0,r.points[0]])<25000),km=perto.reduce((s,r)=>s+r.m,0)/1000;
  const m=mapBase(perto.flatMap(r=>r.points)),ln=(p,c,w,o)=>`<polyline stroke="${c}" stroke-width="${w}" opacity="${o}" points="${p.map(q=>m.xy(q).join()).join(" ")}"/>`;
  const c=el("div","card",`<h2>🗺️ Por onde você já correu</h2><svg viewBox="0 0 600 420" width="100%" class="mapaT" role="img" aria-label="Mapa com ${perto.length} corridas">${m.tiles}<g fill="none" stroke-linejoin="round" stroke-linecap="round">${perto.map(r=>ln(r.points,"#fff",9,.55)).join("")}${perto.map(r=>ln(r.points,"#e8590c",5,.6)).join("")}</g></svg><small>${perto.length} corrida${perto.length>1?"s":""} · ${km.toFixed(1).replace(".",",")} km · © OpenStreetMap</small>`);
  return c;
}
/* ---- imagem para postar: só o desenho do trajeto, sem mapa nem endereço ---- */
async function runImage(r){
  await document.fonts.ready;const c=document.createElement("canvas"),x=c.getContext("2d"),W=c.width=1080,H=c.height=1350,bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#1d5a43");bg.addColorStop(1,"#0b1511");x.fillStyle=bg;x.fillRect(0,0,W,H);
  const t=(s,px,py,z,cor,al="left",max=900)=>{x.fillStyle=cor;x.textAlign=al;do x.font=`900 ${z}px Nunito,sans-serif`;while(x.measureText(s).width>max&&(z-=2)>16);x.fillText(s,px,py)};
  t((r.m/1000).toFixed(2).replace(".",","),70,230,210,"#ffd23f");const w=x.measureText((r.m/1000).toFixed(2).replace(".",",")).width;t("km",90+w,230,70,"#e8f4ec");
  t(r.tipo==="Rua"?"Corrida na rua":"Esteira",74,310,46,"#e8f4ec");t(new Date(r.d+"T12:00:00").toLocaleDateString("pt-BR",{day:"numeric",month:"long",year:"numeric"}),74,364,36,"#a6bbb0");
  if(r.points?.length>1){const k=Math.cos(r.points[0][0]*Math.PI/180),p=r.points.map(q=>[q[1]*k,-q[0]]),a=p.map(q=>q[0]),b=p.map(q=>q[1]),x0=Math.min(...a),y0=Math.min(...b),s=Math.min(600/(Math.max(...a)-x0||1e-9),540/(Math.max(...b)-y0||1e-9)),ox=80+(600-(Math.max(...a)-x0)*s)/2,oy=440+(540-(Math.max(...b)-y0)*s)/2,q=p.map(v=>[ox+(v[0]-x0)*s,oy+(v[1]-y0)*s]);
    x.lineJoin=x.lineCap="round";for(const[cor,lw]of[["rgba(0,0,0,.35)",26],["#ffa033",15]]){x.strokeStyle=cor;x.lineWidth=lw;x.beginPath();q.forEach((v,i)=>i?x.lineTo(...v):x.moveTo(...v));x.stroke()}for(const[v,cor]of[[q[0],"#7dd666"],[q.at(-1),"#fff"]]){x.fillStyle=cor;x.beginPath();x.arc(v[0],v[1],16,0,7);x.fill()}}
  const pet=await petSnap("trofeu",.5,{size:620});x.drawImage(pet,r.points?.length>1?540:230,r.points?.length>1?640:430,r.points?.length>1?520:620,r.points?.length>1?520:620);
  const n=[[clock(r.ms),"tempo"],[pace(r.ms,r.m).replace(" /km",""),"por km"],r.sobe?[r.sobe+" m","subida"]:[r.kcal,"kcal"]];x.fillStyle="rgba(11,21,17,.72)";x.beginPath();x.roundRect(50,1120,W-100,180,44);x.fill();n.forEach(([v,l],i)=>{const cx=50+(W-100)*(i+.5)/3;t(String(v),cx,1215,74,"#ffd23f","center",300);t(l,cx,1265,34,"#a6bbb0","center",300)});
  t("Zeca",W-70,110,46,"#ffd23f","right");return c.toDataURL("image/png");
}
async function postar(r){const u=await runImage(r),a=dialog("Imagem para postar",`<img src="${u}" alt="Imagem da corrida" style="width:100%;border-radius:16px"><p class="note">Mostra o desenho do caminho, sem mapa e sem endereço.</p>`);a.append(self.Android?.shareImage?button("Compartilhar",()=>Android.shareImage(u.split(",")[1]),"primary"):el("p","note","Segure a imagem para salvar."));a.closeBtn()}

const readySuor=self.afterReady;self.afterReady=()=>{readySuor();takeSets();guardaAndou()};
(()=>{const css=document.createElement("style");css.textContent=`
.pega{touch-action:none;display:grid;place-items:center;width:40px;min-height:40px;margin:-6px -4px -6px 2px;color:var(--muted);flex:none}.vago{opacity:.25}.sortable-fallback{opacity:1!important;background:var(--card);border-radius:12px;box-shadow:0 12px 30px #0008}
.trava+.trava{border-top:1px solid var(--line);margin-top:12px;padding-top:12px}.trava p{margin:0 0 8px}
.versus{margin:10px 0}.versus>p{margin:0 0 6px}.vh,.vl{display:grid;grid-template-columns:1fr 74px 88px;gap:6px;align-items:center;padding:7px 0;border-top:1px solid var(--line);font-size:14px;font-variant-numeric:tabular-nums}.vh{border:0;padding:0}.vh small,.vl small,.vl b{text-align:right;color:var(--muted);white-space:nowrap}.vl b{color:var(--fg)}.vl.up b{color:var(--leaf)}.vl.down b{color:var(--orange)}
.fotona{position:relative;width:100%;aspect-ratio:4/3;border-radius:18px;overflow:hidden;background:#fff}.fotona img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity 1.1s ease-in-out}.fotona[data-n="0"] img:nth-child(2){opacity:0}.passoF{text-align:center;font-weight:900;margin:10px 0}.comoF{padding-left:20px}.comoF li{margin:8px 0}#exMov .mov{cursor:pointer}
#contaRep .stage{width:190px;margin:0 auto}.nrep{display:block;text-align:center;font-size:120px;line-height:1;font-weight:900;font-variant-numeric:tabular-nums}
.mapaT{border-radius:12px;background:var(--soft)}.prev{margin:0 0 10px;text-align:center}
`;document.head.append(css)})();
