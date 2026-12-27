/* ---------- avisos com o jeito do Zeca, na hora em que a pessoa responde, poses novas no widget e figurinhas novas ---------- */
const apkAvisos=()=>!!self.Android?.avisos;
/* t = título; o = abertura quando há números do dia; v = frases inteiras. Mudam a cada dia */
const AVISOS={
  cafe:{t:["Caramelo com fome 🦴","Uaaah, bom dia!"],v:["Já tomou café? Me conta o que foi 🦴","Acordei com a barriga roncando. O que tem no café?","Café registrado é dia bem começado. Me conta!"]},
  almoco:{t:["Caramelo com fome 🦴","Cheirinho de almoço…"],o:["Hora do almoço.","Meu prato tá vazio, e o seu?","Almoça que eu almoço junto."],v:["Hora do almoço. O que vai ser?","Meu prato tá vazio, e o seu?","Almoçou? Me conta que eu como junto."]},
  lanche:{t:["Lanchinho? 👀","Caramelo com fome 🦴"],o:["E o lanche?","Um lanchinho cairia bem.","Hora de um lanchinho."],v:["E o lanche? Registra aí","Um lanchinho cairia bem agora. E você?","Teve lanchinho escondido? Me conta 👀"]},
  janta:{t:["Caramelo na mesa 🍽️","Última refeição do dia"],o:["Bora jantar?","Já tô na mesa.","Janta caprichada?"],v:["Bora registrar o jantar","Já tô na mesa com o garfo na mão. O que vai ser?","Jantou? Me conta antes que eu durma."]},
  agua:{t:["Caramelo com sede 💧","Glub glub 💧"],o:["Bebe um copo comigo.","Minha língua tá seca, a sua também.","Um copo agora e a gente chega lá."],v:["Como está a água de hoje? Bebe um copo comigo 💧","Minha língua tá seca. Um copo agora?","Levanta, enche o copo e volta. Eu espero 💧"]},
  treino:{t:["Personal Caramelo 📋","Bora, bora!"],v:["Daqui a 30 min é seu horário de treino 💪","Separa o tênis: em 30 min a gente treina.","Trinta minutos para o treino. Já tô aquecendo!"]},
  andar:{t:["Bora andar? 🐾"],v:["Bora dar uma volta e fechar os passos de hoje?","Meu rabo já tá na porta. Vamos andar?","Uma voltinha rápida e o dia fecha bonito."]},
  pausa:{t:["Pausa do Caramelo"],v:["Levanta e anda 2 minutos! 🐾","Estica as pernas comigo. São 2 minutinhos.","Coluna reta! Vai dar uma voltinha."]},
  dormir:{t:["Shh… 🌙"],v:["Hora de desacelerar: luz baixa e celular longe 🌙","Já tô de pijama. Vem dormir também 🌙","Dormir bem é metade do músculo. Bora deitar?"]},
  resumo:{t:["Saiu o resumo 📅"],v:["Preparei o resumo da sua semana 📅","Sua semana virou passeio. Vem ver comigo 📅"]}
};
const avTipo=id=>/^agua\d/.test(id)?"agua":id,avDia=k=>Math.floor(new Date(k+"T12:00:00")/864e5);

/* ---- o que a pessoa fez com cada aviso: [id, hora em que apareceu, hora em que tocou (0 = deixou passar)] ---- */
function avisosPega(){
  if(!ready||!apkAvisos())return;let l;try{l=JSON.parse(Android.avisos())}catch{return}
  if(!Array.isArray(l))return;const old=xt().avisoL||[],m=new Map(old.map(q=>[q[0]+q[1],q]));
  for(const q of l)if(Array.isArray(q)&&AVISOS[avTipo(q[0])]&&num(q[1])>16e11)m.set(q[0]+q[1],[String(q[0]),num(q[1]),num(q[2])]);
  const novo=[...m.values()].sort((a,b)=>a[1]-b[1]).slice(-160);if(JSON.stringify(novo)!==JSON.stringify(old))saveXt(x=>{x.avisoL=novo});
}
/* muda o horário só dos avisos sem hora marcada; refeições e treino já seguem o que a pessoa registra */
function avisoHora(id,t){
  const l=(xt().avisoL||[]).filter(q=>q[0]===id&&(q[2]||q[1]<Date.now()-36e5)).slice(-10),s=l.filter(q=>q[2]&&q[2]-q[1]<18e6),r={t,menos:false};
  if(s.length>=3){const m=Math.round(meioDe(s.slice(-6).map(q=>{const d=new Date(q[2]);return d.getHours()*60+d.getMinutes()}))/5)*5;if(Math.abs(m-t)>=10)r.t=clamp(m,Math.max(480,t-120),Math.min(bedMin()-30,t+150))}
  r.menos=l.length>=6&&l.slice(-6).every(q=>!q[2]);return r;
}
let avisoMudou=[];
const planAvisos=planSlots;planSlots=()=>{
  const r=planAvisos(),n=avDia(todayK());avisoMudou=[];
  for(const e of r.s){
    const id=avTipo(e.id),A=AVISOS[id];if(!A)continue;const pega=l=>l[n%l.length];
    if(/^(agua|andar|resumo)$/.test(id)){const h=avisoHora(e.id,e.t);if(h.t!==e.t||h.menos)avisoMudou.push([id,h.t,h.menos]);e.t=h.t;if(h.menos&&!e.w)e.w=["1","3","5"]}
    if(e.hoje&&A.o){const c=e.hoje.match(/(Cabem|Faltam) .*$/)?.[0];if(c)e.hoje=id==="agua"?`${c.replace(/ Bebe um copo comigo 💧$/,"")} ${pega(A.o)}`:`${pega(A.o)} ${c}`}
    e.txt=pega(A.v);if(apkAvisos()){e.var=[...A.v.slice(n%A.v.length),...A.v.slice(0,n%A.v.length)];e.vd=todayK();e.tit=pega(A.t).replace("Caramelo",()=>zName())}
  }
  return r;
};
const syncAvisos=syncSlots;syncSlots=()=>{
  avisosPega();syncAvisos();const p=$("rem")?.querySelector(".note");if(!p||!self.Android?.slots)return;
  const N={agua:"da água",andar:"da caminhada",resumo:"do resumo"},ja=new Set(),t=avisoMudou.filter(q=>!ja.has(q[0])&&ja.add(q[0])).map(([id,h,menos])=>menos?`O aviso ${N[id]} você quase não abre, então ele vem só segunda, quarta e sexta.`:`O aviso ${N[id]} foi para ${hm(h)}, que é quando você costuma responder.`);
  if(t.length)p.textContent+=" "+t.join(" ");
};

/* enquadra o desenho no tamanho real dele, para o Caramelo não ficar pequeno; os quadros da mesma série usam o mesmo enquadramento */
const quadroDe=new Map();
async function enquadra(z,u,o,folga=.05){
  const id=JSON.stringify([z,u,o.pose,o.traje,o.cara,folga,lookKey()]);if(quadroDe.has(id))return quadroDe.get(id);
  const img=await petSnap(z,u,{size:200,bare:1,...o,view:"-260 -260 1500 1500"}),c=document.createElement("canvas");c.width=c.height=200;const x=c.getContext("2d");x.drawImage(img,0,0,200,200);const d=x.getImageData(0,0,200,200).data;
  let a=200,b=200,e=0,f=0;for(let i=3,n=0;i<d.length;i+=4,n++)if(d[i]>20){const X=n%200,Y=n/200|0;a=Math.min(a,X);e=Math.max(e,X+1);b=Math.min(b,Y);f=Math.max(f,Y+1)}
  if(e<=a)return"-70 -120 1164 1164";const L=Math.max(e-a,f-b)*7.5*(1+folga*2),cx=(a+e)/2*7.5-260,y1=f*7.5-260+L*folga/(1+folga*2),v=`${Math.round(cx-L/2)} ${Math.round(y1-L)} ${Math.round(L)} ${Math.round(L)}`;
  if(quadroDe.size>60)quadroDe.clear();quadroDe.set(id,v);return v;
}
/* ---- poses novas fora do app: 4 quadros viram um vai e volta de respiração ---- */
self.looksNovos=()=>{
  if(!apkAvisos())return LOOKS();
  const serie=(pre,z,u,o)=>[0,1,2,3].map(i=>[pre+"_"+i,z,u,200,{breath:-Math.cos(i/3*Math.PI),bare:1,justo:1,...o}]),P={
    mk_feliz:["sorrisao",.5,{pose:"cintura"}],mk_espera:["olha",0,{pose:"beira"}],mk_dorme:["",0,{pose:"brucos",cara:{e:"fecha"}}],
    nt_cafe:["oi",.5,{pose:"empe"}],nt_fome:["fome",.4,{pose:"empe"}],nt_treino:["",0,{pose:"cruzado",traje:"treino"}],nt_dormir:["cochilo",.5,{pose:"deitado"}],nt_passos:["",0,{pose:"cintura",traje:"corrida"}],nt_festa:["",0,{pose:"mostra",cara:{m:"ri"}}],nt_resumo:["",0,{pose:"cruzado",traje:"hist"}],nt_cofre:["",0,{pose:"sentado",traje:"fin"}]};
  const l=LOOKS().map(q=>P[q[0]]?[q[0],P[q[0]][0],P[q[0]][1],q[3],{...q[4],justo:1,...P[q[0]][2]}]:q);
  l.push(["nt_resumo",...P.nt_resumo.slice(0,2),160,{bare:1,justo:1,...P.nt_resumo[2]}],...(self.Android?.moneyTable?[["nt_cofre","",0,160,{bare:1,justo:1,...P.nt_cofre[2]}]]:[]),...serie("zs","",0,{pose:"brucos",cara:{e:"fecha"}}),...serie("zt","",0,{pose:"cintura",traje:"treino"}),...serie("zf","",0,{pose:"mostra",cara:{m:"ri"}}),...serie("zc","",0,{pose:"beira",cara:{e:"triste",m:"onda"}}));
  return l;
};
/* qual delas o widget usa hoje; de noite o celular troca sozinho para ele dormindo */
function widgetPose(){
  const k=todayK(),d=day(k),g=goals(),treinou=tr().logs.some(l=>l.d===k)||tr().runs.some(l=>l.d===k),v=self.vida?.();
  if(treinou||total(d,"k")>=g.k*.85&&total(d,"p")>=g.p*.9)return"zf";
  if(v&&Math.min(v.fome,v.sede)<.35)return"zc";
  return plansNow().some(q=>q[0]===new Date().getDay())?"zt":"zp";
}
const painelAntes=self.panelMais;self.panelMais=()=>({...painelAntes?.(),pose:widgetPose()});

/* ---- figurinhas novas ---- */
STICK.push(["",0,"Bora, sem moleza!","📋",{pose:"cruzado",traje:"treino"}],["",0,"Mais uma!","💪",{pose:"agachado",traje:"treino"}],["",0,"Fui correr!","🏃",{pose:"cintura",traje:"corrida"}],["",0,"Eu já sabia","🤓",{pose:"cruzado",traje:"hist"}],["",0,"Deixa comigo","🔧",{pose:"cintura",traje:"meta"}],["",0,"Tô forte!","💪",{pose:"mostra",cara:{m:"ri"}}],["",0,"Zen","🧘",{pose:"medita",cara:{e:"fecha",m:"sorrisinho"}}],["",0,"Preguiça…","🦥",{pose:"brucos"}]);
if(ready)render();
