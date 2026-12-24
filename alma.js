/* ---------- a alma do Zeca: mais poses, rosto que mexe, idade, comida, datas e a troca de aba com ele junto ---------- */
/* poses novas: mesmas medidas de CORPOS (poses.js). como = balança as pernas igual a outra pose · l = tamanho da perna · parede = só encostado na borda da tela */
const POSES2={
  abraca:{u:[0,6],g:0,q:[560,852],p1:[420,935,0],p2:[340,930,0],j1:1,j2:1,a:[300,800],b:[250,770],t:[0,0,0],k:.96,v:0,m:1.06},
  apoiado:{u:[36,14],g:8,q:[520,856],p1:[270,932,-12],p2:[190,926,-14],j1:1,j2:1,a:[735,895],b:[250,800],t:[10,10,10],k:.92,v:0,m:1.06,ca:1},
  esparramado:{u:[40,26],g:12,q:[500,862],p1:[230,900,-40],p2:[330,905,-36],j1:1,j2:1,a:[745,880],b:[640,880],t:[20,10,14],k:.9,v:0,m:1.08,l:140},
  pensativo:{u:[-14,8],g:-5,q:[545,852],p1:[330,935,0],p2:[250,930,0],j1:1,j2:1,a:[405,630],b:[300,785],t:[0,0,-6],k:.95,v:0,m:1.08},
  criancinha:{u:[0,12],g:0,q:[520,862],p1:[300,892,-62],p2:[640,892,62],j1:1,j2:-1,a:[420,800],b:[330,805],t:[60,0,16],k:.92,v:0,m:1.14,l:110},
  pernacruz:{como:"beira",u:[0,40],g:0,q:[515,890],p1:[250,1010,-34],p2:[330,1092,-14],j1:1,j2:1,a:[330,850],b:[260,850],t:[0,40,0],k:.92,v:0,m:1},
  beirasolta:{como:"beira",u:[36,54],g:10,q:[500,892],p1:[320,1078,-26],p2:[230,1050,-26],j1:1,j2:1,a:[740,860],b:[640,870],t:[10,40,8],k:.92,v:0,m:1},
  umpe:{como:"beira",u:[4,34],g:2,q:[515,884],p1:[390,930,0],p2:[250,1078,-18],j1:1,j2:1,a:[330,780],b:[270,800],t:[0,34,0],k:.92,v:0,m:1},
  olhabaixo:{como:"beira",u:[-44,64],g:-9,q:[530,890],p1:[340,1090,-16],p2:[250,1078,-16],j1:1,j2:1,a:[360,860],b:[290,850],t:[0,40,-8],k:.92,v:0,m:1},
  brucosmao:{como:"brucos",u:[-70,200],g:-5,q:[800,862],p1:[930,670,150],p2:[1000,900,96],j1:-1,j2:-1,a:[420,650],b:[262,712],t:[170,20,6],k:.82,v:0,m:.86},
  esticado:{u:[-80,222],g:-3,q:[790,872],p1:[1010,922,150],p2:[1000,890,150],j1:-1,j2:-1,a:[440,668],b:[300,690],t:[150,30,8],k:.82,v:0,m:.86,l:130},
  redinha:{como:"deitado",u:[190,205],g:26,q:[330,872],p1:[60,800,-20],p2:[190,770,20],j1:1,j2:1,a:[640,350],b:[560,300],t:[-370,30,-30],k:.82,v:0,m:.9},
  soneca:{u:[190,215],g:24,q:[330,876],p1:[60,925,-70],p2:[110,905,-70],j1:1,j2:1,a:[470,760],b:[420,745],t:[-370,30,-30],k:.82,v:0,m:.9,l:140},
  bolinha:{u:[-10,176],g:-10,q:[640,872],p1:[500,935,0],p2:[430,930,0],j1:1,j2:1,a:[430,694],b:[320,690],t:[-60,60,-46],k:.86,v:0,m:1.08},
  joelhos:{u:[0,-70],g:0,q:[510,810],p1:[690,930,150],p2:[640,926,150],j1:1,j2:1,a:[400,860],b:[330,850],t:[0,-40,6],k:.9,v:0,m:1,l:116},
  umjoelho:{u:[0,-84],g:-2,q:[520,800],p1:[690,928,140],p2:[350,936,0],j1:1,j2:1,a:[330,770],b:[290,800],t:[0,-50,6],k:.9,v:0,m:.98},
  cocoras:{u:[0,-4],g:0,q:[580,858],p1:[520,938,0],p2:[400,934,0],j1:1,j2:1,a:[340,830],b:[250,820],t:[30,-10,8],k:.92,v:0,m:1.04},
  largada:{u:[-90,30],g:-10,q:[740,740],p1:[860,930,-30],p2:[600,934,-14],j1:1,j2:1,a:[420,890],b:[330,884],t:[110,-110,14],k:.82,v:0,m:.92,l:140},
  alongado:{u:[-70,40],g:-14,q:[560,862],p1:[200,918,-34],p2:[270,914,-34],j1:1,j2:1,a:[240,830],b:[210,820],t:[10,0,-8],k:.9,v:0,m:1.04,l:180},
  arvore:{u:[10,-190],g:0,q:[500,716],p1:[500,938,0],p2:[440,846,24],j1:-1,j2:1,a:[410,730],b:[360,735],t:[-40,-140,4],k:.86,v:0,m:.94},
  costas:{u:[10,-190],g:0,q:[500,716],p1:[560,938,0],p2:[430,934,0],j1:-1,j2:-1,a:[630,820],b:null,t:[-40,-140,10],k:.86,v:0,m:.96,ca:1},
  folgado:{u:[14,-186],g:4,q:[510,720],p1:[440,938,0],p2:[540,930,16],j1:-1,j2:-1,a:[560,868],b:[340,930],t:[-40,-140,8],k:.86,v:0,m:.96,ca:-1,cb:1},
  estrategista:{u:[10,-190],g:-3,q:[500,716],p1:[580,938,0],p2:[415,934,0],j1:-1,j2:1,a:[405,628],b:[510,800],t:[-40,-140,0],k:.86,v:0,m:.96,ca:1},
  maosdadas:{u:[10,-190],g:2,q:[500,716],p1:[555,938,0],p2:[435,934,0],j1:-1,j2:1,a:[430,850],b:[385,850],t:[-40,-140,4],k:.86,v:0,m:.96},
  encosta:{parede:1,u:[70,-176],g:6,q:[540,724],p1:[400,938,0],p2:[300,934,0],j1:1,j2:1,a:[392,772],b:[540,800],t:[-150,-60,-24],k:.86,v:0,m:.96},
  encostape:{parede:1,u:[60,-184],g:4,q:[540,720],p1:[640,850,64],p2:[430,936,0],j1:1,j2:1,a:[600,850],b:[330,900],t:[-150,-60,-24],k:.86,v:0,m:.96,ca:-1},
  encostasenta:{parede:1,u:[50,20],g:5,q:[560,862],p1:[230,905,-50],p2:[340,934,0],j1:1,j2:1,a:[340,800],b:[270,840],t:[-130,20,-20],k:.92,v:0,m:1.06,l:150},
  umamao:{como:"pendura",u:[40,610],g:9,q:[580,1510],p1:[660,1750,20],p2:[530,1740,20],j1:-1,j2:-1,a:[690,372],b:[150,840],t:[30,650,10],k:.8,v:0,m:.96},
  encolhido:{como:"pendura",u:[60,590],g:0,q:[550,1470],p1:[560,1600,0],p2:[430,1596,0],j1:1,j2:1,a:[690,385],b:[60,385],t:[10,610,4],k:.8,v:0,m:1},
  barrafixa:{como:"pendura",u:[60,330],g:0,q:[545,1240],p1:[610,1480,14],p2:[480,1470,14],j1:-1,j2:-1,a:[690,645],b:[70,645],t:[10,380,4],k:.82,v:0,m:.96}
};
Object.assign(CORPOS,POSES2);
/* espaço de cada uma, medido no desenho */
Object.assign(CAIXA,{abraca:[[-411,-840,213,8],[116,-873,534,-43]],apoiado:[[-384,-786,288,5],[122,-782,599,-27]],esparramado:[[-327,-772,282,13],[129,-749,637,-24]],pensativo:[[-436,-820,197,8],[115,-886,450,-41]],criancinha:[[-396,-788,215,10],[169,-756,714,-31]],pernacruz:[[-395,-775,200,150],[111,-799,514,-4]],beirasolta:[[-335,-738,289,149],[122,-765,565,-2]],umpe:[[-386,-781,214,143],[111,-805,509,-9]],olhabaixo:[[-460,-740,172,145],[112,-825,424,-2]],brucosmao:[[-428,-545,502,62],[239,-715,613,-18]],esticado:[[-431,-535,531,67],[222,-695,633,-10]],redinha:[[-457,-541,433,19],[-412,-718,-24,-7]],soneca:[[-413,-559,425,39],[-360,-752,-23,-7]],bolinha:[[-407,-580,238,44],[-323,-668,210,23]],joelhos:[[-390,-850,294,16],[109,-836,536,-75]],umjoelho:[[-394,-861,285,20],[109,-838,552,-84]],cocoras:[[-395,-817,223,10],[139,-805,630,-48]],largada:[[-454,-673,377,11],[191,-776,651,-119]],alongado:[[-483,-739,193,8],[118,-844,426,-39]],arvore:[[-364,-928,196,9],[69,-888,483,-160]],costas:[[-367,-892,199,10],[71,-858,504,-152]],folgado:[[-352,-912,215,9],[70,-881,480,-157]],estrategista:[[-373,-897,187,9],[70,-898,410,-157]],maosdadas:[[-358,-920,208,9],[70,-887,470,-158]],encosta:[[-294,-917,275,9],[-136,-868,177,-88]],encostape:[[-312,-894,260,3],[-178,-843,178,-86]],encostasenta:[[-336,-779,271,13],[-112,-844,219,-20]],umamao:[[-310,-223,246,662],[121,-159,557,493]],encolhido:[[-300,-235,243,544],[104,-218,490,460]],barrafixa:[[-315,-434,274,447],[108,-421,466,273]]});
/* poses que cada aba ganhou, com o peso de cada uma */
const POSES_ABA={
  hoje:{abraca:.9,apoiado:.8,esparramado:.9,pensativo:.6,criancinha:.5,pernacruz:1.1,beirasolta:1,umpe:.9,olhabaixo:.8,brucosmao:1.1,esticado:.8,redinha:.9,bolinha:.5,cocoras:.4,encostasenta:1.1,maosdadas:.4,umamao:.9,encolhido:.8},
  treino:{costas:1.2,folgado:.9,estrategista:1,arvore:.5,umjoelho:.9,joelhos:.5,cocoras:.9,largada:.5,alongado:.9,barrafixa:1.2,encosta:1.1,encostape:1},
  corrida:{largada:1.3,alongado:1.1,umjoelho:.9,folgado:.9,encostape:.9,cocoras:.7,apoiado:.5},
  hist:{pensativo:1.1,estrategista:1.2,pernacruz:1,umpe:.8,brucosmao:1,redinha:.6,encosta:1,costas:.8,olhabaixo:.9,abraca:.5},
  fin:{estrategista:1.1,pensativo:1,costas:.9,maosdadas:1.1,apoiado:.7,encosta:.9,pernacruz:.9,umpe:.7},
  meta:{cocoras:1.1,umjoelho:1,joelhos:.9,pernacruz:.8,encostasenta:.9,encolhido:.7,folgado:.6,umamao:.7}
};
for(const[k,v]of Object.entries(POSES_ABA))if(JEITO[k])Object.assign(JEITO[k].poses,v);
const faseZ=()=>ready?evo().fase:2,NO_CHAO=["sentado","criancinha","brucos","brucosmao","esticado","quatro","espia","abraca","bolinha","esparramado","encostasenta","umpe","beira","pernacruz","olhabaixo","cocoras","joelhos","encolhido"];
/* bebê fica mais no chão; adulto larga as poses de criança */
self.posesAgora=()=>{
  if(zecaMode()==="sono")return{brucos:1,deitado:1,soneca:1.4,bolinha:1.2,esticado:.9,sentado:.4,espia:.3};
  const f=faseZ(),P={...jeitoAgora().poses};if(f===0){P.criancinha=1.5;for(const k in P)if(!NO_CHAO.includes(k))P[k]*=.75}else if(f===3){for(const k of["criancinha","quatro","bolinha"])if(P[k])P[k]*=.25}
  return P;
};
/* ---- muda com a idade: bebê engatinha bambo, criança corre, adulto pisa firme ---- */
const IDADE=[{quatro:true,ritmo:.7,bamba:3.4,tom:1.5},{ritmo:1.14,tom:1.2},{ritmo:1,tom:1},{quatro:false,ritmo:.82,tom:.76}];
self.idade=()=>IDADE[faseZ()];self.passoTom=()=>IDADE[faseZ()].tom;
Z("plof","Cair sentado","parado2",1900,{y:"0 -26 0 -6 0",sy:"1 1.05 .86 1.04 1",e:"grande grande manhoso feliz",m:"o o bico ri",t:"0 -20 26 -10 0"});
Z("chupadedo","Chupar o dedo","parado2",3000,{a:"- boca boca boca boca -",e:"normal meia meia manhoso normal",m:"bico",h:"0 5 5 7 0"});
Z("estufa","Estufar o peito","parado2",2600,{a:"- peito2 peito peito -",sy:"1 1.05 1.06 1.05 1",sx:"1 1.04 1.05 1.04 1",e:"normal serio confiante confiante normal",m:"torto",h:"0 -5 -6 -5 0"});
self.chegouAndando=d=>{const p=zecaVivo();if(!p||eating||calm())return;const f=faseZ();if(f===0&&Math.random()<.35){p.play("plof",{quiet:1});if(self.userTouched)sfx("manha",{volume:.4,cooldown:3})}};
const fazAlma=atividade;atividade=()=>{const p=zecaVivo(),d=Solto.poleiro,f=faseZ();if(p&&d&&!d.lat&&!d.fora&&!Solto.some&&zecaMode()!=="sono"&&Math.random()<.16&&(f===0||f===3)&&performance.now()>=(Solto.acorda||0))return p.play(f?"estufa":one(["chupadedo","plof"]),{quiet:1});fazAlma()};

/* ---- som que combina com a hora: calmo à noite, animado no treino ---- */
self.sonsAgora=()=>{
  const s=jeitoAgora().sons,m=nowMin(),bebe=faseZ()===0?["manha"]:[];if(!ready)return s;
  if(session()||gps()?.on||tread())return[...s,"wahoo","chama","ordem"];
  if(pref("volauto")!=="0"){if(m>=bedMin()-60||m<300)return["ronrom","hmm","manha","bocejo"];if(m<450)return["bocejo","manha","curioso",...bebe];if(m>=bedMin()-150)return["hmm","manha","curioso",...bebe]}
  return[...s,...bebe];
};
self.horaVoz=()=>{if(!ready||pref("volauto")==="0")return{alt:1,ritmo:1};const m=nowMin();return session()||gps()?.on||tread()?{alt:1.05,ritmo:.86}:m>=bedMin()-60||m<300?{alt:.9,ritmo:1.32}:m>=bedMin()-150||m<450?{alt:.95,ritmo:1.14}:{alt:1,ritmo:1}};

/* ---- rosto: cada sobrancelha sozinha, bochecha que sobe e enche, boca com mais formas ---- */
Object.assign(EYES,{
  meia:s=>`${ball()}<path d="M-54,-66H54V-14Q0,-2 -54,-14Z" fill="var(--pele,#ffcf8b)"/><path d="M-36,-13Q0,-3 36,-13" fill="none" stroke="#5a3a22" stroke-width="9" stroke-linecap="round"/>`,
  manhoso:s=>`${ball(37,52)}<circle cx="-11" cy="20" r="9" fill="#fff"/><circle cx="12" cy="26" r="5" fill="#fff"/>`,
  confiante:s=>`${ball(30,40)}<path d="M-56,-64H56V-22Q0,-10 -56,-22Z" fill="var(--pele,#ffcf8b)"/><path d="M-36,-20Q0,-11 36,-20" fill="none" stroke="#5a3a22" stroke-width="10" stroke-linecap="round"/>`,
  aperta:s=>eye(s>0?"M30,-22L-24,0L30,22":"M-30,-22L24,0L-30,22",14)
});
Object.assign(MOUTHS,{
  torto:'<path d="M-44,8Q-4,26 34,2Q52,-10 54,-26" fill="none" stroke="#8a2f12" stroke-width="13" stroke-linecap="round"/><path d="M42,-32Q58,-34 66,-20" fill="none" stroke="#8a2f12" stroke-width="8" stroke-linecap="round" opacity=".55"/>',
  sopro:'<ellipse rx="15" ry="18" fill="#8a2f12"/><path d="M-26,-16Q-34,0 -26,16M26,-16Q34,0 26,16" fill="none" stroke="#8a2f12" stroke-width="7" stroke-linecap="round" opacity=".5"/>',
  bico:'<ellipse rx="26" ry="19" fill="#d9785a"/><path d="M-18,0Q0,7 18,0" fill="none" stroke="#8a2f12" stroke-width="7" stroke-linecap="round"/>',
  treme:'<path d="M-58,4L-40,-10L-22,8L-4,-10L14,8L32,-10L50,6" fill="none" stroke="#8a2f12" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>',
  uau:'<path d="M-46,-14C-46,-44 46,-44 46,-14C46,40 24,62 0,62C-24,62 -46,40 -46,-14Z" fill="#8a2f12"/><path d="M-26,40Q0,14 26,40Q14,58 0,58Q-14,58 -26,40Z" fill="#ff7b8f"/>',
  azeda:'<path d="M-22,-14Q0,-24 22,-14Q30,0 22,14Q0,24 -22,14Q-30,0 -22,-14Z" fill="#d9785a"/><path d="M-10,-12V12M4,-14V13M-20,0H20" stroke="#8a2f12" stroke-width="5" stroke-linecap="round"/>'
});
/* o que cada olhar pede das sobrancelhas: [esquerda sobe, gira, direita sobe, gira, quanto aparece]. Girar positivo = ponta de dentro para baixo */
const TESTA={normal:[0,0,0,0,0],grande:[-26,-5,-26,-5,1],feliz:[-13,-4,-13,-4,.8],fecha:[4,-3,4,-3,.5],brilho:[-16,-12,-16,-12,.9],manhoso:[-8,-20,-8,-20,1],triste:[2,-18,2,-18,1],choro:[2,-22,2,-22,1],bravo:[14,20,14,20,1],serio:[12,11,12,11,1],desconfia:[12,10,-24,-8,1],confiante:[8,8,-20,-6,1],estrela:[-24,-6,-24,-6,1],coracao:[-15,-8,-15,-8,.8],pisca:[-18,-6,10,2,1],tonto:[-16,-14,10,12,1],xis:[12,16,12,16,1],aperta:[14,18,14,18,1],sono:[2,-8,2,-8,.5],meia:[4,-5,4,-5,.6],dinheiro:[-24,-4,-24,-4,1]};
/* bochecha: [sobe, enche, cora] */
const BOCH={ri:[1,.25,.35],dentes:[1,.2,.2],lingua:[.8,.15,.3],sorrisinho:[.45,.1,.15],aberta:[.3,0,.1],torto:[.5,.05,0],mastiga:[.3,1,.15],bico:[0,.5,.3],sopro:[0,1,.1],azeda:[.2,.6,0],beijo:[0,.4,.4],uau:[0,0,0],treme:[0,0,0]};
self.sobrancelha=(html,c)=>{
  const d=(html||BROW.fina).match(/ d="([^"]+)"/)[1].split(/(?=M)/),w=(html||'width="14"').match(/width="([\d.]+)"/)[1],lado=e=>d.filter(q=>(parseFloat(q.slice(1))<0)===(e<0)).join("");
  return`<g fill="none" stroke="${html?c:"var(--pelo2,#7d5531)"}" stroke-width="${w}" stroke-linecap="round" data-p="${html?1:0}"><path d="${lado(-1)}"/><path d="${lado(1)}"/></g>`;
};
Puppet.prototype.rosto=function(e,m,t,z,H){
  const q=this.q,S=this.sp;let g=q.brow.firstElementChild;if(!g||g.children.length!==2||!g.dataset.p){q.brow.innerHTML=self.sobrancelha(null);g=q.brow.firstElementChild}
  if(!q.boch){const n=document.createElementNS(ZSVG,"g");n.innerHTML='<g opacity="0"><ellipse rx="44" ry="37" fill="var(--pele,#ffcf8b)"/><ellipse rx="24" ry="17" cy="4" fill="#ff8f7a" opacity="0"/><path d="M-14,37Q42,36 45,-8" fill="none" stroke="#a86830" stroke-width="7" stroke-linecap="round" opacity=".5"/></g>'.repeat(2)+'<path d="M-122,6Q-96,-16 -64,-6" fill="none" stroke="#a86830" stroke-width="8" stroke-linecap="round" opacity="0"/><path d="M122,6Q96,-16 64,-6" fill="none" stroke="#a86830" stroke-width="8" stroke-linecap="round" opacity="0"/>';q.look.after(n);q.boch=n}
  const T=TESTA[e]||TESTA.normal,B=BOCH[m]||[/feliz/.test(e)?.6:0,0,0],fala=this.talk?1:0,s=t/1000;
  /* de vez em quando, parado, uma sobrancelha levanta sozinha */
  if(!z&&!H&&this.live&&t>(this.testaEm||0)){this.testaEm=t+3800+Math.random()*5200;this.testaV=Math.random()<.6?[one([-15,-10,7]),one([0,-14,-9])]:[0,0];this.testaAte=t+900+Math.random()*900}
  const mic=!z&&!H&&this.testaV&&t<this.testaAte?this.testaV:[0,0],pula=fala*-5*Math.abs(Math.sin(s*7)),alvo=[T[0]+mic[0]+pula,T[1],T[2]+mic[1]+pula,T[3],Math.max(T[4],mic[0]||mic[1]?.8:0,fala*.55),...B],f=this.rst??=alvo.slice(),dt=Math.min(80,t-(this.rt||t)),k=this.live&&!calm()?1-Math.exp(-dt/85):1;this.rt=t;
  for(let i=0;i<alvo.length;i++)f[i]+=(alvo[i]-f[i])*k;
  const own=g.dataset.p==="1",some=/bravo|triste|choro|serio/.test(e)&&!(own&&e==="serio"),L=[g.children[0],g.children[1]],base=[S.lx.v*.6,S.ly.v*.5];
  this.set(q.brow,"opacity",some?"0":own?"1":Math.min(1,f[4]).toFixed(2));
  for(const i of[0,1])this.set(L[i],"transform",`translate(${n1(base[0])} ${n1(base[1]+f[i*2])}) rotate(${n1(f[i*2+1]*(i?-1:1))} ${i?78:-78} -138)`);
  const mast=m==="mastiga";for(const i of[0,1]){const n=q.boch.children[i],enche=mast?Math.max(0,.55+.6*Math.sin(s*9+(i?Math.PI:0))):1,v=f[6]*enche;this.set(n,"opacity",clamp((v-.28)*2.2,0,1).toFixed(2));this.set(n,"transform",`translate(${(i?1:-1)*(104+14*v)} ${n1(52-12*f[5])}) scale(${(i?1:-1)*(.72+.4*v).toFixed(2)} ${(.72+.4*v).toFixed(2)})`);this.set(n.children[1],"opacity",Math.min(1,f[7]*1.6).toFixed(2));const r=q.boch.children[i+2];this.set(r,"opacity",(Math.max(0,f[5]-.2)*.6).toFixed(2));this.set(r,"transform",`translate(0 ${n1(14-10*f[5])})`)}
};

/* ---- cada comida tem a sua reação: [nome, animação, falas, [o que faz depois, fala]] ---- */
Z("r_assopra","Assoprar o prato quente","comer",3400,{a:"- frente2 frente2 frente2 boca boca2 -",e:"normal fecha fecha grande fecha feliz",m:"sorriso sopro sopro sopro aberta mastiga ri",hx:"0 -10 -14 -10 0 0",h:"0 6 8 6 0 0",p:"FOOD frente some",f:"💨"});
Z("r_gelou","Tremer de frio","comer",2600,{a:"- peito peito2 peito peito2 -",b:"- meio meio meio meio -",x:"0 -6 6 -6 6 -6 6 -6 6 0",e:"aperta aperta grande feliz",m:"treme treme treme sorrisinho",f:"❄️🥶"});
Z("r_dedos","Lamber os dedos","comer",3000,{a:"- boca boca frente2 boca2 boca -",e:"feliz meia fecha meia estrela",m:"lingua lingua sorrisinho lingua lingua ri",h:"0 -5 4 -3 5 0",k:1});
Z("r_ardeu","Soltar fogo","comer",2900,{a:"- queixo frente2 frente frente2 frente -",e:"grande grande xis tonto grande",m:"o uau lingua lingua uau lingua",x:"0 0 -6 6 -6 6 0",k:1,f:"🔥💦"});
Z("r_azedo","Fazer bico de azedo","comer",2500,{a:"- boca boca frente queixo -",e:"normal aperta aperta aperta grande feliz",m:"aberta azeda azeda azeda bico ri",h:"0 -8 10 -9 7 0",sy:"1 1 .95 .96 1.03 1",p:"FOOD mao some"});
Z("r_fio","Puxar o macarrão","comer",2900,{a:"- frente2 boca boca2 boca -",e:"normal aperta grande fecha feliz",m:"aberta bico bico mastiga mastiga ri",hy:"0 6 -10 -14 0 0",p:"FOOD frente some + 🥢 mao"});
Z("r_ovo","Quebrar o ovo na testa","comer",2700,{a:"- alto testa testa boca boca2 -",e:"normal aperta grande feliz feliz",m:"sorrisinho dentes o mastiga mastiga ri",hy:"0 -8 14 0 0 0",p:"🥚 mao some"});
Z("r_croc","Mastigar fazendo barulho","comer",2300,{a:"- boca boca boca2 -",e:"normal feliz feliz meia",m:"dentes mastiga dentes mastiga dentes ri",r:"0 -2 2 -2 2 0",p:"FOOD mao some",f:"✨"});
Z("r_forca","Ficar forte na hora","comer",2700,{a:"- boca boca forte forte2 forte -",b:"- - - esq2 esq esq2 -",e:"fecha fecha serio confiante estrela",m:"o o lingua dentes dentes ri",p:"FOOD mao some",f:"💪"});
Z("r_mel","Derreter de doce","comer",2700,{a:"- boca boca2 peito peito2 -",e:"brilho coracao coracao meia coracao",m:"aberta mastiga lingua sorrisinho ri",r:"0 0 -5 5 -5 0",k:1,p:"FOOD mao some",f:"💕"});
Z("r_cheio","Soltar um suspiro de barriga cheia","comer",2700,{a:"- barriga barriga2 barriga barriga2 -",e:"meia fecha meia fecha feliz",m:"sorrisinho sopro sopro sorrisinho",sx:"1 1.08 1.08 1.06 1",f:"💨"});
const REACOES=[
  ["ardeu",/pimenta|apimentad|\btaco|nacho|curry|wasabi|jalape|malagueta|chili/,"r_ardeu",["Tá pegando fogo! Água, água!","Ui! {x} arde, hein?"],["beber","Ufa… apagou o incêndio."]],
  ["fio",/macarr|espaguete|talharim|yakisoba|lamen|miojo|penne|nhoque|lasanha|udon/,"r_fio",["Schluuurp! Puxa o fio!","{x}: esse eu puxo até o fim."],["r_dedos","Sobrou molho no bigode?"]],
  ["frio",/sorvete|acai|picole|sacole|gelad|milk ?shake|raspadinha|smoothie|frozen|geladinho/,"c_gelado",["Brrr! Gelou até o rabo.","{x} geladinho!"],["r_gelou","T-t-tá muito gelado!"]],
  ["quente",/sopa|caldo|canja|feijoada|\bcha\b|cafe|cappuccino|chocolate quente|mingau|ensopado|fondue|caldinho/,"r_assopra",["Fffuu… tá pelando!","Assopra primeiro. Fffuu!"],["c_cafe","Agora sim, quentinho."]],
  ["churrasco",/churrasc|picanha|costela|linguica|espet|maminha|fraldinha|alcatra|cupim|asa de|asinha|frango assado|bacon|torresmo/,"c_carne",["Cheiro de churrasco! Vem!","{x} no ponto, que beleza."],["r_dedos","Lambi todos os dedos."]],
  ["azedo",/limao|limonada|maracuja|tamarindo|acerola|abacaxi|kiwi|vinagre|picles/,"r_azedo",["Uuui, azedou!","{x} dá até arrepio."],["careta","Meu olho até fechou."]],
  ["ovo",/\bovos?\b|omelete|gemada/,"r_ovo",["Crec! Quebrei na testa.","Ovo é força."],["r_forca","Sinta o músculo!"]],
  ["forca",/whey|shake|vitamina de|creatina|iogurte proteico|barra de proteina|hipercalor/,"r_forca",["Virei tudo num gole!","{x}: combustível de monstro."],["musculo","Olha o tamanho disso!"]],
  ["croc",/torrada|pipoca|biscoito|bolacha|castanha|amendoim|batata chips|granola|\bnoz|nozes|cereal|crocante|salgadinho|amendoa/,"r_croc",["Croc, croc, croc!","{x} faz barulho bom."],["sorrisao","Ficou farelo no pelo todo."]],
  ["doce",/chocolate|brigadeiro|bolo|pudim|doce|\bmel\b|bombom|churros|sonho|torta|cookie|brownie|beijinho|leite condensado|nutella/,"r_mel",["Ai, que coisa boa…","{x}! Meu coração derreteu."],["r_dedos","Só mais uma lambidinha."]],
  ["prato",/marmita|arroz|feijao|prato feito|strogonoff|estrogonofe|escondidinho|virado|baiao/,"c_prato",["Comida de verdade!","{x} de casa é outra coisa."],["r_cheio","Que barriga feliz."]]
];
self.reacao=n=>{const t=norm(n||"");const r=REACOES.find(q=>q[1].test(t));return r?[r[0],r[2],r[3],r[4]]:null};

/* ---- troca de aba: ele corre no sentido da tela e pula para o lugar novo ---- */
let levado=null;const correPose=()=>IDADE[faseZ()].quatro?"quatro":"empe";
self.arrastaZeca=(k,w)=>{
  const p=zecaVivo();if(!p||calm()||Solto.some||Solto.leva||eating||!ready)return;
  if(!levado){if(!aVista()&&!(Solto.casa&&Solto.y-scrollY>70&&Solto.y-scrollY<navTopo()))return;levado={x:Solto.x};Solto.run=null;Solto.poleiro=null;$("zfala").hidden=true;$("zeca").classList.add("fora");p.now&&p.finish();p.hold_=null;p.aim(null);p.postura(correPose());Solto.r=0}
  p.lado=k<0?-1:1;p.passo=-Math.abs(k)/62;Solto.x=clamp(levado.x-k*.3,36,innerWidth-36);poe();
};
self.soltaZeca=go=>{if(!levado)return;levado=null;if(!go){const p=zecaVivo();if(p)p.passo=null;setTimeout(()=>{if(!Solto.poleiro&&!Solto.run)vai(escolhe(),"ja")},230)}};
self.pulaAba=(dir,sy)=>{
  const p=zecaVivo(),y0=Solto.y-sy;if(!p||calm()||document.hidden||Solto.some||Solto.leva||y0<70||y0>navTopo()+6||Solto.x<0||Solto.x>innerWidth||outro())return false;
  const vez={aba:1};Solto.run=null;Solto.poleiro=vez;Solto.casa=false;$("cipo").style.display="none";p.now&&p.finish();p.hold_=null;p.aim(null);p.lado=dir>0?-1:1;p.postura(correPose());p.passo=0;$("zeca").classList.add("fora");
  const x0=Solto.x,s0=Solto.s,s1=Math.min(s0,.62),x1=clamp(x0+dir*innerWidth*.34,44,innerWidth-44),y=y0+scrollY,n=Math.max(.6,Math.abs(x1-x0)/70);self.somMov?.("pulo");
  anda(clamp(Math.abs(x1-x0)*2.6,240,460),u=>{Solto.x=x0+(x1-x0)*u;Solto.s=s0+(s1-s0)*u;Solto.y=y-26*Math.abs(Math.sin(u*Math.PI*2));Solto.r=dir*4;p.passo=-u*n},()=>{
    p.passo=null;Solto.r=0;if(Solto.poleiro!==vez)return;const d=escolhe(),certo=!d.lat&&!d.fora;Solto.poleiro=null;vai(d,certo?"ja":"entra");if(certo){const q=Solto.poleiro;setTimeout(()=>{if(Solto.poleiro===q&&!eating&&!p.now)atividade()},1500)}});
  return true;
};

/* ---- lembra das datas: treinos redondos, tempo de app e aniversário ---- */
const MARCOS_T=[10,25,50,100,150,200,250,300,400,500,750,1000];
const diaUm=()=>{const l=[tr().logs[0]?.d,tr().runs[0]?.d,xt().evoD0];for(const[k,d]of Object.entries(data))if(/^\d{4}-\d\d-\d\d$/.test(k)&&d.items?.length)l.push(k);return l.filter(Boolean).sort()[0]||todayK()};
const tempoApp=(a,b)=>{const[x,y]=[a,b].map(k=>k.split("-").map(Number)),m=(y[0]-x[0])*12+y[1]-x[1],ult=new Date(y[0],y[1],0).getDate();return y[2]===Math.min(x[2],ult)?m:0};
function marcoDe(k=todayK()){
  const L=tr().logs.filter(l=>l.d<=k),n=L.length,h=L.filter(l=>l.d===k).length,t=MARCOS_T.find(q=>n>=q&&n-h<q);if(t)return{id:"treino"+t,extra:"festa",say:`${t} treinos! Eu contei cada um com você. 🏆`,anim:"trofeu",t:`${t}º treino`};
  const R=tr().runs.filter(r=>r.d<=k),km=R.reduce((s,r)=>s+num(r.m),0)/1000,kh=R.filter(r=>r.d===k).reduce((s,r)=>s+num(r.m),0)/1000,c=[50,100,250,500,1000].find(q=>km>=q&&km-kh<q);if(c)return{id:"km"+c,extra:"festa",say:`${c} km corridos no total! 👟`,anim:"chegada",t:`${c} km corridos`};
  const m=tempoApp(diaUm(),k);if(m>0&&(m%12===0||m===1||m===6)){const tx=m%12===0?`${m/12} ${m===12?"ano":"anos"}`:m===1?"1 mês":"6 meses";return{id:"app"+m,extra:"bolo",say:`Hoje faz ${tx} que a gente está junto! 🎂`,anim:"parabens",t:`${tx} de app`}}
  return null;
}
const festaAlma=party_;party_=(k=todayK())=>{const f=festaAlma(k);if(f?.id==="niver"||!ready)return f;return marcoDe(k)||f};
function dataVe(){if(!ready||session()||gps()?.on||tread()||document.hidden||$("dlg").open||$("party"))return;const f=marcoDe();if(!f||pref("data")===f.id+todayK())return;pref("data",f.id+todayK());setTimeout(()=>{if(!$("party")){act(f.say,"festa",f.anim);wear()}},1600)}
const topicsAlma=topics;topics=s=>{const t=topicsAlma(s),n=tr().logs.length,a=MARCOS_T.find(q=>q>n),f=a-n;if(a>=25&&f<=3)t.push({id:"marco",peso:44,say:[f===1?`O próximo treino é o de número ${a}!`:`Faltam ${f} treinos para o de número ${a}.`]});
  const v=xt().niver;if(v){const h=new Date(todayK()+"T12:00:00"),d=new Date(h.getFullYear()+"-"+v+"T12:00:00");if(d<h)d.setFullYear(d.getFullYear()+1);const q=Math.round((d-h)/864e5);if(q>0&&q<=7)t.push({id:"niver",peso:48,say:[q===1?"Amanhã é seu aniversário! Já separei a cartola.":`Faltam ${q} dias para o seu aniversário!`]})}return t};

/* ---- álbum do crescimento: um retrato de cada fase, com a data ---- */
const FOTOS=[["Nasceu",0,"criancinha","brilho","sorrisinho"],["Primeiro treino",1/150,"abraca","grande","ri"],["Virou criança",.12,"sentado","feliz","dentes"],["Um metro",.253,"apoiado","normal","ri"],["Virou jovem",.38,"pensativo","confiante","torto"],["Um metro e meio",.637,"folgado","pisca","sorrisinho"],["Virou adulto",.75,"estrategista","serio","sorrisinho"],["1,93 m",1,"mostra","estrela","dentes"]];
function albumDe(){
  const t=tr(),h=todayK(),e=evo(),N=Math.max(0,Math.round(diaN(h)-diaN(e.ini)));
  return FOTOS.map(([n,g,pose,o,m])=>{const f={n,g,pose,o,m,cm:Math.round(EVO.min+(EVO.max-EVO.min)*g**.85)};if(g&&e.g<g-1e-9)return{...f,falta:Math.max(1,Math.ceil(g*EVO.fim-e.n))};let a=0,b=N;if(g)while(a<b){const c=(a+b)>>1;evoDe(t.logs,t.runs,maisDia(e.ini,c),xt().evoD0).g>=g-1e-9?b=c:a=c+1}const d=maisDia(e.ini,g?a:0),q=evoDe(t.logs,t.runs,d,xt().evoD0);return{...f,d,m_:q.m,f_:q.f}});
}
const dataTxt=k=>new Date(k+"T12:00:00").toLocaleDateString("pt-BR",{day:"numeric",month:"short",year:"numeric"}).replace(/\./g,"").replace(/ de /g," ");
function albumBox(){
  const o=folha("album_","Álbum do Zeca"),c=el("div","albG"),L=albumDe();o.append(c);
  for(const f of L){const x=el("div","foto"+(f.falta?" falta":"")),j=el("div","janela"),s=figEvo([f.g,f.m_||0,f.f_||0],132),p=s.querySelector(".pet").puppet;p.pose0=f.pose;p.cara={e:f.falta?"normal":f.o,m:f.falta?"sorriso":f.m};j.append(s);x.append(j,el("b",null,esc(f.n)),el("small",null,f.falta?`faltam ${f.falta} ${f.falta===1?"treino":"treinos"}`:`${dataTxt(f.d)} · ${alturaTxt(f.cm)}`));c.append(x);f.p=p}
  wear();/* no retrato ele aparece como era, sem a roupa de hoje */
  for(const{p}of L){p.on=false;for(const k of["hat","face","neck","shirt","jface","jneck"])p.q[k]?.replaceChildren();p.camisa=null;for(let i=0;i<3;i++){p.ct=0;p.tn=0;p.draw(performance.now())}}
  const D=datasNossas();if(D.length){const k=el("div","card albD","<h2>📅 Datas nossas</h2>");for(const[d,t,falta]of D)k.append(el("div","item"+(falta?" falta":""),`<div class="t">${esc(t)}<small>${falta||dataTxt(d)}</small></div>`));o.append(k)}
}
function datasNossas(){
  const t=tr(),L=[],a=diaUm(),p=(d,x)=>d&&L.push([d,x]);p(a,"Nosso primeiro dia");p(t.logs[0]?.d,"Primeiro treino");p(t.runs.find(r=>num(r.m)>=500)?.d,"Primeira corrida");p(t.runs.find(r=>num(r.m)>=5000)?.d,"Primeiros 5 km");for(const n of MARCOS_T)p(t.logs[n-1]?.d,`${n}º treino`);
  const h=todayK(),[y,m,d]=a.split("-").map(Number);for(const q of[1,6,12,24,36]){const u=new Date(y,m-1+q+1,0).getDate(),k=iso(new Date(y,m-1+q,Math.min(d,u),12));if(k<=h)p(k,q<12?q===1?"1 mês de app":"6 meses de app":`${q/12} ${q===12?"ano":"anos"} de app`)}
  L.sort((x,z)=>x[0]<z[0]?1:-1);const n=t.logs.length,pr=MARCOS_T.find(q=>q>n);if(pr)L.unshift(["",`${pr}º treino`,`faltam ${pr-n}`]);return L.slice(0,14);
}
const evoAlma=evoCard;evoCard=()=>{evoAlma();const b=$("evoBox");if(b?.firstChild&&!b.querySelector(".albB")){const k=button("📸 Álbum do crescimento",albumBox,"albB");b.append(k)}};
const renderAlma=self.renderIdeias;self.renderIdeias=()=>{renderAlma();dataVe()};
(()=>{const css=document.createElement("style");css.textContent=`
#album_{justify-content:flex-start;overflow:auto;gap:14px}.albG{display:grid;grid-template-columns:1fr 1fr;gap:16px 12px;width:100%;max-width:480px}
.foto{background:#fffdf6;color:#26322b;border-radius:6px;padding:9px 9px 13px;box-shadow:0 6px 18px #0006;text-align:center;min-width:0}.foto:nth-child(4n+1){transform:rotate(-1.6deg)}.foto:nth-child(4n+2){transform:rotate(1.2deg)}.foto:nth-child(4n+3){transform:rotate(1.7deg)}.foto:nth-child(4n){transform:rotate(-1deg)}
.janela{height:158px;display:grid;align-items:end;justify-items:center;border-radius:3px;overflow:hidden;margin-bottom:9px;background:linear-gradient(#bfe8f5,#f1f9e8 72%,#a8d08d 72%)}.foto:nth-child(3n+2) .janela{background:linear-gradient(#ffd9b0,#fff1d9 72%,#d9b98a 72%)}.foto:nth-child(3n) .janela{background:linear-gradient(#cfd5ff,#f0eaff 72%,#9fb08f 72%)}
.foto b{display:block;font-size:16px;line-height:1.2}.foto small{display:block;font-size:14px;color:#56645b;margin-top:2px}.foto.falta .janela{background:#dcdfd8}.foto.falta .stage{filter:brightness(0);opacity:.22}.foto.falta b{color:#6b776f}
.albB{width:100%;margin-top:10px}.albD{width:100%;max-width:480px;text-align:left}.albD .falta{opacity:.7}
`;document.head.append(css)})();
if(ready){dataVe();evoCard()}
