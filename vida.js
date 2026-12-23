/* ---------- o Zeca vivo: tempo lá fora, lembranças, conversa por voz e o que faz em cada aba ---------- */
Z("consertar","Consertar","fala",2800,{a:"- frente alto2 frente alto2 frente -",p:"🔧 mao",e:"grande normal grande",m:"lingua",q:"",r:"0 -3 3 -3 0"});
Z("parafuso","Apertar o parafuso","fala",2600,{a:"- meio frente2 meio frente2 -",p:"🪛 mao",e:"desconfia",m:"onda"});
Z("grafico","Mostrar o gráfico","fala",2800,{a:"- alto2 alto alto2 -",p:"📈 mao",e:"grande brilho feliz",m:"ri",o1:"0 10 -8 0"});
Z("pontos","Conferir os números","fala",2600,{a:"- queixo queixo queixo -",p:"🔢 pensa",e:"desconfia grande",m:"onda"});
FAZ.hist=["lupa","grafico","professor","calculo","pontos"];FAZ.meta=["consertar","parafuso","consertar","ajeitar"];
FAZ.treino=["rosca","supino","agacha","corda","musculo","along","peso","socos"];

/* ---- sente o clima ---- */
const tempoDe=c=>c>=95?"chuva":c>=51&&c<=67||c>=80&&c<=82?"chuva":c>=71&&c<=86?"neve":c>=2&&c<=48?"nuvem":"limpo";
weather=async force=>{
  const x=xt();if(!x.cidade||semNet()||!force&&(Date.now()-climaAt<6e5||x.clima?.d===todayK()&&Date.now()-(x.clima.h||0)<108e5))return;climaAt=Date.now();
  try{const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${x.cidade.a}&longitude=${x.cidade.o}&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability,precipitation&daily=temperature_2m_max&timezone=auto&forecast_days=2`,{signal:AbortSignal.timeout(12000)})).json(),t=+j.daily?.temperature_2m_max?.[0],c=j.current;
    if(isFinite(t))saveXt(y=>{y.clima={d:todayK(),t,h:Date.now(),...(Array.isArray(j.hourly?.temperature_2m)?{hs:j.hourly.temperature_2m.slice(0,48).map((g,i)=>[r1(+g),Math.round(+j.hourly.precipitation_probability?.[i]||0),r1(+j.hourly.precipitation?.[i]||0)])}:{}),...(c&&isFinite(+c.temperature_2m)?{a:Math.round(+c.temperature_2m),c:tempoDe(+c.weather_code)}:{})}});ceu()}catch{if(force)toast("Não consegui ver a temperatura agora.")}
};
/* o que o tempo faz com ele: [grupo de animações, falas] */
function clima(){
  const c=xt().clima;if(c?.d!==todayK()||Date.now()-(c.h||0)>216e5)return null;const a=c.a??c.t;
  if(c.c==="chuva")return{id:"chuva",z:["guardachuva","chuva"],say:["Tá chovendo aí! Peguei meu guarda-chuva.","Com essa chuva, hoje a corrida é na esteira?"]};
  if(a>=30)return{id:"calor",z:["calor","sede4"],say:[`${a} graus! Tô derretendo. Bora beber água?`,"Que calor! Corrida só cedo ou no fim da tarde."]};
  if(a<=15)return{id:"frio",z:["frio"],say:[`Brrr, ${a} graus! Botei meu cachecol.`,"No frio a gente esquece da água. Bebe um copo comigo?"]};
  return null;
}
const festaClima=self.festive;self.festive=x=>{const f=festaClima(x);if(!f.neck&&clima()?.id==="frio")f.neck="cachecol";return f};
self.onWhere=()=>{const[a,o]=String(self.Android?.where?.()||"").split(",").map(Number);if(!isFinite(a)||!isFinite(o)||!a&&!o)return toast("Não consegui pegar o lugar. Escolha a cidade.");saveXt(x=>{x.cidade={n:"Onde estou",a,o}});weather(true)};
const cidadeAntes=pickCity;pickCity=()=>{if(!self.Android?.whereAsk)return cidadeAntes();const a=dialog("Tempo lá fora",'<p class="note">O Zeca sente a chuva, o calor e o frio de onde você está. Só um lugar aproximado (cerca de 10 km) vai para o serviço de clima.</p>');a.append(button("📍 Usar onde estou",()=>{$("dlg").close();Android.whereAsk()},"primary"),button("Escolher a cidade",()=>{$("dlg").close();cidadeAntes()}));if(xt().cidade)a.append(button("Desligar",()=>{$("dlg").close();saveXt(x=>{delete x.cidade;delete x.clima});ceu()}));a.closeBtn()};

/* ---- lembra de você: só com o que está registrado ---- */
function lembra(){
  const out=[],k=todayK(),on=dayAt(-1),logs=tr().logs,nome=id=>exName(id).toLowerCase(),wd=new Date().getDay();
  const ult=logs.at(-1);if(ult&&ult.d>=dayAt(-3)&&ult.d<k){const antes=logs.slice(0,-1);for(const e of ult.ex){const m=Math.max(...e.sets.map(s=>num(s.kg))),b=Math.max(0,...antes.flatMap(l=>l.ex.filter(q=>q.id===e.id).flatMap(q=>q.sets.map(s=>num(s.kg)))));if(b&&m>b){out.push(`${ult.d===on?"Ontem":"No último treino"} você bateu ${kgFmt(m)} kg em ${nome(e.id)}. Ainda tô orgulhoso!`);break}}}
  for(let i=1;i<=6;i++){const d=dayAt(-i),q=day(d).items.find(n=>/pizza|lanche|hamb|a[çc]a[íi]|sushi|churrasco|chocolate|sorvete/i.test(n.n));if(q){const dia=["domingo","segunda","terça","quarta","quinta","sexta","sábado"][new Date(d+"T12:00:00").getDay()];out.push(i===1?`Ainda tô pensando naquela ${/pizza/i.test(q.n)?"pizza":"comida"} de ontem…`:`Lembra de ${dia}? ${q.n.split(",")[0].slice(0,28)}… tava bom demais.`);break}}
  const plano=[1,3,5].filter(d=>d<wd),seg=mondayOf(k),falta=plano.filter(d=>{const q=new Date(seg+"T12:00:00");q.setDate(q.getDate()+d-1);return!day(iso(q)).train});if(logs.length>3&&falta.length)out.push(`Faltou o treino de ${["","segunda","","quarta","","sexta"][falta.at(-1)]}. Dá para encaixar hoje?`);
  const run=tr().runs.at(-1);if(run&&run.d>=dayAt(-4)&&run.d<k&&run.m>500)out.push(`A corrida de ${(run.m/1000).toFixed(1).replace(".",",")} km ficou guardada aqui comigo.`);
  const p=(data.corpo?.log||[]).filter(e=>num(e.peso)>0);if(p.length>1){const d=num(p.at(-1).peso)-num(p[0].peso);if(Math.abs(d)>=1)out.push(`Desde ${br(p[0].d)} você ${d<0?"perdeu":"ganhou"} ${kgFmt(Math.abs(Math.round(d*10)/10))} kg. Eu tava lá!`)}
  const dias=Object.keys(data).filter(q=>/^\d{4}-/.test(q)&&day(q).items.length).sort(),n=dias.length;if(n>=30&&n%10===0)out.push(`Já são ${n} dias que a gente registra junto.`);
  const s=xt().sleep[k];if(s&&s<6)out.push(`Dormimos só ${hText(s)}. Hoje a gente deita mais cedo?`);
  return out;
}
const SONECA=["Zzz… só mais cinco minutinhos…","Uaaah… já é de manhã?","Psiu… dorme também!"];
const falasAntes=self.zecaSays;self.zecaSays=()=>{if(zecaMode()==="sono")return[SONECA[new Date().getHours()%3]];const a=falasAntes();if(a.length)return a;const c=clima();return c?[one(c.say)]:[]};
const topicsAntes=topics;topics=s=>{const t=topicsAntes(s),l=lembra();if(l.length)t.push({id:"lembra",peso:60,say:l});return t};

/* ---- cada aba e cada hora: tempo de vez em quando ---- */
const fazAntes=atividade;atividade=()=>{const c=clima(),p=zecaVivo();if(p&&c&&!Solto.poleiro?.lat&&!Solto.some&&zecaMode()==="normal"&&Math.random()<.35)return p.play(one(c.z),{quiet:1});fazAntes()};
/* dormindo: tocar nele acorda por um instante */

/* ---- conversa por voz: você fala, ele responde em macaquês, com o texto no balão ---- */
self.conversa=async t=>{
  t=String(t||"").trim();if(!t||asking)return;self.userTouched=true;const p=zecaVivo();p?.play("escutar",{quiet:1});self.zDiz("Hmm…",{voz:false});
  const r=await zecaResponde(t);talk.push({me:1,t},{t:r.say});talk=talk.slice(-12);p?.play("falar",{quiet:1});self.zDiz(r.say);
  if(r.items.length)confirmItems(r.items.map(i=>({...i,meal:$("meal").value})));
};
const falaCom=()=>{if(!self.Android?.listen)return chat();self.speechTo=conversa;Android.listen("Fale com o Zeca")};
const zecaAntes=homeZeca;homeZeca=()=>{zecaAntes();const b=$("streak");if(b&&!b.querySelector(".papear")){const h=button("💬",falaCom,"papear");h.setAttribute("aria-label","Conversar com o Zeca por voz");b.append(h)}};
(()=>{const css=document.createElement("style");css.textContent=`
#streak .papear{position:absolute;left:2px;bottom:112px;width:auto;padding:9px 14px;border-radius:99px;background:var(--card);font-size:14px;font-weight:800;display:flex;gap:8px;align-items:center}#streak .papear::after{content:"Conversar"}#streak .papear .ic{margin:0;width:20px;height:20px}
#zfala{max-width:min(270px,76vw)}
`;document.head.append(css)})();
