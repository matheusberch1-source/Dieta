/* ---------- versão 41, finanças: tela mais limpa, posso comprar?, fim do mês, calendário das contas, cada loja, dia mais caro, subiu ou desceu e lista de desejos ---------- */

/* ---- o ritmo de quem gasta: por dia, sem as contas fixas, e compra muito grande não puxa a média ---- */
const chavesFixas=()=>new Set([...repetidas().map(r=>r.k),...fin.fixas.map(f=>lojaKey(f.n))]);
function ritmoDia(){
  finLe();const h=todayK(),l=fin.tx.filter(t=>t.d<h&&t.d>dayAt(-46)&&sinal(t)),ini=fin.tx.reduce((a,t)=>t.d<a?t.d:a,h),dias=Math.min(45,diaN(h)-diaN(ini));if(dias<10||l.length<5)return null;
  const ch=chavesFixas(),teto=Math.max(80,(fin.renda||3000)*.1);return cent(l.filter(t=>!ch.has(lojaKey(t.n))).reduce((s,t)=>s+Math.min(teto,sinal(t)),0)/dias);
}
/* quanto sobra ou falta no dia 30 se continuar assim, já tirando o que quer guardar */
function fimMes(){
  const p=podeHoje(),r=ritmoDia();if(!p||r==null)return null;return{sobra:cent(p.livre-p.antes-p.hoje-r*(p.dias-1)-Math.max(0,r-p.hoje)),r,p};
}
const folgaMes=()=>{const p=podeHoje(),r=ritmoDia();return p&&r!=null?cent(p.livre-r*30.4):null};

/* ---- posso comprar? ---- */
function leCompra(txt){
  const o=String(txt||"").normalize("NFC").replace(/\s+/g," ").trim(),s=semAcento(o);
  if(!/\b(posso|poderia|consigo|devo|da (?:pra|para)|daria (?:pra|para)|vale a pena|compensa|sera que)\b.*\b(comprar|gastar|pagar|levar)\b/.test(s)||/caloria|kcal/.test(s))return null;
  const px=/\b(?:em|de)?\s*(\d{1,2})\s*(?:x|vezes)\b/.exec(s),sem=px?s.replace(px[0]," "):s,m=VALOR.exec(sem);let v=m?+m[1].replace(/\.(?=\d{3}\b)/g,"").replace(",","."):0;if(m?.[2])v*=1000;
  if(!v&&/gastar|pagar/.test(s))return null;
  let n=/\b(?:comprar|levar)\s+(.+?)(?=\s+(?:que\s+(?:custa|t[aá]|est[aá])|de|por|a|em|custando|no valor de)\s*(?:r\$\s*)?\d|\s+(?:r\$\s*)?\d|\s*[?!.]|$)/i.exec(o)?.[1]||/\b(?:em|num|numa|no|na|com)\s+([^\d?!.]+)[?!.]*$/i.exec(o)?.[1]||"";
  n=n.replace(/^(um|uma|uns|umas|o|a|os|as|esse|essa|este|esta|aquele|aquela|meu|minha)\s+/i,"").trim().slice(0,40);
  return{n:n||"isso",v:cent(v),x:px&&+px[1]>1?Math.min(48,+px[1]):1};
}
/* sim = cabe; aperta = cabe, mas o resto do mês encolhe; nao = passa do que resta */
function veCompra(c){
  const f=fimMes(),p=f?.p||podeHoje();if(!p)return null;const resto=cent(p.livre-p.antes-p.hoje),folga=folgaMes(),parc=cent(c.v/c.x),o={parc,resto,folga};
  if(c.x>1){const q=folga??resto*.5;o.r=parc<=q*.6?"sim":parc<=q?"aperta":"nao";o.t=q>0?`São ${c.x} parcelas de ${R$(parc)}. Costuma sobrar ${R$(q)} por mês.`:`São ${c.x} parcelas de ${R$(parc)}, e hoje não está sobrando no mês.`}
  else if(c.v<=Math.max(p.v,0)){o.r="sim";o.t=`Cabe no que você tem para gastar hoje, que é ${R$(p.v)}.`}
  else if(f&&c.v<=f.sobra){o.r="sim";o.t=`Mesmo comprando, o mês deve fechar com ${R$(cent(f.sobra-c.v))} sobrando.`}
  else if(f&&f.sobra<0&&c.v>f.r){o.r="nao";o.t=`Seguindo assim já vão faltar ${R$(-f.sobra)} no fim do mês. Com essa compra, ${R$(cent(c.v-f.sobra))}.`}
  else if(c.v<=resto){o.r="aperta";o.t=`Até o fim do mês ficariam ${R$(cent((resto-c.v)/p.dias))} por dia.`}
  else{o.r="nao";o.t=resto>0?`Passa ${R$(cent(c.v-resto))} do que resta neste mês.`:"O que dava para este mês já foi."}
  if(o.r!=="sim"&&folga>0){const n=Math.ceil(c.v/folga);o.t+=n<=36?` Juntando o que sobra, você paga à vista em ${n} ${n===1?"mês":"meses"}.`:""}
  if(o.r!=="nao"){const g=cartoes().filter(g=>g.fecha&&diaN(g.fecha)-diaN(todayK())<=6).sort((a,b)=>a.fecha<b.fecha?-1:1)[0];if(g)o.t+=` No ${g.banco}, depois de ${br(g.fecha)} cai na próxima fatura.`}
  return o;
}
const VEREDITO={sim:["✅","Pode comprar","Pode, sim."],aperta:["🟡","Dá, mas aperta","Dá, mas aperta."],nao:["⛔","Este mês, não","Este mês, melhor não."]};
function falaCompra(c){
  if(!c.v)return`Quanto custa ${c.n==="isso"?"":c.n+"? "}Me fala o valor que eu faço a conta.`.replace("custa ?","custa?");const o=veCompra(c);return o?`${VEREDITO[o.r][2]} ${o.t}`:"Me diz em Finanças quanto entra por mês, e eu respondo com as suas contas.";
}
function compraBox(txt){
  const c=typeof txt==="string"?leCompra(txt):txt;if(!c)return false;
  if(!c.v){form(`Posso comprar ${c.n}?`,[["v","Quanto custa (R$)","number",""],["x","Em quantas vezes","number",1]],q=>{const v=cent(q.v);if(!(v>0))return toast("Coloque o valor.");setTimeout(()=>compraBox({...c,v,x:Math.max(1,Math.min(48,Math.round(num(q.x))||1))}),60)});return true}
  const o=veCompra(c);if(!o){const a=dialog("Falta uma coisa","<p>Me diz quanto entra por mês, e eu respondo com as suas contas.</p>");a.append(button("Colocar agora",()=>{$("dlg").close();rendaBox()},"primary"));a.closeBtn();return true}
  const[e,t]=VEREDITO[o.r],a=dialog(`${c.n[0].toUpperCase()+c.n.slice(1)} · ${R$(c.v)}`,`<div class="vere ${o.r}"><i data-emoji>${e}</i><b>${t}</b></div><p>${o.t}</p>`);
  a.append(button("🎁 Pôr na lista de desejos",()=>{$("dlg").close();poeDesejo(c)},o.r==="sim"?"":"primary"));a.closeBtn();const z=zecaVivo();z?.play(o.r==="sim"?"guardasaco":o.r==="aperta"?"calculo":"conselho",{quiet:1});if(self.userTouched)sfx(o.r==="sim"?"aha":"hmm",{volume:.45});return true;
}
const respondeBolso=respondeFin;respondeFin=function(t){finLe();const c=leCompra(t);return c?falaCompra(c):/fim do mes|vai sobrar|sobra quanto|quanto (?:vai )?sobra/.test(semAcento(t))&&/mes|sobra/.test(semAcento(t))&&!/caloria|kcal|proteina/.test(semAcento(t))?fimFrase()||respondeBolso(t):respondeBolso(t)};
const entendeBolso=understand;understand=async(text,q)=>{if(ready&&!q&&!busy&&leCompra(text)){finLe();$("text").value="";hints();compraBox(text);return"ok"}return entendeBolso(text,q)};
const conversaBolso=self.conversa;self.conversa=async t=>{if(ready&&leCompra(t)){finLe();self.userTouched=true;compraBox(t);return}return conversaBolso(t)};

/* ---- lista de desejos ---- */
function poeDesejo(c){finLe();fin.desejos=[...(fin.desejos||[]),{id:uid(),n:c.n==="isso"?"Desejo":c.n,v:c.v,d:todayK()}].slice(-30);dobraF.desejos=true;finGuarda();finDesenha();if($("g3_gastos"))$("g3_gastos").open=true;toast("Está na lista de desejos 🎁")}
function emMeses(v){const f=folgaMes();if(f==null)return"Preciso de uns dias de gastos para calcular.";if(f<=0)return"Hoje não sobra no mês. Baixando os gastos, ele chega.";const n=Math.ceil(v/f);return n<=1?"Dá para comprar já no mês que vem.":n>36?"Vai levar mais de 3 anos neste ritmo.":`Em ${n} meses, guardando os ${R$(f,1)} que sobram.`}
function cardDesejos(){
  const c=el("div","card"),l=fin.desejos||[];for(const x of l){const q=el("div","item",`<div class="t"><b>${esc(x.n[0].toUpperCase()+x.n.slice(1))}</b><small>${emMeses(x.v)}</small></div><b>${R$(x.v,1)}</b>`),m=button("⋯",()=>{const a=dialog(x.n,`<p class="txv">${R$(x.v)}</p>`),tira=()=>{fin.desejos=l.filter(y=>y.id!==x.id);finGuarda();finDesenha();$("dlg").close()};a.append(button("Posso comprar agora?",()=>{$("dlg").close();compraBox({n:x.n,v:x.v,x:1})},"primary"),button("✅ Comprei",()=>{tira();anotou(anota({v:x.v,s:"-",n:x.n[0].toUpperCase()+x.n.slice(1),d:todayK(),c:"compras"}))}),button("🗑️ Tirar da lista",tira));a.closeBtn()},"mini");m.setAttribute("aria-label","Opções de "+x.n);q.append(m);c.append(q)}
  if(!l.length)c.append(el("p","note","O que você quer comprar? Eu digo em quantos meses dá para pagar."));
  c.append(button("➕ Novo desejo",()=>form("Novo desejo",[["n","O que é","text",""],["v","Quanto custa (R$)","number",""]],x=>{const v=cent(x.v);if(!(v>0))return toast("Coloque o valor.");poeDesejo({n:String(x.n).trim().slice(0,40)||"Desejo",v})}),"wide"));return c;
}

/* ---- tela mais limpa: no topo só quanto pode gastar, a fatura e o guardado; o resto fica dobrado ---- */
const dobraF={};
function emDobra(id,t,c){if(!c)return null;const d=el("details","fold dobF",`<summary>${t}</summary>`);d.open=!!dobraF[id];d.dataset.d=id;d.ontoggle=()=>dobraF[id]=d.open;c.querySelector("h2")?.classList.add("tituloF");d.append(c);return d}
function abreF(id){const d=$("v-fin").querySelector(`[data-d=${id}]`)||$(id)?.closest("details");if(!d)return;d.open=true;setTimeout(()=>d.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"}),40)}
function fimFrase(){const f=fimMes();if(!f)return"";const d=+fimPer(perAgora()).slice(8);return f.sobra>=0?`Seguindo assim, o mês fecha com ${R$(f.sobra)} sobrando${fin.guardar?`, além dos ${R$(fin.guardar,1)} guardados`:""}.`:`Seguindo assim, vão faltar ${R$(-f.sobra)} até o dia ${d}.`}
const hojeBolso=cardHoje;cardHoje=function(){
  const c=hojeBolso(),fr=fimFrase(),g=cartoes(),guard=cent(investidos().filter(i=>i.moeda==="BRL").reduce((s,i)=>s+i.v,0));if(fr){const p=el("p","fimF",fr);p.classList.toggle("falta",fimMes().sobra<0);c.querySelector(".link")?.before(p)}
  const d=el("div","duoF"),guardVelho=fin.inv.some(i=>i.cofre&&velhoDe(i)),T=(t,v,x,f)=>{const b=button(`<small>${t}</small><b>${v}</b><small>${x}</small>`,f);d.append(b)};
  const cc=fin.contas.filter(c=>c.tipo==="conta"&&c.moeda==="BRL");if(cc.length)T("Nas contas",R$(saldoTotal(),1),diaDosValores(cc),()=>abreF("finBancos"));
  if(g.length){const v=g.filter(x=>x.sabe),px=g.filter(x=>x.fecha).sort((a,b)=>a.fecha<b.fecha?-1:1)[0];T(g.length>1?"Faturas":"Fatura",v.length?R$(cent(v.reduce((s,x)=>s+x.v,0)),1):"—",px?`fecha ${quandoF(px.fecha,px.est)}`:"toque para ver",()=>abreF("cartoes"))}
  if(guard>0)T("Guardado",R$(guard,1),guardVelho?diaDosValores(fin.inv.filter(i=>i.cofre)):"ver onde está",()=>abreF("finInv"));if(d.children.length)c.append(d);return c;
};
const cartoesBolso=cardCartoes;cardCartoes=function(){return emDobra("cartoes","💳 Cartões de crédito",cartoesBolso())};
const tiposBolso=cardTipos;cardTipos=function(){return emDobra("tipos","🧭 Para onde foi",tiposBolso())};
const ultBolso=cardUltimas;cardUltimas=function(){const f=document.createDocumentFragment();f.append(emDobra("ultimas","🧾 Últimas compras",ultBolso()),emDobra("desejos","🎁 Lista de desejos",cardDesejos()));return f};

/* ---- calendário das contas ---- */
function contasMes(m){
  const o=[],h=todayK(),D=n=>`${m}-${String(Math.min(n,diasNoMes(m))).padStart(2,"0")}`;
  for(const r of repetidas()){if(mesDe(r.ult)===m)o.push({d:r.ult,n:r.n,v:r.v,pago:1});else if(m>mesDe(r.ult))o.push({d:D(+r.prox.slice(8)),n:r.n,v:r.v})}
  for(const f of fin.fixas)if(!o.some(x=>lojaKey(x.n)===lojaKey(f.n))){const d=D(f.dia);o.push({d,n:f.n,v:f.v,pago:f.pago===m||d<h?1:0})}
  for(const g of cartoes()){for(const f of g.velhas)if(mesDe(f.venc)===m)o.push({d:f.venc,n:`Fatura ${g.banco}`,v:f.v,f:1});if(g.v>0&&g.venc&&mesDe(g.venc)===m)o.push({d:g.venc,n:`Fatura ${g.banco}`,v:g.v,f:1,aberta:1});for(const[q,v]of Object.entries(g.dep))if(g.venc&&v>0&&q===m&&mesDe(g.venc)<m)o.push({d:D(+g.venc.slice(8)),n:`Fatura ${g.banco}, só as parcelas`,v,f:1})}
  for(const f of fin.fat)if(f.pago&&mesDe(f.venc)===m)o.push({d:f.venc,n:`Fatura ${conta_(f.cc)?.banco||""}`.trim(),v:f.v,f:1,pago:1});return o.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:b.v-a.v);
}
let calF="",calDia="";
function calContas(){
  const h=todayK(),m=calF||=mesDe(h),l=contasMes(m),c=el("div","calF"),t=el("div","mesF"),vai=n=>()=>{calF=mesMais(m,n);calDia="";c.replaceWith(calContas())},a=button("‹",vai(-1)),p=button("›",vai(1));a.disabled=m<=mesMais(mesDe(h),-2);p.disabled=m>=mesMais(mesDe(h),3);a.setAttribute("aria-label","Mês anterior");p.setAttribute("aria-label","Próximo mês");t.append(a,el("h2",null,mesTit(m)),p);
  const g=el("div","gradeF",["S","T","Q","Q","S","S","D"].map(x=>`<small>${x}</small>`).join("")),ini=(new Date(m+"-01T12:00:00").getDay()+6)%7;for(let i=0;i<ini;i++)g.append(el("i"));
  const lista=el("div"),pinta=()=>{lista.replaceChildren();const q=calDia?l.filter(x=>x.d===calDia):[];for(const x of q)lista.append(el("div","item",`<div class="t"><b>${esc(x.n)}</b><small>${x.pago?"✓ pago · ":""}dia ${+x.d.slice(8)}${x.aberta?" · ainda aberta":""}</small></div><b>${R$(x.v)}</b>`));if(calDia&&!q.length)lista.append(el("p","note","Nada vence nesse dia."));for(const b of g.querySelectorAll("button"))b.classList.toggle("sel",b.dataset.d===calDia)};
  for(let n=1;n<=diasNoMes(m);n++){const d=`${m}-${String(n).padStart(2,"0")}`,q=l.filter(x=>x.d===d),v=q.reduce((s,x)=>s+x.v,0),b=button(`${n}${q.length?`<u>${escondido()?"••":v>=1000?numC(Math.round(v/100)/10)+"k":Math.round(v)}</u>`:""}`,()=>{calDia=calDia===d?"":d;pinta()},(q.length?q.every(x=>x.pago)?"foi":"tem":"")+(d===h?" hj":""));b.dataset.d=d;b.setAttribute("aria-label",`Dia ${n}${q.length?`: ${q.map(x=>x.n).join(", ")}`:""}`);g.append(b)}
  const falta=l.filter(x=>!x.pago&&x.d>=h).reduce((s,x)=>s+x.v,0);c.append(t,g);if(falta)c.append(el("p","somaF",`Ainda vence <b>${R$(cent(falta))}</b>`));c.append(lista);pinta();return c;
}
const contasBolso=contasCard;contasCard=function(b){if(!b)return;contasBolso(b);b.querySelector("h2")?.before(calContas());const v=[...b.querySelectorAll("h2")].find(x=>x.textContent==="Vencendo");if(v){v.textContent="Próximos 35 dias";v.classList.add("sepF")}};

/* ---- quanto já foi em cada loja ---- */
function lojaBox(k,nome){
  const h=todayK(),l=fin.tx.filter(t=>lojaKey(t.n)===k&&sinal(t)&&t.d<=h&&t.d>dayAt(-366)).sort(maisNovo),v=cent(l.reduce((s,t)=>s+sinal(t),0)),n=l.filter(t=>t.k==="g").length,o=folha("loja_",nome),c=el("div","card",`<div class="finH"><small>Nos últimos 12 meses</small><b>${R$(v)}</b><p>${n} ${n===1?"compra":"compras"}${n>1?`, ${R$(cent(v/n))} em média`:""}</p></div>`),M=[...Array(6)].map((_,i)=>mesMais(mesDe(h),i-5)).map(m=>({d:m+"-01",l:MES[+m.slice(5)-1].slice(0,3),t:mesTit(m),v:cent(l.filter(t=>mesDe(t.d)===m).reduce((s,t)=>s+sinal(t),0))}));
  if(n>1&&!escondido())c.append(barChart(M,"reais","--brand",0));const q=el("div","card");listaTx(q,l.slice(0,80));o.append(c,q);
}
const txBolso=txBox;txBox=function(t){txBolso(t);const k=lojaKey(t.n);if(!k||t.k!=="g")return;const l=fin.tx.filter(x=>lojaKey(x.n)===k&&sinal(x)&&x.d<=todayK()&&x.d>dayAt(-366));if(l.length<2)return;const v=cent(l.reduce((s,x)=>s+sinal(x),0));$("dlg").querySelector(".txv")?.parentNode.querySelector(".note")?.after(button(`<span><b>${R$(v)}</b> nesta loja em 12 meses</span><small>${l.length} compras · ver todas</small>`,()=>{$("dlg").close();lojaBox(k,t.n)},"plan wide lojaF"))};

/* ---- o dia da semana mais caro ---- */
function diasCaros(){
  finLe();const h=todayK(),ini=fin.tx.reduce((a,t)=>t.d<a?t.d:a,h),sem=Math.min(8,Math.floor((diaN(h)-diaN(ini))/7));if(sem<3)return null;const ch=chavesFixas(),l=fin.tx.filter(t=>sinal(t)&&t.d<h&&t.d>=dayAt(-sem*7)&&!ch.has(lojaKey(t.n))),teto=Math.max(80,(fin.renda||3000)*.1),D=[...Array(7)].map(()=>({v:0,c:{}}));if(l.length<10)return null;
  for(const t of l){const q=D[new Date(t.d+"T12:00:00").getDay()],v=Math.min(teto,sinal(t));q.v+=v/sem;q.c[t.c]=(q.c[t.c]||0)+v/sem}const i=D.reduce((a,q,j)=>q.v>D[a].v?j:a,0),top=Object.entries(D[i].c).sort((a,b)=>b[1]-a[1])[0];return{D:D.map(q=>cent(q.v)),i,top:top?.[0],pt:top?top[1]/D[i].v:0,med:D.reduce((s,q)=>s+q.v,0)/7};
}
const mesesBolso=self.mesesExtra;self.mesesExtra=b=>{
  mesesBolso?.(b);const r=diasCaros();if(!r)return;const nome=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],mx=Math.max(...r.D,1),d=el("div","caroF",`<h2 class="sepF">Seu dia mais caro</h2><div class="cd">${[1,2,3,4,5,6,0].map(i=>`<div class="${i===r.i?"on":""}"><b>${escondido()?"":Math.round(r.D[i])}</b><i style="height:${(r.D[i]/mx*70).toFixed(0)}px"></i><small>${nome[i].slice(0,3)}</small></div>`).join("")}</div><p><b>${nome[r.i][0].toUpperCase()+nome[r.i].slice(1)}</b> custa uns ${R$(r.D[r.i],1)}${r.top?`, ${r.pt>.6?"quase tudo":"a maior parte"} em ${TIPOS[r.top][1].toLowerCase()}`:""}.</p><p class="note">Média por semana, em reais, sem as contas fixas.</p>`);b.append(d);
};

/* ---- subiu ou desceu: cada tipo comparado com o seu normal até o mesmo dia ---- */
function normalTipo(k,m){
  const h=todayK(),agora=m===perDe(h),dia=agora?diaPer(h):31;if(agora&&dia<4)return null;const v=[1,2,3].map(n=>txMes(mesMais(m,-n))).filter(l=>l.length>=5).map(l=>l.reduce((s,t)=>t.c===k&&diaPer(t.d)<=dia?s+sinal(t):s,0));if(!v.length)return null;return{n:cent(v.reduce((a,b)=>a+b,0)/v.length),dia,agora};
}
self.tipoSelo=(k,m)=>{const q=normalTipo(k,m);if(!q)return"";const v=mesResumo(m).cats.find(x=>x[0]===k)?.[1]||0,d=v-q.n;if(Math.abs(d)<20||Math.abs(d)<q.n*.15)return"";return`<em class="sdF ${d>0?"up":"down"}">${d>0?"▲":"▼"} ${q.n>=10?Math.min(999,Math.round(Math.abs(d)/q.n*100))+"%":"novo"}</em>`};
self.tipoNormal=(k,m)=>{const q=normalTipo(k,m);if(!q||q.n<1)return"";const v=mesResumo(m).cats.find(x=>x[0]===k)?.[1]||0,d=cent(v-q.n);return`<p>Seu normal${q.agora?` até aqui`:""} é ${R$(q.n)}: ${Math.abs(d)<q.n*.05?"está igual":d>0?`subiu ${R$(d)}`:`desceu ${R$(-d)}`}.</p>`};

const falasBolso=self.falasTes;self.falasTes=()=>{const o=falasBolso?.()||[],f=fimMes();if(f&&f.sobra<0)o.unshift(`Seguindo assim, vão faltar ${R$(-f.sobra)} no fim do mês. Bora segurar?`);const x=(fin.desejos||[])[0],g=x&&folgaMes();if(g>0&&Math.ceil(x.v/g)<=12)o.push(`Faltam uns ${Math.ceil(x.v/g)} ${Math.ceil(x.v/g)===1?"mês":"meses"} para ${x.n.toLowerCase()}. Estou de olho.`);return o};
(()=>{const css=document.createElement("style");css.textContent=`
#finBox .dobF{margin:0}#finBox .dobF>.card{border:0;background:none;padding:4px 14px 14px;margin:0;box-shadow:none}#finBox .dobF .tituloF:only-of-type:not(.mesF .tituloF){display:none}#finBox .dobF .mesF .tituloF{display:block}
.fimF{font-size:16px;line-height:1.4}.finH p.fimF{color:var(--fg);margin-top:10px}.finH p.fimF.falta{color:var(--red);font-weight:700}
.duoF{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:12px}.duoF button{display:block;text-align:left;background:var(--soft);border:0;padding:12px;min-width:0}.finH .duoF b,.finH .duoF small+b{display:block;font-size:20px;font-weight:900;line-height:1.25;letter-spacing:-.4px;font-variant-numeric:tabular-nums;white-space:nowrap}.finH .duoF small{font-size:14px;font-weight:600;line-height:1.3}
.vere{display:flex;align-items:center;gap:10px;border-radius:14px;padding:12px 14px;background:var(--soft);border-left:6px solid var(--leaf)}.vere.aperta{border-color:var(--brand)}.vere.nao{border-color:var(--red)}.vere i{font-style:normal;font-size:24px}.vere b{font-size:20px}
.mini{width:44px;height:44px;padding:0;border:0;background:none;font-size:22px}
.gradeF{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin:8px 0}.gradeF>small{text-align:center;color:var(--muted);font-size:13.5px}.gradeF button{height:46px;padding:0;border:1px solid transparent;border-radius:10px;background:none!important;font-size:14px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;color:var(--muted)}.gradeF u{text-decoration:none;font-size:13.5px;font-weight:800;font-variant-numeric:tabular-nums}.gradeF .tem{background:var(--soft)!important;color:var(--fg)}.gradeF .tem u{color:var(--fg)}.gradeF .foi{opacity:.75}.gradeF .foi u{text-decoration:line-through}.gradeF .hj{border-color:var(--muted)}.gradeF .sel{border:2px solid var(--brand)}.somaF{margin:4px 0 6px}
.lojaF{margin:0 0 12px;text-align:left}.lojaF b{font-variant-numeric:tabular-nums}#loja_{justify-content:flex-start;overflow:auto;gap:12px}#loja_>.card{width:100%;max-width:480px;box-sizing:border-box;text-align:left}
.cd{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;margin:10px 0}.cd>div{text-align:center}.cd i{display:block;width:22px;margin:3px auto;border-radius:4px 4px 0 0;background:var(--brand);opacity:.45;min-height:2px}.cd .on i{opacity:1}.cd b{font-size:13.5px;color:var(--muted);font-variant-numeric:tabular-nums}.cd .on b,.cd .on small{color:var(--fg);font-weight:800}.cd small{font-size:13.5px;color:var(--muted)}
.sdF{font-style:normal;font-size:14px;font-weight:800;margin-left:7px;color:var(--muted);white-space:nowrap}.sdF.up{color:var(--orange)}.sdF.down{color:var(--leaf)}
`;document.head.append(css)})();
if(ready)finDesenha();
