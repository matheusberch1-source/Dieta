/* ---------- o Zeca solto: sem moldura, anda por cima dos cards e vai com você para as outras abas ---------- */
const FEET=.9025,SMALL=.5;                    // onde ficam os pés no desenho; tamanho dele fora da tela Hoje
const Solto={x:0,y:0,s:1,r:0,casa:true,fixo:false,poleiro:null,run:null,desde:0,mexeu:0,some:false};
self.zecaVivo=()=>$("zeca")?.querySelector(".pet")?.puppet;
const zecaBox_=()=>Math.min(innerWidth*.48,200);
const docY=()=>Solto.fixo?0:scrollY;
/* a tela que está aberta e o lugar grande dele na tela Hoje */
const viewNow=()=>$("v-"+TABS[Math.max(0,tabNow())][0]);
function ninho(){const s=$("streak")?.querySelector(".spot");if(!s?.offsetParent)return null;const r=s.getBoundingClientRect();return r.bottom>150&&r.bottom<innerHeight+40?{x:r.left+r.width/2,y:r.bottom+3,s:1,casa:true}:null}
function poe(){
  const z=$("zeca");if(!z)return;const b=zecaBox_();z.style.width=b+"px";z.style.transform=`translate(${(Solto.x-b/2).toFixed(1)}px,${(Solto.y-b*FEET).toFixed(1)}px) rotate(${Solto.r.toFixed(2)}deg) scale(${Solto.s.toFixed(3)})`;
  const f=$("zfala");if(f&&!f.hidden){const w=f.offsetWidth,x=clamp(Solto.x-w/2,8,innerWidth-w-8);f.style.transform=`translate(${x}px,${Solto.y-b*FEET*Solto.s-f.offsetHeight-4}px)`;f.style.setProperty("--p",clamp(Solto.x-x,16,w-16)+"px")}
}
function fixa(sim){if(Solto.fixo===sim)return;Solto.y+=sim?-scrollY:scrollY;Solto.fixo=sim;$("solto").style.position=sim?"fixed":"absolute"}

/* procura um lugar livre: mede o que ele taparia de texto e de botões */
function tapados(){
  const v=viewNow(),out=[],see=r=>r.width>2&&r.height>2&&r.bottom>40&&r.top<innerHeight,roots=[v,$("top")];
  for(const root of roots){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),g=document.createRange();for(let n;n=w.nextNode();){if(!n.data.trim()||!n.parentElement.offsetParent)continue;g.selectNodeContents(n);for(const r of g.getClientRects())if(see(r))out.push([r,3])}
    for(const n of root.querySelectorAll("input,select,textarea,img,svg,canvas,button,.bar,.anel")){if(!n.offsetParent||n.closest("#zeca"))continue;const r=n.getBoundingClientRect();if(see(r))out.push([r,n.tagName==="BUTTON"?.9:2])}}
  return out;
}
function custo(l,a){let c=0;const area=(a.right-a.left)*(a.bottom-a.top);for(const[r,k]of l){const w=Math.min(a.right,r.right)-Math.max(a.left,r.left),h=Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top);if(w>0&&h>0)c+=w*h*k}return c/area}
const corpoEm=(x,y,s,pendura)=>{const b=zecaBox_()*s;return{left:x-b*.36,right:x+b*.4,top:pendura?y:y-b*.84,bottom:pendura?y+b*.8:y}};
function poleiros(){
  const l=tapados(),fim=$("nav").getBoundingClientRect().top,W=innerWidth,out=[];
  for(const c of viewNow().querySelectorAll(".card,.fold,.plan")){
    if(!c.offsetParent||c.closest("dialog")||c.id==="streak")continue;const r=c.getBoundingClientRect();if(r.width<W*.5||r.top<112||r.top>fim-24)continue;
    for(const f of[.1,.28,.5,.72,.9]){const x=r.left+r.width*f;out.push({el:c,f,x,y:r.top+2,s:SMALL,c:custo(l,corpoEm(x,r.top+2,SMALL))+Math.random()*.12});if(r.height>110&&r.top<fim-130)out.push({el:c,f,x,y:r.top-4,s:SMALL,pendura:true,c:custo(l,corpoEm(x,r.top,SMALL,true))+.14+Math.random()*.1})}
  }
  return out.sort((a,b)=>a.c-b.c);
}
/* tudo ocupado: fica espiando por trás da barra de baixo */
const espia=()=>({barra:true,x:innerWidth*(Math.random()<.5?.13:.87),y:$("nav").getBoundingClientRect().top+zecaBox_()*SMALL*.42,s:SMALL});
function escolhe(){const n=tabNow()===0&&ninho();if(n)return n;const p=poleiros()[0];return p&&p.c<.42?p:espia()}

/* ---- movimentos: cada um leva o corpo até o destino ---- */
const easeIO=u=>u<.5?2*u*u:1-(2-2*u)**2/2;
const pose=(p,h)=>{if(p)p.hold_=h};
function anda(ms,f,fim){const run={t:performance.now()};Solto.run=run;const q=t=>{if(Solto.run!==run)return;const u=Math.min(1,(t-run.t)/ms);f(u);poe();if(u<1)requestAnimationFrame(q);else{Solto.run=null;fim?.()}};requestAnimationFrame(q)}
const pousa=(d,forte=5)=>{const p=zecaVivo();Solto.r=0;pose(p,null);if(d.pendura)return pendura(d);p?.kick("q",forte);p?.kick("t",160);poe()};
function pendura(){const p=zecaVivo();pose(p,{a:HAND.alto3,b:HAND.esq3,e:"feliz",m:"sorrisinho",t:0});const b=zecaBox_()*Solto.s;Solto.y+=b*.68;poe();const y=Solto.y,run={};Solto.run=run;const t0=performance.now();
  /* balança pendurado por alguns segundos e depois sobe */
  const q=t=>{if(Solto.run!==run)return;const s=(t-t0)/1000;Solto.r=9*Math.sin(s*2.6)*Math.exp(-s*.12);poe();if(s<6)return requestAnimationFrame(q);const r=Solto.r;anda(420,u=>{Solto.r=r*(1-u);Solto.y=y-b*.68*easeIO(u)},()=>{if(Solto.poleiro)Solto.poleiro.pendura=false;pousa({},3)})};requestAnimationFrame(q)}
function pula(d,fim){
  const p=zecaVivo(),x=Solto.x,y=Solto.y,s=Solto.s,far=Math.hypot(d.x-x,d.y-y),ms=clamp(260+far*.75,340,820),alto=clamp(60+far*.22,50,170);p?.now&&p.finish();p?.kick("q",3);pose(p,{a:HAND.alto3,b:HAND.esq3,e:"grande",m:"o"});
  if(far>90)sfxZ("chama",.35);anda(ms,u=>{Solto.x=x+(d.x-x)*u;Solto.y=y+(d.y-y)*u-alto*4*u*(1-u);Solto.s=s+(d.s-s)*u;Solto.r=(d.x>x?1:-1)*Math.sin(u*Math.PI)*-9},()=>{Solto.y=d.y;Solto.s=d.s;pousa(d);fim?.()});
}
function caminha(d,fim){const p=zecaVivo(),x=Solto.x,y=Solto.y,s=Solto.s,far=Math.abs(d.x-x),ms=clamp(far*9,500,2600);p?.play("correr",{quiet:1});anda(ms,u=>{const v=easeIO(u);Solto.x=x+(d.x-x)*v;Solto.y=y+(d.y-y)*v-Math.abs(Math.sin(u*ms/120))*5;Solto.s=s+(d.s-s)*v;Solto.r=Math.sin(u*ms/120)*4},()=>{if(p?.now?.id==="correr")p.finish();Solto.y=d.y;Solto.s=d.s;pousa(d,2);fim?.()})}
function cipo(d,fim){
  const p=zecaVivo(),l=$("cipo"),lado=d.x>innerWidth/2?1:-1,top=docY()-30,L=Math.max(160,d.y-top-zecaBox_()*d.s*.72),px=d.x-lado*L*.12,a0=-lado*62*Math.PI/180,a1=lado*Math.asin(.12);Solto.s=d.s;pose(p,{a:HAND.alto3,b:HAND.esq3,e:"feliz",m:"ri"});sfxZ("chama",.6);l.style.display="";
  const b=zecaBox_()*d.s;anda(1050,u=>{const v=easeIO(Math.min(1,u*1.02)),a=a0+(a1-a0)*v,hx=px+Math.sin(a)*L,hy=top+Math.cos(a)*L;Solto.x=hx-b*.18;Solto.y=hy+b*.62;Solto.r=-a*28;l.setAttribute("d",`M${px},${top-20}Q${(px+hx)/2+lado*26*(1-v)},${(top+hy)/2} ${hx},${hy}L${hx+4},${hy+34}`)},
    ()=>{const x=Solto.x,y=Solto.y,r=Solto.r;const t0=performance.now(),volta=()=>{const u=(performance.now()-t0)/500;l.style.opacity=1-u;if(u<1)requestAnimationFrame(volta);else{l.style.display="none";l.style.opacity=1}};volta();anda(230,u=>{Solto.x=x+(d.x-x)*u;Solto.y=y+(d.y-y)*u*u;Solto.r=r*(1-u)},()=>{Solto.x=d.x;Solto.y=d.y;pousa(d,7);fim?.()})});
}
function cai(d,fim){const p=zecaVivo();Solto.x=d.x;Solto.y=docY()-40;Solto.s=d.s;const y=Solto.y;pose(p,{a:HAND.alto3,b:HAND.esq3,e:"grande",m:"o"});anda(620,u=>{Solto.y=y+(d.y-y)*(u<.72?(u/.72)**2:1-.09*4*((u-.72)/.28)*(1-(u-.72)/.28));Solto.r=u<.72?Math.sin(u*14)*6:0},()=>{Solto.y=d.y;pousa(d,8);sfxZ("oba",.45);fim?.()})}
function lado(d,fim){Solto.x=d.x>innerWidth/2?innerWidth+60:-60;Solto.y=d.y;Solto.s=d.s;caminha(d,fim)}
function escala(d,fim){const nav=$("nav").getBoundingClientRect().top+docY();Solto.x=clamp(d.x,60,innerWidth-60);Solto.s=d.s;Solto.y=nav+zecaBox_()*d.s;const y=Solto.y;anda(420,u=>{Solto.y=y-zecaBox_()*d.s*.62*easeIO(u)},()=>setTimeout(()=>pula(d,fim),260))}
const ENTRADAS=[cipo,lado,cai,escala];let entrada=Math.floor(Math.random()*4);
const sfxZ=(n,v)=>{if(self.userTouched)sfx(n,{volume:v,cooldown:2})};
addEventListener("pointerdown",()=>{self.userTouched=true},{once:true,capture:true});

/* vai para um lugar. como: entra (aba nova) ou o jeito mais natural */
function vai(d,como){
  const z=$("zeca");if(!z||!d)return;Solto.run=null;$("cipo").style.display="none";fixa(!!d.barra);if(!d.barra)d={...d,y:d.y+scrollY};
  Solto.casa=!!d.casa;Solto.poleiro=d;Solto.desde=Solto.mexeu=performance.now();z.classList.toggle("fora",!d.casa);if(d.casa)$("zfala").hidden=true;
  if(calm()||document.hidden){Object.assign(Solto,{x:d.x,y:d.y,s:d.s,r:0});pose(zecaVivo(),null);return poe()}
  if(d.barra){Solto.x=d.x;Solto.s=d.s;const y=innerHeight+20;pose(zecaVivo(),{e:"grande"});return anda(500,u=>{Solto.y=y+(d.y-y)*easeIO(u);Solto.r=0},()=>pose(zecaVivo(),null))}
  if(como==="entra"){entrada=(entrada+1)%4;return ENTRADAS[entrada](d,()=>atividade())}
  const dy=Math.abs(d.y-Solto.y),dx=Math.abs(d.x-Solto.x);dy<14&&dx>30?caminha(d):pula(d);
}
/* o que ele faz em cada aba */
const FAZ={treino:["rosca","supino","agacha","corda","musculo","along"],hist:["lupa","professor","calculo","anotar"],meta:["joinha","queixo","ajeitar"],hoje:["oi","farejar","cheirar","olhapraca"]};
function atividade(){const p=zecaVivo();if(!p||Solto.poleiro?.pendura||Solto.some||zecaMode()==="sono")return;const l=FAZ[TABS[Math.max(0,tabNow())][0]];p.play(l[Math.floor(Math.random()*l.length)],{quiet:1})}

/* outro Zeca na tela (treino, meta de km): o solto dá lugar, para não haver dois */
const outro=()=>[...viewNow().querySelectorAll(".stage")].some(s=>{const r=s.offsetParent&&s.getBoundingClientRect();return r&&r.bottom>60&&r.top<innerHeight-60});
function confere(forca){
  const z=$("zeca");if(!z||!ready||document.hidden||Solto.leva)return;
  const some=outro();if(some!==Solto.some){Solto.some=some;z.classList.toggle("some",some);if(some){$("zfala").hidden=true;return}forca="entra"}if(some)return;
  if(document.documentElement.classList.contains("arrasta"))return;if(forca)return vai(escolhe(),forca);if(Solto.run)return;
  const n=tabNow()===0&&ninho(),d=Solto.poleiro;
  if(n){if(!Solto.casa)return vai(n);const y=n.y+scrollY;if(Math.abs(y-Solto.y)>1||Math.abs(n.x-Solto.x)>1){if(Math.abs(y-Solto.y)>90)return vai(n);const y0=Solto.y,x0=Solto.x;Solto.poleiro=n;anda(180,u=>{Solto.y=y0+(y-y0)*u;Solto.x=x0+(n.x-x0)*u})}return}
  if(Solto.casa||!d)return vai(escolhe());const now=performance.now();
  if(d.barra){if(now-Solto.desde>4000){Solto.desde=now;const p=poleiros()[0];if(p&&p.c<.3)vai(p)}return}
  const r=d.el?.offsetParent&&d.el.getBoundingClientRect();if(!r||r.top<96||r.top>$("nav").getBoundingClientRect().top-16)return vai(escolhe());
  const y=r.top+2+scrollY;if(Math.abs(y-Solto.y)>2)return vai({...d,x:r.left+r.width*d.f,y:r.top+2,pendura:false});
  if(now-Solto.desde>5000){Solto.desde=now;if(custo(tapados(),corpoEm(Solto.x,r.top,SMALL))>.6)return vai(escolhe())}
  /* de vez em quando passeia ou faz algo da aba */
  if(now-Solto.mexeu>16000+Math.random()*14000&&zecaMode()!=="sono"){Solto.mexeu=now;if(Math.random()<.5)atividade();else{const l=poleiros().filter(p=>p.c<.35&&Math.hypot(p.x-Solto.x,p.y+scrollY-Solto.y)>40).slice(0,5);if(l.length)vai(l[Math.floor(Math.random()*l.length)])}}
}

/* fala: no balão da tela Hoje ou num balão que anda com ele */
let falaT;
self.zDiz=(t,{voz}={})=>{
  const b=$("streak")?.querySelector(".say"),p=zecaVivo();if(b){b.textContent=t;$("streak").classList.remove("papeia");b.style.animation="none";void b.offsetWidth;b.style.animation=""}
  if(!Solto.casa&&!Solto.some&&$("zfala")){const f=$("zfala");f.textContent=t;f.hidden=false;poe();clearTimeout(falaT);falaT=setTimeout(()=>{f.hidden=true},1800+t.length*55)}
  if(voz!==false&&p&&self.userTouched)VOZ.fala(t,p);
};

/* olha para o dedo */
let olhaT;const olha=e=>{const p=zecaVivo(),z=$("zeca");if(!p||!z||Solto.leva||Solto.some||e.target?.closest?.("#zeca"))return;const r=z.getBoundingClientRect();p.aim([(e.clientX-r.left)/r.width*1024,(e.clientY-r.top)/r.height*1024]);clearTimeout(olhaT);olhaT=setTimeout(()=>p.aim(null),1300)};
addEventListener("pointerdown",olha,{passive:true});addEventListener("pointermove",olha,{passive:true});
/* balança com o celular; se chacoalhar, segura firme */
let tiltAt=0,tiltX=0;
self.onTilt=(x)=>{const p=zecaVivo();if(!p)return;const jump=Math.abs(x-tiltX);tiltX=x;p.lean=clamp(-x*2.1,-15,15);p.kick("t",(x>0?-1:1)*Math.min(60,Math.abs(x)*9));if(jump>7&&performance.now()-tiltAt>4000&&!eating){tiltAt=performance.now();p.play("susto");self.zDiz(one(["Opa! Segura firme!","Terremoto?!","Uou, me segurei!"]),{voz:false})}};
const inclina=()=>self.Android?.tilt?.(!document.hidden&&!calm()&&pref("balanca")!=="0");

/* segurar um instante e carregar para onde quiser */
function carrega(st){
  let id=null,t,x0,y0;const solta=()=>{clearTimeout(t);id=null;if(!Solto.leva)return;Solto.leva=false;delete st.dataset.leva;const p=zecaVivo();p.held=0;pose(p,null);p.aim(null);const y=Solto.y-scrollY,l=poleiros().filter(q=>!q.pendura&&q.c<.8).sort((a,b)=>Math.hypot(a.x-Solto.x,(a.y-y)*(a.y<y-20?3:1))-Math.hypot(b.x-Solto.x,(b.y-y)*(b.y<y-20?3:1))),n=tabNow()===0&&ninho();
    const d=n&&(!l[0]||Math.hypot(n.x-Solto.x,n.y-y)<Math.hypot(l[0].x-Solto.x,l[0].y-y)+40)?n:l[0]||n||espia();vai(d);Solto.livre=performance.now()};
  st.addEventListener("pointerdown",e=>{if(id!=null)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;t=setTimeout(()=>{if(id==null)return;Solto.leva=true;st.dataset.leva=1;Solto.run=null;fixa(false);$("cipo").style.display="none";$("zfala").hidden=true;const p=zecaVivo();p.now&&p.finish();pose(p,{a:HAND.alto3,b:HAND.esq3,e:"grande",m:"ri"});vib(25);sfxZ("oba",.6)},380)});
  st.addEventListener("pointermove",e=>{if(e.pointerId!==id)return;if(!Solto.leva){if(Math.hypot(e.clientX-x0,e.clientY-y0)>12)clearTimeout(t);return}const dx=e.clientX-Solto.x;Solto.r=clamp(dx*1.2,-24,24);Solto.x=e.clientX;Solto.y=e.clientY+scrollY+zecaBox_()*Solto.s*.62;poe()});
  st.addEventListener("pointerup",solta);st.addEventListener("pointercancel",solta);st.addEventListener("touchmove",e=>{if(Solto.leva&&e.cancelable)e.preventDefault()},{passive:false});
}

/* céu no alto da tela, que muda com a hora e com o tempo lá fora; o cenário comprado entra no lugar */
const CEU={noite:["#141c4d","#cfd8ff"],aurora:["#6a3f5c","#ffd9b8"],dia:["#17636f","#aee6f5"],tarde:["#7d3d3a","#ffc9a3"]};
self.ceuAgora=()=>{const m=nowMin();return m<330||m>=1140?"noite":m<480?"aurora":m<1020?"dia":"tarde"};
self.ceu=()=>{
  let c=$("ceu");if(!c){c=el("div");c.id="ceu";document.body.prepend(c)}
  const h=ceuAgora(),w=xt().clima?.d===todayK()?xt().clima.c:null,s=SHOP.find(q=>q[0]===xt().scene&&q[4]==="scene"),claro=document.documentElement.dataset.theme==="light",key=[h,w,s?.[0],claro].join();if(c.dataset.k===key)return;c.dataset.k=key;
  c.style.background=s?s[5]:`linear-gradient(${CEU[h][claro?1:0]},transparent)`;c.classList.toggle("cena",!!s);
  const astro=s?s[1]:h==="noite"?"🌙":h==="dia"&&/chuva|nuvem/.test(w||"")?"⛅":h==="dia"?"☀️":h==="aurora"?"🌅":"🌇",gotas=w==="chuva"?'<i class="gotas"></i>':"",est=h==="noite"&&!s?'<i class="estrelas"></i>':"";
  c.innerHTML=`${est}${gotas}<span class="astro" data-emoji>${astro}</span>`;
};

/* montagem */
function solta(){
  if($("solto"))return;const o=el("div");o.id="solto";o.innerHTML='<svg width="1" height="1" aria-hidden="true"><path id="cipo" fill="none" stroke="#4f8f3a" stroke-width="7" stroke-linecap="round"/></svg><div id="zfala" hidden role="status"></div>';document.body.append(o);$("cipo").style.display="none";
}
let rolaT;addEventListener("scroll",()=>{clearTimeout(rolaT);rolaT=setTimeout(()=>confere(),260)},{passive:true});
addEventListener("resize",()=>setTimeout(()=>{poe();confere()},200));
setInterval(()=>confere(),700);
const showSolto=show;show=id=>{const antes=tabNow();showSolto(id);if(!ready||!$("zeca"))return;Solto.run=null;$("zfala").hidden=true;if(antes!==tabNow()||!Solto.poleiro)setTimeout(()=>confere("entra"),60)};
document.addEventListener("visibilitychange",()=>{inclina();if(!document.hidden&&ready)setTimeout(()=>{ceu();confere()},150)});
const renderSolto=self.renderIdeias;self.renderIdeias=()=>{renderSolto();ceu()};
const readySolto=self.afterReady;self.afterReady=()=>{readySolto();ceu();inclina();setTimeout(()=>confere("entra"),250)};
setInterval(()=>{if(ready&&!document.hidden)ceu()},60000);
(()=>{const css=document.createElement("style");css.textContent=`
body{position:relative}#solto{position:absolute;left:0;top:0;width:100vw;height:100%;z-index:3;overflow-x:clip;pointer-events:none}#solto>svg{position:absolute;overflow:visible;pointer-events:none}
#zeca{position:absolute;left:0;top:0;transform-origin:50% 90.25%;will-change:transform;transition:opacity .25s;-webkit-user-select:none;user-select:none}#zeca.some{opacity:0;pointer-events:none}#zeca>.scene{display:none}#zeca.fora>.fire,#zeca.fora .mama{display:none}#zeca>.fire{inset:-8% 6% 14%}
#zeca .pet,#zeca .fire,#zeca .zzz{pointer-events:none}#zeca::after{content:"";position:absolute;inset:14% 12% 6% 8%}#zeca{pointer-events:none}#zeca::after{pointer-events:auto}#zeca.some::after{pointer-events:none}
#zfala{position:absolute;left:0;top:0;width:max-content;max-width:210px;background:#fff;color:#1c2a22;border-radius:16px;padding:9px 12px;font-weight:700;font-size:13px;line-height:1.3;text-align:center;box-shadow:0 4px 14px #0005;pointer-events:none}#zfala[hidden]{display:none}#zfala::after{content:"";position:absolute;left:var(--p,50%);bottom:-6px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#fff}
nav{z-index:4}#ceu{position:absolute;inset:0 0 auto;height:440px;z-index:-1;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 35%,transparent);mask:linear-gradient(#000 35%,transparent)}#ceu.cena{opacity:.55}
#ceu .astro{position:absolute;left:57%;top:calc(12px + env(safe-area-inset-top));font-size:40px;line-height:1;opacity:.92}html,body{overflow-x:clip}#ceu .estrelas{position:absolute;inset:0;background:radial-gradient(circle at 12% 22%,#fff 1px,transparent 2px),radial-gradient(circle at 34% 9%,#fff 1.4px,transparent 2.4px),radial-gradient(circle at 58% 28%,#cde 1px,transparent 2px),radial-gradient(circle at 78% 11%,#fff 1px,transparent 2px),radial-gradient(circle at 91% 36%,#cde 1.3px,transparent 2.3px),radial-gradient(circle at 22% 44%,#cde 1px,transparent 2px)}
#ceu .gotas{position:absolute;inset:-60px 0 0;opacity:.5;background:repeating-linear-gradient(100deg,transparent 0 22px,#bfe6ff55 22px 23px);-webkit-mask:repeating-linear-gradient(#000 0 14px,transparent 14px 44px);mask:repeating-linear-gradient(#000 0 14px,transparent 14px 44px);animation:chove .7s linear infinite}@keyframes chove{to{transform:translate(-8px,44px)}}
@media (prefers-reduced-motion:reduce){#ceu .gotas{animation:none}}
/* a tela Hoje sem o quadro: ele fica em pé na borda do card de registrar */
#v-hoje>#streak{background:none;border:0;padding:6px 2px 0;margin-bottom:-12px;display:grid;grid-template-columns:minmax(0,1fr) min(48vw,200px);column-gap:10px;grid-template-areas:"info info" "diz diz" "papo papo" "bau bau" "gift gift" "lado spot";align-items:end}
#v-hoje>#streak>.top{display:contents}#streak .spot{grid-area:spot;display:block;height:calc(min(48vw,200px)*.82)}#streak .top>div:last-child{grid-area:info;margin:0 60px 10px 0}#streak .say{grid-area:diz;margin:0 0 10px;background:var(--card);border:1px solid var(--line)}#streak #papo{grid-area:papo}#streak #papo p{margin-top:0;background:var(--card)}#streak .chest{grid-area:bau;margin:0 0 10px}#streak .gift{grid-area:gift;margin:0 0 10px}#streak .lv{display:none}
#streak .say::before,#streak #papo p::before{left:auto;right:92px;top:auto;bottom:-7px;border:7px solid transparent;border-bottom:0;border-top-color:var(--card)}#streak #corpoz{grid-area:lado;grid-template-columns:1fr;gap:14px;margin:0 0 20px}#streak .casa{top:0;right:2px;z-index:2}
`;document.head.append(css)})();
