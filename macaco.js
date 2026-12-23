/* ---------- o macaco vivo: ofensiva, reações, sons, níveis e amigos ---------- */
(()=>{const css=document.createElement("style");css.textContent=`
#streak .top{display:grid;grid-template-columns:150px 1fr;gap:8px;align-items:center}
#streak .n{font-size:40px;font-weight:800;color:#ffa033;line-height:1}
#streak.off .n{color:var(--muted)}
.stage{position:relative;width:150px;aspect-ratio:1;cursor:pointer}
.stage>.fire{position:absolute;inset:-14% 2% 8%;opacity:.95}
#streak.wait .stage>.fire{opacity:.35}
.stage>.pet{position:absolute;inset:4%;transform-origin:50% 90%}
.stage.boing>.pet{animation:boing .7s cubic-bezier(.3,1.7,.4,1)}
.layer{position:absolute;inset:0}.pet .layer svg{overflow:visible}.mini{position:relative}
.stage>.zzz{position:absolute;right:0;top:0;font-weight:900;color:#93c5fd;font-size:22px;animation:zz 2.6s ease-in-out infinite}
.say{margin:10px 0 0;padding:10px 12px;border-radius:14px;background:var(--soft);font-size:14px;position:relative;animation:pop .35s cubic-bezier(.3,1.8,.4,1)}
.say::before{content:"";position:absolute;left:60px;top:-7px;border:7px solid transparent;border-top:0;border-bottom-color:var(--soft)}
.xp{height:10px;border-radius:9px;background:var(--soft);overflow:hidden;margin-top:6px}
.xp i{display:block;height:100%;background:linear-gradient(90deg,#7dd666,#ffd23f);transition:width 1s cubic-bezier(.3,1.4,.4,1)}
.week{display:flex;gap:5px;margin-top:8px}
.week span{flex:1;text-align:center;font-size:11px;color:var(--muted)}
.week i{display:block;aspect-ratio:1;max-width:24px;margin:2px auto 0;border-radius:50%;background:var(--soft);font-style:normal;font-size:12px;line-height:2}
.week .ok i{background:linear-gradient(#ffd23f,#ffa033);color:#3b1600}
.week .hoje i{outline:2px solid #ffa033;outline-offset:1px}
.fly{position:fixed;z-index:30;font-size:34px;pointer-events:none;transition:transform .8s cubic-bezier(.4,-.4,.5,1),opacity .8s}
#party,#den{position:fixed;inset:0;z-index:20;background:#0b1511fa;display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px;text-align:center;color:#e8f4ec;overflow:auto}
#party{justify-content:center;overflow:hidden}
#party>:not(.fire):not(u){position:relative;z-index:1}
#party .stage,#den .stage{width:min(280px,76vw);flex:none}
#party .big{font-size:80px;font-weight:900;color:#ffa033;line-height:1;animation:pop .6s cubic-bezier(.2,1.8,.4,1)}
#party button,#den>button,#den>.say{width:100%;max-width:340px;flex:none}
#party>u{position:absolute;top:-20px;width:9px;height:15px;text-decoration:none;animation:fall 2.6s linear infinite}
.friends{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:340px;flex:none}
.friends button{display:flex;flex-direction:column;align-items:center;padding:6px;font-size:12px;border:2px solid transparent;background:#18221d;color:#e8f4ec}
.friends button.sel{border-color:#7dd666}
.friends button:disabled{opacity:.35;filter:grayscale(1)}
.friends .mini{width:64px;height:64px}
@keyframes boing{30%{transform:scale(1.18,.8)}55%{transform:scale(.88,1.14) translateY(-12px)}80%{transform:scale(1.05,.95)}}
@keyframes zz{0%{opacity:0;transform:translate(-6px,10px)}50%{opacity:1}100%{opacity:0;transform:translate(8px,-18px)}}
@keyframes pop{from{transform:scale(.3);opacity:0}}
@keyframes fall{to{transform:translateY(105vh) rotate(700deg)}}
@media (prefers-reduced-motion:reduce){.stage *,#party *,.say{animation:none!important}.fly{display:none}}`;document.head.append(css)})();

const calm=()=>self.matchMedia?.("(prefers-reduced-motion:reduce)").matches;
const pref=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
/* desenha uma animação; a anterior só sai quando a nova já está pronta, para não piscar */
const seen=self.IntersectionObserver&&new IntersectionObserver(list=>{for(const e of list){const a=e.target.lottieItem;if(!a||a.still||calm())continue;e.isIntersecting?a.play():a.pause()}});
function anim(box,name,loop=true){
  const now=box.lastElementChild;
  if(now?.lottieItem&&box.dataset.anim===name)return now.lottieItem;
  const old=[...box.children],layer=el("div","layer");layer.style.visibility="hidden";box.append(layer);box.dataset.anim=name;
  const art=JSON.parse(JSON.stringify(ANIM[name]));
  /* marca a cabeça, para o chapéu da loja acompanhar o movimento */
  if(box.classList.contains("pet"))for(const l of[...art.layers,...(art.assets||[]).flatMap(x=>x.layers||[])])if(/^head $/i.test(l.nm))l.cl="mkhead";
  const a=lottie.loadAnimation({container:layer,renderer:"svg",loop,autoplay:!calm(),animationData:art});
  a.setSubframe(false); // sem isto o desenho some na fração final de cada volta
  layer.lottieItem=a;
  const show=()=>{layer.style.visibility="";
    /* a moldura da animação cortava o chapéu */
    if(box.classList.contains("pet"))layer.querySelectorAll("g[clip-path]").forEach(g=>{const c=layer.querySelector(g.getAttribute("clip-path").replace(/^url\((.*)\)$/,"$1"));if(c?.firstElementChild?.tagName==="rect")g.removeAttribute("clip-path")});
    for(const o of old){seen?.unobserve(o);o.lottieItem?.destroy();o.remove()}requestAnimationFrame(()=>self.wear?.())};
  a.isLoaded?show():a.addEventListener("DOMLoaded",show);
  seen?.observe(layer);return a;
}
function stage(pet,fire,asleep){
  const s=el("div","stage"),f=el("div","fire"),p=el("div","pet");s.append(f,p);
  if(fire)anim(f,"fogo");anim(p,pet);
  if(asleep)s.append(el("span","zzz","Zz"));
  return s;
}
/* sons curtos feitos na hora (sem arquivos) */
let audio;
function sound(kind){
  if(pref("som")==="0")return;
  try{
    audio=audio||new AudioContext();audio.resume();
    const notes={toque:[[520,.07],[740,.09]],comer:[[300,.06],[240,.06],[420,.1]],agua:[[900,.05],[1200,.09]],forca:[[110,.14],[95,.14],[130,.2]],festa:[[523,.1],[659,.1],[784,.1],[1047,.25]],ops:[[330,.12],[220,.22]]}[kind]||[];
    let t=audio.currentTime;
    for(const[f,d]of notes){const o=audio.createOscillator(),g=audio.createGain();o.type=kind==="forca"?"square":"triangle";o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d);t+=d*.85}
  }catch{}
}

/* amigos liberados pelo recorde de dias */
const FRIENDS=[["macaco","Zeca",0],["olhos","Tímido",3],["boca","Fofoqueiro",7],["ouvidos","Zen",10],["orango","Vovô",14],["gorila","Monstrão",30]];
const myPet=best=>{const f=FRIENDS.find(f=>f[0]===pref("bicho"));return f&&best>=f[2]?f[0]:"macaco"};

/* experiência, nível e bananas saem dos próprios registros */
function progress(){
  const g=goals();let xp=0,goalsMet=0;
  for(const[k,d]of Object.entries(data)){
    if(!/^\d{4}-\d\d-\d\d$/.test(k))continue;
    if(d.items?.length){xp+=10;if(total(d,"p")>=g.p*.9){xp+=15;goalsMet++}}
    if(d.water>=g.w){xp+=10;goalsMet++}
  }
  const workouts=(data.treino?.logs?.length||0)+(data.treino?.runs?.length||0);
  xp+=workouts*25;goalsMet+=workouts;
  const level=Math.floor(Math.sqrt(xp/50))+1,base=50*(level-1)**2,next=50*level**2;
  return{xp,level,pct:Math.round((xp-base)/(next-base)*100),left:next-xp,bananas:Math.max(0,goalsMet+(data.extra?.bonus||0)-(data.extra?.spent||0)-(+pref("bananas")||0))};
}

/* o que o macaco fala: sempre sobre o dia de hoje */
function phrase(s){
  const d=data[iso(new Date())]||{},g=goals(),k=Math.round(total({items:d.items||[]},"k")),p=Math.round(total({items:d.items||[]},"p")),w=d.water||0,day=new Date().getDay();
  const list=[];
  if(!d.items?.length)list.push("Uh uh! Ainda não me contou o que comeu.","Tô com fome de saber: o que foi o café?");
  else{
    if(p<g.p)list.push(`Faltam ${g.p-p} g de proteína. Bora de ovo ou frango?`);else list.push("Proteína batida! Tá ficando forte 💪");
    list.push(k>g.k?`Passamos ${k-g.k} kcal hoje. Amanhã a gente ajusta.`:`Ainda cabem ${g.k-k} kcal.`);
  }
  list.push(w<g.w?`Um gole d'água? Faltam ${g.w-w} ml.`:"Água em dia. Refrescado!");
  if([1,3,5].includes(day))list.push("Hoje é dia de treino! 🏋️ Uma hora e pronto.");
  if(s.n)list.push(`${s.n} dia(s) seguidos. Não me deixa apagar o fogo!`);
  list.push("Faz cócegas! 🙈","Toca de novo que eu faço outra gracinha.");
  return list;
}

/* comida, água e treino voando até o macaco */
function fly(emoji,target){
  if(calm()||!target?.offsetParent)return;
  const to=target.getBoundingClientRect();
  for(let i=0;i<5;i++){
    const f=el("span","fly",emoji);f.style.left=Math.random()*80+10+"vw";f.style.top="78vh";document.body.append(f);
    setTimeout(()=>{const r=f.getBoundingClientRect();f.style.transform=`translate(${to.left+to.width/2-r.left-17}px,${to.top+to.height/2-r.top}px) scale(.4) rotate(360deg)`;f.style.opacity=".2"},30+i*90);
    setTimeout(()=>f.remove(),900+i*90);
  }
}
let backTimer;
function act(name,text,kind){
  const s=$("streak")?.querySelector(".stage");if(!s)return;
  clearTimeout(backTimer);
  const p=s.querySelector(".pet");anim(p,name);
  s.classList.remove("boing");void s.offsetWidth;s.classList.add("boing");
  if(text){const b=$("streak").querySelector(".say");b.textContent=text;b.style.animation="none";void b.offsetWidth;b.style.animation=""}
  if(kind){sound(kind);try{navigator.vibrate?.(30)}catch{}}
  backTimer=setTimeout(()=>{s.classList.remove("boing");const now=streakInfo();anim(p,petFor(now))},4000);
}
const petFor=s=>s.done?myPet(s.best):s.n?"ouvidos":"olhos";
let taps=0,said=0;
function tapPet(){
  const s=streakInfo(),open=FRIENDS.filter(f=>s.best>=f[2]).map(f=>f[0]),tricks=[...new Set([myPet(s.best),"macaco","boca","olhos","ouvidos",...open])];
  const list=phrase(s);
  act(tricks[taps++%tricks.length],list[said++%list.length],"toque");
}
function streakInfo(){
  const active=new Set(Object.keys(data).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&data[k].items?.length));
  for(const l of[...(data.treino?.logs||[]),...(data.treino?.runs||[])])active.add(l.d);
  const at=back=>{const x=new Date();x.setHours(12);x.setDate(x.getDate()-back);return iso(x)};
  const done=active.has(at(0));
  /* a cada 7 dias seguidos ganha um protetor (máx. 2); um dia perdido gasta um em vez de zerar */
  let n=0,best=0,shield=0,used=new Set();
  const first=[...active].sort()[0];
  if(first)for(let t=Date.parse(first+"T12:00:00Z"),end=Date.parse(at(0)+"T12:00:00Z");t<=end;t+=864e5){
    const k=new Date(t).toISOString().slice(0,10);
    if(active.has(k)){n++;best=Math.max(best,n);if(n%7===0)shield=Math.min(2,shield+1)}
    else if(k!==at(0)){if(n&&shield){shield--;used.add(k)}else{n=0;shield=0}}
  }
  const monday=(new Date().getDay()+6)%7;
  const week=["S","T","Q","Q","S","S","D"].map((l,i)=>({l,ok:i<=monday&&active.has(at(monday-i)),today:i===monday}));
  week.forEach((d,i)=>d.ice=i<=monday&&used.has(at(monday-i)));
  return{n,done,best,shield,week,mood:done?"feliz":n?"espera":"dorme"};
}
function party(s,celebrate){
  $("party")?.remove();
  const p=el("div");p.id="party";
  const next=[3,7,14,30,50,100,200,365].find(m=>m>s.n)||s.n+100;
  const boom=el("div","fire");boom.style.cssText="position:absolute;inset:0;pointer-events:none;opacity:.7";
  const st=stage(myPet(s.best),true);
  p.append(boom,st,el("div","big",String(s.n)),el("h2",null,s.n===1?"dia seguido":"dias seguidos"),el("p",null,s.n===1?"Começou a ofensiva!":"Mandou bem! Mais um dia."),el("p","note",`🧊 Protetores: ${s.shield} de 2 · Recorde: ${s.best} · Próxima meta: ${next} dias`));
  p.querySelector("h2").style.cssText="color:#e8f4ec;font-size:20px";
  if(celebrate)anim(boom,"festa");
  for(let i=0;i<40;i++){const c=el("u");c.style.cssText=`left:${Math.random()*100}%;background:${["#ffd23f","#ffa033","#7dd666","#33d1f7","#ff8b65"][i%5]};animation-delay:${Math.random()*2}s`;p.append(c)}
  const ok=el("button","primary","Continuar");ok.onclick=()=>closeLayer(p);p.append(ok);
  document.body.append(p);
  sound("festa");try{navigator.vibrate?.([60,60,60,60,200])}catch{}
}
function closeLayer(node){node.querySelectorAll("*").forEach(n=>{if(n.lottieItem){seen?.unobserve(n);n.lottieItem.destroy()}});node.remove()}

/* cantinho do macaco: dar banana, escolher o amigo, ligar o som */
function den(){
  const old=$("den"),scroll=old?.scrollTop||0;if(old)old.id="";
  const s=streakInfo(),g=progress(),pet=myPet(s.best),p=el("div");p.id="den";
  const st=stage(pet,s.done),bubble=el("div","say",g.bananas?`Você tem ${g.bananas} banana(s). Me dá uma?`:"Bata metas e treinos para ganhar bananas.");
  st.onclick=()=>{st.classList.remove("boing");void st.offsetWidth;st.classList.add("boing");sound("toque")};
  const title=el("h2",null,`${FRIENDS.find(f=>f[0]===pet)[1]} · ${PHASES[phase()][0]} · nível ${g.level}`);title.style.cssText="color:#e8f4ec;font-size:20px";
  const feed=el("button","primary",`🍌 Dar banana (${g.bananas})`);feed.disabled=!g.bananas;
  feed.onclick=()=>{pref("bananas",(+pref("bananas")||0)+1);fly("🍌",st);sound("comer");st.classList.remove("boing");void st.offsetWidth;st.classList.add("boing");const left=progress().bananas;feed.textContent=`🍌 Dar banana (${left})`;feed.disabled=!left;bubble.textContent=["Nham nham! 😋","Que banana boa!","Uh uh ah ah!"][left%3]};
  const friends=el("div","friends");
  for(const[id,name,need]of FRIENDS){
    const b=el("button",id===pet?"sel":""),m=el("div","mini"),open=s.best>=need;b.disabled=!open;
    b.append(m,el("span",null,open?name:`🔒 ${need} dias`));b.onclick=()=>{pref("bicho",id);streakKey="";renderMacaco();den()};friends.append(b);
    const a=anim(m,id);a.still=true;a.goToAndStop(0,true);
  }
  const mute=el("button",null,pref("som")==="0"?"🔇 Som desligado":"🔊 Som ligado");mute.onclick=()=>{pref("som",pref("som")==="0"?"1":"0");sound("toque");den()};
  const close=el("button",null,"Voltar");close.onclick=()=>closeLayer(p);
  const extra=el("div","grid2");extra.style.cssText="width:100%;max-width:340px;flex:none";
  extra.append(button("💬 Conversar",()=>chat()),button("🛍️ Loja",()=>shop()),button("🛋️ Decorar",()=>houseShop()),button("🏅 Medalhas",()=>album()));
  p.append(room(st),title,bubble,feed,extra,friends,mute,close,el("small","note","Animações: Google Noto Emoji (CC BY 4.0). Móveis: Microsoft Fluent Emoji (MIT)"));
  /* a tela nova entra por baixo da antiga, que sai logo depois */
  if(old){old.before(p);setTimeout(()=>closeLayer(old),120)}else document.body.append(p);
  p.scrollTop=scroll;
}

let streakKey="",last=null;
function renderMacaco(){
  const box=$("streak");if(!box||!ready)return;
  const s=streakInfo(),g=progress(),pet=petFor(s),key=JSON.stringify([s,g,pet]);
  if(!box.firstChild){
    box.innerHTML=`<div class="top"><div class="spot"></div><div><div class="n"></div><small class="status"></small><div class="week"></div></div></div><div class="say"></div><div class="lv"><small class="note"></small><div class="xp"><i></i></div></div><button class="wide" style="margin-top:10px">🏠 Cantinho do macaco</button>`;
    box.querySelector("button").onclick=den;
  }
  if(key!==streakKey){
    streakKey=key;box.classList.toggle("off",!s.done);box.classList.toggle("wait",!s.done&&!!s.n);
    const spot=box.querySelector(".spot");
    if(spot.dataset.k!==pet+s.done+!!s.n){ // só recria a animação quando o humor muda
      spot.dataset.k=pet+s.done+!!s.n;
      let st=spot.firstChild;const fire=s.done||s.n>0,asleep=!s.done&&!s.n;
      if(!st){st=stage(pet,fire,asleep);st.onclick=tapPet;spot.append(st)}
      else{
        anim(st.querySelector(".pet"),pet);
        const f=st.querySelector(".fire");f.hidden=!fire;if(fire)anim(f,"fogo");
        st.querySelector(".zzz")?.remove();if(asleep)st.append(el("span","zzz","Zz"));
      }
      box.querySelector(".say").textContent=s.done?"Uh uh! Dia garantido. Toca em mim!":s.n?"Ei, hoje ainda não vi nada. O fogo tá baixando!":"Zzz… registre algo para me acordar.";
    }
    box.querySelector(".n").textContent="🔥 "+s.n;
    box.querySelector(".status").textContent=s.done?"Ofensiva garantida hoje!":s.n?"Falta registrar hoje":"Ofensiva apagada";
    box.querySelector(".week").innerHTML=s.week.map(d=>`<span class="${d.ok?"ok":""}${d.today?" hoje":""}">${d.l}<i>${d.ok?"✓":d.ice?"🧊":""}</i></span>`).join("");
    box.querySelector(".lv small").textContent=`Nível ${g.level} · faltam ${g.left} XP · 🍌 ${g.bananas}`;
    box.querySelector(".xp i").style.width=g.pct+"%";
  }
  self.Android?.mascot?.(s.mood,s.n);
  /* reage ao que acabou de ser registrado hoje */
  const today=iso(new Date()),d=data[today]||{},w=(data.treino?.logs?.length||0)+(data.treino?.runs?.length||0);
  const now={day:today,done:s.done,items:d.items?.length||0,water:d.water||0,k:total({items:d.items||[]},"k"),w,level:g.level};
  const was=last;last=now;
  if(!was||was.day!==today)return;
  const spot=box.querySelector(".stage"),goal=goals();
  if(!was.done&&now.done&&pref("festa")!==today){pref("festa",today);party(s,true)}
  else if(now.level>was.level)act("macaco",`Subi para o nível ${now.level}! 🎉`,"festa");
  else if(now.w>was.w)act("gorila","Treino feito! Olha o monstro! 🦍","forca");
  else if(now.k>goal.k&&was.k<=goal.k)act("olhos","Passou das calorias… nem quero ver 🙈","ops");
  else if(now.items>was.items){act("macaco","Nham! Anotado.","comer");fly("🍌",spot)}
  else if(now.water>was.water){act("boca",now.water>=goal.w?"Meta de água batida! 💧":"Glub glub!","agua");fly("💧",spot)}
}
