/* ---------- o macaco vivo: ofensiva, reações, sons, níveis e amigos ---------- */
(()=>{const css=document.createElement("style");css.textContent=`
#streak .top{display:grid;grid-template-columns:150px 1fr;gap:8px;align-items:center}
#streak .n{font-size:40px;font-weight:800;color:#ffa033;line-height:1}
#streak.off .n{color:var(--muted)}
.stage{position:relative;width:150px;aspect-ratio:1;cursor:pointer}
.stage>.fire{position:absolute;inset:-14% 2% 8%;opacity:.95}
#streak.wait .stage>.fire{opacity:.35}
.stage>.pet{position:absolute;inset:4%;transform-origin:50% 90%}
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
@keyframes zz{0%{opacity:0;transform:translate(-6px,10px)}50%{opacity:1}100%{opacity:0;transform:translate(8px,-18px)}}
@keyframes pop{from{transform:scale(.3);opacity:0}}
@keyframes fall{to{transform:translateY(105vh) rotate(700deg)}}
@media (prefers-reduced-motion:reduce){.stage *,#party *,.say{animation:none!important}.fly{display:none}}`;document.head.append(css)})();

const calm=()=>self.matchMedia?.("(prefers-reduced-motion:reduce)").matches;
const pref=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
/* desenha uma animação; a anterior só sai quando a nova já está pronta, para não piscar */
const seen=self.IntersectionObserver&&new IntersectionObserver(list=>{for(const e of list){const a=e.target.lottieItem;if(!a||a.still||calm())continue;e.isIntersecting?a.play():a.pause()}});
function anim(box,name,loop=true){
  if(box.classList.contains("pet"))return puppet(box,name);
  const now=box.lastElementChild;
  if(now?.lottieItem&&box.dataset.anim===name)return now.lottieItem;
  const old=[...box.children],layer=el("div","layer");layer.style.visibility="hidden";box.append(layer);box.dataset.anim=name;
  const art=JSON.parse(JSON.stringify(ANIM[name]));
  const a=lottie.loadAnimation({container:layer,renderer:"svg",loop,autoplay:!calm(),animationData:art});
  a.setSubframe(false); // sem isto o desenho some na fração final de cada volta
  layer.lottieItem=a;
  const show=()=>{layer.style.visibility="";
    for(const o of old){seen?.unobserve(o);o.lottieItem?.destroy();o.remove()}};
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
    if(d.water>=goals(k).w){xp+=10;goalsMet++}
  }
  const workouts=(data.treino?.logs?.length||0)+(data.treino?.runs?.length||0);
  xp+=workouts*25;goalsMet+=workouts;
  const level=Math.floor(Math.sqrt(xp/50))+1,base=50*(level-1)**2,next=50*level**2;
  return{xp,level,pct:Math.round((xp-base)/(next-base)*100),left:next-xp,bananas:Math.max(0,goalsMet+(data.extra?.bonus||0)-(data.extra?.spent||0)-(+pref("bananas")||0))};
}

/* o que ele fala vem dos registros: cada assunto tem um peso e mais de um jeito de dizer */
function topics(s=streakInfo()){
  const t=todayK(),d=day(t),g=goals(),k=Math.round(total(d,"k")),p=Math.round(total(d,"p")),w=d.water,m=nowMin(),wd=new Date().getDay(),L=[],put=(id,peso,...say)=>L.push({id,peso,say}),pl=(n,a,b)=>`${n} ${n===1?a:b}`,liters=ml=>ml>=1000?kgFmt(Math.round(ml/100)/10)+" L":ml+" ml";
  const logs=tr().logs,runs=tr().runs,today=logs.filter(l=>l.d===t).at(-1),run=runs.filter(r=>r.d===t).at(-1),last=d.items.at(-1),name=last&&last.n.split(",")[0].toLowerCase(),gap=last?.t?(Date.now()-last.t)/36e5:0,eat=self.often?[...often(45).values()]:[];
  if(self.zecaSays)zecaSays().forEach(x=>put("modo",100,x));
  if(!d.items.length){if(m<660)put("cafe",80,"Bom dia! O que teve de café?","Dormiu bem? Me conta o café da manhã.");else put("nada",80,`Já são ${Math.floor(m/60)} h e eu não sei o que você comeu.`,"Hoje ainda tá em branco. O que você já comeu?","Conta pra mim: o que teve hoje?")}
  else{
    if(gap>4.5&&m<bedMin()-60)put("intervalo",70,`Faz ${Math.floor(gap)} h que a gente comeu ${name}. Bateu fome?`,`Do último lanche pra cá já foram ${Math.floor(gap)} h.`);
    const lp=Math.round(g.p-p),lk=Math.round(g.k-k),src=eat.filter(f=>f.c>1&&f.g>=30&&f.f[2]>=12&&f.f[1]<300).sort((a,b)=>b.c*b.f[2]-a.c*a.f[2])[0];
    if(lp>8){if(src)put("prot",lp>g.p*.5&&m>1020?68:55,`Faltam ${lp} g de proteína: dá uns ${Math.round(lp/src.f[2]*10)*10} g de ${src.n.split(",")[0].toLowerCase()}.`);put("prot2",40,`Proteína em ${p} de ${g.p} g.`,`Mais ${lp} g de proteína e a gente fecha.`)}else put("provaok",50,"Proteína batida!",`${p} g de proteína hoje. Assim o músculo agradece.`);
    if(lk<0)put("passou",60,`Passamos ${pt(-lk)} kcal. Um dia só não estraga nada.`,"Passou um pouco hoje. Amanhã a gente volta pro plano.");else if(lk<250)put("quase",52,`Só cabem mais ${lk} kcal hoje.`,`Tá quase no limite: ${lk} kcal.`);else put("cabe",38,`Ainda cabem ${pt(lk)} kcal.`,`${pt(k)} kcal até agora, sobra ${pt(lk)}.`);
  }
  const due=g.w*clamp((m-420)/Math.max(300,bedMin()-480));
  if(w>=g.w)put("aguaok",44,"Água do dia completa!",`${liters(w)} de água. Tô refrescado.`);else if(due-w>400)put("agua",62,`Pra essa hora faltam ${liters(Math.round((due-w)/50)*50)} de água.`,`A água ficou pra trás: ${liters(w)} de ${liters(g.w)}.`);else if(w)put("agua2",34,`Água no ritmo: ${liters(w)}.`,`Faltam ${liters(g.w-w)} de água até a noite.`);
  if(today){const v=today.ex.reduce((a,e)=>a+e.sets.reduce((b,q)=>b+num(q.kg)*num(q.reps),0),0);put("treinou",58,v?`Hoje a gente levantou ${pt(v)} kg no total!`:"Treino de hoje: feito!","Treino feito. Agora é comer bem e dormir.")}
  else if(run)put("correu",58,`${kgFmt(Math.round(run.m/100)/10)} km corridos hoje. Boa!`);
  else{const plan=(self.plansNow?.()||PLANS).find(q=>q[0]===wd);if(plan&&m<1290){const up=plan[2].map(q=>Array.isArray(q)?q:[q,10]).map(q=>[q[0],advice(...q)]).find(q=>q[1].act==="subir");put("treino",64,`Hoje é ${plan[1].split("·").at(-1).trim()}. Bora?`,...(up?[`No treino de hoje, ${exName(up[0]).toLowerCase()} sobe para ${kgFmt(up[1].kg)} kg.`]:[]))}
    else if(logs.at(-1)?.d===dayAt(-1))put("folga",36,"Ontem teve treino. Hoje o corpo tá construindo.")}
  if(s.n&&!s.done&&m>1080)put("fogo",85,`O fogo de ${pl(s.n,"dia","dias")} ainda não tá garantido hoje.`);
  if(s.done&&s.n>2){const next=[7,14,30,50,100,150,200,300,365].find(q=>q>s.n);put("ofensiva",30,...(next&&next-s.n<=5?[`Faltam ${pl(next-s.n,"dia","dias")} para ${next} seguidos!`]:[]),`${s.n} dias seguidos comigo.`)}
  const sleep=xt().sleep[t];if(sleep&&sleep<6.5)put("sono",48,`Você dormiu ${kgFmt(sleep)} h. Hoje a cama vem mais cedo.`);
  const mk=t.slice(0,7),n=logs.filter(l=>l.d.startsWith(mk)).length;if(n>2)put("mes",24,`Já são ${n} treinos neste mês.`);
  const pr=dayAt(-1),yd=day(pr);if(yd.items.length&&m<840){const yp=Math.round(total(yd,"p")),yg=goals(pr).p;put("ontem",32,yp>=yg*.95?`Ontem batemos a proteína: ${yp} g.`:`Ontem ficaram faltando ${yg-yp} g de proteína.`)}
  const W=(data.corpo?.log||[]).filter(e=>num(e.peso)&&e.d>=dayAt(-35)).sort((a,b)=>a.d<b.d?-1:1);if(W.length>1){const f=num(W.at(-1).peso)-num(W[0].peso);if(Math.abs(f)>=.4)put("peso",22,`${f<0?"Menos":"Mais"} ${kgFmt(Math.round(Math.abs(f)*10)/10)} kg na balança em um mês.`)}
  if(m>=bedMin()-60)put("noite",46,"Tá ficando tarde. Já já é hora de dormir.");
  return L.sort((a,b)=>b.peso-a.peso);
}
/* primeiro o que importa agora e ainda não foi dito; a mesma frase só volta quando as outras acabam */
const told=()=>{const q=mem.get("falas");return q?.d===todayK()?q:{d:todayK(),n:0,l:{}}};
function phrase(s){const q=told().l,all=topics(s).map(t=>{const say=t.say.slice().sort((a,b)=>(q[a]||0)-(q[b]||0))[0];return{say,seen:q["#"+t.id]||0,peso:t.peso}});return all.sort((a,b)=>a.seen-b.seen||b.peso-a.peso).map(x=>x.say)}
function speak(s){const text=phrase(s)[0]||"Oi! Me conta o que comeu.",q=told(),id=topics(s).find(t=>t.say.includes(text))?.id;q.n++;q.l[text]=q.n;if(id)q.l["#"+id]=q.n;mem.set("falas",q);return text}

/* comida e água voam em arco até a boca dele */
function fly(emoji,target){
  if(calm()||!target?.offsetParent)return;
  const to=target.getBoundingClientRect(),x1=to.left+to.width*.38,y1=to.top+to.height*.56;
  for(let i=0;i<3;i++){
    const f=el("span","fly",emoji),x0=innerWidth*(.3+.2*i),y0=innerHeight*.8,mid=[(x0+x1)/2+(i-1)*50,Math.min(y0,y1)-60];f.style.cssText="left:0;top:0;transition:none";document.body.append(f);
    const at=(x,y,k)=>`translate(${x-17}px,${y-17}px) scale(${k})`,p=[...Array(9)].map((_,n)=>{const q=n/8,a=(1-q)**2,b=2*q*(1-q),c=q*q;return{transform:at(a*x0+b*mid[0]+c*x1,a*y0+b*mid[1]+c*y1,1.15-.75*q*q),opacity:q>.85?.3:1}});
    f.animate(p,{duration:520,delay:i*80,easing:"cubic-bezier(.35,.1,.6,1)",fill:"both"}).onfinish=()=>f.remove();
  }
}
/* só se anima quando acontece algo: grupo é o tipo de acontecimento (ver ZECA em zeca.js) */
function act(text,kind,group,opts){
  const s=$("streak")?.querySelector(".stage");if(!s)return;
  const p=s.querySelector(".pet").puppet;p.play(ZECA.some(z=>z.id===group)?group:p.pick(group),opts);
  if(text){const b=$("streak").querySelector(".say");b.textContent=text;b.style.animation="none";void b.offsetWidth;b.style.animation=""}
  if(kind){sound(kind);vib(30)}
}
const petFor=s=>myPet(s.best);
function tapPet(){act(speak(streakInfo()),"toque","toque")}
const poke=(st,group="toque",opts)=>{const p=st.querySelector(".pet").puppet;p.play(ZECA.some(z=>z.id===group)?group:p.pick(group),opts)};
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
  setTimeout(()=>{if(st.isConnected)poke(st,"festa")},500);
  sound("festa");vib([60,60,60,60,200])
}
function closeLayer(node){node.querySelectorAll("*").forEach(n=>{if(n.lottieItem){seen?.unobserve(n);n.lottieItem.destroy()}n.puppet?.end()});node.remove()}

let streakKey="",last=null;
function renderMacaco(){
  const box=$("streak");if(!box||!ready)return;
  const s=streakInfo(),g=progress(),pet=petFor(s),key=JSON.stringify([s,g,pet,self.zecaMode?.()]);
  if(!box.firstChild){
    box.innerHTML=`<div class="top"><div class="spot"></div><div><div class="n"></div><small class="status"></small><div class="week"></div></div></div><div class="say"></div><div class="lv"><small class="note"></small><div class="xp"><i></i></div></div>`;
  }
  if(key!==streakKey){
    streakKey=key;box.classList.toggle("off",!s.done);box.classList.toggle("wait",!s.done&&!!s.n);
    const spot=box.querySelector(".spot");
    if(spot.dataset.k!==pet+s.done+!!s.n+self.zecaMode?.()){ // só recria a animação quando o humor muda
      spot.dataset.k=pet+s.done+!!s.n+self.zecaMode?.();
      let st=spot.firstChild;const fire=s.done||s.n>0,asleep=self.zecaMode?.()==="sono";
      if(!st){st=stage(pet,fire,asleep);self.touchPet?touchPet(st,{home:1}):st.onclick=()=>tapPet();spot.append(st)}
      else{
        anim(st.querySelector(".pet"),pet);
        const f=st.querySelector(".fire");f.hidden=!fire;if(fire)anim(f,"fogo");
        st.querySelector(".zzz")?.remove();if(asleep)st.append(el("span","zzz","Zz"));
      }
      if(!eating)box.querySelector(".say").textContent=s.n?speak(s):"Oi! Me conta o que comeu e a gente acende o fogo.";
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
  const now={day:today,done:s.done,items:d.items?.length||0,water:d.water||0,k:total({items:d.items||[]},"k"),w,runs:data.treino?.runs?.length||0,level:g.level};
  const was=last;last=now;
  if(!was||was.day!==today)return;
  const spot=box.querySelector(".stage"),goal=goals();
  const ate=now.items>was.items?d.items.slice(was.items):null;if(ate)petEats(ate);if(now.water>was.water&&was.water>=0)petDrinks(now.water-was.water);
  const after=f=>ate?serve([{then:f}]):f(); // primeiro ele come, depois comemora
  if(!was.done&&now.done&&pref("festa")!==today){pref("festa",today);after(()=>party(streakInfo(),true))}
  else if(now.level>was.level)after(()=>act(`Subi para o nível ${now.level}! 🎉`,"festa","festa"));
  else if(now.runs>was.runs)act("Que corrida! 🏃","forca","corrida");
  else if(now.w>was.w)act("Treino feito! Olha o monstro! 💪","forca","treino");
  else if(now.k>goal.k&&was.k<=goal.k)after(()=>act("Passou das calorias… amanhã a gente ajusta 💛","ops","ops"));
}
