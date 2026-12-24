/* ---------- a cabeça do Zeca: macaco de verdade, com o fogo no topete ---------- */
/* Contorno da cabeça e do rosto: Noto Emoji, do Google (Apache 2.0), refeitos com volume, focinho e expressão. O zero é o meio do rosto; 1 = um ponto do desenho original. */
const CAB={K:.78,PESC:285,
  cranio:new Path2D("M0,-352C214,-352 350,-196 350,-2C350,196 236,345 0,345C-236,345 -350,196 -350,-2C-350,-196 -214,-352 0,-352Z"),
  rosto:new Path2D("M0,-128C46,-134 92,-214 176,-206C262,-198 300,-118 280,-32C270,14 264,30 272,78C288,190 196,286 0,286C-196,286 -288,190 -272,78C-264,30 -270,14 -280,-32C-300,-118 -262,-198 -176,-206C-92,-214 -46,-134 0,-128Z"),
  focinho:new Path2D("M0,28C74,22 136,44 176,92C214,140 206,206 156,240C112,270 56,280 0,280C-56,280 -112,270 -156,240C-206,206 -214,140 -176,92C-136,44 -74,22 0,28Z"),
  nariz:new Path2D("M0,24C40,22 70,34 74,54C78,76 50,88 28,84C16,82 8,78 0,78C-8,78 -16,82 -28,84C-50,88 -78,76 -74,54C-70,34 -40,22 0,24Z")};
/* rosto em números, para um virar o outro sem pulo: olho aberto, olho de riso, sobrancelha (altura, inclinação), boca (curva, abertura, largura, dentes), olhar */
const CARAS=[
  {a:1.02,r:0,sy:-12,si:-10,c:1,b:0,w:1,d:0,ox:0,oy:0}, /* normal */
  {a:1,r:1,sy:-14,si:-4,c:1,b:.85,w:1.16,d:1,ox:0,oy:0},  /* feliz */
  {a:1.06,r:0,sy:-22,si:-10,c:1,b:.55,w:1.1,d:1,ox:0,oy:0},/* oi */
  {a:.94,r:0,sy:-8,si:7,c:.15,b:0,w:.62,d:0,ox:.6,oy:-.8}, /* pensa */
  {a:.86,r:0,sy:-8,si:-24,c:-.7,b:0,w:.72,d:0,ox:0,oy:.5},/* triste */
  {a:.8,r:0,sy:12,si:13,c:.1,b:.22,w:1,d:1,ox:0,oy:0},   /* faz força */
  {a:1.02,r:0,sy:-18,si:-9,c:.5,b:0,w:.8,d:0,ox:-.9,oy:0},/* escuta */
  {a:1,r:0,sy:-14,si:-8,c:.7,b:.5,w:.95,d:1,ox:0,oy:0},    /* fala */
  {a:0,r:0,sy:0,si:-10,c:.4,b:0,w:.6,d:0,ox:0,oy:0},       /* dorme */
  {a:1.2,r:0,sy:-34,si:-12,c:0,b:.6,w:.5,d:0,ox:0,oy:0}];  /* espanto */
const misto=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),corDe=a=>`rgb(${a.map(Math.round)})`;
const PELO={luz:[205,104,58],meio:[165,70,34],fundo:[106,40,18]},PRATA={luz:[232,228,224],meio:[178,170,166],fundo:[118,106,102]},PELE_={luz:[255,226,186],meio:[247,199,150],fundo:[222,152,104]};

class Cabeca{
  constructor(){this.t=0;this.v={...CARAS[0]};this.alvo=0;this.pisca=2.2;this.mexe=3;this.orelha=0;this.g=1;this.velho=0;this.fogo=.6;this.anima=0;this.brasa=0}
  /* g = idade (0 bebê, 1 adulto), velho = 0 ou 1, fogo = tamanho da chama pelos dias seguidos */
  veste(g,velho,fogo){this.g=g;this.velho=velho;this.fogo=fogo}
  poe(h){this.alvo=h}
  escutou(){this.orelha=1}
  anda(dt){
    this.t+=dt;const k=1-Math.exp(-dt*11),a=CARAS[this.alvo]||CARAS[0];for(const n in a)this.v[n]+=(a[n]-this.v[n])*k;
    if((this.pisca-=dt)<-.16)this.pisca=2.4+(Math.sin(this.t*7.3)+1)*1.6;if((this.mexe-=dt)<0){this.mexe=5+(Math.sin(this.t*3.1)+1)*3;this.orelha=Math.max(this.orelha,.6)}
    this.orelha=Math.max(0,this.orelha-dt*1.1);this.anima+=((this.alvo===1||this.alvo===2?1:0)-this.anima)*(1-Math.exp(-dt*5));
  }
  /* labareda: cada língua é uma curva que afina; o vento passa por todas */
  chama(c,s){
    const V=this.velho,t=this.t;c.save();c.translate(0,-258);c.scale(s,s);
    /* contorno só, de ponta em ponta: [x da ponta, altura, x do vale à direita, altura do vale] */
    const P=[[-158,120,-112,74],[-92,214,-46,128],[22,316,60,138],[104,226,122,84],[172,132,150,0]];
    const pinta=(e,cores,y,f)=>{const o=(x,h,k)=>[x*e+Math.sin(t*3.2+f-h*.011+k)*h*.085,-(h*e)*(1+.05*Math.sin(t*5.7+f+k*2))];c.save();c.translate(0,y);
      c.beginPath();c.moveTo(-134*e,10);let v=[-150*e,0];c.quadraticCurveTo(-156*e,6,...v);
      P.forEach(([x,h,vx,vh],i)=>{const p=o(x,h,i),w=o(vx,vh,i+.5),d=x<0?1:-1,dir=i===2?.35:d*.6,b=h*e*.34;
        c.bezierCurveTo(v[0]-10*e,v[1]-b*1.15,p[0]-(dir>0?46:10)*e,p[1]+b,p[0],p[1]);c.bezierCurveTo(p[0]+(dir>0?4:40)*e,p[1]+b*.9,w[0]+(i===4?16:6)*e,w[1]-b*.55,w[0],w[1]);v=w});
      c.quadraticCurveTo(140*e,34*e,0,40*e);c.quadraticCurveTo(-124*e,34*e,-134*e,10);c.closePath();const g=c.createLinearGradient(0,38*e,0,-316*e);cores.forEach(([k,q])=>g.addColorStop(k,q));c.fillStyle=g;c.fill();c.restore()};
    if(V){pinta(1,[[0,"rgba(150,142,138,0)"],[.16,"#a89f9a"],[.5,"#d9d4cf"],[1,"#f4f1ee"]],0,0);pinta(.62,[[0,"rgba(255,140,40,0)"],[.2,"#d9531a"],[1,"#ff9a35"]],4,1.4);pinta(.3,[[0,"rgba(255,220,110,0)"],[.3,"#ffc044"],[1,"#ffe08a"]],2,2.6)}
    else{pinta(1,[[0,"rgba(214,60,14,0)"],[.13,"#ee4a12"],[.5,"#ff4712"],[1,"#ec2608"]],0,0);pinta(.73,[[0,"rgba(255,140,30,0)"],[.16,"#ff8a1c"],[.6,"#ff9b22"],[1,"#ff7414"]],3,1.4);pinta(.44,[[0,"rgba(255,226,120,0)"],[.2,"#ffd24a"],[.7,"#ffe88c"],[1,"#ffc737"]],5,2.6)}
    c.restore();
  }
  desenha(c){
    const v=this.v,g=this.g,V=this.velho,beb=1-g,t=this.t,P=V?Object.fromEntries(Object.keys(PELO).map(k=>[k,misto(PELO[k],PRATA[k],.86)])):PELO,S=PELE_;c.lineCap=c.lineJoin="round";
    const rad=(x,y,r,a)=>{const q=c.createRadialGradient(x,y,0,x,y,r);a.forEach(([p,k])=>q.addColorStop(p,Array.isArray(k)?corDe(k):k));return q},ova=(x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,7)};
    /* orelhas: redondas, na altura dos olhos */
    const eo=1+.2*beb,mexe=this.orelha>0?Math.sin(this.orelha*22)*.16*this.orelha:0;
    for(const l of[-1,1]){c.save();c.translate(l*312,-14);c.rotate(l*(mexe+.03*Math.sin(t*1.7)));c.translate(l*92*eo,-6);c.scale(l*eo,eo);
      c.fillStyle=rad(-20,-60,230,[[0,P.luz],[.55,P.meio],[1,P.fundo]]);ova(0,0,136,154);c.fill();c.fillStyle=rad(-34,10,140,[[0,[214,118,92]],[.6,[240,166,130]],[1,[250,200,164]]]);ova(-8,8,92,108);c.fill();
      c.strokeStyle="rgba(150,62,40,.35)";c.lineWidth=13;c.beginPath();c.moveTo(-52,-46);c.quadraticCurveTo(34,-72,40,8);c.quadraticCurveTo(38,56,-2,72);c.stroke();c.restore()}
    /* tufos nas bochechas e cabeça redonda */
    const gp=rad(-90,-190,640,[[0,P.luz],[.42,P.meio],[1,P.fundo]]);c.fillStyle=gp;for(const l of[-1,1]){c.beginPath();c.moveTo(l*318,60);c.quadraticCurveTo(l*352,112,l*404,122);c.quadraticCurveTo(l*372,150,l*342,150);c.quadraticCurveTo(l*352,196,l*384,214);c.quadraticCurveTo(l*334,226,l*300,214);c.quadraticCurveTo(l*300,252,l*318,280);c.quadraticCurveTo(l*250,284,l*200,240);c.closePath();c.fill()}
    c.fill(CAB.cranio);
    this.chama(c,(.56+.6*this.fogo)*(1-.3*beb)*(1+.1*this.anima)*(V?.8:1));
    /* fios de pelo no alto, na base do fogo */
    c.strokeStyle=corDe(misto(P.luz,[255,170,90],V?0:.35));c.globalAlpha=.55;c.lineWidth=9;for(const[x,y,a,b]of[[-214,-214,-22,46],[214,-214,22,46]]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+a*.2,y+b*.5,x+a,y+b);c.stroke()}c.globalAlpha=1;
    /* rosto em coração */
    c.save();c.translate(0,4);c.fillStyle="rgba(70,22,8,.22)";c.scale(1.035,1.035);c.fill(CAB.rosto);c.restore();c.fillStyle=rad(-60,-90,470,[[0,S.luz],[.5,S.meio],[1,S.fundo]]);c.fill(CAB.rosto);
    c.save();c.clip(CAB.rosto);
    /* bochecha rosada */
    for(const l of[-1,1]){c.fillStyle=rad(l*196,86,74,[[0,"rgba(240,96,72,.42)"],[1,"rgba(240,96,72,0)"]]);ova(l*196,86,78,60);c.fill()}
    if(V){c.strokeStyle="rgba(150,84,50,.5)";c.lineWidth=7;for(const l of[-1,1]){for(const q of[0,20]){c.beginPath();c.moveTo(l*66,30+q);c.quadraticCurveTo(l*116,62+q,l*172,36+q);c.stroke()}}}
    c.restore();
    /* olhos */
    const ob=1+.24*beb,fecha=this.pisca<0?Math.max(.04,Math.abs(this.pisca+.08)/.08):1,ab=v.a*fecha*(1-v.r),ex=112+6*beb;
    for(const l of[-1,1]){c.save();c.translate(l*ex,-46+10*beb);
      const A=60*ob,B=71*ob;
      if(ab>.1){const h=B*Math.min(1.2,ab);c.save();ova(0,0,A,h);c.fillStyle="#fffaf2";c.fill();c.clip();const ox=v.ox*17+3*Math.sin(t*.7),oy=v.oy*15,R=46*ob;c.fillStyle=rad(ox,oy+14,R*1.05,[[0,"#a85a24"],[.55,"#7a3a14"],[1,"#431b08"]]);ova(ox,oy,R,R*1.12);c.fill();c.fillStyle="#170804";ova(ox,oy,R*.56,R*.64);c.fill();
        c.fillStyle="#fff";ova(ox-R*.34,oy-R*.42,R*.3,R*.34);c.fill();c.globalAlpha=.8;ova(ox+R*.34,oy+R*.42,R*.14,R*.16);c.fill();c.globalAlpha=1;c.fillStyle="rgba(90,30,10,.2)";ova(0,-h*1.12,A*1.1,h*.5);c.fill();c.restore();c.strokeStyle="#4a1d0b";c.lineWidth=11;c.beginPath();c.ellipse(0,0,A,h,0,Math.PI*1.1,Math.PI*1.9);c.stroke()}
      else{c.strokeStyle="#3a1508";c.lineWidth=17;c.beginPath();if(v.r>.5){c.moveTo(-A*.92,16);c.quadraticCurveTo(0,-62*ob,A*.92,16)}else{c.moveTo(-A*.92,0);c.quadraticCurveTo(0,34*ob,A*.92,0)}c.stroke()}
      c.restore()}
    /* osso da testa: uma dobra de pelo em cima dos olhos, que faz a sobrancelha */
    for(const l of[-1,1]){c.save();c.translate(l*ex,-134-(8*beb)+v.sy);c.rotate(-l*v.si*Math.PI/180);const e=.6+.4*g;c.scale(l,1);c.fillStyle="rgba(110,44,16,.2)";c.beginPath();c.moveTo(-72,26);c.quadraticCurveTo(2,-20*e,84,34);c.quadraticCurveTo(4,16,-72,26);c.fill();c.fillStyle=V?corDe(misto(PRATA.luz,[255,255,255],.4)):corDe(P.fundo);c.beginPath();c.moveTo(-70,14);c.quadraticCurveTo(0,-52*e,80,16);c.quadraticCurveTo(86,26,72,24);c.quadraticCurveTo(2,-20*e,-62,24);c.quadraticCurveTo(-76,24,-70,14);c.fill();c.restore()}
    /* focinho saltado */
    c.save();c.translate(0,150);c.scale(1-.08*beb,1-.1*beb);c.translate(0,-150);
    c.save();c.translate(0,12);c.fillStyle="rgba(150,70,34,.26)";c.scale(1.03,1.02);c.fill(CAB.focinho);c.restore();c.fillStyle=rad(-40,70,260,[[0,[255,240,214]],[.5,[255,222,182]],[1,[240,180,130]]]);c.fill(CAB.focinho);
    /* nariz achatado, com duas narinas */
    c.fillStyle="rgba(150,70,34,.25)";ova(0,66,82,30);c.fill();c.fillStyle=rad(-14,34,100,[[0,"#b5653f"],[.5,"#8a4022"],[1,"#5c2410"]]);c.fill(CAB.nariz);c.fillStyle="#2c0d05";for(const l of[-1,1]){ova(l*32,62,17,11,l*.42);c.fill()}c.fillStyle="rgba(255,255,255,.3)";ova(-14,36,24,7,-.1);c.fill();
    /* boca larga, com a fileira de dentes de cima */
    const W=128*v.w,y0=v.b>.04?140:166,cv=v.c*42,op=v.b*104;c.strokeStyle="#4a1a0a";c.lineWidth=12;
    if(v.b>.04){const boca=()=>{c.beginPath();c.moveTo(-W,y0-cv*.3);c.quadraticCurveTo(0,y0+cv*.52,W,y0-cv*.3);c.bezierCurveTo(W*.98,y0+op*.95+10,W*.46,y0+op+24,0,y0+op+24);c.bezierCurveTo(-W*.46,y0+op+24,-W*.98,y0+op*.95+10,-W,y0-cv*.3);c.closePath()};
      c.save();boca();c.fillStyle="#4a0f0a";c.fill();c.clip();c.fillStyle="#ee6a62";ova(0,y0+op+34,W*.62,op*.6);c.fill();c.strokeStyle="rgba(170,40,40,.4)";c.lineWidth=6;c.beginPath();c.moveTo(0,y0+op-4);c.lineTo(0,y0+op+30);c.stroke();
      if(v.d>.3){const h=Math.min(34,op*.4+6);c.fillStyle="#fffdf6";c.beginPath();c.moveTo(-W,y0-cv*.3-14);c.quadraticCurveTo(0,y0+cv*.52-14,W,y0-cv*.3-14);c.lineTo(W,y0-cv*.3+h*.8);c.quadraticCurveTo(0,y0+cv*.52+h*1.25,-W,y0-cv*.3+h*.8);c.closePath();c.fill();c.strokeStyle="rgba(150,110,80,.35)";c.lineWidth=4;for(const x of[-.62,-.31,0,.31,.62]){c.beginPath();c.moveTo(x*W,y0-30);c.lineTo(x*W,y0+cv*.4*(1-x*x)+h*1.02);c.stroke()}}
      c.restore();boca();c.strokeStyle="#4a1a0a";c.lineWidth=9;c.stroke()}
    else{c.beginPath();c.moveTo(-W,y0-cv*.42);c.quadraticCurveTo(0,y0+cv*1.1,W,y0-cv*.42);c.stroke();if(v.c>.3){c.lineWidth=9;for(const l of[-1,1]){c.beginPath();c.moveTo(l*(W-7),y0-cv*.42-15);c.quadraticCurveTo(l*(W+13),y0-cv*.42,l*(W+3),y0-cv*.42+13);c.stroke()}}}
    c.restore();
  }
}
