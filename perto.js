/* ---------- tudo à mão: Hoje enxuto, abertura na hora, telas que deslizam, céu da estação, achar tudo, letra, botão do dedão e os avisos novos ---------- */
const apk37=()=>!!self.Android?.said;

/* ---- Hoje num olhar: em cima só o que importa agora; o resto abre em um toque ---- */
const AGORA=["treinoHoje","salBox","restoBox","feastBox","resumoBox","compBox"],SEMPRE=["tourBox","calmBox","streak","cartaBox_","temBox","reg","file","queueBox","kcalN","meters","ideiaC","water","jejumC","cre","ferrBox","maisOlhar"];
let olharAberto=false,jantaTudo=false;
const temAlgo=n=>n&&!n.hidden&&n.childNodes.length>0;
function olhar(){
  const v=$("v-hoje");if(!v||!ready)return;const liga=pref("olhar")!=="0";let b=$("maisOlhar");
  if(!liga){v.classList.remove("olhar");b?.remove();for(const c of v.children)c.classList.remove("guarda");return}
  if(!b){b=button("",()=>{olharAberto=!olharAberto;olhar();if(!olharAberto)scrollTo({top:0,behavior:calm()?"auto":"smooth"})},"wide");b.id="maisOlhar";v.append(b)}
  const um=AGORA.map(i=>$(i)).find(n=>n?.parentNode===v&&temAlgo(n));let n=0;
  for(const c of v.children){const g=!SEMPRE.includes(c.id)&&c!==um;if(c.classList.contains("guarda")!==g)c.classList.toggle("guarda",g);if(g&&temAlgo(c))n++}
  v.classList.toggle("olhar",!olharAberto);b.hidden=!n;const t=olharAberto?"Mostrar só o que importa":"Ver o resto do dia";if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=`${t}<i aria-hidden="true"></i>`;b.setAttribute("aria-expanded",olharAberto)}
  b.style.order=950;const j=$("jantaBox"),jl=j?[...j.querySelectorAll(".jantaO")]:[];if(jl.length>1&&!j.querySelector(".outras")){const o=button("Outras ideias",()=>{jantaTudo=true;olhar()},"link outras");jl.at(-1).after(o)}j?.classList.toggle("umaSo",!olharAberto&&!jantaTudo);
}
const ordenaPerto=ordena;ordena=()=>{ordenaPerto();olhar()};

/* ---- abre na hora: a última tela aparece enquanto o app acorda. Só a aba Hoje, só do dia, sem dinheiro ---- */
const CAPA="zeca-capa";
function guardaCapa(){
  try{
    if(self.Android?.runEasy)return void localStorage.removeItem(CAPA); // a abertura do celular já cobre
    if(!ready||tabNow()!==0||scrollY>40||document.querySelector("body>.jogao,body>.rx-tela,#party,#tour")||$("dlg").open)return;
    const c=node(`<div>${$("top").outerHTML}${$("v-hoje").outerHTML}</div>`);c.querySelectorAll(".pet,script,#maisHoje,#comiBox,.guarda,#papo,[hidden]:not(.view)").forEach(n=>n.remove());for(const i of c.querySelectorAll("input"))i.removeAttribute("value");
    const h=c.innerHTML;if(/R\$/.test(c.textContent)||h.length>9e4)return void localStorage.removeItem(CAPA);
    const s=getComputedStyle(document.documentElement),vars=["--bg","--card","--soft","--line","--fg","--muted","--brand","--ink","--kcal","--blue","--orange","--leaf","--glow"].map(k=>`${k}:${s.getPropertyValue(k)}`).join(";");
    localStorage.setItem(CAPA,JSON.stringify({d:todayK(),h,nav:$("nav").innerHTML,vars,tema:document.documentElement.dataset.theme||"",css:[...document.querySelectorAll("head style")].slice(1).map(q=>q.textContent).join("\n")}));
  }catch{/* sem espaço: só perde a abertura rápida */}
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)guardaCapa()});
/* ao abrir, o que é de outra aba espera a aba ser aberta */
let abrindo=true;const evoPerto=evoCard;evoCard=()=>{if(abrindo&&$("v-hist").hidden)return;evoPerto()};

/* ---- telas que deslizam: crescem de onde a pessoa tocou e a de trás volta suave ---- */
let toqueEm=null;
document.addEventListener("click",e=>{const n=e.target.closest?.("button,summary,.card,.item,a");if(!n){toqueEm=null;return}const r=n.getBoundingClientRect();toqueEm={r:[r.top,innerWidth-r.right,innerHeight-r.bottom,r.left],at:performance.now()}},true);
const camadaPerto=fullLayer;fullLayer=function(id,t){
  const o=camadaPerto(id,t);if(calm()||!o.animate)return o;const q=toqueEm&&performance.now()-toqueEm.at<900?toqueEm.r.map(v=>Math.max(0,Math.round(v))):null;
  o.animate(q?[{clipPath:`inset(${q.map(v=>v+"px").join(" ")} round 22px)`,opacity:.5},{opacity:1,offset:.35},{clipPath:"inset(0px 0px 0px 0px round 0px)",opacity:1}]:[{transform:"translateY(26px)",opacity:0},{transform:"none",opacity:1}],{duration:q?340:240,easing:"cubic-bezier(.22,.9,.24,1)"});return o;
};
const fechaPerto=closeLayer;closeLayer=function(n){const cheia=n?.classList?.contains("jogao")&&n.isConnected;fechaPerto(n);if(cheia&&!calm()&&!document.querySelector("body>.jogao,body>.rx-tela"))document.querySelector("main").animate([{opacity:.35,scale:".975"},{opacity:1,scale:"1"}],{duration:240,easing:"cubic-bezier(.22,.9,.24,1)"})};

/* ---- cores da estação: o céu anda minuto a minuto, com o nascer e o pôr do sol da época e o tempo de verdade ---- */
function solDe(d=new Date()){
  const la=clamp(xt().cidade?.a??-20,-60,60)*Math.PI/180,n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),dec=-.4093*Math.cos(2*Math.PI*(n+10)/365),h=Math.acos(clamp(-Math.tan(la)*Math.tan(dec),-1,1))*12/Math.PI;
  return{nasce:Math.round(735-h*60),poe:Math.round(735+h*60)};
}
function estacao(d=new Date()){const m=(d.getMonth()+1)*100+d.getDate(),i=m>=1221||m<320?0:m<621?1:m<922?2:3;return["verao","outono","inverno","primavera"][(xt().cidade?.a??-20)>0?(i+2)%4:i]}
const CEU_H=[[-90,"#0f1740","#c3cef8"],[-35,"#33305f","#d9d2f6"],[5,"#7a4660","#ffd3bd"],[70,"#2f6578","#cdeaf0"]],CEU_M=["#17636f","#aee6f5"],TOM={verao:["#0f7f93","#8fe0f7"],outono:["#8a5a2c","#ffd59a"],inverno:["#4a6a86","#cfe0ee"],primavera:["#3f7d55","#c9f0c4"]},NUV={nuvem:["#46525a","#d5dde0",.45],chuva:["#28384a","#b9c8d4",.68],neve:["#6d7f92","#e8f0f6",.55]};
const rgbDe=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mistura=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f);
function corCeu(m=nowMin(),claro=false,tempo=null,d=new Date()){
  const{nasce,poe}=solDe(d),i=claro?2:1,k=claro?1:0,e=estacao(d),dia=mistura(rgbDe(CEU_M[k]),rgbDe(TOM[e][k]),.42),l=[...CEU_H.map(q=>[nasce+q[0],rgbDe(q[i])]),[nasce+150,dia],[poe-150,dia],...[...CEU_H].reverse().map(q=>[poe-q[0],q[0]===5?rgbDe(claro?"#ffc09a":"#85403c"):rgbDe(q[i])])];
  let c=l[0][1];if(m>=l.at(-1)[0])c=l.at(-1)[1];else for(let n=1;n<l.length;n++)if(m>=l[n-1][0]&&m<l[n][0]){c=mistura(l[n-1][1],l[n][1],(m-l[n-1][0])/(l[n][0]-l[n-1][0]));break}
  const w=NUV[tempo];if(w)c=mistura(c,rgbDe(w[k]),w[2]*(m<nasce-60||m>poe+60?.45:1));return`rgb(${c.map(Math.round).join()})`;
}
try{CSS.registerProperty({name:"--ceu",syntax:"<color>",inherits:false,initialValue:"rgba(0,0,0,0)"})}catch{/* já existe, ou o navegador é antigo: a cor troca direto */}
self.ceuAgora=()=>{const m=nowMin(),{nasce,poe}=solDe();return m<nasce-40||m>=poe+45?"noite":m<nasce+80?"aurora":m<poe-70?"dia":"tarde"};
const ceuPerto=self.ceu;self.ceu=()=>{
  ceuPerto();const c=$("ceu");if(!c||c.classList.contains("cena")){c?.style.removeProperty("--ceu");return}
  const w=xt().clima?.d===todayK()?xt().clima.c:null,cor=corCeu(nowMin(),document.documentElement.dataset.theme==="light",w);if(c.style.getPropertyValue("--ceu")!==cor)c.style.setProperty("--ceu",cor);if(!c.style.background.includes("--ceu"))c.style.background="linear-gradient(var(--ceu),transparent)";
};
setInterval(()=>{if(ready&&!document.hidden)ceu()},60000);

const pt1=v=>String(v).replace(".",",");
/* ---- achar tudo: uma busca só ---- */
const SINON={agua:"água beber copo",sono:"dormir noite cama",investimentos:"cofrinho caixinha poupança rendendo guardado",cartoes:"cartão limite fatura crédito",avisos:"notificação lembrete alarme despertador creatina suplemento",aparencia:"tema cor claro escuro som vibração letra tamanho trava digital",backup:"salvar cópia restaurar",metas:"calorias proteína objetivo peso altura",leitura:"gemini chave foto print",compras:"mercado lista",atualizar:"versão novidade",conquistas:"medalha"};
const LUGARES=[["fin","Cartões e fatura","cartoes",""],["fin","Investimentos","investimentos","Investimentos"],["fin","Contas e assinaturas","","Contas e assinaturas"],["fin","Entrou e saiu","","Entrou e saiu"],["fin","Saldo e bancos","","Saldo e bancos"],["treino","Corrida","correr rua esteira gps","Corrida"],["meta","Tamanho da letra e botão do dedão","letra grande fonte mão canhoto","Aparência, som e trava"],["meta","Cidade e tempo","clima chuva temperatura","Rotina: água, pausas e sono"]];
const limpaT=n=>{const c=n.cloneNode(true);c.querySelectorAll("small,svg,.pill").forEach(q=>q.remove());return c.textContent.replace(/[^\p{L}\p{N} :,()?%-]/gu," ").replace(/\s+/g," ").trim()};
function lugares(){
  const o=LUGARES.map(([t,n,s,alvo])=>({t,n,s:(SINON[s]||s),alvo})),ja=new Set(o.map(q=>norm(q.n)));
  for(const[t]of TABS)for(const n of $("v-"+t).querySelectorAll("summary,h2")){const x=limpaT(n);if(x.length<4||x.length>44||n.closest("#meals,#histMeals,#solto")||ja.has(norm(x)))continue;ja.add(norm(x));o.push({t,n:x,s:Object.entries(SINON).filter(([k])=>norm(x).includes(k)||k==="agua"&&/agua/.test(norm(x))).map(q=>q[1]).join(" "),alvo:x})}
  for(const[t,,n]of TABS)o.push({t,n:"Aba "+n,s:"",alvo:""});return o;
}
function vaiPara(t,alvo){
  show(t);if(t==="treino"&&alvo==="Corrida"){sub="run";renderTreino();return}if(!alvo)return;if(t==="hoje"&&!olharAberto){olharAberto=true;olhar()}
  setTimeout(()=>{const a=norm(alvo),n=[...$("v-"+t).querySelectorAll("summary,h2")].find(q=>norm(limpaT(q)).startsWith(a));if(!n)return;for(let d=n.closest("details");d;d=d.parentElement?.closest("details"))d.open=true;const c=n.closest(".card,.fold")||n;const leva=b=>c.scrollIntoView({block:"start",behavior:b});leva(calm()?"auto":"smooth");
    /* a tela ainda pode crescer acima dele: confere a chegada, a menos que a pessoa já tenha tocado */
    let mexeu=false,n_=0,ant=null;const para=()=>mexeu=true;addEventListener("touchstart",para,{once:true,passive:true});const ve=setInterval(()=>{const y=Math.round(c.getBoundingClientRect().top),parado=y===ant;ant=y;if(mexeu||++n_>10||!c.isConnected||$("v-"+t).hidden){clearInterval(ve);removeEventListener("touchstart",para);return}const fim=scrollY+innerHeight>=document.documentElement.scrollHeight-4;if(parado&&(y<-4||y>140&&!fim))leva("auto")},250);
    if(!calm())c.animate([{boxShadow:"0 0 0 3px var(--brand)"},{boxShadow:"0 0 0 3px transparent"}],{duration:1600,easing:"ease-in"})},t==="fin"?420:120);
}
function achados_(q){
  const w=norm(q).split(/\s+/).filter(Boolean),bate=s=>{const n=" "+norm(s);return w.every(x=>n.includes(" "+x)||x.length>3&&n.includes(x))},g=[];if(!w.length)return g;
  const val=w.length===1&&/^\d+([.,]\d{1,2})?$/.test(w[0])?+w[0].replace(",","."):null;
  const l=lugares().filter(x=>bate(x.n+" "+x.s)).sort((a,b)=>norm(b.n).startsWith(w[0])-norm(a.n).startsWith(w[0])).slice(0,5);if(l.length)g.push(["Telas e ajustes",l.map(x=>[x.n,TABS.find(t=>t[0]===x.t)[2],()=>vaiPara(x.t,x.alvo)])]);
  if(val==null){let c=search(q,5);const certas=c.filter(f=>bate(f[0]));if(certas.length||exs.some(e=>bate(exName(e[0]))))c=certas;if(c.length)g.push(["Comida",c.map(f=>[f[0].replace(/,?\s*\((?=.{8}).*$/,""),`${Math.round(f[1])} kcal e ${pt1(r1(f[2]))} g de proteína em 100 g`,()=>{show("hoje");$("text").value=f[0];$("text").dispatchEvent(new Event("input",{bubbles:true}));$("text").focus()}])]);
    const ex=exs.filter(e=>bate(exName(e[0])+" "+e[1]+" "+e[2])).slice(0,5);if(ex.length)g.push(["Exercícios",ex.map(e=>[exName(e[0]),e[2],()=>{show("treino");exInfo(e[0])}])]);
    const vi=[];for(let i=0;i<120&&vi.length<4;i++){const k=dayAt(-i),it=day(k).items.filter(x=>bate(x.n));if(it.length)vi.push([it[0].n.split(",")[0]+(it.length>1?` e mais ${it.length-1}`:""),`${i?i===1?"Ontem":br(k):"Hoje"} · ${Math.round(it.reduce((s,x)=>s+num(x.k),0))} kcal`,()=>{if(!i){vaiPara("hoje","O que comi hoje");return}picked=k;month=new Date(k+"T12:00:00");show("hist");render();setTimeout(()=>$("histMeals").scrollIntoView({block:"start"}),120)}])}if(vi.length)g.push(["Quando você comeu",vi])}
  const tr_=[...tr().logs].reverse().filter(x=>val==null&&bate(`treino ${x.name} ${br(x.d)} ${x.ex.map(e=>exName(e.id)).join(" ")}`)).slice(0,3).map(x=>{const e=x.ex.find(e=>bate(exName(e.id))),m=e&&Math.max(0,...e.sets.map(s=>num(s.kg)));return[x.name,`${br(x.d)}${m?` · ${exName(e.id)}: ${kgFmt(m)} kg`:""}`,()=>{show("treino");sub="hist";renderTreino()}]});if(tr_.length)g.push(["Treinos",tr_]);
  const co=[...tr().runs].reverse().filter(x=>bate(`corrida ${x.tipo} ${br(x.d)}`)||val!=null&&Math.abs(x.m/1000-val)<.3).slice(0,3).map(x=>[`${(x.m/1000).toFixed(1).replace(".",",")} km · ${x.tipo}`,br(x.d),()=>{show("treino");sub="hist";renderTreino()}]);if(co.length)g.push(["Corridas",co]);
  if(!escondido()){finLe();const f=fin.tx.filter(t=>val!=null?Math.abs(t.v-val)<.5:bate(t.n+" "+(TIPOS[t.c]?.[1]||""))).sort((a,b)=>a.d<b.d?1:-1).slice(0,5);if(f.length)g.push(["Dinheiro",f.map(t=>[t.n,`${t.s==="+"?"Entrou":"Saiu"} ${reais(t.v)} · ${br(t.d)}`,()=>{show("fin");txBox(t)}])])}
  return g;
}
function acharTudo(){
  const o=folha("achar_","Achar"),i=el("input"),r=el("div","achL");i.type="search";i.placeholder="Comida, exercício, gasto, ajuste…";i.setAttribute("aria-label","O que você procura");i.autocomplete="off";i.enterKeyHint="search";
  const desenha=()=>{const q=i.value.trim(),g=achados_(q);r.replaceChildren();if(!q){r.append(el("p","note","Escreva uma palavra ou um valor. Procuro em tudo o que está no app."));const f=el("div","chat");for(const[t,p]of[["Fatura","fatura"],["Sono","sono"],["Supino","supino"],["Backup","backup"],["Pizza","pizza"]])f.append(button(t,()=>{i.value=p;desenha()}));r.append(f);return}
    if(!g.length)return void r.append(el("p","note",`Não achei “${esc(q)}”. Tente outra palavra.`));
    for(const[t,l]of g){const c=el("div","card",`<h2>${esc(t)}</h2>`);for(const[n,s,f]of l)c.append(button(`<span>${esc(n)}<small>${esc(s)}</small></span>`,()=>{closeLayer(o);f()},"achB"));r.append(c)}};
  i.oninput=desenha;o.append(i,r);desenha();setTimeout(()=>i.isConnected&&i.focus(),360);
}

/* ---- botão do dedão: o que mais se usa, sem esticar a mão ---- */
function dedao(){
  let b=$("mao");const some=!ready||pref("mao")==="0";if(some){b?.remove();$("maoM")?.remove();document.body.classList.remove("comMao");return}
  document.body.classList.add("comMao");if(!b){b=button('<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',()=>$("maoM")?fechaMao():abreMao());b.id="mao";b.setAttribute("aria-label","Atalhos");document.body.append(b)}
  const esq=pref("mao")==="e";b.classList.toggle("esq",esq);b.hidden=tabNow()===1&&!!session();if(b.hidden)fechaMao();
}
function fechaMao(){$("maoM")?.remove();const b=$("mao");if(b){b.classList.remove("on");b.setAttribute("aria-expanded","false")}}
function abreMao(){
  fechaMao();const m=el("div"),g=el("div","maoL");m.id="maoM";m.onclick=e=>{if(e.target===m||e.target===g)fechaMao()};const vai=f=>()=>{fechaMao();f()};if(pref("mao")==="e")m.classList.add("esq");
  g.append(button("🔎 Achar",vai(acharTudo)),button("💧 Bebi 250 ml",vai(()=>drink(250))));if(!$("photo").hidden)g.append(button("📸 Foto ou print",vai(()=>{show("hoje");$("photo").click()})));
  g.append($("mic").hidden?button("✏️ Escrever o que comi",vai(()=>{show("hoje");$("text").focus()}),"primary"):button("🎤 Falar o que comi",vai(()=>{show("hoje");$("mic").click()}),"primary"));m.append(g);document.body.append(m);$("mao").classList.add("on");$("mao").setAttribute("aria-expanded","true");g.lastChild.focus({preventScroll:true});
}
const voltaPerto=self.onBack;self.onBack=()=>{if($("maoM")){fechaMao();return true}return voltaPerto()};
/* letra: o próprio Android aumenta o texto, sem mexer no resto */
const LETRAS=[["100","Normal"],["112","Grande"],["125","Maior"]],poeLetra=()=>{if(!self.Android?.textZoom)return;const z=+(pref("letra")||100);document.body.classList.toggle("letraG",z>100);Android.textZoom(z)};
const lookPerto=lookCard;lookCard=box=>{
  lookPerto(box);const redo=()=>{dedao();lookCard(box)},linha=(t,l,k,d,f)=>{const g=el("div","tres");for(const[v,n]of l)g.append(button(n,()=>{pref(k,v);f?.();redo()},(pref(k)||d)===v?"primary":""));box.append(el("p","note",t),g)};
  if(self.Android?.textZoom)linha("Tamanho da letra",LETRAS,"letra","100",poeLetra);linha("Botão de atalhos",[["e","Esquerda"],["d","Direita"],["0","Sem"]],"mao","d");
  box.append(button((pref("olhar")!=="0"?"✅":"⬜")+" Telas só com o que eu mais uso",()=>{pref("olhar",pref("olhar")==="0"?"1":"0");olhar();redo()},"wide"));
};
const showPerto=show;show=id=>{fechaMao();showPerto(id);dedao()};

/* ---- o que foi escrito direto no aviso ---- */
self.takeSaid=()=>{
  if(!ready||!apk37())return;let l;try{l=JSON.parse(Android.said())}catch{return}if(!Array.isArray(l))return;
  for(const q of l){
    if(!Array.isArray(q)||!String(q[2]||"").trim())continue;const at=num(q[0])||Date.now(),k=iso(new Date(at)),meal=MEALS[q[1]]?q[1]:(h=>h<11?"cafe":h<15?"almoco":h<18?"lanche":"janta")(new Date(at).getHours());let t=String(q[2]).slice(0,400);
    if(/^(n(a|ã)o|nada|ainda n(a|ã)o|depois|ok|sim)[.! ]*$/i.test(t.trim()))continue;
    const so=/^agua/.test(q[1])&&t.trim().match(/^(\d+(?:[.,]\d+)?)\s*(copos?|ml|l|litros?)?$/i),sv=so&&+so[1].replace(",","."),w=so?{ml:clamp(Math.round(/^l/i.test(so[2]||"")?sv*1000:/^c/i.test(so[2]||"")||!so[2]&&sv<20?sv*250:sv),0,5000),rest:""}:waterIn(t);if(w){const d=day(k);d.water+=w.ml;save(k,d);toast(`+${w.ml} ml de água, pelo aviso`);t=w.rest;if(!t)continue}
    const r=entende(t);if(r.certo){addItems(limpa(r.out).map(i=>({...i,meal:MEALS[i.meal]?i.meal:meal})),k);continue}
    store("readwrite",s=>s.add({kind:"fala",text:t,day:k,meal,at})).then(()=>{queueCard();setTimeout(drain,900)}).catch(()=>{show("hoje");$("text").value=t;msg("Confira o que você escreveu no aviso.")});
  }
};
const pendPerto=takePending;takePending=function(){pendPerto();takeSaid()};

/* ---- resumo da manhã: treino, tempo e dinheiro de hoje e de amanhã; o sono o celular põe na hora ---- */
function tempoDia(k){
  const c=xt().clima;if(!c?.hs||c.d>k)return"";const i=Math.round((Date.parse(k+"T12:00:00")-Date.parse(c.d+"T12:00:00"))/864e5);if(i<0||i>1)return"";const h=c.hs.slice(i*24+6,i*24+23);if(h.length<10)return"";
  const g=h.map(q=>q[0]),ch=h.findIndex(q=>q[1]>=55||q[2]>=.5),a=Math.round(Math.min(...g)),b=Math.round(Math.max(...g));return`${ch>=0?"🌧️":b>=30?"☀️":"⛅"} ${a} a ${b} °C${ch>=0?`, chuva ${ch<6?"de manhã":ch<12?"à tarde":"à noite"}`:""}`;
}
function manhaDe(k){const wd=new Date(k+"T12:00:00").getDay(),p=plansNow().find(q=>q[0]===wd),h=learned().treino?.m;return[p?`💪 Hoje tem ${p[1].replace(/^\S+ · /,"")}${h!=null?`, lá pelas ${hm((h+30)%1440)}`:""}`:"🌿 Hoje é descanso",tempoDia(k)].filter(Boolean)}
const slotsPerto=self.moreSlots;self.moreSlots=()=>{const s=slotsPerto();if(!apk37()||pref("manha")==="0")return s;const c=learned().cafe??480,a=dayAt(1);return[...s,{id:"manha",t:clamp(c-10,330,660),txt:"Bora começar o dia?",dias:{[todayK()]:manhaDe(todayK()),[a]:manhaDe(a)}}]};
const tabelaPerto=finTabela;finTabela=()=>{if(self.Android?.moneyTable&&fin&&apk37()){const p=podeHoje();fin.amanha_=p&&p.dias>1?{dia:dayAt(1),v:cent(Math.max(0,(p.livre-p.antes-p.hoje)/(p.dias-1)))}:null}tabelaPerto()};

/* ---- treino na tela travada: a fila inteira de séries vai junto, para a próxima aparecer mesmo com o app fechado ---- */
live=s=>{
  if(!self.Android?.workout)return;const e=curEx(s),fila=[];if(e)for(const x of[e,...s.ex.filter(q=>q!==e)])x.sets.forEach((q,n)=>{if(!q.ok)fila.push([exName(x.id),`Série ${n+1} de ${x.sets.length} · ${num(q.kg)?kgFmt(num(q.kg))+" kg × ":""}${num(q.reps)}${num(q.kg)?"":" repetições"}`,restFor(x,q)])});
  const tot=s.ex.reduce((t,x)=>t+x.sets.length,0),j=JSON.stringify({t:fila[0]?.[0]||(s.ex.length?"Tudo feito! 💪":s.name),x:fila[0]?.[1]||"Abra o app para finalizar",s:s.start,r:fila[0]?.[2]||90,n:fila.length,...(apk37()?{l:fila.slice(0,60),q:tot}:{})});if(j!==liveKey){liveKey=j;Android.workout(j)}
};
self.takeSets=()=>{
  if(!self.Android?.sets||!ready)return;let r;try{r=JSON.parse(Android.sets())}catch{return}const s=session();if(!s||!(r.n>0))return;
  let e,q,n=Math.min(r.n,40),f=0;const notas=String(r.e||"").padStart(n,"0").slice(-n);for(;f<n&&(e=curEx(s));f++){q=e.sets.find(q=>!q.ok);q.ok=true;if(n===1&&r.at)q.t=r.at;delete e.ver;s.cur=s.ex.indexOf(e);const ef=+notas[f]||0;if(ef){q.e=ef;ajustaProxima(e,q)}recordeAgora(s,e,q)}if(!f)return;mem.set("sessao",s);
  const p=restFor(s.ex[s.cur],q),passou=(Date.now()-r.at)/1000;if(passou<3)startRest(p);else if(passou<p){restFull=p;restEnd=r.at+p*1000}renderTreino();liveKey="";live(s);
};
self.maisDescanso=n=>{if(restEnd>Date.now()){restEnd+=n*1000;restFull+=n}renderTreino()};

/* ---- widget grande do dia ---- */
const painelPerto=self.panelMais;self.panelMais=()=>{const k=todayK(),d=day(k),g=goals(),s=Array(7).fill("");for(const p of plansNow())s[p[0]]=p[1].replace(/^\S+ · /,"");return{...painelPerto?.(),dia:{k:Math.round(total(d,"k")),gk:g.k,p:Math.round(total(d,"p")),gp:g.p,gw:g.w,sem:s,feito:tr().logs.some(l=>l.d===k)}}};

/* ---- montagem ---- */
const renderPerto=self.renderIdeias;self.renderIdeias=()=>{renderPerto();if(!ready)return;olhar();dedao()};
const readyPerto=self.afterReady;self.afterReady=()=>{
  readyPerto();abrindo=false;poeLetra();const t=$("top");if(!$("lupa")){const b=button(self.icon?.("magnifying-glass")||"🔎",acharTudo);b.id="lupa";b.setAttribute("aria-label","Achar tudo");t.append(b)}olhar();dedao();takeSaid();
};
(()=>{const css=document.createElement("style");css.textContent=`
#v-hoje.olhar>.guarda{display:none!important}#maisOlhar{background:none;border:0;color:var(--muted);font-weight:700;font-size:15px;min-height:48px}#maisOlhar i{display:inline-block;width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-3px) rotate(45deg);margin-left:10px}#maisOlhar[aria-expanded=true] i{transform:translateY(2px) rotate(225deg)}
#jantaBox.umaSo .jantaO~.jantaO,#jantaBox:not(.umaSo) .outras{display:none}#v-hoje.olhar #evoChip{display:none}body.comMao #toast{bottom:calc(166px + env(safe-area-inset-bottom))}#ceu{transition:--ceu 3s linear}
#lupa{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;flex:none;font-size:18px}#lupa .ic{margin:0;width:22px;height:22px}
#achar_{justify-content:flex-start;overflow:auto}#achar_>input{width:100%;max-width:480px;font-size:17px;padding:14px 16px;border-radius:16px;border:1px solid var(--line);background:var(--card);color:var(--fg)}.achL{width:100%;max-width:480px;display:grid;gap:12px;text-align:left}.achL .achB{display:flex;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);border-radius:0;padding:11px 2px;font-weight:600;min-height:48px}.achL h2+.achB{border-top:0}.achL .achB small{display:block;color:var(--muted);font-weight:500;margin-top:2px}.achL .achB>span{min-width:0;overflow-wrap:anywhere}
#mao{position:fixed;z-index:5;right:16px;bottom:calc(96px + env(safe-area-inset-bottom));width:56px;height:56px;padding:0;border-radius:50%;display:grid;place-items:center;background:var(--brand);color:var(--ink);border:0;box-shadow:0 6px 18px #0006;transition:transform .2s}#mao[hidden]{display:none}#mao.esq{right:auto;left:16px}#mao.on{z-index:23;transform:rotate(45deg)}
#maoM{position:fixed;inset:0;z-index:22;background:#0009}.maoL{position:absolute;right:16px;bottom:calc(164px + env(safe-area-inset-bottom));display:grid;gap:10px;justify-items:end}#maoM.esq .maoL{right:auto;left:16px;justify-items:start}.maoL button{min-height:52px;padding:0 20px;border-radius:26px;font-size:16px;box-shadow:0 4px 14px #0005}
body.comMao main{padding-bottom:calc(168px + env(safe-area-inset-bottom))}.tres{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
@media(prefers-reduced-motion:no-preference){.maoL button{animation:sobeM .22s cubic-bezier(.22,.9,.24,1) backwards}.maoL button:nth-last-child(2){animation-delay:.03s}.maoL button:nth-last-child(3){animation-delay:.06s}.maoL button:nth-last-child(4){animation-delay:.09s}@keyframes sobeM{from{opacity:0;transform:translateY(16px)}}}
@media(prefers-reduced-motion:reduce){#ceu,#mao{transition:none}}`;document.head.append(css)})();
if(ready)self.afterReady();
