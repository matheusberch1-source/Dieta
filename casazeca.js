/* ---------- a casa do Zeca: cômodos, cuidados, conversa, diário e presente ---------- */
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const zx=()=>({...xt().zeca});
/* a vida dele é a sua: comida, água, energia e força vêm dos seus registros */
self.vida=()=>{
  const d=day(todayK()),g=goals(),m=nowMin(),part=clamp((m-420)/840,.12,1),z=zx(),now=Date.now(),h=xt().sleep[todayK()],from=dayAt(-13),w=[...tr().logs,...tr().runs].filter(l=>l.d>=from).length;
  const f=v=>Math.round(clamp(v)*20)/20;
  return{comida:f(d.items.length?total(d,"k")/(g.k*part):m<570?.7:.15),agua:f(m<540&&!d.water?.7:d.water/(g.w*part)),energia:h?f(h/7.5):.65,limpo:f(1-(now-(z.banho||now-28*36e5))/(48*36e5)),diversao:f(1-(now-(z.brinca||now-15*36e5))/(30*36e5)),forca:f(w/6)};
};
const NEEDS=[["comida","🍗","Comida","Vem do que você registra. Coma e me sirva na cozinha."],["agua","💧","Água","Vem da água que você bebe."],["energia","⚡","Energia","Vem do seu sono. Registre quantas horas dormiu."],["limpo","🫧","Banho","Me dá um banho no banheiro."],["diversao","🎾","Diversão","Brinca comigo, faz carinho ou joga."],["forca","💪","Força","Vem dos seus treinos das últimas 2 semanas."]];
const LOVE=[["Conhecidos",0],["Colegas",40],["Amigos",120],["Melhores amigos",300],["Irmãos",700]];
const loveOf=n=>LOVE.findLast(l=>n>=l[1]);
/* cuidar soma amizade (com limite por dia) e guarda a hora */
function care(kind){
  const gain={toque:1,carinho:2,cocegas:2,colo:1,comida:3,banho:6,bola:3,jogo:4,papo:2}[kind]||1;
  saveXt(x=>{const z=x.zeca={...x.zeca};if(z.d!==todayK()){z.d=todayK();z.hoje={};z.pts=0}z.hoje={...z.hoje,[kind]:(z.hoje?.[kind]||0)+1};const add=Math.min(gain,Math.max(0,40-(z.pts||0)));z.pts=(z.pts||0)+add;z.amor=(z.amor||0)+add;if(kind==="banho")z.banho=Date.now();else if(kind!=="comida")z.brinca=Date.now();
    if(kind==="banho"||kind==="bola"||kind==="jogo"||kind==="carinho"){x.zdias={...x.zdias,[todayK()]:z.hoje};for(const k of Object.keys(x.zdias))if(k<dayAt(-40))delete x.zdias[k]}});
}
let careTimer=0,carePending="";
const careSoon=k=>{carePending=k;clearTimeout(careTimer);careTimer=setTimeout(()=>care(carePending),900)};

/* cômodos */
const im=(id,css)=>`<img src="${COISA[id][0]}" alt="" style="${css}">`;
const ROOMS=[
 ["cozinha","🍳","Cozinha","linear-gradient(#ffe3b0 0 62%,#d9a066 62% 63.5%,#b97a45 63.5%)",()=>im("janela","left:8%;top:9%;width:21%")+im("panela","right:5%;bottom:47.5%;width:17%")+im("frigideira","right:24%;bottom:47.5%;width:14%")+im("pote","right:7%;bottom:71%;width:10%")+im("cesta","left:6%;bottom:36%;width:19%")+im("caneca","right:21%;bottom:71%;width:9%")+'<u style="right:4%;top:29%;width:32%"></u><u style="right:0;top:52.5%;width:44%;height:11px"></u>'],
 ["banheiro","🛁","Banheiro","repeating-linear-gradient(90deg,#ffffff30 0 2px,transparent 2px 44px),repeating-linear-gradient(#ffffff30 0 2px,transparent 2px 44px),linear-gradient(#8ed8ee 0 64%,#5aa9c9 64% 65.5%,#d5eef6 65.5%)",()=>im("espelho","left:9%;top:10%;width:17%")+im("privada","right:5%;top:41%;width:20%")+im("banheira","left:2%;top:36%;width:36%")+im("planta","right:9%;top:14%;width:12%")+im("pato","left:32%;top:58%;width:9%")],
 ["quarto","🛏️","Quarto","linear-gradient(#5b4b9a 0 64%,#3a2f6b 64% 65.5%,#8a5a3c 65.5%)",()=>im("cama","left:1%;top:41%;width:44%")+im("janela","right:9%;top:9%;width:22%")+(self.sky?.().id==="noite"?im("lua","right:14%;top:12%;width:11%"):"")+im("relogio","right:5%;bottom:45%;width:11%")+im("urso","right:18%;bottom:45%;width:13%")+'<u style="right:0;top:55%;width:36%;height:11px"></u>'],
 ["academia","🏋️","Academia","linear-gradient(#2c3a47 0 62%,#ffd23f 62% 63%,#1d262e 63%)",()=>im("trofeu","left:8%;top:12%;width:15%")+im("luva","right:9%;top:12%;width:15%")+im("tenis","left:5%;bottom:33%;width:17%")+im("basquete","right:6%;bottom:33%;width:15%")+'<s style="left:30%;top:7%;width:40%;height:34%"></s>'],
 ["quintal","🌳","Quintal","",()=>{const n=self.sky?.().id==="noite";return im(n?"lua":"sol","right:9%;top:7%;width:17%")+im("nuvem","left:12%;top:11%;width:22%")+im("montanha","left:30%;top:31%;width:36%")+im("arvore","left:0;top:27%;width:32%")+im("palmeira","right:2%;top:29%;width:28%")+im("tulipa","left:7%;top:64%;width:9%")+im("girassol","right:8%;top:62%;width:11%")}]];
/* cômodos da versão 24 */
ROOMS.push(["sala","🛋️","Sala","linear-gradient(#f2b8a2 0 62%,#a8553e 62% 63.5%,#8a4a34 63.5%)",()=>im("sofa2","left:2%;bottom:34%;width:40%")+im("tele","right:3%;top:22%;width:32%")+'<u style="right:2%;top:43.5%;width:34%"></u><span class="canal" data-emoji>🌴</span>'+im("radio","left:8%;top:16%;width:14%")+'<u style="left:4%;top:29.5%;width:24%"></u>'],
 ["piscina","🏊","Piscina","linear-gradient(#7fd3f7 0 38%,#f2dcae 38% 48%,#e9f7fb 48% 50%,#25a9dc 50%)",()=>im("sol","right:8%;top:6%;width:16%")+im("palmeira","left:0;top:8%;width:30%")+im("v_praia","right:6%;top:26%;width:26%")]);
/* móveis comprados: cada um no seu cômodo */
const PLACE={quadro:["quarto","left:38%;top:12%;width:18%"],planta:["cozinha","left:33%;top:42%;width:13%"],livros:["quarto","left:5%;top:20%;width:15%"],urso:["quarto","right:3%;top:66%;width:16%"],bola:["quintal","left:20%;top:66%;width:12%"],janela:["banheiro","left:40%;top:9%;width:18%"],violao:["quintal","right:22%;top:55%;width:16%"],sofa:["academia","left:28%;top:36%;width:30%"],tv:["academia","left:38%;top:12%;width:22%"],cama:["quintal","left:32%;top:50%;width:24%"],trofeu:["academia","right:26%;top:14%;width:12%"]};
let roomNow="cozinha";
const homePet=()=>$("den")?.querySelector(".pet")?.puppet;
const sayDen=t=>{const b=$("den")?.querySelector(".say");if(!b)return;b.textContent=t;b.style.animation="none";void b.offsetWidth;b.style.animation=""};

den=function(go){
  if(typeof go==="string")roomNow=go;let p=$("den");
  if(!p){
    p=el("div");p.id="den";const st=stage(myPet(streakInfo().best),false);
    p.innerHTML='<div class="dtop"></div><div class="needs"></div><div class="room"><div class="bg"></div><div class="veil"></div><div class="say"></div><div class="tray"></div></div><div class="rooms"></div><div class="dact"></div>';
    const r=p.querySelector(".room");r.insertBefore(st,p.querySelector(".veil"));document.body.append(p);touchPet(st,{full:1,say:sayDen,care:careSoon,tap:()=>{const q=homePet();if(q?.asleep){wake();return false}}});swipeRooms(r);
    const q=homePet();q.awake=1;setTimeout(()=>{if(p.isConnected){poke(st,"oi");const t=papo();t?papoDen(t):sayDen(phrase(streakInfo())[0])}},350);
  }
  drawDen();wear();
};
function wake(){const q=homePet();if(!q)return;q.asleep=false;$("den").classList.remove("escuro");modeAt=0;poke($("den").querySelector(".stage"),"espreguica");sfx("bocejo");sayDen("Uaaah… que soneca boa!")}
const modeBase=self.zecaMode;self.zecaMode=p=>p?.asleep?"sono":p?.awake&&modeBase(p)==="sono"?"normal":modeBase(p);
function closeDen(){const p=$("den");if(!p)return;homePet()&&(homePet().asleep=false);self.Android?.parrot?.(false);parrotOn=false;closeLayer(p);sfx("doorOpen",{volume:.4});streakKey="";render()}
function drawDen(dir=0){
  const p=$("den");if(!p)return;const pet=myPet(streakInfo().best),g=progress(),v=vida(),z=zx(),R=ROOMS.find(r=>r[0]===roomNow),q=homePet();anim(p.querySelector(".pet"),pet);if(homePet()!==q)homePet().awake=1;
  const top=p.querySelector(".dtop"),nm=button(`<b>${esc(pet==="macaco"?zName():FRIENDS.find(f=>f[0]===pet)[1])}</b><small>${PHASES[phase()][0]} · nível ${g.level} · ${loveOf(z.amor||0)[0]} ❤️ ${z.amor||0}</small>`,()=>friendsBox()),x=button("✕",closeDen,"sair"),ban=button(`🍌 ${g.bananas}`,()=>toast("Ganhe bananas com metas, treinos, jogos e o baú."));x.setAttribute("aria-label","Voltar");top.replaceChildren(x,nm,ban);
  p.querySelector(".needs").replaceChildren(...NEEDS.map(([k,e,t,why])=>{const b=button(`<i style="--v:${Math.round(v[k]*100)};--c:${v[k]<.3?"var(--red)":v[k]<.6?"var(--orange)":"var(--leaf)"}"><em data-emoji>${e}</em></i><small>${t}</small>`,()=>sayDen(`${t}: ${Math.round(v[k]*100)}%. ${why}`));b.setAttribute("aria-label",`${t} ${Math.round(v[k]*100)}%`);return b}));
  const r=p.querySelector(".room"),bg=r.querySelector(".bg"),own=xt().own;
  if(bg.dataset.r!==roomNow){const n=el("div","bg",R[4]());n.dataset.r=roomNow;n.style.background=R[3]||(self.sky?.().id==="noite"?"linear-gradient(#0b1440,#26356b 58%,#1f5a35 58%)":"linear-gradient(#6cc7f5,#d3f0ff 58%,#6fbf5f 58%)");bg.after(n);self.roomLook?.(n,roomNow);if(dir&&!calm()){n.animate([{transform:`translateX(${dir*100}%)`},{transform:"none"}],{duration:280,easing:"cubic-bezier(.2,.8,.2,1)"});bg.animate([{transform:"none"},{transform:`translateX(${-dir*100}%)`}],{duration:280,easing:"cubic-bezier(.2,.8,.2,1)"}).onfinish=()=>bg.remove();const h=homePet();h.kick("x",dir*-900);h.kick("y",-900);h.kick("t",dir*90)}else bg.remove();
    clearFoam();if(homePet().asleep)wake()}
  r.querySelectorAll(":scope>img").forEach(i=>i.remove());for(const[id,n]of HOUSE)if(own.includes("m_"+id)&&PLACE[id][0]===roomNow){const i=el("img");i.src=MOVEL[id];i.alt=n;i.style.cssText=PLACE[id][1];r.querySelector(".stage").before(i)}
  self.denExtras?.(r);
  p.querySelector(".rooms").replaceChildren(...ROOMS.map(([id,e,t])=>{const b=button(`<em data-emoji>${e}</em>`,()=>goRoom(id),id===roomNow?"sel":"");b.setAttribute("aria-label",t);return b}));
  p.querySelector(".dact").replaceChildren(button(`${parrotOn?"🔴":"🎤"}<small>${parrotOn?"Ouvindo":"Repetir"}</small>`,parrotToggle,parrotOn?"primary":""),button("👕<small>Criar</small>",()=>studio()),button("🎮<small>Jogos</small>",gamesBox),button("💬<small>Conversar</small>",()=>chat()),button("⋯<small>Mais</small>",moreBox));
  drawTray(r.querySelector(".tray"));
}
function goRoom(id){const a=ROOMS.findIndex(r=>r[0]===roomNow),b=ROOMS.findIndex(r=>r[0]===id);if(a===b||b<0)return;roomNow=id;sfx("whoosh",{volume:.35});vib(10);drawDen(Math.sign(b-a));sayDen({cozinha:"Hum, que cheiro bom!",banheiro:"Hora do banho? Esfrega bem!",quarto:"Apaga a luz se quiser que eu durma.",academia:"Bora ficar forte!",quintal:"Joga a bola pra mim!",sala:"Sofá, pipoca e TV. Bora?",piscina:"Tchibum! A água tá ótima!"}[id])}
function swipeRooms(r){let s=null;r.addEventListener("pointerdown",e=>{if(!e.target.closest(".stage,.tray,button"))s=[e.clientX,e.clientY]});r.addEventListener("pointerup",e=>{if(!s)return;const dx=e.clientX-s[0],dy=e.clientY-s[1];s=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy))return;const i=ROOMS.findIndex(q=>q[0]===roomNow)+(dx<0?1:-1);if(ROOMS[i])goRoom(ROOMS[i][0]);else homePet()?.kick("x",dx<0?-500:500)});r.addEventListener("pointercancel",()=>s=null)}

/* objetos que se arrastam até ele */
function dragger(node,o){
  node.style.touchAction=o.pan?"pan-x":"none";
  node.addEventListener("pointerdown",e=>{
    if(e.button)return;const p=homePet();if(!p)return;if(p.asleep)return wake();const g=node.cloneNode(true),r=node.getBoundingClientRect();g.className="drag";g.removeAttribute("id");g.style.width=r.width+"px";document.body.append(g);try{node.setPointerCapture(e.pointerId)}catch{}
    const st=$("den").querySelector(".stage"),put=v=>{g.style.transform=`translate(${v.clientX-r.width/2}px,${v.clientY-r.height*.62}px) scale(1.25)`},c={p,st,g,pts:[]};node.style.opacity=.25;put(e);vib(8);sfx("pop",{volume:.3});
    const mv=v=>{put(v);const s=spotOf(st,{clientX:v.clientX,clientY:v.clientY-r.height*.12});c.pts.push([v.clientX,v.clientY,performance.now()]);c.pts=c.pts.slice(-6);p.aim(s.at);o.move?.(s.at,c)};
    const fin=v=>{node.removeEventListener("pointermove",mv);node.removeEventListener("pointerup",fin);node.removeEventListener("pointercancel",fin);node.style.opacity="";p.aim(null);p.hold_=null;const s=spotOf(st,{clientX:v.clientX,clientY:v.clientY-r.height*.12});if(v.type==="pointerup")o.drop?.(s.at,c,v);if(!c.keep)g.remove()};
    node.addEventListener("pointermove",mv);node.addEventListener("pointerup",fin);node.addEventListener("pointercancel",fin)});
  return node;
}
const MOUTH=[372,500];
const thing=(id,t)=>{const b=el("div","thing",`<img src="${COISA[id][0]}" alt="" draggable="false"><small>${t}</small>`);return b};
const served=()=>{const s=xt().servido;return s?.d===todayK()?s.ids:[]};
function eat(food,name,after){
  const p=homePet(),st=$("den").querySelector(".stage");p.play("morder",{food});vib([20,120,20,120,20]);for(let n=0;n<4;n++)setTimeout(()=>p.emit("✨",300+n*50,560,46),n*150);
  sayDen(name);after?.();
}
/* banho: espuma onde o sabão passa, e o chuveiro leva embora */
let foamHad=0;
function clearFoam(){const p=homePet();if(p?.rig){p.foam=[];foamHad=0;p.lookKey="";p.q.foam.innerHTML=""}}
function drawFoam(p){p.q.foam.innerHTML=p.foam.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".93" stroke="#b9e3f5" stroke-width="5"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.25}" fill="#fff"/>`).join("")}
function soap([x,y],{p}){
  if(!p.rig){if(x>150&&x<850&&y>100){p.hold_=null;foamHad=Math.min(20,foamHad+.4);p.emit("🫧",x,y,70)}return}
  if(x<90||x>720||y<100||y>970)return;p.hold_={e:y<420?"fecha":"feliz",m:"ri"};p.foam??=[];if(p.foam.some(f=>near(f,[x,y],46))||p.foam.length>=46)return;
  p.foam.push([Math.round(x+Math.random()*24-12),Math.round(y+Math.random()*24-12),Math.round(30+Math.random()*26)]);foamHad=Math.max(foamHad,p.foam.length);drawFoam(p);sfx("bubble",{volume:.35,rate:.8+Math.random()*.6});vib(6);if(p.foam.length===16)sayDen("Tá ótimo de espuma! Agora o chuveiro.");
}
function rinse([x,y],{p,g}){
  const t=performance.now();if(t-(g._w||0)>70){g._w=t;p.emit("💧",x+Math.random()*160-80,y+300,60);sfx("waterDrop",{volume:.3,rate:.8+Math.random()*.5})}
  const before=p.foam?.length||0;if(p.rig){p.foam=(p.foam||[]).filter(f=>!(Math.abs(f[0]-x)<150&&f[1]>y-90));if(p.foam.length!==before)drawFoam(p);p.hold_={e:"fecha",m:"sorrisinho"}}
  if(foamHad>=14&&!(p.foam?.length)&&!g._done){g._done=1;foamHad=0;p.hold_=null;care("banho");setTimeout(()=>{if(!p.on)return;p.lookKey="";p.play("sacudir");sayDen("Cheirosinho! ✨");setTimeout(()=>p.on&&p.play("cheiroso"),1600);sfx("sparkle");drawDen()},250)}
}
/* bola: joga com o dedo, ele cabeceia */
function throwBall(c,v,id){
  const p=c.p,g=c.g,r=$("den").querySelector(".room").getBoundingClientRect(),a=c.pts[0]||[v.clientX,v.clientY,0],dt=Math.max(30,performance.now()-a[2])/1000,w=g.offsetWidth;let x=v.clientX,y=v.clientY,vx=clamp((v.clientX-a[0])/dt,-1500,1500),vy=clamp((v.clientY-a[1])/dt,-1700,900),hits=0,last=performance.now(),t0=last,cool=0;c.keep=1;p.aim([400,0]);
  const loop=t=>{if(!g.isConnected||!$("den"))return g.remove();const d=Math.min(.03,(t-last)/1000);last=t;vy+=1500*d;x+=vx*d;y+=vy*d;const R=w*.5;
    if(x<r.left+R||x>r.right-R){vx*=-.8;x=clamp(x,r.left+R,r.right-R)}if(y>r.bottom-R-60){y=r.bottom-R-60;if(Math.abs(vy)>120)sfx("bounce",{volume:clamp(Math.abs(vy)/1400)*.6});vy*=-.62;vx*=.85}
    const s=spotOf(c.st,{clientX:x,clientY:y}).at;p.aim(s);
    if(t>cool&&s[0]>70&&s[0]<680&&s[1]>10&&s[1]<330&&vy>-200){hits++;cool=t+500;vy=-(720+Math.random()*260);vx=(Math.random()-.5)*420;p.play("cabecada",{quiet:1});p.kick("hy",300);sfx("ballKick",{volume:.6});vib(18);p.emit("✨",s[0],s[1],70)}
    g.style.transform=`translate(${x-R}px,${y-R}px) rotate(${x*2}deg) scale(1.25)`;
    if(t-t0>9000||t-t0>2500&&Math.abs(vy)<40&&Math.abs(vx)<30){g.remove();p.aim(null);p.play(hits?p.pick("premio"):"quase");sayDen(hits?`${hits} cabeçada(s)! De novo!`:"Joga mais alto, na minha cabeça!");if(hits)care("bola");return}
    requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
function drawTray(t){
  t.replaceChildren();const p=homePet();
  if(roomNow==="cozinha"){
    const ids=served(),items=day(todayK()).items.filter(i=>!ids.includes(i.id)),mouthy=(at,c)=>{const near_=near(at,MOUTH,230);c.p.hold_=near_?{e:"grande",m:"aberta"}:{e:"brilho",m:"sorrisinho"}};
    for(const i of items){const e=foodIcon(i.n);t.append(dragger(el("div","thing",`<em data-emoji>${e}</em><small>${esc(i.n.split(",")[0])}</small>`),{pan:1,move:mouthy,drop:(at,c)=>{if(!near(at,MOUTH,240))return sayDen("Traz mais perto da minha boca!");const txt=i.p>=20?`Nham! ${Math.round(i.p)} g de proteína, vou ficar forte!`:i.fi>=3?"Fibra boa! Minha barriga agradece.":i.k>=600?"Nossa, encheu! Agora vamos com calma.":one(["Nham nham!","Que delícia!","Você escolheu bem."]);eat(e,txt,()=>{saveXt(x=>{const s=x.servido?.d===todayK()?x.servido:{d:todayK(),ids:[]};x.servido={d:s.d,ids:[...new Set([...s.ids,i.id])]}});care("comida");drawDen()})}}))}
    const b=progress().bananas;t.append(dragger(el("div","thing"+(b?"":" off"),`<em data-emoji>🍌</em><small>Banana (${b})</small>`),{pan:1,move:mouthy,drop:(at)=>{if(!near(at,MOUTH,240))return;if(!progress().bananas)return sayDen("Acabaram as bananas. Bata uma meta!");eat("🍌",one(["Banana! Minha favorita!","Uh uh ah ah!","Mais uma?"]),()=>{pref("bananas",(+pref("bananas")||0)+1);care("comida");drawDen()})}}));
    if(!items.length)t.prepend(button(day(todayK()).items.length?"Já servi tudo":"➕ Registrar comida",()=>{closeDen();show("hoje");$("text").scrollIntoView({block:"center"})},"mini"));
  }else if(roomNow==="banheiro"){
    t.append(dragger(thing("sabao","Sabão"),{move:soap}),dragger(thing("ducha","Chuveiro"),{move:rinse}),dragger(thing("escova","Escova"),{move:(at,c)=>{if(!near(at,MOUTH,170))return;c.p.hold_={e:"fecha",m:"dentes"};c.n=(c.n||0)+1;if(c.n%7===0){sfx("clickSoft");c.p.emit("🫧",at[0],at[1],50);vib(6)}if(c.n===60){c.p.hold_=null;c.p.play("sorrisao");sfx("sparkle");sayDen("Dentes brilhando! ✨")}}}),dragger(thing("pato","Patinho"),{drop:(at,c)=>{if(near(at,[400,600],420)){c.p.play("cocegas");sfx("squish",{rate:1.6});sayDen("Quá quá!")}}}));
  }else if(roomNow==="quarto"){
    const off=p?.asleep;t.append(Object.assign(thing("lampada",off?"Acender":"Apagar"),{onclick:()=>{if(p.asleep)return wake();p.asleep=true;$("den").classList.add("escuro");sfx("toggleOff");sayDen("Boa noite… zzz");p.play("ronco");drawTray(t)}}),dragger(thing("urso","Ursinho"),{drop:(at,c)=>{if(near(at,[420,620],420)){c.p.play("abraco");sayDen("Meu ursinho!");careSoon("carinho")}}}),button("😴 Meu sono",askSleep,"mini"),button("🌬️ Respirar",breatheAsk,"mini"));
  }else if(roomNow==="academia"){
    const bar=el("div","thing",`<svg viewBox="-105 -60 210 120" width="54">${GEAR.HALTER}</svg><small>Halter</small>`);
    t.append(dragger(bar,{drop:(at,c)=>{if(near(at,[430,620],460)){c.p.play("rosca");sayDen(one(["Um! Dois! Três!","Capricha na sua série também!","Sente o músculo!"]));careSoon("bola")}}}),dragger(thing("luva","Luva"),{drop:(at,c)=>{if(near(at,[430,620],460)){c.p.play("soquinho");c.p.kick("r",160);sayDen("Pow!")}}}),button("🎓 Truques",()=>tricksBox(),"mini"),button("🏋️ Treinar de verdade",()=>{closeDen();show("treino")},"mini primary"));
  }else if(self.extraTray?.(roomNow,t,p)){}else{
    for(const[id,n]of[["futebol","Futebol"],["basquete","Basquete"],["disco","Disco"]])t.append(dragger(thing(id,n),{drop:(at,c,v)=>throwBall(c,v,id)}));t.append(button("🌱 Horta",()=>gardenBox(),"mini primary"),button("🎮 Jogos",gamesBox,"mini"));
  }
}
let snore=0;setInterval(()=>{const p=homePet();if(p?.asleep&&!document.hidden&&++snore%2){sfx("ronco",{volume:.35});p.emit("💤",640,150,80)}},2300);

/* repetir a voz: grava só na memória, toca fininho e descarta */
let parrotOn=false;
function parrotToggle(){
  if(!self.Android?.parrot){if(self.Android)toast("Para eu repetir sua voz, instale o APK novo.");else toast("Só funciona no celular.");return}
  parrotOn=!parrotOn;if(parrotOn){Android.voice?.(voiceRate())}Android.parrot(parrotOn);sayDen(parrotOn?"Pode falar que eu repito!":"Parei de ouvir.");drawDen();
}
self.onParrot=(s,env)=>{
  const p=homePet();if(!p){self.Android?.parrot?.(false);parrotOn=false;return}
  if(s==="negado"){parrotOn=false;sayDen("Preciso da permissão do microfone.");drawDen();return}
  if(s==="ouvindo"){p.talk=null;p.hold_={e:"grande",m:"reta",a:HAND.orelha};p.aim([200,500])}
  else if(s==="falando"){p.hold_=null;p.aim(null);const t0=performance.now(),e=Array.isArray(env)?env:[];p.talk=t=>{const v=e[Math.floor((t-t0)/50)];if(v==null){p.talk=null;return null}return clamp(v)};careSoon("papo")}
  else{p.talk=null;p.hold_=null;p.aim(null);if(s==="erro"){parrotOn=false;sayDen("Não consegui usar o microfone.");drawDen()}else if(s==="parado"&&parrotOn){parrotOn=false;drawDen()}}
};

/* ele puxa conversa, no máximo 4 vezes por dia */
function papo(){
  if(!ready)return null;const t=todayK(),x=xt(),m=nowMin(),d=day(t),g=goals(),done=x.papo?.d===t?x.papo.ids:[],wd=new Date().getDay();if(done.length>=4||m<330)return null;
  const mark=(id,f)=>()=>{saveXt(y=>{const q=y.papo?.d===t?y.papo.ids:[];y.papo={d:t,ids:[...new Set([...q,id])]};f?.(y)})},keep=(k,v)=>y=>{y.ditos={...y.ditos,[t]:{...y.ditos?.[t],[k]:v}};for(const q of Object.keys(y.ditos))if(q<dayAt(-40))delete y.ditos[q]};
  const trained=[...tr().logs,...tr().runs].some(l=>l.d===t),part=clamp((m-420)/840,.1,1),L=[
   m<840&&!x.sleep[t]&&["sono","Bom dia! Quantas horas você dormiu?",[5,6,7,8].map(h=>[h===8?"8 ou mais":h+" h",y=>{y.sleep={...y.sleep,[t]:h}},h>=7?"Boa! Tô cheio de energia.":"Pouco, hein? Hoje a gente deita mais cedo."])],
   trained&&["treino","Vi que você treinou! Como foi?",[["Pesado",keep("treino","pesado"),"É assim que cresce! Descansa bem."],["Bom",keep("treino","bom"),"Mandou bem!"],["Leve",keep("treino","leve"),"Treino leve também conta."]]],
   [1,3,5].includes(wd)&&!trained&&m>=540&&m<1260&&["vai","Hoje é dia de treino. Bora?",[["Bora!",null,"Aí sim!",()=>{if($("den"))closeDen();show("treino")}],["Mais tarde",null,"Combinado, eu te espero."],["Hoje não",keep("treino","folga"),"Tudo bem. Descansar faz parte."]]],
   m>=600&&d.water<g.w*part*.7&&["agua","Tô com sede. Bebe um copo comigo?",[["Bebi 250 ml",null,"Glub glub! 💧",()=>{const q=day(t);q.water+=250;save(t,q)}],["Agora não",null,"Tá. Daqui a pouco, então."]]],
   m>=1050&&d.items.length&&total(d,"p")<g.p*.7&&["prot",`Faltam ${Math.round(g.p-total(d,"p"))} g de proteína. Quer ideias?`,[["Quero",null,"Já te mostro!",()=>{if($("den"))closeDen();show("hoje");$("sugg").closest("details").open=true;showDishes();$("sugg").scrollIntoView({block:"center"})}],["Já sei o que comer",null,"Confio em você."]]],
   m>=1230&&d.items.length&&["dia","E aí, como foi seu dia?",[["Ótimo",keep("dia","ótimo"),"Que bom! Durma bem."],["Normal",keep("dia","normal"),"Dia normal também é vitória."],["Difícil",keep("dia","difícil"),"Poxa. Amanhã é outro dia, e eu tô aqui."]]]];
  const q=L.find(l=>l&&!done.includes(l[0]));if(!q)return null;
  return{id:q[0],q:q[1],opts:q[2].map(([label,f,reply,go])=>({label,run:()=>{mark(q[0],f)();care("papo");go?.();return reply}}))};
}
function papoDen(t){const b=$("den")?.querySelector(".say");if(!b)return;sayDen(t.q);const r=el("div","chat");for(const o of t.opts)r.append(button(o.label,()=>{const a=o.run();if($("den")){sayDen(a);poke($("den").querySelector(".stage"),"fala")}else act(a,"toque","fala")}));b.append(r)}

/* diário: duas linhas por dia, feitas dos próprios registros */
function diaryOf(k){
  const d=day(k),g=goals(k),x=xt(),z=x.zdias?.[k]||{},said=x.ditos?.[k]||{},n=[...k].reduce((s,c)=>s*31+c.charCodeAt(0)|0,7),pick=l=>l[Math.abs(n)%l.length],logs=tr().logs.filter(l=>l.d===k),runs=tr().runs.filter(l=>l.d===k),kc=total(d,"k"),pr=total(d,"p");
  if(!d.items.length&&!logs.length&&!runs.length&&!Object.keys(z).length)return null;const a=[],b=[];
  if(logs.length)a.push(pick(["Hoje a gente treinou","Teve treino","Suamos na academia"])+` (${logs[0].name})${said.treino==="pesado"?" e foi pesado":""}`);if(runs.length)a.push(`corremos ${(runs.reduce((s,r)=>s+r.m,0)/1000).toFixed(1).replace(".",",")} km`);
  if(d.items.length){const top=[...d.items].sort((p,q)=>q.k-p.k)[0].n.split(",")[0].toLowerCase();a.push(pick(["comemos","provei","teve"])+` ${top}`);b.push(pr>=g.p*.95?"A proteína fechou bonito.":`Ficamos em ${Math.round(pr)} g de proteína.`);if(kc>g.k*1.05)b.push("Passou um pouco da conta, e tá tudo bem.")}
  if(d.water>=g.w)b.push("Bebemos toda a água!");if(z.banho)b.push("Tomei banho de espuma.");if(z.jogo||z.bola)b.push("Brincamos bastante.");if(z.carinho)b.push("Ganhei carinho.");if(said.dia)b.push(`Você disse que o dia foi ${said.dia}.`);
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
  if(it)a.append(button("Usar agora",()=>{saveXt(x=>{x[it[4]]=id});$("dlg").close();wear()},"primary"));a.closeBtn();const s=$("den")?.querySelector(".stage");if(s)poke(s,"bau");else act("Presente aberto!",null,"bau");
}
/* amigos e mais */
function friendsBox(){
  const s=streakInfo(),a=dialog("Quem fica com você",'<div class="friends" style="max-width:none"></div>'),f=$("dlg").querySelector(".friends");
  for(const[id,name,need]of FRIENDS){const open=s.best>=need,b=el("button",id===myPet(s.best)?"sel":""),m=el("div","mini");b.disabled=!open;b.append(m,el("span",null,open?(id==="macaco"?esc(zName()):name):`🔒 ${need} dias`));b.onclick=()=>{pref("bicho",id);streakKey="";$("dlg").close();closeAnims(f);renderMacaco();drawDen()};f.append(b);const q=anim(m,id);q.still=true;q.goToAndStop(0,true)}
  a.append(button("✏️ Mudar o nome",()=>form("Nome do macaco",[["n","Nome","text",zName()]],v=>{saveXt(x=>{x.nome=String(v.n).trim().slice(0,16)||"Zeca"});drawDen()})));a.closeBtn();
}
const closeAnims=n=>n.querySelectorAll("*").forEach(q=>{if(q.lottieItem){seen?.unobserve(q);q.lottieItem.destroy()}});
function moreBox(){
  const a=dialog("Mais");const go=f=>()=>{$("dlg").close();f()};a.style.gridTemplateColumns="1fr 1fr";
  a.append(button("🎁 Presente"+(giftWeek()?" ❗":""),openGift),button("📔 Diário",diary),button("📷 Foto dele",go(()=>photoBox())),button("💬 Figurinhas",go(()=>stickerBox())),button("🛋️ Decorar",()=>decorBox()),button("🐾 Bichinho",()=>petBox()),button("🧳 Viagens",()=>tripsBox()),button("📅 Resumo",()=>weekBox()),button("🏅 Medalhas",()=>album()),button("🎭 Animações",animList),button("🌬️ Respirar",breatheAsk),button("🎂 Aniversário",()=>form("Quando é seu aniversário?",[["d","Data (o ano não importa)","date",""]],v=>{if(v.d)saveXt(x=>{x.niver=v.d.slice(5)});toast("Vou lembrar 🎂")})),button(pref("som")==="0"?"🔇 Som desligado":"🔊 Som ligado",()=>{pref("som",pref("som")==="0"?"1":"0");sound("toque");moreBox()}),button(pref("vibra")==="0"?"📴 Vibração desligada":"📳 Vibração ligada",()=>{pref("vibra",pref("vibra")==="0"?"1":"0");vib(30);moreBox()}));
  a.closeBtn();a.lastChild.style.gridColumn="1/-1";a.append(el("small","note","Arte: Google Noto Emoji (CC BY 4.0) e Microsoft Fluent Emoji (MIT). Sons: plinkfx (CC0)."));a.lastChild.style.gridColumn="1/-1";
}
/* comprar um móvel leva você ao cômodo dele */
const houseBefore=houseShop;
houseShop=function(){houseBefore();const ids=HOUSE.map(h=>h[0]);[...$("dlg").querySelectorAll(".acts button")].slice(0,ids.length).forEach((b,i)=>b.addEventListener("click",()=>{roomNow=PLACE[ids[i]][0]},{capture:true}))};

(()=>{const css=document.createElement("style");css.textContent=`
#den{padding:calc(8px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom));gap:8px;overflow:hidden;background:#0b1511;user-select:none;-webkit-user-select:none}
#den>div{width:100%;max-width:480px;flex:none}
#den .dtop{display:grid;grid-template-columns:44px 1fr auto;gap:8px}#den .dtop button{padding:7px 10px;background:#1f322a;color:#e8f4ec}#den .dtop small{display:block;font-size:11px;opacity:.8;font-weight:600}#den .dtop b{font-size:17px;line-height:1.1}
#den .needs{display:grid;grid-template-columns:repeat(6,1fr);gap:2px}#den .needs button{background:none;border:0;padding:0;color:#e8f4ec}#den .needs small{display:block;font-size:11px;margin-top:1px}
#den .needs i{display:grid;place-items:center;width:42px;height:42px;margin:auto;border-radius:50%;background:radial-gradient(#18221d 60%,transparent 62%),conic-gradient(var(--c) calc(var(--v)*1%),#33463e 0)}#den em{font-style:normal}#den .needs em{font-size:18px}
#den .room{flex:1 1 0;min-height:0;height:auto;border-radius:26px;background:#18221d;position:relative;overflow:hidden;touch-action:none}
#den .bg{position:absolute;inset:0}#den .bg img,#den .room>img{position:absolute;pointer-events:none}#den .bg u{position:absolute;height:9px;border-radius:5px;background:#8a5a34}#den .bg s{position:absolute;border-radius:14px;background:linear-gradient(120deg,#5d7488,#8aa3b8 45%,#5d7488);opacity:.55}
#den .room>.stage{position:absolute;left:50%;bottom:104px;width:min(76%,46vh)!important;margin:0;transform:translateX(-50%)}#den .stage>.pet{inset:0}#den .stage>.scene,#den .mama{display:none}
#den .room>.say{position:absolute;left:12px;right:12px;top:10px;margin:0;max-width:none;width:auto;background:#fffffff2;color:#1c2a22;font-weight:700;text-align:center}#den .room>.say::before{left:50%;top:auto;bottom:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#fffffff2}
#den .say .chat,#papo .chat{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:8px}#den .chat button,#papo button{padding:8px 13px;font-size:14px;background:var(--brand);color:var(--ink);border:0;border-radius:99px}
#den .tray{position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:8px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:6px;border-radius:20px;background:#0008;min-height:88px}#den .tray>*{flex:none}#den .tray::before,#den .tray::after{content:"";margin:auto}
.thing{width:76px;text-align:center;color:#fff;cursor:grab}.thing img,.thing svg{width:50px;height:50px;object-fit:contain;display:block;margin:auto;pointer-events:none}.thing em{display:block;font-size:42px;line-height:50px;font-style:normal}.thing small{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.thing.off{opacity:.4}
#den .mini{padding:10px 12px;font-size:13px}.drag{position:fixed;left:0;top:0;z-index:40;pointer-events:none;margin:0}.drag small{display:none}
#den .rooms{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}#den .rooms button{padding:6px 0;font-size:20px;background:#18221d;border:2px solid transparent}#den .rooms .sel{border-color:var(--brand);background:#33463e}
#den .dact{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}#den .dact button{padding:8px 2px;font-size:20px;background:#1f322a;color:#e8f4ec}#den .dact .primary{background:var(--brand);color:var(--ink)}#den .dact small{display:block;font-size:11px}#den .dact .ic{margin:0 auto;display:block}
#den .veil{position:absolute;inset:0;background:#070b26;opacity:0;transition:opacity .6s;pointer-events:none}#den.escuro .veil{opacity:.62}
`;document.head.append(css)})();
