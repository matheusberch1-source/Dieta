/* ---------- tocar no Zeca: cada parte do corpo responde de um jeito ---------- */
const sfx=(n,o)=>{if(pref("som")==="0")return;try{return VOZ.tem(n)?VOZ.som(n,o):SFX.fx(n,{...o,volume:Math.min(1,(o?.volume??1)*(self.volAgora?.()??1))})}catch{}};
/* sons do app: efeitos do plinkfx no lugar dos bipes antigos */
sound=kind=>({toque:()=>sfx("toque",{volume:.8}),comer:()=>sfx("mastiga"),agua:()=>sfx("potionDrink",{volume:.7}),forca:()=>sfx("land",{volume:.7}),festa:()=>{sfx("levelUp",{volume:.45});sfx("chama")},ops:()=>sfx("triste")})[kind]?.();
/* voz do Zeca: pela animação ou, se não houver, pelo grupo */
const VOICE_ID={atchim:"atchim",espirro:"atchim",arroto:"arroto",bocejo:"bocejo",aiolho:"ai",bravinho:"bravo",virar:"bravo",dedo:"bravo",ouvido:"ai",rabopuxado:"ai",susto:"espanto",beijinho:"beijo",fazbico:"beijo",careta:"arroto",ronco:"ronco",chorinho:"triste",pega:"oba",batucar:"tamborim",tocaaqui:"slap",soquinho:"slap",soco:"slap",cabecada:"bounce",chute:"ballKick",pousar:"land",narizinho:"squish",morderdedo:"mastiga",farejar:"clickSoft"};
const VOICE_GROUP={toque:"macaco",barriga:"riso",pe:"riso",carinho:"ronrom",orelha:"riso",olho:"ai",boca:"macaco",nariz:"macaco",rabo:"ai",mao:"oba",comer:"mastiga",festa:"oba",premio:"oba",treino:"esforco",corrida:"macaco",fome:"fome",sede:"fome",ops:"triste",truque:"oba",sono:"ronco"};
self.zecaSound=(z,p)=>{const n=VOICE_ID[z.id]||VOICE_GROUP[z.group];if(!n||document.hidden)return;sfx(n,{rate:VOZ.tem(n)?1+(p.size<2?(2-p.size)*.1:0):1,volume:.75})};

/* onde o dedo encostou, em coordenadas do desenho */
function spotOf(st,e){const p=st.querySelector(".pet"),r=p.getBoundingClientRect(),raw=[(e.clientX-r.left)/r.width*1024,(e.clientY-r.top)/r.height*1024],q=p.puppet;return{raw,at:q?.rig?q.local(...raw):raw}}
const near=(a,b,r)=>Math.hypot(a[0]-b[0],a[1]-b[1])<r;
function zoneOf([x,y]){
  if(near([x,y],[360,428],48))return"nariz";if(near([x,y],[272,384],58)||near([x,y],[424,354],58))return"olho";
  if(Math.abs(x-375)<110&&Math.abs(y-498)<52)return"boca";if(near([x,y],[92,462],78)||near([x,y],[645,330],82))return"orelha";
  if(x>690&&y<940)return"rabo";if(y<250)return"cabeca";if(y<600)return"rosto";if(y>880)return"pe";if(near([x,y],[365,750],78))return"mao";return"barriga";
}
const ZONE_ANIM={nariz:"nariz",olho:"olho",boca:"boca",orelha:"orelha",rabo:"rabo",cabeca:"carinho",rosto:"toque",pe:"pe",mao:"mao",barriga:"barriga"};
const ZONE_SAY={nariz:["Fon fon!","Meu nariz não é botão!","Vou espirrar…"],olho:["Ai! No olho não!","Ei, cuidado!","Assim eu fico bravo."],boca:["Tem comida aí?","Nhac!","Dedo não é banana."],orelha:["Tô te ouvindo!","Faz cócega na orelha!"],rabo:["Solta meu rabo!","Uuuh, esse rabo tem vida própria."],pe:["Hahaha, no pé não!","Cuidado com o chulé."],mao:["Toca aqui!","Parceiros!"],carinho:["Que delícia de cafuné…","Não para!","Ganhei meu dia."],barriga:["Hahaha, para, para!","Cócega não vale!"],colo:["Opa, me segura!","De novo! De novo!"]};
/* sorteia uma animação do grupo; se não for grupo, é o nome de uma */
const react=(st,k)=>{const p=st.querySelector(".pet").puppet;p.play(zGroup(k).length?p.pick(k):k)};
const one=l=>l[Math.floor(Math.random()*l.length)];

function touchPet(st,o={}){
  const P=()=>st.querySelector(".pet")?.puppet;let g=null,taps=[];
  st.style.touchAction=o.home?"pan-y":"none";st.tabIndex=0;st.setAttribute("role","button");st.setAttribute("aria-label","Macaco: toque, faça carinho ou cócegas");
  st.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();o.home?tapPet():poke(st)}};
  const say=k=>o.say?.(one(ZONE_SAY[k]||ZONE_SAY.barriga));
  const down=e=>{
    if(g||e.button)return;const p=P();if(!p)return;const{raw,at}=spotOf(st,e);
    g={id:e.pointerId,raw,at,from:at,raw0:raw,zone:p.rig?zoneOf(at):"rosto",len:0,mode:"",tick:0,t:performance.now()};p.aim(at);p.kick("q",.9);p.gazeAt=0;p.sp[at[0]<360?"o1":"o2"].s+=90;try{st.setPointerCapture(e.pointerId)}catch{}
    if(o.full)clearTimeout(g.hug),g.hug=setTimeout(()=>{if(g&&!g.mode){g.mode="abraco";p.play("abraco");vib([20,40,20]);for(let n=0;n<4;n++)p.emit("❤️",250+n*110,320,80)}},650);
  };
  const move=e=>{
    if(g&&st.dataset.leva){clearTimeout(g.hug);g=null;return}
    if(!g||e.pointerId!==g.id)return;const p=P(),{raw,at}=spotOf(st,e),step=Math.hypot(raw[0]-g.raw[0],raw[1]-g.raw[1]);g.len+=step;const vx=raw[0]-g.raw[0];g.raw=raw;g.at=at;p.aim(at);
    const dx=raw[0]-g.raw0[0],dy=raw[1]-g.raw0[1];
    if(!g.mode&&Math.hypot(dx,dy)>46){clearTimeout(g.hug);
      g.mode=!p.rig?"carinho":g.zone==="rabo"?"rabo":g.zone==="orelha"?"orelha":o.full&&/barriga|mao|pe/.test(g.zone)&&dy<-40&&Math.abs(dy)>Math.abs(dx)*1.3?"colo":/barriga|pe|mao/.test(g.zone)?"cocegas":"carinho";
      if(p.now)p.finish()}
    if(!g.mode||g.mode==="abraco")return;
    const beat=g.len-g.tick>(g.mode==="cocegas"?150:230);if(beat)g.tick=g.len;
    if(g.mode==="carinho"){p.hold_=p.rig?{e:"fecha",m:"sorrisinho",k:1}:null;if(beat){p.emit("❤️",at[0],at[1]-60,78);sfx("ronrom",{volume:.6,cooldown:.55});vib(8)}}
    else if(g.mode==="cocegas"){p.hold_={e:Math.floor(g.len/500)%3===2?"xis":"feliz",m:"ri",k:1,a:Math.floor(g.len/90)%2?HAND.barriga:HAND.barriga2};p.kick("r",vx*.9);if(beat){p.kick("q",(Math.random()-.4)*2.4);p.kick("t",Math.random()*160-80);sfx("riso",{volume:.7,cooldown:.5});vib([8,20,8]);if(Math.random()<.5)p.emit("😆",at[0],at[1]-80,70)}}
    else if(g.mode==="rabo"){const an=(q)=>Math.atan2(q[1]-860,q[0]-700)*180/Math.PI;p.sp.t.to=Math.max(-58,Math.min(58,(an(at)-an(g.from))*1.25));p.hold_={e:"grande",m:"o"};if(beat){sfx("clickSoft");vib(10)}}
    else if(g.mode==="orelha"){const left=g.from[0]<360,out=(left?g.from[0]-at[0]:at[0]-g.from[0])/150;p[left?"pull1":"pull2"]=Math.max(.75,Math.min(1.75,1+out));p.sp[left?"o1":"o2"].to=Math.max(-32,Math.min(32,(at[1]-g.from[1])*(left?-.16:.16)));p.hold_={e:out>.35?"xis":"grande",m:out>.35?"triste":"o"}}
    else if(g.mode==="colo"){p.held=1;p.sp.x.to=Math.max(-420,Math.min(420,dx));p.sp.y.to=Math.max(-620,Math.min(0,dy));p.sp.r.to=Math.max(-24,Math.min(24,vx*1.6));p.hold_={e:"grande",m:Math.abs(vx)>16?"ri":"o",a:HAND.alto3,b:HAND.esq3}}
  };
  const up=e=>{
    if(st.dataset.leva)g=null;
    if(!g||e.pointerId!==g.id)return;const p=P(),q=g;g=null;clearTimeout(q.hug);if(!p)return;p.hold_=null;p.aim(null);p.sp.t.to=p.sp.o1.to=p.sp.o2.to=0;if(p.pull1||p.pull2){p.kick("o1",-260);p.kick("o2",260);p.pull1=p.pull2=0;sfx("spring",{volume:.5})}
    if(q.mode==="colo"){p.held=0;p.sp.x.to=0;p.onLand=s=>{if(s>700){p.play("pousar",{quiet:1});sfx("land",{volume:.7});vib(35)}else sfx("bounce",{volume:.35})};if(q.raw0[1]-q.raw[1]>150)say("colo");o.care?.("colo");return}
    if(e.type==="pointercancel"&&!q.mode)return;
    if(!q.mode){ /* toque simples */
      const now=performance.now();taps=taps.filter(t=>now-t.t<2600);taps.push({t:now,z:q.zone});vib(q.zone==="olho"?[25,40,25]:14);
      const same=taps.filter(t=>t.z===q.zone).length;let what=ZONE_ANIM[q.zone];
      if(taps.length>=8){what="tontinho";taps=[]}else if(q.zone==="olho"&&same>=3)what="virar";else if(q.zone==="barriga"&&same>=4)what="rolarrir";
      if(o.tap?.(q.zone,what)===false)return;react(st,what);say(q.zone==="cabeca"?"carinho":q.zone==="rosto"?"barriga":q.zone);o.care?.("toque");return}
    if(q.mode==="carinho"&&q.len>700){react(st,"carinho");say("carinho");o.care?.("carinho",q.len)}
    else if(q.mode==="cocegas"){if(q.len>600)react(st,q.len>2600?"rolarrir":"barriga");say("barriga");o.care?.("cocegas",q.len)}
    else if(q.mode==="rabo"){p.kick("t",320);react(st,"rabo");say("rabo");o.care?.("toque")}
    else if(q.mode==="orelha"){react(st,"orelhinha");say("orelha");o.care?.("toque")}
    else if(q.mode==="abraco")o.care?.("carinho",900);
  };
  st.addEventListener("pointerdown",down);st.addEventListener("pointermove",move);st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);st.addEventListener("contextmenu",e=>e.preventDefault());
  st.addEventListener("dragstart",e=>e.preventDefault());return st;
}
