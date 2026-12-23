/* ---------- dinheiro que cuida: fatura fechando, parcelas, cobrança estranha, fechamento do mês, meta e rendimento dos cofrinhos, delivery ou mercado, humor do Zeca sábio ---------- */

/* ---- parcelas: quantas faltam e quando acaba ---- */
const nMes=k=>+k.slice(0,4)*12+ +k.slice(5,7);
function parcelas(){
  const h=todayK(),g=new Map();for(const t of finLe().tx)if(t.p&&t.p[1]>1&&t.k==="g"&&t.p[0]<=t.p[1]){const k=[t.cc,lojaKey(t.n)||t.n,t.p[1],Math.round(t.v)].join("|");(g.get(k)||g.set(k,[]).get(k)).push(t)}
  const o=[],mais=(d,n)=>mesMais(mesDe(d),n)+d.slice(7);
  for(const l of g.values()){
    /* cada banco data de um jeito: no dia de cada parcela, ou todas no dia da compra */
    const dias={};for(const t of l)(dias[t.d]??=new Set()).add(t.p[0]);const L=l.map(t=>({t,p:t.p[0],e:dias[t.d].size>1?mais(t.d,t.p[0]-1):t.fp&&nMes(t.fp)-nMes(t.d)>1?t.fp+"-01":t.d})).sort((a,b)=>a.e<b.e?-1:a.e>b.e?1:a.p-b.p),C=[];
    for(const x of L){const ini=nMes(x.e)-x.p+1,c=C.filter(c=>!c.x.some(y=>y.p===x.p)&&Math.abs(c.ini-ini)<=1).sort((a,b)=>Math.abs(a.ini-ini)-Math.abs(b.ini-ini))[0];c?c.x.push(x):C.push({ini,x:[x]})}
    for(const{x}of C){x.sort((a,b)=>a.p-b.p);const ja=x.filter(y=>y.e<=h).at(-1),r=ja||x[0],T=r.t.p[1],n=ja?Math.min(T,ja.p+Math.max(0,nMes(h)-nMes(ja.e)-(h.slice(8)<ja.e.slice(8)?1:0))):r.p-1,faltam=T-n;if(faltam>0)o.push({n:r.t.n,v:r.t.v,pagas:n,T,faltam,resta:cent(faltam*r.t.v),fim:mesMais(mesDe(r.e),T-r.p),banco:conta_(r.t.cc)?.banco||""})}
  }
  return o.sort((a,b)=>a.fim<b.fim?-1:a.fim>b.fim?1:b.v-a.v);
}
self.contasExtra=b=>{const l=parcelas();if(!l.length)return;b.append(el("h2","sepF",`Parcelas · faltam ${R$(l.reduce((s,x)=>s+x.resta,0))}`));for(const x of l)b.append(el("div","item parcF",`<div class="t"><b>${esc(x.n)}</b><small>${x.faltam===1?"falta 1":`faltam ${x.faltam}`} de ${x.T} · livre em ${mesTit(x.fim).toLowerCase()}</small><div class="barF"><u style="width:${(x.pagas/x.T*100).toFixed(0)}%"></u></div></div><b>${R$(x.v)}</b>`))};

/* ---- cobrança para conferir: repetida, ou muito acima do normal da loja ---- */
function estranhas(){
  finLe();const de=dayAt(-12),h=todayK(),visto=new Set(fin.visto||[]),o=[],por={};for(const t of fin.tx)if(t.k==="g"&&t.d<=h&&!t.pend)(por[lojaKey(t.n)]??=[]).push(t);
  for(const[k,l]of Object.entries(por)){if(!k||l.length<2)continue;const novas=l.filter(t=>t.d>=de&&!t.p&&!visto.has(t.id));if(!novas.length)continue;l.sort((a,b)=>a.d<b.d?-1:1);
    for(const t of novas){
      const par=t.v>=5&&t.c!=="transporte"&&t.o==="b"&&l.find(x=>x!==t&&x.o==="b"&&!x.p&&x.cc===t.cc&&Math.abs(x.v-t.v)<.005&&Math.abs(diaN(x.d)-diaN(t.d))<=1&&(x.d<t.d||x.d===t.d&&l.indexOf(x)<l.indexOf(t)));
      if(par){o.push({t,q:"dupla",txt:`Apareceu duas vezes ${par.d===t.d?"no mesmo dia":"em dias seguidos"}`});continue}
      const ant=l.filter(x=>x!==t&&x.d<=t.d&&!x.p).map(x=>x.v).sort((a,b)=>a-b);if(ant.length>=4){const med=ant[ant.length>>1];if(t.v>med*3&&t.v>ant.at(-1)*1.6&&t.v-med>=40)o.push({t,q:"alta",txt:`Você costuma gastar uns ${R$(med)} aí`})}}}
  return o.sort((a,b)=>a.t.d<b.t.d?1:-1).slice(0,3);
}
const jaVi=t=>{fin.visto=[...(fin.visto||[]),t.id].slice(-200);finGuarda();finDesenha();syncSlots?.()};
function cardEstranhas(){
  const l=estranhas();if(!l.length)return null;const c=el("div","card","<h2>⚠️ Confere para mim?</h2>");
  for(const x of l){const r=el("div","estrF",`<div class="item"><div class="t"><b>${esc(x.t.n)}</b><small>${br(x.t.d)}${conta_(x.t.cc)?" · "+esc(conta_(x.t.cc).banco):""} · ${x.txt}</small></div><b>${R$(x.t.v)}</b></div>`),g=el("div","grid2");g.append(button("Está certo",()=>{jaVi(x.t);toast("Combinado, está certo.")}),button("Ver compra",()=>txBox(x.t)));r.append(g);c.append(r)}
  c.append(el("p","note","Se não foi você, fale com o banco pelo app dele."));return c;
}

/* ---- fechamento do mês em cena ---- */
function fatosMes(m){
  const a=mesResumo(m),b=mesResumo(mesMais(m,-1)),B=Object.fromEntries(b.cats),A=Object.fromEntries(a.cats),l=txMes(m).filter(t=>t.k==="g"),dif=[...new Set([...Object.keys(A),...Object.keys(B)])].map(c=>[c,cent((A[c]||0)-(B[c]||0))]).sort((x,y)=>x[1]-y[1]),T6=[5,4,3,2,1,0].map(i=>mesMais(m,-i)),k0=T6.findIndex(k=>mesResumo(k).n>=5),meses=T6.slice(k0<0?5:k0);
  return{m,a,b,top:a.cats[0],caiu:b.g&&dif[0]?.[1]<=-20?dif[0]:null,subiu:b.g&&dif.at(-1)?.[1]>=20?dif.at(-1):null,maior:l.filter(t=>!t.p).sort((x,y)=>y.v-x.v)[0],ped:l.filter(t=>t.c==="entrega"),meses,g6:meses.map(k=>mesResumo(k).g),sobra:cent(a.e-a.g)};
}
function cenaMes(m){
  const f=fatosMes(m),N=m=>MES[+m.slice(5)-1],vv=v=>escondido()?"••••":pt(Math.round(v)),o=[],d=f.b.g?Math.round((f.a.g/f.b.g-1)*100):0;
  o.push({a:"abaco",g:`<i>R$</i> ${vv(f.a.g)}`,n:`saíram em ${N(m)}`,c:"--brand",v:f.g6,x:f.b.g&&Math.abs(d)>=3?`${d>0?"▲":"▼"} ${Math.abs(d)}% ${d>0?"a mais":"a menos"} que em ${N(mesMais(m,-1))}`:"",fala:!f.b.g?"Esse é o nosso primeiro mês de contas.":d<=-3?"Gastou menos que no mês anterior. Muito bem.":d>=3?"Gastou mais que no mês anterior. Vamos ver onde.":"Ficou bem parecido com o mês anterior."});
  if(f.top)o.push({a:"professor",g:`${Math.round(f.top[1]/f.a.g*100)}<i>%</i>`,n:`foi em ${TIPOS[f.top[0]][1].toLowerCase()}`,c:"--orange",v:f.meses.map(k=>mesResumo(k).cats.find(x=>x[0]===f.top[0])?.[1]||0),fala:`É onde mais saiu: ${R$(f.top[1])}.`});
  if(f.caiu)o.push({a:"orgulho",g:`<i>R$</i> ${vv(-f.caiu[1])}`,n:`a menos em ${TIPOS[f.caiu[0]][1].toLowerCase()}`,c:"--leaf",v:f.meses.map(k=>mesResumo(k).cats.find(x=>x[0]===f.caiu[0])?.[1]||0),fala:"Isso é economia de verdade."});
  if(f.subiu)o.push({a:"queixo",g:`<i>R$</i> ${vv(f.subiu[1])}`,n:`a mais em ${TIPOS[f.subiu[0]][1].toLowerCase()}`,c:"--red",v:f.meses.map(k=>mesResumo(k).cats.find(x=>x[0]===f.subiu[0])?.[1]||0),fala:"Aqui dá para apertar um pouco no próximo mês."});
  if(f.ped.length>=2)o.push({a:"olha",g:`${f.ped.length}<i>pedidos</i>`,n:"de delivery no mês",c:"--orange",x:R$(f.ped.reduce((s,t)=>s+t.v,0)),fala:f.ped.length>8?"Trocar um pedido por semana já faz diferença.":"Delivery sob controle."});
  if(f.a.e)o.push({a:f.sobra>=0?"guardasaco":"conselho",g:`<i>R$</i> ${vv(Math.abs(f.sobra))}`,n:f.sobra>=0?"sobraram no mês":"faltaram no mês",c:f.sobra>=0?"--leaf":"--red",fala:f.sobra>=0?"Guarda uma parte antes que ela suma.":"Saiu mais do que entrou. No próximo, a gente segura junto."});
  o.L=f.meses.map(k=>N(k)[0].toUpperCase());return o;
}
const mesPassado=()=>mesMais(mesDe(todayK()),-1);
function fechaBox(m=mesPassado()){finLe();if(mesResumo(m).n<5)return toast("Ainda tenho poucas contas desse mês.");emCena(cenaMes(m),"fechou_",`Como foi ${mesTit(m).toLowerCase()}`,()=>{if(m===mesPassado()){fin.fechou=m;finGuarda();finDesenha()}})}
function cardFechou(){const m=mesPassado();if(+todayK().slice(8)>10||fin.fechou===m||mesResumo(m).n<5)return null;const c=el("div","card",`<h2>📖 ${mesTit(m)} fechou</h2><p>Fiz as contas do mês inteiro para você.</p>`);c.append(button("Ver como foi",()=>fechaBox(m),"primary wide"));return c}
self.mesesExtra=b=>{const m=mesPassado();if(mesResumo(m).n>=5)b.append(button(`📖 Como foi ${mesTit(m).toLowerCase()}`,()=>fechaBox(m),"wide"))};

/* ---- quanto rendeu: guarda a primeira e a última leitura de cada mês e tira o que a pessoa colocou ---- */
self.depoisDeLer=()=>{
  const h=todayK(),m=mesDe(h),R=fin.rend??={},vivos=new Set();for(const i of fin.inv){if(i.moeda!=="BRL")continue;vivos.add(i.id);const q=(R[i.id]??={}),l=[h,i.v,i.g];(q[m]??={i:l}).f=l;for(const k of Object.keys(q))if(k<mesMais(m,-13))delete q[k]}
  for(const k of Object.keys(R))if(!vivos.has(k)&&!Object.keys(R[k]).some(x=>x>=mesMais(m,-2)))delete R[k];
};
const MEXEU=/reservad|retirad|guardad|cofrinho|caixinha|reserva/;
function rendeu(i,m=mesDe(todayK())){
  const q=finLe().rend?.[i.id];if(!q?.[m])return null;const a=q[mesMais(m,-1)]?.f,base=a&&+a[0].slice(8)>=20?a:q[m].i,fim=q[m].f;if(base[0]===fim[0])return null;
  if(base[2]!=null&&fim[2]!=null){const d=cent(fim[2]-base[2]);return Math.abs(d)<=base[1]*.25+1?d:null}
  if(!i.cofre)return null;const meus=fin.inv.filter(x=>x.cofre&&x.banco===i.banco),nomes=meus.map(x=>semAcento(x.n)),eu=semAcento(i.n),ids=new Set(fin.contas.filter(c=>c.banco===i.banco&&c.tipo==="conta").map(c=>c.id));let pos=0;
  for(const t of fin.tx)if(t.k==="m"&&t.d>base[0]&&t.d<=fim[0]&&ids.has(t.cc)){const s=semAcento(t.n);if(!MEXEU.test(s))continue;if(meus.length>1&&!nomes.some(n=>s.includes(n)))return null;if(meus.length===1||s.includes(eu))pos+=t.s==="-"?t.v:-t.v}
  /* mais que isso em um mês não é rendimento: foi dinheiro que entrou sem aparecer no extrato */
  const d=cent(fim[1]-base[1]-pos);return d>=-.01&&d<=Math.max(base[1],fim[1])*.025?Math.max(0,d):null;
}
const rendeuTudo=m=>{const l=fin.inv.map(i=>rendeu(i,m)).filter(v=>v!=null);return l.length?cent(l.reduce((a,b)=>a+b,0)):null};

/* ---- meta de cada cofrinho ---- */
const faltaMes=(de,ate)=>Math.max(1,Math.ceil((diaN(ate)-diaN(de))/30.4));
function metaBox(i){const M=(fin.metaC||{})[i.id];form(`Meta: ${i.n}`,[["v","Quanto quer juntar (R$, 0 tira a meta)","number",M?.v||""],["d","Até quando","date",M?.d||iso(new Date(Date.now()+182*864e5))]],x=>{const v=cent(x.v);fin.metaC??={};if(!(v>0))delete fin.metaC[i.id];else if(!(x.d>todayK()))return toast("Escolha uma data mais para frente.");else fin.metaC[i.id]={v,d:x.d};finGuarda();finDesenha();if(v>0)zecaVivo()?.play("guardasaco",{quiet:1})})}
self.invExtra=i=>{
  const m=mesDe(todayK()),r=rendeu(i,m),M=(fin.metaC||{})[i.id];if(!i.cofre&&r==null)return null;const b=el("div","extraF");if(r!=null)b.append(el("small",null,`${r>=0?"Rendeu":"Caiu"} ${R$(Math.abs(r))} em ${MES[+m.slice(5)-1]}`));
  if(i.cofre){if(M){const p=Math.min(1,i.v/M.v),f=cent(M.v-i.v);b.append(el("div","barF",`<u style="width:${(p*100).toFixed(1)}%"></u>`));b.append(el("small",null,f<=0?`🎉 Meta de ${R$(M.v,1)} batida!`:M.d<=todayK()?`O prazo passou e faltam ${R$(f)}. Bora marcar outra data?`:`Faltam ${R$(f)} para ${R$(M.v,1)}. Guardando ${R$(Math.ceil(f/faltaMes(todayK(),M.d)))} por mês, chega em ${mesTit(mesDe(M.d)).toLowerCase()}.`))}
    b.append(button(M?"🎯 Mudar meta":"🎯 Pôr uma meta",()=>metaBox(i),"link"))}
  return b;
};

/* ---- delivery ou mercado: a mesma refeição pedindo e fazendo em casa ---- */
function comidaConta(){
  finLe();const de=dayAt(-30),h=todayK(),l=fin.tx.filter(t=>t.d>de&&t.d<=h),s=c=>cent(l.filter(t=>t.c===c).reduce((a,t)=>a+sinal(t),0)),ped=l.filter(t=>t.c==="entrega"&&t.k==="g").length,del=s("entrega"),mer=s("mercado");let ref=0;for(let i=0;i<30;i++)ref+=new Set(day(dayAt(-i)).items.map(x=>x.meal)).size;
  const casa=Math.max(0,ref-ped),um=ped?cent(del/ped):0,emCasa=casa>=12&&mer>0?cent(mer/casa):0;return{ped,del,mer,casa,um,emCasa,eco:ped>=2&&emCasa&&um>emCasa?cent((um-emCasa)*52/12):0};
}
self.tipoExtra=k=>{
  if(k!=="entrega"&&k!=="mercado")return null;const q=comidaConta();if(!q.ped||!q.mer)return null;const mx=Math.max(q.del,q.mer),L=(n,v,t)=>`<div class="tipoF" style="grid-template-columns:1fr auto"><span>${n}</span><b>${R$(v)}</b><div class="barF" style="grid-column:1/-1"><u style="width:${(v/mx*100).toFixed(1)}%"></u></div><small style="grid-column:1/-1">${t}</small></div>`;
  return el("div","card",`<h2>🍽️ Pedir ou cozinhar</h2><p class="note" style="margin:0 0 4px">Últimos 30 dias</p>${L("Delivery",q.del,`${q.ped} ${q.ped===1?"pedido":"pedidos"}, uns ${R$(q.um)} cada`)}${L("Mercado",q.mer,q.emCasa?`cerca de ${R$(q.emCasa)} por refeição em casa`:"anote mais refeições para eu calcular cada uma")}${q.eco?`<p>Trocando um pedido por semana, sobram uns <b>${R$(q.eco,1)}</b> por mês.</p><p class="note">Conta aproximada: divide o mercado pelas refeições que você anotou.</p>`:""}`);
};

/* ---- o Zeca sente o mês: tranquilo quando sobra, preocupado quando aperta ---- */
const HUMOR_FIN={calmo:{cara:{m:"sorrisinho"},leva:"moeda",faz:JEITO.fin.faz.slice(),sons:JEITO.fin.sons.slice()},
  sobra:{cara:{e:"feliz",m:"ri"},leva:"saco",faz:["guardasaco","contamoeda","orgulho","alisabarba","conselho"],sons:["aha","riso","manha","hmm"]},
  aperta:{cara:{e:"desconfia",m:"reta"},leva:"abaco",faz:["abaco","queixo","calculo","conselho","abaco"],sons:["hmm","resmunga","hmm","curioso"]}};
function humorDin(){const p=finLe().renda&&fin.tx.length?podeHoje():null;if(!p)return"calmo";if(p.estourou||p.v<0||p.dia<fin.renda/30*.2)return"aperta";return p.dia>=Math.max(0,p.livre)/30?"sobra":"calmo"}
let humorEra="calmo";function poeHumor(){const h=humorDin();if(h===humorEra)return;humorEra=h;Object.assign(JEITO.fin,HUMOR_FIN[h]);if(ready&&!$("v-fin").hidden)entraNoJeito()}

/* ---- avisos: fatura fechando, cobrança para conferir e mês fechado ---- */
const slotsTes=self.moreSlots;self.moreSlots=()=>{
  const s=slotsTes();if(!self.Android?.moneyTable||!fin?.tx.length)return s;const wd=k=>[String(new Date(k+"T12:00:00").getDay())],h=todayK();
  const g=cartoes().filter(g=>g.v>0&&g.fecha&&diaN(g.fecha)-diaN(h)>=2&&diaN(g.fecha)-diaN(h)<=8).sort((a,b)=>a.fecha<b.fecha?-1:1)[0];if(g)s.push({id:"fatura",t:1110,w:wd(maisDia(g.fecha,-2)),txt:`A fatura do ${g.banco} fecha ${g.est?"por volta do dia ":"dia "}${br(g.fecha)}${escondido()?"":` e está em ${reais(g.v)}`}. Depois disso, a compra cai na próxima.`});
  if(estranhas().length)s.push({id:"confere",t:1050,txt:"Vi uma cobrança que vale conferir. Está em Finanças."});
  const m=mesMais(mesDe(h),1)+"-01";if(h.endsWith("-01")?fin.fechou!==mesPassado()&&mesResumo(mesPassado()).n>=5:diaN(m)-diaN(h)<=6&&mesResumo(mesDe(h)).n>=5)s.push({id:"mes",t:620,w:wd(h.endsWith("-01")?h:m),txt:"O mês fechou! Vem ver como ele foi, em Finanças."});
  return s;
};
self.avisosFin=()=>[cardFechou(),cardEstranhas()];
self.falasTes=()=>{
  const o=[],x=estranhas()[0];if(x)o.push(x.q==="dupla"?`${x.t.n} cobrou duas vezes? Dá uma olhada.`:`${x.t.n} veio bem mais alto que o normal. Foi você?`);
  for(const g of cartoes())if(g.v>0&&g.fecha&&diaN(g.fecha)-diaN(todayK())<=5)o.push(`A fatura do ${g.banco} fecha ${quandoF(g.fecha,g.est)}. Compra grande? Espera virar.`);
  const r=rendeuTudo(mesDe(todayK()));if(r>0)o.push(`Seu dinheiro guardado rendeu ${R$(r)} neste mês, sem você fazer nada.`);const p=parcelas()[0];if(p&&p.faltam<=2)o.push(`Falta pouco: ${p.n} acaba em ${mesTit(p.fim).toLowerCase()}.`);return o;
};
(()=>{const css=document.createElement("style");css.textContent=`.extraF{padding:0 0 10px;margin-top:-4px}.extraF small{display:block;color:var(--muted);font-size:14px;line-height:1.45}.extraF .barF{margin:6px 0}.extraF .link{padding:4px 0!important}.parcF .t{flex:1}.parcF .barF{margin-top:7px}.estrF+.estrF{border-top:1px solid var(--line);margin-top:12px;padding-top:4px}.estrF .grid2{margin-top:4px}.card>.barF{margin:8px 0}`;document.head.append(css)})();
