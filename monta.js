/* ---------- "tem arroz, feijão e frango de janta, monta pra mim": o Zeca monta o prato com o que tem ---------- */
{
const REF={janta:/\b(?:de|da|na|no|pra|pro|para (?:a|o)|a|o|minha|meu)?\s*\b(?:janta|jantar|ceia)\b/g,almoco:/\b(?:de|da|na|no|pra|pro|para (?:a|o)|a|o|minha|meu)?\s*\balmoco\b/g,cafe:/\b(?:de|do|no|pro|para o|o|meu)?\s*\bcafe da manha\b/g,lanche:/\b(?:de|do|no|pro|para o|o|meu)?\s*\b(?:lanche|cafe) da tarde\b/g};
const ONDE=/\b(?:tem|tenho|temos|vai ter|tera|sobrou|sobraram|tao fazendo|ta fazendo|estao fazendo|fizeram|fez|fiz)\b/,PEDE=/\b(?:monta|monte|montar|montasse|faz um prato|faca um prato|prepara|calcula|divide|separa|sugere|quanto (?:eu )?(?:devo |posso |tenho que |preciso )?(?:como|comer|pego|pegar|coloco|colocar|ponho)|o que (?:eu )?(?:como|posso comer|devo comer|faco))\b/;
/* devolve {meal, txt} ou null. txt = só as comidas */
self.leTem=texto=>{
  let t=norm(String(texto||"")).replace(/\boq\b/g,"o que").replace(/\bq\b/g,"que").replace(/\bpra eu\b/g,"pra mim").replace(/[!?]/g,".").trim();
  if(!t||/^(?:eu )?(?:ja |so )?(?:comi|almocei|jantei|lanchei|tomei|bebi|foi|foram)\b/.test(t)||/\bquant[ao]s? (?:calorias?|kcal|proteinas?)\b/.test(t))return null;
  const pede=PEDE.test(t),onde=ONDE.test(t);let meal=null;for(const k in REF){REF[k].lastIndex=0;if(REF[k].test(t)){meal=k;break}}
  if(!pede&&!(onde&&meal))return null;if(!pede&&/\btem que\b|\btem como\b/.test(t))return null;
  for(const k in REF)t=t.replace(REF[k]," ");
  t=t.replace(/\b(?:usando|com|so|somente|apenas)?\s*(?:o|a|as|os)? ?que (?:eu )?(?:tem|tiver|tenho|temos|sobrou|ta ai|esta ai)\b(?: (?:aqui|ai|la|em casa|na geladeira|hoje|na mesa|na panela))*/g," , ")
   .replace(/\bquanto (?:eu )?(?:devo |posso |tenho que |preciso )?(?:como|comer|pego|pegar|coloco|colocar|ponho)\b(?: de cada(?: um| coisa)?)?/g," , ").replace(/\bo que (?:eu )?(?:como|posso comer|devo comer|faco)\b/g," , ")
   .replace(/\b(?:monta|monte|montar|montasse|faz|faca|prepara|calcula|divide|separa|sugere)\b(?: (?:ai|um|uma|o|a|meu|minha|isso|tudo|certinho|direitinho|prato|refeicao|comida|quantidade|quantidades|porcoes|algo|bom|boa))*/g," , ")
   .replace(/\b(?:pra|para) mim\b(?: (?:comer|jantar|almocar))?|\bpor favor\b|\bzeca\b|\be ai\b|\boi\b|\bentao\b/g," , ").replace(/\b(?:hoje|aqui|em casa|na geladeira|na mesa|na panela|agora)\b/g," ")
   .replace(/\b(?:minha|a) mae\b|\b(?:vai ter|tem|tenho|temos|tera|sobrou|sobraram|tao fazendo|ta fazendo|estao fazendo|fizeram|fez|fiz|usando)\b/g," , ").replace(/\s*\.\s*/g," , ").replace(/(?:\s*,\s*)+(?:e |com |de |um pouco de )?/g," , ").replace(/^[\s,]+|[\s,]+$/g,"").replace(/^(?:com|e|de|um|uma)\s+/,"").trim();
  return{meal,txt:t,pede}};

/* que papel cada comida tem no prato e até quanto dá para comer dela */
const POR_UN=/^(?:Ovo (?:cozido|frito)|Pão|Tapioca|Bisnag|Croissant|Nuggets|Salsicha|Coxinha|Pastel|Esfiha|Quibe|Hambúrguer|X-|Empada|Enroladinho|Crepioca|Pizza|Linguiça|Banana|Maçã|Laranja|Asa|Coxa|Bife|Peito de frango|Espetinho|Omelete|Lanche|Cachorro)/;
function papel(i){
  const f=100/i.g,k=i.k*f,p=i.p*f,c=(i.c||0)*f,l=(i.l||0)*f,m=i._p?.m||{},n=i.n,folha=/alface|folhas|rúcula|agrião|almeirão/i.test(n),mistura=/^(?:Lasanha|Escondidinho|Risoto|Baião|Galinhada|Arroz (?:de forno|carreteiro|de pato|de pequi)|Mexidão|Macarr|Miojo|Nhoque|Canelone|Ravióli|Yakisoba|Sopa|Caldo|Canja|Estrogonofe|Feijoada|Moqueca|Bobó|Peixada|Bacalhoada|Vaca|Cozido|Maniçoba|Madalena|Poke|Pato|Marmita|Virado)/i.test(n);let t;
  if(/refrigerante|suco|cerveja|vinho|café|chá |leite|vitamina|água/i.test(n)&&k<120)t="bebida";
  else if(k<=45&&p<5)t="verde";else if(!mistura&&(l>45||/azeite|manteiga|maionese|óleo|requeijão|creme de leite|molho|geleia|mel$|batata palha|queijo parmesão/i.test(n)))t="extra";
  else if(p>=9&&p*4/Math.max(k,1)>=.28||/^(Ovo|Frango|Carne|Bife|Peixe|Linguiça|Omelete)/.test(n))t="prot";
  else if(/^Feij|lentilha|grão-de-bico|ervilha/i.test(n))t="feijao";else if(k>330&&c>30&&l>12||/frit|bolo|chocolate|sorvete|doce/i.test(n)&&!/batata doce/i.test(n))t="guloseima";else t="carb";
  const un=POR_UN.test(n)&&(/^Pizza/.test(n)?m.fatia:m.un)||0,dito=i._por?i.g:0,  /* o máximo é o que uma pessoa serve de verdade: ninguém janta 12 colheres de arroz */
  B={prot:[120,60,mistura?300:220,10],carb:[mistura?200:120,50,mistura?320:180,10],feijao:[100,50,150,10],verde:folha?[50,30,80,10]:[90,50,150,10],extra:[15,0,40,5],guloseima:[60,0,120,10],bebida:[250,0,300,50]}[t];
  let[tip,min,max,passo]=B;if(t==="carb"&&k>200&&!mistura){tip=60;min=20;max=120;passo=10}if(t==="prot"&&k>220&&!mistura){min=40;max=180}if(/^Queijo|requeij/i.test(n)){t="extra";tip=30;min=0;max=60;passo=10}
  if(un){passo=un;tip=Math.max(un,Math.round(tip/un)*un);min=t==="extra"||t==="guloseima"?0:un;max=Math.max(un,Math.floor((/^Pizza/.test(n)?un*4:/^Ovo/.test(n)?un*4:t==="prot"?240:Math.min(max,un*3))/un)*un)}
  if(dito){max=dito;tip=Math.min(tip,max);min=Math.min(min,max);if(passo>max)passo=max}
  return{t,mistura,k:k/100,p:p/100,tip,min,max,passo,un,m}}
/* acha as quantidades que fecham proteína sem passar das calorias, sem deixar o prato estranho */
function acerta(l,alvo){
  const R=l.map(papel),nc=R.filter(r=>r.t==="carb").length||1,np=R.filter(r=>r.t==="prot").length||1;
  /* dois tipos de arroz, massa ou carne dividem o mesmo espaço no prato */
  for(const r of R)if(!r.dito_){if(r.t==="carb"&&nc>1&&!r.un)r.max=Math.max(r.min,r.passo,Math.round(r.max/Math.sqrt(nc)/r.passo)*r.passo);if(r.t==="prot"&&np>1&&!r.un)r.max=Math.max(r.min,r.passo,Math.round(r.max/Math.sqrt(np)/r.passo)*r.passo);r.tip=Math.min(r.tip,r.max)}
  const g=R.map(r=>r.tip);
  const nota=g=>{let k=0,p=0,s=0,w=0;g.forEach((x,i)=>{const r=R[i];if(r.t!=="bebida")w+=x;k+=x*r.k;p+=x*r.p;const base=r.t==="carb"?Math.max(r.min||1,r.tip/Math.sqrt(nc)):r.tip;s+=(r.t==="guloseima"||r.t==="extra"?.05:r.t==="verde"?.16:.07)*Math.abs(Math.log((x+r.passo*.3)/(base+r.passo*.3)));if(r.t==="guloseima")s+=x*r.k/2600});
    const falta=Math.max(0,alvo.p-p)/Math.max(alvo.p,20),passa=Math.max(0,k-alvo.k)/alvo.k,pouco=Math.max(0,alvo.k*.93-k)/alvo.k;return falta*1.7+passa*9+pouco*.8+s+Math.max(0,w-620)/160};
  let v=nota(g);for(let n=0;n<240;n++){let b=null;const tenta=(q)=>{const x=nota(q);if(x<v-1e-6&&(!b||x<b.v))b={v:x,g:q}};
    for(let i=0;i<g.length;i++)for(const d of[1,-1,3,-3]){const x=clamp(g[i]+d*R[i].passo,R[i].min,R[i].max);if(x===g[i])continue;const q=g.slice();q[i]=x;tenta(q);for(let j=0;j<g.length;j++)if(j!==i){const y=clamp(g[j]-Math.sign(d)*R[j].passo,R[j].min,R[j].max);if(y!==g[j]){const z=q.slice();z[j]=y;tenta(z)}}}
    if(!b)break;v=b.v;b.g.forEach((x,i)=>g[i]=x)}
  return{g,R}}
/* "150 g · 6 colheres" */
const NOME_M={colher:["colher","colheres"],concha:["concha","conchas"],fatia:["fatia","fatias"],copo:["copo","copos"],un:["unidade","unidades"],pedaco:["pedaço","pedaços"]};
self.medidaCasa=(i,g,m)=>{const f=(k,q)=>q>=.4?`${q===.5?"meia":pt(q)} ${NOME_M[k][q>1?1:0]}`:"";if(!m||!g)return"";const r=k=>Math.round(g/m[k]*2)/2;if(POR_UN.test(i.n)){const k=/^Pizza/.test(i.n)?"fatia":"un";if(m[k])return f(k,r(k))}if(/^(Feij|Lentilha|Sopa)/.test(i.n)&&m.concha)return f("concha",r("concha"));if(m.colher)return f("colher",Math.round(g/m.colher));if(m.fatia)return f("fatia",r("fatia"));if(m.copo)return f("copo",r("copo"));return m.un?f("un",r("un")):""};
/* quanto cabe nesta refeição */
const cabe=meal=>{const r=left(),f={cafe:.3,almoco:.45,lanche:.4,janta:1}[meal];return{k:Math.max(300,r.k*f),p:Math.max(15,r.p*f),r}};
self.montaPrato=(txt,meal)=>{const e=entende(txt),vis=new Set(),l=e.out.filter(i=>i.g>0&&i.k>=0&&!vis.has(i.n)&&vis.add(i.n)).slice(0,9);if(!l.length)return{meal,l:[],miss:e.miss,alvo:cabe(meal)};const alvo=cabe(meal),{g,R}=acerta(l,alvo);return{meal,miss:e.miss,alvo,l:l.map((i,n)=>({i,g:g[n],r:R[n]}))}};
const itensDe=o=>o.l.filter(x=>x.g>0).map(x=>{const{_p,_por,_raw,...i}=x.i,w=reweigh(i,x.g);return{...w,meal:o.meal}}),somaDe=o=>itensDe(o).reduce((s,i)=>({k:s.k+i.k,p:s.p+i.p}),{k:0,p:0});
const PLURAL=[[/^ovo cozido/,"ovos"],[/^ovo frito/,"ovos fritos"],[/^pão francês/,"pães"],[/^banana.*/,"bananas"]];
self.frasePrato=o=>{const l=o.l.filter(x=>x.g>0).map(x=>{const n=x.i.n.split(/[,(]/)[0].trim().toLowerCase(),m=medidaCasa(x.i,x.g,x.r.m),u=m.match(/^(\d+) unidades?$/),q=PLURAL.find(q=>q[0].test(n));return x.r.t==="verde"?`${n} à vontade`:u&&q?+u[1]>1?`${u[1]} ${q[1]}`:`1 ${n}`:u||!m?`${x.g} g de ${n}`:`${m} de ${n}`}),s=somaDe(o);return`${l.length>1?l.slice(0,-1).join(", ")+" e "+l.at(-1):l[0]}. Dá ${pt(s.k)} kcal e ${pt(s.p)} g de proteína.`};
/* a tela: uma linha por comida, com − e +; o total e o botão ficam sempre à vista */
self.mostraPrato=o=>{
  const T={janta:"Sua janta",almoco:"Seu almoço",cafe:"Seu café da manhã",lanche:"Seu lanche"}[o.meal],a=dialog(T,""),lista=el("div","pratoM"),soma=el("div","somaP"),dica=el("p","note");
  const draw=()=>{const s=somaDe(o),R=o.alvo.r,sk=R.k-s.k,fp=R.p-s.p;
    lista.replaceChildren(...o.l.map(x=>{const n=x.i.n.split(/[,(]/)[0].trim(),r=el("div","pr"+(x.g?"":" fora")),md=x.g?medidaCasa(x.i,x.g,x.r.m):"",w=x.g?reweigh(x.i,x.g):null,v=(d,t,q)=>{const b=button(t,()=>{x.g=clamp(x.g+d*x.r.passo,0,2000);vib(8);draw()});b.setAttribute("aria-label",`${q} ${n}`);return b},nome=button(`<span data-emoji>${foodIcon(x.i.n)}</span><b>${esc(n)}${x.i.mm?'<em class="mm">é isso?</em>':""}</b><small>${x.g?`${md?`${md} · ${pt(x.g)} g`:`${pt(x.g)} g · ${pt(w.k)} kcal`}`:"fica de fora hoje"}</small>`,()=>trocaPrato(o,x),"nomeP");nome.setAttribute("aria-label",`${n}. Trocar`);r.append(nome,v(-1,"−","Menos"),v(1,"+","Mais"));return r}));
    /* o que ele não conhece fica na lista, esperando a pessoa contar o que é */
    for(const m of o.miss){const r=el("div","pr novoP");r.append(button(`<span data-emoji>❓</span><b>${esc(m)}</b><small>não conheço. Parece com o quê?</small>`,()=>ensinaPrato(o,m),"nomeP"),button("Contar",()=>ensinaPrato(o,m),"primary contaP"));lista.append(r)}
    soma.querySelector("b").textContent=`${pt(s.k)} kcal · ${pt(s.p)} g prot`;soma.querySelector("small").textContent=`${sk<-20?`Passa ${pt(-sk)} kcal da meta`:sk>60?`Cabe, sobram ${pt(sk)} kcal`:"Fecha as calorias do dia"}${fp>4?` · faltam ${pt(fp)} g prot`:" · proteína fechada"}`;soma.classList.toggle("passa",sk<-20);
    const prot=o.l.some(x=>x.r.t==="prot"),verde=o.l.some(x=>x.r.t==="verde");dica.textContent=!o.l.length?"":o.meal==="janta"&&fp>15?prot?"Falta proteína: um leite, iogurte ou whey depois ajuda.":"Falta uma proteína. Tem ovo, atum ou frango?":!verde&&s.k>400&&o.l.length>1?"Se tiver salada ou legumes, pode pôr à vontade.":"";dica.hidden=!dica.textContent;ok.disabled=!itensDe(o).length};
  const ok=button("Vou comer",()=>{const l=itensDe(o).filter(i=>i.k>0||i.g>0);$("dlg").close();addItems(l)},"primary");
  soma.append(el("div","t","<b></b><small></small>"),ok);$("dlg").classList.add("pratoD");$("dlg").addEventListener("close",()=>$("dlg").classList.remove("pratoD"),{once:true});
  const fim=el("div","grid2 fimP");fim.append(button("🎤 Mais comida",()=>{$("dlg").close();pedeTem(o.meal,o.txt)}),button("Fechar",()=>$("dlg").close()));
  a.append(lista,dica,fim,soma);draw()};
/* escolher outra comida: as parecidas primeiro, ou escrever o nome */
function escolheP(titulo,fala,sugere,pega,volta){
  const a=dialog(titulo,'<input class="buscaP" type="text" autocomplete="off" enterkeyhint="search" aria-label="Nome da comida" placeholder="Escreva um nome parecido">'),q=$("dlg").querySelector("input"),l=el("div","opP");a.append(l);
  const fecha=x=>{$("dlg").close();x?pega(x):volta()},poe=v=>{const vis=new Set();l.replaceChildren(...v.filter(i=>i&&!vis.has(i.n)&&vis.add(i.n)).slice(0,6).map(i=>button(`<span data-emoji>${foodIcon(i.n)}</span><b>${esc(i.n)}</b><small>${pt(i.k/Math.max(1,i.g)*100)} kcal em 100 g</small>`,()=>fecha(i),"nomeP")))};
  const acha=t=>{const c=semDe(chave(t)),w=c.split(" ").filter(x=>x.length>2);return[...entende(t).out,...PRATOS.filter(p=>p.a.some(z=>w.some(k=>(" "+semDe(chave(z))).includes(" "+k)))).slice(0,6).map(p=>({...scale(valores(p),p.g),_p:p})),...search(t,6).map(f=>scale(f,portion(f)))]};
  q.oninput=()=>poe(q.value.trim().length>1?acha(q.value):sugere);poe(sugere);a.append(button("Voltar",()=>fecha(null)))}
const porNome=n=>{const p=PRATOS.find(p=>p.n===n);return p?{...scale(valores(p),p.g),_p:p}:null};
/* refaz a conta com a comida nova, sem mexer no que já foi acertado à mão */
function refazP(o){const v=o.l.map(x=>x.i),{g,R}=v.length?acerta(v,o.alvo):{g:[],R:[]};o.l=v.map((i,n)=>({i,g:g[n],r:R[n]}));mostraPrato(o)}
function trocaPrato(o,x){
  const raw=x.i._raw||x.i.n,c=semDe(chave(raw)),w=c.split(" ").filter(k=>k.length>3),t=x.r.t,sug=[...PRATOS.filter(p=>p.n!==x.i.n&&p.a.some(z=>w.some(k=>(" "+semDe(chave(z))+" ").includes(" "+k)))).slice(0,4),...PRATOS.filter(p=>p.n!==x.i.n&&valores(p)&&papel({...scale(valores(p),p.g),_p:p}).t===t).slice(0,3)].map(p=>porNome(p.n));
  escolheP(`Não é ${x.i.n.split(/[,(]/)[0].trim().toLowerCase()}?`,raw,sug,i=>{apelida(raw.replace(/^(?:\d+(?:\.\d+)?|uma?|dois|duas|tres)\s*(?:g|gramas?|ml|kg)?\s*(?:de )?/,""),i.n);const k=o.l.indexOf(x);o.l[k]={...x,i:{...i,_raw:raw}};delete o.l[k].i.mm;toast(`Aprendi: ${raw.trim()} é ${i.n.toLowerCase()}.`);refazP(o)},()=>mostraPrato(o))}
function ensinaPrato(o,m){
  escolheP(`${m[0].toUpperCase()+m.slice(1)} parece com o quê?`,m,["Carne moída","Peito de frango grelhado","Arroz branco","Legumes","Sopa","Molho de tomate"].map(porNome),i=>{apelida(m,i.n);o.miss=o.miss.filter(q=>q!==m);o.l.push({i:{...i,_raw:m}});toast(`Aprendi: ${m} é parecido com ${i.n.toLowerCase()}.`);refazP(o)},()=>mostraPrato(o))}
/* a última lista fica guardada por hoje: dá para dizer "tem arroz e ovo de janta" agora e "monta pra mim" depois */
const guardaTem=v=>pref("temHoje",JSON.stringify({d:todayK(),...v})),lembra=()=>{try{const v=JSON.parse(pref("temHoje")||"null");return v?.d===todayK()?v:null}catch{return null}};
const agora=()=>{const m=nowMin();return m<630?"cafe":m<900?"almoco":m<1050?"lanche":"janta"};
function monta_(txt,meal){const o=montaPrato(txt,meal);if(!o.l.length&&!o.miss.length){toast("Me diga o que tem para comer.");return false}o.txt=txt;guardaTem({txt,meal});mostraPrato(o);const p=self.zecaVivo?.();p?.play?.("pensar",{quiet:1});self.zDiz?.(o.l.length?frasePrato(o):`O que é ${o.miss[0]}? Me conta com o que parece.`);return true}
self.montaPratoDe=(t,meal)=>monta_(t,meal);
/* pergunta por voz quando o celular deixa, senão escrita */
self.pedeTem=(meal=agora(),ja="")=>{
  const vai_=t=>{if(!String(t||"").trim())return;const r=leTem(t)||leTem(`tem ${t} de janta`),x=r?.txt||t;monta_([ja,x].filter(Boolean).join(", "),leTem(t)?.meal||meal)};
  if(self.Android?.listen){self.speechTo=vai_;return Android.listen({janta:"O que tem de janta?",almoco:"O que tem de almoço?",cafe:"O que tem para o café?",lanche:"O que tem para o lanche?"}[meal])}
  form({janta:"O que tem de janta?",almoco:"O que tem de almoço?",cafe:"O que tem para o café?",lanche:"O que tem para o lanche?"}[meal],[["n","Ex.: arroz, feijão, frango e salada","text"]],v=>vai_(v.n))};
function tenta(t){
  const r=leTem(t);if(!r)return false;const v=lembra();if(!r.txt){if(!r.pede)return false;if(v){monta_(v.txt,r.meal||v.meal);return true}if(!r.meal&&!/\bprato\b|\bo que tem\b/.test(norm(t)))return false;pedeTem(r.meal||agora());return true}
  const e=entende(r.txt);if(!e.out.length&&!r.pede)return false;return monta_(r.txt,r.meal||agora())}
const entendeTem=understand;understand=async(text,q)=>{if(ready&&!q&&!busy&&tenta(text)){$("text").value="";hints();msg("");return"ok"}return entendeTem(text,q)};
const conversaTem=self.conversa;self.conversa=async t=>{if(ready&&tenta(t))return;return conversaTem(t)};
const jantaTem=self.renderIdeias;self.renderIdeias=()=>{jantaTem();const c=$("jantaBox");if(ready&&c&&!c.hidden&&!c.querySelector(".temJ")){const g=el("div","temJ"),nao=c.lastElementChild;nao.before(g);g.append(button("🎤 Falar o que tem",()=>pedeTem("janta"),"link"),nao)}};
document.head.append(Object.assign(document.createElement("style"),{textContent:`.pratoM .pr{display:grid;grid-template-columns:1fr 44px 44px;gap:6px;align-items:center;padding:3px 0;border-bottom:1px solid var(--soft)}.nomeP{display:grid;grid-template-columns:30px 1fr;column-gap:6px;align-items:center;text-align:left;background:none;border:0;padding:4px 0;min-height:46px;min-width:0;width:100%;font-weight:500}.nomeP>span:first-child{grid-row:1/3;font-size:22px}.nomeP b{justify-self:start;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.25}.nomeP small{text-align:left;color:var(--muted);font-size:14px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pratoM .pr>button:not(.nomeP){min-height:44px;padding:0;font-size:22px}.pratoM .pr>.contaP{grid-column:2/4;font-size:15px!important}.pratoM .fora .nomeP{opacity:.55}#dlg.pratoD h2{margin:0 0 4px;font-size:19px}#dlg.pratoD .acts{margin-top:0!important;gap:6px!important}.fimP button{min-height:44px;font-size:15px}#dlg.pratoD .note{margin:2px 0;text-align:left}.somaP{position:sticky;bottom:-1px;z-index:2;display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;background:var(--card);border-top:1px solid var(--line);padding:10px 0 2px;margin-top:2px}.somaP b,.somaP small{display:block}.somaP b{font-size:17px;font-variant-numeric:tabular-nums}.somaP small{color:var(--muted);font-size:14px}.somaP.passa small{color:var(--orange)}.somaP .primary{min-height:52px;padding:0 18px;font-size:17px;font-weight:800}.buscaP{width:100%;box-sizing:border-box}.opP{display:grid}.opP .nomeP{border-bottom:1px solid var(--soft);border-radius:0;min-height:52px}.temJ{display:grid;grid-template-columns:1.5fr 1fr;align-items:center}.temJ button{margin:0;width:100%}.temJ button:first-child{color:var(--brand);font-weight:800}#dlg .wide{width:100%;margin-top:8px}`}));
}
