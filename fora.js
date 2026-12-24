/* ---------- fora do app: seu Zeca no widget, figurinhas e despertador. E a montagem da versão 24 ---------- */
/* o visual criado vai para o widget, as notificações e o despertador */
const novoApk28=()=>!!self.Android?.body;
const LOOKS=()=>[...[0,1,2,3,4,5].map(i=>["zp_"+i,"",0,200,{breath:-Math.cos(i/6*2*Math.PI),bare:1}]),...[...Array(10)].map((_,i)=>["zeca_"+i,"correr",.125+i/10*.5,96,{bare:1}]),["mk_feliz","sorrisao",.5,160,{bare:1}],["mk_espera","olha",0,160,{bare:1}],["mk_dorme","cochilo",.5,160,{bare:1}],...[...Array(8)].map((_,i)=>["pulo_"+i,"polichinelo",.1+i/8*.4,300,{bare:1}]),...(novoApk28()?[["nt_agua","beber",.4],["nt_cafe","oi",.5],["nt_fome","fome",.4],["nt_treino","rosca",.35],["nt_dormir","cochilo",.5],["nt_passos","correr",.3],["nt_festa","confete",.45],["nt_remedio","joinha",.5]].map(([a,b,c])=>[a,b,c,160,{bare:1}]):[]),...(novoApk28()?[...Array(8)].map((_,i)=>["ola_"+i,"oi",.12+i/8*.7,self.Android?.runEasy?480:360,{bare:1}]):[]),...(self.Android?.ouveTem?[["abre_0","pulos",.17,self.Android?.runEasy?480:360,{bare:1}],["abre_1","mortal",.2,self.Android?.runEasy?480:360,{bare:1}]]:[])];
async function shot(name,u,size,o){if(o?.justo)o={...o,view:await enquadra(name,u,o)};const img=await petSnap(name,u,{size,...o}),c=document.createElement("canvas");c.width=c.height=size;c.getContext("2d").drawImage(img,0,0,size,size);return c}
const lookKey=()=>JSON.stringify([look(),[...new Set(SHOP.map(q=>q[4]))].filter(k=>k!=="scene").map(k=>xt()[k]),phase(),Math.round(evo().g*25),Math.round(evo().m*8),Math.round(evo().f*8),myPet(streakInfo().best),VERSAO,!!self.Android?.avisos,!!self.Android?.moneyTable,!!self.Android?.runEasy]);
let lookBusy=false;
async function sendLook(){
  if(!self.Android?.look||lookBusy||!ready||document.hidden)return;const k=lookKey();if(mem.get("visual")===k)return;lookBusy=true;
  try{for(const[id,z,u,size,o]of(self.looksNovos?.()||LOOKS())){const c=await shot(z,u,size,o);Android.look(id,c.toDataURL("image/png").split(",")[1]);await new Promise(r=>setTimeout(r,30));if(lookKey()!==k)return}
    if(Android.lookDone())mem.set("visual",k)}catch{/* tenta de novo na próxima abertura */}finally{lookBusy=false}
}
let lookTimer;const lookSoon=()=>{if(!self.Android?.look)return;clearTimeout(lookTimer);lookTimer=setTimeout(sendLook,6000)};

/* figurinhas: contorno branco e frase, no formato que o WhatsApp pede (512 × 512, até 100 KB) */
const STICK=[["oi",.5,"Oi!","👋"],["joinha",.5,"Fechou!","👍"],["sorrisao",.5,"Boa!","😁"],["beijinho",.5,"Beijo!","😘"],["rosca",.35,"Tá pago!","💪"],["supino",.4,"Bora treinar!","🏋️"],["correr",.3,"Correndo!","🏃"],["fome",.4,"Tô com fome","🍽️"],["morder",.3,"Nham!","🍌"],["beber",.4,"Beba água!","💧"],["facepalm",.5,"Eita…","🤦"],["cochilo",.5,"Boa noite","😴"],["confete",.45,"Parabéns!","🎉"],["coracaozinho",.5,"Te amo","❤️"],["careta",.5,"Não acredito","😜"],["rei",.5,"Sou o rei","👑"]];
async function sticker([z,u,text,,o]){
  if(o)o={...o,view:await enquadra(z,u,o,.02)};
  const img=await petSnap(z,u,{size:430,bare:1,...o});await document.fonts.ready;const s=document.createElement("canvas"),q=s.getContext("2d");s.width=s.height=512;q.drawImage(img,41,8,430,430);
  const w=document.createElement("canvas"),y=w.getContext("2d");w.width=w.height=512;y.drawImage(s,0,0);y.globalCompositeOperation="source-in";y.fillStyle="#fff";y.fillRect(0,0,512,512);
  const c=document.createElement("canvas"),x=c.getContext("2d");c.width=c.height=512;for(let i=0;i<20;i++)x.drawImage(w,Math.cos(i/20*6.283)*8,Math.sin(i/20*6.283)*8);x.drawImage(s,0,0);
  let f=74;x.textAlign="center";x.lineJoin="round";do x.font=`900 ${f}px Nunito,sans-serif`;while(x.measureText(text).width>470&&(f-=2)>24);x.lineWidth=24;x.strokeStyle="#fff";x.strokeText(text,256,488);x.lineWidth=9;x.strokeStyle="#0b1511";x.strokeText(text,256,488);x.fillStyle="#ffd23f";x.fillText(text,256,488);return c;
}
/* o WebP precisa caber em 100 KB */
function webp(c){for(const q of[.9,.75,.6,.45,.3]){const u=c.toDataURL("image/webp",q);if(!u.startsWith("data:image/webp"))return null;const b=u.split(",")[1];if(b.length*.75<98000)return b}return null}
function stickerBox(){
  const o=overlay("figuras"),bar=el("div","gtop"),g=el("div","figs"),n=el("p","dica2","Fazendo as figurinhas…"),x=button("✕",()=>closeLayer(o),"sair"),done=[];o.className="jogao claro";x.setAttribute("aria-label","Voltar");bar.append(x,el("b",null,"Figurinhas do "+esc(zName())));
  const all=button("💬 Pôr no WhatsApp",async()=>{
    if(!self.Android?.stickers)return toast("O pacote no WhatsApp precisa do APK novo. Você ainda pode tocar em uma para compartilhar.");all.disabled=true;
    try{const tray=document.createElement("canvas");tray.width=tray.height=96;tray.getContext("2d").drawImage(done[0],0,0,96,96);const list=done.map((c,i)=>({w:webp(c),e:STICK[i][3],t:STICK[i][2]})).filter(s=>s.w);if(list.length<3)throw 0;const err=Android.stickers(zName(),tray.toDataURL("image/png").split(",")[1],JSON.stringify(list));if(err)toast(err)}
    catch{toast("Não consegui montar o pacote.")}all.disabled=false},"primary wide");all.disabled=true;o.append(bar,n,g,all);
  (async()=>{for(const s of STICK){if(!o.isConnected)return;try{const c=await sticker(s);done.push(c);const b=button("",()=>{const u=c.toDataURL("image/png");if(self.Android?.shareImage)Android.shareImage(u.split(",")[1]);else{const l=el("a");l.href=u;l.download="figurinha.png";l.click()}});b.setAttribute("aria-label","Compartilhar figurinha: "+s[2]);b.append(c);g.append(b)}catch{done.push(null)}await new Promise(r=>setTimeout(r,20))}
    if(done.some(c=>!c)){n.textContent="Algumas figurinhas falharam. Feche e abra de novo.";return}n.textContent="Toque em uma para compartilhar, ou leve todas para o WhatsApp.";all.disabled=false})();
}

/* despertador: toca de verdade no Android, com ele pulando e falando */
const DOW1=["D","S","T","Q","Q","S","S"],WAKE_SAY=["Bom dia! Levanta, dorminhoco!","Acorda! O treino não se faz sozinho!","Bom dia! Bora beber um copão de água!","Levanta que eu já tô pulando!","Uh uh ah ah! Hora de acordar!"];
const wakeState=()=>{try{return JSON.parse(self.Android?.wake?.()||"null")}catch{return null}};
function wakeCard(box){
  const s=wakeState();box.replaceChildren();if(!s)return box.append(el("p","note",self.Android?"O despertador precisa do APK novo.":"O despertador funciona no app do celular."));
  const t=el("input"),days=el("div","dias"),set=(on,h=s.h,m=s.m,w=s.w)=>{Android.wakeSet(on,h,m,w,JSON.stringify(WAKE_SAY));setTimeout(()=>wakeCard(box),250)};t.type="time";t.value=hm(s.h*60+s.m);t.setAttribute("aria-label","Horário do despertador");t.onchange=()=>{const[h,m]=t.value.split(":").map(Number);if(!isNaN(h))set(s.on,h,m)};
  DOW1.forEach((d,i)=>{const on=s.w>>i&1,b=button(d,()=>{const w=s.w^1<<i;if(!w)return toast("Deixe pelo menos um dia.");set(s.on,s.h,s.m,w)},on?"primary":"");b.setAttribute("aria-label",["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"][i]);b.setAttribute("aria-pressed",!!on);days.append(b)});
  const g=el("div","grid2");g.append(button(s.on?"✅ Ligado":"⏰ Ligar",()=>set(!s.on),s.on?"":"primary"),button("Testar em 10 s",()=>{Android.wakeTest();toast("Apague a tela e espere 10 segundos.")}));
  box.append(t,days,g,el("p","note",`${s.on&&s.next?`Próximo toque: ${esc(s.next)}. `:""}O ${esc(zName())} aparece pulando e fala com você. Soneca de 5 minutos. Se não responder, ele chama de novo até 6 vezes.`));
}

/* ---------- montagem ---------- */
const slotsMais=self.moreSlots;self.moreSlots=()=>[...slotsMais(),...(self.Android?.look?[{id:"resumo",t:1140,w:["0"],txt:`${zName()} preparou o resumo da sua semana 📅`}]:[])];
function buildFora(){
  if($("desafioBox"))return;
  const w=el("div","card");w.id="resumoBox";w.hidden=true;$("streak").after(w);
  $("v-hist").append(fold("🏁 Desafio de 30 dias","desafioBox"));$("ligaBox").closest("details").before($("desafioBox").closest("details"));
  weekBtn();
  $("rotBox").closest("details").after(fold("⏰ Zeca te acorda","wakeBox"));$("wakeBox").closest("details").addEventListener("toggle",()=>wakeCard($("wakeBox")));wakeCard($("wakeBox"));
}
function renderFora(){
  if(!$("desafioBox"))return;
  const b=$("resumoBox"),due=weekDue();if(b.hidden===due){b.hidden=!due;b.replaceChildren();if(due)b.append(el("p",null,`<b>${esc(zName())}:</b> sua semana está pronta. Quer ouvir?`),button("📅 Ver o resumo",weekBox,"primary wide"))}
  challengeCard($("desafioBox"));const q=challenge(),k="desafioHoje";let h=$(k);if(!q)h?.remove();else{if(!h){h=button("",()=>{show("hist");openPart("desafioBox")},"wide");h.id=k;$("maisHoje").prepend(h)}h.innerHTML=`${q.def[1]} Desafio: ${q.ok} de ${NEED} dias${q.won?" · pegue o prêmio!":""}`}
  lookSoon();
}
const weekBtn=()=>{const r=$("report");if(r&&!r.querySelector("button"))r.append(button("📅 O Zeca conta a semana",weekBox,"wide"))};$("t-hist")?.addEventListener("click",weekBtn);
const vivoRender=self.renderIdeias;self.renderIdeias=()=>{vivoRender();renderFora()};
const vivoReady=self.afterReady;self.afterReady=()=>{vivoReady();buildFora();renderFora()};
const backBase=self.onBack;self.onBack=()=>{if($("dlg").open)return backBase();for(const id of["semana_","figuras"]){const n=$(id);if(n){closeLayer(n);return true}}return backBase()};
(()=>{const css=document.createElement("style");css.textContent=`
#figuras{background:var(--bg);color:var(--fg);overflow-y:auto;touch-action:pan-y}.figs{padding-bottom:14px}#figuras>*{width:100%;max-width:480px}.figs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.figs button{padding:4px;background:#2c4a3d;border:0;border-radius:16px}.figs canvas{width:100%;display:block}.dica2{margin:0;text-align:center;color:var(--muted)}#figuras>.primary{position:sticky;bottom:0}
.dias{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:10px 0}.dias button{padding:10px 0}#wakeBox input{font-size:34px;font-weight:900;text-align:center}
`;document.head.append(css)})();
if(ready)self.afterReady();
