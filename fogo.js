/* ---------- o Zeca de fogo: cabeça e corpo de personagens prontos, desenhados pelo motor do Rive ---------- */
/* Cabeça: Gummo, de Charmotion (CC BY 4.0), repintada. Corpo: Kabi, de Bryl Lim (CC BY 4.0), refeito para crescer com os treinos.
   Os quadros antigos (Puppet) continuam mandando: aqui só troca quem aparece na tela, então toque, comida, sons e voz seguem iguais. */
const FOGO={R:null,cab:null,velho:null,corpos:new Map(),vivos:new Set(),suja:false};
const b64bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
/* troca as peças 4, 5 e 6 (rosto e labaredas) pelas grisalhas */
FOGO.troca=(b,novas)=>{
  const vu=v=>{const r=[];do{r.push((v&127)|(v>127?128:0));v>>=7}while(v);return r},out=[];let pos=0,n=0;
  for(let i=0;i<b.length-12;i++){if(b[i]!==82||b[i+1]!==73||b[i+2]!==70||b[i+3]!==70||b[i+8]!==87||b[i+9]!==69||b[i+10]!==66||b[i+11]!==80)continue;
    const L=(b[i+4]|b[i+5]<<8|b[i+6]<<16)+8,d=novas[n++];if(d){out.push(b.subarray(pos,i-vu(L).length),new Uint8Array(vu(d.length)),d);pos=i+L}i+=L-1}
  out.push(b.subarray(pos));const r=new Uint8Array(out.reduce((s,x)=>s+x.length,0));let p=0;for(const x of out){r.set(x,p);p+=x.length}return r;
};
FOGO.dados=async()=>{
  const n=document.getElementById("d-fogo");if(n){const v=JSON.parse(n.textContent);n.remove();return{w:b64bin(v.w),c:b64bin(v.c),v:v.v.map(b64bin)}}
  const g=async f=>new Uint8Array(await(await fetch(f)).arrayBuffer());return{w:await g("vendor/rive.wasm.gz"),c:await g("mascote/cabeca.riv"),v:await Promise.all([4,5,6].map(i=>g(`mascote/velho${i}.webp`)))};
};
FOGO.abre=()=>FOGO.pronto??=(async()=>{
  const d=await FOGO.dados(),wasm=await new Response(new Blob([d.w]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),R=await RiveM({wasmBinary:wasm});
  FOGO.cab=await R.load(d.c);FOGO.velho=await R.load(FOGO.troca(d.c,{4:d.v[0],5:d.v[1],6:d.v[2]}));FOGO.R=R;for(const p of FOGO.vivos)p.draw(performance.now());return R;
})().catch(e=>{console.error("fogo",e);throw e});
/* medidas do corpo: g = crescimento, m = músculo, f = barriga. Os passos são pequenos, para o corpo mudar aos poucos */
const SO_CABECA=.03;
FOGO.forma=([g,m,f])=>{const q=(v,n)=>Math.round(clamp(v)*n)/n,j=q((g-.2)/.6,8);return{j,m:q(m*(1-f*.8)*(.35+.65*j)+.12*j,12),f:q(f*1.25,12)}};
FOGO.corpo=async q=>{const k=[q.j,q.m,q.f].join();let c=FOGO.corpos.get(k);if(!c){c=FOGO.R.load(CorpoZeca.fazCorpo(q));FOGO.corpos.set(k,c);if(FOGO.corpos.size>24)FOGO.corpos.delete(FOGO.corpos.keys().next().value)}return c};
/* o motor junta os desenhos do mesmo quadro e entrega todos de uma vez */
FOGO.entrega=()=>{if(FOGO.suja)return;FOGO.suja=true;queueMicrotask(()=>{FOGO.suja=false;FOGO.R.resolveAnimationFrame()})};
const entradaDe=(s,n)=>{for(let i=0;i<s.inputCount();i++){const q=s.input(i);if(q.name===n)return q}};
const maquina=(a,n)=>{for(let i=0;i<a.stateMachineCount();i++){const s=a.stateMachineByIndex(i);if(!n||s.name===n)return new FOGO.R.StateMachineInstance(s,a)}};

/* ---- uma figura: a cabeça presa no pescoço do corpo ---- */
class Figura{
  constructor(canvas){this.c=canvas;this.r=FOGO.R.makeRenderer(canvas);this.humor=this.pose=-1}
  async veste(e){
    const q=FOGO.forma(e),velho=e[2]>=.55&&e[0]>.5,k=JSON.stringify([q,velho]);this.g=e[0];this.temCorpo=e[0]>=SO_CABECA;if(this.k===k)return;this.k=k;
    const f=await FOGO.corpo(q);if(this.k!==k||this.fim)return;this.solta();
    this.a=f.defaultArtboard();this.s=maquina(this.a);this.h=(velho?FOGO.velho:FOGO.cab).defaultArtboard();this.hs=maquina(this.h,"CharacterStateMachine");this.a.frameOrigin=this.h.frameOrigin=false;
    this.iPose=entradaDe(this.s,"pose").asNumber();this.iBlusa=entradaDe(this.s,"shirt").asBool();this.iHumor=entradaDe(this.hs,"mood").asNumber();this.iBlusa.value=!!this.blusa;this.pesc=this.a.node("head");this.humor=this.pose=-1;
    this.anda(1/60);try{this.eixo=this.h.node("body");this.eixo0=this.eixo.worldTransform().ty}catch{this.eixo=null}this.pronta?.()
  }
  solta(){for(const x of[this.s,this.hs,this.a,this.h])try{x?.delete()}catch{}this.s=this.hs=this.a=this.h=null}
  acaba(){this.fim=true;this.solta();try{this.r.delete()}catch{}}
  poe(pose,humor,blusa){if(!this.s)return;if(pose!==this.pose)this.iPose.value=this.pose=pose;if(humor!==this.humor)this.iHumor.value=this.humor=humor;if(!!blusa!==this.blusa)this.iBlusa.value=this.blusa=!!blusa}
  anda(dt){if(!this.s)return;dt=Math.min(dt,.1);this.s.advance(dt);this.a.advance(dt);this.hs.advance(dt);this.h.advance(dt)}
  /* medidas em unidades da caixa dele (1024): altura cheia, tamanho da cabeça e do corpo */
  medida(real){
    const g=this.g,cr=ease(clamp((g-SO_CABECA)/(1-SO_CABECA))),hs=.58-.05*cr,bs=this.temCorpo?.5+.5*cr:0,T=bs?588*hs+404*bs:664*hs,alt=real?900*(EVO.min+(EVO.max-EVO.min)*g**.85)/EVO.max:500+370*cr,k=alt/T;return{h:hs*k,b:bs*k,alt};
  }
  /* desenha com o chão em (cx, y), na escala u (pontos da tela por unidade) */
  desenha(cx,y,u,o={}){
    if(!this.s)return;const r=this.r,m=this.medida(o.real),amas=1-(o.q||0),B=m.b*u,H=m.h*u;r.clear();r.save();r.transform(1,0,0,1,cx+(o.x||0)*u,y+(o.y||0)*u);if(o.r)r.rotate(o.r*Math.PI/180);r.transform(1+(o.q||0)*.6,0,0,amas,0,0);
    let nx=0,ny=0,a=0,py=930;
    if(B){r.save();r.transform(B,0,0,B,-500*B,-1100*B);this.a.draw(r);r.restore();const w=this.pesc.worldTransform();nx=(w.tx-500)*B;ny=(w.ty-1100)*B+46*H;a=Math.atan2(w.xy,w.xx);py=880;
      /* os pulos da cabeça sozinha não podem descolar do pescoço */
      if(this.eixo)ny-=(this.eixo.worldTransform().ty-this.eixo0)*H*.85}
    a+=(o.hr||0)*Math.PI/180;const c=Math.cos(a)*H,s=Math.sin(a)*H;r.save();r.transform(c,s,-s,c,nx-c*560+s*py+(o.hx||0)*u,ny-s*560-c*py+(o.hy||0)*u);this.h.draw(r);r.restore();r.restore();FOGO.entrega();
    this.topo=-m.alt;this.boca=[0,B?(ny/u-(880-690)*m.h):-(930-690)*m.h];this.larg=330*m.h;this.pescY=ny/u;
  }
}

/* ---- qual corpo (0 a 28) e qual rosto (0 a 9) para cada coisa que ele faz ---- */
const CP={parado:0,oi:1,musculo:2,agacha:3,polichinelo:4,corre:5,rosca:6,festa:7,cansado:8,dorme:9,alonga:10,pronto:11,flexao:12,prancha:13,afundo:14,burpee:15,boxe:16,corda:17,joelho:18,pensa:19,ombros:20,mostraE:21,mostraD:22,cintura:23,palmas:24,coracao:25,escuta:26,punho:27,cruza:28};
const RT={normal:0,feliz:1,oi:2,pensa:3,triste:4,carrega:5,escuta:6,fala:7,dorme:8,alerta:9};
const FAZ_GRUPO={parado:["parado","normal"],parado2:["parado","normal"],toque:["parado","feliz"],comer:["pensa","fala"],agua:["pensa","fala"],treino:["pronto","normal"],corrida:["corre","feliz"],festa:["festa","feliz"],ops:["ombros","triste"],fome:["parado","triste"],sede:["parado","triste"],sono:["parado","dorme"],fala:["mostraD","feliz"],premio:["punho","feliz"],clima:["parado","feliz"],nariz:["parado","alerta"],olho:["parado","alerta"],boca:["parado","fala"],orelha:["escuta","escuta"],carinho:["coracao","feliz"],barriga:["palmas","feliz"],rabo:["ombros","alerta"],mao:["punho","feliz"],pe:["joelho","feliz"],truque:["festa","feliz"]};
const FAZ_ID={rosca:["rosca"],supino:["flexao"],agacha:["agacha"],peso:["agacha"],musculo:["musculo","feliz"],monstro:["musculo","feliz"],gorila:["musculo","feliz"],polichinelo:["polichinelo","feliz"],corda:["corda","feliz"],suor:["cansado","triste"],socos:["boxe"],along:["alonga"],trofeu:["festa","feliz"],apita:["palmas","feliz"],vamos:["palmas","feliz"],
  oi:["oi","feliz"],tchans:["festa","feliz"],coracaozinho:["coracao","feliz"],coracoes:["coracao","feliz"],beijinho:["coracao","feliz"],joinha:["punho","feliz"],sim:["punho","feliz"],susto:["ombros","alerta"],continencia:["oi","normal"],soco:["boxe","feliz"],escondeu:["ombros","feliz"],timido:["coracao","feliz"],
  cansado:["cansado","triste"],chegada:["festa","feliz"],cronometra:["parado","pensa"],queixo:["pensa","pensa"],espreguica:["alonga","normal"],bocejo:["alonga","dorme"],ajeitar:["cintura","normal"],sorrisao:["cintura","feliz"],olha:["cruza","normal"],olhapraca:["cruza","normal"],cocar:["pensa","pensa"],
  d_medalha:["punho","feliz"],d_forca:["musculo","feliz"],d_tambor:["musculo","feliz"],d_reverencia:["coracao","feliz"],d_volta:["corre","feliz"],d_gingado:["palmas","feliz"],danca2:["polichinelo","feliz"],danca3:["palmas","feliz"],violao:["palmas","feliz"],rei:["cruza","feliz"],
  ideia:["punho","feliz"],eureca:["punho","feliz"],visao:["pensa","pensa"],escutar:["escuta","escuta"],telefone:["escuta","escuta"],professor:["mostraE","fala"],lupa:["pensa","pensa"],anotar:["pensa","pensa"],calculo:["pensa","pensa"],grafico:["mostraD","feliz"],ouvido:["escuta","escuta"],abraco:["coracao","feliz"],aplauso:["palmas","feliz"],calor:["cansado","triste"],frio:["ombros","triste"],abracinho:["coracao","triste"],segura:["festa","feliz"],delicia:["coracao","feliz"],barrigudo:["coracao","feliz"],
  r_gelou:["ombros","alerta"],r_azedo:["ombros","alerta"],r_ardeu:["ombros","alerta"],r_forca:["musculo","feliz"],r_cheio:["coracao","feliz"],travesseiro:["dorme","dorme"],cochilo:["dorme","dorme"],ronco:["dorme","dorme"],sonhobom:["dorme","dorme"],veografico:["pensa","pensa"],contamoeda:["pensa","feliz"],aponta:["mostraE","feliz"]};
/* exercícios: família de movimento -> corpo pronto; quem não tem fica só com as fotos */
const FAZ_FAMILIA=[[/^agacha$/,"agacha"],[/^rosca$/,"rosca"],[/^flexao$/,"flexao"],[/^prancha$/,"prancha"],[/^afundo$/,"afundo"]];
/* o jeito de ficar em cada aba, sempre calmo */
const REPOUSO={hoje:["parado",0],treino:["cintura",1],corrida:["parado",1],hist:["cruza",0],fin:["cruza",0],meta:["parado",0]};
const CALMAS=["queixo","ajeitar","sorrisao","olha","espreguica"];
FOGO.jeito=p=>{
  const z=p.now,m=p.mode();if(z){const q=(z.familia_&&[z.familia_,"normal"])||FAZ_ID[z.id]||FAZ_GRUPO[z.group]||["parado","feliz"];return[CP[q[0]],RT[q[1]||"normal"]]}
  if(p.passo!=null)return[CP.corre,RT.feliz];if(p.held)return[CP.polichinelo,RT.alerta];if(p.hold_)return[CP.parado,RT.feliz];
  if(m==="sono")return[CP.parado,RT.dorme];const r=CP[(p.repouso||REPOUSO.hoje)[0]];return[r,m==="fome"||m==="sede"?RT.triste:RT.normal];
};

/* ---- entra no lugar do desenho antigo ---- */
const drawVelho=Puppet.prototype.draw,playVelho=Puppet.prototype.play,endVelho=Puppet.prototype.end,localVelho=Puppet.prototype.local;
const TELA={l:-.3,t:-.34,w:1.6,h:1.44}; /* a folha dele passa da caixa: braço aberto e pulo não cortam */
Puppet.prototype.acende=function(){
  const s=this.root.querySelector("svg"),c=document.createElement("canvas");this.q.all.remove();this.q.shade.remove();s.style.cssText="position:absolute;inset:0;overflow:visible";
  c.className="fogo";c.style.cssText=`position:absolute;left:${TELA.l*100}%;top:${TELA.t*100}%;width:${TELA.w*100}%;height:${TELA.h*100}%;pointer-events:none`;s.before(c);for(const k of["prop","fx","aura"])if(this.q[k]&&!s.contains(this.q[k]))s.append(this.q[k]);this.tela=c;this.fogo=true;this.t00=0;FOGO.vivos.add(this);FOGO.abre().catch(()=>{});
};
Puppet.prototype.forma_=function(){return this.fixo||(ready?(e=>[e.g,e.m,e.f])(evo()):[0,0,0])};
Puppet.prototype.draw=function(t){
  if(!this.rig)return drawVelho.call(this,t);if(!this.fogo)this.acende();if(this.snap)return;
  const z=this.now;let u=0;if(z){u=Math.max(0,(t-z.start)/z.ms);if(u>=1){this.finish();return this.draw(t)}}
  this.live=t-(this.tn||0)<90;this.tn=t;this.physics(t);const S=this.sp,m=this.mode(),f=this.fig;
  /* de vez em quando, um gesto pequeno; o resto do tempo só respira e pisca */
  if(!z&&!this.breath&&!this.hold_&&!this.held&&!this.quiet&&!this.talk&&t-this.t0>this.nextIdle&&!calm()){this.nextIdle=t-this.t0+16000+Math.random()*14000;if(this.root.isConnected&&m==="normal"&&!document.hidden){const l=CALMAS.filter(i=>i!==this.ultCalma);this.play(this.ultCalma=l[Math.floor(Math.random()*l.length)],{quiet:1})}}
  if(FOGO.R){
    if(!f){this.fig=new Figura(this.tela);this.fig.pronta=()=>{if(!this.on||calm())queueMicrotask(()=>this.draw(performance.now()))};this.fig.veste(this.forma_())}
    else{
      f.veste(this.forma_());const w=this.tela.clientWidth;
      if(w&&f.s){const d=Math.min(2,devicePixelRatio||1),W=Math.round(w*d),H=Math.round(W*TELA.h/TELA.w);if(this.tela.width!==W||this.tela.height!==H){this.tela.width=W;this.tela.height=H}
        const U=W/TELA.w/1024,fala=this.talk?this.talk(t):null,[po,hu]=FOGO.jeito(this),br=this.breath?this.breath(t):0;f.poe(po,fala!=null&&fala>.05?RT.fala:hu,(this.repouso||REPOUSO.hoje)[1]);
        const dt=calm()||!this.live&&this.t00?.4:(t-(this.t00||t-16))/1000;for(let n=Math.max(1,Math.ceil(Math.min(dt,.4)/.05)),i=0;i<n;i++)f.anda(Math.min(dt,.4)/n);this.t00=t;
        const q=clamp(S.q.v,-.2,.2)-br*(this.deep?.05:0);f.desenha((512-TELA.l*1024)*U,(960-TELA.t*1024)*U,U,{q,r:clamp(S.r.v+(this.lean||0)*.3,-26,26),x:S.x.v,y:S.y.v,hr:clamp(S.hr.v*.5,-7,7),hx:S.hx.v*.35,real:this.real})}
    }
  }
  if(f?.boca){const cy=960+f.boca[1];this.hand=[512+f.larg*.7,960+f.pescY+90];this.bocaXY=[512,cy]}
  if(this.q.aura&&(this.aura.length||this.aired)){this.aura=this.aura.filter(p=>t-p.t<1300);this.aired=this.aura.length;this.paint(this.q.aura,this.aura.map(p=>{const f=(t-p.t)/1300;return[p.e,p.size,`translate(${n1(p.x+p.dx*f+14*Math.sin(f*7))} ${n1(p.y-260*(1-(1-f)**2))}) scale(${pop_(f*6)})`,Math.min(1,(1-f)*2.4)]}))}
  if(z)this.enfeita(z,u,f);
};
/* comida, copo e balõezinhos: aparecem ao lado e vão até a boca */
const EMOJI_Z={beber:"💧",garrafa:"💧"};
FOGO.coisa=(z,food)=>{const p=(EMOJI_Z[z.id]||(z.p||"").split(" + ")[0].split(" ")[0]||"");return p==="FOOD"?food||"🍌":p};
Puppet.prototype.enfeita=function(z,u,f){
  const out=[],B=this.bocaXY||[512,640],L=f?.larg||200,T=960+(f?.topo||-500),e=FOGO.coisa(z,this.food),come=z.group==="comer"||z.group==="agua";
  if(e&&come){const ida=ease(clamp(u/.28)),mord=u<.3?1:Math.max(0,1-Math.floor((u-.3)/.14)*.27),x=B[0]+L*1.25*(1-ida)+L*.1,y=B[1]+150*(1-ida)+48+(u>.3?8*Math.sin(u*46):0);if(mord>0&&u<.86)out.push([e,L*.62,`translate(${n1(x)} ${n1(y)}) scale(${(mord*Math.min(1,u*9)).toFixed(2)})`,1])}
  else if(e&&!z.familia_&&!/BARRA|HALTER/.test(e))out.push([e,L*.6,`translate(${n1(B[0]+L*1.02)} ${n1(T+L*.42-8*Math.sin(u*9))}) scale(${pop_(Math.min(u*7,(1-u)*7)).toFixed?.(2)??pop_(Math.min(u*7,(1-u)*7))})`,1]);
  this.paint(this.q.prop,out);
  if(z.f){const l=z.fl??=[...new Intl.Segmenter("pt",{granularity:"grapheme"}).segment(z.f)].map(s=>s.segment),o=[];for(let n=0;n<5;n++){const q=u*1.5-n*.12;if(q<=0||q>=1)continue;const s=n%2?1:-1;o.push([l[n%l.length],L*.34,`translate(${n1(512+s*(L*1.15+n%3*26)+14*Math.sin(q*6+n))} ${n1(B[1]-n%4*30-190*(1-(1-q)**1.7))}) scale(${pop_(q*5)})`,Math.min(1,(1-q)*2.5)])}this.paint(this.q.fx,o)}
};
/* sem cambalhota nem figura trocada: a animação é sempre a do próprio corpo */
Puppet.prototype.play=function(z,o){
  if(!this.rig)return playVelho.call(this,z,o);if(typeof z==="string")z=ZECA.find(q=>q.id===z);if(!z)return;
  return playVelho.call(this,z.c||z.lottie?Object.create(z,{c:{value:null},lottie:{value:null}}):z,o);
};
Puppet.prototype.end=function(){FOGO.vivos.delete(this);this.fig?.acaba();this.fig=null;endVelho.call(this)};
Puppet.prototype.postura=function(id){this.pose0=id};
/* o dedo na cabeça nova cai na mesma parte da cabeça antiga (nariz, olho, orelha, barriga…) */
Puppet.prototype.local=function(rx,ry){
  if(!this.rig||!this.fig?.boca)return localVelho.call(this,rx,ry);const f=this.fig,m=f.medida(this.real),x=(rx-512)/m.h,y=(ry-960-(f.temCorpo?f.pescY:0))/m.h+(f.temCorpo?880:930);
  if(y<900||!f.temCorpo)return[360+x*.92,428+(y-650)*1.02];return ry>930?[380,930]:[clamp(480+x*.5,330,640),800];
};
/* o repouso muda com a aba: só a camiseta e o jeito de ficar em pé */
veste=function(p,id){if(!p?.rig)return;p.repouso=REPOUSO[id]||REPOUSO.hoje};

/* ---- lugar dele: sempre no alto da aba, parado; quando a tela desce, ele sobe junto com ela ---- */
function lugarDele(){const s=[...viewNow().querySelectorAll(".spot")].find(n=>n.offsetParent);if(!s)return null;const r=s.getBoundingClientRect(),casa=!!s.closest("#streak");return{el:s,x:r.left+r.width/2+scrollX,y:r.bottom+3+scrollY,s:casa?1:ALTO,casa:true,grande:casa,pose:"empe",lado:1}}
const ALTO=.62;
ninho=()=>{const n=lugarDele();return n&&{...n,y:n.y-scrollY}};
escolhe=()=>ninho();poleiros=()=>[];lateral=()=>null;
vai=()=>confere();
confere=function(forca){
  const z=$("zeca");if(!z||!ready)return;const some=outro(),d=lugarDele(),fora=some||!d;if(fora!==Solto.some){Solto.some=fora;z.classList.toggle("some",fora);if(!fora)forca="entra"}if(fora)return;
  if(document.documentElement.classList.contains("arrasta"))return;const a=Solto.poleiro,nova=a?.el!==d.el;Solto.poleiro=d;Solto.casa=true;Solto.run=null;$("zfala").hidden=true;$("cipo").style.display="none";z.classList.toggle("fora",!d.grande);
  if(nova||forca||Math.abs(d.x-Solto.x)>.5||Math.abs(d.y-Solto.y)>.5||Solto.r){Object.assign(Solto,{x:d.x,y:d.y,s:d.s,r:0});poe()}
  zona();if(nova&&a&&!calm())z.querySelector(".pet")?.animate([{opacity:0,transform:"translateY(10%) scale(.9)"},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(.2,1.4,.4,1)"});
};
/* o toque vale na cabeça e no corpo que ele tem hoje */
zona=function(){const z=$("zeca"),f=zecaVivo()?.fig;if(!z||!f?.larg)return;const q=v=>(4+v*92/1024).toFixed(1)+"%",l=Math.max(f.larg,220),t=f.topo||-600;z.style.setProperty("--zl",q(512-l));z.style.setProperty("--zt",q(960+t));z.style.setProperty("--zw",(l*2*92/1024).toFixed(1)+"%");z.style.setProperty("--zh",(-t*92/1024+1).toFixed(1)+"%")};
/* nada de passear, pular de aba, se pendurar, empurrar a tela ou ser carregado */
atividade=()=>{};trocaPose=()=>{};chegouPor=()=>{};carrega=()=>{};vemComer=()=>false;empurraAgua=()=>0;penduraRabo=()=>false;sacodeCartao=()=>false;
self.arrastaZeca=self.soltaZeca=()=>{};self.pulaAba=self.alcanca=()=>false;

/* ---- foto dele: usada nas figurinhas, nos avisos, no widget e na abertura ---- */
petSnap=async function(z,u=0,{size=1080,view,bare,breath,traje,cara,seg,faz}={}){
  await FOGO.abre();const box=el("div","pet"),p=puppet(box,"macaco");p.on=false;p.quiet=p.snap=1;p.nextIdle=1e12;box.style.cssText="position:fixed;left:-2000px;width:512px;height:512px";document.body.append(box);const c=document.createElement("canvas");c.width=c.height=size;const f=new Figura(c);
  try{
    const g=typeof z==="string"?ZECA.find(q=>q.id===z)||null:z;if(g)p.now=Object.assign(Object.create(g),{start:performance.now()});p.repouso=REPOUSO[traje]||REPOUSO.hoje;await f.veste(p.forma_());/* sem recorte pedido, o quadro acompanha a altura dele */if(!view){const L=Math.round(f.medida().alt*1.32);view=`${512-L/2} ${985-L} ${L} ${L}`}const[vx,vy,vw]=view.split(" ").map(Number),U=size/vw;
    let[po,hu]=faz?[CP[faz[0]],RT[faz[1]]]:FOGO.jeito(p);if(!g&&!faz&&cara)hu=cara.e==="fecha"?RT.dorme:cara.e==="triste"?RT.triste:cara.m==="ri"?RT.feliz:hu;f.poe(po,hu,p.repouso[1]);
    for(let t=1.2+(seg??(g?u*Math.min(1.6,g.ms/1000):0)),i=0;t>1e-6&&i<400;i++){const d=Math.min(1/30,t);f.anda(d);t-=d}
    f.desenha((512-vx)*U,(960-vy)*U,U,{q:breath!=null?-breath*.018:0});await Promise.resolve();FOGO.R.resolveAnimationFrame();
    if(g&&!g.familia_){p.fig=f;p.food="🍌";p.bocaXY=[512,960+f.boca[1]];p.enfeita(g,u,f);const s=p.root.querySelector("svg").cloneNode(true);s.setAttribute("xmlns",ZSVG);s.setAttribute("width",size);s.setAttribute("height",size);s.setAttribute("viewBox",view);s.removeAttribute("style");const i=new Image();i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(s));await i.decode();c.getContext("2d").drawImage(i,0,0,size,size);p.fig=null}
    return c;
  }finally{f.acaba();p.end();box.remove()}
};
/* os quadros que se repetem fora do app: uma volta certinha de cada movimento */
const VOLTA={correr:.7,polichinelo:1,oi:2};
const looksFogo=self.looksNovos;self.looksNovos=()=>(looksFogo?.()||LOOKS()).map(([n,z,u,s,o])=>{
  const m=/^(zeca|pulo|ola)_(\d+)$/.exec(n);if(m){const k={zeca:["corre","feliz","correr",10],pulo:["polichinelo","feliz","polichinelo",8],ola:["oi","feliz","oi",8]}[m[1]];return[n,"",0,s,{...o,faz:k,seg:VOLTA[k[2]]*m[2]/k[3]}]}
  if(n==="abre_0"||n==="abre_1")return[n,"",0,s,{...o,faz:["festa","feliz"],seg:n==="abre_0"?.35:.7}];return[n,z,u,s,o];
});

/* ---- exercícios: ele mostra só os que sabe fazer certo; os outros ficam com as fotos ---- */
const gestoFogo=exGesto;exGesto=(id,reps)=>{const z=gestoFogo(id,reps);if(!z)return z;const f=exFamilia(id),q=FAZ_FAMILIA.find(r=>r[0].test(f));if(!q)return FAZ_ID[z.id]?z:null;return Object.create(z,{familia_:{value:q[1]},p:{value:""},f:{value:""},eq:{value:""},cena:{value:""}})};
const formaFogo=Puppet.prototype.forma_;Puppet.prototype.forma_=function(){return this.root.closest(".zmostra,.zteste")?[1,.5,0]:formaFogo.call(this)};

/* ---- créditos, e as opções que eram só do desenho antigo saem ---- */
(()=>{const css=document.createElement("style");css.textContent=`
#zeca .fire,.stage>.fire,.pet~.mama{display:none!important}.canto{grid-template-columns:128px minmax(0,1fr)!important}.canto.d{grid-template-columns:minmax(0,1fr) 128px!important}.canto .spot{height:104px!important}#v-treino>.canto{margin-bottom:-4px}
`;document.head.append(css)})();
/* quem estava com outro amigo conhece o Zeca novo uma vez; depois pode trocar de novo */
if(!pref("fogo")){pref("fogo","1");if(pref("bicho")&&pref("bicho")!=="macaco")pref("bicho","macaco")}
