/* ---------- mais vida no Zeca: escala, mexe na tela, acompanha a rolagem, tem hora para tudo e nunca festeja igual ---------- */
/* ---- sons: mais baixo à noite, mais alto no treino ---- */
self.volAgora=()=>{if(pref("volauto")==="0"||!ready)return 1;const m=nowMin();if(session()||gps()?.on||tread())return 1.35;return m>=bedMin()-60||m<390?.45:m>=bedMin()-150?.7:1};
let passoMeio=null,passoEm=0;
/* cada pé que encosta faz um passinho */
self.passinho=()=>{const p=zecaVivo();if(p?.passo==null){passoMeio=null;return}const n=Math.floor(p.passo*2),t=performance.now();if(n!==passoMeio&&passoMeio!=null&&t-passoEm>95&&self.userTouched&&!Solto.some){passoEm=t;VOZ.efeito(p.pose0==="quatro"?"mao":"passo")}passoMeio=n};
self.somMov=n=>{if(!self.userTouched||Solto.some)return;if(n==="pulo")sfx("whoosh",{volume:.16,cooldown:.3});else if(n==="cipo")sfx("swing",{volume:.3});else VOZ.efeito(n);if(n==="queda"&&Math.random()<.5)setTimeout(()=>sfx("resmunga",{volume:.4}),160)};
JEITO.corrida.sons.push("wahoo");JEITO.hoje.sons.push("wahoo");JEITO.treino.sons.push("resmunga");JEITO.meta.sons.push("resmunga");

/* ---- escala a lateral do cartão, escorrega no meio e sobe de novo ---- */
self.escalar=d=>{
  const p=zecaVivo(),alto=Solto.y-d.y;if(!p||!d.el||d.casa||calm()||alto<110||Math.random()<.45)return false;
  const r=d.el.getBoundingClientRect(),l=d.x>innerWidth/2?1:-1,k=zUn(d.s),x1=l>0?Math.min(innerWidth-k*200,r.right-k*60):Math.max(k*200,r.left+k*60),H=clamp(alto,90,230),y1=d.y+H,x0=Solto.x,y0=Solto.y,s0=Solto.s,meu=()=>Solto.poleiro===d;
  p.now&&p.finish();p.postura("empe");p.lado=l;self.somMov("pulo");
  anda(clamp(Math.hypot(x1-x0,y1-y0)*1.1,260,620),u=>{Solto.x=x0+(x1-x0)*u;Solto.y=y0+(y1-y0)*u-50*4*u*(1-u);Solto.s=s0+(d.s-s0)*u;Solto.r=0},()=>{
    if(!meu())return;let caiu=false;p.passo=0;
    anda(900+H*6,u=>{
      /* sobe até 60%, desce um pouco e termina */
      const f=u<.5?easeIO(u/.5)*.62:u<.62?.62-.24*((u-.5)/.12)**2:.38+.62*easeIO((u-.62)/.38),escorrega=u>=.5&&u<.62;
      if(escorrega&&!caiu){caiu=true;if(self.userTouched)sfx("ai",{volume:.5});p.kick("t",220)}
      const w=Math.sin(f*H/11);p.passo=escorrega?p.passo:-f*H/46;pose(p,{a:[700,430+(escorrega?-20:70*w)],b:[220,430-(escorrega?20:70*w)],e:escorrega?"grande":"serio",m:escorrega?"o":"reta"});
      Solto.x=x1;Solto.y=y1-H*f;Solto.r=(escorrega?7:3*w)*l},()=>{p.passo=null;if(meu())pula(d)});
  });return true;
};
/* ---- pendura pelo rabo, de cabeça para baixo ---- */
CORPOS.rabo={u:[10,-150],g:0,q:[500,756],p1:[610,890,24],p2:[430,880,10],j1:-1,j2:1,a:[720,470],b:[190,450],t:[-60,-60,176],k:.86,v:0,m:.96};CAIXA.rabo=CAIXA.empe;
function penduraRabo(){
  const p=zecaVivo();if(!p||calm()||Solto.casa||eating||Solto.run)return false;const s=.4,k=zUn(s),L=640*k,l=tapados(),fim=navTopo();let bom=null;
  for(const c of viewNow().querySelectorAll(".card,.fold")){if(!c.offsetParent)continue;const r=c.getBoundingClientRect();if(r.bottom<90||r.bottom+1500*k>fim)continue;for(const f of[.14,.5,.72,.88]){const x=r.left+r.width*f,g=custo(l,[{left:x-240*k,right:x+240*k,top:r.bottom,bottom:r.bottom+1450*k}]);if(g<.3&&(!bom||g<bom.g))bom={g,x,y:r.bottom+scrollY-4,el:c}}}
  if(!bom)return false;
  const d={...bom,s,rabo:true,pose:"rabo",lado:1,casa:false};Solto.poleiro=d;Solto.mexeu=performance.now();const x0=Solto.x,y0=Solto.y,s0=Solto.s,meu=()=>Solto.poleiro===d;p.now&&p.finish();self.somMov("pulo");p.postura("rabo");
  anda(620,u=>{const e=easeIO(u);Solto.x=x0+(bom.x-x0)*e;Solto.y=y0+(bom.y+L-y0)*e-40*4*u*(1-u);Solto.s=s0+(s-s0)*e;Solto.r=180*e},()=>{
    if(!meu())return;if(self.userTouched)sfx("riso",{volume:.45});pose(p,{a:[720,470],b:[190,450],e:"feliz",m:"ri"});
    anda(3600,u=>{const a=Math.sin(u*Math.PI*5)*.3*(1-u*.55);Solto.x=bom.x+Math.sin(a)*L;Solto.y=bom.y+Math.cos(a)*L;Solto.r=180-a*57.3},()=>{p.hold_=null;Solto.r=0;if(meu()){Solto.poleiro=null;vai(escolhe(),"ja")}});
  });return true;
}
/* ---- mexe nas coisas da tela ---- */
Z("sacode","Pular em cima do cartão","truque",1300,{y:"0 -70 0 -70 0 -60 0",sy:"1 1.05 .9 1.05 .9 1.04 1",a:"- alto forte alto forte alto -",b:"- esq esq3 esq esq3 esq -",e:"feliz",m:"ri"});
Z("empurra","Empurrar","truque",1500,{a:"- frente frente frente -",b:"- meio meio meio -",e:"bravo",m:"dentes",r:"0 -9 -10 -9 0"});
Z("segura","Segurar o número","comer",1900,{a:"- alto3 alto3 alto3 -",b:"- esq3 esq3 esq3 -",e:"grande estrela feliz",m:"o ri",y:"0 0 -24 0 0"});
function sacodeCartao(){
  const d=Solto.poleiro,p=zecaVivo();if(!d?.el||d.casa||!p||p.now||calm()||!d.el.matches(".card,.fold,.plan"))return false;p.play("sacode",{quiet:1});
  [433,866,1300].forEach(t=>setTimeout(()=>{if(Solto.poleiro!==d||!d.el.isConnected)return;self.somMov("pouso");d.el.animate([{transform:"none"},{transform:"translateY(5px) rotate(.35deg)"},{transform:"translateY(-2px) rotate(-.2deg)"},{transform:"none"}],{duration:260,easing:"ease-out"})},t));return true;
}
/* o número que subiu fica nas mãos dele um instante */
function numeroNaMao(txt,cor){
  const p=zecaVivo();if(!p||!aVista()||calm()||document.hidden)return;$("znum")?.remove();p.play("segura",{quiet:1});const n=el("div","",txt);n.id="znum";n.style.setProperty("--c",cor||"var(--brand)");$("solto").append(n);const k=zUn(Solto.s),w=n.offsetWidth,x=clamp(Solto.x-w/2-20*k,6,innerWidth-w-6),y=Solto.y-(900+(p.pose0==="sentado"?0:20))*k-n.offsetHeight*.5;
  n.animate([{transform:`translate(${x}px,${y+90}px) scale(.3)`,opacity:0},{transform:`translate(${x}px,${y-10}px) scale(1.12)`,opacity:1,offset:.18},{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:.28},{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:.82},{transform:`translate(${x}px,${y-30}px) scale(.8)`,opacity:0}],{duration:1900,fill:"both"}).onfinish=()=>n.remove();
}
/* a barra da água só enche porque ele empurra */
function empurraAgua(de,ate){
  const bar=document.querySelector("#water .bar"),i=bar?.firstElementChild,p=zecaVivo();if(!bar||!p||calm()||document.hidden||tabNow()||de===ate||Solto.leva)return 0;const r=bar.getBoundingClientRect(),s=.36;if(r.top<150||r.bottom>navTopo()-10)return 0;
  const g=goals().w,a=clamp(de/g,0,1),b=clamp(ate/g,0,1),fica=i.style.width,k=zUn(s),X=f=>clamp(r.left+r.width*f+150*k,30,innerWidth-30),y=r.top+scrollY+2,x0=Solto.x,y0=Solto.y,s0=Solto.s,d={el:null,agua:true,x:X(a),y,s,pose:"empe",lado:-1};if(b-a<.005)return 0;
  Solto.poleiro=d;Solto.casa=false;$("zeca").classList.add("fora");p.now&&p.finish();p.postura("empe");p.lado=X(a)>x0?-1:1;i.style.transition="none";i.style.width=a*100+"%";
  const volta=()=>{i.style.transition="";i.style.width=fica;p.passo=null;p.hold_=null;if(Solto.poleiro===d){Solto.poleiro=null;vai(escolhe(),"ja")}};
  self.somMov("pulo");anda(520,u=>{Solto.x=x0+(X(a)-x0)*u;Solto.y=y0+(y-y0)*u-70*4*u*(1-u);Solto.s=s0+(s-s0)*u;Solto.r=0},()=>{
    if(Solto.poleiro!==d||!i.isConnected)return volta();self.somMov("pouso");p.lado=-1;p.passo=0;pose(p,{a:HAND.frente,b:HAND.meio,e:"bravo",m:"dentes"});
    anda(1100,u=>{const f=a+(b-a)*easeIO(u);i.style.width=f*100+"%";Solto.x=X(f);Solto.y=y;p.passo=-(f-a)*r.width/(260*k)-u},volta)});return 1900;
}
const comeVivaz=petEats;petEats=items=>{const pr=Math.round(items.reduce((s,i)=>s+i.p,0)),kc=Math.round(items.reduce((s,i)=>s+i.k,0)),h=total(day(todayK()),"p"),g=goals().p;comeVivaz(items);if(kc>0)serve([{then:()=>tabNow()===0&&numeroNaMao(pr>=8?`+${pr} g de proteína`:`+${kc} kcal`,pr>=8?"var(--leaf)":"var(--brand)"),ms:1950}]);if(g&&h>=g&&h-pr<g)serve([{then:()=>festeja("prot","Proteína do dia: batida! 💪"),ms:2600}])};
const bebeVivaz=petDrinks;petDrinks=ml=>{const w=day(todayK()).water,g=goals().w;bebeVivaz(ml);serve([{then:()=>tabNow()===0&&empurraAgua(w-ml,w),ms:1950}]);if(w>=g&&w-ml<g)serve([{then:()=>festeja("agua"),ms:2400}])};

/* ---- rolagem: segura firme se for rápida; se ficou para trás, vem correndo ---- */
let rolY=scrollY,rolT=0,solta_;
addEventListener("scroll",()=>{
  const t=performance.now(),dt=t-rolT,v=(scrollY-rolY)/Math.max(8,dt);rolY=scrollY;rolT=t;if(dt>200||Math.abs(v)<1.5||calm()||!ready)return;const p=zecaVivo(),d=Solto.poleiro;
  if(!p||!d||d.lat||d.fora||Solto.run||Solto.leva||Solto.some||eating||!(aVista()||Solto.segura))return;
  if(!Solto.segura){Solto.segura=true;p.now&&p.finish();p.postura("agachado");pose(p,{a:HAND.baixo,b:[210,880],e:"grande",m:"o"});if(self.userTouched)sfx("espanto",{volume:.35,cooldown:4})}
  Solto.r=clamp(-v*3.2,-13,13);p.kick("t",clamp(-v*50,-160,160));poe();clearTimeout(solta_);solta_=setTimeout(()=>{Solto.segura=false;p.hold_=null;if(Solto.poleiro===d&&!Solto.run){Solto.r=d.giro||0;p.postura(d.pose||"sentado");p.kick("q",3);poe()}},230);
},{passive:true});
self.alcanca=()=>{
  if(calm()||Math.random()<.35)return false;const d=escolhe(),p=zecaVivo();if(!d||!p||d.fora||d.lat||d.casa)return false;const lado=d.x>innerWidth/2?-50:innerWidth+50;Object.assign(Solto,{x:lado,y:d.y+scrollY,s:d.s,r:0,segura:false});vai({...d,ritmo:5},"ja");const meu=Solto.poleiro;
  setTimeout(()=>{if(Solto.poleiro!==meu||p.now||eating)return;p.play("cansado",{quiet:1});if(self.userTouched)sfx("ofega",{volume:.5});if(Math.random()<.3)self.zDiz(one(["Ufa, te alcancei!","Ei, me espera!","Você rola rápido, hein?"]),{voz:false})},1500);return true;
};

/* ---- hora do dia no corpo ---- */
const horaDele=()=>{const m=nowMin(),k=todayK(),tem=i=>day(k).items.some(q=>q.meal===i);return m>=300&&m<600?"manha":m>=690&&m<820&&!tem("almoco")?"almoco":m>=bedMin()-120?"noite":null};
const ROTINA={manha:["espreguica","bocejo","along"],almoco:["prato","relogio","sonhar"],noite:["bocejo","bocejo","suspiro","travesseiro"]};
const fazVivaz=atividade;atividade=()=>{
  if(performance.now()<(Solto.acorda||0))return;
  const p=zecaVivo(),d=Solto.poleiro;if(!p||d?.lat||d?.fora||Solto.some||zecaMode()==="sono")return fazVivaz();
  const r=Math.random(),h=horaDele();if(d&&!d.casa){if(r<.14&&penduraRabo())return;if(r<.32&&sacodeCartao())return}
  if(h&&Math.random()<.42){const id=one(ROTINA[h].filter(q=>ZECA.some(z=>z.id===q)));if(h==="almoco"&&d?.casa){d.pose="sentado";p.postura("sentado");zona()}if(self.userTouched&&h==="noite")sfx("bocejo",{volume:.4});return p.play(id,{quiet:1})}
  fazVivaz();
};
/* em sequência: cada passo espera o anterior acabar */
function encadeia(p,l,fim){const passo=i=>{if(!p.root.isConnected)return;if(i>=l.length)return fim?.();const z=ZECA.find(q=>q.id===l[i]);if(!z)return passo(i+1);p.play(z,{quiet:i>0});setTimeout(()=>{if(!p.now||p.now.id===z.id)passo(i+1)},z.ms-60)};passo(0)}

/* ---- comemorações: cada conquista com as suas danças, sem repetir a última ---- */
Z("d_fogo","Dança do foguinho","festa",3000,{x:"0 -26 26 -26 26 0",y:"0 -40 0 -40 0 -30 0",a:"- alto alto3 alto alto3 alto -",b:"- esq3 esq esq3 esq esq3 -",t:"0 24 -24 24 -24 0",e:"feliz estrela feliz",m:"ri",f:"🔥✨"});
Z("d_tambor","Tocar tambor no peito","festa",2600,{a:"- peito peito2 peito peito2 peito alto3 -",b:"- meio esq meio esq meio esq3 -",y:"0 0 0 0 0 -60 0",e:"bravo bravo feliz",m:"dentes ri",f:"🥁💥"});
Z("d_gingado","Gingar","festa",3000,{x:"0 -40 -40 40 40 -40 0",r:"0 9 9 -9 -9 9 0",hy:"0 10 0 10 0 10 0",a:"- frente lado lado frente lado -",b:"- meio esq2 meio esq2 meio -",e:"feliz",m:"sorrisinho",f:"🎶"});
Z("d_chuva","Dançar na chuva","festa",3000,{r:"0 -7 7 -7 7 0",y:"0 -26 0 -26 0 -26 0",a:"- alto2 alto3 alto2 alto3 -",b:"- esq esq3 esq esq3 -",e:"fecha feliz",m:"ri lingua ri",f:"💧💦"});
Z("d_forca","Dança do muque","festa",2800,{a:"- forte2 forte forte2 forte forte2 -",b:"- esq2 esq esq2 esq esq2 -",sy:"1 .94 1.04 .94 1.04 1",x:"0 -14 14 -14 14 0",e:"bravo pisca feliz",m:"dentes",f:"💪"});
Z("d_volta","Volta olímpica","festa",3000,{x:"0 -150 -150 0 150 150 0",y:"0 -20 0 -20 0 -20 0",a:"- alto3 alto alto3 alto alto3 -",p:"🏁 mao",e:"feliz",m:"ri",f:"👏"});
Z("d_subida","Subir de nível","festa",2600,{y:"0 -40 -80 -130 -180 0 0",sy:"1 1 1 1 1 .84 1",a:"- alto alto2 alto alto3 alto3 -",e:"grande estrela feliz",m:"o ri",f:"⭐🌟"});
Z("d_medalha","Mostrar a medalha","festa",2600,{a:"- peito alto3 alto3 peito -",b:"- - esq3 esq3 - -",p:"🏅 mao",hy:"0 -10 -10 0",e:"estrela feliz",m:"ri",f:"✨"});
Z("d_reverencia","Agradecer ao público","festa",2600,{hy:"0 0 90 90 0 0",r:"0 0 -10 -10 0 0",a:"- lado barriga barriga lado -",b:"- esq esq2 esq2 esq -",e:"feliz fecha fecha feliz",m:"sorrisinho",f:"🌹👏"});
const FESTAS={
  ofensiva:[["d_fogo","tchans"],["foguete","d_fogo"],["pulos","d_gingado"],["d_tambor","confete"]],
  nivel:[["d_subida","rei"],["foguete","d_medalha"],["d_subida","danca2"],["mortal","d_reverencia"]],
  recorde:[["d_medalha","d_forca"],["trofeu","d_tambor"],["mortal","d_medalha"],["pulos","trofeu"]],
  treino:[["d_forca","sorrisao"],["d_tambor","d_forca"],["musculo","danca1"],["gorila","d_reverencia"]],
  corrida:[["d_volta","cansado"],["chegada","d_volta"],["d_volta","d_medalha"],["pulos","chegada"]],
  agua:[["d_chuva"],["surfe","d_chuva"],["mergulho"],["d_chuva","joinha"]],
  prot:[["d_forca"],["danca3","musculo"],["d_gingado","d_forca"],["d_tambor"]],
  geral:[["danca3","tchans"],["dj"],["confete","d_reverencia"],["violao"],["d_gingado"],["pirueta","sorrisao"],["danca1","joinha"]]
};
function festaDe(tipo){const l=FESTAS[tipo]||FESTAS.geral,q=JSON.parse(pref("festas")||"{}"),u=q[tipo]??-1,livre=l.map((_,i)=>i).filter(i=>i!==u&&(l.length<3||l[i][0]!==q._)),i=one(livre.length?livre:l.map((_,i)=>i));q[tipo]=i;q._=l[i][0];pref("festas",JSON.stringify(q));return l[i].filter(id=>ZECA.some(z=>z.id===id))}
function festeja(tipo,texto,p=zecaVivo()){if(!p)return;if(texto)self.zDiz(texto);encadeia(p,festaDe(tipo));if(self.userTouched)sfx("wahoo",{volume:.6})}
const tipoFesta=(t,k,g)=>/nível \d/i.test(t||"")?"nivel":k==="forca"&&g==="corrida"?"corrida":k==="forca"&&g==="treino"?"treino":k==="festa"?/recorde/i.test(t||"")?"recorde":"geral":null;
const actVivaz=act;act=(t,k,g,o)=>{const tipo=tipoFesta(t,k,g),p=zecaVivo();if(!tipo||!p||calm()||ZECA.some(z=>z.id===g))return actVivaz(t,k,g,o);const l=festaDe(tipo);actVivaz(t,k,l[0],o);if(l[1])setTimeout(()=>{if(p.root.isConnected&&(!p.now||p.now.id===l[0])&&!eating)p.play(l[1],{quiet:1})},(ZECA.find(z=>z.id===l[0])?.ms||2000)-50)};
const pokeVivaz=poke;poke=(st,g="toque",o)=>{const p=st.querySelector(".pet")?.puppet;if(!p||calm()||!/^(festa|trofeu)$/.test(g))return pokeVivaz(st,g,o);encadeia(p,festaDe(st.closest("#party")?"ofensiva":g==="trofeu"?"recorde":st.closest("#sumPet")?"treino":"geral"));};

/* ---- personal no seu nível ---- */
const NIVEIS={
  calmo:{nome:"Calmo",sons:["curioso","hmm","ordem"],voz:{alt:.97,ritmo:1.04,grao:"ua",curva:.03},cara:{m:"sorrisinho"},fim:"No seu tempo.",f:["Vai no seu ritmo, com capricho.","Se doer a junta, para. Eu espero.","Respira. A próxima série sai melhor.","Fazer bonito vale mais que fazer pesado.","Você veio. Já é a parte mais difícil.","Um pouco melhor que ontem já serve."]},
  firme:{nome:"Firme",sons:["ordem","bravo","ordem","esforco","resmunga"],voz:{...JEITO.treino.voz},cara:{e:"serio",m:"reta"},fim:"Sem enrolação.",f:[...FRASES.treino]},
  durao:{nome:"Durão",sons:["bravo","ordem","bravo","esforco","wahoo"],voz:{alt:.77,ritmo:.76,grao:"ga",curva:-.08},cara:{e:"bravo",m:"reta"},fim:"Sem desculpa.",f:["Bora! Ferro não levanta sozinho.","Mais uma. Eu vi que dava.","Descanso acabou quando o relógio mandar, não antes nem depois.","Celular guardado. Aqui é treino.","Fez pela metade? Então não fez.","Cansou? Ótimo. É agora que conta.","Postura! Quero ver certo."]}
};
const nivelP=()=>NIVEIS[pref("personal")]?pref("personal"):"firme";
function poeNivel(){const N=NIVEIS[nivelP()];Object.assign(JEITO.treino,{sons:N.sons,voz:N.voz,cara:N.cara});FRASES.treino=N.f;ditas.treino=[]}
const falasVivaz=falasAba;falasAba=id=>{const l=falasVivaz(id);return(id||jeitoId())==="treino"?l.map(t=>t.replace("Sem enrolação.",NIVEIS[nivelP()].fim)):l};
const restVivaz=self.buddyRest;self.buddyRest=()=>{restVivaz?.();if(self.userTouched)sfx(one(NIVEIS[nivelP()].sons),{volume:.55})};
/* escolha do personal e do volume, junto dos outros sons */
function nivelBox(){
  const c=node(`<div class="nivelP"><p class="note" style="margin:10px 0 6px">Jeito do personal no treino</p><div class="seg3" role="group" aria-label="Jeito do personal"></div></div>`),s=c.querySelector(".seg3");
  for(const[id,N]of Object.entries(NIVEIS)){const b=button(N.nome,()=>{pref("personal",id);poeNivel();s.querySelectorAll("button").forEach(q=>q.setAttribute("aria-pressed",q===b));const v=VOZ.estilo;VOZ.estilo=N.voz;const p=zecaVivo();if(p){p.play(id==="calmo"?"joinha":id==="durao"?"gorila":"continencia",{quiet:1})}self.zDiz(one(N.f));VOZ.estilo=v;const q=document.querySelector("#v-treino .canto .diz");if(q)q.dataset.id=""});b.setAttribute("aria-pressed",nivelP()===id);s.append(b)}
  const v=button("",()=>{pref("volauto",pref("volauto")==="0"?"1":"0");rot();sfx("macaco",{volume:.7})}),rot=()=>v.textContent=pref("volauto")==="0"?"🎚️ Volume sempre igual":"🎚️ Volume se ajusta: baixo à noite, alto no treino";v.style.cssText="width:100%;margin-top:8px";rot();c.append(v);return c;
}
const lookVivaz=lookCard;lookCard=box=>{lookVivaz(box);if(box&&!box.querySelector(".nivelP"))box.append(nivelBox())};

/* ---- percebe quando você sumiu ---- */
function sumico(){
  const k=todayK(),u=pref("aberto"),dias=u?Math.round((Date.parse(k)-Date.parse(u))/864e5):0;pref("aberto",k);if(!u||dias<2)return 0;
  const p=zecaVivo();if(!p)return dias;const n=calcStreakFrase(dias),[l,t]=dias<4?[["olhapraca","pulos"],`Senti sua falta! ${n}`]:dias<10?[["susto","coracoes","pulos"],`Você voltou! Foram ${dias} dias. ${n}`]:[["farejar","cheirar","abraco"],`Deixa eu ver… é você mesmo! ${n}`];
  setTimeout(()=>{if(!p.root.isConnected)return;encadeia(p,l.filter(id=>ZECA.some(z=>z.id===id)));self.zDiz(t)},1300);return dias;
}
const calcStreakFrase=d=>one(d<4?["Bora de onde parou?","Um registro agora e a gente segue."]:["Sem bronca: recomeça pequeno hoje.","Me conta uma refeição e a gente volta ao ritmo."]);
/* de manhã, na primeira vez que abre, ele está acordando */
function acorda(){const m=nowMin(),k=todayK();if(m<270||m>=660||pref("acordou")===k||calm())return;pref("acordou",k);const p=zecaVivo();if(!p||tabNow())return;Solto.acorda=performance.now()+12000;const tenta=n=>setTimeout(()=>{if(!p.root.isConnected||tabNow())return Solto.acorda=0;if(eating||!Solto.casa||Solto.run)return n?tenta(n-1):Solto.acorda=0;p.now&&p.finish();Solto.mexeu=performance.now();p.postura("deitado");zona();encadeia(p,["bocejo","espreguica"],()=>{const d=Solto.poleiro;if(d?.casa){d.pose="empe";p.postura("empe");zona()}p.play("along",{quiet:1});self.zDiz(one(["Bom dia! Dormi que nem pedra.","Bom diaaa. Água primeiro, depois café.","Acordei! O que tem de café da manhã?"]));Solto.acorda=0})},n===8?1300:400);tenta(8)}
const readyVivaz=self.afterReady;self.afterReady=()=>{poeNivel();readyVivaz();if(!sumico())acorda()};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ready&&pref("aberto")!==todayK()&&!sumico())acorda()});
(()=>{const css=document.createElement("style");css.textContent=`#znum{position:absolute;left:0;top:0;padding:6px 13px;border-radius:99px;background:var(--c);color:#fff;font-weight:900;font-size:15px;white-space:nowrap;box-shadow:0 4px 14px #0006;pointer-events:none;text-shadow:0 1px 2px #0006}.seg3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.seg3 button{min-height:44px;margin:0}#v-meta .seg3 button[aria-pressed=true]{background:var(--tinta)!important;color:var(--papel)!important;border-color:transparent}`;document.head.append(css)})();
