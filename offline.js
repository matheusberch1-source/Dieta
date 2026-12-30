/* ---------- sem internet: pacote guardado no celular, leitura de print, rótulo e cardápio, fotos dos exercícios e conversa ---------- */
const PACOTE=JSON.parse(document.getElementById("d-pacote")?.textContent||"{}"),PACBASE="https://raw.githubusercontent.com/matheusberch1-source/Dieta/main/offline/";
const semNet=()=>navigator.onLine===false,PARTES={leitor:"Leitor de prints e rótulos",fotos:"Fotos dos 873 exercícios"};
const cofre=async(mode,f)=>{const db=await new Promise((ok,no)=>{const r=indexedDB.open("cyberchomp-pacote",1);r.onupgradeneeded=()=>r.result.createObjectStore("arq");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});try{return await new Promise((ok,no)=>{const t=db.transaction("arq",mode),q=f(t.objectStore("arq"));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}};
const pac={};let baixando=null,pacErro="";
/* SHA-256 do arquivo: a do navegador; onde ela não existe, a mesma conta feita aqui */
async function digital(buf){
  const s=self.crypto?.subtle;return[...(s?new Uint8Array(await s.digest("SHA-256",buf)):sha256(new Uint8Array(buf)))].map(x=>x.toString(16).padStart(2,"0")).join("");
}
function sha256(m){
  const K=[],H=[];for(let n=2,i=0;i<64;n++){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}if(!p)continue;const f=x=>(x-Math.floor(x))*4294967296|0;if(i<8)H[i]=f(Math.sqrt(n));K[i++]=f(Math.cbrt(n))}
  const L=m.length,b=new Uint8Array((L+72>>6)<<6),v=new DataView(b.buffer),w=new Int32Array(64),R=(x,n)=>x>>>n|x<<32-n;b.set(m);b[L]=128;v.setUint32(b.length-8,Math.floor(L/536870912));v.setUint32(b.length-4,L<<3);
  for(let o=0;o<b.length;o+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(o+i*4);for(let i=16;i<64;i++){const x=w[i-15],y=w[i-2];w[i]=w[i-16]+(R(x,7)^R(x,18)^x>>>3)+w[i-7]+(R(y,17)^R(y,19)^y>>>10)|0}
    let[a,c,d,e,f,g,h,j]=H;for(let i=0;i<64;i++){const t=j+(R(f,6)^R(f,11)^R(f,25))+(f&g^~f&h)+K[i]+w[i]|0,u=(R(a,2)^R(a,13)^R(a,22))+(a&c^a&d^c&d)|0;j=h;h=g;g=f;f=e+t|0;e=d;d=c;c=a;a=t+u|0}
    [a,c,d,e,f,g,h,j].forEach((x,i)=>H[i]=H[i]+x|0)}
  const r=new Uint8Array(32),z=new DataView(r.buffer);H.forEach((x,i)=>z.setInt32(i*4,x));return r;
}
/* o que já está guardado e ainda é a versão certa */
async function abrePacote(){
  for(const n in PACOTE)if(!pac[n]){const g=await cofre("readonly",s=>s.get(n)).catch(()=>null);if(g?.sha===PACOTE[n][1]&&g.b?.size===PACOTE[n][0])pac[n]=g.b}
  offCard();
}
const temLeitor=()=>!!pac.leitor;
/* o leitor de prints sozinho, na hora em que faz falta (2,4 MB, só na primeira vez) */
let pegando=null;
const pegaLeitor=()=>temLeitor()?Promise.resolve(true):pegando??=(async()=>{
  await abrePacote();if(temLeitor())return true;if(semNet())return false;
  const[tam,sha]=PACOTE.leitor,r=await fetch(`${PACBASE}leitor.bin?v=${sha.slice(0,12)}`,{signal:timeoutSig(120000)});if(!r.ok)return false;const l=[],rd=r.body.getReader();let v=0;
  for(;;){const{done,value}=await rd.read();if(done)break;l.push(value);v+=value.length;step=`preparando o leitor, só desta vez: ${Math.min(100,Math.round(v/tam*100))}%`}
  const b=new Blob(l);if(await digital(await b.arrayBuffer())!==sha)return false;
  pac.leitor=b;cofre("readwrite",s=>s.put({sha,b},"leitor")).catch(()=>{});offCard();return true;
})().catch(()=>false).finally(()=>{pegando=null});
/* um toque só: fotos dos exercícios, leitor de prints e, no celular, a fala (limpo.js) */
self.semNetTudo=()=>baixaPacote(true);
async function baixaPacote(pedido){
  if(baixando)return;const falta=Object.keys(PACOTE).filter(n=>!pac[n]);if(!falta.length)return;
  if(semNet()){pacErro=pedido?"Sem internet agora. Baixo quando a conexão voltar.":"";return offCard()}
  const c=navigator.connection;if(!pedido&&(c?.type==="cellular"||c?.saveData)){pacErro="Esperando o wi-fi para baixar.";return offCard()}
  pacErro="";baixando={n:falta[0],v:0,de:falta.reduce((s,n)=>s+PACOTE[n][0],0)};offCard();
  try{
    for(const n of falta){
      baixando.n=n;const r=await fetch(`${PACBASE}${n}.bin?v=${PACOTE[n][1].slice(0,12)}`);if(!r.ok)throw 0;const l=[],rd=r.body.getReader();
      for(;;){const{done,value}=await rd.read();if(done)break;l.push(value);baixando.v+=value.length;offCard(true)}
      const b=new Blob(l),h=await digital(await b.arrayBuffer());
      if(h!==PACOTE[n][1])throw 1; // só entra o arquivo exato que esta versão assinada espera
      await cofre("readwrite",s=>s.put({sha:h,b},n));pac[n]=b;delete idxFotos.p;
    }
    navigator.storage?.persist?.().catch(()=>{});if(pedido)toast("Pronto: o app já funciona sem internet.");
  }catch{pacErro="O download parou. Tento de novo sozinho."}
  baixando=null;offCard();
}
function offCard(so){
  const c=$("offCard");if(!c)return;const mb=n=>(n/1048576).toLocaleString("pt-BR",{maximumFractionDigits:1})+" MB",falta=Object.keys(PACOTE).filter(n=>!pac[n]);
  if(so&&baixando){const p=Math.min(100,baixando.v/baixando.de*100),i=c.querySelector(".bar i");if(i){i.style.width=p+"%";c.querySelector("#offPct").textContent=`Baixando… ${Math.round(p)}%`;return}}
  c.innerHTML=`<p style="margin:0 0 10px">${falta.length?"Registrar comida, treino, corrida, água e avisos já funcionam sem internet. Falta guardar no celular:":"✅ Tudo guardado. O app funciona no modo avião."}</p>${Object.entries(PARTES).map(([n,t])=>`<div class="item"><div class="t">${t}</div><b data-emoji>${pac[n]?"✅":mb(PACOTE[n]?.[0]||0)}</b></div>`).join("")}${baixando?`<div class="bar" style="margin-top:12px"><i style="width:0"></i></div><p class="note" id="offPct" role="status">Baixando…</p>`:pacErro?`<p class="note">${pacErro}</p>`:""}<p class="note" style="text-align:left">Ainda precisam de internet: foto de prato (fica na fila e é lida depois), clima, mapa de lugar novo e atualizar o app.<br>Para conversar por voz com ele sem internet, baixe o português no app Google, em Configurações › Voz › Reconhecimento de fala off-line.</p>`;
  if(falta.length&&!baixando)c.querySelector(".note").before(button("Guardar tudo ("+mb(falta.reduce((s,n)=>s+PACOTE[n][0],0))+")",()=>semNetTudo(),"primary wide"));
  const bt=c.querySelector("button");if(bt)bt.style.margin="12px 0 8px";
}
/* arquivos dentro do pacote */
async function indicePac(b){const n=new DataView(await b.slice(0,4).arrayBuffer()).getUint32(0,true),i=JSON.parse(await b.slice(4,4+n).text());return k=>i[k]&&b.slice(4+n+i[k][0],4+n+i[k][0]+i[k][1])}

/* ---- fotos dos exercícios: do celular; sem o pacote, da internet ---- */
const idxFotos={};
async function fotoEx(id,n){if(pac.fotos){const f=await(idxFotos.p??=indicePac(pac.fotos)),b=f(id+"/"+n);if(b)return URL.createObjectURL(new Blob([b],{type:"image/avif"}))}return`${IMG+encodeURI(id)}/${n}.jpg`}
/* as duas posições na mesma moldura, trocando devagar: mostra o movimento */
function movimento(id){
  const d=el("div","mov"+(calm()?" par":""));d.hidden=true;d.setAttribute("role","img");d.setAttribute("aria-label","Como fazer: posição inicial e final");let ok=0;
  for(const n of[0,1]){const i=new Image();i.alt="";i.onload=()=>{if(++ok===2)d.hidden=false;if(i.src.startsWith("blob:"))URL.revokeObjectURL(i.src)};d.append(i);fotoEx(id,n).then(u=>i.src=u).catch(()=>{})}
  d.onclick=()=>d.classList.toggle("par");return d;
}

/* ---- ler texto de imagem no próprio celular (Tesseract) ---- */
let ocr=null,ocrSono;
async function leitor(){
  if(!ocr){ocr=(async()=>{
    const z=await new Response(pac.leitor.stream().pipeThrough(new DecompressionStream("gzip"))).blob(),f=await indicePac(z),js=(k,antes="")=>URL.createObjectURL(new Blob([antes,f(k)],{type:"text/javascript"})),por=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(",")[1]);r.onerror=no;r.readAsDataURL(f("por"))});
    if(!self.Tesseract)await new Promise((ok,no)=>{const s=el("script");s.src=js("api");s.onload=ok;s.onerror=no;document.head.append(s)});
    /* o leitor pede o idioma por endereço: entrega o que já está guardado, dentro do próprio trabalhador */
    return Tesseract.createWorker("por",1,{workerPath:js("worker",`{let d="${por}";self.fetch=async()=>new Response(Uint8Array.from(atob(d),c=>c.charCodeAt(0)))};\n`),workerBlobURL:false,cacheMethod:"none",langPath:"https://aqui",gzip:false});
  })();ocr.catch(()=>ocr=null)}
  clearTimeout(ocrSono);ocrSono=setTimeout(async()=>{const w=ocr;ocr=null;(await w?.catch(()=>null))?.terminate()},90000);return ocr;
}
/* cinza, contraste cheio e sempre letra escura em fundo claro */
async function preparaImg(file){
  const b=await abreImg(file),s=Math.min(2,1600/b.width,Math.sqrt(9e6/(b.width*b.height))),c=el("canvas");c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);const x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.drawImage(b,0,0,c.width,c.height);b.close();
  const d=x.getImageData(0,0,c.width,c.height),p=d.data;let m=0;for(let i=0;i<p.length;i+=4){const g=p[i]*.3+p[i+1]*.59+p[i+2]*.11;p[i]=g;m+=g}
  const neg=m/(p.length/4)<115;for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=neg?255-p[i]:p[i];x.putImageData(d,0,0);return c;
}
async function textoDe(file){if(!await pegaLeitor())throw{code:"sem_leitor"};step="lendo aqui no celular";const w=await limit(leitor(),60000),r=await limit(w.recognize(await preparaImg(file)),90000);return r.data.text||""}

/* ---- pedido (iFood, Rappi, WhatsApp) em texto → itens ---- */
const SABOR=[["quatro queijos",/\b(?:quatro|4) queijos?\b/],["frango com catupiry",/\bfrango(?: (?:com |c\/ ?|e )?(?:catupiry|requeijao))?\b/],["calabresa",/\bcalabresa\b/],["portuguesa",/\bportuguesa\b/],["marguerita",/\bmarg(?:u|h)?erit[ha]*a?\b/],["pepperoni",/\bpeperoni\b|\bpepperoni\b/],["muçarela",/\bmucarela\b|\bmozzarella\b/],["chocolate",/\bchocolate\b|\bbrigadeiro\b|\bprestigio\b/]];
const FIMPED=/^\W*(?:sub ?total|taxa|entrega|total|pagamento|pago|forma de pag|cupom|desconto|endereco|resumo d|gorjeta|servico|cpf|troco|previsao|avalie|ajuda|repetir)/,PULA=/^\W*(?:obs|observac|sem |escolha|adicionar|ver |pedido|acompanhe|loja|tempo|\d{1,2}:\d\d|rua |av |avenida|sacola|limpar|peca tambem|talher|ponto|ao ponto|mal passad|bem passad|tamanho$|itens?$|cardapio)/;
function lePedido(texto){
  const l=texto.replace(/(R\$)\s*\n+\s*(.*?)(\d+[.,]\d\d)/g,(m,a,b,c)=>b.length<40&&/[a-z]/i.test(b)?`${b}${a} ${c}`:m).split("\n").map(s=>({o:s.trim(),t:norm(s).replace(/(\d)\s*m\W?[l1i!]\b/g,"$1ml").replace(/[|_~*"“”]/g," ").replace(/\s+/g," ").trim()})).filter(x=>/[a-z]{3}/.test(x.t));
  const tot=l.map(x=>x.t).filter(t=>/^\W*total\b/.test(t)).map(t=>t.match(/(\d+[.,]\d\d)\b/)?.[1]).filter(Boolean).at(-1),total=tot?+tot.replace(",","."):0;
  const QT=/^\W*(\d{1,2}|[il])\s*(?:x|un\.?|×)?\s+(?=[a-z])/,linhas=[];let fim=false;
  for(const x of l){if(FIMPED.test(x.t)){fim=linhas.length>0;continue}if(fim||PULA.test(x.t))continue;
    const m=x.t.match(QT),preco=/r\$? ?\d+[.,]\d\d/.test(x.t)||/\d+[.,]\d\d\W*$/.test(x.t),t=x.t.replace(/\(?\+?\s*r\$?\s*\d+(?:[.,]\d+)?\)?/g," ").replace(/\d+[.,]\d\d\W*$/,"").replace(QT,"").replace(/^(?:combo|promocao|promo|kit|oferta)\b[\s:-]*(?:\d+\b)?/,"").trim();
    if(t)linhas.push({t,q:m?(+m[1]||1):null,preco})}
  const temPreco=linhas.some(x=>x.preco),comQt=linhas.filter(x=>x.q).length>1||temPreco&&linhas.some(x=>x.q),itens=[];let pz=null;
  const soSabor=t=>!t.replace(/\bpizza\b/g,"").replace(new RegExp(SABOR.map(s=>s[1].source).join("|"),"g")," ").replace(/\b1\/2\b|\bmeia\b|\bsabor(?:es)?\b|\bborda\b.*|\b(?:de|com|e|a|c)\b/g," ").replace(/[^a-z]+/g,"");
  const fecha=()=>{if(!pz)return;const n=pz.fat*pz.q,s=pz.sab.size?[...pz.sab]:["muçarela"];for(const k of s){const p=indice().m.get(semDe(chave("pizza de "+k))),v=valores(p);itens.push(linha(p,v,"fatia",n/s.length,Math.round(p.m.fatia*(pz.fat===4?.75:1))))}pz=null};
  const linha=(p,v,u,q,g)=>{const i=scale(v,g);return{...i,n:v[0],unidade:u,qtd:r1(q)}};
  for(const x of linhas){
    const sab=SABOR.filter(s=>s[1].test(x.t)).map(s=>s[0]);
    if(pz&&!/\bpizza\b/.test(x.t)&&sab.length&&soSabor(x.t)){sab.forEach(s=>pz.sab.add(s));continue}
    if(/\bpizza\b/.test(x.t)&&!/pizzaria/.test(x.t)){
      if(pz&&!pz.sab.size&&sab.length&&!x.q){sab.forEach(s=>pz.sab.add(s));continue}
      fecha();const f=x.t.match(/(\d{1,2})\s*(?:fatias?|pedacos?)/),fat=f?+f[1]:/broto|pequena|individual/.test(x.t)?4:/\bmedia\b/.test(x.t)?6:/familia|gigante|big/.test(x.t)?12:8;pz={fat,q:x.q||1,sab:new Set(sab)};continue}
    if(pz&&x.q==null&&!x.preco)continue; // descrição da pizza
    if(comQt&&!x.q||temPreco&&!x.preco&&/,/.test(x.t))continue; // descrição do item
    const parte=x.t.split(/ - |: /)[0],r=entende(x.t.split(",").length>3?parte:x.t);
    const bons=r.out.filter(i=>i._p&&i.g);if(!bons.length)continue;fecha();
    for(const i of bons){const por=i._por,ub=por&&!["un","copo"].includes(por.u)?por.u.replace(/^peca$/,"peça").replace(/^pedaco$/,"pedaço").replace(/^porcao$/,"porção"):/Refri|Cerveja|Guaraná|Energ/.test(i.n)?"lata":"unidade",n=por?.n||1;itens.push({...i,_p:undefined,_por:undefined,g:Math.round(i.g/n),k:i.k/n,p:i.p/n,c:i.c/n,l:i.l/n,...nut(i,1/n),unidade:ub,qtd:n*(x.q||1)})}
  }
  fecha();
  const uni=new Map();for(const i of itens){const k=i.n+"|"+i.g,o=uni.get(k);o?o.qtd+=i.qtd:uni.set(k,i)}
  return{total,itens:[...uni.values()].slice(0,20)};
}
/* tenta a IA; sem internet, sem chave ou sem resposta, lê aqui mesmo */
async function lerImagem(file){
  const aqui=async()=>{const r=lePedido(await textoDe(file));if(!r.itens.length)throw 0;return{...r,aqui:1}};
  if(!sample||semNet()){try{return await aqui()}catch(e){throw e?.code==="sem_leitor"&&!sample?e:{code:sample?"offline":"sem_chave"}}}
  const ia=sample.json((self.promptFoto||photoPrompt)(),{images:[file]});ia.catch(()=>{});
  const demora=new Promise(ok=>setTimeout(ok,35000)).then(aqui);
  try{return await Promise.race([ia,demora.catch(()=>new Promise(()=>{}))])}
  catch(e){try{return await aqui()}catch{throw e}}
}
/* rótulo: a 1ª coluna é por 100 g nas embalagens novas; nas antigas é por porção */
function leRotulo(texto){
  const l=texto.split("\n").map(s=>norm(s).replace(/(\d)[,.](\d)/g,"$1.$2")),num1=(re,lim)=>{for(const s of l){const i=s.search(re);if(i<0)continue;const v=[...s.slice(i).replace(/\(.*?\)/g," ").matchAll(/\d+(?:\.\d+)?/g)].map(m=>+m[0]);if(v.length&&v[0]<=lim)return virgula(v)}return null};
  /* a vírgula some fácil na foto: a coluna da porção mostra se é 8,5 ou 85 */
  const virgula=([a,b])=>{if(!cem||!porcao||!b||a<10||a%1)return a;const r=porcao/100,ok=x=>Math.abs(x*r-b)<=Math.max(.6,b*.08);return!ok(a)&&ok(a/10)?a/10:a};
  const porcao=+(l.join(" ").match(/porcao[^0-9]{0,25}(\d{1,3}(?:\.\d+)?)\s*(?:g|ml)/)?.[1]||0),cem=(()=>{
    /* a relação entre as colunas diz qual é a de 100 g, mesmo quando o cabeçalho não foi lido */
    let a=0,b=0;if(porcao&&porcao!==100)for(const s of l){if(!/valor energ|energetico|calorias|protein|carboid|gorduras? tota/.test(s))continue;const v=[...s.replace(/\(.*?\)/g," ").matchAll(/\d+(?:\.\d+)?/g)].map(m=>+m[0]);if(v.length<2||v[0]<3||v[1]<3)continue;const r=v[1]/v[0],perto=x=>Math.abs(r-x)<=x*.12;if(perto(porcao/100))a++;else if(perto(100/porcao))b++}
    return a>b||a===b&&l.some(s=>/\b100 ?(?:g|ml)\b/.test(s))})(),f=cem||!porcao?1:100/porcao;
  const v={k:num1(/valor energ|energetico|calorias/,950),p:num1(/protein/,100),c:num1(/carboid/,100),l:num1(/gorduras? tota/,100),fi:num1(/fibra/,100),na:num1(/sodio/,5000),su:num1(/acucares ad/,100)};
  if(v.k==null&&v.p==null||num(v.k)*f>950)return null;if(v.fi>v.c)v.fi/=10;for(const k of["l","p"])if(v.k&&v[k]>=10&&v[k]%1===0&&num(v.p)*4+num(v.c)*4+num(v.l)*9>v.k*1.35)v[k]/=10;const o={n:"",porcao};for(const k in v)if(v[k]!=null)o[k]=r1(v[k]*f);return o;
}
/* cardápio: os pratos conhecidos que aparecem nele */
function leCardapio(texto){
  const v=new Map(),comPreco=/\d+[.,]\d\d\s*$/m.test(texto);for(const s of texto.split("\n")){if(comPreco&&!/\d+[.,]\d\d\W*$/.test(s))continue;const t=norm(s).replace(/r?\$? ?\d+[.,]\d\d/g," ").replace(/^[\W\d]+/,"").trim();if(!/[a-z]{4}/.test(t)||PULA.test(t))continue;const r=entende(t.split(/ - |: |\(/)[0]),i=r.out[0];if(!i?._p||i.k<60||v.has(i.n))continue;
    const l=out=>r.out.reduce((a,x)=>a+num(x[out]),0);v.set(i.n,{n:r.out.length>1?r.out.slice(0,3).map(x=>x.n).join(" + "):i.n,g:l("g"),k:l("k"),p:l("p"),c:l("c"),l:l("l"),porque:"Porção comum, estimada no celular."})}
  const r=left();return[...v.values()].sort((a,b)=>(a.k>r.k)-(b.k>r.k)||b.p/b.k-a.p/a.k).slice(0,12);
}
/* as funções que perguntam à IA com foto passam a ter um plano B no celular */
const aiBase=ai;
ai=async function(title,prompt,opts){
  const img=opts?.images?.[0],b=/rótulo/.test(title)?leRotulo:/cardápio/.test(title)?leCardapio:null;
  if(img&&b&&(!sample||semNet())){if(asking)return null;asking=true;dialog(title,'<p class="note" role="status">Lendo aqui no celular…</p>');try{const r=b(await textoDe(img));if(r)return r;$("dlg").close();toast("Não consegui ler sem internet. Tente mais perto e com luz.");return null}catch{$("dlg").close();toast("Não consegui ler sem internet.");return null}finally{asking=false}}
  if(sample&&semNet()){toast("Sem internet agora. Isso precisa da IA.");return null}
  return aiBase(title,prompt,opts);
};

/* ---- conversa sem internet: responde com os números do dia ---- */
function zecaAqui(txt){
  const t=norm(txt),d=day(todayK()),g=goals(),k=Math.round(g.k-total(d,"k")),p=Math.max(0,Math.round(g.p-total(d,"p"))),w=Math.max(0,g.w-d.water);
  if(/\bposso (?:comer|tomar|beber)\b|\bcabe\b|\be se eu\b|\bda (?:pra|para) comer\b/.test(t)&&!/o que/.test(t)){
    const r=entende(t.replace(/.*?\b(?:posso (?:comer|tomar|beber)|cabe|e se eu (?:comer|comesse)?|da (?:pra|para) comer)\b/,"").replace(/\bhoje\b|\bagora\b|\?/g,""));
    if(r.out.length){const x=Math.round(r.out.reduce((s,i)=>s+i.k,0)),n=r.out.map(i=>`${i.n} (${i.g} g)`).join(", ");return{fala:x<=k?`Pode! ${n} dá ${pt(x)} kcal, e ainda sobram ${pt(k-x)} hoje.`:k>0?`${n} dá ${pt(x)} kcal e hoje só cabem ${pt(k)}. Coma ${Math.max(10,Math.round(k/x*20)*5)}% disso e fica tudo certo.`:`Hoje a meta já fechou. ${n} daria ${pt(x)} kcal a mais. Se a fome for de verdade, comece por algo leve.`}}
  }
  if(/o que (?:eu )?(?:posso |devo |da pra )?(?:com|jant|almoc|lanch)|suger|sugest|ideia|estou com fome|to com fome/.test(t)){const l=k>80?rankDishes($("meal").value,left()).slice(0,2):[];return{fala:l.length?`Que tal ${l.map(o=>`${o.n} (${Math.round(o.k)} kcal, ${Math.round(o.p)} g de proteína)`).join(" ou ")}?`:"As calorias de hoje já foram. Vá de salada, legumes ou gelatina zero."}}
  if(/falta|resta|sobr|como (?:estou|to|tou)|meu dia/.test(t))return{fala:`${k>=0?`Sobram ${pt(k)} kcal`:`Passou ${pt(-k)} kcal da meta`}, ${p?`faltam ${p} g de proteína`:"proteína completa"} e ${w?`${pt(w)} ml de água`:"água em dia"}.`};
  if(/trein|malhar|academia/.test(t)&&/hoje|qual|que dia|proximo/.test(t)){const a=(self.plansNow?.()||PLANS).find(x=>x[0]===new Date().getDay());return{fala:a?`Hoje é ${a[1]}, com ${a[2].length} exercícios. Bora!`:"Hoje é dia de descanso. Uma caminhada leve cai bem."}}
  if(!/\?/.test(txt)&&/\b(comi|tomei|bebi|almocei|jantei|lanchei)\b/.test(t)){const r=entende(txt);if(r.out.length)return{fala:`Anotei aqui: ${Math.round(r.out.reduce((s,i)=>s+i.k,0))} kcal. Confira e registre.`,itens:limpa(r.out)}}
  const q=parseAsk(txt);if(q)return{fala:answer(q)};
  return{fala:phrase(streakInfo())[0],vazio:1};
}

/* aviso discreto no topo e volta da conexão */
function netChip(){let c=$("netChip");if(!c){c=el("span",null,"sem internet");c.id="netChip";$("topDate").before(c)}c.hidden=!semNet()}
addEventListener("offline",netChip);addEventListener("online",()=>{netChip();setTimeout(()=>{baixaPacote();self.drain?.()},3000)});
(()=>{const css=document.createElement("style");css.textContent=`
#netChip{margin-left:auto;margin-right:8px;font-size:13.5px;font-weight:800;padding:4px 10px;border-radius:99px;background:var(--soft);color:var(--muted);border:1px solid var(--line)}#netChip[hidden]{display:none}
.mov{position:relative;border-radius:14px;overflow:hidden;background:#fff;margin:8px 0;cursor:pointer}.mov[hidden]{display:none}.mov img{display:block;width:100%;max-height:46vh;object-fit:contain;border-radius:0;margin:0}.mov img+img{position:absolute;inset:0;height:100%;animation:troca 3.2s ease-in-out infinite}@keyframes troca{0%,38%{opacity:0}50%,88%{opacity:1}100%{opacity:0}}
.mov.par{display:grid;grid-template-columns:1fr 1fr;gap:2px}.mov.par[hidden]{display:none}.mov.par img+img{position:static;animation:none;height:auto}
#offCard .item b{white-space:nowrap}`;document.head.append(css)})();
const offReady=self.afterReady;
self.afterReady=()=>{offReady?.();netChip();
  if(!$("offCard")){const c=el("div");c.id="offCard";c.style.padding="4px 2px";const g=group("📶 Usar sem internet",[c]);$("ajMetas")?.before(g)}
  abrePacote().then(()=>setTimeout(baixaPacote,15000));setInterval(()=>{if(!document.hidden)baixaPacote()},600000)};
if(ready)self.afterReady();
