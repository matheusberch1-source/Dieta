/* ---------- ofensiva com o macaco: dias seguidos registrando comida ou treino ---------- */
(()=>{const css=document.createElement("style");css.textContent=`
#streak{display:grid;grid-template-columns:120px 1fr;gap:10px;align-items:center;cursor:pointer}
#streak .n{font-size:40px;font-weight:800;color:#fb923c;line-height:1}
#streak.off .n{color:var(--muted)}
.week{display:flex;gap:5px;margin-top:8px}
.week span{flex:1;text-align:center;font-size:11px;color:var(--muted)}
.week i{display:block;aspect-ratio:1;max-width:24px;margin:2px auto 0;border-radius:50%;background:var(--soft);font-style:normal;font-size:12px;line-height:2}
.week .ok i{background:linear-gradient(#fbbf24,#f97316);color:#3b1600}
.week .hoje i{outline:2px solid #fb923c;outline-offset:1px}
.mk{width:100%;height:auto;overflow:visible;cursor:pointer}
.mk *{transform-box:view-box}
.mk .all{transform-origin:100px 196px;animation:idle 2.4s cubic-bezier(.45,0,.55,1) infinite}
.mk .head{transform-origin:100px 128px;animation:sway 4.8s cubic-bezier(.45,0,.55,1) infinite}
.mk .earL{transform-origin:46px 86px;animation:ear 3.1s infinite}
.mk .earR{transform-origin:154px 86px;animation:ear 3.1s .12s infinite reverse}
.mk .lids{transform-origin:100px 84px;animation:blink 4s infinite}
.mk .pupils{animation:glance 6s infinite}
.mk .brows{animation:brow 4.8s infinite}
.mk .tail{transform-origin:128px 176px;animation:tail 1.6s cubic-bezier(.45,0,.55,1) infinite alternate}
.mk .armL{transform-origin:70px 142px}.mk .armR{transform-origin:130px 142px}
.mk .flame{transform-origin:100px 196px;animation:flame .62s cubic-bezier(.45,0,.55,1) infinite alternate}
.mk .flame2{transform-origin:100px 190px;animation:flame .43s ease-in-out infinite alternate-reverse}
.mk .flame3{transform-origin:100px 186px;animation:flame .31s ease-in-out infinite alternate}
.mk .ember{animation:ember 1.7s ease-out infinite}
.mk .shadow{transform-origin:100px 201px;animation:shadow 2.4s ease-in-out infinite}
.mk.feliz .armR{animation:wave 1.8s cubic-bezier(.45,0,.55,1) infinite}
.mk.feliz .all{animation:bounce 1.8s infinite}
.mk.feliz .shadow{animation:shadowJump 1.8s infinite}
.mk.espera .flame,.mk.espera .flame2,.mk.espera .flame3{animation-duration:1.4s;opacity:.55}
.mk.espera .foot{transform-origin:118px 194px;animation:tap .55s ease-in-out infinite}
.mk.espera .head{animation:plead 3s ease-in-out infinite}
.mk.dorme .all{animation:snore 4s ease-in-out infinite}
.mk.dorme .head{animation:nod 4s ease-in-out infinite}
.mk.dorme .bubble{transform-origin:112px 106px;animation:bubble 4s ease-in-out infinite}
.mk.dorme .zz{animation:zz 3s ease-in-out infinite}
.mk.festa .all{animation:jump .9s infinite}
.mk.festa .shadow{animation:shadowJump .9s infinite}
.mk.festa .armL{animation:cheerL .45s ease-in-out infinite alternate}
.mk.festa .armR{animation:cheerR .45s ease-in-out infinite alternate}
.mk.poke .head{animation:poke .7s cubic-bezier(.3,1.8,.4,1)}
@keyframes idle{50%{transform:scale(1.025,.965)}}
@keyframes sway{25%{transform:rotate(-3.5deg)}75%{transform:rotate(3.5deg)}}
@keyframes ear{0%,86%,100%{transform:rotate(0)}90%{transform:rotate(-13deg)}94%{transform:rotate(7deg)}}
@keyframes blink{0%,91%,96%,100%{transform:scaleY(1)}93.5%{transform:scaleY(.06)}}
@keyframes glance{0%,40%,100%{transform:translateX(0)}45%,62%{transform:translateX(3.5px)}68%,85%{transform:translateX(-3.5px)}}
@keyframes brow{0%,70%,100%{transform:translateY(0)}76%,86%{transform:translateY(-4px)}}
@keyframes tail{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}
@keyframes flame{from{transform:scale(1.03,.97) skewX(-4deg)}to{transform:scale(.94,1.09) skewX(5deg)}}
@keyframes ember{from{transform:translateY(0);opacity:1}to{transform:translateY(-56px);opacity:0}}
@keyframes shadow{50%{transform:scaleX(1.05)}}
@keyframes shadowJump{0%,20%,75%,100%{transform:scaleX(1.05);opacity:.35}45%{transform:scaleX(.65);opacity:.18}}
@keyframes bounce{0%,55%,100%{transform:translateY(0) scale(1)}62%{transform:translateY(0) scale(1.07,.9)}75%{transform:translateY(-16px) scale(.96,1.05)}88%{transform:translateY(0) scale(1.05,.93)}}
@keyframes wave{0%,100%{transform:rotate(-112deg)}20%,60%{transform:rotate(-142deg)}40%,80%{transform:rotate(-108deg)}}
@keyframes tap{50%{transform:rotate(-13deg)}}
@keyframes plead{50%{transform:translateY(4px) rotate(-7deg)}}
@keyframes snore{50%{transform:scale(1.04,.955)}}
@keyframes nod{0%,100%{transform:rotate(9deg) translateY(5px)}50%{transform:rotate(13deg) translateY(9px)}}
@keyframes bubble{0%,100%{transform:scale(.25)}55%{transform:scale(1.15)}}
@keyframes zz{0%{opacity:0;transform:translate(0,10px)}50%{opacity:1}100%{opacity:0;transform:translate(14px,-24px)}}
@keyframes jump{0%,100%{transform:translateY(0) scale(1.1,.86)}20%{transform:translateY(-8px) scale(.93,1.09)}50%{transform:translateY(-40px) scale(1)}82%{transform:translateY(-6px) scale(.95,1.07)}}
@keyframes cheerL{from{transform:rotate(108deg)}to{transform:rotate(148deg)}}
@keyframes cheerR{from{transform:rotate(-108deg)}to{transform:rotate(-148deg)}}
@keyframes poke{30%{transform:scale(1.14,.84)}60%{transform:scale(.93,1.08) rotate(-8deg)}}
#party{position:fixed;inset:0;z-index:20;background:#0c0f12f5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;color:#eef2f6;overflow:hidden}
#party .mk{max-width:300px}
#party .big{font-size:80px;font-weight:900;color:#fb923c;line-height:1;animation:pop .6s cubic-bezier(.2,1.8,.4,1)}
#party button{width:100%;max-width:320px}
#party>u{position:absolute;top:-20px;width:9px;height:15px;text-decoration:none;animation:fall 2.6s linear infinite}
@keyframes pop{from{transform:scale(.2);opacity:0}}
@keyframes fall{to{transform:translateY(105vh) rotate(700deg)}}
@media (prefers-reduced-motion:reduce){.mk *,#party *{animation:none!important}}`;document.head.append(css)})();

let mkSeq=0;
function monkey(mood){
  const u="mk"+(++mkSeq),g=n=>`url(#${u}${n})`;
  const grad=(n,a,b,c)=>`<radialGradient id="${u}${n}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const defs=`<defs>${grad("f","#c98a55","#9a5c33","#6a3a1f")}${grad("s","#ffe6c8","#f8c99a","#e3a26d")}${grad("i","#7b4a2c","#3a1f10","#1d0e07")}<linearGradient id="${u}h" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffa51f"/></linearGradient></defs>`;
  const line="#4a2614",happy=mood==="feliz"||mood==="festa";
  const flame=mood==="dorme"?"":`<path class="flame" fill="${g("h")}" d="M100-4C112 30 150 46 168 82C192 126 170 196 100 198C30 196 8 130 34 88C38 108 46 112 52 112C42 76 60 52 70 34C72 54 80 62 86 64C78 36 88 14 100-4Z"/><path class="flame2" fill="#ffc21a" d="M102 36C116 66 160 90 152 142C146 176 124 192 100 192S52 176 48 142C45 118 56 100 64 92C64 108 70 114 76 116C72 88 90 70 102 36Z"/><path class="flame3" fill="#ffe66d" d="M100 110C112 128 136 140 130 166C126 182 114 188 100 188S72 180 70 164C68 140 90 132 100 110Z"/>`
    +[[24,92,0],[178,76,.5],[52,30,.9],[150,28,1.3]].map(([x,y,d])=>`<circle class="ember" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="4" fill="#ffc21a"/>`).join("");
  const eye=x=>`<ellipse cx="${x}" cy="84" rx="17" ry="20" fill="#fff"/>`;
  const pupil=x=>`<ellipse cx="${x}" cy="${mood==="espera"?84:87}" rx="11.5" ry="13.5" fill="${g("i")}"/><circle cx="${x+4}" cy="${mood==="espera"?78:81}" r="4.6" fill="#fff"/><circle cx="${x-4}" cy="92" r="2.2" fill="#fff" opacity=".85"/>`;
  const eyes=mood==="dorme"?`<path d="M66 86q13 12 27 0M107 86q13 12 27 0" stroke="${line}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    :`<g class="lids">${eye(80)}${eye(120)}<g class="pupils">${pupil(82)}${pupil(118)}</g>${mood==="espera"?`<ellipse cx="72" cy="101" rx="5" ry="7" fill="#7dd3fc" opacity=".9"/>`:""}</g>`;
  const brows=mood==="espera"?`<path d="M63 66Q76 63 90 54M137 66Q124 63 110 54" />`:mood==="dorme"?`<path d="M68 70q11-4 22 0M110 70q11-4 22 0"/>`:`<path d="M64 60q14-12 28-2M108 58q14-10 28 2"/>`;
  const mouth=happy?`<path d="M80 110Q100 116 120 110Q118 136 100 137Q82 136 80 110Z" fill="#6d1f1f" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/><path d="M87 128Q100 117 113 128Q108 135 100 135T87 128Z" fill="#ff7d8c"/><path d="M84 112Q100 117 116 112L115 117Q100 121 85 117Z" fill="#fff"/>`
    :mood==="espera"?`<path d="M88 121q6-8 12-6t12 6" stroke="${line}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    :`<ellipse cx="100" cy="118" rx="6" ry="7" fill="#6d1f1f"/>`;
  const arm=(side,x,hx)=>`<g class="arm${side}"><path d="M${x} 141Q${hx} 152 ${hx} 176" stroke="${g("f")}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="${hx}" cy="178" r="12" fill="${g("s")}"/><path d="M${hx-5} 184v5M${hx+1} 185v5M${hx+7} 183v4" stroke="#d99a68" stroke-width="2" stroke-linecap="round"/></g>`;
  const foot=(x,cls)=>`<g class="${cls}"><ellipse cx="${x}" cy="193" rx="21" ry="11" fill="${g("s")}"/><path d="M${x-7} 196v5M${x} 197v5M${x+7} 196v5" stroke="#d99a68" stroke-width="2" stroke-linecap="round"/></g>`;
  const ear=(x,cls)=>`<g class="${cls}"><circle cx="${x}" cy="86" r="25" fill="${g("f")}"/><circle cx="${x}" cy="87" r="15" fill="${g("s")}"/><path d="M${x-6} 80q12 0 9 15" stroke="#d99a68" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  return`<svg class="mk ${mood}" viewBox="0 -8 200 214" role="img" aria-label="Macaco da ofensiva" onclick="pokeMonkey(this)">${defs}${flame}
  <ellipse class="shadow" cx="100" cy="201" rx="58" ry="6" fill="#000" opacity=".3"/><g class="all">
  <path class="tail" d="M128 176C176 196 200 150 176 132C160 122 146 140 160 150C170 156 178 146 170 142" stroke="#8a5230" stroke-width="12" fill="none" stroke-linecap="round"/>
  <path d="M68 140Q100 122 132 140Q150 172 130 191Q100 202 70 191Q50 172 68 140Z" fill="${g("f")}"/>
  <ellipse cx="100" cy="166" rx="24" ry="25" fill="${g("s")}"/>
  ${foot(76,"footL")}${foot(124,"foot")}${arm("L",70,54)}${arm("R",130,146)}
  <g class="head">${ear(42,"earL")}${ear(158,"earR")}
  <path d="M100 24C142 24 164 52 164 88C164 124 138 144 100 144S36 124 36 88C36 52 58 24 100 24Z" fill="${g("f")}"/>
  <path d="M90 29C86 12 100 2 112 6C102 8 99 14 101 19C108 9 120 11 122 17C112 17 109 23 110 30Z" fill="#8a5230"/>
  <path d="M100 60C110 44 148 48 148 82C148 94 143 100 146 108C150 130 126 141 100 141S50 130 54 108C57 100 52 94 52 82C52 48 90 44 100 60Z" fill="${g("s")}"/>
  <ellipse cx="66" cy="42" rx="20" ry="9" transform="rotate(-32 66 42)" fill="#fff" opacity=".16"/>
  ${eyes}<g class="brows" stroke="${line}" stroke-width="5" fill="none" stroke-linecap="round">${brows}</g>
  <ellipse cx="94" cy="103" rx="3" ry="2.4" fill="${line}"/><ellipse cx="106" cy="103" rx="3" ry="2.4" fill="${line}"/>${mouth}
  <ellipse cx="62" cy="110" rx="9" ry="6" fill="#ff6b7d" opacity=".4"/><ellipse cx="138" cy="110" rx="9" ry="6" fill="#ff6b7d" opacity=".4"/>
  ${mood==="dorme"?`<circle class="bubble" cx="123" cy="112" r="12" fill="#bae6fd" opacity=".75" stroke="#e0f2fe" stroke-width="2"/>`:""}</g></g>
  ${mood==="dorme"?'<g class="zz" fill="#93c5fd" font-weight="900"><text x="156" y="48" font-size="30">Z</text><text x="178" y="26" font-size="20">z</text></g>':""}</svg>`;
}
/* tocar no macaco faz ele reagir */
function pokeMonkey(svg){svg.classList.remove("poke");void svg.getBoundingClientRect();svg.classList.add("poke");try{navigator.vibrate?.(30)}catch{}setTimeout(()=>svg.classList.remove("poke"),750)}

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
  const p=document.createElement("div");p.id="party";
  const next=[3,7,14,30,50,100,200,365].find(m=>m>s.n)||s.n+100;
  const line=celebrate?(s.n===1?"Começou a ofensiva!":"Mandou bem! Mais um dia."):s.done?"Hoje já está garantido.":s.n?"Registre algo hoje para não perder o fogo!":"Registre uma refeição ou treino para acender o fogo.";
  p.innerHTML=`${monkey(celebrate?"festa":s.mood)}<div class="big">${s.n}</div><h2 style="color:#eef2f6;font-size:20px">${s.n===1?"dia seguido":"dias seguidos"}</h2><p>${line}</p><p class="note">🧊 Protetores: ${s.shield} de 2</p><p class="note">Recorde: ${s.best} · Próxima meta: ${next} dias</p><button class="primary">Continuar</button>`;
  if(celebrate)for(let i=0;i<40;i++){const c=document.createElement("u");c.style.cssText=`left:${Math.random()*100}%;background:${["#fbbf24","#f97316","#4ade80","#38bdf8","#fb7185"][i%5]};animation-delay:${Math.random()*2}s`;p.append(c)}
  p.querySelector("button").onclick=()=>p.remove();
  document.body.append(p);
  if(celebrate)try{navigator.vibrate?.([60,60,60,60,200])}catch{}
}
let streakKey="",streakWasDone=null;
function renderMacaco(){
  const box=$("streak");if(!box||!ready)return;
  const s=streakInfo(),key=JSON.stringify(s);
  if(key!==streakKey){ // só redesenha quando muda, para a animação não reiniciar
    streakKey=key;box.classList.toggle("off",!s.done);
    box.innerHTML=`${monkey(s.mood)}<div><div class="n">🔥 ${s.n}</div><small>${s.done?"Ofensiva garantida hoje!":s.n?"O macaco está esperando você hoje":"Acorde o macaco: registre algo"}</small><div class="week">${s.week.map(d=>`<span class="${d.ok?"ok":""}${d.today?" hoje":""}">${d.l}<i>${d.ok?"✓":d.ice?"🧊":""}</i></span>`).join("")}</div></div>`;
    box.onclick=()=>party(streakInfo(),false);
  }
  self.Android?.mascot?.(s.mood,s.n);
  // comemora só quando o dia passa a contar agora, uma vez por dia
  const today=iso(new Date());
  let seen="";try{seen=localStorage.getItem("festa")}catch{}
  if(streakWasDone===false&&s.done&&seen!==today){try{localStorage.setItem("festa",today)}catch{}party(s,true)}
  streakWasDone=s.done;
}
