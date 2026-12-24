/* ---------- versão 43, finanças: gasto que já desce do saldo, conta paga, diferença explicada, vários gastos de uma vez, mês do pagamento, como fechar o mês e a tela em 3 cartões ---------- */

/* ---- de onde saiu: débito e pix descem do saldo na hora; quando o banco manda o valor novo, vale o dele ---- */
const minhasContas=()=>finLe().contas.filter(c=>c.tipo==="conta"&&c.moeda==="BRL"),temCartao=()=>fin.contas.some(c=>c.tipo==="cartao");
const contaPadrao=()=>{const l=minhasContas();return l.length===1?l[0]:l.find(c=>c.id===fin.contaP)||null};
const contados=x=>{const m=fin?.mao?.[x.id],de=m&&m.t>(x.em||0)?m.t:x.q??(x.em||0),velho=dayAt(-4);return x.tipo!=="conta"?[]:fin.tx.filter(t=>t.cp===x.id&&t.o!=="b"&&(t.h||0)>de&&((t.h||0)>(x.em||0)||t.d>=velho))};
const valorBase=valorDe;valorDe=function(x,v){return cent(valorBase(x,v)+contados(x).reduce((s,t)=>s+(t.s==="-"?-t.v:t.v),0))};
const soltaSaldo=idadeDe;idadeDe=function(x){const base=soltaSaldo(x),n=contados(x).length;return n?`${base}, já com ${n===1?"o gasto":"os "+n+" gastos"} que você contou`:base};
/* o que a pessoa disse: "no débito", "no pix do Nubank", "no crédito", "em dinheiro" */
function meioDe_(txt){
  const s=semAcento(txt),b=minhasContas().find(c=>s.includes(semAcento(c.banco)));
  if(/\bcredito\b|\bparcel|\b\d+ ?(?:x|vezes)\b|\bcartao\b(?!.*debito)/.test(s)&&!/\bdebito\b|\bpix\b/.test(s))return{meio:"cartao"};
  if(/\bem dinheiro\b|\bno dinheiro\b|\bem especie\b|\bem maos\b/.test(s))return{meio:"dinheiro"};
  if(/\bdebito\b|\bpix\b|\btransferi|\bna conta\b/.test(s)||b)return{meio:"conta",cp:(b||contaPadrao())?.id};return{};
}
/* ---- vários gastos numa frase: cada valor com o seu lugar ---- */
const umGasto=leGasto;
function leGastos(txt){
  const o=String(txt||"").normalize("NFC").replace(/\s+/g," ").trim(),s=semAcento(o);if(s.length!==o.length||/\?/.test(s))return null;const v=GASTEI.exec(s);if(!v)return null;
  const R=new RegExp(VALOR.source,"g"),N=[];let m;while(m=R.exec(s)){if(m.index<v.index&&!N.length&&!/r\$|reais|conto/.test(m[0]))continue;const dep=s.slice(m.index+m[0].length),ant=s.slice(0,m.index);if(/^ ?(?:x\b|vezes|centavos|kg|g\b|ml\b|km\b|min)/.test(dep)||/\bdia $/.test(ant)||N.length&&/^\d{2}$/.test(m[1])&&/(?:reais|real|contos?) e $/.test(ant)&&!/^ (?:n[oa]|em|de|com)\b/.test(dep))continue;N.push(m.index)}
  if(N.length<2)return null;const cortes=[];for(let i=1;i<N.length;i++){const meio=s.slice(N[i-1],N[i]),c=[...meio.matchAll(/, e |, | e (?:mais )?|; | mais |\. /g)].at(-1);if(!c)return null;cortes.push([N[i-1]+c.index,N[i-1]+c.index+c[0].length])}
  const P=[];let a=0;for(const[x,y]of cortes){P.push(o.slice(a,x));a=y}P.push(o.slice(a));let verbo=v[1];const meio=meioDe_(o),l=[];
  for(let p of P){p=p.trim().replace(/^(?:comprei |paguei |gastei )?(?:um |uma |o |a )?(\p{L}.*?) (?:por|a|de|foi|deu) (?:r\$ ?)?(\d[\d.,]*)( mil)?(?: reais)?$/iu,(m,n,q,k)=>/^(?:n[oa]s?|com|em|de|recebi|ganhei|entrou|caiu)\b/i.test(n)?m:`gastei ${q}${k||""} com ${n}`);const w=GASTEI.exec(semAcento(p));if(w)verbo=w[1];const g=umGasto(w?p:`${/recebi|ganhei|entrou|caiu/.test(verbo)?"recebi":"gastei"} ${p}`);if(!g||/^(?:Gasto|Recebido)$/.test(g.n))return null;const q=meioDe_(p);if(/\bontem\b/.test(s))g.d=dayAt(-1);l.push({...g,...(q.meio?q:meio)})}
  return l;
}
/* sem internet a fala pode chegar por extenso: "trinta e cinco reais" */
const porExtenso=t=>{t=algarismos(t);return Object.keys(NUMS).some(k=>new RegExp(`\\b${k}\\b`).test(t))?t.replace(/\b([a-z]+)(?= (?:reais|real|contos?|centavos)\b)/g,(m,a)=>NUMS[a]>=1?NUMS[a]:m).replace(/(\b(?:gastei|paguei|recebi|ganhei|e|mais) |, )([a-z]+)(?= (?:n[oa]s?|em|de|com) )/g,(m,p,a)=>NUMS[a]>=2?p+NUMS[a]:m):t};
leGasto=function(txt){
  if(GASTEI.test(semAcento(txt||""))){const q=porExtenso(txt);if((q.match(/\d+/g)||[]).join()!==(String(txt).match(/\d+/g)||[]).join()&&!/\d,\d/.test(txt))txt=q;
    /* "35 e 90 no mercado" é 35,90 */
    txt=String(txt).replace(/(^|[^\d,.])(\d{1,4}) e ([1-9]\d)(?= (?:n[oa]s?|em|com|de) |\s*$)/i,"$1$2,$3")}
  const l=leGastos(txt);if(l)return{...l[0],mais:l.slice(1)};let t=String(txt||"");
  /* "comi 2 ovos e gastei 20 no mercado": o valor é o que vem depois do gastei */
  const s=semAcento(t),v=GASTEI.exec(s);if(v&&v.index&&s.length===t.normalize("NFC").length&&VALOR.test(s.slice(0,v.index))&&VALOR.test(s.slice(v.index)))t=t.normalize("NFC").slice(v.index);
  const g=umGasto(t);return g?{...g,n:g.n.replace(/^(?:Um|Uma) (?=\p{L}{3})/u,"").replace(/^\p{L}/u,a=>a.toUpperCase()),...meioDe_(txt)}:null;
};
/* ---- anotar sem repetir o que o banco já trouxe ---- */
const anotaBase=anota;
anota=function(g){
  finLe();const mais=(g.mais||[]).map(x=>anota({...x,mais:null})),k=lojaKey(g.n),solto=/^(?:gasto|recebido|compra)$/.test(k);
  const ja=!g.paga&&fin.tx.find(y=>y.o==="b"&&y.s===g.s&&!y.dj&&!y.p&&Math.abs(y.v-g.v)<.005&&Math.abs(diaN(y.d)-diaN(g.d))<=1&&(solto||lojaKey(y.n)===k||y.k==="g"&&y.c!=="outros"&&y.c===tipoDe(g.n)));
  let t;if(ja){ja.dj=1;if(g.c)ja.cm=g.c;poeTipo(ja);finGuarda();self.finMuda?.();t=ja;t._ja=1}
  else{const m=g.meio||(g.cp||g.paga?"":fin.meioL?.[k]||""),cp=g.cp||(m==="conta"||!m&&!temCartao()&&g.s==="-"&&!g.c?contaPadrao()?.id:/^conta:/.test(m)&&minhasContas().find(c=>c.id===m.slice(6))?.id);
    t=anotaBase({...g,cp:cp||""});t._m=m||(cp?"conta":"");
    /* o saldo do banco responde na hora? pergunta de novo, e o valor dele vale */
    if(cp&&conta_(cp)?.vivo)setTimeout(()=>saldosAgora(true),1500)}
  if(mais.length)t._mais=mais;return t;
};
const podeSaldo=t=>minhasContas().length>0&&t.o==="m"&&!t._ja&&!t.cp&&t.d>=dayAt(-3)&&(!t._m||t._m==="conta");
function poeMeio(t,m){
  const k=lojaKey(t.n);if(m==="conta"){const c=contaPadrao();if(!c)return qualConta(t);m="conta:"+c.id}
  if(/^conta:/.test(m)){t.cp=m.slice(6);fin.contaP=t.cp}t._m=m;if(k&&!/^(?:gasto|recebido|compra)$/.test(k))(fin.meioL??={})[k]=m;for(const q of t._mais||[])if(!q.cp&&!q._m){q.cp=t.cp||"";q._m=m}
  finGuarda();finDesenha();const c=conta_(t.cp);toast(c?`${t.s==="+"?"Entrou no":"Desceu do"} ${c.banco}: agora ${R$(valorDe(c,c.saldo))}.`:m==="cartao"?"Certo, vai na fatura. O saldo não muda.":"Certo, foi em dinheiro. O saldo não muda.");
}
function qualConta(t){const a=dialog(t.s==="+"?"Caiu em qual conta?":"Saiu de qual conta?","");for(const c of minhasContas())a.append(button(`${esc(c.banco)}<small>${R$(valorDe(c,c.saldo))}</small>`,()=>{$("dlg").close();poeMeio(t,"conta:"+c.id)},"plan wide"));a.append(el("p","note","Vou lembrar dessa escolha."));a.closeBtn()}
function perguntaMeio(t){
  if(t._m==="conta")return qualConta(t);const L=[t,...t._mais||[]],a=dialog(L.length>1?`${L.length} gastos · ${R$(cent(L.reduce((s,x)=>s+x.v,0)))}`:`${R$(t.v)} · ${esc(t.n)}`,`<p>${t.s==="+"?"Onde caiu?":"Pagou como?"}</p>`),v=(n,m,p)=>a.append(button(n,()=>{$("dlg").close();poeMeio(t,m)},"wide "+(p||"")));
  v(t.s==="+"?"🏦 Na conta":"🏦 Débito ou Pix","conta","primary");if(t.s==="-"&&temCartao())v("💳 Cartão de crédito","cartao");v("💵 Em dinheiro","dinheiro");a.append(button("Agora não",()=>$("dlg").close(),"link"));
}
const anotouBase=anotou;anotou=function(t){
  if(t._ja){delete t._ja;toast(`${t.n} · ${reais(t.v)}: o banco já tinha trazido. Não contei de novo.`);return}
  if(t._mais?.length){const l=[t,...t._mais],v=cent(l.filter(x=>x.s==="-").reduce((s,x)=>s+x.v,0));toast(`Anotei ${l.length}: ${l.map(x=>`${x.n} ${reais(x.v)}`).join(", ")}`,()=>{for(const x of l)if(x.o!=="b")tiraTx(x.id)});const z=zecaVivo();z?.play("abaco",{quiet:1});const p=podeHoje();self.zDiz(`Anotei ${l.length===2?"os dois":"os "+l.length}. ${R$(v)} no total.${p?p.v>=0?` Ainda dá ${R$(p.v)} hoje.`:" Por hoje, melhor parar por aqui.":""}`)}
  else anotouBase(t);
  if(podeSaldo(t)&&!$("dlg").open)setTimeout(()=>{if(!$("dlg").open)perguntaMeio(t)},350);
};
/* na conversa a pergunta vem em palavras; a resposta seguinte vale */
let meioQ=null;
const contaTx=t=>{const c=conta_(t.cp);return c?` ${t.s==="+"?"Entrou no":"Já desceu do"} ${c.banco}: ${R$(valorDe(c,c.saldo))}.`:""};
const respGrana=respondeFin;respondeFin=function(txt){
  finLe();const s=semAcento(txt).replace(/\s+/g," ").trim();
  if(meioQ&&Date.now()-meioQ.at<18e4&&s.split(" ").length<=6&&!GASTEI.test(s)){const m=meioDe_(txt),t=fin.tx.find(x=>x.id===meioQ.id);if(m.meio&&t){const cp=m.cp||(m.meio==="conta"?contaPadrao()?.id:"");if(m.meio==="conta"&&!cp)return"De qual banco?";const ok=t;meioQ=null;poeMeio(ok,m.meio==="conta"?"conta:"+cp:m.meio);return m.meio==="conta"?`Certo.${contaTx(ok)}`:m.meio==="cartao"?"Certo, vai na fatura. O saldo não muda.":"Certo, em dinheiro. O saldo não muda."}}
  const pg=falaPaguei(txt);if(pg)return pg;
  if(/\b(?:fechar o mes|como (?:eu )?(?:fecho|economizo|economizar)|onde (?:eu )?(?:economizo|corto|seguro))\b/.test(s)){const f=planoMes();if(f)return f.fala}
  const g=!/\?|quanto/.test(s)&&!leCompra(txt)&&!leSaldo(txt)&&leGasto(txt);if(!g)return respGrana(txt);
  const t=anota(g),l=[t,...(t._mais||[])];if(t._ja){delete t._ja;return`O banco já tinha trazido essa: ${t.n}, ${reais(t.v)}. Não contei de novo.`}
  let r=l.length>1?`Anotei ${l.length}: ${junta(l.map(x=>`${x.n}, ${reais(x.v)}`))}.`:`Anotei: ${t.n}, ${reais(t.v)}${t.k==="g"?`, em ${TIPOS[t.c][1].toLowerCase()}`:""}.`;
  r+=contaTx(t);if(podeSaldo(t)){meioQ={id:t.id,at:Date.now()};r+=t._m==="conta"?" De qual banco saiu?":t.s==="+"?" Caiu na conta ou foi em dinheiro?":temCartao()?" Foi no débito, no cartão ou em dinheiro?":" Saiu da conta ou foi em dinheiro?"}return r;
};
/* mostra e deixa mudar de onde saiu */
const txGrana=txBox;txBox=function(t){txGrana(t);if(t.o==="b"||!minhasContas().length)return;const c=conta_(t.cp);$("dlg").querySelector(".tipos")?.after(button(c?`🏦 Saiu do ${esc(c.banco)} · mudar`:t.s==="+"?"🏦 Onde caiu?":"🏦 De onde saiu?",()=>{$("dlg").close();t.cp="";t._m="";setTimeout(()=>perguntaMeio(t),60)},"wide"))};

/* ---- já paguei ---- */
const contaPaga=(fat,venc)=>fin.tx.find(t=>t.paga?.fat===fat&&t.paga.d===venc);
const cartoesBase=cartoes;cartoes=function(){return cartoesBase().map(g=>({...g,velhas:g.velhas.filter(f=>!contaPaga(g.k,f.venc)),pagaA:g.venc?contaPaga(g.k,g.venc)?.v||0:0}))};
const vencendoBase=vencendo;vencendo=function(ate){const C=cartoes(),h=todayK();return vencendoBase(ate).map(x=>x.c==="fatura"?{...x,fat:C.find(g=>`Fatura ${g.banco}`===x.n&&(x.aberta?g.venc===x.d:g.velhas.some(f=>f.venc===x.d)))?.k}:x).filter(x=>!(x.fat&&contaPaga(x.fat,x.d)))};
const contasMesBase=contasMes;contasMes=function(m){
  const o=contasMesBase(m),P=fin.tx.filter(t=>t.paga&&mesDe(t.paga.d)===m);for(const t of P){const nome=t.paga.fat?`Fatura ${t.paga.fat.split("|")[0]}`:t.n,x=o.find(q=>(t.paga.fat?q.n===nome&&q.d===t.paga.d:lojaKey(q.n)===lojaKey(nome)));if(x){x.pago=1;x.v=t.v}else o.push({d:t.paga.d,n:nome,v:t.v,pago:1,...(t.paga.fat?{f:1}:{})})}
  return o.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:b.v-a.v);
};
function pagou(x,v=x.v,cp){
  const c=cp===undefined?contaPadrao()?.id||"":cp,t=anota({v:cent(v),s:"-",n:x.n,d:todayK(),cp:c,paga:{d:x.d,...(x.fixa?{fixa:x.fixa}:x.fat?{fat:x.fat}:{k:lojaKey(x.n)})},...(x.fat?{km:"m"}:x.c&&TIPOS[x.c]?{c:x.c}:{})});syncSlots?.();return t;
}
function pagouUI(x){
  const t=pagou(x),c=conta_(t.cp);toast(`${x.n} paga · ${R$(t.v)}${c?`. Desceu do ${c.banco}`:""}`,()=>tiraTx(t.id),()=>{form(x.n,[["v","Quanto pagou (R$)","number",t.v],...(minhasContas().length?[["c","Saiu de onde","select",[...minhasContas().map(q=>[q.banco,q.id]),["Não mexer no saldo",""]]]]:[])],r=>{t.v=cent(r.v)||t.v;t.cp=r.c??t.cp;if(t.cp)fin.contaP=t.cp;finGuarda();finDesenha()});const s=$("dlg").querySelector("select");if(s)s.value=t.cp||""});
  if(!t.cp&&minhasContas().length>1&&!$("dlg").open)setTimeout(()=>qualConta(t),350);zecaVivo()?.play("abaco",{quiet:1});
}
function falaPaguei(txt){
  const s=semAcento(txt).replace(/\s+/g," ").trim();if(/\?/.test(s)||!/\b(?:(?:ja )?paguei|ja pagou|(?:ja )?(?:esta|foi|ta) pag[ao]|quitei|marca\w* .*pag[ao])\b/.test(s)||/\bnao\b/.test(s))return null;
  const V=vencendo(45),w=s.replace(/\b(?:ja|paguei|pagou|esta|foi|ta|quitei|marca\w*|como|pag[ao]|conta|contas|fatura|cartao|minha|meu|do|da|de|no|na|com|em|reais|hoje|ontem|debito|pix|o|a|e)\b|r\$|[^a-z ]/g," ").split(/\s+/).filter(x=>x.length>2),fat=/fatura|cartao/.test(s),SIN={luz:/energia|eletr|cpfl|enel|cemig|copel|light|equatorial/,agua:/agua|sabesp|sanea|copasa|sanepar/,internet:/internet|fibra|vivo|claro|tim|\boi\b/,telefone:/vivo|claro|tim|\boi\b|telef/,academia:/fit|academia|gym/,aluguel:/alugu|imobil/};
  let l=V.filter(x=>fat?x.c==="fatura":x.c!=="fatura");if(w.length)l=l.filter(x=>w.some(q=>semAcento(x.n).includes(q)||SIN[q]?.test(semAcento(x.n))));else if(!fat)return null;if(!l.length)return VALOR.test(s)?null:fat?"Não achei fatura para pagar agora.":null;
  /* o valor falado vale mais que o esperado */
  const m=VALOR.exec(s);let v=m?+m[1].replace(/\.(?=\d{3}\b)/g,"").replace(",","."):0;if(m?.[2])v*=1000;const x=l[0];if(new Set(l.map(q=>q.n)).size>1&&!w.length)return`Qual delas: ${junta([...new Set(l.map(q=>q.n.replace("Fatura ","")))])}? Me diz “paguei a fatura do ${x.n.replace("Fatura ","")}”.`;
  if(v&&!fat&&Math.abs(v-x.v)>x.v*.6)return null;const q=meioDe_(txt),t=pagou(x,v||x.v,q.cp||undefined),c=conta_(t.cp);let r=`Marquei ${x.n} como paga: ${R$(t.v)}.`;
  if(c)r+=` Desceu do ${c.banco}, que agora tem ${R$(valorDe(c,c.saldo))}.`;else if(minhasContas().length){meioQ={id:t.id,at:Date.now()};r+=" De qual banco saiu?"}return r;
}
/* ---- conferir a diferença: o saldo mudou mais do que as compras mostram ---- */
const somaConta=(c,d0)=>{let s=0;const h=todayK();for(const t of fin.tx)if((t.cc===c.id||t.cp===c.id)&&t.d>=d0&&t.d<=h)s+=t.s==="-"?-t.v:t.v;return cent(s)};
function diferencas(){
  if(lendo)return[];const F=fin.cf??={},o=[];for(const c of minhasContas()){const v=valorDe(c,c.saldo),q=F[c.id];const novo=()=>{const d0=dayAt(-6);F[c.id]={v,d0,s:somaConta(c,d0),t:Date.now()}};if(!q){novo();continue}
    const d=cent((v-q.v)-(somaConta(c,q.d0)-q.s));if(Math.abs(d)<2){if(Date.now()-q.t>12*864e5)novo();else q.dif=null;continue}
    if(!q.dif||Math.abs(q.dif.v-d)>.01)q.dif={v:d,t:Date.now()};if(q.ig===d)continue;o.push({c,v:d,ok:novo,em:q.dif.t})}
  return o;
}
function difBox(x){
  const f=x.v<0,a=dialog(f?`Falta explicar ${R$(-x.v)}`:`Entrou ${R$(x.v)} a mais`,`<p>${f?`O ${esc(x.c.banco)} desceu mais do que as compras que eu conheço. Teve algum gasto que você não me contou?`:`O ${esc(x.c.banco)} subiu mais do que eu sei. O que foi?`}</p>`),lança=(n,s)=>{const t=anotaBase({v:cent(Math.abs(x.v)),s,n,d:todayK(),cp:x.c.id});t.h=(Math.max(x.c.em||0,fin.mao?.[x.c.id]?.t||0))-1;finGuarda();finDesenha();toast(`Anotei ${n}. O saldo já estava certo.`,()=>tiraTx(t.id),()=>txBox(t))};
  a.append(button(f?"Foi um gasto":"Recebi",()=>{$("dlg").close();setTimeout(()=>form(f?"O que foi?":"De onde veio?",[["n","Nome","text",f?"":"Recebido"]],v=>lança(lojaNome(v.n),f?"-":"+")),60)},"primary"),button("Vai aparecer depois<small>as compras chegam depois do saldo</small>",()=>{fin.cf[x.c.id].ig=x.v;finGuarda();finDesenha();$("dlg").close()},"plan"),button("Não sei, pode deixar",()=>{x.ok();finGuarda();finDesenha();$("dlg").close()}));
}
const linhaGrana=linhaConta;linhaConta=function(c){const r=linhaGrana(c),x=diferencas().find(q=>q.c.id===c.id);if(!x)return r;const f=document.createDocumentFragment();f.append(r,button(x.v<0?`🔍 Falta explicar ${R$(-x.v)}`:`🔍 ${R$(x.v)} sem explicação`,()=>difBox(x),"difF"));return f};

/* ---- o dia em que recebe ---- */
function diaRecebe(){const por={};for(const t of finLe().tx)if(t.k==="e"&&t.d>=dayAt(-125)&&t.d<=todayK()){const m=mesDe(t.d);if(!por[m]||t.v>por[m].v)por[m]=t}const l=Object.values(por).filter(t=>t.v>=300).map(t=>+t.d.slice(8)).sort((a,b)=>a-b);if(l.length<2||l.at(-1)-l[0]>4)return 0;const d=l[l.length>>1];return d>28?28:d}

/* ---- como fechar o mês: quanto por dia e onde é mais fácil segurar ---- */
const FLEX=["entrega","fora","lazer","compras","transporte","outros"],SEGURA={entrega:"pedido",fora:"lanche fora",lazer:"passeio",compras:"compra",transporte:"corrida ou posto",outros:"gasto"};
function planoMes(){
  const f=fimMes(),p=f?.p||podeHoje();if(!p)return null;const dias=p.dias,resto=cent(p.livre-p.antes-p.hoje),dia=Math.max(0,cent(resto/dias)),h=todayK(),l=fin.tx.filter(t=>sinal(t)>0&&t.d<=h&&t.d>dayAt(-31)),falta=f?Math.max(0,cent(-f.sobra)):0,op=[];
  for(const c of FLEX){const q=l.filter(t=>t.c===c&&!t.p),n=q.length;if(n<2)continue;const med=cent(q.reduce((s,t)=>s+sinal(t),0)/n),vem=Math.round(n/30*dias);if(vem<1||med<8)continue;const corta=Math.max(1,Math.min(Math.ceil(vem*.6),falta?Math.ceil(falta/med):vem));op.push({c,med,vem,corta,eco:cent(corta*med)})}
  op.sort((a,b)=>b.eco-a.eco);const T=op.slice(0,3);
  const fala=falta?`Vão faltar uns ${R$(falta)}. ${resto>0?`Para fechar, gaste até ${R$(dia)} por dia; hoje a média é ${R$(f.r)}.`:"O que dava para o mês já foi, então segure tudo que não for conta."}${T[0]?` O mais fácil é cortar ${T[0].corta} ${SEGURA[T[0].c]}${T[0].corta>1&&!/ /.test(SEGURA[T[0].c])?"s":""}: economiza ${R$(T[0].eco)}.`:""}`:`O mês fecha. Dá para gastar até ${R$(dia)} por dia até o fim.`;
  return{falta,dia,r:f?.r,op:T,dias,resto,fala};
}
function planoBox(){
  const p=planoMes();if(!p)return rendaBox();const soma=p.op.reduce((s,o)=>s+o.eco,0),a=dialog("Como fechar o mês",p.falta?`<div class="fechaF"><div><small>Vai faltar</small><b class="neg">${R$(p.falta)}</b></div><div><small>Gaste até</small><b>${R$(p.dia)}</b><small>por dia, ${p.dias} ${p.dias===1?"dia":"dias"}</small></div></div>${p.r?`<p class="note">Sua média está em ${R$(p.r)} por dia.</p>`:""}${p.op.length?`<h3>Onde é mais fácil segurar</h3>${p.op.map(o=>`<div class="item"><div class="t"><b>${TIPOS[o.c][1]}</b><small>${o.corta} a menos, uns ${R$(o.med)} cada</small></div><b>${R$(o.eco)}</b></div>`).join("")}${soma>=p.falta?"<p>Segurando isso, <b>o mês fecha</b>.</p>":`<p>Isso cobre ${R$(soma)}. O resto pode vir do que você ia guardar.</p>`}`:""}`:`<p>${p.fala}</p>`);a.closeBtn();
}

/* ---- fatura mais clara: quanto pagar, até quando e se o saldo cobre ---- */
function cobre(v){if(!minhasContas().length)return"";const s=saldoTotal();return s>=v?`<small class="cobre">✓ O saldo cobre e sobram ${R$(cent(s-v))}</small>`:`<small class="cobre falta">Faltam ${R$(cent(v-s))} no saldo</small>`}
cardCartoes=function(){
  const l=cartoes();if(!l.length)return null;const c=el("div","card semCaixa","<h2>💳 Cartões de crédito</h2>");c.dataset.d="cartoes";
  for(const g of l){const f=g.velhas[0],perto=!f&&g.v>0&&g.venc&&!g.pagaA&&diaN(g.venc)-diaN(todayK())<=7,T=fin.tetoC[g.k]||0,b=el("div","cartaoB"),x=f?{d:f.venc,n:`Fatura ${g.banco}`,v:f.v,c:"fatura",fat:g.k}:perto?{d:g.venc,n:`Fatura ${g.banco}`,v:g.v,c:"fatura",fat:g.k}:null;
    const q=el("button","cartaoF",`<span class="cb">${esc(g.banco)}${g.finais.length?` <small>final ${esc(g.finais.join(" e "))}</small>`:""}</span>${f?`<small>Fatura fechada, pagar até ${br(f.venc)}</small><b class="cv">${R$(f.v)}</b>${cobre(f.v)}<small class="outraF">Fatura atual: <b>${g.sabe?R$(g.v):"—"}</b>${g.fecha?`, fecha ${quandoF(g.fecha,g.est)}`:""}</small>`:`<small>Fatura atual</small><b class="cv">${g.sabe?R$(g.v):"—"}</b>${g.fecha||g.venc?`<small>${[g.fecha&&"fecha "+quandoF(g.fecha,g.est),g.venc&&"vence "+quandoF(g.venc,g.ve)].filter(Boolean).join(" · ")}</small>`:""}${g.pagaA?`<small class="cobre">✓ Você marcou como paga</small>`:perto?cobre(g.v):""}`}${T?`<small>${g.v>T?`⚠️ passou ${R$(g.v-T)} do seu teto de ${R$(T,1)}`:`Seu teto: restam ${R$(T-g.v)} de ${R$(T,1)}`}</small>`:""}${g.limite?`<small>Limite livre: <b>${R$(g.livre)}</b> de ${R$(g.limite)}</small>`:""}`);q.type="button";q.onclick=()=>cartaoBox(g.k);
    const a=el("div",x?"grid2":"");a.append(button("Ver compras",()=>cartaoBox(g.k)));if(x)a.append(button("✓ Já paguei",()=>pagouUI(x)));a.firstChild.classList.add("wide");b.append(q,a);c.append(b)}
  return c;
};
const contasGrana=contasCard;contasCard=function(b){
  if(!b)return;contasGrana(b);const V=vencendo(),I=[...b.querySelectorAll(".item")];for(const x of V){const i=I.find(q=>q.querySelector("small")?.textContent.startsWith(quando(x.d))&&q.querySelector(".t b")?.textContent===x.n);if(i&&!i.dataset.p){i.dataset.p=1;i.classList.add("pagaL");const p=button("Paguei",()=>pagouUI(x),"pagB");p.setAttribute("aria-label",`Marcar ${x.n} como paga`);i.append(p)}}
};

/* ---- a tela em 3 cartões que abrem ---- */
const G3=[["gastos","💸","Gastos"],["contasF","🧾","Contas e cartões"],["guardF","🐷","Guardado"]],abG={};
const hojeGrana=hojeBolso;/* o cartão do dia sem os quadrinhos: cada total está no seu cartão */
cardHoje=function(){
  const c=hojeGrana(),f=fimMes(),cc=minhasContas();if(f){const p=el("p","fimF",fimFrase());p.classList.toggle("falta",f.sobra<0);c.querySelector(".link")?.before(p);if(f.sobra<0)p.after(button("Como fechar o mês",planoBox,"wide fechaB"))}
  if(cc.length){const D=diferencas()[0],s=button(`<span>Nas contas<small>${D?`🔍 falta explicar ${R$(Math.abs(D.v))}`:diaDosValores(cc)}</small></span><b>${R$(saldoTotal())}</b>`,()=>D?difBox(D):abreF("finBancos"),"saldoG");c.append(s)}
  return c;
};
function pagarAte(){const f=fimPer(perAgora()),n=Math.max(7,diaN(f)-diaN(todayK())),l=vencendo(n);return{v:cent(l.reduce((s,x)=>s+x.v,0)),l,f}}
function g3(){
  const v=$("v-fin");let ant=$("finBox");for(const[id,ic,n]of G3){let d=$("g3_"+id);if(!d){d=el("details","g3",`<summary><i data-emoji>${ic}</i><span><b>${n}</b><small></small></span><em></em></summary><div class="g3b"><div class="g3s"></div></div>`);d.id="g3_"+id;d.ontoggle=()=>{abG[id]=d.open;for(const q of d.querySelectorAll(".g3b>details[data-ab]"))if(d.open&&!q.open)q.open=true};d.open=!!abG[id];
      const leva={gastos:["finMeses"],contasF:["finBancos","finContas"],guardF:["finInv"]}[id];for(const q of leva){const x=$(q)?.closest("details");if(x){if(q!=="finMeses"&&q!=="finContas")x.dataset.ab=1;d.lastChild.append(x)}}}
    if(ant.nextElementSibling!==d)ant.after(d);ant=d}
  const m=perAgora(),r=mesResumo(m),pg=pagarAte(),gu=cent(investidos().filter(i=>i.moeda==="BRL").reduce((s,i)=>s+i.v,0)),re=rendeuTudo(mesDe(todayK())),T={gastos:[R$(r.g),r.cats[0]?`mais em ${TIPOS[r.cats[0][0]][1].toLowerCase()}`:"nada neste mês"],contasF:[R$(pg.v),pg.l[0]?`a pagar · ${pg.l[0].n} ${quando(pg.l[0].d)}`:"nada para pagar agora"],guardF:[R$(gu),re>0?`rendeu ${R$(re)} no mês`:gu?"ver onde está":"nada guardado ainda"]};
  for(const[id]of G3){const d=$("g3_"+id);d.querySelector("em").textContent=T[id][0];d.querySelector("summary small").textContent=T[id][1]}
  const poe=(id,l)=>$("g3_"+id).querySelector(".g3s").replaceChildren(...l.filter(Boolean)),D=(id,c)=>{if(!c)return null;const q=el("div","semCaixa");q.dataset.d=id;q.append(c);return q};
  poe("gastos",[D("tipos",tiposBolso()),D("ultimas",ultBolso()),emDobra("desejos","🎁 Lista de desejos",cardDesejos())]);poe("contasF",[cardCartoes()]);
}
USA.fin=()=>true;
const abreGrana=abreF;abreF=function(id){const n=$("v-fin").querySelector(`[data-d=${id}]`)||$(id),g=n?.closest(".g3");if(g)g.open=true;return abreGrana(id)};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
.g3,.g3b,.g3s,.g3s>*{min-width:0}.g3{border:1px solid var(--line);border-radius:22px;background:var(--card);margin:0 0 12px;overflow:hidden}.g3>summary{display:grid;grid-template-columns:34px minmax(0,1fr) auto 16px;align-items:center;gap:10px;min-height:76px;padding:10px 16px;list-style:none;cursor:pointer}.g3>summary::-webkit-details-marker{display:none}.g3>summary::before{content:none!important}.g3>summary::after{content:"";width:9px;height:9px;border:solid var(--muted);border-width:0 2.5px 2.5px 0;transform:translateY(-3px) rotate(45deg);transition:transform .2s;justify-self:center}.g3[open]>summary::after{transform:translateY(3px) rotate(225deg)}.g3 summary i{font-style:normal;font-size:26px}.g3>summary b{display:block;font-size:18px}.g3>summary small{display:block;margin:0!important;color:var(--muted);font-size:14px;font-weight:600;line-height:1.3}.g3>summary em{font-style:normal;font-weight:900;font-size:20px;font-variant-numeric:tabular-nums;letter-spacing:-.5px;white-space:nowrap}
body.letraG .g3>summary{grid-template-columns:34px minmax(0,1fr) 16px;padding:12px 14px}body.letraG .g3>summary em{grid-column:2;grid-row:2}body.letraG .g3>summary span{min-width:0;overflow-wrap:anywhere}
.g3b{padding:0 6px 10px;border-top:1px solid var(--line)}.g3b .card{border:0;background:none;box-shadow:none;margin:0;padding:12px 10px}.g3b .fold{margin:6px 4px}.g3b .semCaixa+.semCaixa{border-top:1px solid var(--line)}
.saldoG{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;background:var(--soft);border:0;margin-top:12px;padding:12px 14px;min-height:60px}.saldoG span{font-weight:700}.saldoG small{display:block;color:var(--muted);font-size:14px}.saldoG b{font-size:21px;font-weight:900;font-variant-numeric:tabular-nums}
.cartaoB+.cartaoB{border-top:1px solid var(--line);margin-top:14px;padding-top:8px}.cartaoB .grid2,.cartaoB .wide{margin:4px 0 0}.cobre{color:var(--entrou,var(--leaf))!important;font-weight:700}.cobre.falta{color:var(--orange)!important}.outraF{margin-top:6px}
.difF{width:100%;background:color-mix(in srgb,var(--orange) 16%,transparent);border:0;margin:8px 0;min-height:48px;font-weight:700}.pagaL{flex-wrap:wrap}.pagB{min-height:44px;padding:8px 14px;font-size:15px;margin-left:8px}
.fechaF{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fechaF>div{background:var(--soft);border-radius:14px;padding:12px}.fechaF small{display:block;color:var(--muted);font-size:14px;font-weight:600}.fechaF b{font-size:24px;font-weight:900}.fechaF .neg{color:var(--red)}.fechaB{margin-top:10px}`}));
