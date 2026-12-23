/* ---------- corrida com pulos, pênalti, quiz de comida e pescaria ---------- */
/* a física fica separada do desenho, para o teste poder jogar */
class Run{
  constructor(r=Math.random){this.r=r;this.v=250;this.m=0;this.y=0;this.vy=0;this.obs=[];this.next=520;this.dead=false;this.got=0;this.t=0;this.safe=0;this.lives=3}
  jump(){if(this.y>0||this.dead)return false;this.vy=860;this.y=.1;return true}
  step(dt){
    if(this.dead)return;this.t+=dt;this.v=Math.min(520,250+this.t*7);this.m+=this.v*dt/60;this.next-=this.v*dt;let ev="";
    if(this.y>0){this.vy-=2300*dt;this.y+=this.vy*dt;if(this.y<=0){this.y=0;this.vy=0;ev="chao"}}
    if(this.next<=0){const fruit=this.r()<.36;this.obs.push({x:640,k:fruit?"banana":["tronco","cactus","balde"][Math.floor(this.r()*3)],up:fruit?this.r()<.6?105:0:0});this.next=this.v*(fruit?.55:.95)+this.r()*230}
    for(const o of this.obs){o.x-=this.v*dt;if(o.off||Math.abs(o.x-82)>40)continue;
      if(o.k==="banana"){if(Math.abs(o.up-this.y)<75){o.off=1;this.got++;ev="fruta"}}
      else if(this.y<42&&this.t>this.safe){o.off=1;this.lives--;this.safe=this.t+1.1;ev="bateu";if(this.lives<=0)this.dead=true}}
    this.obs=this.obs.filter(o=>o.x>-90&&!(o.off&&o.k==="banana"));return ev;
  }
  score(){return Math.floor(this.m)+this.got*5}
}
const RUN_ART={banana:"🍌"};
function runner(){
  const o=gameLayer("corre","0 m"),far=el("div","ceu"),floor=el("div","chaoz"),w=el("div","pista2"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,tip=el("p","dica","Toque para pular"),heart=el("span","vidas","❤️❤️❤️");heart.dataset.emoji="";o.querySelector(".gtop").append(heart);
  far.innerHTML=`<img src="${COISA.montanha[0]}" alt="" style="left:4%"><img src="${COISA.arvore[0]}" alt="" style="left:58%"><img src="${COISA.palmeira[0]}" alt="" style="left:112%">`;o.append(far,floor,w,tip);w.append(st);wear();p.quiet=1;const G=new Run(),nodes=new Map();let last=performance.now(),d=0;
  o.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;e.preventDefault();if(G.jump()){tip.hidden=true;sfx("jumpCartoon",{volume:.45});vib(10);p.kick("t",160)}});
  const loop=t=>{if(!o.isConnected)return;const dt=document.hidden?0:Math.min(.033,(t-last)/1000);last=t;const ev=G.step(dt);d+=G.v*dt;
    if(ev==="fruta"){sfx("coin",{volume:.5});vib(12);p.emit("✨",420,200,110)}if(ev==="chao"){p.kick("q",5);sfx("land",{volume:.25})}if(ev==="bateu"){sfx("ai",{volume:.7});vib([50,30,80]);p.kick("r",220);heart.textContent="❤️".repeat(Math.max(0,G.lives))}
    if(G.dead)return gameOver(o,"corre",G.score(),Math.min(4,Math.floor(G.score()/60)),runner);
    const step=Math.abs(Math.sin(d/38));st.style.transform=`translate(12px,${-G.y-(G.y?0:step*9)}px) rotate(${G.y?-7:Math.sin(d/38)*4}deg)`;st.style.opacity=G.t<G.safe&&Math.floor(t/110)%2?.45:1;p.hold_=G.y?{e:"feliz",m:"ri"}:{e:"normal",m:"sorriso"};
    for(const q of G.obs){let n=nodes.get(q);if(!n){n=el("i",q.k==="banana"?"fru":"");n.innerHTML=q.k==="banana"?RUN_ART.banana:`<img src="${COISA[q.k][0]}" alt="">`;nodes.set(q,n);w.append(n)}n.style.transform=`translate(${q.x}px,${-q.up}px)`}
    for(const[q,n]of nodes)if(!G.obs.includes(q)){n.remove();nodes.delete(q)}
    floor.style.backgroundPositionX=-d+"px";far.style.transform=`translateX(${-(d*.12%innerWidth)}px)`;const s=G.score()+" pontos";if(o.head.textContent!==s)o.head.textContent=s;requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
}

/* jogando ele fica animado, mesmo com fome ou sono */
const modeGame=self.zecaMode;self.zecaMode=p=>p?.snap||p?.root?.closest?.(".jogao")?"normal":modeGame(p);

/* pênalti: a direção e a força do dedo viram o ponto do gol (x de -1 a 1, y de 0 a 1) */
function aimShot(dx,dy,ms){if(dy>-25)return null;const f=Math.min(1.35,Math.hypot(dx,dy)/Math.max(60,ms)/1.5);return{x:clamp(dx/-dy*1.45,-1.6,1.6),y:clamp(f*.85,0,1.3)}}
const shotResult=(s,k)=>Math.abs(s.x)>1||s.y>1?"fora":Math.abs(s.x-k)<.36&&s.y<.82?"defesa":"gol";
function penalty(){
  const o=gameLayer("penalti","Gols: 0 de 0"),f=el("div","campo",`<img class="rede" src="${COISA.gol[0]}" alt="Gol">`),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,ball=el("div","bola",`<img src="${COISA.futebol[0]}" alt="Bola">`),tip=el("p","dica","Arraste a bola para cima, na direção do gol"),say=el("b","combo","");
  o.append(say,f,tip);f.append(st,ball);wear();p.quiet=1;let goals_=0,n=0,busy_=false,from=null;const TOTAL=5,lean=[];
  ball.style.touchAction="none";
  const shoot=s=>{busy_=true;tip.hidden=true;const W=f.clientWidth,H=f.clientHeight;
    /* o goleiro repete o canto que você mais usa, mas também chuta */
    const usual=lean.length?lean.reduce((a,b)=>a+b,0)/lean.length:0,k=Math.random()<.38?clamp(s.x,-.85,.85):clamp((Math.random()<.5?usual:Math.random()*2-1)+(Math.random()-.5)*.5,-.85,.85),r=shotResult(s,k);lean.push(clamp(s.x,-1,1));n++;
    sfx("tambor",{volume:.6});vib(25);const tx=s.x*W*.36,ty=-H*(.42+s.y*.27);ball.animate?.([{transform:"none"},{transform:`translate(${tx}px,${ty}px) scale(.5) rotate(540deg)`}],{duration:430,easing:"ease-out",fill:"forwards"});
    st.style.transition="transform .38s cubic-bezier(.2,.8,.3,1)";st.style.transform=`translate(${k*W*.29}px,${-Math.min(1,s.y)*H*.07}px) rotate(${k*52}deg)`;p.hold_={e:"grande",m:"dentes",a:HAND.alto3};
    setTimeout(()=>{if(!o.isConnected)return;p.hold_=null;if(r==="gol"){goals_++;sfx("achievement");vib([20,40,60]);p.play("chorinho")}else if(r==="defesa"){sfx("tambor",{volume:.7});p.play("joinha");p.emit("⭐",430,120,140)}else{sfx("popDown");p.play("lingua")}
      say.textContent={gol:"GOOOL!",defesa:zName()+" pegou!",fora:"Pra fora!"}[r];o.head.textContent=`Gols: ${goals_} de ${n}`;
      setTimeout(()=>{if(!o.isConnected)return;if(n>=TOTAL)return gameOver(o,"penalti",goals_,goals_>=4?4:goals_>=3?3:goals_?1:0,penalty);ball.getAnimations?.().forEach(a=>a.cancel());st.style.transform="";say.textContent=`Chute ${n+1} de ${TOTAL}`;busy_=false},1250)},430)};
  ball.onpointerdown=e=>{if(busy_)return;e.preventDefault();try{ball.setPointerCapture(e.pointerId)}catch{}from=[e.clientX,e.clientY,performance.now()]};
  ball.onpointermove=e=>{if(from)p.aim([480+(e.clientX-from[0])*3,800])};
  ball.onpointerup=ball.onpointercancel=e=>{if(!from)return;const[x,y,t]=from;from=null;p.aim(null);const s=e.type==="pointerup"&&aimShot(e.clientX-x,e.clientY-y,performance.now()-t);if(s)shoot(s);else say.textContent="Arraste para cima!"};
  say.textContent=`Chute 1 de ${TOTAL}`;
}

/* quiz: qual tem mais? Os valores são os da tabela do app, por 100 g */
const QUIZ=["arroz tipo 1 cozido","arroz integral cozido","feijão carioca cozido","frango peito grelhado","ovo inteiro cozido","banana prata","patinho grelhado","abacate","pão francês","batata doce cozida","queijo mussarela","maçã fuji","amendoim torrado","brócolis cozido","tomate com semente cru","cenoura crua","alface crespa","aveia flocos","melancia","laranja pêra","chocolate ao leite","castanha","mandioca cozida","iogurte natural","sardinha","atum conserva","batata inglesa cozida","manga haden crua","uva","abacaxi","morango"];
FOODS.unshift([/batata.*doce/i,"🍠"],[/chocolate/i,"🍫"],[/cenoura/i,"🥕"],[/tomate/i,"🍅"],[/alface|couve|repolho/i,"🥬"],[/br[óo]colis/i,"🥦"],[/abacate/i,"🥑"],[/abacaxi/i,"🍍"],[/melancia/i,"🍉"],[/manga/i,"🥭"],[/mandioca|inhame/i,"🍠"],[/sardinha|sarda/i,"🐟"],[/feij/i,"🍲"],[/milho/i,"🌽"],[/pepino/i,"🥒"],[/lim[ãa]o/i,"🍋"],[/p[êe]ssego/i,"🍑"],[/melão/i,"🍈"],[/^pera|, pera/i,"🍐"],[/coco/i,"🥥"],[/camar[ãa]o/i,"🍤"]);
let quizPool=null;
const quizFoods=()=>quizPool||=(()=>{const seen=new Set();return QUIZ.map(q=>search(q,1)[0]).filter(f=>f&&!seen.has(f[0])&&seen.add(f[0]))})();
function quizAsk(r=Math.random){
  const l=quizFoods(),key=r()<.5?1:2;for(let i=0;i<200;i++){const a=l[Math.floor(r()*l.length)],b=l[Math.floor(r()*l.length)],hi=Math.max(a[key],b[key]),lo=Math.min(a[key],b[key]);if(a!==b&&hi-lo>=(key===1?25:3)&&hi>lo*1.2)return{a,b,key,win:a[key]>b[key]?0:1}}
  return{a:l[0],b:l[1],key:1,win:l[0][1]>l[1][1]?0:1};
}
function quiz(){
  const o=gameLayer("quiz","Pergunta 1 de 8"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,q=el("p","fala"),g=el("div","opcoes"),nx=el("div","prox");o.append(st,q,g,nx);wear();touchPet(st,{full:1});let n=0,ok=0;
  const ask=()=>{n++;o.head.textContent=`Pergunta ${n} de 8`;const Q=quizAsk();q.textContent=Q.key===1?"Em 100 g, qual tem MAIS CALORIAS?":"Em 100 g, qual tem MAIS PROTEÍNA?";nx.replaceChildren();let done=false;
    g.replaceChildren(...[Q.a,Q.b].map((f,i)=>button(`<em data-emoji>${foodIcon(f[0])}</em><b>${esc(f[0])}</b><small></small>`,()=>{if(done)return;done=true;const hit=i===Q.win;[Q.a,Q.b].forEach((x,j)=>{const b=g.children[j];b.classList.add(j===Q.win?"certo":"errado");b.lastChild.textContent=Q.key===1?`${Math.round(x[1])} kcal`:`${r1(x[2])} g de proteína`});
      if(hit){ok++;sfx("dingCorrect");vib([12,30,12]);p.play("joinha");q.textContent="Isso! Acertou."}else{sfx("buzzerWrong",{volume:.5});vib(60);p.play("dedo");q.textContent=`Era ${[Q.a,Q.b][Q.win][0].split(",")[0].toLowerCase()}.`}
      nx.append(button(n>=8?"Ver resultado":"Próxima",()=>n>=8?gameOver(o,"quiz",ok,ok>=7?4:ok>=5?3:ok>=3?1:0,quiz):ask(),"primary wide"))})))};
  ask();
}

/* pescaria: fisgar na hora certa e puxar sem arrebentar a linha */
const FISH=[["bota","Bota velha",0,1],["camarao","Camarão",22,2],["peixe","Peixe azul",24,2],["tropical","Peixe tropical",16,3],["caranguejo","Caranguejo",12,3],["concha","Concha",10,1],["baiacu","Baiacu",9,4],["lula","Lula",7,4],["polvo","Polvo",5,5],["lagosta","Lagosta",5,5],["tartaruga","Tartaruga",4,4],["golfinho","Golfinho",3,6],["tubarao","Tubarão",2,8],["baleia","Baleia",1,9]];
const drawFish=(r=Math.random)=>{if(r()<.08)return FISH[0];let x=r()*FISH.reduce((s,f)=>s+f[2],0);return FISH.find(f=>(x-=f[2])<0)||FISH[2]};
class Reel{
  constructor(hard,r=Math.random){this.h=hard;this.r=r;this.dist=100;this.ten=.25;this.t=0;this.end=""}
  step(dt,pull){if(this.end)return;this.t+=dt;const fight=(.5+.5*Math.sin(this.t*(1.4+this.h*.16)))*this.h*.075;this.ten=clamp(this.ten+(pull?.42+fight:-.75)*dt);this.dist=clamp(this.dist+(pull?-(30-this.h*1.5):4+this.h*.7)*dt,0,110);if(this.ten>=1)this.end="arrebentou";else if(this.dist>=110)this.end="fugiu";else if(this.dist<=0)this.end="pegou"}
}
function fishing(){
  const o=gameLayer("pesca","Pescaria"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,boat=el("div","barco"),sea=el("div","mar"),line=el("u","linha"),buoy=el("div","fisga","🔴"),say=el("p","fala","Toque em Jogar a linha."),bar=el("div","tensao","<i></i>"),act_=button("Jogar a linha",()=>{},"primary wide");buoy.dataset.emoji="";
  boat.append(st,el("img"));boat.lastChild.src=COISA.canoa[0];boat.lastChild.alt="";sea.append(line,buoy);bar.hidden=true;o.append(say,boat,sea,bar,button("📖 Álbum",()=>albumBox(),"wide"),act_);wear();p.quiet=1;let state="parado",timer,fish,R,pull=false,last=0;
  const go=(s,t,b)=>{state=s;say.textContent=t;act_.textContent=b;buoy.className="fisga "+s;bar.hidden=s!=="puxa"};
  const cast=()=>{go("espera","Agora espere a boia afundar…","Fisgar!");sfx("splash",{volume:.5});p.kick("r",-160);timer=setTimeout(()=>{if(!o.isConnected||state!=="espera")return;fish=drawFish();go("mordeu","MORDEU! Toque agora!","Fisgar!");sfx("dingCorrect");vib([60,40,60]);p.hold_={e:"grande",m:"o"};timer=setTimeout(()=>{if(state==="mordeu"&&o.isConnected){p.hold_=null;sfx("popDown");go("parado","Escapou! Seja mais rápido.","Jogar a linha")}},1300)},1300+Math.random()*3200)};
  const loop=t=>{if(!o.isConnected||state!=="puxa")return;const dt=document.hidden?0:Math.min(.05,(t-last)/1000);last=t;R.step(dt,pull);bar.firstChild.style.cssText=`width:${R.ten*100}%;background:${R.ten>.78?"#e5484d":R.ten>.5?"#ffa033":"#46b04a"}`;buoy.style.transform=`translate(${Math.sin(t/160)*R.h*2}px,${(R.dist-100)*.9}px)`;say.textContent=R.ten>.78?"SOLTE! A linha vai arrebentar!":pull?"Puxando…":"Segure para puxar";
    if(R.end){pull=false;p.hold_=null;buoy.style.transform="";if(R.end==="pegou")return caught();sfx("popDown");vib([80,40,80]);p.play("vergonha");return go("parado",R.end==="fugiu"?"O peixe fugiu!":"A linha arrebentou! Solte quando ficar vermelha.","Jogar a linha")}requestAnimationFrame(loop)};
  const caught=()=>{state="fim";const first=!xt().album?.[fish[0]];saveXt(x=>{x.album={...x.album,[fish[0]]:(x.album?.[fish[0]]||0)+1}});const n=Object.keys(xt().album).length,html=prize("pesca",n,fish[3]>=5?4:fish[0]==="bota"?1:2).replace(/<p>Você fez.*?<\/p>/,"");closeLayer(o);sfx("levelUp");
    const a=dialog(`${fish[0]==="bota"?"Ops… ":"Pescou: "}${fish[1]}!`,`<div style="text-align:center"><img src="${COISA[fish[0]][0]}" alt="${fish[1]}" style="width:150px;background:none"><p>${first?"<b>Novo no álbum!</b> ":""}Álbum: ${n} de ${FISH.length}</p></div>${html}`);a.append(button("Pescar de novo",()=>{$("dlg").close();fishing()},"primary"),button("📖 Ver álbum",albumBox));a.closeBtn();if($("den"))drawDen()};
  act_.onclick=()=>{if(state==="parado")cast();else if(state==="espera"){clearTimeout(timer);sfx("popDown");go("parado","Cedo demais! Espere a boia afundar.","Jogar a linha")}else if(state==="mordeu"){clearTimeout(timer);p.hold_={e:"bravo",m:"dentes"};R=new Reel(fish[3]);last=performance.now();go("puxa","Segure para puxar","Segure para puxar");requestAnimationFrame(loop)}};
  act_.onpointerdown=e=>{if(state==="puxa"){pull=true;try{act_.setPointerCapture(e.pointerId)}catch{}}};act_.onpointerup=act_.onpointercancel=()=>pull=false;act_.oncontextmenu=e=>e.preventDefault();act_.style.touchAction="none";
}
function albumBox(){
  const l=xt().album||{},a=dialog(`Álbum de pesca · ${Object.keys(l).length} de ${FISH.length}`);a.style.gridTemplateColumns="repeat(3,1fr)";
  for(const[id,n]of FISH){const c=el("div",null,`<img src="${COISA[id][0]}" alt="" style="width:62px;height:58px;object-fit:contain;background:none;min-height:0;${l[id]?"":"filter:brightness(0) opacity(.35)"}"><small style="display:block">${l[id]?`${n} ×${l[id]}`:"???"}</small>`);c.style.cssText="text-align:center;padding:6px 2px";a.append(c)}a.closeBtn();a.lastChild.style.gridColumn="1/-1";
}
(()=>{const css=document.createElement("style");css.textContent=`
#corre .ceu{position:absolute;left:0;bottom:250px;width:200%;height:180px;pointer-events:none}#corre .ceu img{position:absolute;bottom:0;width:150px;opacity:.75}.chaoz{position:absolute;left:0;right:0;bottom:0;height:250px;background:repeating-linear-gradient(90deg,#5da84f 0 46px,#54993f 46px 92px);border-top:9px solid #7fd06b}
.pista2{position:absolute;left:0;right:0;bottom:226px;height:0;pointer-events:none}.pista2 .stage{position:absolute;left:0;bottom:-8px;width:124px}.pista2>i{position:absolute;left:0;bottom:0;width:52px;font-style:normal;font-size:40px;line-height:1}.pista2>i img{display:block;width:52px;height:56px;object-fit:contain;object-position:bottom}#corre .dica{color:#0b1511}.vidas{margin-left:auto}
#penalti{background:linear-gradient(#5cc0ef 0 34%,#4fa344 34%)}.campo{position:relative;flex:1 1 0!important;min-height:0;width:100%;max-width:440px}.rede{position:absolute;left:4%;top:2%;width:92%;height:52%;object-fit:fill}.jogao:not(.claro)>.grid2 button:not(.primary),.jogao:not(.claro)>.wide:not(.primary){background:#fff;color:#0b1511;border-color:#fff}
.campo .stage{position:absolute;left:50%;top:31%;width:min(34%,21vh);margin-left:max(-17%,-10.5vh)}.bola{position:absolute;left:50%;bottom:9%;width:84px;margin-left:-42px;padding:0;z-index:2}.bola img{width:100%;display:block;pointer-events:none}#penalti .dica{bottom:26px}
#quiz .stage{width:min(48vw,26vh)}.opcoes{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:420px}.opcoes button{display:grid;gap:8px;justify-items:center;align-content:center;padding:18px 8px;min-height:190px;background:#fff;color:#0b1511;border:4px solid #fff;border-radius:22px}.opcoes em{font-style:normal;font-size:54px;line-height:1}.opcoes b{font-size:15px;overflow-wrap:anywhere}.opcoes small{font-size:16px;font-weight:800;min-height:20px}.opcoes .certo{border-color:#2d831d;background:#d6f7c8}.opcoes .errado{border-color:#d9484d;background:#ffe0e0}.prox{width:100%;max-width:420px;min-height:54px}
#pesca{background:linear-gradient(#ffd9a0,#ffb37a 46%,#1c8fc4 46%,#0c4a78)}.barco{position:relative;width:min(62vw,30vh);margin-top:auto}.barco .stage{width:62%;margin:0 auto -17%}.barco>img{position:relative;width:100%;display:block}.mar{position:relative;flex:1 1 0!important;min-height:120px;width:100%;max-width:400px}.linha{position:absolute;left:50%;top:-30px;width:2px;height:80px;background:#fff9}.fisga{position:absolute;left:calc(50% - 15px);top:36px;font-size:30px;line-height:1}.fisga.espera{animation:mk-boia 1.6s ease-in-out infinite}.fisga.mordeu{top:62px;scale:1.25}@keyframes mk-boia{50%{translate:0 6px}}.tensao{width:100%;max-width:420px;height:22px;border-radius:12px;background:#fff;overflow:hidden;border:3px solid #0b1511}.tensao i{display:block;height:100%}#pesca>.wide{max-width:420px}
`;document.head.append(css)})();
