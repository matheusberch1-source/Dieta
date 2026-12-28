/* ---------- o Zeca responde e faz pelo celular, sem internet; "o que tem de janta?" no topo; telas só com o que é usado ---------- */

/* ---- fazer: o que se pede falando vira ação ---- */
const pegaKg=t=>{const m=/(\d{2,3}(?:[.,]\d{1,2})?)\s*(kg|quilos?)?/.exec(t);const v=m?+m[1].replace(",","."):0;return v>=35&&v<=250?r1(v):0};
function guardaPeso(v){const h=todayK(),l=(data.corpo?.log||[]),a=l.find(e=>e.d===h);save("corpo",{...data.corpo,log:[...l.filter(e=>e.d!==h),{cintura:0,braco:0,...a,d:h,peso:v}].sort((x,y)=>x.d.localeCompare(y.d))})}
const proxTreino=()=>{const l=plansNow(),w=new Date().getDay();for(let i=0;i<7;i++){const p=l.find(q=>q[0]===(w+i)%7);if(p)return{p,i}}return null};
const quandoT=i=>i===0?"hoje":i===1?"amanhã":["domingo","segunda","terça","quarta","quinta","sexta","sábado"][(new Date().getDay()+i)%7];
const LEVA=[[/corrida|correr|esteira/,"treino","Corrida","corrida"],[/treino|musculacao|academia/,"treino","","seu treino"],[/fatura|cartao|cartoes/,"fin","Cartões de crédito","seus cartões"],[/banco|saldo/,"fin","Saldo e bancos","seus bancos"],[/financ|dinheiro|gastos/,"fin","","Finanças"],[/progresso|grafico|evolucao/,"hist","","seu progresso"],[/ajuste|configura/,"meta","","os Ajustes"],[/despertador|avisos?|lembrete/,"meta","Avisos e despertador","os avisos"],[/hoje|inicio|tela inicial/,"hoje","","a tela Hoje"]];
function fazJa(txt){
  const t=norm(txt).replace(/\s+/g," ").trim();if(/\?\s*$/.test(String(txt))||/^(?:quant|qual|como|quando|posso|devo|por ?que|o que|preciso|sera)/.test(t))return null;
  if(/\bcreatina\b/.test(t)&&/\b(?:tomei|ja foi|tomada|marca|ja tomei)\b/.test(t)&&!/\bnao\b/.test(t)){if(!self.Android?.creatineTook)return null;Android.creatineTook(true);setTimeout(()=>self.renderCreatine?.(),250);return"Creatina de hoje marcada. Não te lembro mais hoje."}
  const w=waterIn(txt);if(w&&!w.rest&&/bebi|tomei|agua/.test(t)&&!/falta|meta|media/.test(t)){drink(w.ml);const f=goals().w-day(todayK()).water;return`Bebi junto! Mais ${pt(w.ml)} ml. ${f>0?`Faltam ${pt(f)} ml hoje.`:"Água do dia fechada!"}`}
  if(/\b(?:pesei|peso|pesando|balanca)\b|\bestou com \d+.*(?:kg|quilo)|\bto com \d+.*(?:kg|quilo)/.test(t)&&!/\b(?:supino|agachamento|carga|halter|comida|prato|rosca|leg|barra)\b/.test(t)){const v=pegaKg(t);if(v){const a=weights(90).at(-1);guardaPeso(v);const d=a?r1(v-a.y):0;return`Anotei ${numC(v)} kg.${a&&Math.abs(d)>=.1&&Math.abs(d)<15?` ${numC(Math.abs(d))} kg ${d<0?"a menos":"a mais"} que na última vez.`:""}`}}
  if(/\bme (?:acorda|acorde|desperta)\b|\bdespertador\b.*\d/.test(t)){const m=/(\d{1,2})(?:\s*(?:h|:|horas?)\s*(?:e\s*)?(\d{2}|meia)?)?/.exec(t),s=wakeState();if(m&&+m[1]<24&&s&&self.Android?.wakeSet){let h=+m[1];const n=m[2]==="meia"||/e meia/.test(t)?30:+(m[2]||0);if(/da (?:tarde|noite)/.test(t)&&h<12)h+=12;if(n<60){Android.wakeSet(true,h,n,s.w,JSON.stringify(WAKE_SAY));return`Despertador ligado para ${hm(h*60+n)}, nos dias que você já escolheu.`}}vaiPara("meta","Avisos e despertador");return"Abri o despertador para você escolher a hora."}
  if(/\b(?:apaga|apague|tira|remove|desfaz)\b.*\b(?:ultim[oa]|isso)\b/.test(t)){const h=todayK(),d=day(h),i=d.items.at(-1);if(!i)return"Não tem comida registrada hoje.";d.items.pop();save(h,d);toast(`Tirei: ${i.n}`,()=>{const x=day(h);x.items.push(i);save(h,x)});return`Tirei ${i.n}.`}
  if(/\b(?:comec\w*|inici\w*|bora|vamos|quero|vou)\b.*\b(?:trein\w*|malhar)\b/.test(t)&&!/amanha|nao\b/.test(t)){if(session()){show("treino");return"Seu treino já está aberto. Bora!"}const q=proxTreino();if(!q)return null;show("treino");sub="musc";startSession(q.p[1],q.p[2]);return`Abri ${q.p[1]}. Bora!`}
  if(/\b(?:abre|abra|abrir|mostra|mostrar|vai (?:para|pra)|ir (?:para|pra)|quero (?:ver|correr)|comec\w* a? ?corr\w*|bora correr|vou correr|inici\w* (?:a )?corrida)\b/.test(t)){const l=LEVA.find(q=>q[0].test(t));if(l){vaiPara(l[1],l[2]);return`Abri ${l[3]}.`}const q=t.replace(/^.*?\b(?:abre|abra|abrir|mostra|mostrar|quero ver|vai para|vai pra)\s+(?:o |a |os |as |minha |meu )?/,""),a=lugares().find(x=>q.length>3&&norm(x.n+" "+x.s).includes(q));if(a){vaiPara(a.t,a.alvo);return`Abri ${a.n}.`}}
  return null;
}

/* ---- saber: perguntas comuns, respondidas com os registros e com o básico de treino e comida ---- */
const SABER_=[
 [/descans\w*.*(?:serie|treino)|(?:tempo|quanto).*descans/,()=>"Entre séries, 1 min e meio a 3 min nos exercícios grandes, como supino e agachamento, e 1 min nos menores. No treino eu conto para você."],
 [/quantas (?:series|repeticoes)|repeticoes devo|series devo/,()=>"Para crescer, 3 séries de 8 a 12 repetições já funcionam bem. A última repetição tem que ser difícil, mas com o movimento certo. Fechou 12 nas três? Suba a carga."],
 [/(?:perder|secar|tirar|queimar) (?:a |minha )?(?:barriga|gordura)|barriga (?:chapada|tanquinho)/,()=>"Não dá para escolher de onde sai a gordura. O que resolve é fechar as calorias do dia, bater a proteína, treinar e dormir bem. Abdominal fortalece, mas sozinho não seca."],
 [/creatina.*(?:engord|incha|agua|rim|serve|faz|melhor hora|horario)|(?:para|pra) que serve.*creatina/,()=>"Creatina não engorda. Ela põe um pouco de água dentro do músculo, então a balança pode subir cerca de 1 kg no começo. Vale tomar todo dia, em qualquer horário. Quem tem problema nos rins deve falar com o médico antes."],
 [/\bwhey\b.*(?:engord|precis|serve|faz|melhor hora|horario|tomar)|(?:preciso|devo).*whey/,()=>`Whey é só proteína prática, não é obrigatório. Se a comida não fechar sua meta de ${pt(goals().p)} g, uma dose ajuda.`],
 [/(?:ganhar|crescer|aumentar).*(?:musculo|massa|braco|perna|peito)|hipertrofia|ficar (?:forte|grande)/,()=>`Três coisas: subir a carga aos poucos, bater ${pt(goals().p)} g de proteína por dia e dormir 7 horas ou mais. Sem faltar, em 8 a 12 semanas já aparece.`],
 [/(?:dor|dolorid)\w*.*(?:muscul|treino|depois)|dor muscular/,()=>"Dor muscular 1 ou 2 dias depois do treino é normal. Pode treinar outro músculo. Dor na junta ou que aumenta não é: pare e procure um profissional."],
 [/carboidrato.*(?:noite|engord)|(?:comer|jantar) (?:a |de )?noite engord|arroz.*engord|engord\w*.*(?:noite|arroz|pao)/,()=>"Não é a hora nem o arroz que engorda, é o total do dia passar da conta. Pode jantar arroz sem medo se couber nas calorias."],
 [/(?:treinar|treino) (?:em )?jejum/,()=>"Para um treino leve, sem problema. Para carga pesada, uma banana ou um pão 1 hora antes costuma render mais. Se sentir tontura, pare e coma algo."],
 [/quantas horas.*dorm|quanto.*(?:devo|preciso) dormir/,()=>"De 7 a 9 horas. Dormindo menos que isso, a fome aumenta e a força cai."],
 [/ressaca/,()=>"Água, comida leve e descanso. Hoje não é dia de carga pesada."],
 [/sem tempo|pouco tempo/,()=>"Faça só os 3 primeiros exercícios do dia. Treino curto feito vale mais que treino perfeito que não saiu."],
 [/motiv|desanim|preguica|sem vontade|nao quero treinar|desistir/,()=>{const n=tr().logs.length;return`${n>3?`Você já fez ${n} treinos. `:""}Combina comigo: só 10 minutos. Se ainda não quiser depois disso, pode ir embora. Quase ninguém vai.`}],
 [/piada|me faz rir|conta uma/,()=>one(["Por que o cachorro foi para a academia? Para ficar mais au-tlético.","O que o ovo falou para o frango? Relaxa, somos a mesma proteína.","Qual o exercício preferido da batata? Purê e simples: agachamento.","Dieta de segunda-feira é igual banana verde: ninguém sabe quando vai amadurecer."])],
 [/quem (?:e|eh) voce|seu nome|qual (?:o )?teu nome/,()=>`Sou o ${zName()}! Cuido da sua comida, do seu treino e do seu dinheiro. Quanto mais você treina, mais eu cresço.`],
 [/(?:o que|oq|que) (?:mais )?(?:voce|vc) (?:sabe|consegue|pode|faz)|me ajuda|ajuda\b|como (?:eu )?(?:uso|falo)/,()=>"Escreva assim: “tem arroz, feijão e frango de janta”, “comi 2 ovos”, “bebi 500 ml”, “gastei 30 no mercado”, “tirei 30 do banco”, “começar treino”, “quanto falta hoje?” ou “como faço supino?”. Tudo isso funciona sem internet."],
 [/^(?:tudo bem|tudo bom|como (?:vai|voce esta|vc ta|ce ta)|beleza|blz)/,()=>{const s=streakInfo().streak;return`Tudo ótimo! ${s>1?`Já são ${s} dias seguidos juntos. `:""}E você, já comeu?`}],
 [/^(?:tchau|ate (?:mais|logo|amanha)|falou|vou dormir)/,()=>nowMin()>1140?"Boa noite! Dorme bem que o músculo cresce dormindo.":"Até já! Qualquer coisa, me chama."],
];
const GRUPOS=[["Peito",/peito|peitoral/],["Costas",/costas|dorsa/],["Ombros",/ombro/],["Bíceps",/biceps|braco/],["Tríceps",/triceps/],["Quadríceps",/quadriceps|perna|coxa/],["Posterior de coxa",/posterior/],["Glúteos",/gluteo|bunda/],["Panturrilha",/panturrilha/],["Abdômen",/abdomen|abdominal|barriga/],["Trapézio",/trapezio/],["Antebraço",/antebraco/]];
/* acha o exercício pelo nome falado; primeiro os que estão no treino da pessoa */
function achaEx(t){
  const pul=/^(?:como|faco|fazer|faz|se|o|a|os|as|de|do|da|no|na|um|uma|eu|exercicio|recorde|meu|minha|qual|foi|carga|ultima|ultimo|certo|corretamente|direito|explica|ensina|jeito|e|quanto|estou|levantando|peso|com|em|maior|me)$/,w=norm(t).replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(x=>x&&!pul.test(x));if(!w.length||!exs.length)return null;
  const meus=new Set([...plansNow().flatMap(p=>p[2].map(q=>Array.isArray(q)?q[0]:q)),...tr().logs.slice(-20).flatMap(l=>l.ex.map(e=>e.id))]);let b=null;
  for(const e of exs){const n=" "+norm(exName(e[0]));let c=0;for(const x of w)if(n.includes(" "+x.replace(/s$/,"")))c++;if(!c||c<w.length*.6)continue;const v=c*3+(meus.has(e[0])?4:0)+(/reto com barra|livre com barra|com barra/.test(n)?.6:0)-n.length*.02;if(!b||v>b.v)b={e,v}}
  return b?.e||null;
}
function sabeJa(txt){
  const t=norm(txt).replace(/[?!.]+/g," ").replace(/\s+/g," ").trim(),h=todayK(),d=day(h),g=goals(),R=x=>pt(Math.round(x)),lista=k=>{const l=day(k).items;if(!l.length)return k===h?"Hoje ainda não tem comida registrada.":"Nesse dia não tem comida registrada.";const n=l.map(i=>i.n.split(/[,(]/)[0].trim().toLowerCase());return`${k===h?"Hoje":"Ontem"} você comeu ${junta([...new Set(n)].slice(0,8))}. Deu ${R(total(day(k),"k"))} kcal e ${R(total(day(k),"p"))} g de proteína.`};
  if(/^(?:me diz )?que horas(?: sao| tem| e| eh)?(?: agora)?$|^horas? sao/.test(t))return`São ${hm(nowMin())}.`;
  if(/^que dia|dia (?:e|eh) hoje|data de hoje/.test(t))return`Hoje é ${new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}.`;
  if(/(?:o que|oq) (?:eu )?(?:ja )?comi|quanto (?:eu )?(?:ja )?comi|(?:ja )?comi quanto/.test(t)&&!/semana|mes|ano|vezes|prote|calori|carbo/.test(t))return lista(/ontem/.test(t)?dayAt(-1):h);
  /* metas e o que falta */
  const meta=/\bmeta\b|devo (?:comer|beber|tomar)|preciso (?:comer|beber|tomar)|por dia\b/.test(t)&&!/media|passad/.test(t),falta=/falta|resta|ainda (?:posso|preciso)/.test(t);
  if(/agua/.test(t)&&(meta||falta)){const f=g.w-d.water;return`Sua meta é ${pt(g.w)} ml de água. ${f>0?`Você bebeu ${pt(d.water)} ml e faltam ${pt(f)} ml.`:"Hoje já fechou!"}`}
  if(/prote/.test(t)&&(meta||falta)&&!entende(t.replace(/.*prote\w*/,"")).out.length){const f=g.p-total(d,"p");return`Sua meta é ${pt(g.p)} g de proteína. ${f>1?`Hoje faltam ${R(f)} g.`:"Hoje já fechou!"}`}
  if(/calori|kcal/.test(t)&&(meta||falta)){const f=g.k-total(d,"k");return`Sua meta é ${pt(g.k)} kcal. ${f>=0?`Hoje ainda cabem ${R(f)}.`:`Hoje passou ${R(-f)}.`}`}
  if(/\bpassos?\b/.test(t)&&!/semana|mes|receita/.test(t)){const n=/ontem/.test(t)?day(dayAt(-1)).steps:d.steps;return n?`${/ontem/.test(t)?"Ontem foram":"Hoje são"} ${pt(n)} passos. ${n>=stepGoal()?"Meta batida!":`Faltam ${pt(stepGoal()-n)} para a meta.`}`:"Ainda não tenho os passos desse dia."}
  if(/engord/.test(t)){const q=SABER_.find(q=>q[0].test(t));if(q)return q[1]()}
  /* quanto tem na comida */
  if(/calori|kcal|prote|carbo|gordura|engorda/.test(t)&&!/\b(?:hoje|ontem|semana|mes|ano|comi|media)\b/.test(t)){const q=t.replace(/\b(?:quant[ao]s?|qual|a|o|e|de|calorias?|kcal|proteinas?|carboidratos?|carbo|gorduras?|tem|ha|existe|em|no|na|do|da|dos|das|num|numa|engorda|muito|informacao|valor)\b/g," ").replace(/\s+/g," ").trim(),l=q.length>1?entende(q).out:[];
    if(l.length)return l.slice(0,3).map(i=>`${i.n.split(/[(]/)[0].trim()} (${pt(i.g)} g): ${R(i.k)} kcal, ${numC(r1(i.p))} g de proteína, ${numC(r1(i.c||0))} g de carboidrato e ${numC(r1(i.l||0))} g de gordura`).join(". ")+"."}
  /* treino */
  if(/ultimo treino|treinei (?:por ultimo|quando)|quando (?:foi|treinei)/.test(t)){const l=tr().logs.at(-1);return l?`Seu último treino foi ${diasTxt(diaN(h)-diaN(l.d))}: ${l.name||l.n||"treino"}, com ${l.ex.length} exercícios.`:"Ainda não tem treino registrado."}
  if(/proximo treino|quando (?:e|eh) .*treino|treino (?:de )?amanha/.test(t)){const q=proxTreino(),fez=tr().logs.some(l=>l.d===h);if(!q)return"Ainda não tem treino montado.";if(q.i===0&&fez){const w=new Date().getDay();for(let i=1;i<8;i++){const p=plansNow().find(z=>z[0]===(w+i)%7);if(p)return`O próximo é ${p[1]}${i<2?", "+quandoT(i):""}.`}}return`O próximo é ${q.p[1]}${q.i<2?", "+quandoT(q.i):""}.`}
  if(/recorde|maior carga|quanto (?:eu )?(?:levanto|pego|faco|levantei|peguei)|carga (?:do|da|no|na)/.test(t)){const e=achaEx(t.replace(/recorde|maior carga|quanto (?:eu )?(?:levanto|pego|faco|levantei|peguei)/," "));if(e){let m=0,q=0,u="";for(const l of tr().logs)for(const x of l.ex)if(x.id===e[0])for(const s of x.sets)if(s.kg>m){m=s.kg;q=s.reps;u=l.d}return m?`${exName(e[0])}: seu recorde é ${kgFmt(m)} kg por ${q}, em ${br(u)}.`:`Ainda não tem carga anotada em ${exName(e[0])}.`}}
  if(/^como (?:eu )?(?:se )?(?:faco|faz|fazer|executo)|como (?:e|eh) (?:o|a) |me ensina|explica/.test(t)){const e=achaEx(t);if(e){const c=exHow(e).slice(0,3).join(" ").replace(/\s+/g," ");setTimeout(()=>exInfo(e[0]),600);return`${exName(e[0])}: ${c.length>330?c.slice(0,c.lastIndexOf(".",330)+1||330):c}`}}
  if(/exercicios?|treinar|trabalha/.test(t)){const m=GRUPOS.find(q=>q[1].test(t));if(m&&exs.length){const meus=new Set(plansNow().flatMap(p=>p[2].map(q=>Array.isArray(q)?q[0]:q))),l=exs.filter(e=>e[2]===m[0]),a=[...l.filter(e=>meus.has(e[0])),...l.filter(e=>!meus.has(e[0])&&/barra|halter|polia|maquina/.test(norm(e[3])))].slice(0,4);return`Para ${m[0].toLowerCase()}: ${junta(a.map(e=>exName(e[0]).toLowerCase()))}.${meus.has(a[0]?.[0])?" O primeiro já está no seu treino.":""}`}}
  if(/^dormi (?:mal|pouco)/.test(t))return"Poxa. Hoje mantenha a carga, sem buscar recorde, e tente deitar uma hora mais cedo.";
  for(const[r,f]of SABER_)if(r.test(t))return f();
  return null;
}
/* quando não é com ele: diz a verdade, sem falar de outra coisa */
const naoSei=()=>`Essa eu ainda não sei responder${semNet()?" sem internet":""}. Pergunte de comida, água, treino, corrida, sono, peso ou dinheiro.`;
const comNet=()=>!!sample&&!semNet();
const aquiLimpo=zecaAqui;zecaAqui=function(txt){
  const s=sabeJa(txt);if(s)return{fala:s};const t=norm(txt),r=aquiLimpo(txt);
  /* o fim da fila antiga devolvia uma frase qualquer */
  if(!r.itens&&!parseAsk(txt)&&!cruza(txt)&&!achaFato(txt)&&!/falta|resta|sobr|como (?:estou|to|tou)|meu dia|posso|cabe|e se eu|o que|suger|sugest|ideia|fome|trein|malhar|academia|substitu|lugar d|troc/.test(t)){const e=entende(txt);return{fala:e.certo&&e.out.length?`${e.out.map(i=>`${i.n.split(/[(]/)[0].trim()} (${pt(i.g)} g) tem ${Math.round(i.k)} kcal e ${numC(r1(i.p))} g de proteína`).join(". ")}. Se você já comeu, diga “comi” na frente que eu anoto.`:naoSei()}}
  return r};
/* ação e número exato saem na hora, com ou sem internet; dica geral, só quando a IA não está */
const respLimpo=zecaResponde;zecaResponde=async t=>{
  if(ready){const f=fazJa(t);if(f)return{say:f,items:[]};const s=sabeJa(t);if(s&&(!comNet()||!SABER_.some(q=>q[0].test(norm(t)))))return{say:s,items:[]}}
  return respLimpo(t)};
/* o campo da tela Hoje também faz o que se pede */
const entendeLimpo=understand;understand=async(text,q)=>{if(ready&&!q&&!busy&&!/\bagua\b|\bcomi\b/.test(norm(text||""))){const f=fazJa(text);if(f){$("text").value="";hints();msg("");self.zDiz?.(f);return"ok"}}return entendeLimpo(text,q)};

/* ---- ouvir sem internet: a folha aparece enquanto o celular escuta ---- */
let ouvePede="";
self.onOuve=(s,t)=>{
  let o=$("ouve");if(s==="fecha"){o?.remove();return}
  if(s==="abre"){o?.remove();ouvePede=t;o=el("div");o.id="ouve";o.setAttribute("role","dialog");o.setAttribute("aria-label","Ouvindo");o.innerHTML=`<div class="card"><small>sem internet · ouvindo no celular</small><h2>${esc(t)}</h2><div class="onda" aria-hidden="true">${"<i></i>".repeat(7)}</div><p aria-live="polite">Pode falar…</p><div class="grid2"></div></div>`;
    o.querySelector(".grid2").append(button("Cancelar",()=>{Android.ouvePara(false);self.speechTo=null;o.remove()}),button("Pronto",()=>Android.ouvePara(true),"primary"));document.body.append(o);zecaVivo()?.play("escutar",{quiet:1});return}
  if(!o)return;const p=o.querySelector("p");
  if(s==="som"){o.querySelectorAll(".onda i").forEach((i,n)=>i.style.transform=`scaleY(${.2+Math.min(1,+t/8)*(.5+.5*Math.sin(n*1.9+performance.now()/90))})`)}
  else if(s==="parte")p.textContent=t;else if(s==="pensando")p.dataset.fim=1;
  else if(s==="fim"){o.remove();self.onSpeech(t)}
  else if(s==="erro"){p.textContent="Não ouvi direito.";o.querySelector(".onda").remove();o.querySelector(".grid2").replaceChildren(button("✏️ Escrever",()=>{o.remove();onSemVoz(ouvePede)}),button("🎤 De novo",()=>{o.remove();Android.listen(ouvePede)},"primary"))}
};
/* não deu para ouvir: escreve, e o microfone do teclado também serve */
self.onSemVoz=t=>{form(t||"O que você quer dizer?",[["n","Escreva, ou use o microfone do teclado","text"]],v=>{if(v.n.trim())self.onSpeech(v.n)})};
let ouveEst="";
self.onOuveTem=s=>{ouveEst=s;offCard();
  if(s==="baixar"&&!semNet()&&pref("ouvePed")!=="1"&&!$("dlg").open&&!document.hidden&&!session()&&!gps()?.on){pref("ouvePed","1");const a=dialog("Quer que eu te ouça sem internet?","<p>O celular guarda o português uma vez só. Depois você fala comigo em qualquer lugar.</p>");a.append(button("Guardar tudo",()=>{$("dlg").close();semNetTudo()},"primary"),button("Depois",()=>$("dlg").close()))}
};
const guardaPac=self.semNetTudo;self.semNetTudo=()=>{if(!semNet()&&self.Android?.ouveTem&&ouveEst==="baixar")baixaFala();guardaPac()};
function baixaFala(){if(semNet())return toast("Precisa de internet só desta vez.");Android.ouveBaixa();ouveEst="baixando";offCard();toast("Guardando no celular. Pode continuar usando.");for(const s of[2e4,6e4,18e4])setTimeout(()=>Android.ouveTem(),s)}
const offLimpo=offCard;offCard=function(so){
  offLimpo(so);const c=$("offCard");if(!c||!self.Android||c.querySelector(".falaOff"))return;const b=el("div","falaOff"),novo=!!Android.ouveTem,T={pronto:"✅",baixando:"guardando…",baixar:"falta",talvez:"depende do celular",nao:"pelo teclado"}[ouveEst]||(novo?"vendo…":"arquivo novo");
  b.append(el("div","item",`<div class="t">Falar com ele</div><b>${T}</b>`));
  if(novo&&ouveEst==="baixar"){const p=c.querySelector("p");if(p?.textContent.startsWith("✅"))p.textContent="Só falta guardar a fala para usar tudo sem internet.";if(!baixando&&!c.querySelector("button"))b.append(button("Guardar tudo",()=>semNetTudo(),"primary wide"))}
  else if(novo&&(ouveEst==="talvez"||ouveEst==="nao"))b.append(el("p","note",ouveEst==="nao"?"Este celular não ouve sozinho sem internet. Sem conexão, abro o campo de escrever, e o microfone do teclado funciona se o português estiver baixado nele.":"Se a fala não funcionar sem internet, baixe o português nos ajustes de voz do celular."),button("Abrir ajustes de voz",()=>Android.ouveAjustes(),"wide"));
  else if(!novo)b.append(el("p","note","Para falar sem internet, instale o arquivo novo do app."));
  c.append(b)};

/* ---- "o que tem de janta?": o principal da tela Hoje ---- */
const refAgora=()=>{const m=nowMin();return m>=210&&m<630?"cafe":m>=630&&m<900?"almoco":"janta"},REF_N={cafe:"café",almoco:"almoço",lanche:"lanche",janta:"janta"};
function temCard(){
  if(!ready)return;let c=$("temBox");if(!c){c=el("div","card");c.id="temBox";$("reg").before(c)}
  const meal=refAgora(),ja=day(todayK()).items.some(i=>i.meal===meal);let v=null;try{v=JSON.parse(pref("temHoje")||"null")}catch{}if(v?.d!==todayK()||v.meal!==meal||ja)v=null;
  const k=[meal,ja,v?.txt||""].join("|");if(c.dataset.k===k)return;if(c.contains(document.activeElement)&&document.activeElement.value)return;c.dataset.k=k;c.replaceChildren();c.classList.toggle("feito",ja);
  c.append(el("h2",null,`🍽️ O que tem de ${REF_N[meal]}?`));if(!ja)c.append(el("p","note","Escreva ou mande a foto, e eu monto o prato."));
  c.append(button(ja?"🍽️ Montar outro prato":"✏️ Dizer o que tem",()=>pedeTem(refAgora()),(ja?"":"primary ")+"wide falaT"));
  if(ja)return;
  const f=el("form","finA temF");f.innerHTML='<input aria-label="Escrever o que tem" placeholder="Ou escreva: arroz, feijão, frango" autocomplete="off" enterkeyhint="go"><button class="primary" type="submit" aria-label="Montar o prato">✅</button>';
  f.onsubmit=e=>{e.preventDefault();const i=f.firstChild,t=i.value.trim();if(!t)return i.focus();i.value="";i.blur();montaTem(t,refAgora());temCard()};c.append(f);
  if(v){const b=button(`<span>Você disse: ${esc(v.txt.length>60?v.txt.slice(0,58)+"…":v.txt)}</span><small>toque para ver o prato</small>`,()=>montaTem(v.txt,meal),"plan wide temV");c.append(b)}
}
/* entende a lista solta, sem precisar dizer "de janta" nem "monta" */
function montaTem(t,meal){const r=leTem(t)||leTem(`tem ${t} de janta`),q=r?.txt||t,m=r&&leTem(t)?.meal||meal;return montaPratoDe(q,m)}

/* ---- telas limpas: fica à vista o que se usa todo dia; o resto abre em um toque ---- */
const mostra_={},USA={
  treino:c=>c.matches(".remonta,.treinoS,#ferrTre")||!!c.querySelector(".plan,.sess,.serie")||/^Seu treino/.test(c.querySelector("h2")?.textContent||""),
  hist:c=>["notaBox","mesBox","grafBox","calendar","summary","histMeals"].includes(c.id)||c.matches(".canto"),
  meta:c=>c.id==="upd"||c.id==="ajMetas"||c.id==="ajRelogio"||c.matches(".canto")||/^\W*(?:Usar sem internet|Avisos e despertador|Aparência)/u.test(c.querySelector("summary")?.textContent.trim()||""),
  fin:c=>c.matches(".canto")||c.id==="finBox"||!c.querySelector("#finMeses")};
const MAIS_T={treino:"Mais do treino",hist:"Ver mais do progresso",meta:"Mais ajustes",fin:"Mais de finanças"};
function enxuga(v,caixa){
  if(!caixa)return;/* o que mudou de lugar depois de marcado volta a aparecer */for(const c of caixa.querySelectorAll(".extra_,.fora_"))if(c.parentNode!==caixa)c.classList.remove("extra_","fora_");let b=caixa.querySelector(":scope>.maisL");if(pref("olhar")==="0"){b?.remove();for(const c of caixa.children)c.classList.remove("fora_");return}
  let n=0;const ab=!!mostra_[v];for(const c of caixa.children){if(c===b)continue;const s=!USA[v](c);if(c.classList.contains("extra_")!==s)c.classList.toggle("extra_",s);const h=s&&!ab;if(c.classList.contains("fora_")!==h)c.classList.toggle("fora_",h);if(s&&(c.children.length||c.textContent.trim())&&!c.hidden)n++}
  if(!n){b?.remove();return}
  if(!b){b=button("",()=>{mostra_[v]=!mostra_[v];enxugaTudo();if(!mostra_[v])b.scrollIntoView({block:"center"})},"wide maisL")}
  /* o que foi guardado vai sempre para baixo do botão */
  if(!b.isConnected)caixa.append(b);const o=ab?"810":"790";if(b.style.order!==o)b.style.order=o;
  const t=ab?"Mostrar menos":MAIS_T[v];if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=`${t}<i aria-hidden="true"></i>`;b.setAttribute("aria-expanded",ab)}
}
function enxugaTudo(){if(!ready)return;const musc=!session()&&sub==="musc";if(musc)enxuga("treino",$("treinoBody"));const pd=$("treinoBody").nextElementSibling;if(pd?.matches("details"))pd.classList.toggle("fora_",musc&&!mostra_.treino&&pref("olhar")!=="0");for(const v of["hist","meta","fin"])enxuga(v,$("v-"+v))}
const vaiLimpo=vaiPara;vaiPara=function(t,alvo){if(alvo&&alvo!=="Corrida"&&MAIS_T[t]){mostra_[t]=true;enxugaTudo()}return vaiLimpo(t,alvo)};
const abreLimpo=abreF;abreF=function(id){if(["desejos","finMeses"].includes(id)){mostra_.fin=true;enxugaTudo()}return abreLimpo(id)};
const treinoLimpo=renderTreino;renderTreino=function(...a){const r=treinoLimpo(...a);enxugaTudo();return r};
const finLimpo=finDesenha;finDesenha=function(...a){const r=finLimpo(...a);enxugaTudo();return r};
const showLimpo=show;show=(...a)=>{for(const v in mostra_)if(v!==a[0]&&!(v==="corrida"&&a[0]==="treino"))mostra_[v]=false;const r=showLimpo(...a);enxugaTudo();return r};
const renderLimpo=self.renderIdeias;self.renderIdeias=()=>{renderLimpo();if(!ready)return;temCard();enxugaTudo();olhar()};
/* destravou: ele cumprimenta já dentro do app */
self.onAbriu=()=>{if(!ready)return;self.sfx?.("aha",{volume:.45});setTimeout(()=>zecaVivo()?.play(one(["oi","pulos","sorrisao"]),{quiet:1}),260)};
const readyLimpo=self.afterReady;self.afterReady=()=>{readyLimpo();temCard();enxugaTudo();olhar();if(self.Android?.ouveTem)setTimeout(()=>Android.ouveTem(),9000)};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
.fora_{display:none!important}.extra_{order:800}.maisL{background:none;border:0;color:var(--muted);font-weight:700;font-size:15px;min-height:48px}.maisL i{display:inline-block;width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-3px) rotate(45deg);margin-left:10px}.maisL[aria-expanded=true] i{transform:translateY(2px) rotate(225deg)}
#temBox{border-color:var(--brand);border-width:2px}#temBox h2{font-size:21px;margin:0}#temBox .note{margin:4px 0 12px;text-align:left}#temBox .falaT{min-height:60px;font-size:19px;font-weight:900}#temBox .temF{padding:0;margin-top:10px;background:none;border:0}#temBox .temV{margin-top:10px;text-align:left}#temBox .temV span,#temBox .temV small{display:block}#temBox.feito{border-width:1px;border-color:var(--line)}#temBox.feito .falaT{min-height:48px;font-size:16px;margin-top:10px}
#v-hoje.olhar #streak .chest,#v-hoje.olhar #streak .gift,#v-hoje.olhar #streak #papo{display:none}
#ouve{position:fixed;inset:0;z-index:90;background:#0009;display:grid;align-items:end;padding:14px 14px calc(18px + env(safe-area-inset-bottom))}#ouve .card{text-align:center;max-width:480px;width:100%;margin:0 auto;box-sizing:border-box}#ouve small{color:var(--muted);font-weight:700}#ouve h2{font-size:22px;margin:6px 0}#ouve p{font-size:19px;font-weight:700;min-height:54px;margin:12px 0}.onda{display:flex;gap:7px;justify-content:center;align-items:center;height:56px}.onda i{width:8px;height:52px;border-radius:9px;background:var(--brand);transform:scaleY(.2);transition:transform .09s linear}
.falaOff{margin-top:6px}.falaOff .item b{white-space:nowrap}`}));
