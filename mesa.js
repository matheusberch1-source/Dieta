/* ---------- lanches das redes, vários prints de uma vez, equilibrar o dia e saldo da semana ---------- */
/* rede | produto | jeitos de falar | g | kcal | proteína | carbo | gordura. Valores de uma unidade vendida no Brasil, reunidos de cadastros públicos (FatSecret Brasil). Peso com ~ é aproximado. */
const REDES=`
McDonald's|Big Mac|big mac,big mec|230|524|26|43|27
McDonald's|Quarterão com queijo|quarterao com queijo,quarteirao com queijo,quarterao,quarteirao|~215|566|32|39|31
McDonald's|Cheddar McMelt|cheddar mcmelt,cheddar mc melt,mcmelt|~200|509|29|33|29
McDonald's|Big Tasty|big tasty|337|944|43|45|66
McDonald's|McChicken|mcchicken,mc chicken|~165|396|17|37|20
McDonald's|McFritas média|mcfritas media,mcfritas,mc fritas,batata do mc,batata do mcdonalds|117|295|3|32|15
McDonald's|McFlurry Ovomaltine|mcflurry ovomaltine,mcflurry,mc flurry|214|468|5.8|81|13
McDonald's|Casquinha de baunilha|casquinha do mc,casquinha de baunilha,casquinha|~100|170|4|31|3.9
Burger King|Whopper|whopper,woper|325|717|32|47|44
Burger King|Whopper Jr|whopper jr,whopper junior|179|388|17|29|23
Burger King|Stacker duplo bacon|stacker duplo bacon,stacker duplo,stacker|249|864|49|46|53
Burger King|Cheeseburger do BK|cheeseburger do bk,cheeseburguer do bk,cheeseburger do burger king|130|308|16|30|14
Burger King|BK Chicken Crispy|chicken crispy,bk chicken crispy,bk chicken|200|501|29|41|25
Burger King|Batata média do BK|batata do bk,batata media do bk,batata do burger king|98|346|3|27|24
Burger King|Onion rings média|onion rings,anel de cebola,aneis de cebola|91|319|5|36|17
Subway|Subway frango (15 cm)|subway de frango,subway frango,subway|227|298|22|44|4
Subway|Subway frango teriyaki (15 cm)|subway frango teriyaki,frango teriyaki do subway|237|320|23|50|3.6
Subway|Subway BMT italiano (15 cm)|subway bmt,bmt,italiano bmt|230|411|23|43|17
Subway|Subway peito de peru (15 cm)|subway peito de peru,subway peru|219|289|18|47|2.9
Subway|Subway atum (15 cm)|subway atum,subway de atum|233|337|21|47|7.2
Subway|Subway frango com cream cheese (15 cm)|subway frango com cream cheese,subway cream cheese|232|361|17|45|13
Subway|Subway frango supreme proteico (15 cm)|frango supreme proteico,frango supreme,subway proteico|307|487|44|41|16
Habib's|Esfiha de carne do Habib's|esfiha do habibs,esfiha de carne do habibs,esfirra do habibs|75|152|5.5|22|4.6
Habib's|Esfiha de queijo do Habib's|esfiha de queijo do habibs,esfirra de queijo do habibs|70|181|7.4|23|6.5
Habib's|Esfiha de frango do Habib's|esfiha de frango do habibs,esfirra de frango do habibs|75|138|4.4|22|3.6
Bob's|Big Bob|big bob|~210|509|24|38|29
Bob's|Bob's Burger|bobs burger,bob burger|~140|279|13|35|11
Bob's|Double Cheese do Bob's|double cheese,double cheese do bobs|~150|399|26|25|20
KFC|Peito crocante do KFC|peito do kfc,peito crocante do kfc,frango do kfc|118|323|26|12|19
KFC|Sobrecoxa crocante do KFC|sobrecoxa do kfc,sobrecoxa crocante do kfc|100|331|20|12|23
KFC|Coxa crocante do KFC|coxa do kfc,coxa crocante do kfc|65|190|14|6|12
KFC|Tira crocante do KFC|tira do kfc,tirinha do kfc,tiras do kfc|76|179|14|9.1|9.7
Pizza Hut|Fatia pepperoni pan grande|pizza hut pepperoni,pizza hut|76|256|11|24|13
Pizza Hut|Fatia muçarela pan grande|pizza hut mucarela,pizza hut mussarela|100|261|12|24|13
Domino's|Fatia calabresa média|dominos calabresa,dominos|108|274|18|27|11
`.trim().split("\n").map(l=>{const[r,n,a,g,k,p,c,f]=l.split("|"),w=+g.replace("~","");return{r,n,a:a.split(","),g:w,k:+k,p:+p,c:+c,l:+f,mais:g[0]==="~"}});
/* entram na conversa, na busca e na leitura de print, antes dos pratos comuns */
PRATOS.unshift(...REDES.map(x=>{const f=100/x.g;return{n:x.n,a:x.a,v:[x.k*f,x.p*f,x.c*f,x.l*f,0].map(v=>v.toFixed(2)).join(","),g:x.g,m:{un:x.g,fatia:x.g,lanche:x.g}}}));pratoIdx=null;
const redeItem=x=>({n:x.n,g:x.g,k:x.k,p:x.p,c:x.c,l:x.l,meal:$("meal").value});
function redesBox(){
  const a=dialog("Lanches das redes",'<input id="redeQ" placeholder="Buscar: whopper, esfiha…" autocomplete="off"><div id="redeL"></div><p class="note">Valores aproximados por unidade, reunidos de cadastros públicos (FatSecret Brasil). A receita da loja pode mudar.</p>'),draw=()=>{
    const q=norm($("redeQ").value).trim(),rest=left().k,box=$("redeL");box.replaceChildren();
    for(const r of[...new Set(REDES.map(x=>x.r))]){const l=REDES.filter(x=>x.r===r&&(!q||norm(x.r+" "+x.n+" "+x.a.join(" ")).includes(q)));if(!l.length)continue;const d=el("details","fold",`<summary>${esc(r)}</summary><div class="miolo"></div>`);d.open=!!q;
      for(const x of l.sort((m,n)=>n.p/n.k-m.p/m.k))d.lastChild.append(button(`<span data-emoji>${x.k<=rest?"✅":"⚠️"}</span> ${esc(x.n)}<small>${x.k} kcal · ${Math.round(x.p)} g prot${x.k<=rest?"":" · passa da meta"}</small>`,()=>{$("dlg").close();confirmItems([redeItem(x)])},"plan"));box.append(d)}
    if(!box.firstChild)box.append(el("p","note","Não achei nessa lista."))};
  $("redeQ").oninput=draw;draw();a.closeBtn();
}

/* ---- vários prints de uma vez: junta tudo em um pedido só ---- */
/* prints seguidos do mesmo pedido repetem itens; dois pedidos diferentes têm totais diferentes */
function juntaPedidos(l){
  const tot=[...new Set(l.map(r=>num(r.total)).filter(Boolean))],mesmo=tot.length<2,m=new Map();
  for(const r of l){const visto=new Map();for(const i of photoItems(r)){const k=foodKey(i.n)+"|"+norm(i.u);visto.has(k)?visto.get(k).q+=i.q:visto.set(k,{...i})}
    for(const[k,i]of visto){const o=m.get(k);if(!o)m.set(k,i);else if(mesmo)o.q=Math.max(o.q,i.q);else o.q+=i.q}}
  return{itens:[...m.values()],total:tot.reduce((a,b)=>a+b,0)};
}
async function lerVarios(files){
  files=[...files].filter(f=>/^image\//.test(f.type||"image/")).slice(0,6);if(files.length<2)return readPhoto(files[0]);if(!ready||busy)return;busy=true;const ok=[],falhou=[];step="";
  try{
    for(const[i,f]of files.entries()){msg(`Lendo o print ${i+1} de ${files.length}…`);try{ok.push(await lerImagem(f))}catch(e){falhou.push([f,e])}}
    const off=falhou.filter(([,e])=>e?.code==="offline");if(off.length&&self.queueLater&&!ok.length){for(const[f]of off)await queueLater({kind:"foto",blob:f});return"offline"}
    const r=juntaPedidos(ok);if(!r.itens.length)return void msg("Não achei comida nesses prints.");
    choose(r.itens,r.total);const n=$("verdict");n.after(el("p","note",`Juntei ${ok.length} prints.${falhou.length?` ${falhou.length} não deu para ler.`:""}${ok.some(q=>q.aqui)?" Lido no celular, sem a IA. Confira as quantidades.":""}`));msg("");return"ok";
  }finally{busy=false;$("file").value=""}
}
/* compartilhou várias fotos com o app: chegam separadas por linha */
checkShared=()=>{const s=self.Android?.shared?.();if(s)pending=s.split("\n").filter(Boolean).slice(0,6).map(b=>new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],{type:"image/jpeg"}));if(!pending||!ready)return;if(!sample&&!temLeitor())return askKey();const f=pending;pending=null;show("hoje");lerVarios(Array.isArray(f)?f:[f])};

/* ---- equilibrar o resto do dia ---- */
const PESO={cafe:.25,almoco:.35,lanche:.13,janta:.27},ORDEM=["cafe","almoco","lanche","janta"];
function resto(now=mealNow()){
  const d=day(todayK()),g=goals(),r=left(),ate=q=>d.items.filter(i=>i.meal===q).reduce((s,i)=>s+i.k,0),falta=ORDEM.slice(ORDEM.indexOf(now)).filter(q=>!ate(q));
  const big=ORDEM.map(q=>[q,ate(q)-g.k*PESO[q]]).sort((a,b)=>b[1]-a[1])[0];if(big[1]<g.k*.12||!falta.length)return null;
  const soma=falta.reduce((s,q)=>s+PESO[q],0),pr=Math.max(0,r.p);
  /* nunca manda pular refeição: o mínimo é leve, e o que passar entra no saldo da semana */
  return{meal:big[0],ate:Math.round(ate(big[0])),r,plano:falta.map(q=>{const k=Math.max(q==="lanche"?120:300,Math.round(r.k*PESO[q]/soma/10)*10);return{q,k,p:Math.min(Math.round(k*.11),Math.round(pr*PESO[q]/soma))}}),passa:r.k<falta.reduce((s,q)=>s+(q==="lanche"?120:300),0)};
}
function restoCard(){
  let c=$("restoBox");if(!c){c=el("div","card");c.id="restoBox";$("meters").after(c)}const x=resto();c.hidden=!x||pref("resto")===todayK();if(c.hidden)return;
  const nome=q=>MEALS[q].replace(/^\S+\s/,"");c.innerHTML=`<h2>⚖️ O resto do dia</h2><p style="margin:0 0 8px">${nome(x.meal)} pesou: ${pt(x.ate)} kcal. ${x.passa?"Coma leve no que falta, sem pular. A diferença entra no saldo da semana.":"Para fechar na meta:"}</p>${x.plano.map(p=>`<div class="item"><div class="t">${MEALS[p.q]}</div><b>${x.passa?"até ":""}${pt(p.k)} kcal</b><small style="margin-left:10px">${p.p} g prot</small></div>`).join("")}`;
  const g=el("div","grid2");g.style.marginTop="8px";g.append(button("O que cabe?",()=>{$("meal").value=x.plano[0].q;$("sugg").closest("details").open=true;showDishes();$("sugg").scrollIntoView({block:"center",behavior:calm()?"auto":"smooth"})},"primary"),button("Entendi",()=>{pref("resto",todayK());c.hidden=true}));c.append(g);
}

/* ---- saldo da semana: um dia de exagero não estraga a semana ---- */
function saldo(){
  const seg=mondayOf(todayK()),l=daysFrom(seg,7).map((k,i)=>{const d=day(k),k_=total(d,"k"),hoje=k===todayK();return{k,l:"STQQSSD"[i],tem:d.items.length>0&&k<=todayK(),hoje,v:Math.round(k_-goals(k).k)}}),fech=l.filter(d=>d.tem&&!d.hoje),s=fech.reduce((a,d)=>a+d.v,0),h=l.find(d=>d.hoje),dias=l.filter(d=>d.k>=todayK()).length;
  return{l,s,n:fech.length,hoje:h,dias,alvo:Math.round(clamp(-s/dias,-250,150)/10)*10};
}
const saldoFrase=x=>!x.n?"A conta começa quando o primeiro dia da semana fechar.":x.s>150?`Semana ${pt(x.s)} kcal acima. ${pt(Math.min(250,Math.ceil(x.s/x.dias/10)*10))} a menos por dia até domingo ${x.s/x.dias<=250?"fecha na meta":"já ajuda, sem cortar demais"}.`:x.s<-1200?`Semana ${pt(-x.s)} kcal abaixo da meta. Não precisa passar fome: coma perto da meta nos próximos dias.`:x.s<0?`Semana na meta, com ${pt(-x.s)} kcal de folga.`:"Semana dentro da meta.";
function saldoCard(){
  const b=$("saldoBox");if(!b||!ready)return;const x=saldo(),top=Math.max(300,...x.l.filter(d=>d.tem).map(d=>Math.abs(d.v)));
  b.innerHTML=`<h2>⚖️ Saldo da semana</h2><div class="saldo">${x.l.map(d=>{const h=d.tem?Math.max(3,Math.abs(d.v)/top*44):0;return`<div><span><i style="height:${h}px;${d.v>0?"bottom:50%":"top:50%"};background:var(${d.hoje?"--muted":d.v>0?"--orange":"--leaf"})"></i></span><b>${d.tem?(d.v>0?"+":"")+pt(d.v):""}</b><small>${d.hoje?"hoje":d.l}</small></div>`}).join("")}</div><p style="margin:8px 0 0"><b>${esc(saldoFrase(x))}</b></p><p class="note">Acima da linha passou da meta do dia; abaixo, sobrou. O dia de hoje só entra na conta quando fechar.</p>`;
}
const topicsMesa=topics;topics=s=>{const t=topicsMesa(s),x=saldo();if(x.n&&x.l.some(d=>d.tem&&!d.hoje&&d.v>400))t.push({id:"saldo",peso:55,say:[x.s<=150?"Teve um dia pesado, mas a semana tá na meta. Boa!":saldoFrase(x)]});return t};

const renderMesa=self.renderIdeias;self.renderIdeias=()=>{renderMesa();if(!ready||!$("maisHoje"))return;restoCard();saldoCard()};
const readyMesa=self.afterReady;self.afterReady=()=>{readyMesa();
  $("file").multiple=true;$("file").onchange=e=>lerVarios(e.target.files);
  if(!$("saldoBox")){const c=el("div","card");c.id="saldoBox";$("week").before(c)}saldoCard();
  const g=document.querySelector(".ideias4");if(g&&!g.querySelector(".redes"))g.append(button("📍 Restaurantes",()=>redesBox(),"redes"));
};
(()=>{const css=document.createElement("style");css.textContent=`
.saldo{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.saldo span{display:block;position:relative;height:96px;background:linear-gradient(var(--line),var(--line)) 0 50%/100% 1px no-repeat}.saldo i{position:absolute;left:50%;width:20px;margin-left:-10px;border-radius:4px}.saldo b,.saldo small{display:block;text-align:center;font-size:13px;min-height:15px;font-variant-numeric:tabular-nums}.saldo small{color:var(--muted)}
#redeL{display:grid;gap:8px;margin-top:10px}#redeL .plan{width:100%}
`;document.head.append(css)})();
