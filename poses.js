/* ---------- poses do Zeca: a mesma arte, com tronco e pernas que dobram ---------- */
/* Tudo em relação à linha onde ele se apoia (altura 960 no desenho). Cada pose:
   u = cabeça, ombros e mãos [x, y] · g = giro dessa parte · q = quadril · p1/p2 = pés [x, y, giro] · j1/j2 = para onde dobra o joelho
   a/b = mãos quando não estão fazendo nada (null = escondida) · t = rabo [x, y, giro] · k = tamanho · v = giro do corpo todo · m = largura do quadril
   ca/cb = lado do cotovelo · tras = fica escondido atrás da linha. O espaço que cada uma ocupa está em CAIXA */
const CORPOS={
  sentado:{u:[0,0],g:0,q:[540,850],p1:[330,935,0],p2:[250,930,0],j1:1,j2:1,a:[338,785],b:null,t:[0,0,0],k:1,v:0,m:1.1},
  empe:{u:[10,-190],g:0,q:[500,716],p1:[560,938,0],p2:[430,934,0],j1:-1,j2:-1,a:[606,965],b:[352,950],t:[-40,-140,4],k:.86,v:0,m:.96},
  cintura:{u:[10,-190],g:0,q:[500,716],p1:[590,938,0],p2:[400,934,0],j1:-1,j2:1,a:[560,868],b:[372,868],t:[-40,-140,4],k:.86,v:0,m:.96,ca:-1,cb:1},
  mostra:{u:[10,-190],g:0,q:[500,716],p1:[585,938,0],p2:[415,934,0],j1:-1,j2:1,a:[742,700],b:[208,700],t:[-40,-140,4],k:.86,v:0,m:.96,ca:1,cb:-1},
  cruzado:{u:[10,-190],g:0,q:[500,716],p1:[585,938,0],p2:[410,934,0],j1:-1,j2:1,a:[392,772],b:[540,800],t:[-40,-140,4],k:.86,v:0,m:.96},
  agachado:{u:[-15,-18],g:-3,q:[590,836],p1:[560,938,0],p2:[380,934,0],j1:1,j2:1,a:[300,745],b:[215,745],t:[20,-20,8],k:.92,v:0,m:1},
  beira:{u:[0,40],g:0,q:[515,890],p1:[335,1088,-20],p2:[245,1072,-20],j1:1,j2:1,a:[652,925],b:[285,925],t:[0,40,0],k:.94,v:0,m:1},
  brucos:{u:[-70,205],g:0,q:[800,862],p1:[930,670,150],p2:[870,640,150],j1:-1,j2:-1,a:[468,652],b:[258,628],t:[170,20,14],k:.82,v:0,m:.86},
  deitado:{u:[190,205],g:26,q:[330,872],p1:[110,935,0],p2:[190,760,20],j1:1,j2:1,a:[640,350],b:[420,760],t:[-370,30,-30],k:.82,v:0,m:.9},
  espia:{u:[30,330],g:0,q:[520,1300],p1:[540,1480,0],p2:[430,1480,0],j1:-1,j2:-1,a:[640,600],b:[100,600],t:[0,560,0],k:.9,v:0,m:1,tras:1},
  pendura:{u:[60,590],g:0,q:[550,1500],p1:[610,1750,14],p2:[480,1740,14],j1:-1,j2:-1,a:[690,385],b:[60,385],t:[10,640,4],k:.8,v:0,m:.96},
  quatro:{u:[-60,60],g:-4,q:[760,780],p1:[790,938,0],p2:[860,934,0],j1:1,j2:1,a:[560,880],b:[430,876],t:[120,-80,8],k:.82,v:0,m:.94},
  medita:{u:[0,20],g:0,q:[480,862],p1:[330,932,-6],p2:[600,930,6],j1:1,j2:-1,a:[690,862],b:[262,862],t:[30,10,0],k:.92,v:0,m:1.1}
};
/* espaço que cada pose ocupa, medido no desenho a partir do ponto de apoio: [esquerda, em cima, direita, embaixo] do corpo e do rabo */
const CAIXA={sentado:[[-430,-866,215,12],[125,-911,546,-46]],empe:[[-364,-900,195,8],[70,-913,459,-141]],cintura:[[-364,-889,195,8],[71,-902,458,-139]],mostra:[[-364,-889,300,8],[71,-902,458,-139]],cruzado:[[-365,-881,193,8],[71,-899,454,-139]],agachado:[[-422,-788,207,8],[128,-853,594,-20]],beira:[[-404,-784,201,164],[118,-819,525,-6]],brucos:[[-413,-525,443,20],[234,-720,716,12]],deitado:[[-391,-594,459,20],[-532,-759,102,7]],espia:[[-363,-467,222,4],[114,-318,465,4]],pendura:[[-297,-213,221,654],[106,-220,474,492]],quatro:[[-418,-639,351,8],[197,-808,610,-66]],medita:[[-400,-752,197,8],[144,-824,499,-33]]};
const NECK=[455,640];
/* mistura duas poses, número por número */
const copiaPose=p=>({...p,u:[...p.u],q:[...p.q],p1:[...p.p1],p2:[...p.p2],t:[...p.t],a:[...(p.a||REST)],b:[...(p.b||REST2)],bv:p.b?1:0});
function rumo(c,d,f){for(const k of["u","q","p1","p2","t","a","b"]){const n=d[k]||(k==="a"?REST:REST2);for(let i=0;i<n.length;i++)c[k][i]+=(n[i]-c[k][i])*f}for(const k of["g","k","v","m"])c[k]+=(d[k]-c[k])*f;c.bv+=((d.b?1:0)-c.bv)*f}
/* tronco: do pescoço até o quadril, mais largo embaixo */
function tronco([ax,ay],[bx,by],wa,wb){const d=Math.hypot(bx-ax,by-ay)||1,x=(bx-ax)/d,y=(by-ay)/d,nx=-y,ny=x,s=Math.max(-.9,Math.min(.9,(wa-wb)/d)),c=Math.sqrt(1-s*s),P=(ox,oy,w,k)=>`${n1(ox+(nx*c*k+x*s)*w)},${n1(oy+(ny*c*k+y*s)*w)}`;
  return`M${P(ax,ay,wa,1)}A${wa},${wa} 0 0 1 ${P(ax,ay,wa,-1)}`.replace("0 0 1","0 1 1")+`L${P(bx,by,wb,-1)}A${wb},${wb} 0 0 1 ${P(bx,by,wb,1)}Z`}
/* perna: joelho dobrado e pé apoiado */
function perna([hx,hy],[fx,fy],l,side){
  const dx=fx-hx,dy=fy-hy,d=Math.min(Math.hypot(dx,dy)||1,l*2-3),h=Math.sqrt(Math.max(0,l*l-d*d/4)),n=Math.hypot(dx,dy)||1,ex=hx+dx/2+side*h*-dy/n,ey=hy+dy/2+side*h*dx/n;
  return`M${n1(hx)},${n1(hy)}Q${n1(ex+(ex-hx-dx/2)*.55)},${n1(ey+(ey-hy-dy/2)*.55)} ${n1(fx)},${n1(fy)}`}
const PE="M42,-30C54,-6 48,16 26,20L-78,20C-104,20 -112,2 -96,-10C-76,-24 -40,-26 -16,-40C6,-50 32,-48 42,-30Z",SOLA="M-30,-24C-58,-16 -84,-20 -100,-6C-110,6 -102,20 -78,20L-22,20C-12,8 -14,-14 -30,-24Z";
/* peças do corpo que dobra; ficam escondidas enquanto ele está sentado do jeito original */
const corpoSvg=()=>`<g class="z-corpo" style="display:none">${[2,1].map(i=>`<g class="z-pp${i}"><path fill="none" stroke="var(${i===2?"--pelo2,#94683f":"--pelo,#b5875d"})" stroke-width="${i===2?88:100}" stroke-linecap="round" stroke-linejoin="round"/><g><path d="${PE}" fill="var(${i===2?"--pelo2,#94683f":"--pelo,#b5875d"})"/><path d="${SOLA}" fill="var(${i===2?"--pele2,#e8b878":"--pele,#ffcd87"})"/></g></g>`).join('<g class="z-tr"><path fill="var(--pelo,#b5875d)"/><path fill="var(--barriga,#845a53)"/><g class="z-mus"></g></g>')}</g>`;

/* animações que pedem o corpo numa pose (duas ou mais: ele passa de uma para a outra) */
const PEDE={agacha:"cintura agachado cintura agachado cintura agachado cintura",rosca:"cintura",musculo:"cintura",polichinelo:"empe",corda:"empe",gorila:"cintura",socos:"cintura",peso:"cintura agachado cintura",supino:"deitado",along:"cintura",trofeu:"empe",correr:"empe",chegada:"empe",cansado:"agachado",continencia:"empe",ronco:"brucos",sonhobom:"deitado"};
/* troca de pose: as peças deslizam até a nova */
Puppet.prototype.postura=function(id){if(!CORPOS[id]||id===(this.pose0||"sentado"))return;this.pose0=id;this.kick("q",1.6)};
/* o que muda a cada quadro. Devolve a posição das partes, ou null quando é o desenho original */
Puppet.prototype.corpo=function(t,s,br,z,u){
  const q=this.q,vv=z&&!this.apertado&&z.vai,pede=z&&!this.apertado&&PEDE[z.id],id=vv?vv[0]:pede?step_(pede,u):this.pose0||"sentado",d=vv?self.poseMista(z,u):CORPOS[id],dt=Math.min(60,t-(this.ct||t)),mv=CORPOS[id]?.como||id;this.ct=t;
  const c=this.cp??=copiaPose(d);if(!this.live||calm())Object.assign(c,copiaPose(d));else rumo(c,d,1-Math.exp(-dt/(vv?40:pede?95:75)));this.mexe=Math.abs(c.u[1]-d.u[1])+Math.abs(c.q[1]-d.q[1])+Math.abs(c.q[0]-d.q[0])>4;
  const cam=this.passo??(z?.id==="correr"&&pede?-u*z.ms/1000*2.3:null),A=this.ga??1,F=1-A,orig=A>.985&&id==="sentado"&&cam==null&&Math.abs(c.u[1])<5&&Math.abs(c.q[0]-540)<6&&Math.abs(c.p1[0]-330)<6&&!(this.gordo>.06||this.musc>.12);
  if(orig!==this.orig){this.orig=orig;q.body.style.display=orig?"":"none";q.corpo.style.display=orig?"none":""}
  const trs=d.tras?true:!!this.trs&&c.q[1]>1000&&mv!=="pendura",alto=trs||mv==="pendura"||id==="rabo";if(trs!==this.trs||alto!==this.alto){this.trs=trs;this.alto=alto;this.root.style.clipPath=trs?"inset(-60% -60% 5.8% -60%)":"";q.shade.style.visibility=alto?"hidden":""}
  if(orig)return null;
  /* andando: os pés alternam, o corpo sobe e desce um pouco */
  let{u:U,q:Q,p1:F1,p2:F2}=c,hy=0,ma=null,mb=null;
  if(cam!=null){const w=(o,r)=>{const f=((cam+o)%1+1)%1;return f<.5?[r*(1-4*f),0]:[r*(4*f-3),-Math.sin((f-.5)*2*Math.PI)*46]},r=id==="quatro"?70:80,x=w(0,r),y=w(.5,r);F1=[Q[0]+x[0],938+x[1],x[1]*.35];F2=[Q[0]-10+y[0],934+y[1],y[1]*.35];hy=-Math.abs(Math.sin(cam*2*Math.PI))*14;
    if(id==="quatro"){const a=w(.55,64),b=w(.05,64);ma=[c.a[0]+a[0],c.a[1]+a[1]];mb=[c.b[0]+b[0],c.b[1]+b[1]]}else{ma=[c.a[0]-10+y[0]*.9,c.a[1]-40-Math.abs(y[0])*.3];mb=[c.b[0]+60+x[0]*.9,c.b[1]-30-Math.abs(x[0])*.3]}}
  else if(mv==="beira"){const w=Math.sin(s*2.1)*26,y=Math.sin(s*2.1+1.9)*26;F1=[F1[0]+w,F1[1]-Math.abs(w)*.3,F1[2]+w*.5];F2=[F2[0]+y,F2[1]-Math.abs(y)*.3,F2[2]+y*.5]}
  else if(mv==="brucos"){const w=Math.sin(s*1.7),y=Math.sin(s*1.7+2.4);F1=[F1[0]+w*34,F1[1]+w*w*16,F1[2]+w*22];F2=[F2[0]+y*34,F2[1]+y*y*16,F2[2]+y*22]}
  else if(mv==="pendura"){const w=Math.sin(s*2.6)*22;F1=[F1[0]+w,F1[1],F1[2]];F2=[F2[0]-w,F2[1],F2[2]];Q=[Q[0]+w*.5,Q[1]]}
  else if(mv==="deitado"){const w=Math.sin(s*2.4)*8;F2=[F2[0],F2[1]+w,F2[2]+w*1.4]}
  const mu=this.musc||0,gor=this.gordo||0,gp=1+.2*gor+.24*mu;this.set(q.pp1.children[0],"stroke-width",n1(100*gp));this.set(q.pp2.children[0],"stroke-width",n1(88*gp));U=[U[0],U[1]+hy-br*3];Q=[Q[0],Q[1]+hy*.7-br*1.2];const vira=(q,o)=>[480+(q[0]-480)*A+o*F,q[1],(q[2]||0)*A];if(F>.001){U[0]*=A;Q=vira(Q,0);F1=vira(F1,54);F2=vira(F2,-54)}const N=[480+(NECK[0]+20-480)*A+U[0],NECK[1]+U[1]+42],T=q.tr.children,P1=q.pp1.children,P2=q.pp2.children;
  const fx=Q[0]-N[0],fy=Q[1]-N[1],L=Math.hypot(fx,fy)||1,sx=-fy/L,sy=fx/L,of=48*A,go=gor*(.3+.7*Math.abs(fy/L));this.set(T[0],"d",silhueta(N,Q,c.m,mu,go,[fx/L,fy/L],[sx*A,sy]));
  this.set(T[1],"d",tronco([N[0]+sx*(of-8)+fx/L*10,N[1]+sy*(of-8)+fy/L*10],[Q[0]+sx*of-fx/L*6,Q[1]+sy*of-fy/L*6],68*(1+.16*mu+.1*go),86*c.m*(1-.08*mu+.1*go))+(go>.03?bola(N[0]+fx*.7+sx*(of+48*go),N[1]+fy*.7+sy*(of+48*go),88+62*go):""));this.torso(T,[N[0]-sx*48*F,N[1]-sy*48*F],[fx/L,fy/L],[sx,sy],L,mu,go);
  this.set(T[0],"fill",this.camisa||"var(--pelo,#b5875d)");T[1].style.display=this.camisa?"none":"";
  const l=d.l||(mv==="beira"||mv==="medita"?112:mv==="deitado"?150:128);
  const pe=`scale(${(1-.3*F).toFixed(3)} 1) translate(${n1(28*F)} 0)`;P1[1].children[0].setAttribute("fill",this.tenis||"var(--pelo,#b5875d)");P2[1].children[0].setAttribute("fill",this.tenis||"var(--pelo2,#94683f)");P1[1].children[1].setAttribute("fill",this.tenis?"#fff":"var(--pele,#ffcd87)");P2[1].children[1].setAttribute("fill",this.tenis?"#fff":"var(--pele2,#e8b878)");
  this.set(P1[0],"d",perna([Q[0]+26+14*F,Q[1]+30],F1,l,d.j1*A));this.set(P2[0],"d",perna([Q[0]-34-6*F,Q[1]+30],F2,l,d.j2*A));this.set(P1[1],"transform",`translate(${n1(F1[0])} ${n1(F1[1])}) rotate(${n1(F1[2])}) ${pe}`);this.set(P2[1],"transform",`translate(${n1(F2[0])} ${n1(F2[1])}) rotate(${n1(F2[2])}) scale(${(.94+.06*F).toFixed(3)}) ${pe}`);
  return{ca:d.ca||1,cb:d.cb||-1,U,g:c.g,a:ma||c.a,b:mb||(c.bv>.5?c.b:null),t:[c.t[0]*A,c.t[1]+hy,c.t[2]],k:c.k,v:c.v};
};
/* de um ponto da caixa dele (0 a 1024) para o ponto certo do desenho, qualquer que seja a pose e o lado */
Puppet.prototype.local=function(rx,ry){const k=(this.G||1)*(this.orig?1:this.cp?.k||1);let x=480+(rx-480)/k*(this.lado<0?-1:1),y=960+(ry-960)/k;if(this.orig||!this.cp)return[x,y];
  const c=this.cp;if(!this.trs&&[c.p1,c.p2].some(p=>Math.hypot(p[0]-40-x,p[1]-y)<75))return[380,930];return[x-c.u[0],Math.min(860,y-c.u[1])]};

/* silhueta que muda com os treinos: ombros largos quando ele treina, barriga para a frente quando para. mu e go vão de 0 a 1 */
const bola=(x,y,r)=>(y=Math.min(y,Math.max(966-r,y-90)),`M${n1(x-r)},${n1(y)}a${n1(r)},${n1(r)} 0 1 1 ${n1(2*r)},0a${n1(r)},${n1(r)} 0 1 1 ${n1(-2*r)},0Z`);
function silhueta(N,Q,m,mu,go,[ux,uy],[sx,sy]){
  let d=tronco(N,Q,108*(1+.1*mu+.1*go),130*m*(1+.12*go-.1*mu));const P=(f,o)=>[N[0]+(Q[0]-N[0])*f+sx*o,N[1]+(Q[1]-N[1])*f+sy*o];
  if(mu>.05)d+=bola(...P(.16,92*mu),100+30*mu)+bola(...P(.16,-98*mu),100+34*mu);
  if(go>.03)d+=bola(...P(.7,66*go),128+66*go);return d}
/* peito e barriga desenhados na frente do tronco. Medidas: x = para a frente, y = do pescoço ao quadril */
Puppet.prototype.torso=function(T,N,[ux,uy],[sx,sy],L,mu,go){
  const g=T[2],k=go>.18?2:mu>.3?1:0,o=this.camisa?0:k===1?Math.min(1,(mu-.3)*2.6):k===2?Math.min(1,(go-.18)*3):0;this.set(g,"opacity",o.toFixed(2));if(o<=0)return;
  if(this.mk!==k){this.mk=k;g.innerHTML=k===1?'<g fill="#fff" opacity=".2"><rect x="-10" y="26" width="56" height="50" rx="22"/><rect x="50" y="26" width="56" height="50" rx="22"/><rect x="8" y="86" width="36" height="28" rx="11"/><rect x="50" y="86" width="36" height="28" rx="11"/><rect x="10" y="120" width="34" height="28" rx="11"/><rect x="50" y="120" width="34" height="28" rx="11"/></g>':'<ellipse cx="96" cy="112" rx="34" ry="20" fill="#fff" opacity=".13"/><path d="M92,168q9,13 18,0" fill="none" stroke="#000" opacity=".4" stroke-width="9" stroke-linecap="round"/>'}
  const e=L/190;this.set(g,"transform",`matrix(${[sx,sy,ux*e,uy*e].map(v=>v.toFixed(3)).join(" ")} ${n1(N[0])} ${n1(N[1])})`);
};
