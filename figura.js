/* ---------- a figura do Zeca em 3D: um desenhista só (WebGL) para todas as telas; cada lugar recebe a foto do quadro no seu canvas ---------- */
/* Modelos feitos na fábrica de personagens (.claude/skills/fabrica-de-personagens). Movimentos: Mesh2Motion e KayKit (CC0) e poses próprias. */
const FOGO={R:null,CL:null,arq:{},vivos:new Set()};
const b64bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pega3=async(id,arq)=>{const n=document.getElementById("d-"+id);if(n)return b64bin(JSON.parse(n.textContent));return new Uint8Array(await(await fetch(arq)).arrayBuffer())};
FOGO.abre=()=>FOGO.pronto??=(async()=>{
  const c=document.createElement("canvas");c.width=c.height=2;c.addEventListener("webglcontextlost",FOGO.refaz);const P=new Z3.Palco(c,{dpr:Math.min(self.devicePixelRatio||1,2)});P.r.setScissorTest(true);P.c=new Z3.PerspectiveCamera(24,1,.1,100);P.lado=[0,0];
  FOGO.CL=Z3.abreMovs(JSON.parse(new TextDecoder().decode(await pega3("z3movj","zeca3d/movs.json"))),await pega3("z3movb","zeca3d/movs.bin"));FOGO.P=P;FOGO.R=P.r;for(const p of FOGO.vivos)p.draw(performance.now());return P.r;
})().catch(e=>{console.warn("zeca3d",e);for(const p of FOGO.vivos)FOGO.semForca(p);throw e});
/* o Android às vezes tira o 3D de um app que ficou guardado: monta tudo de novo, sozinho */
FOGO.refaz=()=>{const l=[...FOGO.vivos];FOGO.R=FOGO.P=FOGO.CL=FOGO.pronto=FOGO.feito=FOGO.feito_=null;for(const p of l){if(p.fig)p.fig.fim=true;p.fig=null}setTimeout(()=>FOGO.abre().catch(()=>{}),document.hidden?1500:300)};
/* aparelho sem 3D: fica a foto dele, parada */
FOGO.semForca=p=>{const c=p.tela,i=new Image();if(!c||p.fig?.B)return;i.onload=()=>{c.width=480;c.height=432;c.getContext("2d").drawImage(i,120,130,200,200)};i.src=document.querySelector("#logo img")?.src||""};
FOGO.modelo=f=>FOGO.arq[f]??=pega3("z3"+f,`zeca3d/${f}.glb`);
/* idade e forma saem dos registros: g = crescimento, m = músculo, f = barriga */
FOGO.fase=([g,m,f])=>g>.5&&f>=.55?"gordo":g>=.75?(m>=.4&&f<.35?"forte":f>=.5?"gordo":"jovem"):g>=.38?"jovem":g>=.12?"crianca":"bebe";
/* a chama cresce com os dias seguidos: pequena no começo, cheia com um mês */
FOGO.chama=()=>{const n=ready?streakInfo().now??streakInfo().n??0:0;return clamp(Math.log2(1+n)/5)};

/* corpo e rosto de cada coisa que ele faz (os números são os mesmos de sempre) */
const CP={parado:0,oi:1,musculo:2,agacha:3,polichinelo:4,corre:5,rosca:6,festa:7,cansado:8,dorme:9,alonga:10,pronto:11,flexao:12,prancha:13,afundo:14,burpee:15,boxe:16,corda:17,joelho:18,pensa:19,ombros:20,mostraE:21,mostraD:22,cintura:23,palmas:24,coracao:25,escuta:26,punho:27,cruza:28,senta:29,cocaC:30,cocaB:31,peito:32,danca:33,danca2:34,sim:35,continencia:36,cochila:37,come:38};
const RT={normal:0,feliz:1,oi:2,pensa:3,triste:4,carrega:5,escuta:6,fala:7,dorme:8,alerta:9,cansa:10};
const CLIPE=["parado","oi","musculo","agacha","poli","corre","rosca","festa","parado","cochila","espreguica","cruza","flexao","flexao","afundo","burpee","boxe","corda","corre","pensa","nega","mostra","mostra","cruza","palmas","palmas","coca","vitoria","cruza","senta","coca","pensa","peito","danca","danca2","sim","continencia","cochila","segura"];
/* sentado, os gestos pequenos continuam sentados */
const SENTADO={0:"senta",1:"sentaOi",7:"sentaFesta",9:"cochila",19:"sentaCoca",20:"senta",24:"sentaPalmas",25:"sentaPalmas",26:"sentaCoca",27:"sentaFesta",28:"senta",29:"senta",30:"sentaCoca",31:"sentaCoca",35:"senta",37:"cochila",38:"senta",23:"senta"};
const ROSTO3=["normal","feliz","feliz","pensa","triste","forca","sorri","sorri","sono","uau","cansa"];

class Figura{
  constructor(canvas){this.c=canvas;this.humor=this.pose=-1;this.larg=200;this.topo=-500;this.pescY=-300;this.boca=[0,-320];this.rotY=0;this.rotVel=0;this.arrastando=false;this.cab={escutou:()=>{const m=this.B?.mola;for(const k of["earL1","earR1"])if(m?.[k])m[k].v+=6}}}
  async veste(e){
    const fase=FOGO.fase(e),ant=this.fase;this.g=e[0];this.e_=e;const ch=fase==="gordo"?.25:e[3]??FOGO.chama();if(this.B)this.ajusta(ch);if(this.fase===fase)return;this.fase=fase;
    const buf=await FOGO.modelo(fase);if(this.fase!==fase||this.fim)return;const B=await Z3.carrega(buf.slice().buffer,FOGO.CL);if(this.fase!==fase||this.fim)return;
    const P=FOGO.P;B.g.visible=false;P.s.add(B.g);B.toca("parado",{mistura:.001});B.anda(1/60);if(!FOGO.feito){B.g.visible=true;this.mira(B);await(FOGO.feito_??=P.r.compileAsync(P.s,P.c).catch(()=>{}));FOGO.feito=true;B.g.visible=false;if(this.fase!==fase||this.fim)return void P.s.remove(B.g)}
    this.solta();this.B=this.s=B;this.humor=this.pose=-1;this.ajusta(ch);this.novo=true;this.pronta?.();
    if(ant&&ant!==fase)self.dispatchEvent(new CustomEvent("zeca:evoluiu",{detail:{de:ant,para:fase}}));
  }
  ajusta(ch){const[,,f]=this.e_;this.B.b.hair.scale.setScalar(.9+.26*ch);this.B.gordura=this.fase==="gordo"?0:clamp(f)*.42}
  solta(){const B=this.B;if(!B)return;FOGO.P?.s.remove(B.g);B.solta("L");B.solta("R");B.g.traverse(o=>{o.geometry?.dispose();o.skeleton?.dispose()});this.B=this.s=null}
  acaba(){this.fim=true;this.solta()}
  /* pose e rosto são números de CP e RT; sent = fica sentado enquanto faz */
  poe(pose,humor,sent){
    const B=this.B;if(!B)return;const n=sent&&SENTADO[pose]||CLIPE[pose]||"parado",mudou=n!==this.clipe||this.novo;
    if(mudou||pose!==this.pose){this.pose=pose;if(mudou){const forte=/^(rosca)$/.test(n);if(!B.age)for(const l of"LR"){B.solta(l);if(forte)B.segura(Z3.COISAS.halter(),l)}B.toca(n,{mistura:this.novo?.001:/^senta|cochila/.test(n)!==/^senta|cochila/.test(this.clipe||"")?.55:.34});this.clipe=n;this.novo=false}B.folego=pose===CP.cansado?4:1;B.atual.vel=pose===CP.prancha?0:pose===CP.joelho?1.25:1}
    if(humor!==this.humor){this.humor=humor;if(!B.age)B.cara_(ROSTO3[humor]||"normal")}
  }
  /* come ou bebe com a mão de verdade; ms = quanto dura a cena */
  come(e,bebe,ms){const B=this.B;if(!B)return;const vezes=clamp3(Math.round((ms/1000-1)/1.25),2,4);B.age=null;B.come(bebe?Z3.COISAS.agua():e==="🍌"?Z3.COISAS.banana():Z3.COISAS.emoji(e),{bebe,vezes,fim:()=>{this.humor=-1}})}
  get comendo(){return!!this.B?.age}
  fala(v){if(this.B&&v>.05)this.B.fala=.12}
  olha(x,y){this.B?.olhaA.set(clamp3(x,-1,1),clamp3(y,-1,1))}
  anda(dt){
    const d=Math.min(dt,.05);
    if(!this.arrastando&&(Math.abs(this.rotY)>1e-3||Math.abs(this.rotVel)>1e-3)){
      this.rotVel+=(-this.rotY*48-this.rotVel*9)*d;this.rotY+=this.rotVel*d;
      if(Math.abs(this.rotY)<1e-3&&Math.abs(this.rotVel)<1e-3){this.rotY=0;this.rotVel=0}
    }
    if(this.B){this.B.g.rotation.y=this.rotY;this.B.anda(d)}
  }
  /* medidas em unidades da caixa dele (1024): altura cheia (com a chama), tamanho da cabeça */
  medida(real){const g=this.g,E=this.B?.e,cr=ease(clamp(g)),alt=real?900*(EVO.min+(EVO.max-EVO.min)*g**.85)/EVO.max:850+90*cr,H=E?E.fogoH[0]+E.fogoH[1]*(this.B.b.hair.scale.x*.9):3,k=alt/H;return{h:(E?E.R:1)*k/350,k,alt}}
  mira(B){const c=FOGO.P.c,H=B.e.altura*1.7;this.V=H;c.aspect=1;const D=H/(2*Math.tan(c.fov*Math.PI/360));c.position.set(0,H*.32+D*.09,D);c.lookAt(0,H*.32,0);c.updateMatrixWorld();c.clearViewOffset();c.updateProjectionMatrix();this.chaoY=(1-B.g.position.clone().set(0,0,0).project(c).y)/2}
  /* desenha com o chão em (cx, y), na escala u (pontos da tela por unidade) */
  desenha(cx,y,u,o={}){
    const B=this.B;if(!B||!FOGO.R)return;const P=FOGO.P,r=P.r,c=this.c,w=c.width,h=c.height,m=this.medida(o.real),s=m.k*u,L=P.lado;if(!w||!h)return;
    if(w>L[0]||h>L[1]){L[0]=Math.max(w,L[0]);L[1]=Math.max(h,L[1]);r.setSize(L[0],L[1],false)}
    this.mira(B);const F=this.V*s;P.c.setViewOffset(F,F,F/2-cx,this.chaoY*F-y,w,h);
    for(const q of P.s.children)if(q.isGroup)q.visible=q===B.g;r.setViewport(0,0,w,h);r.setScissor(0,0,w,h);P.desenha(B);
    const x=c.getContext("2d"),q=o.q||0;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
    /* sombra de contato dinâmica que acompanha pulos e agachamentos */
    const pulo=Math.max(0,-(o.y||0)*u),escalaS=Math.max(.45,1-pulo/180),radX=Math.max(24,this.larg*.72*u*escalaS),radY=Math.max(7,radX*.24);
    const gr=x.createRadialGradient(cx+(o.x||0)*u,y+2,2,cx+(o.x||0)*u,y+2,radX);
    gr.addColorStop(0,`rgba(0,0,0,${(.26*escalaS).toFixed(3)})`);gr.addColorStop(1,"rgba(0,0,0,0)");
    x.save();x.fillStyle=gr;x.beginPath();x.ellipse(cx+(o.x||0)*u,y+2,radX,radY,0,0,Math.PI*2);x.fill();x.restore();
    x.translate(cx+(o.x||0)*u,y+(o.y||0)*u);if(o.r)x.rotate(o.r*Math.PI/180);x.scale(1+q*.6,1-q);x.drawImage(r.domElement,0,L[1]-h,w,h,-cx,-y,w,h);x.setTransform(1,0,0,1,0,0);
    const v=B.boca3(),cab=B.g.position.clone().fromArray([0,0,0]).applyMatrix4(B.cara.matrixWorld),R=B.e.R*m.k;this.boca=[v.x*m.k,-v.y*m.k];this.larg=R*1.12;this.topo=-(cab.y*m.k+R*1.75);this.pescY=-cab.y*m.k+222*m.h;
  }
}
const clamp3=(v,a,b)=>Math.max(a,Math.min(b,v));
/* depois de uma foto grande, o desenhista volta ao tamanho da tela */
FOGO.encolhe=()=>{if(FOGO.P)FOGO.P.lado=[0,0]};
