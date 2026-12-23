/* ---------- volume do Zeca: luz e sombra no corpo, giro de verdade, luz da hora, boca de cada vogal, topete e orelhas soltos ---------- */
/* A sombra e o brilho são por cima da cor, então servem para qualquer pelo, pele ou roupa. Nada aqui usa filtro: o celular não sente. */
Object.assign(MOUTHS,{
  fala_a:'<path d="M-50,-22Q0,-38 50,-22Q56,34 0,50Q-56,34 -50,-22Z" fill="#7d2410"/><path d="M-40,-21Q0,-32 40,-21L36,-9Q0,-18 -36,-9Z" fill="#fff"/><path d="M-32,30Q0,8 32,30Q18,47 0,47Q-18,47 -32,30Z" fill="#ff7b8f"/>',
  fala_e:'<path d="M-60,-16Q0,-30 60,-16Q58,24 0,32Q-58,24 -60,-16Z" fill="#7d2410"/><path d="M-50,-15Q0,-26 50,-15L46,-2Q0,-10 -46,-2Z" fill="#fff"/><path d="M-34,20Q0,4 34,20Q18,30 0,30Q-18,30 -34,20Z" fill="#ff7b8f"/>',
  fala_i:'<path d="M-66,-14Q0,-4 66,-14Q58,18 0,22Q-58,18 -66,-14Z" fill="#7d2410"/><path d="M-57,-11Q0,-2 57,-11Q52,9 0,13Q-52,9 -57,-11Z" fill="#fff"/>',
  fala_o:'<ellipse cy="6" rx="38" ry="42" fill="#d9785a"/><ellipse cy="6" rx="27" ry="31" fill="#7d2410"/><path d="M-18,24Q0,12 18,24Q10,36 0,36Q-10,36 -18,24Z" fill="#ff7b8f"/>',
  fala_u:'<ellipse cy="2" rx="30" ry="30" fill="#d9785a"/><ellipse cy="2" rx="16" ry="17" fill="#7d2410"/>'
});
/* de onde vem a luz: [minuto do dia, cor da luz, cor da sombra, lado (-1 esquerda, 1 direita), força, sombra comprida] */
const LUZ=[[0,"#a9c6ff","#070d2c",.5,.8,.1],[300,"#a9c6ff","#070d2c",.5,.8,.1],[390,"#ffd9a0","#3a1a3a",-1,1.1,.9],[600,"#fff3d6","#2a1408",-.6,1,.3],[780,"#ffffff","#2a1408",-.2,1,0],[990,"#fff0cc","#2a1408",.6,1,.3],[1080,"#ffb870","#40123a",1,1.15,1],[1170,"#c3b4ff","#0c0f34",.7,.9,.2],[1440,"#a9c6ff","#070d2c",.5,.8,.1]];
const hexN=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),misturaC=(a,b,f)=>{const x=hexN(a),y=hexN(b);return"#"+x.map((v,i)=>Math.round(v+(y[i]-v)*f).toString(16).padStart(2,"0")).join("")};
function luzHora(m=nowMin()){let i=1;while(i<LUZ.length-1&&LUZ[i][0]<=m)i++;const a=LUZ[i-1],b=LUZ[i],f=(m-a[0])/(b[0]-a[0]);return{luz:misturaC(a[1],b[1],f),som:misturaC(a[2],b[2],f),lado:a[3]+(b[3]-a[3])*f,forca:a[4]+(b[4]-a[4])*f,longe:a[5]+(b[5]-a[5])*f}}
{
let nVol=0;
const NS=(t,at,pai,antes)=>{const n=document.createElementNS(ZSVG,t);for(const k in at)n.setAttribute(k,at[k]);if(pai)antes?pai.insertBefore(n,antes):pai.append(n);return n};
const BORDA=[["s",.3,.33,.13],["s",.5,.23,.1],["l",.42,-.17,.1],["l",.2,-.2,.17]]; /* sombra e brilho: [tipo, grossura, desvio, força] */
Puppet.prototype.montaVolume=function(){
  const q=this.q,id="vz"+ ++nVol,s=this.root.querySelector("svg"),d=NS("defs",{},null);s.prepend(d);
  const V=this.vol={lim:[],s:[],l:[]},stop=(g,o,t,a)=>{const n=NS("stop",{offset:o,"stop-opacity":a},g);V[t].push(n)};
  const rad=(n,at,st)=>{const g=NS("radialGradient",{id:id+n,...at},d);st.forEach(x=>stop(g,...x));return g};
  V.cab=rad("c",{gradientUnits:"userSpaceOnUse",cx:300,cy:210,r:430},[[0,"l",.42],[.34,"l",.1],[.56,"s",0],[.8,"s",.15],[1,"s",.42]]);
  V.masc=rad("m",{gradientUnits:"userSpaceOnUse",cx:330,cy:380,r:250},[[0,"l",.26],[.5,"l",.05],[.72,"s",.02],[1,"s",.24]]);
  V.tron=rad("t",{cx:.36,cy:.34,r:.78},[[0,"l",.26],[.42,"l",.03],[.62,"s",.06],[1,"s",.4]]);
  V.ore=rad("o",{cx:.4,cy:.3,r:.8},[[0,"l",.2],[.5,"s",0],[1,"s",.34]]);
  rad("f",{},[[0,"l",.4],[.6,"l",.14],[1,"l",0]]);rad("q",{},[[0,"s",.26],[.55,"s",.13],[1,"s",0]]);rad("p",{},[[0,"s",.5],[.55,"s",.26],[1,"s",0]]);
  const url=n=>`url(#${id+n})`;
  q.shade.setAttribute("fill",url("p"));q.shade.setAttribute("opacity","1");q.shade.setAttribute("ry","34");
  /* cabeça */
  const sk=q.skull;NS("path",{d:SKULL,fill:url("c")},sk,sk.children[1]);NS("path",{d:ZPARTS[12][0],fill:url("m")},sk);V.mascara=[sk.children[2],sk.children[3]];
  NS("path",{d:EAR1,fill:url("o")},q.o1);NS("path",{d:EAR2,fill:url("o")},q.o2);
  V.face=q.look.parentNode;V.nariz=V.face.nextElementSibling;
  V.foc=NS("ellipse",{cx:4,cy:44,rx:128,ry:84,fill:url("f")},V.face,V.face.firstChild);
  NS("ellipse",{cx:352,cy:392,rx:17,ry:7,fill:"#fff",opacity:.0},null);
  V.tufo=NS("g",{class:"z-tufo"},null);V.tufo.innerHTML='<path d="M352,150Q338,84 372,40Q374,92 398,132Z" fill="var(--pelo,#b5875d)"/><path d="M384,150Q384,72 432,28Q424,92 430,140Z" fill="var(--pelo,#b5875d)"/><path d="M416,156Q432,92 482,66Q464,116 456,158Z" fill="var(--pelo2,#94683f)"/>';q.skull.before(V.tufo);
  /* corpo sentado (desenho original) e corpo que dobra */
  NS("path",{d:ZPARTS[6][0],fill:url("t")},q.body);NS("path",{d:ZPARTS[1][0],fill:url("t"),opacity:.6},q.body,q.body.children[2]);
  V.pesc0=NS("ellipse",{cx:452,cy:640,rx:150,ry:66,fill:url("q")},q.body);
  V.t0=NS("path",{fill:url("t")},q.tr);V.pesc=NS("ellipse",{rx:122,ry:64,fill:url("q")},q.tr);
  for(const k of["pp1","pp2"]){const pe=q[k].children[1];NS("path",{d:PE,fill:url("o")},pe);V.lim.push({de:[q[k].children[0]],w:k==="pp1"?100:88,g:NS("g",{fill:"none"},q[k])})}
  for(const k of["b","a"])V.lim.push({de:[q[k].children[0],q[k].children[1]],w:k==="a"?74:70,g:NS("g",{fill:"none"},q[k])});
  V.lim.push({de:[q.tail.children[0]],w:86,g:NS("g",{fill:"none"},q.tail)});
  for(const L of V.lim)L.p=BORDA.map(([t,w,o,a])=>{const n=NS("path",{"stroke-width":(L.w*w).toFixed(1),"stroke-linecap":"round","stroke-linejoin":"round",opacity:a},L.g);V[t+"T"]??=[];V[t+"T"].push(n);return n});
};
/* a cada quadro: só o que mudou de lugar */
Puppet.prototype.volume=function(t,S){
  const q=this.q;if(!this.vol)this.montaVolume();const V=this.vol,A=this.ga??1,F=1-A,D=this.dv<0?-1:1,m=this.minuto??(ready?nowMin():780);
  if(V.m!==m||V.d!==D){
    if(V.m!==m){V.L=luzHora(m);for(const n of V.l)n.setAttribute("stop-color",V.L.luz);for(const n of V.s)n.setAttribute("stop-color",V.L.som);for(const n of V.lT)n.setAttribute("stroke",V.L.luz);for(const n of V.sT)n.setAttribute("stroke",V.L.som)}
    V.m=m;V.d=D;const x=V.lx=V.L.lado*D;V.cab.setAttribute("cx",n1(371+x*120));V.masc.setAttribute("cx",n1(350+x*50));V.tron.setAttribute("cx",(.5+x*.22).toFixed(2));V.ore.setAttribute("cx",(.5+x*.2).toFixed(2));
    for(const L of V.lim)L.p.forEach((n,i)=>n.setAttribute("transform",`translate(${n1((x<0?1:-1)*Math.max(.45,Math.abs(x))*BORDA[i][2]*L.w*.92)} ${n1(BORDA[i][2]*L.w*.5)})`));
    q.shade.setAttribute("cx",n1(470-V.L.lado*D*V.L.longe*60*D));q.shade.setAttribute("rx",n1(300+V.L.longe*50));
  }
  for(const L of V.lim){const a=L.de[0].getAttribute("d")||"",d=L.de[1]?a+(L.de[1].getAttribute("d")||"").replace(/^M[^L]*/,""):a;if(L.d!==d){L.d=d;for(const n of L.p)n.setAttribute("d",d)}}
  if(!this.orig){const T=q.tr.children[0];this.set(V.t0,"d",T.getAttribute("d")||"");const c=this.cp;if(c)this.set(V.pesc,"transform",`translate(${n1(480+(NECK[0]+14-480)*A+c.u[0]*A)} ${n1(NECK[1]+c.u[1]+34)})`)}
  /* a cabeça gira: o rosto passa na frente, o nariz mais que os olhos, e a orelha some para trás */
  const o=S.lx.v/19,oy=S.ly.v/17,mv=(n,x,y,base="")=>this.set(n,"transform",(Math.abs(x)+Math.abs(y)>.05?`translate(${n1(x)} ${n1(y)})`:"")+base);
  for(const n of V.mascara)mv(n,30*F+o*11,oy*6);mv(V.face,16*F+o*16,oy*9," translate(360 430) rotate(-11)");mv(V.nariz,13*F+o*25,oy*14);
  for(const k of["jface","face"])mv(q[k],16*F+o*15,oy*8);for(const k of["jneck","neck"])mv(q[k],25*F,0);
  for(const[k,x,y]of[["o1",-10*F-o*9,-17*F-oy*4],["o2",-10*F-o*9,18*F-oy*4]])if(Math.abs(x)+Math.abs(y)>.05)q[k].setAttribute("transform",`translate(${n1(x)} ${n1(y)}) ${q[k]._transform||""}`),q[k].fora=1;else if(q[k].fora){q[k].fora=0;q[k].setAttribute("transform",q[k]._transform||"")}
  /* de frente, os dois lados têm a mesma cor */
  const mix=F>.02?Math.round(F*100):0;if(V.mix!==mix){V.mix=mix;const cor=(n,c)=>{if(n)n.style.stroke=mix&&!this.camisa?c:""},f=(n,c)=>{if(n)n.style.fill=mix&&!this.tenis?c:""},pl=`color-mix(in srgb,var(--pelo,#b5875d) ${mix}%,var(--pelo2,#94683f))`,pe=`color-mix(in srgb,var(--pele,#ffcd87) ${mix}%,var(--pele2,#e8b878))`;cor(q.b.children[0],pl);q.b.children[1].style.stroke=mix?pe:"";q.pp2.children[0].style.stroke=mix?pl:"";const P=q.pp2.children[2];f(P.children[0],pl);f(P.children[1],pe)}
  /* topete: mola própria, puxada pelo movimento da cabeça e do corpo inteiro */
  const vive=this===self.zecaVivo?.();let em=0;if(vive&&this.live){const dt=Math.max(8,t-(V.t||t-16));if(V.t&&dt<120)em=clamp((Solto.x-V.x)*D/dt*70,-34,34);V.x=Solto.x;V.t=t}
  S.tu.to=clamp(-S.hr.v*1.4-S.fr.v*1.6+S.fy.v*.7+em+(S.hx.to-S.hx.v)*1.2,-38,38);if(em&&Math.abs(em)>6){S.t.s-=em*2.2;S.o1.s+=em*3;S.o2.s+=em*3}
  const tem=q.hair.childElementCount||q.hair0.childElementCount||q.hat.childElementCount;if(V.tem!==tem){V.tem=tem;V.tufo.style.display=tem?"none":""}
  this.set(V.tufo,"transform",`rotate(${n1(S.tu.v+2*Math.sin(t/900))} 410 150)`);if(tem)for(const k of["hair","hair0"])this.set(q[k],"transform",`rotate(${n1(S.tu.v*.16)} 390 300)`);
};
}
