/* ---------- o Zeca faz o exercício certo: cada família de movimento com a sua pose, o seu aparelho e o vaivém no ritmo da repetição ---------- */
const PA0=[400,770],PB0=[320,780];
/* poses só de exercício; as duas de cada par são o começo e o fim da repetição */
Object.assign(CORPOS,{
  leg0:{...CORPOS.deitado,q:[350,850],p1:[200,790,62],p2:[180,770,62],a:PA0,b:PB0},
  leg1:{...CORPOS.deitado,q:[350,850],p1:[118,735,62],p2:[108,712,62],a:PA0,b:PB0},
  banco0:{u:[0,-96],g:0,q:[520,752],p1:[380,934,0],p2:[320,930,0],j1:1,j2:1,a:[640,900],b:[300,900],t:[0,-96,0],k:.86,v:0,m:1},
  banco1:{u:[14,-96],g:3,q:[520,752],p1:[276,760,58],p2:[262,742,58],j1:1,j2:1,a:[640,900],b:[300,900],t:[0,-96,0],k:.86,v:0,m:1},
  flex0:{...CORPOS.brucos,u:[-150,110],q:[700,770],p1:[940,800,96],p2:[930,780,96],t:[60,-70,14],k:.8},
  flex1:{...CORPOS.brucos,u:[-150,110],q:[700,770],p1:[812,590,176],p2:[790,580,176],t:[60,-70,14],k:.8},
  pontas:{...CORPOS.cintura,u:[10,-240],q:[500,666],p1:[590,908,-26],p2:[400,904,-26],t:[-40,-190,4]},
  dobrado:{u:[-95,-60],g:-16,q:[620,742],p1:[600,938,0],p2:[470,934,0],j1:-1,j2:-1,a:[470,985],b:[270,985],t:[70,-110,10],k:.86,v:0,m:.98},
  prancha0:{u:[-130,20],g:-6,q:[700,770],p1:[925,900,72],p2:[890,896,72],j1:-1,j2:-1,a:[560,905],b:[330,905],t:[80,-90,16],k:.8,v:0,m:.9},
  prancha1:{u:[-130,128],g:-6,q:[705,820],p1:[925,900,72],p2:[890,896,72],j1:-1,j2:-1,a:[560,798],b:[330,798],t:[80,-20,16],k:.8,v:0,m:.9},
  abd0:{...CORPOS.deitado},
  abd1:{...CORPOS.deitado,u:[70,96],g:4},
  perna0:{...CORPOS.deitado,p1:[90,880,20],p2:[84,862,20]},
  perna1:{...CORPOS.deitado,p1:[270,628,90],p2:[250,632,90]},
  ponte0:{...CORPOS.deitado,a:PA0,b:PB0},
  ponte1:{...CORPOS.deitado,q:[330,770],p1:[150,935,0],p2:[190,932,0],a:PA0,b:PB0},
  afundo:{u:[0,-86],g:0,q:[510,820],p1:[330,938,0],p2:[720,914,42],j1:1,j2:-1,a:[600,965],b:[340,955],t:[0,-60,8],k:.86,v:0,m:.98},
  ajoelha0:{u:[0,-30],g:0,q:[480,820],p1:[640,930,60],p2:[590,934,60],j1:1,j2:1,a:[620,500],b:[250,500],t:[30,-30,0],k:.88,v:0,m:1},
  ajoelha1:{u:[-70,90],g:-20,q:[520,830],p1:[640,930,60],p2:[590,934,60],j1:1,j2:1,a:[620,560],b:[250,560],t:[30,-20,0],k:.88,v:0,m:1},
  fixa0:{u:[10,-150],g:0,q:[500,756],p1:[590,930,10],p2:[470,925,10],j1:-1,j2:-1,a:[720,450],b:[230,420],t:[-40,-100,4],k:.78,v:0,m:.96},
  fixa1:{u:[10,-310],g:0,q:[500,596],p1:[640,730,40],p2:[540,735,40],j1:-1,j2:-1,a:[720,610],b:[230,580],t:[-40,-260,4],k:.78,v:0,m:.96}
});
for(const k in CORPOS)CAIXA[k]??=CAIXA[/abd|leg|perna|ponte/.test(k)?"deitado":/flex|prancha/.test(k)?"brucos":/ajoelha/.test(k)?"medita":"empe"];
/* ponto da tela para o ponto da parte de cima do corpo, que está girada nessa pose */
const praCima=(id,[x,y])=>{const c=CORPOS[id],r=-(c.g||0)*Math.PI/180,dx=x-c.u[0]-NECK[0],dy=y-c.u[1]-NECK[1];return[Math.round(dx*Math.cos(r)-dy*Math.sin(r)+NECK[0]),Math.round(dx*Math.sin(r)+dy*Math.cos(r)+NECK[1])]};
const deita=(...l)=>l.map(p=>praCima("deitado",p)),PARADA=deita([520,850],[520,850]),PARADB=deita([430,840],[430,840]);
/* família: [nome, [pose do começo, pose do fim], mão da frente [começo, fim], mão de trás, aparelho, segundos por repetição] */
const EXZ={
  agacha:["Agachamento",["cintura","agachado"],[[660,668],[660,668]],[[236,668],[236,668]],"BARRA",2.6],
  agachaH:["Agachamento com peso no peito",["cintura","agachado"],[[430,740],[430,740]],[[380,740],[380,740]],"UM",2.6],
  leg:["Leg press",["leg0","leg1"],PARADA,PARADB,"",2.4,"leg"],
  extensora:["Cadeira extensora",["banco0","banco1"],[[650,930],[650,930]],[[320,920],[320,920]],"",2.2,"cadeira"],
  flexora:["Mesa flexora",["flex0","flex1"],[[470,790],[470,790]],[[290,790],[290,790]],"",2.2,"mesa"],
  panturrilha:["Panturrilha em pé",["cintura","pontas"],[[600,965],[600,965]],[[350,950],[350,950]],"HALTERES",1.6],
  terra:["Levantamento terra",["dobrado","cintura"],[[480,1010],[600,985]],[[280,1010],[330,980]],"BARRA",2.8],
  remada:["Remada curvada",["dobrado","dobrado"],[[480,1010],[540,800]],[[280,1010],[330,800]],"BARRA",2],
  remadaS:["Remada sentada",["banco0","banco0"],[[230,740],[470,800]],[[150,730],[330,790]],"FRENTE",2,"banco"],
  puxada:["Puxada na frente",["banco0","banco0"],[[740,470],[680,650]],[[180,440],[240,640]],"CIMA",2.2,"banco"],
  fixa:["Barra fixa",["fixa0","fixa1"],[[720,450],[720,610]],[[230,420],[230,580]],"FIXA",2.6],
  ombro:["Desenvolvimento",["banco0","banco0"],[[735,640],[775,480]],[[185,640],[150,460]],"HALTERES",2.2,"banco"],
  lateral:["Elevação lateral",["cintura","cintura"],[[620,985],[845,700]],[[330,975],[100,690]],"HALTERES",2.2],
  frontal:["Elevação frontal",["cintura","cintura"],[[600,985],[330,690]],[[330,975],[160,680]],"HALTERES",2.2],
  rosca:["Rosca",["cintura","cintura"],[[610,985],[590,700]],[[330,975],[320,700]],"HALTERES",2],
  pulley:["Tríceps na polia",["cintura","cintura"],[[560,770],[560,985]],[[390,765],[390,980]],"CIMA",1.9],
  frances:["Tríceps atrás da cabeça",["banco0","banco0"],[[690,610],[770,470]],[[225,600],[155,450]],"HALTERES",2.1,"banco"],
  testa:["Tríceps testa",["deitado","deitado"],deita([545,745],[440,715]),deita([520,690],[400,650]),"BARRA",2.2,"mesa2"],
  supino:["Supino",["deitado","deitado"],deita([500,850],[440,715]),deita([470,835],[405,625]),"BARRA",2.4,"mesa2"],
  cruci:["Crucifixo",["banco0","banco0"],[[850,690],[450,740]],[[90,680],[380,740]],"MAOS",2.3,"banco"],
  facep:["Puxada para o rosto",["cintura","cintura"],[[220,640],[650,600]],[[130,650],[230,590]],"FRENTE",2],
  abdominal:["Abdominal",["abd0","abd1"],[[650,480],[650,480]],[[240,560],[240,560]],"",1.8],
  infra:["Elevação de pernas",["perna0","perna1"],PARADA,PARADB,"",2],
  corda:["Abdominal na polia",["ajoelha0","ajoelha1"],[[620,500],[620,560]],[[250,500],[250,560]],"CIMA",2],
  prancha:["Prancha",["prancha0","prancha0"],[[560,905],[560,905]],[[330,905],[330,905]],"",3],
  flexao:["Flexão",["prancha0","prancha1"],[[560,905],[560,798]],[[330,905],[330,798]],"",1.8],
  afundo:["Afundo",["cintura","afundo"],[[600,965],[600,965]],[[350,950],[340,955]],"HALTERES",2.4],
  ponte:["Elevação de quadril",["ponte0","ponte1"],PARADA,PARADB,"",2],
  ombros:["Encolhimento",["cintura","cintura"],[[620,985],[620,940]],[[330,975],[330,930]],"HALTERES",1.6]
};
/* de cada exercício para a família dele; o primeiro que combinar vale */
const EXFAM=[[/SMR|Stretch|Circles|Pose$|Yoga|Straddle/i,""],[/Treadmill|Jogging|Running|Sprint|Runner|Skipping|High_Knees|Butt_Kick/i,"=correr"],[/Rope_Jump/i,"=corda"],[/Jumping_Jack/i,"=polichinelo"],[/Bicycling|Bike/i,"=bike"],[/Shadow_Box|Heavy_Bag/i,"=socos"],
  [/Leg_Press|Lying_Machine_Squat/i,"leg"],[/Leg_Extension/i,"extensora"],[/Leg_Curl|Ham_Raise|Hamstring_Curl/i,"flexora"],[/Calf|Calves/i,"panturrilha"],[/Hip_Thrust|Glute_Bridge|Hip_Lift|Butt_Lift|Hip_Bridge|Pelvic_Tilt_Into/i,"ponte"],
  [/Lunge|Split_Squat|Split_Jerk|Step_Up|Step-up/i,"afundo"],[/Goblet|Dumbbell_Squat|Plie|Kettlebell_Pistol/i,"agachaH"],[/Squat|Thruster/i,"agacha"],
  [/Face_Pull|Rear_Delt|Reverse_Fly|Band_Pull_Apart/i,"facep"],[/Upright_Row|Shrug/i,"ombros"],[/Deadlift|Good_Morning|Clean|Snatch|Rack_Pull|Swing|Hyperextension|Back_Extension|Pull_Through/i,"terra"],
  [/Pulldown|Straight-Arm|High_Pulley_Row|Overhead_Lat/i,"puxada"],[/Pull-?_?Up|Chin(s|-Up)?|Muscle_Up/i,"fixa"],[/Seated_(Cable|One-arm_Cable).*Row|Elevated_Cable_Rows|Rowing|Leverage.*Row|Machine.*Row/i,"remadaS"],[/Row/i,"remada"],
  [/Cable.*Crunch|Rope_Crunch|Cable_Judo/i,"corda"],[/Leg_Raise|Leg_Pull|Knee_Hip|Pike|Reverse_Crunch|Scissor|Flutter|Butt-Up|Bottoms_Up|Leg_Lift/i,"infra"],[/Plank|Side_Bridge|Fallout|Rollout|Ab_Roller|Superman|Vacuum/i,"prancha"],[/Crunch|Sit-Up|Russian|Heel_Touch|Toe_Touch|Air_Bike|Dead_Bug|Elbow_to_Knee|Oblique/i,"abdominal"],
  [/Push-?_?Up|Pushup|Mountain_Climb|Burpee/i,"flexao"],[/Fly|Butterfly|Crossover|Cross_Over|Iron_Cross|Crucifix/i,"cruci"],
  [/Pushdown|Kickback|Dip/i,"pulley"],[/Lying.*Tricep|Skull|Tate|JM_Press|Lying_Triceps/i,"testa"],[/Tricep.*Extension|Extension.*Tricep|Overhead_Tricep|Triceps_Press|Triceps_Overhead/i,"frances"],
  [/Front.*Raise|Front_Raise|Plate_Raise/i,"frontal"],[/Lateral|Raise$|Side_Laterals|Scaption/i,"lateral"],[/Shoulder_Press|Military|Arnold|Push_Press|Jerk|Kettlebell_.*Press|Overhead|Seated_Dumbbell_Press|Seesaw|See-Saw|Handstand/i,"ombro"],
  [/Bench_Press|Press|Pullover/i,"supino"],[/Curl|Farmers|Wrist|Biceps/i,"rosca"]];
const exFamilia=id=>EXFAM.find(f=>f[0].test(id))?.[1]??"";
const exzPronto={};
/* a animação do exercício, com quantas repetições couberem; null quando não há movimento de força para mostrar */
function exGesto(id,reps=5){
  const f=exFamilia(id);if(!f)return null;if(f[0]==="=")return ZECA.find(z=>z.id===f.slice(1))||null;
  const E=EXZ[f],eq=exById(id)?.[3]||"",barra=/Barra|Barbell|EZ|Smith/i.test(eq+id),halter=/Halter|Dumbbell|Kettlebell/i.test(eq+id),polia=/Cabo|Polia|Cable|Pulley/i.test(eq+id),livre=/corporal|Bodyweight/i.test(eq);
  let g=E[4];if(/^(BARRA|HALTERES)$/.test(g))g=halter?"HALTERES":barra?"BARRA":polia&&/rosca|lateral|frontal/.test(f)?"BAIXO":livre?"":g;if(f==="cruci"&&halter)g="HALTERES";if(f==="panturrilha"&&!halter&&!barra)g="";
  const key=[f,g,reps].join();return exzPronto[key]??=(()=>{const vv=(a,b)=>[...Array(reps)].map(()=>a+" "+b).join(" ")+" "+a,n=k=>`x${f}${k}`;HAND[n("a0")]=E[2][0];HAND[n("a1")]=E[2][1];HAND[n("b0")]=E[3][0];HAND[n("b1")]=E[3][1];
    const z={id:"ex_"+f,name:E[0],group:"exercicio",ms:E[5]*1000*reps,vai:E[1],a:vv(n("a0"),n("a1")),b:vv(n("b0"),n("b1")),fv:vv(0,1),eq:g,cena:E[6]||"",e:/prancha|panturrilha/.test(f)?"serio":[...Array(reps)].map(()=>"serio bravo").join(" "),m:[...Array(reps)].map(()=>"reta dentes").join(" ")};z.ch={...channels(z),fv:track(z.fv,Number)};return z})();
}
/* pose do meio do caminho, no ponto exato da repetição */
self.poseMista=(z,u)=>{const A=CORPOS[z.vai[0]],B=CORPOS[z.vai[1]];if(A===B)return A;const c=copiaPose(A);rumo(c,B,z.ch.fv(u));return{...c,b:A.b||B.b?c.b:null,j1:A.j1,j2:A.j2,ca:A.ca,cb:A.cb,tras:0}};
/* aparelhos: o que vai na mão e o que fica parado no chão */
const FERRO="#9aa4ad",ESCURO="#39434c",ESTOFADO="#c23b45";
self.aparelho=(p,z,h,h2,frente)=>{
  const tras=[],atras=/CIMA|FIXA/.test(z.eq),raw=atras?(s,t="")=>tras.push(`<g transform="${t}">${s}</g>`):frente;
  const meio=[(h[0]+h2[0])/2,(h[1]+h2[1])/2],an=Math.atan2(h[1]-h2[1],h[0]-h2[0])*180/Math.PI,q=z.eq,cabo=(x1,y1,x2,y2)=>raw(`<path d="M${n1(x1)},${n1(y1)}L${n1(x2)},${n1(y2)}" stroke="${ESCURO}" stroke-width="9" stroke-linecap="round"/>`),pega=()=>raw(`<rect x="-${n1(Math.abs(h[0]-h2[0])/2+60)}" y="-10" width="${n1(Math.abs(h[0]-h2[0])+120)}" height="20" rx="10" fill="${FERRO}"/>`,`translate(${n1(meio[0])} ${n1(meio[1])}) rotate(${n1(an)})`);
  const lado=/mesa2/.test(z.cena);
  /* deitado a gente vê a barra de lado: aparece o disco */
  if(lado&&/BARRA|HALTERES/.test(q)){const g=q==="BARRA";for(const m of g?[h2]:[h2,h])raw(`<circle r="${g?104:56}" fill="${g?"#e0434f":ESCURO}"/><circle r="${g?66:32}" fill="none" stroke="#0003" stroke-width="10"/><circle r="17" fill="${FERRO}"/>`,`translate(${n1(m[0])} ${n1(m[1])})`)}
  else if(q==="BARRA")raw(`<rect x="-430" y="-10" width="860" height="20" rx="10" fill="${FERRO}"/><rect x="-430" y="-88" width="40" height="176" rx="15" fill="#e0434f"/><rect x="390" y="-88" width="40" height="176" rx="15" fill="#e0434f"/>`,`translate(${n1(meio[0])} ${n1(meio[1])}) rotate(${n1(-(p.cp?.g||0))})`);
  else if(q==="HALTERES")for(const m of[h2,h])raw(GEAR.HALTER,`translate(${n1(m[0])} ${n1(m[1])}) rotate(8) scale(.86)`);
  else if(q==="UM")raw(GEAR.HALTER,`translate(${n1(meio[0])} ${n1(meio[1]+20)}) rotate(90) scale(1.1)`);
  else if(q==="CIMA"){const t=(p.cp?.g||0)*Math.PI/180,v=-1100;cabo(meio[0],meio[1],meio[0]+v*Math.sin(t)+20,meio[1]+v*Math.cos(t));pega()}
  else if(q==="FIXA")raw(`<rect x="-420" y="-12" width="840" height="24" rx="12" fill="${ESCURO}"/>`,`translate(${n1(meio[0])} ${n1(meio[1])})`);
  else if(q==="FRENTE"){cabo(meio[0],meio[1],-260,meio[1]-10);pega()}
  else if(q==="BAIXO"){cabo(h[0],h[1],h[0]-330,1130);cabo(h2[0],h2[1],h2[0]-120,1130);raw(GEAR.HALTER,`translate(${n1(h[0])} ${n1(h[1])}) scale(.5)`)}
  else if(q==="MAOS")for(const m of[h2,h])raw(`<rect x="-16" y="-62" width="32" height="124" rx="16" fill="${ESCURO}"/>`,`translate(${n1(m[0])} ${n1(m[1])})`);
  if(atras){const c=tras.join("");if(p.tras_!==c)p.q.atras.innerHTML=p.tras_=c}
};
const perna_=(x,y=960)=>`<rect x="${x}" y="${y-110}" width="26" height="110" rx="8" fill="${ESCURO}"/>`;
self.cenario=(p,z)=>{
  const c=p.cp;if(z.cena==="banco"||z.cena==="cadeira")return perna_(440)+perna_(640)+`<rect x="395" y="832" width="330" height="44" rx="20" fill="${ESTOFADO}"/>`+(z.cena==="cadeira"?`<rect x="690" y="560" width="42" height="300" rx="20" fill="${ESTOFADO}" transform="rotate(8 710 860)"/><rect x="${n1(c.p1[0]-92)}" y="${n1(c.p1[1]-84)}" width="120" height="42" rx="21" fill="${ESCURO}" transform="rotate(${n1(c.p1[2])} ${n1(c.p1[0])} ${n1(c.p1[1])})"/>`:"");
  if(z.cena==="mesa"||z.cena==="mesa2"){const x=z.cena==="mesa"?200:150;return perna_(x+80)+perna_(x+560)+`<rect x="${x}" y="${z.cena==="mesa"?866:934}" width="700" height="42" rx="20" fill="${ESTOFADO}"/>`}
  if(z.cena==="leg")return`<g transform="translate(${n1(c.p1[0]-60)} ${n1(c.p1[1]-6)}) rotate(-28)"><rect x="-34" y="-170" width="34" height="300" rx="12" fill="${ESCURO}"/><rect x="-86" y="-120" width="46" height="60" rx="8" fill="#e0434f"/><rect x="-86" y="10" width="46" height="60" rx="8" fill="#e0434f"/></g><rect x="300" y="926" width="470" height="36" rx="18" fill="${ESTOFADO}"/>`;
  return"";
};
/* na explicação do exercício ele aparece como treinador, com a dica ao lado das fotos (quem mostra o movimento são as fotos) */
const infoFoto=exInfo;exInfo=(id,back)=>{
  infoFoto(id,back);const alvo=$("exMov"),dica=exDica(id);if(!dica||!alvo||!self.ZECA_DUO?.poeEm)return;
  const c=node(`<div class="zmostra"><div class="zbox"></div><p><b>Dica</b><br>${esc(dica)}</p></div>`);alvo.before(c);ZECA_DUO.poeEm(c.firstChild,"treino",{zoom:1.35});
};
/* o ponto que mais importa em cada família */
const DICAS={agacha:"Peito aberto, desce até a coxa ficar paralela e empurra o chão.",agachaH:"Peso colado no peito e joelho na linha do pé.",leg:"Não trava o joelho no fim e não tira o quadril do banco.",extensora:"Sobe em 1 segundo, desce em 3.",flexora:"Quadril colado no banco enquanto puxa.",panturrilha:"Para um instante lá em cima.",terra:"Costas retas, peso perto da perna, força no quadril.",remada:"Puxa com o cotovelo e aperta as costas.",remadaS:"Peito aberto, sem balançar o corpo.",puxada:"Traz até o alto do peito, cotovelo para baixo.",fixa:"Desce até esticar o braço, sem balanço.",ombro:"Barriga firme, sem arquear as costas.",lateral:"Sobe até a altura do ombro, cotovelo um pouco dobrado.",frontal:"Sobe até a altura do olho, sem impulso.",rosca:"Cotovelo parado do lado do corpo.",pulley:"Só o antebraço se mexe.",frances:"Cotovelo apontado para cima e parado.",testa:"Desce devagar até perto da testa.",supino:"Pé firme no chão, desce controlado até o peito.",cruci:"Abre até sentir o peito, fecha como um abraço.",facep:"Puxa até o rosto com o cotovelo alto.",abdominal:"Sobe soltando o ar, sem puxar o pescoço.",infra:"Lombar colada no chão.",corda:"Enrola a barriga, o quadril fica parado.",prancha:"Corpo em linha reta, barriga dura.",flexao:"Corpo reto, peito perto do chão.",afundo:"Joelho de trás quase toca o chão.",ponte:"Aperta o glúteo lá em cima.",ombros:"Sobe o ombro reto, sem girar."};
const exDica=id=>DICAS[exFamilia(id)]||"";
(()=>{const css=document.createElement("style");css.textContent=`.zmostra{display:grid;grid-template-columns:132px 1fr;gap:10px;align-items:center;margin:0 0 10px}.zmostra .zbox{position:relative;width:132px;height:132px;overflow:hidden;border-radius:20px}.zmostra .zbox canvas.z60-rive{width:100%;height:100%;display:block}.zmostra .stage{width:132px;height:132px;margin:0}.zmostra p{margin:0;font-size:14px;line-height:1.4}`;document.head.append(css)})();
