/* ---------- o Zeca 3D no app: o que ele faz em cada hora e em cada aba (o desenho está em figura.js) ---------- */
/*    Os quadros antigos (Puppet) continuam mandando: aqui só troca quem aparece na tela, então toque, comida, sons e voz seguem iguais. */
const FAZ_GRUPO={parado:["parado","normal"],parado2:["parado","normal"],toque:["parado","feliz"],comer:["come","normal"],agua:["come","normal"],treino:["pronto","normal"],corrida:["corre","feliz"],festa:["festa","feliz"],ops:["ombros","triste"],fome:["parado","triste"],sede:["parado","triste"],sono:["parado","dorme"],fala:["mostraD","feliz"],premio:["punho","feliz"],clima:["parado","feliz"],nariz:["parado","alerta"],olho:["parado","alerta"],boca:["parado","fala"],orelha:["escuta","escuta"],carinho:["coracao","feliz"],barriga:["palmas","feliz"],rabo:["ombros","alerta"],mao:["punho","feliz"],pe:["joelho","feliz"],truque:["danca","feliz"]};
const FAZ_ID={rosca:["rosca"],supino:["flexao"],agacha:["agacha"],peso:["agacha"],musculo:["musculo","feliz"],monstro:["musculo","feliz"],gorila:["peito","feliz"],polichinelo:["polichinelo","feliz"],corda:["corda","feliz"],suor:["cansado","cansa"],socos:["boxe"],along:["alonga"],trofeu:["peito","feliz"],apita:["palmas","feliz"],vamos:["palmas","feliz"],
  oi:["oi","feliz"],tchans:["festa","feliz"],coracaozinho:["coracao","feliz"],coracoes:["coracao","feliz"],beijinho:["coracao","feliz"],joinha:["punho","feliz"],sim:["sim","feliz"],susto:["ombros","alerta"],continencia:["continencia","normal"],soco:["boxe","feliz"],escondeu:["ombros","feliz"],timido:["coracao","feliz"],
  cansado:["cansado","cansa"],chegada:["festa","feliz"],cronometra:["parado","pensa"],queixo:["pensa","pensa"],espreguica:["alonga","normal"],bocejo:["alonga","dorme"],ajeitar:["cintura","normal"],sorrisao:["cintura","feliz"],olha:["cruza","normal"],olhapraca:["cruza","normal"],cocar:["cocaC","pensa"],cocaCabeca:["cocaC","pensa"],cocaBarriga:["cocaB","normal"],
  d_medalha:["peito","feliz"],d_forca:["peito","feliz"],d_tambor:["peito","feliz"],d_reverencia:["coracao","feliz"],d_volta:["corre","feliz"],d_gingado:["danca","feliz"],danca2:["danca2","feliz"],danca3:["danca","feliz"],violao:["palmas","feliz"],rei:["cruza","feliz"],
  ideia:["punho","feliz"],eureca:["punho","feliz"],visao:["pensa","pensa"],escutar:["escuta","escuta"],telefone:["escuta","escuta"],professor:["mostraE","fala"],lupa:["pensa","pensa"],anotar:["pensa","pensa"],calculo:["pensa","pensa"],grafico:["mostraD","feliz"],ouvido:["escuta","escuta"],abraco:["coracao","feliz"],aplauso:["palmas","feliz"],calor:["cansado","cansa"],frio:["ombros","triste"],abracinho:["coracao","triste"],segura:["festa","feliz"],delicia:["coracao","feliz"],barrigudo:["coracao","feliz"],
  r_gelou:["ombros","alerta"],r_azedo:["ombros","alerta"],r_ardeu:["ombros","alerta"],r_forca:["musculo","feliz"],r_cheio:["coracao","feliz"],travesseiro:["cochila","dorme"],cochilo:["cochila","dorme"],ronco:["cochila","dorme"],sonhobom:["cochila","dorme"],veografico:["pensa","pensa"],contamoeda:["pensa","feliz"],aponta:["mostraE","feliz"]};
/* exercícios: família de movimento -> corpo pronto; quem não tem fica só com as fotos */
const FAZ_FAMILIA=[[/^agacha$/,"agacha"],[/^rosca$/,"rosca"],[/^flexao$/,"flexao"],[/^prancha$/,"prancha"],[/^afundo$/,"afundo"]];
/* o jeito de ficar em cada aba, sempre calmo: em Hoje ele fica sentado, com as mãos na frente (escolha da pessoa); nas outras, senta de vez em quando */
const REPOUSO={hoje:["senta",1,"senta"],treino:["cintura",0],corrida:["parado",0],hist:["pensa",0,"senta"],fin:["cruza",0,"senta"],meta:["parado",0,"senta"]};
/* estes ele faz em pé, mesmo se estava sentado */
const EM_PE=/^(treino|corrida|festa|premio|truque)$/;
Z("cocaCabeca","Coçar a cabeça","parado",3000,{a:"- -"});Z("cocaBarriga","Coçar a barriga","parado",3200,{a:"- -"});
const CALMAS=["cocaCabeca","cocaBarriga","queixo","sorrisao","olha","espreguica"];
/* de vez em quando ele senta como macaco, com as mãos nos pés, e depois levanta (só nas abas de ficar parado) */
FOGO.sentado=()=>Date.now()%150000>95000;
FOGO.jeito=p=>{
  const z=p.now,m=p.mode();if(z){const q=(z.familia_&&[z.familia_,"normal"])||FAZ_ID[z.id]||FAZ_GRUPO[z.group]||["parado","feliz"];return[CP[q[0]],RT[q[1]||"normal"]]}
  if(p.passo!=null)return[CP.corre,RT.feliz];if(p.held)return[CP.polichinelo,RT.alerta];if(p.hold_)return[CP.parado,RT.feliz];
  if(m==="sono")return[CP.cochila,RT.dorme];const R=p.repouso||REPOUSO.hoje,r=CP[p.senta_&&R[2]||R[0]];return[r,m==="fome"||m==="sede"?RT.triste:RT.normal];
};

/* ---- entra no lugar do desenho antigo ---- */
const drawVelho=Puppet.prototype.draw,playVelho=Puppet.prototype.play,endVelho=Puppet.prototype.end,localVelho=Puppet.prototype.local;
const TELA={l:-.3,t:-.34,w:1.6,h:1.44}; /* a folha dele passa da caixa: braço aberto e pulo não cortam */
Puppet.prototype.acende=function(){
  const s=this.root.querySelector("svg"),c=document.createElement("canvas");this.q.all.remove();this.q.shade.remove();s.style.cssText="position:absolute;inset:0;overflow:visible";
  c.className="fogo";FOGO.poster(this,c);c.style.cssText=`position:absolute;left:${TELA.l*100}%;top:${TELA.t*100}%;width:${TELA.w*100}%;height:${TELA.h*100}%;pointer-events:none`;s.before(c);self.vigia?.(this,c);for(const k of["prop","fx","aura"])if(this.q[k]&&!s.contains(this.q[k]))s.append(this.q[k]);this.tela=c;this.fogo=true;this.t00=0;FOGO.vivos.add(this);FOGO.acorda();
};
Puppet.prototype.forma_=function(){return this.fixo||(ready?[0,0,0]:[0,0,0])};
Puppet.prototype.draw=function(t){
  if(!this.rig)return drawVelho.call(this,t);if(!this.fogo)this.acende();if(this.snap)return;
  const z=this.now;let u=0;if(z){u=Math.max(0,(t-z.start)/z.ms);if(u>=1){this.finish();return this.draw(t)}}
  this.live=t-(this.tn||0)<90;this.tn=t;this.physics(t);const S=this.sp,m=this.mode(),f=this.fig;
  /* de vez em quando, um gesto pequeno; o resto do tempo só respira e pisca */
  if(!z&&!this.breath&&!this.hold_&&!this.held&&!this.quiet&&!this.talk&&t-this.t0>this.nextIdle&&!calm()){this.nextIdle=t-this.t0+16000+Math.random()*14000;if(this.root.isConnected&&m==="normal"&&!document.hidden){const l=CALMAS.filter(i=>i!==this.ultCalma);this.play(this.ultCalma=l[Math.floor(Math.random()*l.length)],{quiet:1})}}
  if(FOGO.R){
    if(!f){this.fig=new Figura(this.tela);this.fig.pronta=()=>{if(!this.on||calm())queueMicrotask(()=>this.draw(performance.now()))};this.fig.veste(this.forma_())}
    else{
      if(!(t-(this.vt||-1e4)<400)||this.vf!==this.fixo){this.vt=t;this.vf=this.fixo;f.veste(this.forma_())}const w=this.larg_??this.tela.clientWidth;
      if(w&&f.s){this.senta_=!this.quiet&&!this.breath&&(this.fixaSenta??FOGO.sentado());const d=Math.min(2,devicePixelRatio||1),W=Math.round(w*d),H=Math.round(W*TELA.h/TELA.w);if(this.tela.width!==W||this.tela.height!==H){this.tela.width=W;this.tela.height=H}
        const U=W/TELA.w/1024,fala=this.talk?this.talk(t):null,[po,hu]=FOGO.jeito(this),R=this.repouso||REPOUSO.hoje,sent=!this.quiet&&!this.breath&&!this.hold_&&!this.held&&this.passo==null&&(R[1]||this.senta_)&&!(z&&(z.familia_||EM_PE.test(z.group)));
        f.poe(po,fala!=null&&fala>.05?RT.fala:hu,sent);if(fala!=null)f.fala(fala);
        if(z&&this.comeu_!==z){this.comeu_=z;if(z.group==="comer"||z.group==="agua"){const e=FOGO.coisa(z,this.food);if(e)f.come(e,z.group==="agua",z.ms)}}else if(!z)this.comeu_=null;
        f.olha(S.lx.v/13,-S.ly.v/12);
        const dt=calm()||!this.live&&this.t00?.4:(t-(this.t00||t-16))/1000;for(let n=Math.max(1,Math.ceil(Math.min(dt,.4)/.05)),i=0;i<n;i++)f.anda(Math.min(dt,.4)/n);this.t00=t;
        const q=clamp(S.q.v,-.2,.2)-(this.breath?this.breath(t)*(this.deep?.05:0):0);f.desenha((512-TELA.l*1024)*U,(960-TELA.t*1024)*U,U,{q,r:clamp(S.r.v+(this.lean||0)*.3,-26,26),x:S.x.v,y:S.y.v,real:this.real});FOGO.guarda(this)}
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
  const out=[],B=this.bocaXY||[512,640],L=f?.larg||200,T=960+(f?.topo||-500),e=z.group==="comer"||z.group==="agua"?"":FOGO.coisa(z,this.food); /* comida e água ficam na mão dele, em 3D */
  if(e&&!z.familia_&&!/BARRA|HALTER/.test(e))out.push([e,L*.6,`translate(${n1(B[0]+L*1.02)} ${n1(T+L*.42-8*Math.sin(u*9))}) scale(${pop_(Math.min(u*7,(1-u)*7)).toFixed?.(2)??pop_(Math.min(u*7,(1-u)*7))})`,1]);
  this.paint(this.q.prop,out);
  if(z.f){const l=z.fl??=[...new Intl.Segmenter("pt",{granularity:"grapheme"}).segment(z.f)].map(s=>s.segment),o=[];for(let n=0;n<5;n++){const q=u*1.5-n*.12;if(q<=0||q>=1)continue;const s=n%2?1:-1;o.push([l[n%l.length],L*.34,`translate(${n1(512+s*(L*1.15+n%3*26)+14*Math.sin(q*6+n))} ${n1(B[1]-n%4*30-190*(1-(1-q)**1.7))}) scale(${pop_(q*5)})`,Math.min(1,(1-q)*2.5)])}this.paint(this.q.fx,o)}
};
/* sem cambalhota nem figura trocada: a animação é sempre a do próprio corpo */
Puppet.prototype.play=function(z,o){
  if(!this.rig)return playVelho.call(this,z,o);if(/^(escutar|telefone|ouvido)$/.test(z.id||z))this.fig?.cab.escutou();if(typeof z==="string")z=ZECA.find(q=>q.id===z);if(!z)return;
  return playVelho.call(this,z.c||z.lottie?Object.create(z,{c:{value:null},lottie:{value:null}}):z,o);
};
Puppet.prototype.end=function(){FOGO.vivos.delete(this);this.fig?.acaba();this.fig=null;endVelho.call(this)};
Puppet.prototype.postura=function(id){this.pose0=id};
/* o dedo na cabeça nova cai na mesma parte da cabeça antiga (nariz, olho, orelha, barriga…) */
Puppet.prototype.local=function(rx,ry){
  if(!this.rig||!this.fig?.boca)return localVelho.call(this,rx,ry);const f=this.fig,m=f.medida(this.real),x=(rx-512)/m.h,y=(ry-960-f.pescY)/m.h+880;
  if(y<900)return[360+x*.92,428+(y-650)*1.02];return ry>930?[380,930]:[clamp(480+x*.5,330,640),800];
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

/* enquanto o 3D acorda, aparece a última foto dele neste lugar: a tela nunca abre vazia */
/* o app abre primeiro; o 3D só acorda depois que a tela já apareceu */
FOGO.acorda=()=>{if(FOGO.pronto||FOGO.vai)return;const f=()=>{FOGO.vai=0;FOGO.abre().catch(()=>{})};if(performance.now()>4000)return void f();FOGO.vai=1;requestAnimationFrame(()=>setTimeout(()=>self.requestIdleCallback?requestIdleCallback(f,{timeout:500}):f(),60))};
const chaveFoto=p=>p.root.closest("#zeca")&&!calm()?"zecaFoto":"";
FOGO.poster=(p,c)=>{queueMicrotask(()=>{const k=chaveFoto(p);let u;try{u=k&&(localStorage.getItem(k)||JSON.parse(document.getElementById("d-z3foto")?.textContent||'""'))}catch{}if(!u)return;const i=new Image();let n=0;const poe=()=>{if(p.fig?.B||!p.on)return;if(!(Solto.casa&&(Solto.x||Solto.y))&&n++<120)return void requestAnimationFrame(poe);c.width=i.width;c.height=i.height;c.getContext("2d").drawImage(i,0,0)};i.onload=poe;i.src=u})};
FOGO.guarda=p=>{if(p.guardou_||!p.fig.B||p.now||performance.now()-p.t0<4500||!/^senta/.test(p.fig.clipe)||p.mode()!=="normal")return;const k=chaveFoto(p);if(!k)return;p.guardou_=1;setTimeout(()=>p.tela.toBlob(b=>{if(!b)return;const r=new FileReader();r.onload=()=>{try{localStorage.setItem(k,r.result)}catch{}};r.readAsDataURL(b)},"image/webp",.86),0)};

/* ---- foto dele: usada nas figurinhas, nos avisos, no widget e na abertura ---- */
petSnap=async function(z,u=0,{size=1080,view,bare,breath,traje,cara,seg,faz}={}){
  await FOGO.abre();const box=el("div","pet"),p=puppet(box,"macaco");p.on=false;p.quiet=p.snap=1;p.nextIdle=1e12;box.style.cssText="position:fixed;left:-2000px;width:512px;height:512px";document.body.append(box);const c=document.createElement("canvas");c.width=c.height=size;const f=new Figura(c);
  try{
    const g=typeof z==="string"?ZECA.find(q=>q.id===z)||null:z;if(g)p.now=Object.assign(Object.create(g),{start:performance.now()});p.repouso=REPOUSO[traje]||REPOUSO.hoje;await f.veste(p.forma_());/* sem recorte pedido, o quadro acompanha a altura dele */if(!view){const L=Math.round(f.medida().alt*1.32);view=`${512-L/2} ${985-L} ${L} ${L}`}const[vx,vy,vw]=view.split(" ").map(Number),U=size/vw;
    let[po,hu]=faz?[CP[faz[0]],RT[faz[1]]]:FOGO.jeito(p);if(!g&&!faz&&cara)hu=cara.e==="fecha"?RT.dorme:cara.e==="triste"?RT.triste:cara.m==="ri"?RT.feliz:hu;const sent=!faz&&p.repouso[1]&&!(g&&(g.familia_||EM_PE.test(g.group)));f.poe(po,hu,sent);f.novo=true;if(g&&(g.group==="comer"||g.group==="agua")){const e=FOGO.coisa(g,"🍌");if(e)f.come(e,g.group==="agua",g.ms)}
    for(let t=1.2+(seg??(g?u*Math.min(1.6,g.ms/1000):0)),i=0;t>1e-6&&i<400;i++){const d=Math.min(1/30,t);f.anda(d);t-=d}
    f.desenha((512-vx)*U,(960-vy)*U,U,{q:breath!=null?-breath*.018:0});
    if(g&&!g.familia_){p.fig=f;p.food="🍌";p.bocaXY=[512,960+f.boca[1]];p.enfeita(g,u,f);const s=p.root.querySelector("svg").cloneNode(true);s.setAttribute("xmlns",ZSVG);s.setAttribute("width",size);s.setAttribute("height",size);s.setAttribute("viewBox",view);s.removeAttribute("style");const i=new Image();i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(s));await i.decode();c.getContext("2d").drawImage(i,0,0,size,size);p.fig=null}
    return c;
  }finally{f.acaba();FOGO.encolhe();p.end();box.remove()}
};
/* os quadros que se repetem fora do app: uma volta certinha de cada movimento */
const VOLTA={correr:1.17,polichinelo:1.25,oi:4.92};
const looksFogo=self.looksNovos;self.looksNovos=()=>(looksFogo?.()||LOOKS()).map(([n,z,u,s,o])=>{
  const m=/^(zeca|pulo|ola)_(\d+)$/.exec(n);if(m){const k={zeca:["corre","feliz","correr",10],pulo:["polichinelo","feliz","polichinelo",8],ola:["oi","feliz","oi",8]}[m[1]];return[n,"",0,s,{...o,faz:k,seg:VOLTA[k[2]]*m[2]/k[3]}]}
return[n,z,u,s,o];
});

/* ---- exercícios: ele mostra só os que sabe fazer certo; os outros ficam com as fotos ---- */
const gestoFogo=exGesto;exGesto=(id,reps)=>{const z=gestoFogo(id,reps);if(!z)return z;const f=exFamilia(id),q=FAZ_FAMILIA.find(r=>r[0].test(f));if(!q)return FAZ_ID[z.id]?z:null;return Object.create(z,{familia_:{value:q[1]},p:{value:""},f:{value:""},eq:{value:""},cena:{value:""}})};
const formaFogo=Puppet.prototype.forma_;Puppet.prototype.forma_=function(){return this.root.closest(".zmostra,.zteste")?[1,.5,0]:formaFogo.call(this)};

/* ---- créditos, e as opções que eram só do desenho antigo saem ---- */
(()=>{const css=document.createElement("style");css.textContent=`
#zeca .fire,.stage>.fire,.pet~.mama{display:none!important}.canto{grid-template-columns:128px minmax(0,1fr)!important}.canto.d{grid-template-columns:minmax(0,1fr) 128px!important}.canto .spot{height:104px!important}.canto.d .spot{justify-self:end}#v-treino>.canto{margin-bottom:-4px}
`;document.head.append(css)})();
/* quem estava com outro amigo conhece o Zeca novo uma vez; depois pode trocar de novo */
if(!pref("fogo")){pref("fogo","1");if(pref("bicho")&&pref("bicho")!=="macaco")pref("bicho","macaco")}
