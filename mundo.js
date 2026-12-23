/* ---------- o mundo do Zeca: horta, viagens, truques, bichinho, casa sob medida, sala, piscina e cozinha ---------- */
const cimg=(id,css="")=>`<img src="${COISA[id][0]}" alt="" style="${css}">`;

/* móveis onde você quiser: guarda a posição em % por cômodo */
let moving=false;
function denExtras(r){
  const den_=$("den");den_.classList.toggle("mover",moving);den_.dataset.c=roomNow;
  const bg=[...r.querySelectorAll(".bg")].at(-1),pos=xt().pos||{},list=[...[...bg.querySelectorAll("img")].map((n,i)=>[n,`${roomNow}:${i}`]),...[...r.querySelectorAll(":scope>img")].map(n=>[n,HOUSE.find(h=>h[1]===n.alt)?.[0]])];
  for(const[n,k]of list){if(!k)continue;n.dataset.k=k;if(pos[k])Object.assign(n.style,{left:pos[k][0]+"%",top:pos[k][1]+"%",right:"auto",bottom:"auto"});n.onpointerdown=moving?dragFurniture:null}
  r.querySelector(".horta")?.remove();r.querySelector(".onda")?.remove();
  if(roomNow==="quintal"&&!moving){const h=el("div","horta");garden().forEach((q,i)=>{const s=el("span");s.style.left=[2,16,84][i]+"%";if(q)s.innerHTML=cimg(q.g>=GROW?q.p:"muda",`width:${40+q.g/GROW*60}%`);h.append(s)});bg.after(h)}
  if(roomNow==="piscina")r.querySelector(".stage").after(el("div","onda"));
  companion(r);
}
self.denExtras=denExtras;
function dragFurniture(e){
  e.preventDefault();e.stopPropagation();const n=e.currentTarget,R=n.offsetParent.getBoundingClientRect(),b=n.getBoundingClientRect(),ox=e.clientX-b.left,oy=e.clientY-b.top;n.setPointerCapture(e.pointerId);vib(12);n.classList.add("pego");let at=null;
  n.onpointermove=v=>{at=[Math.round(clamp((v.clientX-ox-R.left)/R.width,-.05,.98)*1000)/10,Math.round(clamp((v.clientY-oy-R.top)/R.height,0,.92)*1000)/10];Object.assign(n.style,{left:at[0]+"%",top:at[1]+"%",right:"auto",bottom:"auto"})};
  n.onpointerup=n.onpointercancel=()=>{n.onpointermove=n.onpointerup=n.onpointercancel=null;n.classList.remove("pego");if(at){sfx("land",{volume:.4});saveXt(x=>{x.pos={...x.pos,[n.dataset.k]:at}})}};
}
function moveMode(on){moving=on;$("dlg").open&&$("dlg").close();if(on)sayDen("Arraste cada móvel para onde quiser.");else sayDen("Ficou lindo!");drawDen()}

/* paredes e pisos */
const WALLS=[["creme","Creme",0,"#ffe3b0"],["menta","Menta",6,"#bfe8cf"],["ceu","Céu",6,"#a9d8f5"],["rosa","Rosa",6,"#ffc4d6"],["lilas","Lilás",6,"#cdbdf0"],["noite","Azul-noite",6,"#2b3566"],["listra","Listras",9,"repeating-linear-gradient(90deg,#ffd98b 0 22px,#ffc75a 22px 44px)"],["bola","Bolinhas",9,"radial-gradient(circle at 12px 12px,#fff 5px,transparent 6px) 0 0/34px 34px,#7cc7c0"],["tijolo","Tijolo",10,"repeating-linear-gradient(0deg,transparent 0 18px,#e9d3c4 18px 21px),repeating-linear-gradient(90deg,#b8583f 0 38px,#e9d3c4 38px 41px)"],["selva","Selva",12,"radial-gradient(ellipse at 20px 14px,#3f9a4e 12px,transparent 13px) 0 0/46px 38px,#256b38"]];
const FLOORS=[["madeira","Madeira",0,"repeating-linear-gradient(90deg,#b97a45 0 40px,#a96c39 40px 42px)"],["xadrez","Xadrez",8,"conic-gradient(#20262c 25%,#f1f1ee 0 50%,#20262c 0 75%,#f1f1ee 0) 0 0/48px 32px"],["grama","Grama",6,"#6fbf5f"],["areia","Areia",6,"#ecd29a"],["marmore","Mármore",8,"linear-gradient(115deg,#fff 30%,#dfe6ea 32%,#fff 36%,#e8eef1 70%,#fff 72%)"],["tapete","Tapete vermelho",8,"#a5303a"],["escuro","Madeira escura",6,"repeating-linear-gradient(90deg,#5a3825 0 40px,#4a2d1d 40px 42px)"],["neon","Neon",12,"linear-gradient(#3b1a7a,#e0528f)"]];
const PAINT=["cozinha","banheiro","quarto","academia","sala"];
self.roomLook=(n,room)=>{const x=xt(),w=WALLS.find(q=>q[0]===x.parede?.[room]),f=FLOORS.find(q=>q[0]===x.piso?.[room]);if(!PAINT.includes(room))return;const add=(css)=>{const d=el("div");d.style.cssText="position:absolute;left:0;right:0;"+css;n.prepend(d)};if(f)add(`top:63%;bottom:0;background:${f[3]}`);if(w)add(`top:0;height:63%;background:${w[3]};border-bottom:5px solid #0002`)};
function paintBox(){
  if(!PAINT.includes(roomNow))return toast("Aqui fora não tem parede. Vá para um cômodo de dentro.");
  const x=xt(),b=progress().bananas,a=dialog(`Paredes e piso · ${b} 🍌`);a.style.gridTemplateColumns="repeat(4,1fr)";
  for(const[t,list,key,pre]of[["Parede",WALLS,"parede","w_"],["Piso",FLOORS,"piso","f_"]]){const h=el("h2",null,t);h.style.gridColumn="1/-1";a.append(h);
    for(const[id,n,price,bg]of list){const own=!price||x.own.includes(pre+id),on=x[key]?.[roomNow]===id,k=button(`<i style="display:block;height:42px;border-radius:10px;background:${bg}"></i><small>${n}</small><small>${on?"usando":own?"seu":price+" 🍌"}</small>`,()=>{
      if(!own&&progress().bananas<price)return toast(`Faltam ${price-progress().bananas} bananas.`);
      saveXt(y=>{if(!own){y.own.push(pre+id);y.spent+=price}y[key]={...y[key],[roomNow]:on?"":id}});sound("festa");const q=$("den")?.querySelector(".room>.bg");if(q)q.dataset.r="";drawDen();paintBox()},on?"primary":"");
      k.style.cssText="padding:6px 3px;font-size:12px;min-width:0;border-radius:14px";k.querySelectorAll("small").forEach(s=>s.style.display="block");if(!own&&b<price)k.style.opacity=.5;a.append(k)}}
  a.closeBtn();a.lastChild.style.gridColumn="1/-1";
}
function decorBox(){const a=dialog("Decorar a casa");a.append(button("🛍️ Comprar móveis",()=>houseShop(),"primary"),button("✋ Mover os móveis",()=>moveMode(true)),button("🎨 Paredes e piso",paintBox));if(Object.keys(xt().pos||{}).length)a.append(button("↩️ Tudo no lugar original",()=>{saveXt(x=>{x.pos={}});$("dlg").close();const q=$("den")?.querySelector(".room>.bg");if(q)q.dataset.r="";drawDen()}));a.closeBtn()}

/* horta: cresce com água e fibra dos seus registros */
const PLANTS=[["cenoura","Cenoura","🥕"],["tomate","Tomate","🍅"],["alface","Alface","🥬"],["brocolis","Brócolis","🥦"],["morango","Morango","🍓"],["milho","Milho","🌽"],["berinjela","Berinjela","🍆"],["batata","Batata","🥔"]],GROW=4;
const plantPoints=k=>{const d=day(k);return(d.water>=goals(k).w?1:0)+(total(d,"fi")>=15||d.items.some(i=>/salada|alface|br[óo]colis|cenoura|legume|verdura|couve|fruta|ma[çc][ãa]/i.test(i.n))?1:0)};
function garden(){return[0,1,2].map(i=>{const q=xt().horta?.[i];if(!q)return null;let g=0;for(let n=0;n<60&&g<GROW;n++){const k=dayAt(-n);if(k<q.d)break;g+=plantPoints(k)}return{...q,g:Math.min(GROW,g)}})}
function gardenBox(){
  const a=dialog("Horta do "+zName(),`<p class="note">Cada dia com a meta de água dá 1 ponto. Cada dia com 15 g de fibra, salada ou fruta dá mais 1. Com ${GROW} pontos, está pronta.</p>`),l=garden();
  l.forEach((q,i)=>{
    if(!q)return a.append(button(`🌱 Plantar no canteiro ${i+1}`,()=>{const b=dialog("O que plantar?");b.style.gridTemplateColumns="repeat(4,1fr)";for(const[id,n]of PLANTS){const k=button(`${cimg(id,"width:44px;height:44px;object-fit:contain;background:none;min-height:0")}<small>${n}</small>`,()=>{saveXt(x=>{x.horta=[0,1,2].map(j=>j===i?{p:id,d:todayK()}:x.horta?.[j]||null)});sfx("leafRustle");drawDen();gardenBox()});k.style.cssText="padding:8px 2px;font-size:12px";b.append(k)}b.closeBtn();b.lastChild.style.gridColumn="1/-1"},"wide"));
    const p=PLANTS.find(z=>z[0]===q.p),ripe=q.g>=GROW;
    a.append(button(`${p[2]} ${p[1]}<small>${ripe?"Pronta! Toque para colher":`${q.g} de ${GROW} pontos`}</small>`,()=>{if(!ripe)return toast("Beba sua água e coma fibra que ela cresce.");let ok=false;saveXt(x=>{if(x.horta?.[i]?.d!==q.d)return;ok=true;x.horta[i]=null;x.bonus+=3;x.colhi={...x.colhi,[q.p]:(x.colhi?.[q.p]||0)+1}});if(!ok)return;$("dlg").close();sfx("chestOpen");drawDen();if($("den"))eat(p[2],`${p[1]} da nossa horta! +3 🍌`,()=>care("comida"))},"plan"+(ripe?" primary":"")));
  });
  const c=xt().colhi||{};if(Object.keys(c).length)a.append(el("p","note","Já colhemos: "+Object.entries(c).map(([id,n])=>`${PLANTS.find(z=>z[0]===id)?.[2]||""} ${n}`).join(" · ")));
  a.closeBtn();
}

/* viagens: a soma de todos os km corridos */
const TRIPS=[[3,"praia","Praia","v_praia","#7fd3f7,#fff1c9"],[8,"camping","Acampamento","v_camping","#2f5b7c,#6fa05a"],[15,"parque","Parque nacional","v_parque","#a7dcf5,#7fbf6a"],[25,"roda","Parque de diversões","v_roda","#ffb3c7,#ffe6a3"],[40,"ilha","Ilha deserta","v_ilha","#5cc8f2,#1f8fc4"],[60,"deserto","Deserto","v_deserto","#ffd08a,#e0a458"],[85,"castelo","Castelo","v_castelo","#b9a7e8,#6b8f5a"],[115,"fuji","Monte Fuji","v_fuji","#ffd7e0,#8fb7dd"],[150,"torre","Tóquio","v_torre","#2a1f5c,#e0528f"],[190,"japao","Castelo japonês","v_japao","#ffe1ea,#a5c98a"],[240,"ny","Nova York","v_ny","#8fc9ee,#4c7fa8"],[300,"vulcao","Vulcão","v_vulcao","#3b0d0d,#d9480f"],[400,"lua","Lua","v_lua","#05070f,#3a3f63"]];
const kmTotal=()=>Math.max(xt().kmMax||0,tr().runs.reduce((s,r)=>s+r.m,0)/1000);
const kmText=n=>n.toFixed(1).replace(".",",");
function checkTrips(){const km=kmTotal(),x=xt(),n=TRIPS.filter(t=>km>=t[0]).length;if(n>(x.viagens||0)||km>(x.kmMax||0)+.01)setTimeout(()=>{if(TRIPS.filter(t=>kmTotal()>=t[0]).length>(xt().viagens||0)){const t=TRIPS[n-1];saveXt(y=>{y.viagens=n;y.kmMax=km});toast(`🧳 ${zName()} chegou em: ${t[2]}! Veja o cartão-postal em Viagens.`);sfx("achievement")}else saveXt(y=>{y.kmMax=km})},0)}
function tripsBox(){
  const km=kmTotal(),next=TRIPS.find(t=>km<t[0]),a=dialog("Viagens do "+zName(),`<p><b>${kmText(km)} km</b> corridos${next?`. Faltam <b>${kmText(next[0]-km)} km</b> para: ${next[2]}.`:". Você completou o mapa!"}</p>`);a.style.gridTemplateColumns="repeat(3,1fr)";
  for(const t of TRIPS){const ok=km>=t[0],b=button(`${cimg(t[3],`width:56px;height:52px;object-fit:contain;background:none;min-height:0;${ok?"":"filter:grayscale(1) brightness(.5)"}`)}<small>${t[2]}</small><small>${ok?"ver cartão":t[0]+" km"}</small>`,()=>ok?postcard(t):toast(`Faltam ${kmText(t[0]-km)} km de corrida.`));b.style.cssText="padding:8px 2px;font-size:12px";b.querySelectorAll("small").forEach(s=>s.style.display="block");a.append(b)}
  a.closeBtn();a.lastChild.style.gridColumn="1/-1";
}
async function postcard(t){
  const url=await petImage(["oi","",.5],"",900,{bg:`linear-gradient(${t[4]})`,text:"Lembrança: "+t[2],art:[[COISA[t[3]],.03,.05,.62]]}),a=dialog(t[2],`<img src="${url}" alt="Cartão-postal: ${t[2]}">`);
  if(self.Android?.shareImage)a.append(button("Compartilhar",()=>Android.shareImage(url.split(",")[1]),"primary"));a.append(button("Voltar",tripsBox));
}

/* truques: um a cada 5 treinos seus */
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
const TRICKS=()=>zGroup("truque"),workoutsAll=()=>tr().logs.length+tr().runs.length,tricksOpen=()=>Math.min(TRICKS().length,Math.floor(workoutsAll()/5));
function tricksBox(){
  const n=tricksOpen(),w=workoutsAll(),a=dialog("Truques",`<p>${zName()} aprende um truque a cada 5 treinos seus. ${n<TRICKS().length?`Faltam <b>${(n+1)*5-w}</b> para o próximo.`:"Ele sabe todos!"}</p>`);a.style.gridTemplateColumns="1fr 1fr";
  TRICKS().forEach((z,i)=>{const b=button(i<n?z.name:`🔒 ${(i+1)*5} treinos`,()=>{$("dlg").close();if(!$("den"))den("academia");setTimeout(()=>homePet()?.play(z),200)},i<n?"":"");b.disabled=i>=n;a.append(b)});a.closeBtn();a.lastChild.style.gridColumn="1/-1";
}
function checkTricks(){const n=tricksOpen();if(n>(xt().truques||0))setTimeout(()=>{if(tricksOpen()<=(xt().truques||0))return;saveXt(x=>{x.truques=n});toast(`🎓 ${zName()} aprendeu: ${TRICKS()[n-1].name}! Está na academia dele.`)},0)}

/* bichinho do Zeca */
const BUDDIES=[["cachorro","Cachorro","Au au!"],["gato","Gato","Miau!"],["coelho","Coelho","Squik!"],["papagaio","Papagaio","Louro quer banana!"],["tartaruga","Tartaruga","…"],["ourico","Ouriço","Fuf fuf!"],["hamster","Hamster","Nhec nhec!"]];
const buddyDays=()=>xt().bicho?.dias||0;
function petBox(){
  const b=xt().bicho;if(!b){const a=dialog("Bichinho do "+zName(),"<p>Escolha um filhote. Cuidem dele juntos: ele cresce um pouco a cada dia de carinho.</p>");a.style.gridTemplateColumns="repeat(3,1fr)";for(const[id,n]of BUDDIES)a.append(button(`${cimg(id,"width:60px;height:60px;object-fit:contain;background:none;min-height:0")}<small>${n}</small>`,()=>form("Nome do bichinho",[["n","Nome","text",n]],v=>{saveXt(x=>{x.bicho={id,n:String(v.n).trim().slice(0,14)||n,dias:0,d:""}});sfx("sparkle");if($("den")){drawDen();homePet().play("abraco");sayDen(`Oi, ${xt().bicho.n}! Vamos ser amigos.`)}})));a.closeBtn();a.lastChild.style.gridColumn="1/-1";return}
  const a=dialog(esc(b.n),`<div style="text-align:center">${cimg(b.id,"width:120px;background:none")}<p>${buddyDays()} dia(s) de carinho · ${buddyDays()>=14?"adulto":buddyDays()>=5?"crescendo":"filhote"}</p><p class="note">Toque nele em qualquer cômodo para fazer carinho.</p></div>`);
  a.append(button("✏️ Mudar o nome",()=>form("Nome do bichinho",[["n","Nome","text",b.n]],v=>{saveXt(x=>{x.bicho.n=String(v.n).trim().slice(0,14)||x.bicho.n});drawDen()})),button("🔄 Trocar de bicho",()=>form("Trocar? O novo começa como filhote.",[],()=>{saveXt(x=>{delete x.bicho});petBox()})));a.closeBtn();
}
function companion(r){
  let n=r.querySelector(".bicho");const b=xt().bicho;if(!b||moving)return n?.remove();
  if(!n){n=el("button","bicho");n.type="button";r.querySelector(".tray").before(n);n.onclick=()=>{const c=BUDDIES.find(q=>q[0]===xt().bicho.id);n.firstChild.animate?.([{transform:"none"},{transform:"translateY(-34px) rotate(-8deg) scale(1.08)"},{transform:"translateY(0) scale(1.1,.88)"},{transform:"none"}],{duration:480,easing:"ease-out"});sfx(b.id==="papagaio"?"birdChirp":"squish",{rate:1.5,volume:.6});vib([10,30,10]);sayDen(`${xt().bicho.n}: ${c[2]}`);const p=homePet();p.emit("❤️",800,820,90);p.aim([900,860]);setTimeout(()=>p.aim(null),900);if(xt().bicho.d!==todayK()){saveXt(x=>{x.bicho.d=todayK();x.bicho.dias=(x.bicho.dias||0)+1});care("carinho");sayDen(`${xt().bicho.n} adorou o carinho de hoje!`);companion(r)}}}
  const c=BUDDIES.find(q=>q[0]===b.id);n.setAttribute("aria-label",`${b.n}, ${c[1].toLowerCase()}: fazer carinho`);n.style.width=15+Math.min(14,buddyDays())*.7+"%";if(n.dataset.id!==b.id){n.dataset.id=b.id;n.innerHTML=cimg(b.id,"width:100%")}
}

/* sala e piscina */
const CHANNELS=["🌴","⚽","🍳","🦁","🎤","🚀","🎬"];let channel=0;
self.extraTray=(room,t,p)=>{
  if(moving){t.append(button("✅ Pronto",()=>moveMode(false),"primary"));return true}
  if(room==="sala"){
    t.append(Object.assign(thing("joystick","Mudar canal"),{onclick:()=>{channel=(channel+1)%CHANNELS.length;const c=$("den").querySelector(".canal");if(c)c.textContent=CHANNELS[channel];sfx("toggleOn",{volume:.5});vib(8);p.aim([800,150]);setTimeout(()=>p.aim(null),1200);p.play(["olha","pega","morder","susto","danca1","susto","sorrisao"][channel],{food:"🍿"});careSoon("papo")}}),
      dragger(thing("pipoca","Pipoca"),{move:(at,c)=>{c.p.hold_=near(at,MOUTH,230)?{e:"grande",m:"aberta"}:null},drop:at=>{if(near(at,MOUTH,240)){eat("🍿","Croc croc! Sem manteiga, tá?");careSoon("papo")}}}),
      Object.assign(thing("radio","Música"),{onclick:()=>{sfx("harp");p.play(one(["danca1","danca2","danca3","t_moonwalk"]));careSoon("papo")}}));return true}
  if(room==="piscina"){
    t.append(Object.assign(thing("canoa","Pular"),{onclick:()=>{p.play("mortal");setTimeout(()=>{if(!homePet())return;for(let i=0;i<9;i++)p.emit("💧",180+i*70,800,80);sfx("splash");vib([30,40,60]);sayDen("TCHIBUM!")},700);careSoon("bola")}}),
      Object.assign(thing("boia",xt().boia?"Tirar boia":"Boia"),{onclick:()=>{saveXt(x=>{x.boia=!x.boia});sfx("squish");drawDen()}}),dragger(thing("futebol","Bola"),{drop:(at,c,v)=>throwBall(c,v,"futebol")}),
      dragger(thing("balde","Água"),{drop:(at,c)=>{if(near(at,[400,400],420)){for(let i=0;i<8;i++)c.p.emit("💧",200+i*60,300,70);sfx("splash");c.p.play("sacudir");sayDen("Ei! Gelada!");careSoon("bola")}}}));return true}
  return false;
};

/* cozinhar: receita de verdade, com os ingredientes certos na panela */
function cookBox(d){
  if(!d){const a=dialog("Cozinhar com o "+zName(),'<p class="note">Escolha a receita. No fim dá para registrar, se você comer de verdade.</p>');a.style.gridTemplateColumns="1fr 1fr";for(const r of DISHES){const it=dishItems(r,1);a.append(button(`${esc(r[0])}<small>${Math.round(it.reduce((s,i)=>s+i.k,0))} kcal · ${Math.round(it.reduce((s,i)=>s+i.p,0))} g prot</small>`,()=>{$("dlg").close();cookBox(r)},"plan"))}a.closeBtn();a.lastChild.style.gridColumn="1/-1";return}
  const o=gameLayer("cozinhar",d[0]),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,say=el("p","fala","Arraste para a panela o que vai nesta receita."),pot=el("div","panelao",cimg("panelao")),shelf=el("div","ingred"),need=dishItems(d,1);o.append(st,say,pot,shelf);wear();touchPet(st,{full:1});let left_=need.length,miss=0;
  const bad=["🍬","🥤","🧦","🍟","🧸","🍭"].sort(()=>Math.random()-.5).slice(0,3).map(e=>({e,n:"Não vai"})),all=[...need.map(i=>({e:foodIcon(i.n)==="🍽️"?"🥣":foodIcon(i.n),n:i.n,g:i.g,ok:1})),...bad].sort(()=>Math.random()-.5);
  for(const i of all){const n=el("div","thing",`<em data-emoji>${i.e}</em><small>${esc(i.ok?i.n:{"🍬":"Bala","🥤":"Refrigerante","🧦":"Meia","🍟":"Batata frita","🧸":"Urso","🍭":"Pirulito"}[i.e])}</small>`);n.style.touchAction="none";
    n.onpointerdown=e=>{e.preventDefault();n.setPointerCapture(e.pointerId);const x=e.clientX,y=e.clientY;n.style.zIndex=9;vib(8);n.onpointermove=v=>{n.style.transform=`translate(${v.clientX-x}px,${v.clientY-y}px) scale(1.15)`};n.onpointerup=n.onpointercancel=v=>{n.onpointermove=n.onpointerup=n.onpointercancel=null;const r=pot.getBoundingClientRect(),hit=v.type==="pointerup"&&v.clientX>r.left-20&&v.clientX<r.right+20&&v.clientY>r.top-40&&v.clientY<r.bottom+20;if(hit)put(i,n);n.style.transform=n.style.zIndex=""}};shelf.append(n)}
  const put=(i,n)=>{if(!i.ok){miss++;sfx("buzzerWrong",{volume:.5});p.play("dedo");say.textContent=`${n.querySelector("small").textContent} não vai nessa receita!`;return}n.remove();left_--;sfx("splash",{volume:.5});vib(20);pot.animate?.([{transform:"scale(1.12,.9)"},{transform:"none"}],260);say.textContent=`${i.n}: ${i.g} g. Boa!`;if(!left_)stir()};
  const stir=()=>{shelf.remove();say.textContent="Agora mexa a panela em círculos!";let len=0,last=null;pot.style.touchAction="none";pot.onpointerdown=e=>{last=[e.clientX,e.clientY];pot.setPointerCapture(e.pointerId)};pot.onpointermove=e=>{if(!last)return;len+=Math.hypot(e.clientX-last[0],e.clientY-last[1]);last=[e.clientX,e.clientY];pot.style.transform=`rotate(${Math.sin(len/40)*7}deg)`;if(len%180<14){sfx("bubble",{volume:.3});vib(5)}if(len>2200){pot.onpointermove=null;done()}};pot.onpointerup=pot.onpointercancel=()=>last=null};
  const done=()=>{p.play("confete");sfx("levelUp");setTimeout(()=>{if(!o.isConnected)return;closeLayer(o);const k=Math.round(need.reduce((s,i)=>s+i.k,0)),g=Math.round(need.reduce((s,i)=>s+i.p,0)),a=dialog("Ficou pronto: "+esc(d[0]),`<p>${need.map(i=>`${esc(i.n)} ${i.g} g`).join(", ")}</p><p><b>${k} kcal · ${g} g de proteína</b></p>${prize("cozinha",Math.max(1,10-miss),miss?2:3)}`);a.append(button("Comi de verdade: registrar",()=>{$("dlg").close();confirmItems(need.map(i=>({...i,meal:$("meal").value})))},"primary"));a.closeBtn();if($("den"))drawDen()},1300)};
}
(()=>{const css=document.createElement("style");css.textContent=`
#den.mover .stage,#den.mover .veil{pointer-events:none;opacity:.35}#den.mover .bg img,#den.mover .room>img{pointer-events:auto;touch-action:none;cursor:grab;outline:2px dashed #ffd23f;outline-offset:3px;border-radius:8px}#den.mover .room>img{z-index:2}#den.mover .bg{z-index:1}#den.mover .bg.velho{display:none}#den.mover .tray{z-index:4}#den.mover .say{z-index:4}.pego{filter:drop-shadow(0 10px 8px #0008)}
#den .horta{position:absolute;inset:0;pointer-events:none}#den .horta span{position:absolute;bottom:112px;width:14%;height:52px;display:flex;align-items:flex-end;justify-content:center;border-bottom:13px solid #6b4226;border-radius:0 0 12px 12px}#den .horta img{max-height:62px;object-fit:contain;object-position:bottom;display:block}
#den .bicho{position:absolute;right:4%;bottom:100px;padding:0;border:0;background:none;z-index:2}#den .bicho img{display:block}
.canal{position:absolute;right:9%;top:24.5%;width:18%;text-align:center;font-size:34px}
#den[data-c=piscina] .stage{animation:boia 3.4s ease-in-out infinite;bottom:70px!important}@keyframes boia{50%{translate:0 9px;rotate:1.5deg}}#den .onda{position:absolute;left:0;right:0;bottom:0;height:31%;pointer-events:none;background:linear-gradient(#5cc9ecb8,#1c8fc4e0);border-top:5px solid #fff8;border-radius:50% 50% 0 0/14px 14px 0 0}
#den[data-c=piscina] .z-extra,#den[data-c=piscina] .z-shade{display:none}
@media (prefers-reduced-motion:reduce){#den[data-c=piscina] .stage{animation:none}}
#cozinhar{background:linear-gradient(#ffe3b0 55%,#b97a45 55%)}#cozinhar .stage{width:min(44vw,24vh)}.fala{margin:0;font-weight:800;text-align:center;background:#fff;border-radius:16px;padding:10px 14px}.panelao img{width:min(46vw,190px);display:block;pointer-events:none}.ingred{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:auto;max-width:420px}#cozinhar .thing{color:#2d1a0b;background:#fffc;border-radius:16px;padding:4px}
`;document.head.append(css)})();
