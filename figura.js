/* ---------- Zeca 3D (v51 César Edition): WebGL 60fps, Planeta dos Macacos, gravidade realista, pulo duplo e iluminação cinematográfica ---------- */
const FOGO={R:null,CL:null,arq:{},vivos:new Set(),skin:localStorage.getItem("zeca_skin")||"cesar"};
const b64bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pega3=async(id,arq)=>{const n=document.getElementById("d-"+id);if(n)return b64bin(JSON.parse(n.textContent));return new Uint8Array(await(await fetch(arq)).arrayBuffer())};
FOGO.abre=()=>FOGO.pronto??=(async()=>{
  const c=document.createElement("canvas");c.width=c.height=2;c.addEventListener("webglcontextlost",FOGO.refaz);
  /* DPR adaptativo (1.35x max) para nitidez HD mantendo 60fps lisos no Android */
  const P=new Z3.Palco(c,{dpr:Math.min(self.devicePixelRatio||1,1.35)});P.r.setScissorTest(true);P.c=new Z3.PerspectiveCamera(24,1,.1,100);P.lado=[0,0];
  /* Iluminação cinematográfica estilo Planeta dos Macacos (key quente + rim esmeralda/frio) */
  try{
    for(const l of P.s.children){if(l.isDirectionalLight){l.intensity=1.65;l.position.set(2.8,3.6,2.4)}else if(l.isAmbientLight||l.isHemisphereLight){l.intensity=.75}}
  }catch{}
  FOGO.CL=Z3.abreMovs(JSON.parse(new TextDecoder().decode(await pega3("z3movj","zeca3d/movs.json"))),await pega3("z3movb","zeca3d/movs.bin"));FOGO.P=P;FOGO.R=P.r;for(const p of FOGO.vivos)p.draw(performance.now());return P.r;
})().catch(e=>{console.warn("zeca3d",e);for(const p of FOGO.vivos)FOGO.semForca(p);throw e});
FOGO.refaz=()=>{const l=[...FOGO.vivos];FOGO.R=FOGO.P=FOGO.CL=FOGO.pronto=FOGO.feito=FOGO.feito_=null;for(const p of l){if(p.fig)p.fig.fim=true;p.fig=null}setTimeout(()=>FOGO.abre().catch(()=>{}),document.hidden?1500:300)};
FOGO.semForca=p=>{const c=p.tela,i=new Image();if(!c||p.fig?.B)return;i.onload=()=>{c.width=480;c.height=432;c.getContext("2d").drawImage(i,120,130,200,200)};i.src=document.querySelector("#logo img")?.src||""};
FOGO.modelo=f=>FOGO.arq[f]??=pega3("z3"+f,`zeca3d/${f}.glb`);
FOGO.fase=([g,m,f])=>g>.5&&f>=.55?"gordo":g>=.75?(m>=.4&&f<.35?"forte":f>=.5?"gordo":"jovem"):g>=.38?"jovem":g>=.12?"crianca":"bebe";
FOGO.chama=()=>{const n=ready?streakInfo().now??streakInfo().n??0:0;return clamp(Math.log2(1+n)/5)};

/* Paletas cinematográficas estilo Planeta dos Macacos */
const SKINS={
  cesar:{nome:"César",pelo:0x221f1d,pele:0x6d5444,olho:0x7fd462,metal:.08,rough:.78},
  prata:{nome:"Gorila Prata",pelo:0x474e57,pele:0x54463e,olho:0xe6b450,metal:.12,rough:.72},
  tribal:{nome:"Guerreiro",pelo:0x171516,pele:0x755947,olho:0x4ce0a0,metal:.1,rough:.75}
};
FOGO.aplicaSkin=(B,skinId)=>{
  if(!B?.g)return;
  const sk=SKINS[skinId]||SKINS.cesar;
  /* Esconde o topete de fogo cartunesco para visual 100% Planeta dos Macacos */
  if(B.b?.hair){B.b.hair.visible=false;B.b.hair.scale.setScalar(.001)}
  /* Proporções atléticas de líder */
  B.g.scale.set(1.06,1.03,1.05);
  B.g.traverse(o=>{
    if(!o.isMesh||!o.material)return;
    const mats=Array.isArray(o.material)?o.material:[o.material];
    const nm=(o.name||"").toLowerCase();
    for(const m of mats){
      if(!m.color)continue;
      const mn=(m.name||"").toLowerCase(),h=m.color.getHex();
      if(/eye|olho|iris|pupil/.test(nm+mn)){
        if(h>0x222222&&h<0xdddddd){m.color.setHex(sk.olho);if("roughness"in m)m.roughness=.15}
      }else if(/hair|fogo|chama|flame/.test(nm+mn)){
        o.visible=false;
      }else if(/face|rosto|skin|pele|ear|orelha|hand|mao|foot|pe|belly|barriga/.test(nm+mn)||((h>>16)&255)>165){
        m.color.setHex(sk.pele);if("roughness"in m)m.roughness=.68;
      }else{
        m.color.setHex(sk.pelo);if("roughness"in m)m.roughness=sk.rough;if("metalness"in m)m.metalness=sk.metal;
      }
    }
  });
};
FOGO.trocaSkin=()=>{
  const ordem=["cesar","prata","tribal"];
  FOGO.skin=ordem[(ordem.indexOf(FOGO.skin)+1)%ordem.length];
  try{localStorage.setItem("zeca_skin",FOGO.skin)}catch{}
  for(const p of FOGO.vivos)if(p.fig?.B)FOGO.aplicaSkin(p.fig.B,FOGO.skin);
  return SKINS[FOGO.skin].nome;
};

const CP={parado:0,oi:1,musculo:2,agacha:3,polichinelo:4,corre:5,rosca:6,festa:7,cansado:8,dorme:9,alonga:10,pronto:11,flexao:12,prancha:13,afundo:14,burpee:15,boxe:16,corda:17,joelho:18,pensa:19,ombros:20,mostraE:21,mostraD:22,cintura:23,palmas:24,coracao:25,escuta:26,punho:27,cruza:28,senta:29,cocaC:30,cocaB:31,peito:32,danca:33,danca2:34,sim:35,continencia:36,cochila:37,come:38};
const RT={normal:0,feliz:1,oi:2,pensa:3,triste:4,carrega:5,escuta:6,fala:7,dorme:8,alerta:9,cansa:10};
const CLIPE=["parado","oi","musculo","agacha","poli","corre","rosca","festa","parado","cochila","espreguica","cruza","flexao","flexao","afundo","burpee","boxe","corda","corre","pensa","nega","mostra","mostra","cruza","palmas","palmas","coca","vitoria","cruza","senta","coca","pensa","peito","danca","danca2","sim","continencia","cochila","segura"];
const SENTADO={0:"senta",1:"sentaOi",7:"sentaFesta",9:"cochila",19:"sentaCoca",20:"senta",24:"sentaPalmas",25:"sentaPalmas",26:"sentaCoca",27:"sentaFesta",28:"senta",29:"senta",30:"sentaCoca",31:"sentaCoca",35:"senta",37:"cochila",38:"senta",23:"senta"};
const ROSTO3=["normal","feliz","feliz","pensa","triste","forca","sorri","sorri","sono","uau","cansa"];

class Figura{
  constructor(canvas){
    this.c=canvas;this.humor=this.pose=-1;this.larg=200;this.topo=-500;this.pescY=-300;this.boca=[0,-320];
    this.rotY=0;this.rotVel=0;this.arrastando=false;
    /* gravidade realista de primata + pulo duplo + zoom cinematográfico */
    this.py=0;this.vy=0;this.px=0;this.vx=0;this.sq=0;this.sqV=0;this.tiltZ=0;this.tiltAlvo=0;
    this.pulos=0;this.zoom=1;this.zoomAlvo=1;
    this.cab={escutou:()=>{const m=this.B?.mola;for(const k of["earL1","earR1"])if(m?.[k])m[k].v+=5}};
  }
  pula(forca=760,spin=0){
    const noAr=this.py>12;
    if(noAr&&this.pulos>=2)return false;
    this.pulos=noAr?2:1;
    this.vy=noAr?Math.max(forca,780):Math.max(this.vy,forca);
    this.sq=-.15;this.sqV=0;
    if(noAr)this.rotVel+=spin||16;
    else if(spin)this.rotVel+=spin;
    this.cab.escutou();
    return noAr?"duplo":"normal";
  }
  lanca(vx,vy){
    this.pulos=1;this.vx=clamp3(vx,-420,420);this.vy=Math.max(this.vy,clamp3(vy,320,920));
    this.sq=-.17;this.cab.escutou();
  }
  epicoZoom(z=1.12,ms=1100){
    this.zoomAlvo=z;clearTimeout(this._zt);this._zt=setTimeout(()=>{this.zoomAlvo=1},ms);
  }
  async veste(e){
    const fase=FOGO.fase(e),ant=this.fase;this.g=e[0];this.e_=e;const ch=fase==="gordo"?.25:e[3]??FOGO.chama();if(this.B)this.ajusta(ch);if(this.fase===fase)return;this.fase=fase;
    const buf=await FOGO.modelo(fase);if(this.fase!==fase||this.fim)return;const B=await Z3.carrega(buf.slice().buffer,FOGO.CL);if(this.fase!==fase||this.fim)return;
    const P=FOGO.P;B.g.visible=false;P.s.add(B.g);B.toca("parado",{mistura:.001});B.anda(1/60);if(!FOGO.feito){B.g.visible=true;this.mira(B);await(FOGO.feito_??=P.r.compileAsync(P.s,P.c).catch(()=>{}));FOGO.feito=true;B.g.visible=false;if(this.fase!==fase||this.fim)return void P.s.remove(B.g)}
    this.solta();this.B=this.s=B;this.humor=this.pose=-1;this.ajusta(ch);FOGO.aplicaSkin(B,FOGO.skin);this.novo=true;this.pronta?.();
    if(ant&&ant!==fase)self.dispatchEvent(new CustomEvent("zeca:evoluiu",{detail:{de:ant,para:fase}}));
  }
  ajusta(ch){const[,,f]=this.e_;if(this.B.b?.hair)this.B.b.hair.visible=false;this.B.gordura=this.fase==="gordo"?0:clamp(f)*.42}
  solta(){const B=this.B;if(!B)return;FOGO.P?.s.remove(B.g);B.solta("L");B.solta("R");B.g.traverse(o=>{o.geometry?.dispose();o.skeleton?.dispose()});this.B=this.s=null}
  acaba(){this.fim=true;this.solta()}
  /* transições cinematográficas suaves (blending .45) */
  poe(pose,humor,sent){
    const B=this.B;if(!B)return;const n=sent&&SENTADO[pose]||CLIPE[pose]||"parado",mudou=n!==this.clipe||this.novo;
    if(mudou||pose!==this.pose){this.pose=pose;if(mudou){const forte=/^(rosca)$/.test(n);if(!B.age)for(const l of"LR"){B.solta(l);if(forte)B.segura(Z3.COISAS.halter(),l)}B.toca(n,{mistura:this.novo?.001:/^senta|cochila/.test(n)!==/^senta|cochila/.test(this.clipe||"")?.58:.45});this.clipe=n;this.novo=false}B.folego=pose===CP.cansado?4:1;B.atual.vel=pose===CP.prancha?0:pose===CP.joelho?1.25:1}
    if(humor!==this.humor){this.humor=humor;if(!B.age)B.cara_(ROSTO3[humor]||"normal")}
  }
  come(e,bebe,ms){const B=this.B;if(!B)return;const vezes=clamp3(Math.round((ms/1000-1)/1.25),2,4);B.age=null;B.come(bebe?Z3.COISAS.agua():e==="🍌"?Z3.COISAS.banana():Z3.COISAS.emoji(e),{bebe,vezes,fim:()=>{this.humor=-1}})}
  get comendo(){return!!this.B?.age}
  fala(v){if(this.B&&v>.05)this.B.fala=.12}
  olha(x,y){this.B?.olhaA.set(clamp3(x,-1,1),clamp3(y,-1,1))}
  anda(dt){
    const d=Math.min(dt,.05);
    /* gravidade com peso realista de primata (2650) + aterrissagem firme */
    if(this.py>0||this.vy>0){
      this.vy-=2650*d;this.py+=this.vy*d;
      if(this.py<=0){
        const imp=Math.abs(this.vy),alto=this.pulos>=2||imp>650;this.py=0;
        if(imp>190){this.vy=imp*.28;this.sq=Math.min(.26,imp/2200);this.cab.escutou();self.dispatchEvent(new CustomEvent("zeca:pousou",{detail:{imp,alto}}))}
        else{this.vy=0;this.pulos=0;this.sq=.07}
      }
    }
    if(Math.abs(this.px)>.2||Math.abs(this.vx)>.2){
      this.vx+=(-this.px*36-this.vx*7.5)*d;this.px=clamp3(this.px+this.vx*d,-140,140);
      if(Math.abs(this.px)<.2&&Math.abs(this.vx)<.2){this.px=0;this.vx=0}
    }
    if(Math.abs(this.sq)>1e-3||Math.abs(this.sqV)>1e-3){
      this.sqV+=(-this.sq*150-this.sqV*15)*d;this.sq+=this.sqV*d;
      if(Math.abs(this.sq)<1e-3&&Math.abs(this.sqV)<1e-3){this.sq=0;this.sqV=0}
    }
    if(!this.arrastando&&(Math.abs(this.rotY)>1e-3||Math.abs(this.rotVel)>1e-3)){
      this.rotVel+=(-this.rotY*34-this.rotVel*7.2)*d;this.rotY+=this.rotVel*d;
      if(Math.abs(this.rotY)<1e-3&&Math.abs(this.rotVel)<1e-3){this.rotY=0;this.rotVel=0}
    }
    this.tiltZ+=(this.tiltAlvo-this.tiltZ)*Math.min(1,d*8);
    this.zoom+=(this.zoomAlvo-this.zoom)*Math.min(1,d*7);
    if(this.B){this.B.g.rotation.y=this.rotY;this.B.g.rotation.z=this.tiltZ;this.B.anda(d)}
  }
  medida(real){const g=this.g,E=this.B?.e,cr=ease(clamp(g)),alt=real?900*(EVO.min+(EVO.max-EVO.min)*g**.85)/EVO.max:850+90*cr,H=E?E.fogoH[0]+E.fogoH[1]*.45:2.5,k=alt/H;return{h:(E?E.R:1)*k/350,k,alt}}
  mira(B){const c=FOGO.P.c,H=B.e.altura*1.55;this.V=H;c.aspect=1;const D=H/(2*Math.tan(c.fov*Math.PI/360));c.position.set(0,H*.33+D*.08,D);c.lookAt(0,H*.33,0);c.updateMatrixWorld();c.clearViewOffset();c.updateProjectionMatrix();this.chaoY=(1-B.g.position.clone().set(0,0,0).project(c).y)/2}
  desenha(cx,y,u,o={}){
    const B=this.B;if(!B||!FOGO.R)return;const P=FOGO.P,r=P.r,c=this.c,w=c.width,h=c.height,m=this.medida(o.real),s=m.k*u*this.zoom,L=P.lado;if(!w||!h)return;
    if(w>L[0]||h>L[1]){L[0]=Math.max(w,L[0]);L[1]=Math.max(h,L[1]);r.setSize(L[0],L[1],false)}
    this.mira(B);const F=this.V*s;P.c.setViewOffset(F,F,F/2-cx,this.chaoY*F-y,w,h);
    for(const q of P.s.children)if(q.isGroup)q.visible=q===B.g;r.setViewport(0,0,w,h);r.setScissor(0,0,w,h);P.desenha(B);
    const x=c.getContext("2d"),q=(o.q||0)+this.sq,dpr=r.getPixelRatio()||1;
    const ox=(o.x||0)*u+this.px*u*.6,oy=(o.y||0)*u-this.py*u*.52;
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
    /* sombra de contato ultraleve (sem alocar gradiente a cada frame) */
    const pulo=Math.max(0,-oy),escalaS=Math.max(.32,1-pulo/170),radX=Math.max(24,this.larg*.7*u*escalaS),radY=Math.max(7,radX*.24);
    x.fillStyle=`rgba(0,0,0,${(.26*escalaS).toFixed(2)})`;x.beginPath();x.ellipse(cx+ox,y+2,radX,radY,0,0,Math.PI*2);x.fill();
    x.translate(cx+ox,y+oy);if(o.r)x.rotate(o.r*Math.PI/180);x.scale(1+q*.5,1-q);
    x.drawImage(r.domElement,0,(L[1]-h)*dpr,w*dpr,h*dpr,-cx,-y,w,h);x.setTransform(1,0,0,1,0,0);
    const v=B.boca3(),cab=B.g.position.clone().fromArray([0,0,0]).applyMatrix4(B.cara.matrixWorld),R=B.e.R*m.k;this.boca=[v.x*m.k,-v.y*m.k];this.larg=R*1.12;this.topo=-(cab.y*m.k+R*1.55);this.pescY=-cab.y*m.k+222*m.h;
  }
}
const clamp3=(v,a,b)=>Math.max(a,Math.min(b,v));
FOGO.encolhe=()=>{if(FOGO.P)FOGO.P.lado=[0,0]};
