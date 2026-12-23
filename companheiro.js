/* ---------- o Zeca do dia: sente fome e sede com as horas, e come e bebe quando você registra ---------- */
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const kmText=n=>n.toFixed(1).replace(".",",");
/* bebida: guarda a hora de cada gole de hoje, pela diferença no total de água */
function sips(){
  const t=todayK(),w=day(t).water;let r=mem.get("goles");if(r?.d!==t)r={d:t,ml:0,l:[]};
  if(w!==r.ml){let dif=w-r.ml;if(dif>0)r.l.push([Date.now(),dif]);else while(dif<0&&r.l.length){const q=r.l.at(-1),c=Math.min(q[1],-dif);q[1]-=c;dif+=c;if(!q[1])r.l.pop()}r.ml=w;mem.set("goles",r)}
  return r.l;
}
/* enche com cada refeição e esvazia com o tempo acordado, das 5h30 até a hora de dormir */
const HOLD={fome:5.5,sede:3.5},DAY_H=15;
function levelAt(kind,events,now,goal,had){
  const d=new Date(now);d.setHours(5,30,0,0);const wake=+d,end=wake+(bedMin()-330)*6e4,stop=Math.max(wake,Math.min(now,end)),drain=1/(HOLD[kind]*36e5);let v=.75,t=wake;
  for(const[at,q]of events.map(([a,q])=>[clamp(a||wake,wake,stop),q]).sort((a,b)=>a[0]-b[0])){v=Math.max(0,v-(at-t)*drain);v=Math.min(1,v+q/goal*DAY_H/HOLD[kind]*(kind==="fome"?1.2:1));t=at}
  v=Math.max(0,v-(stop-t)*drain);return had>=goal*.95?Math.max(.6,v):v; // meta do dia batida: ele não pede mais
}
self.vida=()=>{
  const d=day(todayK()),g=goals(),now=Date.now(),h=xt().sleep[todayK()],from=dayAt(-13),w=[...tr().logs,...tr().runs].filter(l=>l.d>=from).length,f=v=>Math.round(clamp(v)*20)/20;
  return{fome:levelAt("fome",d.items.map(i=>[i.t,i.k]),now,g.k,total(d,"k")),sede:levelAt("sede",sips(),now,g.w,d.water),energia:h?f(h/7.5):.65,forca:f(w/6)};
};
const FEEL={fome:[[.2,"Faminto"],[.45,"Com fome"],[.75,"Satisfeito"],[2,"Cheio"]],sede:[[.2,"Sedento"],[.45,"Com sede"],[.75,"Hidratado"],[2,"Refrescado"]]};
const feel=(k,v)=>FEEL[k].find(q=>v<q[0])[1];
/* os dois medidores embaixo dele, na tela principal */
function meters2(){
  const box=$("streak");if(!box?.firstChild||!ready)return;let b=$("corpoz");
  if(!b){b=el("div");b.id="corpoz";box.querySelector(".say").after(b);
    for(const[k,e]of[["fome","🍗"],["sede","💧"]]){const n=el("div","sente",`<span data-emoji>${e}</span><div><b></b><div class="bar"><i></i></div></div>`);n.dataset.k=k;b.append(n)}}
  const v=vida();for(const n of b.children){const k=n.dataset.k,q=v[k],t=feel(k,q);if(n.querySelector("b").textContent!==t)n.querySelector("b").textContent=t;const i=n.querySelector("i");i.style.width=Math.max(4,Math.round(q*100))+"%";i.style.background=q<.2?"var(--red)":q<.45?"var(--orange)":k==="sede"?"var(--blue)":"var(--leaf)"}
}

/* ele come e bebe junto: uma coisa de cada vez, na tela principal ou num balão se ela estiver fora da vista */
let table=[],eating=false;
function serve(steps){table.push(...steps);if(table.length>8)table=table.slice(-8);if(!eating){eating=true;setTimeout(nextBite,60)}}
function lunchPet(){
  const home=$("streak")?.querySelector(".stage"),r=home?.offsetParent&&home.getBoundingClientRect();
  if(r&&r.bottom>innerHeight*.18&&r.top<innerHeight*.6){$("lanche")&&closeLayer($("lanche"));return{st:home,say:$("streak").querySelector(".say")}}
  let o=$("lanche");if(!o){o=overlay("lanche");o.append(el("p","say"),stage(myPet(streakInfo().best),false));wear()}return{st:o.querySelector(".stage"),say:o.querySelector(".say")};
}
function nextBite(){
  const s=table.shift();$("streak")?.classList.remove("papeia");if(!s){eating=false;homePapo();const o=$("lanche");if(o)closeLayer(o);return}
  if(document.hidden||calm()){if(s.text){const b=$("streak")?.querySelector(".say");if(b)b.textContent=s.text}s.then?.();return void setTimeout(nextBite,0)}
  if(s.then){s.then();return void setTimeout(nextBite,s.ms||0)}
  const{st,say}=lunchPet(),p=st.querySelector(".pet").puppet;
  if(s.text){say.textContent=s.text;say.style.animation="none";void say.offsetWidth;say.style.animation=""}
  if(s.fly)fly(s.fly,st);
  setTimeout(()=>{if(p.root.isConnected){p.play(s.play,{food:s.food,quiet:1});if(s.sound)sound(s.sound);vib(s.food?[15,120,15]:20)}},s.fly?380:0);
  setTimeout(nextBite,s.ms+(s.fly?380:0));
}
/* cada comida tem o seu jeito de comer: [emojis, animação, o que ele diz] */
const BITES=[["🍌","c_banana",["Banana! A minha favorita.","Descasca que eu divido.","Banana nunca é demais."]],["🍎🍇🍊🍓🥭🍉🍍🥑🍋🍑🍈🍐🥥","c_fruta",["{x} docinha assim, eu quero mais.","Fruta fresquinha!","Que suco bom, escorreu tudo."]],["🍕","c_pizza",["Olha esse queijo esticando!","Pizza! Puxa, puxa…","Essa borda é minha."]],["🍔🥪🫓","c_lanche",["Com as duas mãos, que nem cabe!","Mordida grande.","Esse eu seguro firme."]],["🥩🍗","c_carne",["Grrr, essa eu puxo no dente!","Carne é força.","Suculenta!"]],["🐟🍣🍤","c_peixe",["De pauzinho eu mando bem.","Peixinho leve.","Fresco do mar!"]],["🍫🍰","c_doce",["Docinho! Meus olhos até brilham.","Só mais um pedacinho…","Açúcar! Tô elétrico."]],["🍨","c_gelado",["Ai, gelou o cérebro!","Lambida boa.","Brrr, que delícia."]],["☕🍵","c_cafe",["Cuidado que tá quente… ahhh!","Agora sim eu acordei.","Cheirinho bom de {x}."]],["🥛🍺🧃🥤","c_copo",["Glub glub… bigodinho!","Virei tudo.","{x} geladinho."]],["🥗🥬🥦🥕🍅🥒🌽","c_folha",["Verde? Hmm… até que é bom!","Croc croc!","Isso aí, comida de campeão."]],["🥜🍟","c_crocante",["Peguei no ar!","Croc! Mais um.","Joga outro!"]]];
const biteOf=e=>BITES.find(b=>b[0].includes(e))||["","c_prato",["Comidinha de verdade!","Raspei o prato.","{x} quentinho, que bom."]];
let bites=Math.floor(Math.random()*3);
function petEats(items){
  const l=items.slice(-4),p=Math.round(items.reduce((s,i)=>s+i.p,0)),last=l.length-1;
  serve(l.map((i,n)=>{const e=foodIcon(i.n),b=biteOf(e),x=i.n.split(",")[0],z=ZECA.find(q=>q.id===b[1]),wet=/c_c(afe|opo)/.test(b[1]);return{play:b[1],food:e,fly:e,sound:wet?"agua":"comer",ms:z.ms,text:n===last&&p>=20?`${x}: ${p} g de proteína!`:l.length>1?`Nham! ${x}`:b[2][bites++%b[2].length].replace("{x}",x)}}));
  const f=vida().fome;serve([{play:f>.75?"barrigudo":"delicia",food:foodIcon(l[last].n),ms:2200,text:f>.75?"Ufa, enchi a barriga!":f<.45?"Ainda cabe mais um pouco…":"Tava bom!"}]);
}
Z("c_banana","Comer banana","comer",2300,{a:"- barriga2 peito2 boca boca2 boca2 -",b:"- meio meio meio - - -",m:"sorrisinho sorrisinho aberta mastiga mastiga ri",e:"normal brilho feliz feliz",hy:"0 10 8 0 6 0",p:"🍌 mao some"});
Z("c_fruta","Morder a fruta","comer",2000,{a:"- boca boca boca2 boca -",m:"aberta dentes mastiga mastiga sorrisinho",e:"grande fecha feliz feliz",h:"0 -5 4 -3 0",p:"FOOD mao some",f:"💦"});
Z("c_pizza","Puxar o queijo","comer",2700,{a:"- boca boca frente2 frente boca -",o:"QUEIJO",m:"aberta dentes dentes o mastiga ri",e:"feliz fecha grande grande feliz",h:"0 0 6 10 0 0",hy:"0 4 -8 -16 0 0",p:"FOOD mao some"});
Z("c_lanche","Lanche com as duas mãos","comer",2300,{a:"- boca2 boca2 boca2 boca2 -",b:"- boca3 boca3 boca3 boca3 -",m:"aberta aberta mastiga mastiga ri",e:"grande fecha feliz feliz",hy:"0 10 0 8 0",p:"FOOD boca some"});
Z("c_carne","Puxar no dente","comer",2400,{a:"- boca boca2 frente2 boca boca2 -",m:"dentes dentes dentes mastiga mastiga ri",e:"bravo bravo grande feliz feliz",h:"0 0 -10 12 -6 0",hx:"0 0 -8 16 0 0",p:"FOOD mao some"});
Z("c_peixe","Comer de pauzinho","comer",2500,{a:"- frente2 boca frente2 boca -",m:"sorriso sorriso aberta mastiga aberta mastiga ri",e:"normal fecha feliz",hy:"0 8 0 8 0",p:"FOOD frente some + 🥢 mao"});
Z("c_prato","Comer de colher","comer",2600,{a:"- frente2 boca frente2 boca frente2 -",m:"sorriso sorriso aberta mastiga aberta mastiga ri",e:"normal fecha feliz feliz",hy:"0 10 0 10 0",p:"FOOD frente some + 🥄 mao"});
Z("c_doce","Comer um doce","comer",2300,{a:"- boca boca2 boca peito -",m:"aberta mastiga mastiga lingua ri",e:"brilho estrela estrela coracao feliz",x:"0 0 0 -5 5 -5 5 0",t:"0 0 24 -24 24 -24 0",p:"FOOD mao some",f:"✨"});
Z("c_gelado","Gelar o cérebro","comer",2700,{a:"- boca2 boca boca2 testa testa -",m:"lingua lingua lingua dentes dentes sorrisinho",e:"feliz feliz fecha xis xis feliz",h:"0 -5 5 -4 9 0",p:"FOOD mao some",f:"❄️"});
Z("c_cafe","Tomar algo quente","comer",2600,{a:"- boca2 boca boca boca2 -",m:"o o mastiga mastiga ri ri",e:"fecha fecha fecha grande estrela",h:"0 0 -10 -12 0 0",t:"0 0 0 0 30 -26 0",o1:"0 0 0 0 22 -14 0",o2:"0 0 0 0 -22 14 0",p:"FOOD mao",f:"💨"});
Z("c_copo","Virar o copo","comer",2300,{a:"- boca boca boca boca2 -",h:"0 -10 -16 -16 0 0",m:"o o o lingua ri",e:"fecha fecha fecha feliz",p:"FOOD mao"});
Z("c_folha","Provar a salada","comer",2600,{a:"- frente boca boca2 boca -",m:"reta reta aberta mastiga mastiga sorrisinho",e:"desconfia desconfia fecha normal feliz",h:"0 8 0 -4 4 0",p:"FOOD mao some"});
Z("c_crocante","Pegar no ar","comer",2000,{p:"FOOD cai",m:"bocejo bocejo mastiga mastiga ri",h:"0 -14 -8 3 0",hy:"0 -10 6 0 0",e:"grande grande feliz feliz"});
function petDrinks(ml){const v=vida().sede;serve([{play:"beber",fly:"💧",sound:"agua",ms:2300,text:day(todayK()).water>=goals().w?"Meta de água batida! 💧":v>.75?"Ahhh, matou a sede!":v<.45?"Glub glub! Mais um copo?":"Glub glub!"}])}
setInterval(()=>{if(ready&&!document.hidden)meters2()},30000);

/* fome e sede aparecem no jeito dele */
Z("sede1","Língua de fora","sede",2500,{m:"lingua",e:"triste",hy:"0 8 0 8 0 8 0",a:"- testa testa -",f:"☀️"});
Z("sede2","Copo vazio","sede",2500,{a:"- frente frente frente -",p:"🥛 mao",e:"triste",m:"triste"});
Z("sede3","Sonhar com água","sede",2800,{l:"0,0 12,-16 12,-16 0,0",m:"lingua",p:"💧 pensa",e:"brilho"});
Z("sede4","Abanar o calor","sede",2500,{a:"- lado cabeca lado cabeca -",e:"fecha",m:"onda",f:"💦"});
/* mais movimentos */
Z("t_moonwalk","Moonwalk","truque",3000,{x:"0 140 60 -60 -140 0",r:"0 4 -4 4 -4 0",t:"0 30 -30 30 0",a:"- cabeca cabeca cabeca -",e:"desconfia feliz",m:"sorrisinho",f:"🎵"});
Z("t_malabares","Malabares","truque",3600,{p:"🍌 malabares",a:"- lado alto lado alto lado -",b:"- esq esq2 esq esq2 esq -",l:"0,0 0,-16 10,-16 -10,-16 0,0",m:"o dentes o dentes"});
Z("t_bola","Equilibrar a bola","truque",3600,{p:"⚽ cabeca",r:"0 5 -5 6 -6 3 0",h:"0 -6 6 -6 6 0",a:"- lado lado lado -",b:"- esq esq esq -",e:"grande",m:"reta sorrisinho"});
Z("t_helice","Rabo de hélice","truque",3000,{y:"0 -120 -190 -170 -190 -90 0",t:"0 50 -50 50 -50 50 -50 50 -50 50 -50 0",e:"grande feliz",m:"ri",f:"💨"});
Z("t_magico","Mágica da cartola","truque",3400,{p:"🎩 mao",a:"- frente frente alto alto -",e:"pisca feliz estrela",m:"o dentes",f:"🐇✨⭐"});
Z("t_robo","Dança do robô","truque",3400,{a:"- lado lado alto alto lado lado -",b:"- esq esq esq3 esq3 esq esq -",r:"0 6 6 -6 -6 6 6 0",h:"0 10 10 -10 -10 0",e:"normal",m:"reta"});
Z("t_mortalduplo","Mortal duplo","truque",2600,{v:1,r:"0 0 -360 -720 -720",y:"0 40 -330 -120 0",sy:"1 .85 1.1 1 .9 1",e:"grande xis feliz",m:"o ri",f:"⭐"});
Z("t_forca","Levantar o mundo","truque",3400,{p:"🌍 topo",a:"- alto3 alto3 alto3 -",b:"- esq3 esq3 esq3 -",y:"0 0 -10 0 -10 0",e:"bravo feliz",m:"dentes",k:1});
Z("t_surfe","Surfar","truque",3600,{p:"🏄 nada",r:"0 -12 10 -12 10 0",x:"0 -60 60 -60 60 0",y:"0 -30 0 -30 0",a:"- lado lado lado -",b:"- esq2 esq2 esq2 -",m:"ri",e:"feliz",f:"🌊💦"});
Z("t_rockstar","Astro do rock","truque",3600,{p:"🎸 colo",a:"- barriga2 barriga barriga2 barriga -",b:"- esq esq2 esq esq2 -",h:"0 14 -8 14 -8 14 0",e:"fecha estrela",m:"dentes",f:"🤘🔥🎵"});
Z("t_ninja","Golpe ninja","truque",2800,{a:"- frente lado frente2 alto -",b:"- esq3 frente esq -",x:"0 -90 60 -90 0",r:"0 -14 12 -14 0",e:"bravo",m:"dentes",f:"💥"});
Z("t_foguetao","Voo de super-herói","truque",3200,{y:"0 40 -380 -380 -380 0",r:"0 0 18 -18 18 0",a:"- alto3 alto3 alto3 -",e:"bravo estrela",m:"dentes",f:"💨⭐"});

/* ele puxa conversa, no máximo 2 vezes por dia */
function papo(){
  if(!ready)return null;const t=todayK(),x=xt(),m=nowMin(),d=day(t),g=goals(),done=x.papo?.d===t?x.papo.ids:[],wd=new Date().getDay();if(done.length>=2||m<330)return null;
  const mark=(id,f)=>()=>{saveXt(y=>{const q=y.papo?.d===t?y.papo.ids:[];y.papo={d:t,ids:[...new Set([...q,id])]};f?.(y)})},keep=(k,v)=>y=>{y.ditos={...y.ditos,[t]:{...y.ditos?.[t],[k]:v}};for(const q of Object.keys(y.ditos))if(q<dayAt(-40))delete y.ditos[q]};
  const trained=[...tr().logs,...tr().runs].some(l=>l.d===t),part=clamp((m-420)/840,.1,1),L=[
   m<840&&!x.sleep[t]&&["sono","Bom dia! Quantas horas você dormiu?",[5,6,7,8].map(h=>[h===8?"8 ou mais":h+" h",y=>{y.sleep={...y.sleep,[t]:h}},h>=7?"Boa! Tô cheio de energia.":"Pouco, hein? Hoje a gente deita mais cedo."])],
   trained&&["treino","Vi que você treinou! Como foi?",[["Pesado",keep("treino","pesado"),"É assim que cresce! Descansa bem."],["Bom",keep("treino","bom"),"Mandou bem!"],["Leve",keep("treino","leve"),"Treino leve também conta."]]],
   [1,3,5].includes(wd)&&!trained&&m>=540&&m<1260&&["vai","Hoje é dia de treino. Bora?",[["Bora!",null,"Aí sim!",()=>{show("treino")}],["Mais tarde",null,"Combinado, eu te espero."],["Hoje não",keep("treino","folga"),"Tudo bem. Descansar faz parte."]]],
   m>=1050&&d.items.length&&total(d,"p")<g.p*.7&&["prot",`Faltam ${Math.round(g.p-total(d,"p"))} g de proteína. Quer ideias?`,[["Quero",null,"Já te mostro!",()=>{show("hoje");$("sugg").closest("details").open=true;showDishes();$("sugg").scrollIntoView({block:"center"})}],["Já sei o que comer",null,"Confio em você."]]],
   m>=1230&&d.items.length&&["dia","E aí, como foi seu dia?",[["Ótimo",keep("dia","ótimo"),"Que bom! Durma bem."],["Normal",keep("dia","normal"),"Dia normal também é vitória."],["Difícil",keep("dia","difícil"),"Poxa. Amanhã é outro dia, e eu tô aqui."]]]];
  const q=L.find(l=>l&&!done.includes(l[0]));if(!q)return null;
  return{id:q[0],q:q[1],opts:q[2].map(([label,f,reply,go])=>({label,run:()=>{mark(q[0],f)();go?.();return reply}}))};
}

/* diário: duas linhas por dia, feitas dos próprios registros */
function diaryOf(k){
  const d=day(k),g=goals(k),x=xt(),said=x.ditos?.[k]||{},n=[...k].reduce((s,c)=>s*31+c.charCodeAt(0)|0,7),pick=l=>l[Math.abs(n)%l.length],logs=tr().logs.filter(l=>l.d===k),runs=tr().runs.filter(l=>l.d===k),kc=total(d,"k"),pr=total(d,"p");
  if(!d.items.length&&!logs.length&&!runs.length)return null;const a=[],b=[];
  if(logs.length)a.push(pick(["Hoje a gente treinou","Teve treino","Suamos na academia"])+` (${logs[0].name})${said.treino==="pesado"?" e foi pesado":""}`);if(runs.length)a.push(`corremos ${(runs.reduce((s,r)=>s+r.m,0)/1000).toFixed(1).replace(".",",")} km`);
  if(d.items.length){const top=[...d.items].sort((p,q)=>q.k-p.k)[0].n.split(",")[0].toLowerCase();a.push(pick(["comemos","provei","teve"])+` ${top}`);b.push(pr>=g.p*.95?"A proteína fechou bonito.":`Ficamos em ${Math.round(pr)} g de proteína.`);if(kc>g.k*1.05)b.push("Passou um pouco da conta, e tá tudo bem.")}
  if(d.water>=g.w)b.push("Bebemos toda a água!");if(said.dia)b.push(`Você disse que o dia foi ${said.dia}.`);
  const cap=s=>s[0].toUpperCase()+s.slice(1);return[a.length?cap(a.join(", "))+".":"Dia de ficar em casa.",b.slice(0,3).join(" ")||"Dormi pensando em banana."];
}
function diary(){const l=[...Array(30)].map((_,i)=>dayAt(-i)).map(k=>[k,diaryOf(k)]).filter(x=>x[1]).slice(0,14);dialog("Diário do "+zName(),l.length?l.map(([k,[a,b]])=>`<div style="border-left:4px solid var(--brand);padding:4px 0 4px 12px;margin:12px 0"><b>${k===todayK()?"Hoje, até agora":br(k)}</b><p style="margin:4px 0 0">${esc(a)}<br>${esc(b)}</p></div>`).join(""):'<p class="note">Ainda não tenho nada para contar. Registre o dia de hoje!</p>').closeBtn()}

/* presente: semana com 5 dias registrados e 3 treinos */
function weekDone(mon){const l=daysFrom(mon,7).filter(k=>k<=todayK()),w=new Set([...tr().logs,...tr().runs].map(x=>x.d));return{reg:l.filter(k=>day(k).items.length).length,tre:l.filter(k=>w.has(k)).length}}
function giftWeek(){const now=mondayOf(todayK()),was=mondayOf(dayAt(-7)),got=xt().presentes||{};return[was,now].find(m=>{const w=weekDone(m);return!got[m]&&w.reg>=5&&w.tre>=3})}
function openGift(){
  const m=giftWeek();if(!m){const w=weekDone(mondayOf(todayK()));return dialog("Presente do "+zName(),`<p>Cumpra a semana e eu te dou um item raro.</p>${stats([[`${w.reg} de 5`,"dias registrados"],[`${w.tre} de 3`,"treinos"]])}<p class="note">Itens raros: ${RAROS.map(id=>SHOP.find(s=>s[0]===id)[2].toLowerCase()).join(", ")}.</p>`).closeBtn()}
  const free=RAROS.filter(r=>!xt().own.includes(r)),id=free[Math.floor(Math.random()*free.length)]||"bananas";
  saveXt(x=>{if(x.presentes?.[m])return;x.presentes={...x.presentes,[m]:id};id==="bananas"?x.bonus+=25:x.own.push(id)});
  const it=SHOP.find(s=>s[0]===id),a=dialog("Presente do "+zName()+" 🎁",it?`<div style="text-align:center"><img src="${ROUPA[id][0]}" alt="" style="width:120px"><p><b>${it[2]}</b><br>Item raro, por ter cumprido a semana!</p></div>`:"<p>Você já tem todos os raros. Tome 25 bananas! 🍌</p>");sfx("chestOpen");setTimeout(()=>sfx("achievement"),400);vib([40,60,40,60,160]);
  if(it)a.append(button("Usar agora",()=>{saveXt(x=>{x[it[4]]=id});$("dlg").close();wear()},"primary"));a.closeBtn();act("Presente aberto!",null,"bau");
}
/* amigos e mais */
function friendsBox(){
  const s=streakInfo(),a=dialog("Quem fica com você",'<div class="friends" style="max-width:none"></div>'),f=$("dlg").querySelector(".friends");
  for(const[id,name,need]of FRIENDS){const open=s.best>=need,b=el("button",id===myPet(s.best)?"sel":""),m=el("div","mini");b.disabled=!open;b.append(m,el("span",null,open?(id==="macaco"?esc(zName()):name):`🔒 ${need} dias`));b.onclick=()=>{pref("bicho",id);streakKey="";$("dlg").close();closeAnims(f);renderMacaco()};f.append(b);const q=anim(m,id);q.still=true;q.goToAndStop(0,true)}
  a.append(button("✏️ Mudar o nome",()=>form("Nome do macaco",[["n","Nome","text",zName()]],v=>{saveXt(x=>{x.nome=String(v.n).trim().slice(0,16)||"Zeca"})})));a.closeBtn();
}
const closeAnims=n=>n.querySelectorAll("*").forEach(q=>{if(q.lottieItem){seen?.unobserve(q);q.lottieItem.destroy()}});
/* tudo do Zeca num lugar só */
function zecaBox(){
  const g=progress(),a=dialog(esc(zName()),`<p style="margin:0">Nível ${g.level} · 🍌 ${g.bananas}</p><div class="xp"><i style="width:${g.pct}%"></i></div><small class="note">Faltam ${g.left} pontos para o próximo nível</small>`),go=f=>()=>{$("dlg").close();f()};a.style.gridTemplateColumns="1fr 1fr";
  a.append(button("👕 Visual e roupas",go(()=>studio()),"primary"),button("🎁 Presente"+(giftWeek()?" ❗":""),openGift),button("🏅 Medalhas",()=>album()),button("📔 Diário",diary),button("📷 Foto dele",go(()=>photoBox())),button("💬 Figurinhas",go(()=>stickerBox())),button("🐵 Trocar de amigo",friendsBox),button("🎭 Animações",animList));
  a.closeBtn();a.lastChild.style.gridColumn="1/-1";a.append(el("small","note","Arte: Google Noto Emoji (CC BY 4.0) e Microsoft Fluent Emoji (MIT). Sons: plinkfx (CC0)."));a.lastChild.style.gridColumn="1/-1";
}
/* a casa saiu na versão 25: as bananas gastas em móveis, paredes e pisos voltam */
const REFUND={"m_quadro":8,"m_planta":10,"m_livros":12,"m_urso":15,"m_bola":10,"m_janela":18,"m_violao":20,"m_sofa":25,"m_tv":30,"m_cama":35,"m_trofeu":40,"w_menta":6,"w_ceu":6,"w_rosa":6,"w_lilas":6,"w_noite":6,"w_listra":9,"w_bola":9,"w_tijolo":10,"w_selva":12,"f_xadrez":8,"f_grama":6,"f_areia":6,"f_marmore":8,"f_tapete":8,"f_escuro":6,"f_neon":12};
function refundHouse(){
  const got=xt().own.filter(i=>i in REFUND);if(!got.length)return 0;const n=got.reduce((s,i)=>s+REFUND[i],0);
  saveXt(x=>{x.own=x.own.filter(i=>!(i in REFUND));x.spent-=n;for(const k of["pos","parede","piso","horta","bicho","boia","servido","zdias"])delete x[k]});
  toast(`A casa do ${zName()} saiu. Suas ${n} bananas voltaram 🍌`);return n;
}
(()=>{const css=document.createElement("style");css.textContent=`
#corpoz{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.sente{display:flex;gap:8px;align-items:center}.sente>div{flex:1;min-width:0}.sente b{font-size:13px;line-height:1.1}.sente span{font-size:22px}.sente .bar{height:8px;margin:4px 0 0}.sente .bar i{transition:width 1.2s cubic-bezier(.2,.8,.2,1),background .6s}
#lanche{position:fixed;right:10px;bottom:calc(150px + env(safe-area-inset-bottom));z-index:15;width:150px;pointer-events:none;animation:entra .25s ease-out}#lanche .stage{width:130px;margin:0 0 0 auto}#lanche .stage>.scene,#lanche .mama{display:none}#lanche .say{margin:0 0 8px;background:#fff;color:#1c2a22;border-radius:14px;padding:8px 10px;font-weight:700;font-size:13px;text-align:center;max-width:none}#lanche .say::before{display:none}@keyframes entra{from{opacity:0;transform:translateY(24px)}}
`;document.head.append(css)})();
