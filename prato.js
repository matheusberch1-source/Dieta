/* ---------- comida que entende: corrigir falando, print de qualquer app, por quilo, troca parecida, sal e açúcar, café, janta ---------- */

/* ---- corrigir falando: "não, foram 2 ovos", "era macarrão, não arroz", "não comi o pão", "foi no almoço" ---- */
const NEGA=/^(?:(?:nao|na verdade|errado|errei|corrigindo|corrige|quer dizer|opa|ops)[,.!: ]+)+/,FOI=/^(?:(?:e|so|eu|foi|foram|era|eram|comi|tomei|bebi)\s+)+/;
const ultimos=(d=day(todayK()))=>{const l=d.items.filter(i=>itemTime(i));if(!l.length)return d.items.slice(-1);const m=Math.max(...l.map(itemTime));return l.filter(i=>m-itemTime(i)<4000)};
function leCorrecao(texto,itens,ult){
  const t=norm(texto).replace(/[.!?]+$/,"").trim();let m;
  if(m=t.match(/^nao (?:comi|tomei|bebi|teve|tinha) (?:o |a |os |as |mais )?(.+)$/)){if(/^(nada|muito|tudo|bem|direito|ainda)\b/.test(m[1]))return null;const it=findItem(itens,m[1]);return it?{op:"tira",it}:{op:"nada",nome:m[1]}}
  const nega=NEGA.test(t),c=t.replace(NEGA,"");if(!nega&&!/^(?:era|eram) (?!pra |para |uma vez|um dia|so )/.test(c)&&!/^(?:foi|era) (?:no|na) (?:cafe|almoco|lanche|jantar?)(?: da manha)?$/.test(c)&&!/^(?:foi|foram)\s.+[, ]+(?:e )?nao\s/.test(c))return null;
  if((m=c.match(/^(?:foi |era |e )?(?:no|na|do|da|pro|pra) (cafe da manha|cafe|almoco|lanche|janta|jantar)$/)))return{op:"hora",meal:{"cafe da manha":"cafe",cafe:"cafe",almoco:"almoco",lanche:"lanche",janta:"janta",jantar:"janta"}[m[1]]};
  if((m=c.match(/^(?:foi|foram|era|eram|comi|tomei)?\s*(.+?),?\s+(?:e )?nao (?:foi |era |o |a )?(.+)$/)))return troca_(m[2],m[1]);
  if((m=t.match(/^nao (?:foi|era|foram|eram) (?:o |a )?(.+?)[, ]+(?:foi|era|foram|eram|e sim|mas) (.+)$/)))return troca_(m[1],m[2]);
  const r=c.replace(FOI,"").trim();if(!r)return null;
  if((m=r.match(/^(\d+(?:[.,]\d+)?|[a-z]+)\s*(g|gramas?|ml)?$/))){const n=/^\d/.test(m[1])?+m[1].replace(",","."):NUMS[m[1]];if(n>0){const it=ult.at(-1);return it?m[2]?{op:"peso",it,g:n}:{op:"conta",it,n}:{op:"nada",nome:"nada"}}}
  const out=limpa(entende(r).out);if(!out.length)return{op:"nada",nome:r};
  const pares=out.map(o=>[o,mesmo(itens,o,out.length===1?r:o.n)]);if(pares.some(p=>p[1]))return{op:"pares",pares};
  return out.length===1&&ult.length===1?{op:"pares",pares:[[out[0],ult[0]]]}:{op:"pares",pares};
  function troca_(de,por){const it=findItem(itens,de.replace(/^(?:\d+|um|uma|dois|duas) /,""))||mesmo(itens,limpa(entende(de).out)[0]||{n:de},de),o=limpa(entende(por).out);if(!it||!o.length)return{op:"nada",nome:it?por:de};const pesou=/\d|\b(um|uma|dois|duas|meia|meio)\b/.test(por);return{op:"pares",pares:o.map((x,i)=>[!pesou&&!i&&it.g&&x.g?reweigh(x,it.g):x,i?null:it])}}
}
/* é a mesma comida: nome igual na tabela, ou a primeira palavra em comum */
function mesmo(itens,o,dito){const k=foodKey(o.n),w=k.split(" ")[0],d=norm(dito||"").split(/\W+/).filter(x=>x.length>2).map(x=>x.replace(/s$/,""));return itens.findLast(i=>foodKey(i.n)===k)||itens.findLast(i=>{const q=foodKey(i.n).split(" ")[0];return q===w||d.includes(q.replace(/s$/,""))})||null}
function corrigeFala(texto){
  const key=todayK(),d=day(key),ult=ultimos(d),r=leCorrecao(texto,d.items,ult);if(!r)return false;if(r.op==="nada"){msg(`Não achei “${r.nome}” no que você comeu hoje.`);return true}
  const back=JSON.parse(JSON.stringify(d.items)),undo=()=>{const y=day(key);y.items=back;save(key,y)},poe=(f,t)=>{const y=day(key);y.items=f(y.items);save(key,y);$("text").value="";hints();msg("Corrigido.");toast(t,undo);zecaVivo()?.play("joinha",{quiet:1})};
  const arr=(o,i)=>({...(i||{}),n:String(o.n).slice(0,80),g:Math.round(num(o.g)),k:Math.round(num(o.k)),p:r1(num(o.p)),c:r1(num(o.c)),l:r1(num(o.l)),...nut(o),id:i?.id||uid(),t:i?.t||Date.now(),meal:i?.meal||(MEALS[o.meal]?o.meal:$("meal").value)});
  if(r.op==="tira")poe(l=>l.filter(i=>i.id!==r.it.id),"Tirei: "+r.it.n);
  else if(r.op==="hora"){const q=new Set(ult.map(i=>i.id));poe(l=>l.map(i=>q.has(i.id)?{...i,meal:r.meal}:i),`Passei para ${refNome(r.meal)}`)}
  else if(r.op==="peso"||r.op==="conta"){let g=r.g;if(r.op==="conta"){const nome=r.it.n.replace(/\(.*?\)/g,"").split(",").slice(0,2).join(" ").trim(),u=entende("1 "+nome).out[0]?.g||UNITS[norm(nome).split(/\W/)[0].replace(/s$/,"")]?.[0];if(!u){msg("Não sei quanto pesa um. Diga em gramas.");return true}g=u*r.n}if(!r.it.g||g>5000){msg("Não entendi o peso.");return true}poe(l=>l.map(i=>i.id===r.it.id?reweigh(i,g):i),`${r.it.n.split(",")[0]}: agora ${Math.round(g)} g`)}
  else poe(l=>{let x=[...l];for(const[o,i]of r.pares)i?x=x.map(q=>q.id===i.id?arr(o,q):q):x.push(arr(o,ult.at(-1)&&{t:ult.at(-1).t,meal:ult.at(-1).meal}));return x},`Agora: ${r.pares.map(p=>`${p[0].n.split(",")[0]} (${Math.round(p[0].g)} g)`).join(", ")}`);
  return true;
}
/* ---- comida por quilo ---- */
const QUILO=/\b(por quilo|no quilo|a quilo|self ?-?service|balanca)\b/;
function leQuilo(texto){
  const t=norm(texto);if(!QUILO.test(t))return null;const m=t.match(/(\d+(?:[.,]\d+)?)\s*(kg|quilos?|g|gramas?)\b/),g=m?+m[1].replace(",",".")*(/^(kg|quilo)/.test(m[2])?1000:1):0,r=t.replace(m?.[0]||"\0"," ").replace(QUILO," ").replace(/\b(comi|almocei|jantei|peguei|prato|comida|restaurante|deu|pesou|de|do|no|na|com|tinha|foi)\b(?= |$)/g," ").replace(/[:.]/g," , ").replace(/\s+/g," ").trim();
  return{g:g>=80&&g<=3000?g:0,itens:/[a-z]{3}/.test(r)?limpa(entende(r).out):[]};
}
const NOPRATO=["Arroz","Feijão","Frango grelhado","Bife","Peixe grelhado","Linguiça","Macarrão","Batata frita","Purê de batata","Salada","Legumes","Farofa","Maionese","Ovo","Lasanha","Strogonoff"];
/* o peso da balança é exato; o quanto de cada um sai do pedaço que ele ocupa no prato */
const divideQuilo=(l,g)=>{const s=l.reduce((a,i)=>a+i.g0*i.q,0);return s?l.map(i=>{const x=i.g0*i.q*g/s;return{...reweigh(i.it,x),n:i.it.n}}):[]};
function quiloBox(o={}){
  const cfg=xt().quilo||{},l=(o.itens||[]).map(i=>({it:i,g0:i.g||100,q:1})),st={g:o.g||0,pr:o.pr||cfg.pr||0},box=folha("quilo_","Comida por quilo"),top=el("div","card quiloT"),res=el("div","card soma"),quem=el("div","card"),lista=el("div"),ch=el("div","chips"),meal=o.meal||$("meal").value;
  const campo=(t,v,f,s)=>{const b=el("label",null,t),i=el("input");i.type="number";i.min=0;i.step=s;i.inputMode="decimal";if(v)i.value=v;i.oninput=()=>{f(num(i.value));topo()};i.onfocus=()=>i.select();b.append(i);return b};
  const g2=el("div","grid2");g2.append(campo("Peso na balança (g)",st.g,v=>{st.g=v<10&&v>0?v*1000:v},"any"),campo("Preço do quilo (R$)",st.pr,v=>st.pr=v,".01"));top.append(g2);
  const topo=()=>{const d=divideQuilo(l,st.g),k=d.reduce((s,i)=>s+i.k,0),p=d.reduce((s,i)=>s+i.p,0);res.innerHTML=st.g&&d.length?`<b>${pt(k)} kcal · ${pt(p)} g prot</b>${st.pr?`<small>Prato: ${money(st.g/1000*st.pr)}</small>`:""}${sobraHtml(k,meal,o.day)}`:`<b>${st.g?"O que você pegou?":"Quanto deu na balança?"}</b><small>${st.g?"Toque no que está no prato.":"O número também sai no papelzinho."}</small>`;ok.disabled=!(st.g&&d.length);lista.querySelectorAll("[data-n]").forEach(b=>{const i=d[+b.dataset.n];b.textContent=i&&st.g?`${pt(i.g)} g · ${pt(i.k)} kcal`:""})};
  const poe=n=>{const it=limpa(entende(n).out)[0];if(!it)return toast(`Não achei “${n}”.`);const j=l.findIndex(i=>i.it.n===it.n);j>=0?l.splice(j,1):l.push({it,g0:it.g||100,q:1});draw()};
  const draw=()=>{lista.replaceChildren(...l.map((i,n)=>{const r=el("div","quiI",`<div class="cab"><b><span data-emoji>${foodIcon(i.it.n)}</span> ${esc(i.it.n.split(",")[0])}</b><small data-n="${n}"></small></div>`),f=el("div","fat");for(const[q,t]of[[.5,"Pouco"],[1,"Normal"],[2,"Bastante"]])f.append(button(t,()=>{i.q=q;draw()},i.q===q?"primary":""));const x=button("✕",()=>{l.splice(n,1);draw()});x.setAttribute("aria-label","Tirar "+i.it.n);f.append(x);r.append(f);return r}));
    const tem=new Set(l.map(i=>i.it.n));ch.replaceChildren(...NOPRATO.filter(n=>!tem.has(nomeQ(n))).map(n=>button(n,()=>poe(n))),button("➕ Outro",()=>form("O que mais?",[["n","Comida","text"]],v=>poe(v.n))));topo()};
  const ok=button("Vou comer",()=>{const d=divideQuilo(l,st.g).map(i=>({...i,meal}));if(st.pr)saveXt(x=>{x.quilo={pr:st.pr}});closeLayer(box);addItems(d,o.day);if(st.pr&&!o.day)self.onOrder?.(st.g/1000*st.pr,"Restaurante por quilo")},"primary wide");
  quem.append(el("h2",null,"No prato"),lista,ch);box.append(res,top,quem,ok);draw();return box;
}
const nomeQ=n=>(nomeQ.m??={})[n]??=limpa(entende(n).out)[0]?.n;

/* ---- o campo e o microfone de sempre entendem tudo isso ---- */
const entendePrato=understand;understand=async(text,q)=>{
  if(ready&&!q&&!busy&&String(text||"").trim()){if(day(todayK()).items.length&&corrigeFala(text))return"ok";const z=leQuilo(text);if(z){$("text").value="";hints();msg("");quiloBox(z);return"ok"}}
  return entendePrato(text,q)};
const conversaPrato=self.conversa;self.conversa=async t=>{if(ready&&day(todayK()).items.length&&/^(nao|na verdade|errei)\b[ ,]/.test(norm(t||""))&&corrigeFala(t))return self.zDiz("Aha! Já corrigi.");return conversaPrato(t)};

/* ---- print de qualquer app, e a foto que faz uma pergunta só ---- */
const promptPrato=self.promptFoto;self.promptFoto=()=>promptPrato()
  .replace("(iFood, Rappi, WhatsApp)","(iFood, 99Food, Rappi, Keeta, aiqfome, Zé Delivery, app próprio de restaurante, conversa de WhatsApp, cardápio com itens no carrinho, comanda, cupom ou nota fiscal de restaurante e papel de comida por quilo)")
  .replace("Pesos usuais de referência",`7) Em conversa de WhatsApp vale só o pedido final confirmado; ignore o que foi cancelado, trocado ou só perguntado. 8) Em nota ou cupom, cada linha tem código, nome, quantidade, unidade e preço: use nome e quantidade e ignore código, CNPJ, imposto, serviço e couvert artístico. 9) Nomes cortados ou abreviados ("X-SAL BAC", "REF LT") devem ser entendidos. 10) Em papel de comida por quilo, "tipo" é "quilo" e "balanca" é o peso líquido em gramas; em "itens" ponha o que der para ver, ou deixe vazio.
Se UMA dúvida mudar as calorias de um item em mais de 15% (frito ou grelhado, com ou sem açúcar, integral ou desnatado, tamanho), preencha "duvida" com uma pergunta de até 6 palavras e 2 ou 3 opções, cada uma com os valores POR UNIDADE daquele item. Se o print já responde ou não há dúvida importante, use null.
Pesos usuais de referência`)
  .replace('{"tipo":"pedido","balanca":0,','{"tipo":"pedido","app":"nome do app ou nota","loja":"nome do restaurante, se aparecer","precoQuilo":0,"duvida":{"item":posição na lista começando em 0,"pergunta":"Frito ou grelhado?","opcoes":[{"t":"Grelhado","g":0,"k":0,"p":0,"c":0,"l":0}]},"balanca":0,');
function duvidaDe(r,list){
  const d=r?.duvida,i=list[d?.item];if(!d||!i||!d.pergunta||!Array.isArray(d.opcoes))return null;const ops=d.opcoes.filter(o=>o&&o.t&&num(o.k)>=0&&(num(o.k)||i.k<60)&&num(o.k)<=Math.max(i.k,60)*4).slice(0,3).map(o=>({...sane({g:num(o.g)||i.g,k:num(o.k),p:num(o.p),c:num(o.c),l:num(o.l)}),t:String(o.t).slice(0,28)}));
  if(ops.length<2||i.sei)return null;const k=ops.map(o=>o.k);return Math.max(...k)-Math.min(...k)>=Math.max(20,i.k*.12)?{i,p:String(d.pergunta).slice(0,60),ops}:null;
}
const escolhePrato=choose;choose=(list,paid,q0)=>{
  const r=ultimaFoto,segue=()=>{ultimaFoto=r;escolhePrato(list,paid,q0);const l=[r?.app,r?.loja].filter(x=>x&&typeof x==="string"&&!/^nome d/.test(x)).map(x=>x.slice(0,30)).join(" · ");if(l&&$("dlg").open&&$("verdict"))$("dlg").querySelector("h2").after(el("p","note deQual",esc(l)))},d=duvidaDe(r,list);
  if(!d)return segue();
  const a=dialog(esc(d.p),`<p class="note" style="margin-top:0"><span data-emoji>${foodIcon(d.i.n)}</span> ${esc(d.i.n)}</p>`);for(const o of d.ops)a.append(button(`${esc(o.t)}<small>${pt(o.k)} kcal · ${pt(o.p)} g prot</small>`,()=>{const{t,...v}=o;Object.assign(d.i,v,{n:d.i.n.toLowerCase().includes(t.toLowerCase())?d.i.n:`${d.i.n}, ${t.toLowerCase()}`});$("dlg").close();segue()},"plan"));a.append(button("Não sei",()=>{$("dlg").close();segue()},"link"));
};
/* papel de comida por quilo pode vir sem nenhum item */
const lerPrato=lerImagem;lerImagem=async f=>{const r=await lerPrato(f);if(r&&(r.tipo==="quilo"||leCupomQuilo(r.texto))){const z=leCupomQuilo(r.texto)||{},g=num(r.balanca)||z.g||0;if(g>=80&&g<=3000){const itens=photoItems(r).map(i=>reweigh({...i,g:i.g*i.q||100,k:i.k*i.q,p:i.p*i.q,c:i.c*i.q,l:i.l*i.q,...nut(i,i.q)},i.g*i.q||100)).filter(i=>!QUILO.test(norm(i.n)));setTimeout(()=>{msg("");quiloBox({g,pr:num(r.precoQuilo)||z.pr||0,itens})},0);return{total:0,itens:[],quilo:1}}}return r};
function leCupomQuilo(t){const s=norm(t||"").replace(/(\d)[,.](\d)/g,"$1.$2");const m=s.match(/(\d\.\d{3})\s*kg?\s*(?:x|\*)\s*(?:r\$ ?)?(\d+(?:\.\d+)?)/)||/\b(self ?service|por quilo|refeicao kg|buffet)\b/.test(s)&&s.match(/(\d\.\d{3})\s*kg/);return m?{g:Math.round(m[1]*1000),pr:num(m[2])}:null}

/* ---- troca parecida: mesma função no prato, com menos calorias ou mais proteína ---- */
const FAMILIA=[["proteina",/\b(frango|sobrecoxa|coxa|patinho|carne|bife|alcatra|contra.?file|picanha|acem|file|tilapia|peixe|salmao|atum|sardinha|ovos?|porco|lombo|pernil|linguica|hamburguer|salsicha|costela|cupim|almondega|peru|camarao)\b/,["Frango grelhado","Patinho grelhado","Tilápia grelhada","Ovo cozido","Lombo de porco assado","Atum em água","Alcatra grelhada"]],
  ["carbo",/\b(arroz|macarrao|espaguete|batata|mandioca|aipim|pure|cuscuz|nhoque|farofa|lasanha|inhame|quinoa|milho|polenta)\b/,["Arroz integral","Batata cozida","Batata doce cozida","Mandioca cozida","Macarrão","Cuscuz","Arroz"]],
  ["pao",/\b(pao|tapioca|torrada|bisnaguinha|croissant|biscoito|bolacha)\b/,["Pão integral","Tapioca","Cuscuz","Pão francês"]],["feijao",/\b(feijao|lentilha|grao de bico|ervilha|feijoada)\b/,["Feijão","Lentilha","Grão de bico","Ervilha"]],
  ["bebida",/\b(refri\w*|coca|guarana|suco|cerveja|energetico|cha gelado|limonada)\b/,["Refrigerante zero","Suco de limão sem açúcar","Água de coco","Suco de laranja"]],["doce",/\b(chocolate|sorvete|bolo|brigadeiro|pudim|doce|acai|bombom|sobremesa|torta|leite condensado|goiabada)\b/,["Banana","Morango","Iogurte natural","Gelatina zero","Maçã"]],
  ["leite",/\b(leite|iogurte|queijo|requeijao|mucarela|cottage|ricota|coalhada)\b/,["Iogurte natural desnatado","Queijo cottage","Leite desnatado","Queijo minas","Ricota"]],["fruta",/\b(banana|maca|laranja|mamao|manga|uva|melancia|melao|abacaxi|morango|pera|abacate|goiaba|kiwi)\b/,["Morango","Melancia","Mamão","Maçã","Laranja","Banana"]]];
const COMPOSTO=/\b(pizza|x|lanche|sanduiche|esfiha|pastel|coxinha|lasanha|combo|burger|cheeseburger|marmita|hot ?dog|cachorro|empada|torta de|risoto|yakisoba|escondidinho|sushi|nuggets?)\b/;
function trocas(it){
  const nome=norm(it.n),f=FAMILIA.find(x=>x[1].test(nome));if(!f||!it.g||!it.k||COMPOSTO.test(nome))return[];const o=[],visto=new Set([foodKey(it.n)]),eu=comeMuito(),dens=it.k/it.g;
  for(const n of f[2]){const x=limpa(entende(n).out)[0];if(!x?.g||visto.has(foodKey(x.n))||self.naoQuer?.(x.n))continue;visto.add(foodKey(x.n));if(f[0]!=="bebida"&&norm(x.n).split(/\W/)[0]===nome.split(/\W/)[0]&&Math.abs(x.k/x.g-dens)<dens*.1)continue;
    /* proteína se troca por proteína; arroz, pão e feijão pelo mesmo peso; o resto pela porção comum. Nunca passa das calorias */
    const pu=x.p/x.g,g=f[0]==="proteina"&&pu>.08&&it.p?clamp(it.p/pu,60,350):Math.min(/carbo|pao|feijao/.test(f[0])?it.g:f[0]==="bebida"?it.g:x.g,x.k?it.k/(x.k/x.g):x.g),y=reweigh(x,Math.max(20,Math.round(g/5)*5));o.push({...y,dk:Math.round(y.k-it.k),dp:Math.round(y.p-it.p),eu:eu.has(norm(y.n).split(/[ ,]/)[0].slice(0,5))})}
  return o.filter(x=>x.dk<=it.k*.05).sort((a,b)=>(a.dk-a.dp*6-(a.eu?25:0))-(b.dk-b.dp*6-(b.eu?25:0))).slice(0,4);
}
const difTroca=x=>[x.dk<=-5?`${pt(-x.dk)} kcal a menos`:"mesmas calorias",x.dp>=2?`${x.dp} g de proteína a mais`:""].filter(Boolean).join(" · ");
function trocaBox(key,it){
  const l=trocas(it);if(!l.length)return toast("Não achei uma troca parecida para esse.");const a=dialog("Troca parecida",`<p class="note" style="margin-top:0">No lugar de ${esc(it.n.split(",")[0].toLowerCase())}, ${it.g} g</p>`);
  for(const x of l)a.append(button(`<span data-emoji>${foodIcon(x.n)}</span> ${esc(x.n.split(",").slice(0,2).join(","))}, ${x.g} g<small>${difTroca(x)}${x.eu?" · você já come":""}</small>`,()=>{$("dlg").close();const d=day(key),i=d.items.findIndex(q=>q.id===it.id);if(i<0)return;const was=d.items[i],{dk,dp,eu,...v}=x;d.items[i]={...was,...Object.fromEntries(NUT.map(n=>[n,undefined])),...v,id:was.id,t:was.t,meal:was.meal};for(const n of NUT)if(d.items[i][n]==null)delete d.items[i][n];save(key,d);toast(`Troquei por ${x.n.split(",")[0].toLowerCase()}`,()=>{const y=day(key);y.items=y.items.map(q=>q.id===was.id?was:q);save(key,y)})},"plan"));a.closeBtn();
}
const editaPrato=edit;edit=function(key,it){editaPrato(key,it);if(trocas(it).length)$("dlg").querySelector("form .grid2").before(button("🔄 Troca parecida",()=>{$("dlg").close();trocaBox(key,it)},"wide"))};
const LUGARDE=/(?:no lugar d[aeo]s?|em vez d[aeo]s?|troca(?: parecida)? (?:para|pra|d[aeo]s?|pel[ao])|substitu\w+ (?:o|a|do|da)) (?:meu |minha )?(.+?)\??$/;
const falaPrato=zecaResponde;zecaResponde=async t=>{
  const n=norm(t||"").trim(),m=n.match(LUGARDE);if(m){const it=findItem(day(todayK()).items,m[1])||limpa(entende(m[1]).out)[0],l=it&&trocas(it);if(l?.length)return{say:`No lugar de ${it.n.split(",")[0].toLowerCase()}: ${l.slice(0,3).map(x=>`${x.n.split(",")[0].toLowerCase()} (${x.g} g, ${difTroca(x)})`).join("; ")}.`,items:[]}}
  if(/\b(sal|sodio)\b/.test(n)&&/\b(quanto|como|passei|muito)\b/.test(n)||/\bacucar\b/.test(n)&&/\b(quanto|como|passei)\b/.test(n)){const s=salDia();return{say:s.na==null&&s.su==null?"Ainda não tenho dados de sal e açúcar de hoje.":`Hoje: ${s.na==null?"sal sem dado":`${pt(s.na/400*1)} g de sal, de até 5 g`}, e ${s.su==null?"açúcar sem dado":`${pt(s.su)} g de açúcar adicionado, de até ${s.lsu} g`}.`,items:[]}}
  if(/\bcafe\b/.test(n)&&/\b(ate que horas|ainda posso|posso tomar|ultimo|limite)\b/.test(n)){const c=caffeine();return{say:nowMin()<=c.late?`Pode, até ${c.stop}. Depois disso atrapalha dormir às ${c.bed}.`:`Melhor não: seu limite foi ${c.stop}. Vai de descafeinado ou chá de camomila.`,items:[]}}
  return falaPrato(t)};

/* ---- sal e açúcar: só aparece quando exagera ---- */
function salDia(k=todayK()){const l=day(k).items,s=f=>l.some(i=>i[f]!=null)?l.reduce((a,i)=>a+num(i[f]),0):null,pior=f=>[...l].sort((a,b)=>num(b[f])-num(a[f]))[0];return{na:s("na"),su:s("su"),lna:2000,lsu:Math.round(goals(k).k*.1/4),pna:pior("na"),psu:pior("su")}}
function salCard(){
  let c=$("salBox");if(!c){c=el("div","card");c.id="salBox";$("meters").after(c)}const s=salDia(),a=s.na>s.lna*1.15,b=s.su>s.lsu*1.15,k=todayK()+(a?"s":"")+(b?"a":"");c.hidden=!(a||b)||pref("sal")===k;if(c.hidden)return;
  const q=(t,v,m,u,p,dica)=>`<p style="margin:0 0 8px"><b>${t}: ${v} ${u}</b>, e o limite é ${m} ${u}. O que mais pesou foi ${esc(p.n.split(/[,(]/)[0].trim().toLowerCase())}. ${dica}</p>`;
  c.innerHTML=`<h2>🧂 ${a&&b?"Sal e açúcar passaram":a?"Muito sal hoje":"Muito açúcar hoje"}</h2>${a?q("Sal",r1(s.na/400).toString().replace(".",","),5,"g",s.pna,"Beba mais água e deixe molho e embutido para outro dia."):""}${b?q("Açúcar",pt(s.su),s.lsu,"g",s.psu,"Se bater vontade de doce, vá de fruta."):""}`;c.append(button("Entendi",()=>{pref("sal",k);c.hidden=true}));
}

/* ---- café: conta sozinho o que foi registrado e usa a sua hora de dormir de verdade ---- */
const camaReal=()=>{const l=Object.entries(xt().noite||{}).filter(([k,n])=>k>dayAt(-15)&&n?.de).map(([,n])=>{const d=new Date(n.de),m=d.getHours()*60+d.getMinutes();return m<720?m+1440:m}).filter(m=>m>1140&&m<1680);return l.length>=4?Math.round(median(l)/5)*5:bedMin()};
const CAFEINA=[[/pre.?treino/,i=>200],[/espresso|expresso/,i=>i.g*1.6],[/descafeinado|cafe da manha|sem cafeina/,()=>0],[/cappuccino|capuccino/,i=>i.g*.3],[/\bcafe\b/,i=>i.g*(/leite|pingado/.test(norm(i.n))?.2:.5)],[/energetico|red bull|monster/,i=>i.g*.32],[/\bcoca\b|\bcola\b|pepsi|^refrigerante/,i=>i.g*.1],[/\bcha (preto|mate|verde)\b|\bmate\b/,i=>i.g*.15]];
const cafDe=i=>{const n=norm(i.n),f=CAFEINA.find(x=>x[0].test(n));return f?Math.min(400,Math.round(f[1](i))):0};
caffeine=function(){
  const x=xt(),mao=x.cafe?.[todayK()]||[],b=camaReal(),list=[...mao];for(const i of day(todayK()).items){const mg=cafDe(i),w=itemTime(i);if(mg<15||!w)continue;const d=new Date(w),t=d.getHours()*60+d.getMinutes();if(!mao.some(c=>Math.abs(c.t-t)<25))list.push({t,mg,n:i.n,auto:1})}
  list.sort((a,b)=>a.t-b.t);return{list,bed:hm(b),sum:list.reduce((s,c)=>s+c.mg,0),night:Math.round(caffLeft(list,b)),stop:hm(b-480),late:b-480};
};
const suplPrato=suplCard;suplCard=function(box){suplPrato(box);if(!(xt().cafe?.[todayK()]||[]).length)[...box.querySelectorAll("button")].find(b=>/Tirar o último café/.test(b.textContent))?.remove()};
const poePrato=addItems;addItems=function(list,key=todayK()){poePrato(list,key);if(key!==todayK()||!list.some(i=>cafDe(i)>=15))return;const c=caffeine();if(nowMin()>c.late)toast(`☕ É tarde para cafeína: às ${c.bed} ainda terá uns ${c.night} mg no corpo.`)};
const tomaCafeTarde=()=>{let n=0;for(let i=1;i<=14;i++){const k=dayAt(-i);if((xt().cafe?.[k]||[]).some(c=>c.t>=720)||day(k).items.some(q=>cafDe(q)>=30&&itemTime(q)&&new Date(itemTime(q)).getHours()>=12))n++}return n>=3};

/* ---- janta mais cedo ---- */
function jantaHora(){
  const l=[];for(let i=1;i<=21;i++){const t=day(dayAt(-i)).items.filter(q=>q.meal==="janta"&&itemTime(q)&&iso(new Date(itemTime(q)))===dayAt(-i)).map(q=>{const d=new Date(itemTime(q));return d.getHours()*60+d.getMinutes()}).filter(m=>m>=1020);if(t.length)l.push(Math.min(...t))}
  if(l.length<5)return null;const m=median(l),b=camaReal(),gap=b-m;return{m,b,gap,alvo:gap<150?Math.max(1080,Math.round(Math.max(m-20,b-180)/5)*5):null};
}
const jantaFrase=j=>`Você janta perto das ${hm(j.m)}, ${hText(Math.max(0,j.gap)/60)} antes de dormir. Tente às ${hm(j.alvo)} hoje: o sono fica melhor.`;
const slotsPrato=planSlots;planSlots=function(){const r=slotsPrato(),j=jantaHora(),e=r.s.find(q=>q.id==="janta");if(e&&j?.alvo){e.t=Math.min(e.t,j.alvo-10);e.txt=`Bora jantar até ${hm(j.alvo)}? Comer mais cedo ajuda o sono.`;if(e.hoje)e.hoje=`${e.txt} ${e.hoje.match(/Cabem .*/)?.[0]||""}`.trim()}return r};
const maisPrato=self.moreSlots;self.moreSlots=()=>{const s=maisPrato();if(tomaCafeTarde()){const c=caffeine();if(c.late>690)s.push({id:"cafe2",t:c.late-25,txt:`Último café até ${c.stop}, para dormir bem às ${c.bed} ☕`})}return s};
const topicsPrato=topics;topics=s=>{const t=topicsPrato(s),m=nowMin(),j=m>=1020&&m<1260&&!day(todayK()).items.some(i=>i.meal==="janta")?jantaHora():null;if(j?.alvo&&m<j.alvo)t.push({id:"cedo",peso:44,say:[jantaFrase(j)]});return t};

/* ---- quanto falta na janta: três opções com o que você já come ---- */
function jantas(rest=left()){
  if(rest.k<200)return[];const g=new Map();for(let i=1;i<=75;i++){const its=day(dayAt(-i)).items;for(const m of["janta","almoco"]){const l=its.filter(q=>q.meal===m&&q.g>0&&q.k>0);if(!l.length||l.length>7||l.some(q=>self.naoQuer?.(q.n)))continue;const k=l.map(q=>foodKey(q.n)).sort().join("|"),o=g.get(k);o?o.n++:g.set(k,{l,n:1,m})}}
  const fit=(l,n)=>{const k0=l.reduce((s,q)=>s+q.k,0),p0=l.reduce((s,q)=>s+q.p,0);let b=null;for(const f of[.5,.6,.75,.9,1,1.15,1.3,1.4]){const k=k0*f,p=p0*f;if(k>rest.k*1.03||k<180)continue;const v=(rest.k-k)/rest.k*.7+Math.max(0,rest.p-p)/Math.max(rest.p,20)-Math.min(.25,n*.03)+Math.abs(f-1)*.1;if(!b||v<b.v)b={v,f,k,p}}return b&&{...b,l:l.map(q=>{const{id,t,meal,...x}=reweigh(q,Math.max(5,Math.round(q.g*b.f/5)*5));return{...x,meal:"janta"}})}};
  const o=[...g.values()].map(x=>fit(x.l,x.n)).filter(Boolean);for(const d of rankDishes("janta",rest))o.push({nome:d.n,v:1.1+d.bad*.2,k:d.k,p:d.p,l:d.it.map(q=>({...q,meal:"janta"})),novo:1});
  o.sort((a,b)=>a.v-b.v);const s=[],cab=x=>x.l.map(q=>foodKey(q.n)).sort((a,b)=>a<b?-1:1).join("|"),visto=new Set();for(const x of o){const k=cab(x);if(visto.has(k))continue;visto.add(k);s.push(x);if(s.length===3)break}return s;
}
function jantaCard(){
  let c=$("jantaBox");if(!c){c=el("div","card");c.id="jantaBox";$("meters").after(c)}const d=day(todayK()),m=nowMin(),on=m>=990&&m<1410&&d.items.length&&!d.items.some(i=>i.meal==="janta")&&pref("jantaX")!==todayK(),r=on?left():null,l=on?jantas(r):[];c.hidden=!l.length;if(c.hidden)return;
  const falta=Math.max(0,Math.round(r.p));c.innerHTML=`<h2>🍽️ Para fechar na janta</h2><p class="note" style="margin:0 0 6px;text-align:left">Cabem ${pt(r.k)} kcal${falta?` e faltam ${falta} g de proteína`:", e a proteína já fechou"}</p>`;
  const seg=self.maisSegura?.(l.map(x=>x.l))??-1;for(const[n,x]of l.entries())c.append(button(`${esc(x.l.map(q=>`${q.n.split(/[,(]/)[0].trim()} ${q.g} g`).join(", "))}<small>${pt(x.k)} kcal · ${pt(x.p)} g prot${falta?x.p>=falta*.95?" · fecha a proteína":` · ficam faltando ${pt(falta-x.p)} g`:""}</small>${n===seg?'<small class="segura">Segura mais a fome</small>':""}`,()=>x.nome&&self.receitaBox?receitaBox(x.nome,x.l):confirmItems(x.l),"plan jantaO"));
  c.append(button("Hoje não",()=>{pref("jantaX",todayK());c.hidden=true},"link"));if($("restoBox"))$("restoBox").hidden=true;
}
const renderPrato=self.renderIdeias;self.renderIdeias=()=>{renderPrato();if(!ready||!$("meters"))return;salCard();jantaCard()};
const readyPrato=self.afterReady;self.afterReady=()=>{readyPrato();const g=document.querySelector(".ideias4");if(g&&!g.querySelector(".quiloB"))g.querySelector(".marmita")?.after(button("⚖️ Comida por quilo",()=>quiloBox(),"quiloB"))};
const noitePrato=nightBox;nightBox=function(...a){const r=noitePrato(...a),j=jantaHora(),o=[...document.querySelectorAll(".jogao")].at(-1);if(j?.alvo&&o)o.append(el("div","card",`<h2>🍽️ Janta mais cedo</h2><p style="margin:0">${jantaFrase(j)}</p>`));return r};
(()=>{const css=document.createElement("style");css.textContent=`.jantaO{width:100%;text-align:left;margin-top:8px}.jantaO small{display:block;margin-top:3px}#jantaBox .link{margin:6px auto 0;display:block}.quiI{padding:10px 0;border-top:1px solid var(--line)}.quiI:first-child{border:0}.quiI .cab{display:flex;justify-content:space-between;gap:8px;align-items:baseline;margin-bottom:8px}.quiI small{color:var(--muted)}.quiI .fat{display:grid;grid-template-columns:1fr 1fr 1fr 46px;gap:6px}.quiI .fat button{padding:10px 4px;font-size:14px}#quilo_ .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#quilo_ .chips button{width:auto;padding:9px 14px;border-radius:99px;font-size:14px}#quilo_ .soma b,#quilo_ .soma small{display:block}#quilo_ .soma b{font-size:22px}.deQual{margin:-4px 0 6px}`;document.head.append(css)})();
