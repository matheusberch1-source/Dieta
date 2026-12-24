/* ---------- dinheiro: separa cada gasto, junta bancos, avisos e o que a pessoa fala. Fica só neste celular: não vai para o backup nem para a IA ---------- */
/* regras e cuidados de leitura (sinal de conta e cartão, posições repetidas, data do fuso) conferidos nos projetos abertos
   pluggy-mcp-server, simplefinance-app e open-finance-plugin-mcp (MIT) */
const TIPOS={mercado:["🛒","Mercado"],fora:["🍔","Lanches e restaurantes"],entrega:["🛵","Delivery"],transporte:["⛽","Transporte"],casa:["💡","Casa e contas"],saude:["💊","Saúde e treino"],lazer:["🎬","Lazer e viagem"],assina:["🔁","Assinaturas"],compras:["🛍️","Compras"],estudo:["📚","Estudo"],banco:["🏛️","Juros e tarifas"],pessoas:["🤝","Pix para pessoas"],outros:["📦","Outros"]};
/* a ordem importa: a primeira que combinar vale. Texto sem acento e em minúsculas; as mesmas regras vão para o celular avisar na hora */
const REGRAS=[
  ["entrega","ifood|\\bifd|rappi|99 ?food|aiqfome|ze ?delivery|uber ?eats|keeta|delivery much"],
  ["compras","mercado ?livre|mercadolivre|meli\\b|amazon(?! prime)|amzn mktp|shopee|shein|aliexpress|temu|magalu|magazine ?lui|americanas|casas ?bahia|ponto ?frio|kabum|renner|riachuelo|\\bcea\\b|c&a|zara|marisa|havan\\b|nike|adidas|centauro|netshoes|decathlon|leroy|telha ?norte|petz|cobasi|pet ?shop|papelaria|o ?boticario|natura\\b|calcado|\\bmodas?\\b"],
  ["assina","netflix|spotify|prime video|amazon ?prime|primebr|disney|hbo|\\bmax\\.com|globoplay|youtube|google ?(?:one|storage)|icloud|apple\\.com|apple com bill|openai|chatgpt|claude|anthropic|canva|microsoft|adobe|deezer|crunchyroll|paramount|telecine|dropbox"],
  ["transporte","\\bposto\\b|auto ?posto|combusti|ipiranga|\\bshell\\b|petrobras|\\buber\\b|\\b99 ?(?:app|pop|tecnologia|taxi)?\\b|cabify|estaciona|sem ?parar|conectcar|veloe|pedagio|\\bmetro\\b|\\bonibus|bilhete unico|oficina|auto ?pecas|autopecas|pneu|detran|ipva|licenciamento|borracharia|lava ?(?:jato|rapido)"],
  ["saude","farma|drog(?:a|al|raia)|raia\\b|pague ?menos|panvel|hospital|clinica|laborat|odonto|dentista|psicolog|unimed|hapvida|amil\\b|academia|smart ?fit|bluefit|crossfit|\\bgym\\b|suplement|growth|integralmedica|max ?titanium|otica\\b"],
  ["casa","energia|\\benel\\b|\\bcpfl|cemig|copel|equatorial|neoenergia|eletro(?:paulo|bras)|sabesp|sanea|copasa|sanepar|\\bagua e|companhia de gas|comgas|ultragaz|liquigas|supergas|aluguel|condominio|imobili|\\biptu|internet|\\bvivo\\b|\\bclaro\\b|\\btim\\b|\\boi fibra|telefonica|telecom|fibra\\b"],
  ["fora","lanch|burg(?:er|u)|hamburg|mc ?donald|arcos dourados|\\bbk\\b|subway|pizz|restaurant|\\brest\\b|churrasc|espet|padaria|panific|confeit|doceria|sorvet|gelat|\\bacai|cafeteria|\\bcafe\\b|\\bbar\\b|boteco|habib|bobs|outback|starbucks|cacau show|temaki|sushi|pastel|quentinha|marmit|food"],
  ["mercado","mercad(?:o|inho|ao)?\\b(?! ?pago)|supermerc|hiper|atacad|assai\\b|carrefour|pao de acucar|\\bextra\\b|hortifruti|sacolao|quitanda|acougue|casa de carnes?|mercearia|sams ?club|\\bemporio|varejao|sonda\\b|tenda\\b|savegnago|dia brasil"],
  ["lazer","cinema|cinemark|ingresso|\\bsteam|playstation|\\bpsn\\b|xbox|nintendo|riot ?games|garena|teatro|\\bshow\\b|viagem|hotel|pousada|airbnb|booking|latam|gol linhas|azul linhas|decolar|buser|clickbus|\\bclube\\b|\\bparque|bet365|betano|\\bbets?\\b"],
  ["estudo","faculdade|universi|escola|colegio|\\bcurso|udemy|alura|hotmart|livraria|kindle"],
  ["banco","tarifa|\\bjuros|\\biof\\b|anuidade|\\bmulta\\b|encargo|emprestimo|financiament|\\bseguro\\b|cesta de serv"],
  ["pessoas","^(?:pix|transferencia|transf|ted|doc)\\b|pix (?:enviado|para)|transferencia enviada"]];
const REGRAS_=REGRAS.map(([c,r])=>[c,new RegExp(r)]);
/* nomes que o serviço dos bancos dá, em inglês */
const DO_BANCO=[["mercado",/groceries/i],["entrega",/food delivery/i],["fora",/eating out|food and drinks|restaurant/i],["transporte",/transport|taxi|ride|gas station|parking|toll|automotive|vehicle|car rental|traffic|bicycle/i],["casa",/housing|rent$|utilities|water|electricity|^gas$|houseware|urban land|telecom|internet|mobile/i],["saude",/health|dentist|pharmacy|optometry|hospital|gym|fitness|wellness/i],["assina",/streaming|digital services|^tv$/i],["lazer",/leisure|travel|airport|airline|accommodation|cinema|ticket|stadium|museum|gaming|lottery|bet|gambling|mileage/i],["estudo",/education|course|school|university|kindergarten|bookstore/i],["compras",/shopping|electronics|pet supplies|clothing|kids|sports goods|office supplies/i],["banco",/fees?$|interest|loan|financing|tax|insurance|overdraft|late payment/i],["pessoas",/^transfer/i]];
/* dinheiro que só muda de lugar: não é gasto nem ganho */
const SO_MUDA=/^fatura\b|pagamento (?:de |da |do )?(?:fatura|cartao)|pgto? (?:de |da )?(?:fatura|cartao)|fatura (?:paga|cartao)|pagamento recebido|pagamento efetuado|credit card payment|aplicacao|resgate|\brdb\b|\bcdb\b|\blci\b|\blca\b|caixinha|cofrinho|^(?:dinheiro|valor) (?:reservado|retirado|guardado)|(?:reserva|retirada|resgate).{0,14}(?:reserva|cofrinho)|porquinho|tesouro (?:direto|selic|ipca)|poupanca|same person|entre (?:minhas )?contas|mesma titularidade/;
const INVESTE=/^(?:investments?|automatic investment|fixed income|mutual funds|variable income|margin|pension)/i;

let fin=null,finTimer=0;
const FIN0=()=>({v:1,itens:[],contas:[],tx:[],inv:[],fat:[],aprendi:{},lim:{},fixas:[],nao:[],cofres:[],tetoC:{},renda:0,guardar:0,pronto:false,ultima:0});
const temBanco=()=>!!self.Android?.bankGet;
function finLe(){if(fin)return fin;let t="";try{t=self.Android?.moneyKept?Android.moneyKept():localStorage.getItem("zeca-dinheiro")||""}catch{}try{fin={...FIN0(),...JSON.parse(t||"{}")}}catch{fin=FIN0()}if(fin.rv!==32){fin.rv=32;if(fin.tx.length)refaz()}return fin}
function finGuarda(){
  finMapa=null;clearTimeout(finTimer);finTimer=setTimeout(finGrava,400);
}
function finGrava(){clearTimeout(finTimer);finTimer=0;if(!fin)return;const lim=dayAt(-760);if(fin.tx.length>200&&fin.tx.some(t=>t.d<lim))fin.tx=fin.tx.filter(t=>t.d>=lim);const s=JSON.stringify(fin);try{self.Android?.moneyKeep?Android.moneyKeep(s):localStorage.setItem("zeca-dinheiro",s)}catch{}finTabela()}
const reais=(v,c)=>(Math.abs(v)<.005?0:v).toLocaleString("pt-BR",{style:"currency",currency:"BRL",...(c?{maximumFractionDigits:0,minimumFractionDigits:0}:{})});
const cent=v=>Math.round((+v||0)*100)/100;
/* a mesma loja escrita de jeitos diferentes vira uma chave só (igual à do celular) */
const lojaKey=n=>semAcento(n).replace(/[^a-z&]+/g," ").trim().split(" ").filter(w=>w.length>1).slice(0,3).join(" ");
const semAcento=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const lojaNome=n=>{let s=String(n||"").replace(/\s+/g," ").trim().replace(/^(?!.*\b(?:fatura|cart[aã]o de|recebido|efetuado)\b)(?:compra (?:no )?(?:debito|credito|cartao)|compra de|compra|pag(?:amento)?|mp ?\*|mercadopago ?\*|pagseguro ?\*|pg ?\*|ifd ?\*|dl ?\*|ec ?\*|ebn ?\*|sumup ?\*|picpay ?\*)\s*[-*:]?\s*/i,m=>/^ifd/i.test(m)?"iFood ":"").replace(/\s+\d{4,}.*$/,"").replace(/\s*(?:sao paulo|rancharia|rio de janeiro)?\s+(?:br|bra)$/i,"").replace(/\.com(?:\.br)?$/i,"").trim()||String(n||"Sem nome");if(s===s.toUpperCase()||s===s.toLowerCase())s=s.toLowerCase().replace(/(^|[\s*.-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/\b(D[aeo]s?|E)\b/g,w=>w.toLowerCase()).replace(/^Ifood/,"iFood");return s.slice(0,60)};
/* de que tipo é: o que a pessoa ensinou, o nome da loja, o que o banco disse */
function tipoDe(n,cat){
  const k=lojaKey(n),s=semAcento(n);if(finLe().aprendi[k])return fin.aprendi[k];
  for(const[c,r]of REGRAS_)if(c!=="pessoas"&&r.test(s))return c;
  if(cat)for(const[c,r]of DO_BANCO)if(r.test(cat))return c;
  return REGRAS_.at(-1)[1].test(s)?"pessoas":"outros";
}
/* g gasto · e entrou · r devolução de compra · m só mudou de lugar */
function especie(t,cartao){
  const s=semAcento(t.n+" "+(t.cat||""));
  if(SO_MUDA.test(s)||INVESTE.test(t.cat||""))return"m";if(t.s==="-")return"g";
  return cartao?/pagamento|payment/.test(s)?"m":"r":/estorno|devolucao|reembolso|refund/.test(s)?"r":"e";
}
const sinal=t=>t.k==="g"?t.v:t.k==="r"?-t.v:0;
/* a pessoa mandou? vale o que ela disse */
const conta_=id=>fin.contas.find(c=>c.id===id);
function poeTipo(t){const c=conta_(t.cc);t.k=t.km||especie(t,c?.tipo==="cartao");t.c=t.cm||(t.k==="e"||t.k==="m"?"":tipoDe(t.n,t.cat));return t}
const refaz=()=>{for(const t of fin.tx)if(!t.cm&&!t.km)poeTipo(t);casaPares()};
/* saiu de uma conta sua e entrou em outra, mesmo valor, até 2 dias: não é gasto nem ganho */
function casaPares(){
  const bank=fin.tx.filter(t=>t.o==="b"&&!t.km&&conta_(t.cc)?.tipo==="conta"),ent=bank.filter(t=>t.s==="+"&&(t.k==="e"||t.par)),usados=new Set();for(const t of bank)delete t.par;
  for(const g of bank)if(g.s==="-"&&g.k!=="m"&&/transf|pix|\bted\b|\bdoc\b/.test(semAcento(g.n+" "+(g.cat||"")))){const p=ent.find(e=>!usados.has(e.id)&&e.cc!==g.cc&&Math.abs(e.v-g.v)<.005&&Math.abs(diaN(e.d)-diaN(g.d))<=2);if(p){usados.add(p.id);g.k=p.k="m";g.par=p.par=1;g.c=p.c=""}}
}
/* anotado na hora (aviso, fala) e depois o banco trouxe a mesma compra: fica uma só, com o que a pessoa já tinha dito */
/* conta marcada como paga: o banco pode trazer um valor um pouco diferente */
const casaPaga=(t,n)=>!!t.paga&&Math.abs(t.v-n.v)<=n.v*.35&&(t.paga.fat?/fatura|pagamento/.test(semAcento(n.n)):!!lojaKey(t.n)&&(lojaKey(t.n)===lojaKey(n.n)||lojaKey(n.n).split(" ").some(w=>w.length>4&&lojaKey(t.n).includes(w))));
function juntaTx(novos){
  const soltos=fin.tx.filter(t=>t.o!=="b"&&!t.junto);
  for(const n of novos.slice().sort((a,b)=>a.d<b.d?-1:1)){
    const p=soltos.filter(t=>!t.junto&&t.s===n.s&&(Math.abs(t.v-n.v)<.005||casaPaga(t,n))&&diaN(n.d)-diaN(t.d)<=5&&diaN(n.d)-diaN(t.d)>=-1).sort((a,b)=>Math.abs(diaN(a.d)-diaN(n.d))-Math.abs(diaN(b.d)-diaN(n.d)))[0];
    if(p){p.junto=n.id;n.d=p.d;n.dj=1;if(p.cm)n.cm=p.cm;if(p.km)n.km=p.km;if(p.paga)n.paga=p.paga;if(p.nm)n.n=p.n;poeTipo(n)}
  }
  fin.tx=fin.tx.filter(t=>!t.junto);
}

/* ---- leitura dos bancos ---- */
const bancoFila={};let bancoN=0,lendo=false;
self.onBankReply=(n,st)=>{const f=bancoFila[n];delete bancoFila[n];const b=self.Android?.bankTake?.(n)||"";f?.([st,b])};
const bancoLe=path=>new Promise((ok,no)=>{const n=++bancoN,t=setTimeout(()=>{delete bancoFila[n];no({st:0})},130000);bancoFila[n]=([st,b])=>{clearTimeout(t);if(st!==200)return no({st});try{ok(JSON.parse(b))}catch{no({st:502})}};Android.bankGet(n,path)});
async function bancoTudo(path){const o=[];for(let p=1;p<40;p++){const r=await bancoLe(`${path}&page=${p}&pageSize=500`);o.push(...(r.results||[]));if(p>=(r.totalPages||1))break}return o}
async function bancoTx(conta,desde){const o=[];let r=await bancoLe(`/v2/transactions?accountId=${conta}&dateFrom=${desde}`);for(let i=0;i<60;i++){o.push(...(r.results||[]));if(!r.next)break;r=await bancoLe("/v2/transactions?"+r.next.split("?").at(-1).replace(/[^\w=&%.:+~-]/g,encodeURIComponent))}return o}
/* o dia que a pessoa reconhece: meia-noite em ponto é só data; com hora, vale a hora daqui */
const diaDe=s=>!s?"":/T00:00:00(?:\.0+)?Z$/.test(s)||s.length===10?s.slice(0,10):iso(new Date(s));
const COMPE={"001":"Banco do Brasil","033":"Santander","041":"Banrisul","077":"Inter","102":"XP","104":"Caixa","208":"BTG","212":"Original","237":"Bradesco","260":"Nubank","290":"PagBank","318":"BMG","323":"Mercado Pago","336":"C6 Bank","341":"Itaú","380":"PicPay","422":"Safra","536":"Neon","623":"Pan","655":"Votorantim","735":"Neon","748":"Sicredi","756":"Sicoob"};
const nomeBanco=l=>{for(const c of l){const k=String(c.bankData?.transferNumber||"").split("/")[0];if(COMPE[k])return COMPE[k]}const t=l.map(c=>`${c.name||""} ${c.marketingName||""}`).join(" ");return["Nubank","Itaú","Inter","Bradesco","Santander","Caixa","C6","PicPay","Mercado Pago","Banco do Brasil","Sicredi","Sicoob","XP","BTG","Neon","PagBank"].find(b=>semAcento(t).includes(semAcento(b)))||l.find(c=>c.type==="BANK")?.name||l[0]?.name||"Banco"};
const txDoBanco=(t,cc)=>{const v=t.amountInAccountCurrency??t.amount,s=t.type==="CREDIT"?"+":t.type==="DEBIT"?"-":v<0?"-":"+",m=t.creditCardMetadata,nome=t.merchant?.businessName||t.merchant?.name||t.description||t.descriptionRaw||"Sem nome";
  return{id:t.id,d:diaDe(t.date),v:cent(Math.abs(v)),s,n:lojaNome(nome),cat:t.category||"",cc,o:"b",...(m?.totalInstallments>1?{p:[m.installmentNumber||1,m.totalInstallments]}:{}),...(m?.billId?{fi:m.billId}:{}),...(/^20\d\d-(0[1-9]|1[0-2])$/.test(m?.billForecastDate||"")?{fp:m.billForecastDate}:{}),...(t.status==="PENDING"?{pend:1}:{})}};
/* o serviço às vezes repete uma posição com outro número: some só a cópia idêntica */
function semCopia(l){const vi=new Set();return l.filter(i=>{const{id,createdAt,updatedAt,date,...r}=i,k=JSON.stringify(Object.entries(r).sort(([a],[b])=>a<b?-1:1));return vi.has(k)?false:vi.add(k)})}
const QUE_INV={FIXED_INCOME:"Renda fixa",MUTUAL_FUND:"Fundos",EQUITY:"Ações",ETF:"ETFs",SECURITY:"Previdência",COE:"COE"};
/* limite do cartão: o total e o que está livre. O "saldo" que o banco manda é o limite usado, com as parcelas que ainda vão vencer: não é a fatura */
function limiteDe(c){
  const d=c.creditData,l=(d.disaggregatedCreditLimits||[]).filter(x=>x.creditLineLimitType==="LIMITE_CREDITO_TOTAL"),t=l.find(x=>/CONSOLID/.test(x.consolidationType||""))||l[0];let T=num(d.creditLimit)||num(t?.limitAmount),L=d.availableCreditLimit??t?.availableAmount??null;const u=num(t?.usedAmount)||num(c.balance);
  if(!T&&num(L)>0)T=num(L)+u;if(T&&L==null)L=T-u;return T?{limite:cent(T),livre:cent(Math.max(0,L))}:{limite:0,livre:0};
}
/* cofrinhos e caixinhas: vêm como dinheiro reservado dentro da conta, fora do saldo dela */
function cofrinhosDe(contas,it){
  const o=new Map();for(const c of contas)for(const r of c.bankData?.reservedBalances||[]){const l=(r.availableAmounts||[]).filter(a=>(a.currencyCode||"BRL")==="BRL"),v=cent(l.reduce((s,a)=>s+num(a.amount),0)),t=l.map(a=>a.remuneration).find(q=>q?.postFixedIndexerPercentage>0&&q.indexer);const id="r"+it.id+(r.identification||r.name||o.size);if(!(v>0)||o.has(id))continue;
    o.set(id,{id,item:it.id,banco:it.nome,n:String(r.name||(it.nome==="Nubank"?"Caixinha":"Cofrinho")).slice(0,60),t:"Cofrinhos",v,g:null,venc:"",moeda:"BRL",cofre:1,...(t?{rende:`${Math.round(t.postFixedIndexerPercentage*100)}% do ${t.indexer}`}:{})})}
  return[...o.values()];
}
/* cofrinho que o banco não mostra: a pessoa conta quanto tem, e o que ela guarda ou tira depois acerta sozinho */
function cofreValor(c){
  const meus=fin.cofres.filter(x=>x.banco===c.banco),ids=new Set(fin.contas.filter(x=>x.banco===c.banco&&x.tipo==="conta").map(x=>x.id));let v=c.v;
  for(const t of fin.tx)if(t.d>c.d&&t.d<=todayK()&&ids.has(t.cc)&&t.k==="m"){const s=semAcento(t.n);if(/reservad|retirad|guardad|cofrinho|caixinha|reserva/.test(s)&&(meus.length===1||s.includes(semAcento(c.n))))v+=t.s==="-"?t.v:-t.v}
  return cent(Math.max(0,v));
}
const investidos=()=>[...finLe().inv.map(i=>{const v=valorDe(i,i.v);return v===i.v?i:{...i,v,mao:1}}),...fin.cofres.filter(c=>!fin.inv.some(i=>i.cofre&&i.banco===c.banco)).map(c=>({id:c.id,banco:c.banco,n:c.n,t:"Cofrinhos",v:cofreValor(c),g:null,venc:"",moeda:"BRL",cofre:1,meu:c.id}))];
async function sincroniza(){
  if(lendo||!temBanco()||!Android.bankOn()||!finLe().itens.length)return"nada";lendo=true;self.finMuda?.();const erros=[];
  try{for(const it of fin.itens){
    try{
      const info=await bancoLe("/items/"+it.id).catch(e=>{if(e.st===404||e.st===401||e.st===0)throw e;return{}}),contas=await bancoTudo("/accounts?itemId="+it.id);
      it.nome=nomeBanco(contas)||it.nome;it.st=info.status||"";it.em=info.statusDetail?.accounts?.lastUpdatedAt||info.lastUpdatedAt||"";const em=Date.parse(it.em)||0;it.vence=diaDe(info.consentExpiresAt);it.erro=/LOGIN_ERROR|OUTDATED|ERROR/.test(info.status||"")?"renovar":"";
      const novas=contas.map(c=>({id:c.id,item:it.id,banco:it.nome,em,tipo:c.type==="CREDIT"?"cartao":"conta",nome:c.type==="CREDIT"?"Cartão":/SAVINGS/.test(c.subtype||"")?"Poupança":"Conta",final:String(c.number||"").replace(/\D/g,"").slice(-4),saldo:cent(c.balance),moeda:c.currencyCode||"BRL",...(c.creditData?{...limiteDe(c),venc:diaDe(c.creditData.balanceDueDate),fecha:diaDe(c.creditData.balanceCloseDate)}:{})}));
      /* um saldo mais novo que já tínhamos não volta a ser o velho */
      for(const c of novas){const v=fin.contas.find(x=>x.id===c.id);if(v&&c.tipo==="conta"){c.ag=v.ag;if(v.em>c.em){c.saldo=v.saldo;c.em=v.em;if(v.q)c.q=v.q}else if(v.saldo===c.saldo)c.q=v.q||v.em}}
      fin.contas=[...fin.contas.filter(c=>c.item!==it.id),...novas];
      for(const c of novas){
        const tinha=it.lv===2&&fin.tx.some(t=>t.cc===c.id),desde=tinha&&it.leu?iso(new Date(it.leu-12*864e5)):dayAt(-365),bruto=(await bancoTx(c.id,desde)).filter(t=>t.date&&Number.isFinite(+(t.amountInAccountCurrency??t.amount))),velhos=fin.tx.filter(t=>t.cc===c.id&&t.o==="b"&&t.d>=desde),deu=new Set();
        const ant=new Map(velhos.map(t=>[t.id,t])),novos=[];
        for(const b of bruto){const t=txDoBanco(b,c.id);if(deu.has(t.id))continue;deu.add(t.id);const v=ant.get(t.id)||velhos.find(x=>!deu.has(x.id)&&x.v===t.v&&x.s===t.s&&x.pend&&Math.abs(diaN(x.d)-diaN(t.d))<5);if(v){if(v.cm)t.cm=v.cm;if(v.km)t.km=v.km;if(v.paga)t.paga=v.paga;if(v.d<t.d&&v.dj)t.d=v.d;ant.delete(v.id)}t.novo=!v;novos.push(poeTipo(t))}
        fin.tx=[...fin.tx.filter(t=>!(t.cc===c.id&&t.o==="b"&&t.d>=desde)),...novos];const frescos=novos.filter(t=>t.novo);for(const t of novos)delete t.novo;juntaTx(frescos);
        if(c.tipo==="cartao")try{fin.fat=[...fin.fat.filter(f=>f.cc!==c.id),...(await bancoTudo("/bills?accountId="+c.id)).map(f=>({id:f.id,cc:c.id,venc:diaDe(f.dueDate),fecha:diaDe(f.billClosingDate),v:cent(f.totalAmount),pago:(f.payments||[]).length>0,pagoV:cent((f.payments||[]).reduce((s,p)=>s+Math.abs(num(p.amount)),0))})).filter(f=>f.venc>=dayAt(-200))]}catch{}
      }
      let inv=fin.inv.filter(i=>i.item===it.id&&!i.cofre);try{inv=semCopia(await bancoTudo("/investments?itemId="+it.id)).filter(i=>num(i.balance)>0).map(i=>({id:i.id,item:it.id,banco:it.nome,n:String(i.name||"Investimento").slice(0,60),t:QUE_INV[i.type]||"Outros",v:cent(i.balance),g:i.amountProfit!=null?cent(i.amountProfit):null,venc:diaDe(i.dueDate),moeda:i.currencyCode||"BRL"}))}catch{}
      for(const i of inv)i.em=em;const cof=cofrinhosDe(contas,it).map(c=>({...c,em}));fin.inv=[...fin.inv.filter(i=>i.item!==it.id),...inv,...cof.filter(c=>!inv.some(i=>Math.abs(i.v-c.v)<.01))];it.cofreMudo=!cof.length&&contas.some(c=>c.bankData?.hasReservedBalance)?1:0;it.lv=2;
      it.leu=Date.now();
    }catch(e){it.erro=e?.st===404?"id":e?.st===401||e?.st===403?"chave":e?.st===0?"rede":"serv";erros.push(it.erro);if(it.erro==="chave"||it.erro==="rede")break}
  }
  casaPares();if(erros.length<fin.itens.length){self.depoisDeLer?.();fin.ultima=Date.now();const h=(fin.hist||[]).filter(x=>x.d!==todayK());fin.hist=[...h,{d:todayK(),i:cent(investidos().filter(i=>i.moeda==="BRL").reduce((s,i)=>s+i.v,0)),s:saldoTotal()}].slice(-400)}
  finGuarda()}finally{lendo=false;self.finMuda?.()}
  return erros[0]||"ok";
}

/* ---- avisos dos bancos, ouvidos pelo app ajudante ---- */
self.takeHeard=()=>{
  if(!self.Android?.heard||!ready)return 0;let l;try{l=JSON.parse(Android.heard())}catch{return 0}if(!Array.isArray(l)||!l.length)return 0;finLe();let n=0,t=0;
  for(const h of l){t=Math.max(t,h.t);if(!(h.v>0))continue;const id="a"+h.t+"-"+Math.round(h.v*100);if(fin.tx.some(x=>x.id===id))continue;const d=iso(new Date(h.t)),x=poeTipo({id,d,h:h.t,v:cent(h.v),s:h.s?"-":"+",n:h.n?lojaNome(h.n):h.s?"Compra":"Recebido",cat:"",cc:"",o:"a"});
    /* o banco já tinha trazido */
    if(fin.tx.some(y=>y.o==="b"&&y.s===x.s&&Math.abs(y.v-x.v)<.005&&Math.abs(diaN(y.d)-diaN(d))<=1&&!y.dj&&(lojaKey(y.n)===lojaKey(x.n)||!h.n)))continue;fin.tx.push(x);n++}
  finGrava();Android.heardDone?.(String(t));if(n){finMapa=null;self.finMuda?.()}return n;
};

/* ---- falar ou escrever: "gastei 35 no mercado", "recebi 200 da Ana" ---- */
const GASTEI=/\b(gastei|paguei|gasto de|comprei|torrei|recebi|ganhei|entrou|caiu)\b/,VALOR=/(?:r\$\s*)?(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)\s*(mil\b)?\s*(reais|real|conto|contos|pila|r\$)?/;
function leGasto(txt){
  const s=semAcento(txt).replace(/\s+/g," ").trim(),v=GASTEI.exec(s);if(!v)return null;const ent=/recebi|ganhei|entrou|caiu/.test(v[1]),m=VALOR.exec(s);if(!m)return null;
  const din=/r\$|\breais\b|\breal\b|\bcontos?\b|\bpila\b/.test(s);if(!din&&/comprei|ganhei|entrou|caiu/.test(v[1]))return null;if(!din&&/\b(kcal|calorias|kg|quilos?|gramas?|min|minutos?|km|horas?)\b/.test(s))return null;
  let n=+m[1].replace(/\.(?=\d{3}\b)/g,"").replace(",",".");if(m[2])n*=1000;const c=/\be (\d{2})(?: centavos)?\b/.exec(s.slice(m.index+m[0].length));if(c&&din&&/reais|conto/.test(m[3]||""))n+=+c[1]/100;if(!(n>0)||n>1e6)return null;
  const o=String(txt).normalize("NFC").replace(/\s+/g," ").trim(),lugar=/\b(?:no|na|nos|nas|em|com|de|da|do|pro|pra|para|pela|pelo)\s+(?!(?:r\$|reais|real|hoje|ontem|cart[aã]o|dinheiro|pix|d[eé]bito|cr[eé]dito)(?!\p{L})|\d)([^,.]{2,50})/iu.exec(o.replace(/(\d)[.,](\d)/g,"$1;$2").replace(VALOR,"  "));
  let q=(lugar?.[1]||"").replace(/\b(hoje|ontem|agora|no cart[aã]o|no pix|no d[eé]bito|no cr[eé]dito|em dinheiro|de manh[aã]|[aà] (tarde|noite))\b.*$/i,"").replace(/^(o|a|os|as|um|uma|meu|minha)\s+/i,"").trim();
  if(!q&&/comprei/.test(s))q=o.replace(/^.*?comprei\s+/i,"").replace(/\s+(por|de|a)\s+.*$/i,"").trim();
  return{v:cent(n),s:ent?"+":"-",n:q?lojaNome(q):ent?"Recebido":"Gasto",d:/\bontem\b/.test(s)?dayAt(-1):todayK()};
}
function anota(g){finLe();const t=poeTipo({id:"m"+uid(),d:g.d,h:g.d<todayK()?Date.parse(g.d+"T20:00:00"):Date.now(),v:g.v,s:g.s,n:g.n,cat:"",cc:"",o:"m",nm:1,...(g.c?{cm:g.c}:{}),...(g.km?{km:g.km}:{}),...(g.cp?{cp:g.cp}:{}),...(g.paga?{paga:g.paga}:{})});fin.tx.push(t);finGuarda();self.finMuda?.();return t}
function tiraTx(id){fin.tx=fin.tx.filter(t=>t.id!==id);finGuarda();self.finMuda?.()}
/* corrigiu uma vez, vale para a loja toda, antes e depois */
function ensina(t,c){const k=lojaKey(t.n);if(t.k==="m"||t.k==="e"){t.km=t.s==="-"?"g":"r"}t.cm=c;t.k=t.km||t.k;t.c=c;let n=1;if(k&&!/^(?:compra|gasto|pix|transferencia|pagamento|recebido)\b/.test(k)&&t.k!=="m"){fin.aprendi[k]=c;for(const x of fin.tx)if(x!==t&&lojaKey(x.n)===k&&!x.cm&&(x.k==="g"||x.k==="r")&&x.c!==c){x.c=c;n++}}finGuarda();self.finMuda?.();return n}

/* ---- contas do mês ---- */
let finMapa=null;
const mesDe=k=>k.slice(0,7),diasNoMes=m=>new Date(+m.slice(0,4),+m.slice(5),0).getDate(),mesMais=(m,n)=>{const d=new Date(+m.slice(0,4),+m.slice(5)-1+n,1,12);return iso(d).slice(0,7)};
/* o mês da pessoa: pode começar no dia em que ela recebe. O nome é o do mês que tem mais dias dele */
const diaIni=()=>Math.min(28,Math.max(1,Math.round(+finLe().diaMes)||1)),perDe=d=>{const S=diaIni();if(S===1)return mesDe(d);const m=+d.slice(8)>=S?mesDe(d):mesMais(mesDe(d),-1);return S>15?mesMais(m,1):m};
const iniPer=m=>{const S=diaIni();return`${S>15?mesMais(m,-1):m}-${String(S).padStart(2,"0")}`},fimPer=m=>maisDia(iniPer(mesMais(m,1)),-1),diaPer=d=>diaN(d)-diaN(iniPer(perDe(d)))+1,perAgora=()=>perDe(todayK());
/* tudo do mês até hoje; parcela futura não conta ainda */
const txMes=m=>{finLe();if(!finMapa||finMapa.h!==todayK()){finMapa={h:todayK()};for(const t of fin.tx)if(t.d<=finMapa.h)(finMapa[perDe(t.d)]??=[]).push(t)}return finMapa[m]||[]};
function mesResumo(m){const l=txMes(m),cats={};let g=0,e=0;for(const t of l){const v=sinal(t);if(v){g+=v;cats[t.c]=(cats[t.c]||0)+v}if(t.k==="e")e+=t.v}return{g:cent(g),e:cent(e),cats:Object.entries(cats).map(([c,v])=>[c,cent(v)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),n:l.length}}
const saldoTotal=()=>cent(finLe().contas.filter(c=>c.tipo==="conta"&&c.moeda==="BRL").reduce((s,c)=>s+valorDe(c,c.saldo),0));
/* o que se repete todo mês: mesmo lugar, valor parecido, cerca de 30 dias entre um e outro */
function repetidas(){
  finLe();const g={};for(const t of fin.tx)if(t.k==="g"&&!t.p&&t.d>=dayAt(-210)&&t.d<=todayK()){const k=lojaKey(t.n);if(k&&!["mercado","fora","entrega","transporte","pessoas"].includes(t.c))(g[k]??=[]).push(t)}
  const o=[];for(const[k,L]of Object.entries(g)){if(L.length<2||fin.nao.includes(k))continue;const l=L.map(t=>t.paga?.d?{...t,d:t.paga.d}:t).sort((a,b)=>a.d<b.d?-1:1);const u=l.at(-1),p=l.at(-2),gap=diaN(u.d)-diaN(p.d),porMes=new Set(l.map(t=>mesDe(t.d))).size;if(gap<24||gap>38||l.length>porMes*1.4||diaN(todayK())-diaN(u.d)>42)continue;const luz=u.c==="casa",dif=Math.abs(u.v-p.v)/p.v;if(dif>(luz?.8:.35))continue;if(l.length<3&&u.c!=="assina"&&!luz&&dif>.03)continue;
    const dia=+u.d.slice(8),m=mesMais(mesDe(u.d),1);o.push({k,n:u.n,v:u.v,c:u.c,prox:`${m}-${String(Math.min(dia,diasNoMes(m))).padStart(2,"0")}`,subiu:u.v>p.v*1.03&&!luz?cent(u.v-p.v):0,ult:u.d})}
  return o.sort((a,b)=>b.v-a.v);
}
/* ---- cartão: a fatura de agora, a que já fechou e o limite ---- */
const maisMes=(d,n=1)=>{const m=mesMais(mesDe(d),n);return`${m}-${String(Math.min(+d.slice(8),diasNoMes(m))).padStart(2,"0")}`};
function faturaDe(c){
  const h=todayK(),bs=fin.fat.filter(f=>f.cc===c.id).sort((a,b)=>a.venc<b.venc?1:-1),ab=bs.find(f=>f.fecha>h),u=bs.find(f=>f!==ab&&!(f.fecha>h)),lido=u?.fecha||"",doCartao=fin.tx.filter(t=>t.cc===c.id&&t.o==="b"),soma=l=>cent(l.reduce((s,t)=>s+sinal(t),0));
  /* último fechamento: o que o banco disse ou, se ele ainda não mandou, um mês depois do anterior */
  const base=[lido,c.fecha&&c.fecha<=h?c.fecha:""].sort().at(-1);let corte=base,fecha=c.fecha>h?c.fecha:ab?.fecha||"",est=0;
  if(base)for(let i=1;i<14;i++){const d=maisMes(base,i);if(d<=h&&!(fecha&&diaN(fecha)-diaN(d)<20))corte=d;else{if(!fecha){fecha=d;est=1}break}}
  const soltas=doCartao.filter(t=>sinal(t)&&(!t.fi||t.fi===ab?.id)),novas=soltas.filter(t=>t.fp&&t.d<=h&&t.d>corte).sort((a,b)=>(!!a.p-!!b.p)||(a.d<b.d?1:-1)),P=novas[0]?.fp||"";
  const l=soltas.filter(t=>P&&t.fp?t.fp===P:t.d<=h&&t.d>(corte||dayAt(-30))),v=soma(l),dep={};for(const t of soltas)if(P&&t.fp?t.fp>P:t.d>h&&t.p){const m=t.fp||mesDe(t.d);dep[m]=cent((dep[m]||0)+sinal(t))}
  let venc=ab?.venc||"",ve=0;if(!venc&&(c.venc||u)){venc=[c.venc||"",u?.venc||""].sort().at(-1);const ini=venc;for(let i=1;i<14&&(venc<h||fecha&&venc<=fecha);i++){venc=maisMes(ini,i);ve=1}}
  /* a que já fechou só aparece enquanto falta pagar e ainda não venceu */
  const pagoDesde=d=>cent(doCartao.filter(t=>t.k==="m"&&t.s==="+"&&t.d>d).reduce((s,t)=>s+t.v,0));let velha=null;
  if(corte>lido){const q=soma(soltas.filter(t=>t.d>(lido||maisMes(corte,-1))&&!l.includes(t)&&(P&&t.fp?t.fp<P:t.d<=corte))),d=c.venc>=h&&c.venc>corte&&!(fecha&&c.venc>fecha)?c.venc:u?maisMes(u.venc):"",f=cent(q-pagoDesde(corte));if(f>1&&d>=h)velha={v:f,venc:d}}
  else if(u&&u.venc>=h){const f=cent(u.v-(u.pagoV||(u.pago?u.v:pagoDesde(corte||maisMes(u.venc,-1)))));if(f>1)velha={v:f,venc:u.venc}}
  return{v:cent(ab&&ab.v>v?ab.v:Math.max(0,v)),sabe:!!(ab||l.length||u),l,fecha,venc,est,ve,velha,dep};
}
/* cartões do mesmo banco com o mesmo limite dividem um limite só: ele não conta duas vezes */
function cartoes(){
  const g=new Map();for(const c of finLe().contas.filter(c=>c.tipo==="cartao"&&c.moeda==="BRL")){const k=c.limite?`${c.item}|${c.limite}|${c.livre}`:c.id;(g.get(k)||g.set(k,[]).get(k)).push(c)}
  return[...g.values()].map(l=>{const f=l.map(faturaDe),c=l[0],velhas=new Map(f.filter(x=>x.velha).map(x=>[x.velha.venc+x.velha.v,x.velha])),dep={};for(const x of f)for(const[m,v]of Object.entries(x.dep))dep[m]=cent((dep[m]||0)+v);const m=f.find(x=>x.fecha)||f[0];
    return{k:c.banco+"|"+l.map(x=>x.final).sort().join(),banco:c.banco,finais:[...new Set(l.map(x=>x.final).filter(Boolean))],limite:c.limite,livre:c.livre,usado:cent(c.limite?c.limite-c.livre:c.saldo),v:cent(f.reduce((s,x)=>s+x.v,0)),sabe:f.some(x=>x.sabe),l:f.flatMap(x=>x.l),fecha:m.fecha,venc:m.venc,est:m.est,ve:m.ve,velhas:[...velhas.values()],dep}});
}
/* próximos vencimentos: o que se repete, o que a pessoa pôs e as faturas dos cartões */
function vencendo(ate=35){
  const h=todayK(),fim=dayAt(ate),o=[];for(const r of repetidas())if(r.prox>=h&&r.prox<=fim)o.push({d:r.prox,n:r.n,v:r.v,c:r.c,auto:1});
  for(const f of fin.fixas){let m=mesDe(h);for(let i=0;i<2;i++,m=mesMais(m,1)){const d=`${m}-${String(Math.min(f.dia,diasNoMes(m))).padStart(2,"0")}`;if(d>=h&&d<=fim&&!(f.pago===m)&&!fin.tx.some(t=>t.paga?.fixa===f.id&&t.paga.d===d)){o.push({d,n:f.n,v:f.v,c:"casa",fixa:f.id});break}}}
  for(const g of cartoes()){for(const f of g.velhas)if(f.venc<=fim)o.push({d:f.venc,n:`Fatura ${g.banco}`,v:f.v,c:"fatura"});if(g.v>0&&g.venc>=h&&g.venc<=fim)o.push({d:g.venc,n:`Fatura ${g.banco}`,v:g.v,c:"fatura",aberta:1})}
  return o.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:b.v-a.v);
}
/* quanto dá para gastar hoje: o que entra no mês, menos contas fixas e o que quer guardar, dividido pelos dias que faltam */
function podeHoje(){
  finLe();if(!fin.renda)return null;const h=todayK(),m=perDe(h),l=txMes(m),rep=repetidas(),ch=new Set([...rep.map(r=>r.k),...fin.fixas.map(f=>lojaKey(f.n))]);
  let fixo=0;for(const r of rep)fixo+=r.v;for(const f of fin.fixas)if(!rep.some(r=>r.k===lojaKey(f.n)))fixo+=f.v;
  let antes=0,hoje=0;for(const t of l){const v=sinal(t);if(!v||ch.has(lojaKey(t.n)))continue;t.d===h?hoje+=v:antes+=v}
  const livre=fin.renda-fin.guardar-fixo,dias=diaN(fimPer(m))-diaN(h)+1,dia=Math.max(0,(livre-antes)/dias);
  return{v:cent(dia-hoje),dia:cent(dia),hoje:cent(hoje),antes:cent(antes),fixo:cent(fixo),livre:cent(livre),dias,estourou:livre-antes<0?cent(antes-livre):0};
}
const rendaAchada=()=>{const l=[1,2,3].map(n=>mesResumo(mesMais(perAgora(),-n)).e).filter(v=>v>0);return l.length?Math.round(l.reduce((a,b)=>a+b,0)/l.length):0};
/* o que o celular precisa para avisar e desenhar o widget com o app fechado */
let tabelaKey="";
function finTabela(){
  if(!self.Android?.moneyTable||!fin)return;const m=perAgora(),r=mesResumo(m),p=podeHoje(),h=cent(txMes(m).filter(t=>t.d===todayK()).reduce((s,t)=>s+sinal(t),0)),cats={};for(const[c,l]of Object.entries(fin.lim))if(l>0&&TIPOS[c])cats[c]={n:TIPOS[c][1],l,g:r.cats.find(x=>x[0]===c)?.[1]||0};
  const s=JSON.stringify({dia:todayK(),mes:mesDe(todayK()),hoje:h,noMes:r.g,...(p?{resta:p.v}:{}),...(fin.amanha_?{amanha:fin.amanha_}:{}),cats,aprendi:fin.aprendi,regras:REGRAS});if(s!==tabelaKey){tabelaKey=s;Android.moneyTable(s)}
}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&finTimer)finGrava()});
