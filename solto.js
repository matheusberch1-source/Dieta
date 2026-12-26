/* ---------- o Zeca solto: sem moldura, anda por cima dos cards e vai com você para as outras abas ---------- */
const FEET=.9025,SMALL=.5;                    // onde ficam os pés no desenho; tamanho dele fora da tela Hoje
const Solto={x:0,y:0,s:1,r:0,casa:true,poleiro:null,run:null,desde:0,mexeu:0,some:false,uso:[],sai:0};
self.zecaVivo=()=>$("zeca")?.querySelector(".pet")?.puppet;
const zecaBox_=()=>Math.min(innerWidth*.48,200);
const docY=()=>scrollY;
/* a tela que está aberta e o cantinho dele em cada uma */
const viewNow=()=>$("v-"+TABS[Math.max(0,tabNow())][0]);
function ninho(){
  const s=[...viewNow().querySelectorAll(".spot")].find(n=>n.offsetParent);if(!s)return null;const r=s.getBoundingClientRect(),casa=!!s.closest("#streak");
  return r.bottom>(casa?150:110)&&r.bottom<$("nav").getBoundingClientRect().top+4?{el:s,x:r.left+r.width/2,y:r.bottom+3,s:casa?1:SMALL,casa:true,grande:casa,lado:r.left+r.width/2>innerWidth/2?1:-1}:null;
}
function poe(){
  const z=$("zeca");if(!z)return;self.passinho?.();const b=zecaBox_();z.style.width=b+"px";z.style.transform=`translate(${(Solto.x-b/2).toFixed(1)}px,${(Solto.y-b*FEET).toFixed(1)}px) rotate(${Solto.r.toFixed(2)}deg) scale(${Solto.s.toFixed(3)})`;
  const f=$("zfala");if(f&&!f.hidden&&f.pos)f.style.transform=`translate(${Solto.x+f.pos[0]}px,${Solto.y+f.pos[1]}px)`;else if(f&&!f.hidden){const w=f.offsetWidth,x=clamp(Solto.x-w/2,8,innerWidth-w-8),alto=Math.abs(Solto.r)>45?zUn(Solto.s)*400:-CAIXA[zecaVivo()?.pose0||"sentado"][0][1]*zUn(Solto.s)+4;f.style.transform=`translate(${x}px,${Solto.y-alto-f.offsetHeight-4<scrollY+6?Solto.y+12:Solto.y-alto-f.offsetHeight-4}px)`;f.style.setProperty("--p",clamp(Solto.x-x-(zecaVivo()?.lado<0?-1:1)*zUn(Solto.s)*100,16,w-16)+"px")}
}

/* procura um lugar livre: mede o que ele taparia de texto e de botões */
function tapados(){
  const v=viewNow(),out=[],see=r=>r.width>2&&r.height>2&&r.bottom>40&&r.top<innerHeight,roots=[v,$("top")];
  for(const root of roots){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),g=document.createRange();for(let n;n=w.nextNode();){if(!n.data.trim()||!n.parentElement.offsetParent)continue;g.selectNodeContents(n);for(const r of g.getClientRects())if(see(r))out.push([r,3])}
    for(const n of root.querySelectorAll("input,select,textarea,img,svg,canvas,button,.bar,.anel")){if(!n.offsetParent||n.closest("#zeca"))continue;const r=n.getBoundingClientRect();if(see(r))out.push([r,n.tagName==="BUTTON"?3:2])}
    for(const n of root.querySelectorAll("summary,.seta")){if(!n.offsetParent)continue;const r=n.getBoundingClientRect();if(see(r))out.push([{left:r.right-42,right:r.right,top:r.top+r.height/2-14,bottom:r.top+r.height/2+14},3])}}
  const mao=$("mao");if(mao&&!mao.hidden)out.push([mao.getBoundingClientRect(),3]);
  return out;
}
/* medida de uma unidade do desenho na tela, no tamanho s */
const zUn=s=>zecaBox_()*.92/1024*s;
/* o que ele ocupa parado em (x, y): corpo e rabo, sem contar a sola encostada onde ele pisa. giro: -90 espiando pela borda direita, 90 pela esquerda */
function ocupa(x,y,s,id,lado,giro=0){const k=zUn(s);return CAIXA[id].map(([l,t,r,b])=>{const a=((lado<0?-r:l)-32)*k,c=((lado<0?-l:r)-32)*k;t*=k;b=(b>20?b:-34)*k;return giro<0?{left:x+t,right:x+b,top:y-c,bottom:y-a}:giro>0?{left:x-b,right:x-t,top:y+a,bottom:y+c}:{left:x+a,right:x+c,top:y+t,bottom:y+b}})}
/* parte dele que ficaria em cima de alguma coisa (0 = não tapa nada) */
function custo(l,caixas){let c=0,area=0;for(const a of caixas){area+=(a.right-a.left)*(a.bottom-a.top);for(const[r,k]of l){const w=Math.min(a.right,r.right)-Math.max(a.left,r.left);if(w<=0)continue;const h=Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top);if(h>0)c+=w*h*k}}return c/area}
const LIVRE=.012,cabeTela=(q,fim)=>q.left>=3&&q.right<=innerWidth-3&&q.top>=6&&q.bottom<=fim-2;
const navTopo=()=>$("nav").getBoundingClientRect().top;
/* lugares onde ele cabe sem tapar nada: a beirada de cartões, botões e campos, na pose que couber */
function poleiros(){
  const l=tapados(),fim=navTopo(),W=innerWidth,out=[],P=Object.entries(self.posesAgora()),alvo=motivo()?.el;let n=0;
  for(const c of viewNow().querySelectorAll(".card,.fold,div.plan,.g3")){
    if(!c.offsetParent||c.closest("dialog,#streak,.canto"))continue;const r=c.getBoundingClientRect();if(r.width<W*.5||r.top<40||r.top>fim-12)continue;if(++n>26)break;
    const perto=l.filter(([q])=>q.bottom>r.top-100&&q.top<r.top+80),casa=alvo&&(c===alvo||alvo.contains(c));
    for(const f of[.12,.3,.5,.7,.88]){const x0=r.left+r.width*f,lado=x0>W/2?1:-1;for(const s of[SMALL,.42])for(const[id,g]of P){
      /* encostado: só na borda da tela, com as costas nela */
      const pa=CORPOS[id].parede;if(pa&&(f!==(lado>0?.88:.12)||(lado>0?W-r.right:r.left)>26))continue;const x=pa?lado>0?W-1-(CAIXA[id][0][2]-32)*zUn(s):1+(CAIXA[id][0][2]-32)*zUn(s):x0;
      const oc=ocupa(x,r.top+2,s,id,lado);if(!oc.every(q=>cabeTela(pa?{...q,left:Math.max(4,q.left),right:Math.min(W-4,q.right)}:q,fim)))continue;const k=custo(perto,oc);if(k>LIVRE)continue;
      out.push({el:c,f:(x-r.left)/r.width,x,y:r.top+2,s,pose:id,lado,c:k,n:g+.3+(s===SMALL?.35:0)+(casa?1.6:0)+(id==="espia"?-.5:0)-(Solto.uso.includes(id)?.7:0)+Math.random()*.5,motivo:casa})}}
  }
  return out.sort((a,b)=>b.n-a.n);
}
/* nada livre por perto: ele espia pela borda da tela, na faixa onde não há texto */
function lateral(){
  const l=tapados(),fim=navTopo(),W=innerWidth,out=[];for(const giro of[-90,90])for(let y=140;y<fim-60;y+=26){const x=giro<0?W:0,s=.34,oc=ocupa(x,y,s,"espia",1,giro);if(oc.some(q=>q.top<100||q.bottom>fim-6))continue;const k=custo(l,oc);if(k<=LIVRE)out.push({lat:true,x,y,s,giro,pose:"espia",lado:1,c:k,n:Math.random()})}
  return out.sort((a,b)=>b.n-a.n)[0]||null;
}
/* no cantinho dele há várias poses que cabem; não repete as últimas */
function posePara(n){
  const l=tapados(),fim=navTopo(),k=Object.entries(self.posesAgora()).filter(([id])=>id!=="espia"&&(CORPOS[id].como||id)!=="pendura"&&!CORPOS[id].parede).map(([id,g])=>{const oc=ocupa(n.x,n.y,n.s,id,n.lado);return{id,ok:oc.every(q=>q.left>=0&&q.right<=innerWidth)&&custo(l,oc)<=LIVRE*(id==="beira"?.15:1),n:g-(Solto.uso[0]===id?2:Solto.uso.includes(id)?1:0)+Math.random()*.7}}).filter(q=>q.ok).sort((a,b)=>b.n-a.n);
  return k[0]?.id||"sentado";
}
const usou=id=>{Solto.uso=[id,...Solto.uso.filter(q=>q!==id)].slice(0,3)};
/* tudo ocupado e sem borda livre: ele sai e volta quando houver espaço */
const espia=()=>lateral()||{fora:true,x:innerWidth+80,y:navTopo()-120,s:SMALL,pose:"empe",lado:1};
function escolhe(){const n=ninho();if(n)return{...n,pose:posePara(n)};return poleiros()[0]||espia()}

/* ---- movimentos: cada um leva o corpo até o destino ---- */
const easeIO=u=>u<.5?2*u*u:1-(2-2*u)**2/2;
const pose=(p,h)=>{if(p)p.hold_=h};
function anda(ms,f,fim){const run={t:performance.now()};Solto.run=run;const q=t=>{if(Solto.run!==run)return;const u=Math.min(1,(t-run.t)/ms);f(u);poe();if(u<1)requestAnimationFrame(q);else{Solto.run=null;fim?.()}};requestAnimationFrame(q)}
/* área que responde ao toque: só o corpo, na pose em que ele está */
function zona(){const z=$("zeca"),p=zecaVivo();if(!z||!p)return;const[l,t,r,b]=CAIXA[p.pose0||"sentado"][0],i=p.lado<0,q=v=>(4+(v)*92/1024).toFixed(1)+"%";z.style.setProperty("--zl",q(480+(i?-r:l)));z.style.setProperty("--zt",q(960+t));z.style.setProperty("--zw",((r-l)*92/1024).toFixed(1)+"%");z.style.setProperty("--zh",((Math.min(b,60)-t)*92/1024).toFixed(1)+"%")}
/* chegou: vira para o lado certo, assume a pose do lugar e, se foi por um motivo, mostra qual é */
const pousa=(d,forte=5)=>{const p=zecaVivo();if(!p)return;p.passo=null;p.hold_=null;p.lado=d.lado||1;p.apertado=!d.casa;p.postura(d.pose||"sentado");usou(d.pose||"sentado");Solto.r=d.giro||0;p.kick("q",forte);p.kick("t",160);p.aim(null);zona();poe();if(forte>=5)self.somMov?.(forte>=7?"queda":"pouso");if(d.motivo)setTimeout(()=>{if(Solto.poleiro===d)chegouPor(d)},700)};
function pula(d,fim){
  const p=zecaVivo(),x=Solto.x,y=Solto.y,s=Solto.s,far=Math.hypot(d.x-x,d.y-y),ms=clamp(260+far*.75,340,820),alto=clamp(60+far*.22,50,170),r0=Solto.r;p?.now&&p.finish();p?.kick("q",3);p?.postura("empe");pose(p,{a:HAND.alto3,b:HAND.esq3,e:"grande",m:"o"});
  self.somMov?.("pulo");if(far>90)sfxZ("chama",.35);anda(ms,u=>{Solto.x=x+(d.x-x)*u;Solto.y=y+(d.y-y)*u-alto*4*u*(1-u);Solto.s=s+(d.s-s)*u;Solto.r=r0*(1-u)+(d.x>x?1:-1)*Math.sin(u*Math.PI)*-9},()=>{Solto.y=d.y;Solto.s=d.s;pousa(d);fim?.()});
}
/* anda de verdade: cada passo cobre o chão que ele percorre. Cada jeito tem o seu andar */
function caminha(d,fim){
  const p=zecaVivo(),x=Solto.x,y=Solto.y,s=Solto.s,far=Math.abs(d.x-x),fi=self.idade?.()||{},quatro=fi.quatro??(jeitoAgora().anda==="quatro"&&zecaMode()!=="sono"),ciclo=4*(quatro?70*CORPOS.quatro.k:80*CORPOS.empe.k)*zUn(d.s),ms=clamp(far/ciclo/((d.ritmo||jeitoAgora().ritmo||2.1)*(fi.ritmo||1))*1000,420,4200);
  p?.now&&p.finish();if(p){p.hold_=null;p.lado=d.x>x?-1:1;p.postura(quatro?"quatro":"empe");p.passo=0}
  anda(ms,u=>{const f=u<.12?u*u/.24/.88:u>.88?1-(1-u)**2/.24/.88:(u-.06)/.88;Solto.x=x+(d.x-x)*f;Solto.y=y+(d.y-y)*f;Solto.s=s+(d.s-s)*f;Solto.r=fi.bamba?Math.sin(far*f/ciclo*Math.PI*2)*fi.bamba:0;if(p)p.passo=-far*f/ciclo},()=>{Solto.x=d.x;Solto.y=d.y;Solto.s=d.s;pousa(d,2);self.chegouAndando?.(d);fim?.()});
}
function cipo(d,fim){
  const p=zecaVivo(),l=$("cipo"),lado=d.x>innerWidth/2?1:-1,top=docY()-30,L=Math.max(160,d.y-top-zecaBox_()*d.s*.72),px=d.x-lado*L*.12,a0=-lado*62*Math.PI/180,a1=lado*Math.asin(.12);Solto.s=d.s;p?.postura("empe");if(p)p.lado=lado;pose(p,{a:HAND.alto3,b:HAND.esq3,e:"feliz",m:"ri"});self.somMov?.("cipo");sfxZ("chama",.6);l.style.display="";
  const b=zecaBox_()*d.s;anda(1050,u=>{const v=easeIO(Math.min(1,u*1.02)),a=a0+(a1-a0)*v,hx=px+Math.sin(a)*L,hy=top+Math.cos(a)*L;Solto.x=hx-b*.18;Solto.y=hy+b*.62;Solto.r=-a*28;l.setAttribute("d",`M${px},${top-20}Q${(px+hx)/2+lado*26*(1-v)},${(top+hy)/2} ${hx},${hy}L${hx+4},${hy+34}`)},
    ()=>{const x=Solto.x,y=Solto.y,r=Solto.r;const t0=performance.now(),volta=()=>{const u=(performance.now()-t0)/500;l.style.opacity=1-u;if(u<1)requestAnimationFrame(volta);else{l.style.display="none";l.style.opacity=1}};volta();anda(230,u=>{Solto.x=x+(d.x-x)*u;Solto.y=y+(d.y-y)*u*u;Solto.r=r*(1-u)},()=>{Solto.x=d.x;Solto.y=d.y;pousa(d,7);fim?.()})});
}
function cai(d,fim){const p=zecaVivo();Solto.x=d.x;Solto.y=docY()-40;Solto.s=d.s;const y=Solto.y;p?.postura("empe");if(p)p.lado=d.lado||1;pose(p,{a:HAND.alto3,b:HAND.esq3,e:"grande",m:"o"});anda(620,u=>{Solto.y=y+(d.y-y)*(u<.72?(u/.72)**2:1-.09*4*((u-.72)/.28)*(1-(u-.72)/.28));Solto.r=u<.72?Math.sin(u*14)*6:0},()=>{Solto.y=d.y;pousa(d,8);sfxZ("oba",.45);fim?.()})}
function lado(d,fim){Solto.x=d.x>innerWidth/2?innerWidth+60:-60;Solto.y=d.y;Solto.s=d.s;caminha(d,fim)}
/* sobe por trás da barra de baixo e pula para o lugar */
function escala(d,fim){const nav=navTopo()+docY(),p=zecaVivo();Solto.x=clamp(d.x,60,innerWidth-60);Solto.s=d.s;const y=nav+zUn(d.s)*900;Solto.y=y;p?.postura("empe");anda(420,u=>{Solto.y=y-zUn(d.s)*560*easeIO(u)},()=>setTimeout(()=>{if(Solto.poleiro===d)pula(d,fim)},260))}
const ENTRADAS=[cipo,lado,cai,escala];let entrada=Math.floor(Math.random()*4);
/* nos pulos e chegadas ele grita do jeito da aba, quase nunca igual */
const sfxZ=(n,v)=>{if(self.userTouched)sfx(Math.random()<.65?one(self.sonsAgora()):n,{volume:v,cooldown:2})};
addEventListener("pointerdown",()=>{self.userTouched=true},{once:true,capture:true});

/* vai para um lugar. como: entra (aba nova) ou o jeito mais natural. Antes de sair ele olha para onde vai */
function vai(d,como){
  const z=$("zeca"),p=zecaVivo();if(!z||!d)return;Solto.run=null;$("cipo").style.display="none";d={...d,y:d.y+scrollY,pose:d.pose||"sentado"};if(p){p.passo=null;p.aim(null)}
  Solto.casa=!!d.casa;Solto.poleiro=d;Solto.desde=Solto.mexeu=performance.now();z.classList.toggle("fora",!d.grande);if(d.casa)$("zfala").hidden=true;
  if(calm()||document.hidden){Object.assign(Solto,{x:d.x,y:d.y,s:d.s,r:d.giro||0});pousa(d,0);return poe()}
  if(d.lat){ /* surge devagar pela borda */
    const sai=()=>{Solto.s=d.s;Solto.y=d.y;Solto.r=d.giro;p?.postura("espia");if(p)p.lado=1;const x0=d.x+(d.giro<0?70:-70);Solto.x=x0;anda(620,u=>{Solto.x=x0+(d.x-x0)*easeIO(u)},()=>pousa(d,0))};
    if(como==="entra")return sai();const x=Solto.x,fora=x>innerWidth/2?innerWidth+90:-90;if(p){p.hold_=null;p.lado=fora>x?-1:1;p.postura("empe");p.passo=0}Solto.r=0;return anda(420,u=>{Solto.x=x+(fora-x)*u;if(p)p.passo=-u*2},()=>{if(p)p.passo=null;if(Solto.poleiro===d)sai()})}
  if(d.fora){const x=Solto.x;if(p){p.lado=-1;p.postura("empe");p.passo=0}return anda(700,u=>{Solto.x=x+(d.x-x)*u;if(p)p.passo=-u*3},()=>{if(p)p.passo=null})}
  if(como==="entra"){entrada=(entrada+1)%4;return ENTRADAS[entrada](d,()=>setTimeout(()=>{if(!eating)atividade()},900))}
  const dy=Math.abs(d.y-Solto.y),dx=Math.abs(d.x-Solto.x);if(dx<6&&dy<6){/* mesmo lugar, outra pose: o tamanho também tem de ser o que foi medido */const x0=Solto.x,y0=Solto.y,s0=Solto.s;pousa(d,2);return Math.abs(s0-d.s)>.004||dx||dy?anda(200,u=>{Solto.x=x0+(d.x-x0)*u;Solto.y=y0+(d.y-y0)*u;Solto.s=s0+(d.s-s0)*u}):undefined}
  if(p){p.now&&p.finish();if(dx>12)p.lado=d.x>Solto.x?-1:1;p.aim([60,d.y>Solto.y+30?640:d.y<Solto.y-30?160:420]);if(p.pose0!=="quatro"&&dy>=14)p.postura("agachado")}
  const passo=()=>{if(Solto.poleiro!==d)return;p?.aim(null);dy<14&&dx>24&&Math.abs(Solto.r)<45?caminha(d):self.escalar?.(d)||pula(d)};if(como==="ja")return passo();Solto.sai=performance.now()+420;setTimeout(passo,380);
}
/* o que ele faz em cada aba */
const FAZ={treino:["rosca","supino","agacha","corda","musculo","along"],hist:["lupa","professor","calculo","anotar"],meta:["joinha","queixo","ajeitar"],hoje:["oi","farejar","cheirar","olhapraca"]};
function atividade(){const p=zecaVivo();if(!p||Solto.poleiro?.lat||Solto.poleiro?.fora||Solto.some||zecaMode()==="sono")return;const l=jeitoAgora().faz||FAZ[TABS[Math.max(0,tabNow())][0]],ok=tabNow()===0?l:l.filter(id=>ZECA.find(z=>z.id===id)?.group!=="comer"),livres=ok.filter(id=>!(Solto.fez||[]).includes(id)),id=one(livres.length?livres:ok.length?ok:l);Solto.fez=[id,...(Solto.fez||[])].slice(0,3);p.play(id,{quiet:1});if(Math.random()<.5)somDoJeito()}
/* troca de pose sem sair do lugar; de vez em quando vira para o outro lado */
function trocaPose(){const d=Solto.poleiro,p=zecaVivo();if(!d||!p||p.now||eating)return;const n=d.casa&&ninho();if(n){const id=posePara(n);d.pose=id;p.postura(id);usou(id);zona()}}

/* outro Zeca na tela (treino, meta de km): o solto dá lugar, para não haver dois */
const outro=()=>[...viewNow().querySelectorAll(".stage")].some(s=>{const r=s.offsetParent&&s.getBoundingClientRect();return r&&r.bottom>60&&r.top<innerHeight-60});
/* a caminho de algum lugar; e se dá para ver ele agora */
const indo=()=>performance.now()<Solto.sai,aVista=()=>{const y=Solto.y-scrollY,d=Solto.poleiro;return!!d&&!d.lat&&!d.fora&&y>70&&y<navTopo()+4};
/* vai comer ou beber: se estiver escondido, aparece em cima da barra de baixo; depois volta para um lugar livre */
function vemComer(){if(Solto.some||calm()||document.hidden)return false;if(Solto.run||indo())return true;if(aVista())return false;/* só vem se houver um lugar que não tape texto nem botão */const q=ninho()||poleiros()[0];if(!q)return false;vai({...q,pose:q.pose||"sentado"},"entra");return true}
function confere(forca){
  const z=$("zeca");if(!z||!ready||document.hidden||Solto.leva)return;
  const some=outro();if(some!==Solto.some){Solto.some=some;z.classList.toggle("some",some);if(some){$("zfala").hidden=true;return}forca="entra"}if(some)return;
  if(document.documentElement.classList.contains("arrasta"))return;if(forca)return vai(escolhe(),forca);if(Solto.run||indo())return;if(eating&&aVista())return;
  const n=ninho(),d=Solto.poleiro,now=performance.now(),dorme=zecaMode()==="sono",p=zecaVivo();
  if(n){if(!Solto.casa||d?.el!==n.el)return vai({...n,pose:posePara(n)},Solto.poleiro?.lat||Solto.poleiro?.fora?"entra":"");const y=n.y+scrollY;if(Math.abs(y-Solto.y)>1||Math.abs(n.x-Solto.x)>1){if(Math.abs(y-Solto.y)>90||Math.abs(n.x-Solto.x)>60)return vai({...n,pose:d.pose});const y0=Solto.y,x0=Solto.x;Object.assign(d,{x:n.x,y});return anda(180,u=>{Solto.y=y0+(y-y0)*u;Solto.x=x0+(n.x-x0)*u})}
    if(dorme!==!!Solto.dorme){Solto.dorme=dorme;return trocaPose()}
    if(now-Solto.mexeu>8000+Math.random()*5000&&!p?.now&&!eating){Solto.mexeu=now;if(dorme||Solto.agiu||Math.random()<.75){Solto.agiu=0;trocaPose()}else{Solto.agiu=1;atividade()}}return}
  if(Solto.casa||!d)return vai(escolhe());
  if(d.lat||d.fora){if(now-Solto.desde>3500){Solto.desde=now;const q=poleiros()[0];if(q)return vai(q,"entra");if(d.fora||custo(tapados(),ocupa(Solto.x,Solto.y-scrollY,d.s,"espia",1,d.giro))>LIVRE*2)vai(espia(),"entra")}return}
  const r=d.el?.offsetParent&&d.el.getBoundingClientRect();if(!r||r.top<40||r.top>navTopo()-12)return self.alcanca?.()||vai(escolhe());
  const tapa=()=>custo(tapados(),ocupa(r.left+r.width*d.f,r.top+2,d.s,d.pose,p?.lado??d.lado))>LIVRE*2;
  if(Math.abs(r.top+2+scrollY-Solto.y)>2){if(tapa())return vai(escolhe());const y0=Solto.y,y=r.top+2+scrollY;d.y=y;return anda(180,u=>{Solto.y=y0+(y-y0)*u})}
  if(now-Solto.desde>(CORPOS[d.pose]?.como==="pendura"?700:2500)){Solto.desde=now;if(!eating&&tapa())return vai(escolhe())}
  if(p&&!eating&&!p.now&&p.pose0!==d.pose){p.postura(d.pose);zona()}
  /* de vez em quando vai para outro lugar ou faz algo da aba */
  if(now-Solto.mexeu>15000+Math.random()*11000&&!dorme&&!eating&&!p?.now){Solto.mexeu=now;if(Math.random()<.4)atividade();else{const l=poleiros().filter(q=>q.pose!==d.pose||Math.hypot(q.x-Solto.x,q.y+scrollY-Solto.y)>40);if(l.length)vai(l[0])}}
}

/* fala: no balão da tela Hoje ou num balão que anda com ele */
let falaT;
self.zDiz=(t,{voz,doCanto}={})=>{
  const p=zecaVivo(),c=tabNow()>0&&viewNow().querySelector(".canto .diz");if(c&&Solto.casa){c.textContent=t;c.style.animation="none";void c.offsetWidth;c.style.animation="";/* recado de passagem: depois volta a frase da aba */clearTimeout(c.volta);if(!doCanto)c.volta=setTimeout(()=>{if(c.isConnected&&c.textContent===t)c.textContent=proxima(jeitoId())},5000+t.length*50)}
  const b=$("streak")?.querySelector(".say");if(b&&(tabNow()===0||!Solto.casa)){b.textContent=self.ZecaVida?.gen(t)??t;$("streak").classList.remove("papeia");b.style.animation="none";void b.offsetWidth;b.style.animation=""}
  if(!Solto.casa&&!Solto.some&&$("zfala")&&self.cabeFala(t)){poe();clearTimeout(falaT);falaT=setTimeout(()=>{$("zfala").hidden=true},1800+$("zfala").textContent.length*55)}
  /* com a conversa aberta, só a resposta tem voz: um comentário solto não fala por cima */if(voz!==false&&p&&self.userTouched&&!($("dlg").open&&$("talkI")?.offsetParent))VOZ.fala(t,p);
};

/* olha para o dedo */
let olhaT;const olha=e=>{const p=zecaVivo(),z=$("zeca");if(!p||!z||Solto.run||Solto.leva||Solto.some||e.target?.closest?.("#zeca"))return;const r=z.getBoundingClientRect();p.aim(Math.abs(Solto.r)>45?[60,420]:p.local((e.clientX-r.left)/r.width*1024,(e.clientY-r.top)/r.height*1024));clearTimeout(olhaT);olhaT=setTimeout(()=>p.aim(null),1300)};
addEventListener("pointerdown",olha,{passive:true});addEventListener("pointermove",olha,{passive:true});
/* balança com o celular; se chacoalhar, segura firme */
let tiltAt=0,tiltX=0;
self.onTilt=(x)=>{const p=zecaVivo();if(!p)return;const jump=Math.abs(x-tiltX);tiltX=x;p.lean=clamp(-x*2.1,-15,15);p.kick("t",(x>0?-1:1)*Math.min(60,Math.abs(x)*9));if(jump>7&&performance.now()-tiltAt>4000&&!eating){tiltAt=performance.now();p.play("susto");self.zDiz(one(["Opa! Segura firme!","Terremoto?!","Uou, me segurei!"]),{voz:false})}};
const inclina=()=>self.Android?.tilt?.(!document.hidden&&!calm()&&pref("balanca")!=="0");

/* segurar um instante e carregar para onde quiser */
function carrega(st){
  let id=null,t,x0,y0;const solta=()=>{clearTimeout(t);id=null;if(!Solto.leva)return;Solto.leva=false;delete st.dataset.leva;const p=zecaVivo();p.held=0;pose(p,null);p.aim(null);const y=Solto.y-scrollY,n=ninho(),dist=q=>Math.hypot(q.x-Solto.x,(q.y-y)*(q.y<y-20?2:1)),l=poleiros().sort((a,b)=>dist(a)-dist(b)-(a.n-b.n)*6)[0];
    vai(n&&(!l||dist(n)<dist(l)+40)?{...n,pose:posePara(n)}:l||espia(),"ja");Solto.livre=performance.now()};
  st.addEventListener("pointerdown",e=>{if(id!=null)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;t=setTimeout(()=>{if(id==null)return;Solto.leva=true;st.dataset.leva=1;Solto.run=null;Solto.r=0;$("cipo").style.display="none";$("zfala").hidden=true;const p=zecaVivo();p.now&&p.finish();p.passo=null;p.postura("empe");pose(p,{a:HAND.alto3,b:HAND.esq3,e:"grande",m:"ri"});vib(25);sfxZ("oba",.6)},380)});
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
  if($("solto"))return;const o=el("div");o.id="solto";o.innerHTML='<div id="zfala" hidden role="status"></div>';document.body.append(o);
  /* o cipó fica atrás dos cartões e do texto */
  const f=el("div");f.id="soltoF";f.innerHTML='<svg width="1" height="1" aria-hidden="true"><path id="cipo" fill="none" stroke="#4f8f3a" stroke-width="7" stroke-linecap="round"/></svg>';document.body.prepend(f);$("cipo").style.display="none";
}
let rolaT;addEventListener("scroll",()=>{clearTimeout(rolaT);rolaT=setTimeout(()=>confere(),260)},{passive:true});
addEventListener("resize",()=>setTimeout(()=>{poe();confere()},200));
setInterval(()=>confere(),700);
/* a tela mudou de altura: ele vai junto com o lugar onde está, no mesmo instante, e depois vê se ainda cabe */
if(self.ResizeObserver)new ResizeObserver(()=>{
  const d=Solto.poleiro;if(!ready||!d||Solto.leva||Solto.some||d.lat||d.fora||document.documentElement.classList.contains("arrasta"))return;
  const n=Solto.casa?ninho():null,r=!Solto.casa&&d.el?.offsetParent&&d.el.getBoundingClientRect(),y=n&&n.el===d.el?n.y+scrollY:r?r.top+2+scrollY:null;if(y==null||Math.abs(y-d.y)<=2)return;if(Solto.run||indo())return vai({...d,...(n||{}),y:y-scrollY,pose:d.pose});Solto.y=d.y=y;poe();confere();
}).observe(document.querySelector("main"));
const showSolto=show;show=id=>{const antes=tabNow(),sy=scrollY;showSolto(id);if(!ready||!$("zeca"))return;Solto.run=null;$("zfala").hidden=true;if(antes!==tabNow()||!Solto.poleiro){if(antes!==tabNow()&&antes>=0&&self.pulaAba?.(tabNow()>antes?1:-1,sy))return;setTimeout(()=>confere("entra"),60)}};
document.addEventListener("visibilitychange",()=>{inclina();if(!document.hidden&&ready)setTimeout(()=>{ceu();confere()},150)});
const renderSolto=self.renderIdeias;self.renderIdeias=()=>{renderSolto();ceu()};
const readySolto=self.afterReady;self.afterReady=()=>{readySolto();ceu();inclina();setTimeout(()=>confere("entra"),250)};
setInterval(()=>{if(ready&&!document.hidden)ceu()},60000);
(()=>{const css=document.createElement("style");css.textContent=`
body{position:relative}#solto{position:absolute;left:0;top:0;width:100vw;height:100%;z-index:3;overflow-x:clip;pointer-events:none}#soltoF{position:absolute;left:0;top:0;width:100vw;height:100%;z-index:-1;overflow:clip;pointer-events:none}#soltoF>svg{position:absolute;overflow:visible;pointer-events:none}
#zeca{position:absolute;left:0;top:0;transform-origin:50% 90.25%;will-change:transform;transition:opacity .25s;-webkit-user-select:none;user-select:none}#zeca.some{opacity:0;pointer-events:none}#zeca>.scene{display:none}#zeca.fora>.fire,#zeca.fora .mama,#zeca.fora .z-extra{display:none}#zeca>.fire{inset:-8% 6% 14%}
#zeca .pet,#zeca .fire,#zeca .zzz{pointer-events:none}#zeca::after{content:"";position:absolute;left:var(--zl,8%);top:var(--zt,14%);width:var(--zw,80%);height:var(--zh,80%)}#zeca{pointer-events:none}#zeca::after{pointer-events:auto}#zeca.some::after{pointer-events:none}
#zfala{position:absolute;left:0;top:0;width:max-content;max-width:210px;background:#fff;color:#1c2a22;border-radius:16px;padding:9px 12px;font-weight:700;font-size:14px;line-height:1.3;text-align:center;box-shadow:0 4px 14px #0005;pointer-events:none}#zfala[hidden]{display:none}#zfala::after{content:"";position:absolute;left:var(--p,50%);bottom:-6px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#fff}
nav{z-index:4}#ceu{position:absolute;inset:0 0 auto;height:440px;z-index:-1;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 35%,transparent);mask:linear-gradient(#000 35%,transparent)}#ceu.cena{opacity:.55}
#ceu .astro{position:absolute;left:57%;top:calc(12px + env(safe-area-inset-top));font-size:40px;line-height:1;opacity:.92}html,body{overflow-x:clip}#ceu .estrelas{position:absolute;inset:0;background:radial-gradient(circle at 12% 22%,#fff 1px,transparent 2px),radial-gradient(circle at 34% 9%,#fff 1.4px,transparent 2.4px),radial-gradient(circle at 58% 28%,#cde 1px,transparent 2px),radial-gradient(circle at 78% 11%,#fff 1px,transparent 2px),radial-gradient(circle at 91% 36%,#cde 1.3px,transparent 2.3px),radial-gradient(circle at 22% 44%,#cde 1px,transparent 2px)}
#ceu .gotas{position:absolute;inset:-60px 0 0;opacity:.5;background:repeating-linear-gradient(100deg,transparent 0 22px,#bfe6ff55 22px 23px);-webkit-mask:repeating-linear-gradient(#000 0 14px,transparent 14px 44px);mask:repeating-linear-gradient(#000 0 14px,transparent 14px 44px);animation:chove .7s linear infinite}@keyframes chove{to{transform:translate(-8px,44px)}}
@media (prefers-reduced-motion:reduce){#ceu .gotas{animation:none}}
/* a tela Hoje sem o quadro: ele fica em pé na borda do card de registrar */
#v-hoje>#streak{background:none;border:0;padding:6px 2px 0;margin-bottom:-12px;display:grid;grid-template-columns:minmax(0,1fr) min(48vw,200px);column-gap:10px;grid-template-areas:"info info" "diz diz" "papo papo" "bau bau" "gift gift" "lado spot";align-items:end}
#v-hoje>#streak>.top{display:contents}#streak .spot{grid-area:spot;display:block;height:calc(min(48vw,200px)*.82)}#streak .top>div:last-child{grid-area:info;margin:0 60px 10px 0}#streak .say{grid-area:diz;margin:0 0 10px;background:var(--card);border:1px solid var(--line)}#streak #papo{grid-area:papo}#streak #papo p{margin-top:0;background:var(--card)}#streak .chest{grid-area:bau;margin:0 0 10px}#streak .gift{grid-area:gift;margin:0 0 10px}#streak .lv{display:none}
#streak .say::before,#streak #papo p::before{left:auto;right:92px;top:auto;bottom:-7px;border:7px solid transparent;border-bottom:0;border-top-color:var(--card)}#streak #corpoz{grid-area:lado;grid-template-columns:1fr;gap:14px;margin:0 0 20px}#streak .casa{top:0;right:2px;z-index:2}
`;document.head.append(css)})();
