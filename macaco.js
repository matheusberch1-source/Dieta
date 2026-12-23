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
.mk{width:100%;height:auto;overflow:visible}
.mk *{transform-box:fill-box}
.mk .flame{transform-origin:50% 100%;animation:flame .55s ease-in-out infinite alternate}
.mk .flame2{transform-origin:50% 100%;animation:flame .38s ease-in-out infinite alternate-reverse}
.mk .all{transform-origin:50% 100%;animation:breathe 2.2s ease-in-out infinite}
.mk .head{transform-origin:50% 90%;animation:tilt 3.6s ease-in-out infinite}
.mk .tail{transform-origin:0 100%;animation:tail 1.3s ease-in-out infinite alternate}
.mk .eyes{transform-origin:50% 50%;animation:blink 3.4s infinite}
.mk .armL{transform-origin:90% 10%}.mk .armR{transform-origin:10% 10%}
.mk .ember{animation:ember 1.6s ease-out infinite}
.mk.feliz .armL{animation:waveL .7s ease-in-out infinite alternate}
.mk.feliz .armR{animation:waveR .7s ease-in-out infinite alternate}
.mk.espera .flame,.mk.espera .flame2{animation-duration:1.2s;opacity:.65}
.mk.espera .pupil{animation:look 2.4s ease-in-out infinite}
.mk.dorme .all{animation-duration:4s}
.mk.dorme .zz{animation:zz 2.4s ease-in-out infinite}
.mk.festa .all{animation:jump .8s cubic-bezier(.3,.7,.4,1) infinite}
@keyframes flame{from{transform:scale(1,1) skewX(-3deg)}to{transform:scale(.93,1.1) skewX(4deg)}}
@keyframes breathe{50%{transform:scale(1.02,.97)}}
@keyframes tilt{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes tail{from{transform:rotate(-10deg)}to{transform:rotate(14deg)}}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
@keyframes waveL{from{transform:rotate(95deg)}to{transform:rotate(135deg)}}
@keyframes waveR{from{transform:rotate(-95deg)}to{transform:rotate(-135deg)}}
@keyframes ember{from{transform:translateY(0);opacity:1}to{transform:translateY(-50px);opacity:0}}
@keyframes look{0%,100%{transform:translateX(-3px)}50%{transform:translateX(3px)}}
@keyframes zz{0%{opacity:0;transform:translate(0,8px)}50%{opacity:1}100%{opacity:0;transform:translate(10px,-18px)}}
@keyframes jump{0%,100%{transform:translateY(0) scale(1.08,.9)}45%{transform:translateY(-34px) scale(.95,1.06)}}
#party{position:fixed;inset:0;z-index:20;background:#0c0f12f5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;color:#eef2f6;overflow:hidden}
#party .mk{max-width:300px}
#party .big{font-size:80px;font-weight:900;color:#fb923c;line-height:1;animation:pop .6s cubic-bezier(.2,1.8,.4,1)}
#party button{width:100%;max-width:320px}
#party>u{position:absolute;top:-20px;width:9px;height:15px;text-decoration:none;animation:fall 2.6s linear infinite}
@keyframes pop{from{transform:scale(.2);opacity:0}}
@keyframes fall{to{transform:translateY(105vh) rotate(700deg)}}
@media (prefers-reduced-motion:reduce){.mk *,#party *{animation:none!important}}`;document.head.append(css)})();

function monkey(mood){
  const fur="#8a5a3b",dark="#6b4129",skin="#f2c79b";
  const eyes=mood==="dorme"?`<path d="M78 84q8 6 16 0M106 84q8 6 16 0" stroke="#2a1a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    :`<g class="eyes"><ellipse cx="86" cy="82" rx="10" ry="12" fill="#fff"/><ellipse cx="114" cy="82" rx="10" ry="12" fill="#fff"/><g class="pupil"><circle cx="88" cy="84" r="6" fill="#2a1a10"/><circle cx="112" cy="84" r="6" fill="#2a1a10"/><circle cx="90" cy="81" r="2.2" fill="#fff"/><circle cx="114" cy="81" r="2.2" fill="#fff"/></g></g>`;
  const mouth=mood==="feliz"||mood==="festa"?`<path d="M84 104q16 24 32 0z" fill="#5b1f16"/><path d="M92 112q8-5 16 0q-8 7-16 0" fill="#fb7185"/>`
    :mood==="espera"?`<path d="M90 112q10-8 20 0" stroke="#5b1f16" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M74 66l18 5M126 66l-18 5" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`
    :`<path d="M92 108q8 7 16 0" stroke="#5b1f16" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  const flame=mood==="dorme"?"":`<path class="flame" d="M100 2C118 40 176 62 168 126C163 170 134 190 100 190S37 170 32 126C28 90 54 76 58 46C70 58 74 66 76 74C86 52 82 28 100 2Z" fill="#f97316"/><path class="flame2" d="M102 46C116 76 148 92 144 132C141 164 122 178 100 178S59 164 56 134C54 108 72 100 76 82C84 92 86 96 88 102C96 86 92 66 102 46Z" fill="#fbbf24"/>`
    +[[30,70,0],[170,60,.5],[46,32,.9],[154,30,1.2]].map(([x,y,d])=>`<circle class="ember" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="4" fill="#fbbf24"/>`).join("");
  return`<svg class="mk ${mood}" viewBox="0 0 200 205" role="img" aria-label="Macaco da ofensiva">${flame}<g class="all">
  <path class="tail" d="M126 176C172 186 186 146 164 138C150 134 146 152 160 154" stroke="${dark}" stroke-width="10" fill="none" stroke-linecap="round"/>
  <ellipse cx="100" cy="157" rx="36" ry="37" fill="${fur}"/><ellipse cx="100" cy="163" rx="22" ry="26" fill="${skin}"/>
  <ellipse cx="76" cy="192" rx="19" ry="11" fill="${dark}"/><ellipse cx="124" cy="192" rx="19" ry="11" fill="${dark}"/>
  <g class="armL"><path d="M72 138Q48 154 52 174" stroke="${fur}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="52" cy="176" r="10" fill="${skin}"/></g>
  <g class="armR"><path d="M128 138Q152 154 148 174" stroke="${fur}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="148" cy="176" r="10" fill="${skin}"/></g>
  <g class="head"><circle cx="50" cy="82" r="20" fill="${fur}"/><circle cx="50" cy="82" r="11" fill="${skin}"/><circle cx="150" cy="82" r="20" fill="${fur}"/><circle cx="150" cy="82" r="11" fill="${skin}"/>
  <circle cx="100" cy="86" r="50" fill="${fur}"/><path d="M93 40q4-20 16-18q-8 6-3 17z" fill="${fur}"/>
  <path d="M100 66C112 52 138 62 134 86C146 112 124 130 100 130S54 112 66 86C62 62 88 52 100 66Z" fill="${skin}"/>
  ${eyes}<ellipse cx="95" cy="98" rx="2.5" ry="2" fill="${dark}"/><ellipse cx="105" cy="98" rx="2.5" ry="2" fill="${dark}"/>${mouth}
  <circle cx="72" cy="101" r="6" fill="#fb7185" opacity=".45"/><circle cx="128" cy="101" r="6" fill="#fb7185" opacity=".45"/></g></g>
  ${mood==="dorme"?'<text class="zz" x="150" y="44" font-size="26" font-weight="800" fill="#93c5fd">Zz</text>':""}</svg>`;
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
