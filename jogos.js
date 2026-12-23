/* ---------- jogos novos, foto do Zeca e montar o prato ---------- */
/* a primeira partida do dia em cada jogo vale bananas */
function prize(id,score,win){
  let got=0;saveXt(x=>{const j=x.jogos={...x.jogos},was=j[id]||{};if(was.d!==todayK())got=win;x.bonus+=got;j[id]={d:todayK(),best:Math.max(score,was.best||0)}});care("jogo");
  return`<p>Você fez <b>${score}</b>. Recorde: <b>${xt().jogos[id].best}</b></p><p>${got?`Prêmio: <b>${got} 🍌</b>`:"Hoje este jogo já deu bananas. Amanhã tem mais!"}</p>`;
}
function gameOver(o,id,score,win,again){
  closeLayer(o);const html=prize(id,score,win),a=dialog("Fim de jogo!",html);sfx(win?"levelUp":"popDown");a.append(button("Jogar de novo",()=>{$("dlg").close();again()},"primary"));a.closeBtn();if($("den"))drawDen();
}
function gameLayer(id,title){
  const o=overlay(id),bar=el("div","gtop"),h=el("b",null,title),x=button("✕",()=>closeLayer(o),"sair");x.setAttribute("aria-label","Sair do jogo");o.className="jogao";o.dataset.emoji="";bar.append(x,h);o.append(bar);o.head=h;return o;
}
function gamesBox(){
  const a=dialog("Jogos com o "+zName()),j=xt().jogos||{},best=id=>j[id]?.best?` · recorde ${j[id].best}`:"",go=f=>()=>{$("dlg").close();f()},pay=id=>(id==="banana"?xt().jogo?.d:j[id]?.d)===todayK()?"":" 🍌";
  a.append(button(`🌿 Pular cipó${pay("cipo")}<small>Toque para soltar${best("cipo")}</small>`,go(vines)),button(`🃏 Memória${pay("memoria")}<small>Ache os pares${best("memoria")}</small>`,go(memory)),button(`🥁 Tambor${pay("tambor")}<small>No ritmo, ele dança${best("tambor")}</small>`,go(drums)),button(`🍌 Pegar bananas${pay("banana")}<small>Uma vez por dia</small>`,go(game)),button(`🏃 Corrida com pulos${pay("corre")}<small>Toque para pular${best("corre")}</small>`,go(runner)),button(`⚽ Pênalti${pay("penalti")}<small>Chute com o dedo${best("penalti")}</small>`,go(penalty)),button(`🧠 Quiz de comida${pay("quiz")}<small>Qual tem mais?${best("quiz")}</small>`,go(quiz)),button(`🎣 Pescaria${pay("pesca")}<small>Complete o álbum${best("pesca")}</small>`,go(fishing)),button(`👨‍🍳 Cozinhar${pay("cozinha")}<small>Receitas de verdade</small>`,go(()=>cookBox())));
  a.style.gridTemplateColumns="1fr 1fr";a.querySelectorAll("small").forEach(s=>s.style.cssText="display:block;font-weight:500;opacity:.8");a.closeBtn();a.lastChild.style.gridColumn="1/-1";
}

/* cipó: pêndulo e salto. A física fica separada do desenho, para o teste poder jogar */
class Vines{
  constructor(h=600){this.h=h;this.L=h*.42;this.v=[];this.t=0;this.n=0;this.dead=false;for(let i=0;i<4;i++)this.add();this.on=0;this.x=this.end(0)[0];this.y=this.end(0)[1]}
  add(){const i=this.v.length,p=this.v[i-1];this.v.push({x:p?p.x+215+Math.min(45,i*2)+Math.random()*30:90,A:.72,w:2.35+Math.min(.5,i*.02),f:Math.random()*6.28,L:this.L*(.92+Math.random()*.16)})}
  ang(i,t=this.t){const v=this.v[i];return v.A*Math.sin(v.w*t+v.f)}
  end(i,t=this.t){const v=this.v[i],a=this.ang(i,t);return[v.x+Math.sin(a)*v.L,Math.cos(a)*v.L]}
  jump(){if(this.on<0||this.dead)return;const i=this.on,a=this.end(i),b=this.end(i,this.t-.01);this.vx=(a[0]-b[0])/.01*1.18+70;this.vy=(a[1]-b[1])/.01*.95-250;this.from=i;this.on=-1}
  step(dt){
    this.t+=dt;if(this.dead)return;
    if(this.on>=0){[this.x,this.y]=this.end(this.on);return}
    this.vy+=980*dt;this.x+=this.vx*dt;this.y+=this.vy*dt;
    for(let i=this.from+1;i<this.v.length;i++){const e=this.end(i);if(Math.abs(e[0]-this.x)<58&&this.y>e[1]-150&&this.y<e[1]+62){this.n+=i-this.from;this.on=i;while(this.v.length<i+4)this.add();return"pega"}}
    if(this.y>this.h+120){this.dead=true;return"cai"}
  }
}
function vines(){
  const o=gameLayer("cipo","0 cipós"),w=el("div","mundo"),svg=el("div","cips"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,tip=el("p","dica","Toque para soltar o cipó e agarrar o próximo");o.append(svg,w,tip);w.append(st);wear();p.quiet=1;
  const G=new Vines(Math.max(420,innerHeight-190)),top=64;let cam=G.x-innerWidth*.34,last=performance.now();const go=e=>{if(e.target.closest("button"))return;e.preventDefault();if(G.on<0)return;G.jump();tip.hidden=true;sfx("jumpCartoon",{volume:.5});vib(12);p.kick("t",200)};o.addEventListener("pointerdown",go);
  const loop=t=>{
    if(!o.isConnected)return;const dt=Math.min(.033,(t-last)/1000);last=t;const ev=G.step(dt);
    if(ev==="pega"){sfx("swing",{volume:.6});vib(20);p.kick("q",5);p.emit(G.n%5?"✨":"⭐",420,60,110);o.head.textContent=`${G.n} cipós`;if(G.n%5===0)sfx("dingCorrect")}
    if(ev==="cai"){sfx("ai");vib([60,40,120]);return gameOver(o,"cipo",G.n,Math.min(4,Math.floor(G.n/3)),vines)}
    const S=118,held=G.on>=0,aim=held?G.v[G.on].x+(G.x-G.v[G.on].x)*.55:G.x;cam+=(aim-innerWidth*.36-cam)*Math.min(1,dt*6);const a=held?G.ang(G.on):clamp(G.vx/900,-1,1)*.5;
    svg.innerHTML=`<svg width="100%" height="100%">${G.v.map((v,i)=>{const e=G.end(i),x=v.x-cam;return x<-300||x>innerWidth+300?"":`<path d="M${x},0Q${x+(e[0]-v.x)*.35},${e[1]*.55} ${e[0]-cam},${e[1]+top}" stroke="#3f7d2a" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="${e[0]-cam}" cy="${e[1]+top}" r="11" fill="#7dd666"/>`}).join("")}</svg>`;
    st.style.transform=`translate(${G.x-cam-S*.7}px,${G.y+top-S*.24}px) rotate(${-a*34}deg)`;p.hold_=p.rig?{e:held?"feliz":"grande",m:held?"sorriso":"o",a:HAND.alto3}:null;
    requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
}

/* memória: pares de comida */
function memory(){
  const o=gameLayer("memoria","Ache os 8 pares"),foods=["🍌","🍗","🥦","🍚","🥚","🍎","🥑","🍠","🐟","🥕","🍓","🥛"].sort(()=>Math.random()-.5).slice(0,8),deck=[...foods,...foods].sort(()=>Math.random()-.5),g=el("div","cartas"),st=stage(myPet(streakInfo().best),false);let open=[],left=8,tries=0,lock=false;o.append(st,g);wear();touchPet(st,{full:1});
  deck.forEach((f,i)=>{const c=button(`<i data-emoji>${f}</i>`,()=>{
    if(lock||c.classList.contains("up"))return;c.classList.add("up");c.setAttribute("aria-label",f);sfx("cardFlip",{volume:.6});vib(8);open.push(c);if(open.length<2)return;tries++;o.head.textContent=`${tries} tentativas`;const[a,b]=open;open=[];
    if(a.textContent===b.textContent){a.classList.add("ok");b.classList.add("ok");sfx("match");vib([15,30,15]);poke(st,"morder",{food:f});if(!--left)setTimeout(()=>o.isConnected&&gameOver(o,"memoria",Math.max(1,40-tries),tries<=14?4:tries<=20?3:2,memory),900)}
    else{lock=true;setTimeout(()=>{for(const c of[a,b]){c.classList.remove("up");c.setAttribute("aria-label","Carta virada")}lock=false},750)}},"carta");c.setAttribute("aria-label","Carta virada");g.append(c)});
}

/* tambor: as notas descem e você bate quando chegam na linha */
const BEAT=.46,TUNE="g.t.gg..t.g.t.t.g.t.gg.tt.g.ttg.t.gtgt..gg.tt.g.t.ggtt".split("").flatMap((c,i)=>c==="."?[]:[{t:2+i*BEAT,k:c==="g"?0:1}]);
function judge(notes,k,t){const n=notes.filter(n=>!n.hit&&!n.miss&&n.k===k).sort((a,b)=>Math.abs(a.t-t)-Math.abs(b.t-t))[0];if(!n||Math.abs(n.t-t)>.2)return 0;n.hit=true;return Math.abs(n.t-t)<.085?2:1}
function drums(){
  const o=gameLayer("tambor","0 pontos"),st=stage(myPet(streakInfo().best),false),p=st.querySelector(".pet").puppet,road=el("div","pista",'<div class="raia"></div><div class="raia"></div><u></u>'),pads=el("div","pads"),say=el("b","combo","Prepare-se…");o.append(st,say,road,pads);wear();p.quiet=1;
  const notes=TUNE.map(n=>({...n,e:el("i","nota k"+n.k)})),lanes=road.querySelectorAll(".raia");let pts=0,combo=0,t0=performance.now(),on=true;for(const n of notes)lanes[n.k].append(n.e);
  const now=()=>(performance.now()-t0)/1000,hit=k=>{if(!on)return;sfx(k?"tamborim":"tambor");vib(k?10:22);p.kick("q",k?2.2:4);p.kick("r",k?90:-90);p.kick("t",k?90:-90);pads.children[k].animate?.([{transform:"scale(.9)"},{transform:"none"}],140);const j=judge(notes,k,now());if(!j){combo=0;say.textContent="Quase!";return}combo++;pts+=j*5+Math.min(10,combo);say.textContent=(j===2?"Perfeito!":"Bom!")+(combo>2?` ${combo}x`:"");p.emit(j===2?"⭐":"🎵",250+Math.random()*350,200,100);o.head.textContent=pts+" pontos";if(combo%8===0&&!p.now)p.play(["danca1","danca3","pulos"][combo/8%3|0],{quiet:1})};
  [["tambor","Tambor"],["atabaque","Atabaque"]].forEach(([id,n],k)=>{const b=el("button","pad",`<img src="${COISA[id][0]}" alt="${n}" draggable="false">`);b.type="button";b.addEventListener("pointerdown",e=>{e.preventDefault();hit(k)});b.addEventListener("keydown",e=>{if(!e.repeat&&(e.key==="Enter"||e.key===" "))hit(k)});pads.append(b)});
  let hid=0;const loop=()=>{if(!o.isConnected)return;if(document.hidden){hid||=performance.now();return void setTimeout(loop,300)}if(hid){t0+=performance.now()-hid;hid=0}const t=now(),H=road.clientHeight-46;
    for(const n of notes){if(n.hit){n.e.hidden=true;continue}if(!n.miss&&t-n.t>.2){n.miss=1;combo=0}const y=H-(n.t-t)*H/1.7;n.e.style.transform=`translateY(${y}px)`;n.e.style.opacity=y<-40||n.miss?0:1}
    if(!p.now)p.sp.r.to=0,p.kick("y",Math.abs((t/BEAT)%1-.02)<.03?-260:0);
    if(t>notes.at(-1).t+1.4){on=false;const got=notes.filter(n=>n.hit).length/notes.length;return gameOver(o,"tambor",pts,got>.85?4:got>.6?3:got>.3?2:1,drums)}requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
}

/* foto: escolha a pose e o fundo; vira imagem para compartilhar */
const POSES=[["","Normal",0],["oi","Oi",.5],["joinha","Joinha",.5],["beijinho","Beijo",.5],["sorrisao","Sorrisão",.5],["lingua","Língua",.5],["coracaozinho","Coração",.5],["rei","Rei",.5],["rosca","Halter",.35],["morder","Comendo",.3],["violao","Violão",.5],["confete","Festa",.45],["tchans","Tchãrã",.5]];
/* o macaco do jeito que está vestido, como imagem com fundo transparente */
async function petSnap(z,u=0,{size=1080,view="-70 -120 1164 1164",bare,breath}={}){
  const box=el("div","pet"),p=puppet(box,"macaco");p.on=false;p.quiet=p.snap=1;box.style.cssText="position:fixed;left:-2000px;width:512px;height:512px";document.body.append(box);
  try{
    wear();p.nextIdle=1e12;for(const k in p.sp)p.sp[k].v=p.sp[k].s=0;if(breath!=null){p.breath=()=>breath;p.blink=1e12}zecaStill(p,typeof z==="string"?ZECA.find(q=>q.id===z)||null:z,u);
    const s=p.root.querySelector("svg").cloneNode(true),l=look();s.setAttribute("xmlns","http://www.w3.org/2000/svg");s.setAttribute("width",size);s.setAttribute("height",size);s.setAttribute("viewBox",view);s.setAttribute("style",p.root.getAttribute("style")||"");
    if(l.forma!=="branco")s.querySelectorAll(".esc").forEach(n=>n.remove());if(l.olho==="preto")s.querySelectorAll(".iris").forEach(n=>n.remove());if(bare)s.querySelectorAll(".z-extra,.z-shade").forEach(n=>n.remove());
    const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(s));await img.decode();return img;
  }finally{p.end();box.remove()}
}
/* o = {bg, text, art:[[imagem,x,y,largura]]} em frações do lado */
async function petImage(pose,scene,size=1080,o={}){
  const img=await petSnap(pose[0],pose[2],{size});await document.fonts.ready;
  const c=document.createElement("canvas"),x=c.getContext("2d");c.width=size;c.height=Math.round(size*1.2);
  const bg=o.bg||SHOP.find(q=>q[0]===scene)?.[5]||"linear-gradient(#ffd23f,#ff9f5f)",deg=/(\d+)deg/.exec(bg),cols=[...bg.matchAll(/#([0-9a-f]{3,8})\s*([\d.]+)?%?/gi)].map(m=>["#"+m[1],m[2]==null?null:+m[2]/100]);
  const g=deg?x.createLinearGradient(0,0,c.width,c.height):x.createLinearGradient(0,0,0,c.height);cols.forEach(([q,at],i)=>g.addColorStop(clamp(at??(i/Math.max(1,cols.length-1))),q));x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
  for(const[src,ax,ay,w]of o.art||[]){const a=new Image();a.src=src[0];await a.decode();x.drawImage(a,ax*size,ay*size,w*size,w*size*src[2]/src[1])}
  if(o.art)x.drawImage(img,size*.2,size*.3,size*.78,size*.78);else x.drawImage(img,size*.02,size*.06,size*.96,size*.96);
  const t=o.text||zName();x.textAlign="center";let f=size*.075;do x.font=`900 ${f}px Nunito,sans-serif`;while(x.measureText(t).width>size*.92&&(f-=2)>20);x.lineWidth=size*.014;x.strokeStyle="#0b1511";x.fillStyle="#fff";x.lineJoin="round";x.strokeText(t,size/2,size*1.145);x.fillText(t,size/2,size*1.145);
  return c.toDataURL("image/png");
}
function photoBox(){
  const o=overlay("fotoz"),pic=el("img"),a=el("div","chips"),b=el("div","chips"),g=el("div","grid2");o.className="jogao";pic.alt="Foto do "+zName();let pose=POSES[1],scene=xt().scene||"",url="",run=0;
  const scenes=[["","Banana"],...SHOP.filter(s=>s[4]==="scene").map(s=>[s[0],s[2]])];
  const draw=async()=>{const n=++run;a.replaceChildren(...POSES.map(p=>button(p[1],()=>{pose=p;draw()},p===pose?"primary":"")));b.replaceChildren(...scenes.map(([id,t])=>button(t,()=>{scene=id;draw()},id===scene?"primary":"")));try{const u=await petImage(pose,scene);if(n===run){url=u;pic.src=u}}catch{toast("Não consegui montar a foto.")}};
  g.append(button("Voltar",()=>closeLayer(o),"sair"),button("📷 Compartilhar",()=>{if(!url)return;sfx("toggleOn");o.animate?.([{filter:"brightness(3)"},{filter:"none"}],280);if(self.Android?.shareImage)Android.shareImage(url.split(",")[1]);else{const l=el("a");l.href=url;l.download="zeca.png";l.click()}},"primary"));
  o.append(pic,a,b,g);draw();
}

/* montar o prato: escolher, ajustar gramas e ver os totais antes de comer */
let plate=[];
function plateBox(){
  const o=overlay("prato"),bar=el("div","gtop"),find=el("input"),res=el("div"),list=el("div"),sum=el("div","card soma"),g=el("div","grid2");o.className="jogao claro";find.placeholder="Buscar alimento: arroz, frango…";find.setAttribute("aria-label","Buscar alimento");find.autocomplete="off";
  const x=button("✕",()=>closeLayer(o),"sair");x.setAttribute("aria-label","Voltar");bar.append(x,el("b",null,"Montar meu prato"));
  const add=button("Vou comer",()=>{if(!plate.length)return;addItems(plate.map(q=>({...scale(q.f,q.g),n:q.f[0]})));plate=[];closeLayer(o)},"primary");g.append(button("Limpar",()=>{plate=[];draw()}),add);
  const base=()=>["arroz tipo 1 cozido","feijão carioca cozido","frango peito grelhado","ovo inteiro cozido","banana prata","patinho grelhado"].map(q=>search(q,1)[0]).filter(Boolean);
  const hits=()=>{const q=find.value.trim(),l=q?search(q,7):base();res.replaceChildren(el("small","note",q?(l.length?"Toque para pôr no prato":"Não achei esse alimento."):"Mais comuns"));for(const f of l){const b=el("button","item",`<div class="t"><span data-emoji>${foodIcon(f[0])}</span> ${esc(f[0])}<small>${Math.round(f[1])} kcal · ${r1(f[2])} g prot em 100 g</small></div><b>+</b>`);b.type="button";b.onclick=()=>{const u=/ovo/i.test(f[0])?50:/p[ãa]o/i.test(f[0])?50:100;const old=plate.find(q=>q.f[0]===f[0]);old?old.g+=u:plate.push({f,g:u});find.value="";sfx("pop",{volume:.5});vib(10);draw()};res.append(b)}};
  const draw=()=>{hits();const t=plateSum(plate),d=day(todayK()),m=goals(),lk=m.k-total(d,"k"),lp=m.p-total(d,"p");
    list.replaceChildren(...plate.map((q,i)=>{const r=el("div","pr"),s=scale(q.f,q.g),v=el("b",null,q.g+" g"),step=n=>()=>{q.g=Math.max(0,q.g+n);if(!q.g)plate.splice(i,1);draw()};r.append(el("span",null,`${esc(q.f[0])}<small>${Math.round(s.k)} kcal · ${Math.round(s.p)} g prot</small>`),button("−",step(-10)),v,button("+",step(10)));r.children[1].setAttribute("aria-label","Menos 10 g");r.children[3].setAttribute("aria-label","Mais 10 g");return r}));
    sum.innerHTML=`<b>${t.k} kcal · ${t.p} g de proteína</b><small>${plate.length?t.k<=lk?`✅ Cabe: ainda sobram ${Math.round(lk-t.k)} kcal${t.p>=lp?" e a proteína do dia fecha":` e faltam ${Math.round(lp-t.p)} g de proteína`}.`:`⚠️ Passa ${Math.round(t.k-lk)} kcal da meta de hoje.`:`Hoje ainda cabem ${Math.max(0,Math.round(lk))} kcal e faltam ${Math.max(0,Math.round(lp))} g de proteína.`}</small>`;add.disabled=!plate.length};
  find.oninput=hits;o.append(bar,sum,list,find,res,g);draw();
}
const plateSum=l=>{const s=l.map(q=>scale(q.f,q.g)),f=k=>Math.round(s.reduce((a,i)=>a+i[k],0));return{k:f("k"),p:f("p")}};
(()=>{const css=document.createElement("style");css.textContent=`
.jogao{position:fixed;inset:0;z-index:24;background:linear-gradient(#5cc0ef,#c9efc0 70%,#4c9a45);color:#0b1511;display:flex;flex-direction:column;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
.jogao>*{flex:none}.jogao .stage>.scene,.jogao .z-extra,.jogao .mama{display:none}.jogao .stage>.pet{inset:0}.gtop{display:flex;gap:12px;align-items:center;width:100%;max-width:480px;font-size:20px;position:relative;z-index:3}.gtop b{font-weight:800}.gtop button{width:44px;height:44px;padding:0;background:#0b1511;color:#fff;border:0}
#cipo{background:linear-gradient(#0f5f4a,#2f9e5f 55%,#0f3d26)}#cipo .gtop{color:#fff}#cipo .cips,#cipo .mundo{position:absolute;inset:0;pointer-events:none}#cipo .stage{position:absolute;left:0;top:0;width:118px;transform-origin:70% 24%}.dica{position:absolute;bottom:90px;color:#fff;font-weight:800;text-align:center;padding:0 24px}
#memoria .stage{width:min(54vw,30vh);margin-top:auto}#memoria .cartas{margin-bottom:auto}.cartas{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;width:min(100%,420px,56vh)}.carta{aspect-ratio:1;padding:0;font-size:36px;background:repeating-linear-gradient(45deg,#ffd23f 0 8px,#ffc21a 8px 16px);border:3px solid #fff;border-radius:18px}.carta i{font-style:normal;visibility:hidden}.carta.up{background:#fff}.carta.up i{visibility:visible}.carta.ok{background:#d6f7c8;border-color:#2d831d}
#tambor{background:linear-gradient(#3a1d6e,#a03a7a 60%,#e07a3a);color:#fff}#tambor .stage{width:min(48vw,27vh)}.combo{font-size:22px;height:30px}.pista{position:relative;flex:1 1 0!important;min-height:120px;width:100%;max-width:400px;display:grid;grid-template-columns:1fr 1fr;gap:10px;overflow:hidden;border-radius:20px}.raia{position:relative;background:#0004;border-radius:16px}.pista u{position:absolute;left:0;right:0;bottom:16px;height:44px;border:4px solid #ffd23f;border-radius:14px}.nota{position:absolute;left:calc(50% - 20px);top:-14px;width:40px;height:40px;border-radius:50%;background:#ffd23f;border:4px solid #fff}.nota.k1{background:#33d1f7}.nota[hidden]{display:none}
.pads{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:400px}.pad{height:110px;background:#0006;border:3px solid #ffd23f}.pad+.pad{border-color:#33d1f7}.pad img{height:78px;max-width:100%;object-fit:contain;pointer-events:none}
#fotoz{background:var(--bg);color:var(--fg)}#fotoz img{flex:1 1 0;min-height:0;max-width:100%;object-fit:contain;border-radius:24px}#fotoz .chips{max-width:100%;touch-action:pan-x}#fotoz .grid2,#prato .grid2{width:100%;max-width:480px}
#prato{background:var(--bg);color:var(--fg);overflow-y:auto;touch-action:pan-y;user-select:auto}#prato>*{width:100%;max-width:480px}#prato .soma{position:sticky;top:0;z-index:2;text-align:center;box-shadow:0 8px 20px #0006}#prato .soma b{font-size:21px;display:block}#prato small{display:block;color:var(--muted);text-align:left}#prato .soma small{text-align:center}#prato .grid2{position:sticky;bottom:0;background:var(--bg);padding-top:8px;margin-top:auto}
.pr{display:grid;grid-template-columns:1fr 44px 58px 44px;gap:6px;align-items:center;padding:7px 0;border-top:1px solid var(--line)}.pr button{padding:9px 0;font-size:20px}.pr b{text-align:center}
`;document.head.append(css)})();
