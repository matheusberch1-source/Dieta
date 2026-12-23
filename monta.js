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
  const f=100/i.g,k=i.k*f,p=i.p*f,c=(i.c||0)*f,l=(i.l||0)*f,m=i._p?.m||{},n=i.n;let t;
  if(/refrigerante|suco|cerveja|vinho|café|chá |leite|vitamina|água/i.test(n)&&k<120)t="bebida";
  else if(k<=45&&p<5)t="verde";else if(l>45||/azeite|manteiga|maionese|óleo|requeijão|creme de leite|molho|geleia|mel$/i.test(n))t="extra";
  else if(p>=9&&p*4/Math.max(k,1)>=.28||/^(Ovo|Frango|Carne|Bife|Peixe|Linguiça|Omelete)/.test(n))t="prot";
  else if(/^Feij|lentilha|grão-de-bico|ervilha/i.test(n))t="feijao";else if(k>330&&c>30&&l>12||/frit|bolo|chocolate|sorvete|batata palha|doce/i.test(n)&&!/batata doce/i.test(n))t="guloseima";else t="carb";
  const un=POR_UN.test(n)&&(/^Pizza/.test(n)?m.fatia:m.un)||0,dito=i._por?i.g:0,B={prot:[120,60,320,10],carb:[150,50,300,10],feijao:[100,50,220,10],verde:[100,60,200,20],extra:[15,0,40,5],guloseima:[60,0,180,10],bebida:[250,0,350,50]}[t];
  let[tip,min,max,passo]=B;if(t==="carb"&&k>200){tip=60;min=20;max=200;passo=10}if(t==="prot"&&k>220){min=40;max=260}if(/^Queijo|requeij/i.test(n)){t="extra";tip=30;min=0;max=60;passo=10}
  if(un){passo=un;tip=Math.max(un,Math.round(tip/un)*un);min=t==="extra"||t==="guloseima"?0:un;max=Math.max(un,Math.floor((/^Pizza/.test(n)?un*8:/^Ovo/.test(n)?un*4:t==="prot"?320:Math.min(max,un*3))/un)*un)}
  if(dito){max=dito;tip=Math.min(tip,max);min=Math.min(min,max);if(passo>max)passo=max}
  return{t,k:k/100,p:p/100,tip,min,max,passo,un,m}}
/* acha as quantidades que fecham proteína sem passar das calorias, sem deixar o prato estranho */
function acerta(l,alvo){
  const R=l.map(papel),nc=R.filter(r=>r.t==="carb").length||1,g=R.map(r=>r.tip);
  const nota=g=>{let k=0,p=0,s=0;g.forEach((x,i)=>{const r=R[i];k+=x*r.k;p+=x*r.p;const base=r.t==="carb"?Math.max(r.min||1,r.tip/Math.sqrt(nc)):r.tip;s+=(r.t==="guloseima"||r.t==="extra"?.05:r.t==="verde"?.16:.07)*Math.abs(Math.log((x+r.passo*.3)/(base+r.passo*.3)));if(r.t==="guloseima")s+=x*r.k/2600});
    const falta=Math.max(0,alvo.p-p)/Math.max(alvo.p,20),passa=Math.max(0,k-alvo.k)/alvo.k,pouco=Math.max(0,alvo.k*.93-k)/alvo.k;return falta*1.7+passa*9+pouco*.8+s};
  let v=nota(g);for(let n=0;n<240;n++){let b=null;const tenta=(q)=>{const x=nota(q);if(x<v-1e-6&&(!b||x<b.v))b={v:x,g:q}};
    for(let i=0;i<g.length;i++)for(const d of[1,-1,3,-3]){const x=clamp(g[i]+d*R[i].passo,R[i].min,R[i].max);if(x===g[i])continue;const q=g.slice();q[i]=x;tenta(q);for(let j=0;j<g.length;j++)if(j!==i){const y=clamp(g[j]-Math.sign(d)*R[j].passo,R[j].min,R[j].max);if(y!==g[j]){const z=q.slice();z[j]=y;tenta(z)}}}
    if(!b)break;v=b.v;b.g.forEach((x,i)=>g[i]=x)}
  return{g,R}}
/* "150 g · 6 colheres" */
const NOME_M={colher:["colher","colheres"],concha:["concha","conchas"],fatia:["fatia","fatias"],copo:["copo","copos"],un:["unidade","unidades"],pedaco:["pedaço","pedaços"]};
self.medidaCasa=(i,g,m)=>{const f=(k,q)=>q>=.4?`${q===.5?"meia":pt(q)} ${NOME_M[k][q>1?1:0]}`:"";if(!m||!g)return"";const r=k=>Math.round(g/m[k]*2)/2;if(POR_UN.test(i.n)){const k=/^Pizza/.test(i.n)?"fatia":"un";if(m[k])return f(k,r(k))}if(/^(Feij|Lentilha|Sopa)/.test(i.n)&&m.concha)return f("concha",r("concha"));if(m.colher)return f("colher",Math.round(g/m.colher));if(m.fatia)return f("fatia",r("fatia"));if(m.copo)return f("copo",r("copo"));return m.un?f("un",r("un")):""};
/* quanto cabe nesta refeição */
const cabe=meal=>{const r=left(),f={cafe:.3,almoco:.45,lanche:.4,janta:1}[meal];return{k:Math.max(300,r.k*f),p:Math.max(15,r.p*f),r}};
self.montaPrato=(txt,meal)=>{const e=entende(txt),vis=new Set(),l=e.out.filter(i=>i.g>0&&i.k>=0&&!vis.has(i.n)&&vis.add(i.n)).slice(0,9);if(!l.length)return{l:[],miss:e.miss};const alvo=cabe(meal),{g,R}=acerta(l,alvo);return{meal,miss:e.miss,alvo,l:l.map((i,n)=>({i,g:g[n],r:R[n]}))}};
const itensDe=o=>o.l.filter(x=>x.g>0).map(x=>{const{_p,_por,...i}=x.i,w=reweigh(i,x.g);return{...w,meal:o.meal}}),somaDe=o=>itensDe(o).reduce((s,i)=>({k:s.k+i.k,p:s.p+i.p}),{k:0,p:0});
const PLURAL=[[/^ovo cozido/,"ovos"],[/^ovo frito/,"ovos fritos"],[/^pão francês/,"pães"],[/^banana.*/,"bananas"]];
self.frasePrato=o=>{const l=o.l.filter(x=>x.g>0).map(x=>{const n=x.i.n.split(/[,(]/)[0].trim().toLowerCase(),m=medidaCasa(x.i,x.g,x.r.m),u=m.match(/^(\d+) unidades?$/),q=PLURAL.find(q=>q[0].test(n));return x.r.t==="verde"?`${n} à vontade`:u&&q?+u[1]>1?`${u[1]} ${q[1]}`:`1 ${n}`:u||!m?`${x.g} g de ${n}`:`${m} de ${n}`}),s=somaDe(o);return`${l.length>1?l.slice(0,-1).join(", ")+" e "+l.at(-1):l[0]}. Dá ${pt(s.k)} kcal e ${pt(s.p)} g de proteína.`};
/* a tela: uma linha por comida, com − e +, e a conta embaixo mudando na hora */
self.mostraPrato=o=>{
  const T={janta:"Sua janta",almoco:"Seu almoço",cafe:"Seu café da manhã",lanche:"Seu lanche"}[o.meal],a=dialog(T,""),lista=el("div","pratoM"),soma=el("div","card soma"),dica=el("p","note");
  const draw=()=>{const s=somaDe(o),R=o.alvo.r,sk=R.k-s.k,fp=R.p-s.p;
    lista.replaceChildren(...o.l.map(x=>{const n=x.i.n.split(/[,(]/)[0].trim(),r=el("div","pr"+(x.g?"":" fora")),md=x.g?medidaCasa(x.i,x.g,x.r.m):"",w=x.g?reweigh(x.i,x.g):null,v=(d,t,q)=>{const b=button(t,()=>{x.g=clamp(x.g+d*x.r.passo,0,2000);vib(8);draw()});b.setAttribute("aria-label",`${q} ${n}`);return b};r.append(el("span",null,`<span data-emoji>${foodIcon(x.i.n)}</span> ${esc(n)}<small>${x.g?`${md?`${md} (${pt(x.g)} g)`:`${pt(x.g)} g`}<br>${pt(w.k)} kcal · ${pt(w.p)} g prot`:"fica de fora hoje"}</small>`),v(-1,"−","Menos"),v(1,"+","Mais"));return r}));
    soma.innerHTML=`<b>${pt(s.k)} kcal · ${pt(s.p)} g de proteína</b><small>${sk<-20?`Passa ${pt(-sk)} kcal da meta de hoje`:`Cabe. ${sk>60?`Ainda sobram ${pt(sk)} kcal`:"Fecha as calorias do dia"}`}${fp>4?` e faltam ${pt(fp)} g de proteína`:" e a proteína do dia fecha"}.</small>`;
    const prot=o.l.some(x=>x.r.t==="prot"),verde=o.l.some(x=>x.r.t==="verde");dica.textContent=o.miss.length?`Não conheço: ${o.miss.join(", ")}. Diga de outro jeito que eu ponho.`:o.meal==="janta"&&fp>15?prot?"Com o que tem não dá para fechar a proteína. Um copo de leite, iogurte ou whey depois ajuda.":"Falta uma proteína nesse prato. Tem ovo, atum ou frango?":!verde&&s.k>400&&o.l.length>1?"Se tiver salada ou legumes, pode pôr à vontade.":"";dica.hidden=!dica.textContent;ok.disabled=!itensDe(o).length};
  const ok=button("Vou comer",()=>{const l=itensDe(o).filter(i=>i.k>0||i.g>0);$("dlg").close();addItems(l)},"primary wide");
  a.append(lista,soma,dica,ok,button("🎤 Tem mais uma coisa",()=>{$("dlg").close();pedeTem(o.meal,o.txt)},"wide"));draw();a.closeBtn?.()};
/* a última lista fica guardada por hoje: dá para dizer "tem arroz e ovo de janta" agora e "monta pra mim" depois */
const guardaTem=v=>pref("temHoje",JSON.stringify({d:todayK(),...v})),lembra=()=>{try{const v=JSON.parse(pref("temHoje")||"null");return v?.d===todayK()?v:null}catch{return null}};
const agora=()=>{const m=nowMin();return m<630?"cafe":m<900?"almoco":m<1050?"lanche":"janta"};
function monta_(txt,meal){const o=montaPrato(txt,meal);if(!o.l.length){toast(o.miss.length?`Não conheço ${o.miss.join(", ")}. Diga de outro jeito.`:"Me diga o que tem para comer.");return false}o.txt=txt;guardaTem({txt,meal});mostraPrato(o);const p=self.zecaVivo?.();p?.play?.("pensar",{quiet:1});self.zDiz?.(frasePrato(o));return true}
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
document.head.append(Object.assign(document.createElement("style"),{textContent:`.pratoM .pr{display:grid;grid-template-columns:1fr 46px 46px;gap:8px;align-items:center;padding:9px 0;border-bottom:1px solid var(--soft)}.pratoM .pr>span{min-width:0;font-weight:700}.pratoM small{display:block;font-weight:500;color:var(--muted)}.pratoM .pr button{min-height:44px;padding:0;font-size:22px}.pratoM .fora>span{opacity:.55}.temJ{display:grid;grid-template-columns:1.5fr 1fr;align-items:center}.temJ button{margin:0;width:100%}.temJ button:first-child{color:var(--brand);font-weight:800}#dlg .soma{margin:12px 0}#dlg .wide{width:100%;margin-top:8px}`}));
}
