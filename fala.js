/* ---------- versão 43: conversa sempre no assunto, lembrete na hora marcada, dia leve, treino que muda de dia e corrida contada falando ---------- */

/* ---- hora falada: "às 16h", "4 da tarde", "meio-dia e meia", "daqui a 20 minutos" ---- */
const DIA_F=["domingo","segunda","terca","quarta","quinta","sexta","sabado"];
function leHora(txt){
  let t=algarismos(norm(txt).replace(/meio[ -]dia/g,"12h").replace(/meia[ -]noite/g,"0h").replace(/(\d+|[a-z]+)( horas?)? e meia\b/g,(m,a)=>{const n=NUMS[a]??(+a||null);return n>=1&&n<=23?n+"h30":m})).replace(/\b(uma?|duas|dois|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|quinze|vinte|trinta|quarenta)\b(?=\s*(?:h\b|horas?|minutos?|min\b|da (?:tarde|noite|manha)|em ponto|$))/g,a=>NUMS[a]);
  let m,tira=[],min=null,mais=0,fixo=false;const come=x=>{tira.push(x[0]);t=t.replace(x[0]," ")};
  if(m=/\b(?:daqui (?:a |uns? )?|em |dentro de )(?:uns |umas )?(meia hora|\d+(?:\.\d+)?(?:h30)?)\s*(horas?|h\b|minutos?|min\b)?/.exec(t)){
    const v=m[1]==="meia hora"?30:/h30/.test(m[1])?parseInt(m[1])*60+30:/^h/.test(m[2]||"")?+m[1]*60:/^m/.test(m[2]||"")?+m[1]:0;if(v>0&&v<1440){come(m);min=nowMin()+Math.round(v);fixo=true;if(min>=1440){min-=1440;mais=1}}}
  if(min==null&&(m=/\b(?:(?:as|la pelas|pelas|ao|a|para as|pras|pra)\s+)?(\d{1,2})\s*(?:h(?:oras?|rs?)?|:)\s*(?:e\s+)?(\d{2})?\s*(?:min(?:utos)?)?\s*(?:em ponto)?\s*(?:da (manha|tarde|noite|madrugada))?/.exec(t)||/\b(?:as|la pelas|pelas|ao|para as|pras)\s+(\d{1,2})(?:\s+e\s+(\d{1,2}))?\s*(?:em ponto)?\s*(?:da (manha|tarde|noite|madrugada))?\b/.exec(t)||/\b(\d{1,2})()\s+da (manha|tarde|noite|madrugada)\b/.exec(t))&&+m[1]<25&&+(m[2]||0)<60){
    come(m);let h=+m[1]%24;if(/tarde|noite/.test(m[3]||"")&&h<12)h+=12;min=h*60+ +(m[2]||0);fixo=!!m[3]||h>12||h===0}
  let d=0,w=null;
  if(m=/\btodos? (?:os )?dias?\b|\bdiariamente\b|\bsempre\b/.exec(t)){come(m);w=[0,1,2,3,4,5,6]}
  else if(m=/\bdepois de amanha\b/.exec(t)){come(m);d=2}else if(m=/\b(?:de |para |pra )?amanha\b(?: de manha| cedo)?/.exec(t)){come(m);d=1;if(min!=null)fixo=true}
  else if(m=/\b(toda|todo) (domingo|segunda|terca|quarta|quinta|sexta|sabado)(?:[ -]feira)?\b/.exec(t)){come(m);w=[DIA_F.indexOf(m[2])]}
  else if(m=/\b(?:na |no |de |nesta |neste )?(domingo|segunda|terca|quarta|quinta|sexta|sabado)(?:[ -]feira)?\b/.exec(t)){come(m);d=(DIA_F.indexOf(m[1])-new Date().getDay()+7)%7||7}
  if(m=/\bhoje\b(?: ainda)?/.exec(t))come(m);
  if(m=/\b(?:de|a|da|hoje|na) (manha|tarde|noite)\b/.exec(t)){come(m);if(min!=null&&m[1]!=="manha"&&min<720)min+=720;fixo=true}
  /* "às 4" dito depois das 4 da manhã quer dizer 16h */
  if(min!=null&&!fixo&&min<720&&!d&&!w&&min<=nowMin())min+=720;else if(min!=null&&!fixo&&min<360&&(d||w))min+=720;
  if(min!=null&&!w&&!d&&!mais&&min<=nowMin())d=1;
  return{min,d:d||mais,w,resto:t.replace(/\s+/g," ").trim()};
}

/* ---- lembrar na hora marcada ---- */
const PEDE_L=/\b(?:me|nos) (?:lembr[aeo]|lembrar|avis[ae]|cham[ae]|cobr[ae])\b|\blembr[ae][- ]me\b|\bnao (?:me )?deix[ae] (?:eu )?esquecer\b|\b(?:cri[ae]|coloc[ae]|poe|marc[ae]|bot[ae]) (?:um |uns )?(?:lembrete|aviso|alarme)\b|^lembrete\b/;
const lembrs=()=>(xt().lembr||[]).filter(q=>q.w||q.d>todayK()||q.d===todayK()&&q.t>nowMin()-1&&!(xt().suplOk?.[todayK()]||[]).includes(q.id));
const quandoL=q=>`${q.w?q.w.length===7?"todo dia":"toda "+DIA_F[q.w[0]].replace("terca","terça").replace("sabado","sábado"):q.d===todayK()?"hoje":q.d===dayAt(1)?"amanhã":quandoT(diaN(q.d)-diaN(todayK()))} às ${hm(q.t)}`;
function criaLembr(txt,h){
  const q={id:"l"+uid(),t:h.min,txt:txt[0].toUpperCase()+txt.slice(1,90),...(h.w?{w:h.w}:{d:dayAt(h.d||0)})};
  saveXt(x=>{x.lembr=[...(x.lembr||[]).filter(z=>z.w||z.d>=todayK()),q].slice(-20)});self.Android?.notifyAsk?.();syncSlots();lembrLista();return q;
}
const sujeitoL=t=>{let s=String(t).replace(/[.!?]+$/,"").trim();s=s.replace(/^.*?\b(?:(?:me|nos) (?:lembr\w*|avis\w*|cham\w*|cobr\w*)|lembr[ae][- ]me|deix[ae] (?:eu )?esquecer|lembrete|aviso|alarme|^lembr[ae])\b/i,"").trim();
  /* tira do texto escrito as palavras de hora e dia, sem perder os acentos */
  s=s.replace(/\b(?:daqui (?:a |uns? )?|em |dentro de )(?:uns |umas )?(?:meia hora|\S+ (?:horas?|h|minutos?|min)(?: e meia)?)(?!\p{L})/giu," ").replace(/(?:^|\s)(?:para |pra |l[áa] )?(?:às|as|ao|pelas|pras)\s+(?:meio[ -]dia|meia[ -]noite|\d{1,2}|uma|duas|tr[êe]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\s*(?:h|:|horas?)\s*\d{0,2})?(?: e (?:meia|quinze|vinte|trinta|\d{2}))?(?: em ponto)?(?: da (?:manh[ãa]|tarde|noite|madrugada))?(?!\p{L})/giu," ").replace(/(?:^|\s)(?:\d{1,2}|uma|duas|tr[êe]s|quatro|cinco|seis|sete|oito|nove|dez|onze) ?(?:h\d{0,2}|horas?|:\d{2}|da (?:manh[ãa]|tarde|noite))(?!\p{L})(?: da (?:manh[ãa]|tarde|noite))?/giu," ").replace(/(?:^|\s)(?:depois de |de |para |pra )?(?:amanh[ãa]|hoje|todos? (?:os )?dias?|(?:tod[ao]|na|no|de|nesta|neste) (?:domingo|segunda|ter[çc]a|quarta|quinta|sexta|s[áa]bado)(?:[ -]feira)?)(?: (?:de|à|a) (?:manh[ãa]|tarde|noite)| cedo)?(?!\p{L})/giu," ").replace(/\s(?:de|à|a) (?:manh[ãa]|tarde|noite)(?!\p{L})/giu," ").replace(/\s+/g," ").trim();
  for(let i=0;i<3;i++)s=s.replace(/^(?:para|pra|de|do|da|que|a|o|eu|tenho que|preciso)\s+/i,"").replace(/\s+(?:para|pra|de|às|as|a|o|em)$/i,"");return s.trim()};
function pedeLembr(txt){
  const n=norm(txt),solto=/^(?:zeca,? )?lembr[ae](?: de)? /.test(n);if(!PEDE_L.test(n)&&!solto||/^(?:o que|do que|voce|vc|qua)/.test(n))return null;
  const h=leHora(txt);if(solto&&h.min==null)return null;const s=sujeitoL(txt);
  /* "lembra que eu não gosto de peixe" é para guardar, não para avisar */
  if(h.min==null&&/\blembr[ae] (?:de )?que (?:eu|a|o|nao|n|meu|minha)\b/.test(n))return null;
  const faz=(h,s)=>{const q=criaLembr(s,h);return`Combinado! Te lembro ${quandoL(q)}: ${s[0].toLowerCase()+s.slice(1)}.`};
  if(h.min!=null&&s)return faz(h,s);
  form(s?"A que horas eu te lembro?":"Lembrar do quê?",[...(s?[]:[["n","O que é","text"]]),...(h.min==null?[["h","Horário","time",hm(Math.min(1439,Math.ceil((nowMin()+30)/30)*30))]]:[])],v=>{const m=h.min??toMin(v.h),x=(v.n||s).trim();if(!x||!isFinite(m))return;const hh={...h,min:m};if(!hh.w&&!hh.d&&m<=nowMin())hh.d=1;self.zDiz?.(faz(hh,x))});
  return s?"A que horas?":"Me diz o que é e eu te lembro.";
}
function lembrLista(){
  const r=$("rem");if(!r)return;let b=$("lembrL");if(!b){b=el("div");b.id="lembrL";r.prepend(b)}b.replaceChildren();
  for(const q of lembrs()){const i=el("div","item",`<div class="t">⏰ ${esc(q.txt)}<small>${quandoL(q)}</small></div>`);i.append(button("Apagar",()=>{saveXt(x=>{x.lembr=x.lembr.filter(z=>z.id!==q.id)});syncSlots();lembrLista()}));b.append(i)}
  b.append(button("➕ Lembrar de algo",()=>form("Lembrar de quê?",[["n","O que é","text"],["h","Horário","time",hm(Math.min(1439,Math.ceil((nowMin()+30)/30)*30))],["r","Quando","select",[["Uma vez","0"],["Todo dia","1"]]]],v=>{const m=toMin(v.h);if(!v.n.trim())return;const q=criaLembr(v.n.trim(),{min:m,d:m<=nowMin()?1:0,...(v.r==="1"?{w:[0,1,2,3,4,5,6]}:{})});toast(`Te lembro ${quandoL(q)}.`)}),"wide"));
}
const slotsFala=self.moreSlots;self.moreSlots=()=>{const w=k=>String(new Date(k+"T12:00:00").getDay());
  return[...lembrs().filter(q=>q.w||q.d<=dayAt(6)).map(q=>({id:q.id,t:q.t,w:q.w?q.w.map(String):[w(q.d)],...(q.w?{}:{so:q.d}),txt:q.txt,tit:"⏰ Você pediu para lembrar",sempre:true,exato:true})),...slotsFala()]};

/* ---- folga nos feriados: café, almoço, lanche, janta e treino no horário do fim de semana ---- */
const feriados=y=>{const p=easter(y),m=n=>iso(new Date(p.getFullYear(),p.getMonth(),p.getDate()+n,12));return{[`${y}-01-01`]:"Ano-Novo",[m(-48)]:"Carnaval",[m(-47)]:"Carnaval",[m(-2)]:"Sexta-feira Santa",[`${y}-04-21`]:"Tiradentes",[`${y}-05-01`]:"Dia do Trabalho",[m(60)]:"Corpus Christi",[`${y}-09-07`]:"Independência",[`${y}-10-12`]:"Aparecida",[`${y}-11-02`]:"Finados",[`${y}-11-15`]:"Proclamação da República",[`${y}-11-20`]:"Consciência Negra",[`${y}-12-25`]:"Natal"}};
self.feriadoDe=(k=todayK())=>feriados(+k.slice(0,4))[k]||"";
function horaFolga(id,t){
  const l=[];if(id==="treino"){for(const q of tr().logs)if(q.h&&q.d>=dayAt(-90)){const d=new Date(q.h);if(d.getDay()%6===0)l.push(d.getHours()*60+d.getMinutes()-30)}}
  else for(let n=1;n<=56;n++){const k=dayAt(-n),w=new Date(k+"T12:00:00").getDay();if(w%6&&!feriadoDe(k))continue;const v=day(k).items.filter(i=>i.meal===id).map(itemTime).filter(q=>q>16e11&&iso(new Date(q))===k);if(v.length){const d=new Date(Math.min(...v));l.push(d.getHours()*60+d.getMinutes()+10)}}
  return l.length>=3?clamp(Math.round(median(l)/5)*5,300,1430):id==="cafe"?Math.max(t,570):id==="treino"?Math.max(t,540):t;
}
const planoFala=planSlots;planSlots=function(){
  const r=planoFala();if(!self.Android?.runEasy)return r;const F=[...Array(7)].map((_,i)=>dayAt(i)).filter(k=>feriadoDe(k)&&new Date(k+"T12:00:00").getDay()%6),novos=[];
  for(const k of F){const w=String(new Date(k+"T12:00:00").getDay());for(const e of r.s){if(!/^(?:cafe|almoco|lanche|janta|treino)$/.test(e.id)||e.so||e.w&&!e.w.map(String).includes(w))continue;const t=horaFolga(e.id,e.t);if(t===e.t)continue;(e.nao??=[]).push(k);const{nao,...q}=e;novos.push({...q,t,w:[w],so:k})}}
  r.s.push(...novos);return r;
};

/* ---- dia leve: doente ou cansado ---- */
const leveHoje=()=>{const q=xt().leve;return q&&q.d===todayK()?q.m:""};
const DOENTE=/\b(?:doente|gripad[oa]|gripe|febre|resfriad[oa]|virose|passando mal|enjoad[oa]|vomit\w*|diarreia|covid|dengue|mal do estomago|intoxicad[oa])\b/,CANSADO=/\b(?:cansad[oa]|exaust[oa]|acabad[oa]|esgotad[oa]|moid[oa]|quebrad[oa]|sem (?:energia|forca|pilha)|morto de cansaco)\b/,SOU=/\b(?:estou|to|tou|tô|fiquei|acordei|me sint\w+|sinto|peguei|tive|continuo|ainda|ando)\b/;
function poeLeve(m){
  const era=xt().leve;saveXt(x=>{x.leve={d:todayK(),m}});const p=m==="doente"?adiaHoje():null;syncSlots();leveFaixa();self.manda?.();
  toast(m==="doente"?"Dia de descanso ligado.":"Dia leve ligado.",()=>{saveXt(x=>{x.leve=era});p?.volta?.();syncSlots();leveFaixa();self.manda?.()});return p;
}
function tiraLeve(){saveXt(x=>{x.leve=null});syncSlots();leveFaixa();self.manda?.()}
function leveFaixa(){
  const a=$("temBox")||$("reg");if(!a)return;let c=$("leveBox");const m=leveHoje(),o=xt().leve,on=!m&&o?.m==="doente"&&o.d===dayAt(-1);
  if(!m&&!on){c?.remove();return}if(!c){c=el("div","card");c.id="leveBox"}a.before(c);const k=m||"on";if(c.dataset.k===k)return;c.dataset.k=k;c.replaceChildren();
  if(on){c.append(el("b",null,"Você melhorou?"));const g=el("div","grid2");g.append(button("Melhorei",tiraLeve,"primary"),button("Ainda não",()=>poeLeve("doente")));c.append(g);return}
  c.append(el("p",null,m==="doente"?"🤒 <b>Dia de descanso.</b> Sem treino e sem cobrança. Beba água e coma leve.":"🪫 <b>Dia leve.</b> Treino mais curto e sem cobrança."),button("Já melhorei",tiraLeve,"link"));
}
const trainLeve=self.sleepTrain;self.sleepTrain=ex=>{
  if(!leveHoje())return trainLeve(ex);
  for(const e of ex){if(e.ad?.act==="subir")e.ad={act:"manter",kg:e.ad.from??e.ad.kg,from:e.ad.from};if(e.sets.length>2)e.sets.pop();for(const s of e.sets)s.kg=Math.round(s.kg*.85/2.5)*2.5||s.kg;e.tip="Dia leve: uma série a menos e carga mais leve."}return"Dia leve: 2 séries e carga menor."};
const metaLeve=stepGoal;stepGoal=function(k=todayK()){const n=metaLeve(k),q=xt().leve;return q&&q.d===k?Math.max(1000,Math.round(n*(q.m==="doente"?.3:.6)/250)*250):n};
const missLeve=missions;missions=function(){const l=missLeve();return leveHoje()==="doente"?l.filter(q=>!["treino","passos","peso"].includes(q.id)):l};
const topicsLeve=topics;topics=s=>{const t=topicsLeve(s),m=leveHoje();if(!m)return t;return[...t.filter(q=>!["evo","andar","horacorre","marco","alvo","saldo","nota"].includes(q.id)&&!q.say?.some?.(z=>/trein|corr|passos|meta/i.test(z))),{id:"leve",peso:70,say:m==="doente"?["Hoje é só descansar. Bebe água comigo?","Sem pressa. Seu corpo está trabalhando.","Tudo que você já ganhou continua aí. Descansa."]:["Hoje a gente vai no leve.","Deita cedo hoje que amanhã é outro dia."]}]};
/* avisos que não fazem falta hoje */
self.foraHoje=()=>{const m=leveHoje(),n=xt().naoHoje===todayK();return[...(m||n?["treino"]:[]),...(m?["andar","pausa"]:[])]};

/* ---- hoje não vai dar: o treino de hoje vai para o melhor dia livre da semana ---- */
function adiaHoje(){
  const h=todayK(),seg=mondayOf(h),wd=diasEntre(seg,h),L=tr().logs;if(L.some(l=>l.d===h))return{fez:1};
  const P=plansNow().map(p=>({k:chaveO(p[1]),d:posD(p[0])})),q=P.find(p=>p.d===wd);if(!q)return{livre:1};
  const era=xt().semT,eraN=xt().naoHoje,ocup=new Set([...P.filter(p=>p!==q).map(p=>p.d),...L.filter(l=>l.d>=seg).map(l=>diasEntre(seg,l.d))]);let b=null;
  for(let i=wd+1;i<7;i++){if(ocup.has(i))continue;const v=(ocup.has(i-1)?10:0)+(ocup.has(i+1)?6:0)+(i===6?4:i===5?1.5:0)+(i-wd)*.5;if(!b||v<b.v)b={v,i}}
  saveXt(x=>{x.naoHoje=h;if(b)x.semT={seg,d:{...(era?.seg===seg?era.d:{}),[q.k]:b.i}}});renderTreino();syncSlots();self.manda?.();
  return{k:q.k,i:b?.i??null,volta:()=>{saveXt(x=>{x.semT=era;x.naoHoje=eraN});renderTreino();syncSlots();self.manda?.()}};
}
const naoVou=()=>{const r=adiaHoje();if(r.fez)return"Hoje você já treinou! Pode descansar tranquilo.";if(r.livre)return"Hoje já é descanso no seu plano. Aproveita!";toast("Treino de hoje mudado.",r.volta);
  return r.i==null?`Tudo bem. A semana já está cheia, então ${r.k} fica para a semana que vem.`:`Tudo bem! Passei ${r.k} para ${DIAS7[r.i].toLowerCase()}, que é o melhor dia livre.`};

/* ---- contar a corrida falando ---- */
const horasTxt=t=>{let m;const s=algarismos(t);if(m=/(\d{1,2})[:h](\d{2})(?::(\d{2}))?\b(?! ?km)/.exec(s))return m[3]?(+m[1]*3600+ +m[2]*60+ +m[3])*1000:/h/.test(m[0])?(+m[1]*60+ +m[2])*6e4:(+m[1]*60+ +m[2])*1000;
  let v=0;if(m=/(\d+(?:\.\d+)?)\s*(?:horas?|h)\b/.exec(s))v+=+m[1]*60;else if(/\b(?:uma|1) hora\b/.test(s))v+=60;if(/\bmeia hora\b/.test(t))v+=30;else if(/hora\w* e meia\b/.test(t)&&!/\.5/.test(m?.[1]||""))v+=30;if(m=/(\d+(?:\.\d+)?)\s*(?:minutos?|min)\b/.exec(s))v+=+m[1];else if(m=/horas? e (\d+)\b/.exec(s))v+=+m[1];if(m=/minutos? e (\d+)(?: segundos?)?\b|(\d+) segundos?\b/.exec(s))v+=+(m[1]||m[2])/60;return v*6e4};
const comNum=t=>algarismos(t).replace(/\b(uma?|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|quatorze|catorze|quinze|dezesseis|dezessete|dezoito|dezenove|vinte|trinta|quarenta|cinquenta|sessenta)\b(?= (?:km|quilometros?|minutos?|min|horas?|segundos?)\b)/g,a=>NUMS[a]).replace(/(\d+) (?:virgula|ponto) (\d+)/g,"$1.$2").replace(/(\d+)(?: km| quilometros?) e mei[oa]\b/g,"$1.5 km");
function falouCorrida(txt){
  const n=norm(txt).replace(/\s+/g," ");if(!/\b(?:corri|fiz (?:uma )?(?:corrida|esteira)|fiz [\w ,.]+(?:km|quilometros?)\b)/.test(n)||/\?|quant|quando|qual|semana|\bmes\b|\bano\b|nao corri|agua/.test(n))return null;
  const t=comNum(n.replace(/quilometros? e meio/g,m=>m)),km=/(\d+(?:\.\d+)?)\s*(?:km|quilometros?|k)\b/.exec(t),met=/(\d{3,5})\s*metros?\b/.exec(t),m=km?+km[1]*1000:met?+met[1]:0,ms=horasTxt(t.replace(km?.[0]||" ","  ")),d=/anteontem/.test(n)?dayAt(-2):/ontem/.test(n)?dayAt(-1):todayK(),tipo=/esteira/.test(n)?"Esteira":"Rua";
  if(!m&&!ms&&!/\bcorri\b/.test(n))return null;
  const faz=(m,ms)=>{if(!(m>=100&&m<=1e5&&ms>=6e4&&ms<=432e5))return"Esses números não parecem certos. Me conta de novo?";const r=ms/m;if(r<140||r>1500)return`${kgFmt(Math.round(m/10)/100)} km em ${clock(ms)}? Confira a distância e o tempo.`;
    const [y,mo,da]=d.split("-").map(Number),h=d===todayK()?Date.now()-ms:new Date(y,mo-1,da,18).getTime();saveRun({tipo,ms:Math.round(ms),m:Math.round(m),kcal:Math.round(bodyKg()*m/1000),splits:[],dito:1,d,h});renderTreino();
    toast("Corrida anotada.",()=>{const x=tr(),i=x.runs.findIndex(q=>q.h===h&&q.dito);if(i>=0){x.runs.splice(i,1);saveTr(x);renderTreino()}});return`Anotei a corrida${d===todayK()?"":d===dayAt(-1)?" de ontem":" de anteontem"}: ${kgFmt(Math.round(m/10)/100)} km em ${clock(ms)}, ritmo de ${pace(ms,m)}. Mandou bem!`};
  if(m&&ms)return faz(m,ms);
  form("Sua corrida",[...(m?[]:[["k","Quantos km?","number",""]]),...(ms?[]:[["t","Quantos minutos?","number",""]])],v=>self.zDiz?.(faz(m||num(v.k)*1000,ms||num(v.t)*6e4)));return m?"Boa! Em quanto tempo?":ms?"Boa! Quantos quilômetros?":"Boa! Quanto você correu?";
}

/* ---- quando não entende: pergunta o que quis dizer, em vez de falar de outra coisa ---- */
const QUIS=[["quanto falta comer hoje","quanto falta hoje?","falta faltando resta sobra calorias caloria comer posso ainda"],["quanto falta de água","quanto falta de água?","agua beber copo sede garrafa"],["qual é o treino de hoje","qual o treino de hoje?","treino treinar academia malhar exercicio musculacao hoje dia"],["quanto você já correu este mês","quantos km corri este mês?","corrida correr km quilometros esteira"],["quanto ainda dá para gastar","quanto posso gastar hoje?","dinheiro gastar gasto gastei saldo conta banco cartao fatura pagar reais"],["como foi o seu sono","como eu dormi?","sono dormir dormi cama noite acordar"],["como está o seu peso","meu peso está descendo?","peso balanca emagrecer engordar quilos kg barriga"],["quanta proteína falta","quanto falta de proteína?","proteina whey frango carne ovo"],["ideia do que comer","o que posso comer?","fome jantar janta almoco almocar lanche cafe comida receita prato"],["quantos passos você deu","quantos passos hoje?","passos andar andei caminhada caminhar"],["como foi a sua semana","como foi minha semana?","semana resumo progresso evolucao"]];
let quisD=null;
function quisDizer(txt){
  const w=norm(txt).replace(/[^a-z ]/g," ").split(/\s+/).filter(x=>x.length>2),l=QUIS.map(q=>{const c=q[2].split(" ");let v=0;for(const x of w)v+=c.includes(x)?2:x.length>3&&c.some(y=>y.length>3&&(surdo(somDe(x))===surdo(somDe(y))||y.slice(0,5)===x.slice(0,5)))?1.2:0;return{q,v}}).filter(z=>z.v).sort((a,b)=>b.v-a.v).slice(0,2);
  if(!l.length){quisD=null;return"Não entendi essa. Você quer falar de comida, treino ou dinheiro?"}
  quisD={at:Date.now(),l:l.map(z=>z.q[1]),txt};return l.length>1?`Não entendi bem. Você quer saber ${l[0].q[0]} ou ${l[1].q[0]}?`:`Não entendi bem. Você quer saber ${l[0].q[0]}?`;
}
function respQuis(txt){
  const q=quisD;if(!q||Date.now()-q.at>12e4)return null;const t=norm(txt).replace(/[^a-z0-9 ]/g," ").trim();if(t.split(" ").length>5)return null;
  const i=/^(?:sim|isso|e isso|isso mesmo|quero|pode ser|claro|uhum|aham)$|\bprimeir[oa]\b|^(?:a )?1$/.test(t)?0:/\bsegund[oa]\b(?! feira)|^(?:a )?2$|\boutr[oa]\b/.test(t)?1:-1;
  if(i>=0&&q.l[i]){quisD=null;return q.l[i]}if(/^(?:nao|nenhum\w*|nada disso)\b/.test(t)){quisD=null;return""}return null;
}
/* "comida", "treino" ou "dinheiro" sozinhos, depois da pergunta */
const SO_TEMA=[[/^(?:de |sobre )?(?:a )?(?:comida|dieta|janta|almoco)$/,"quanto falta hoje?"],[/^(?:de |sobre )?(?:o )?treinos?$/,"qual o treino de hoje?"],[/^(?:de |sobre )?(?:o )?(?:dinheiro|financas)$/,"quanto posso gastar hoje?"]];
/* pergunta é pergunta; "corri 5 km" e "dormi 7 horas" são coisas que aconteceram */
const askFala=parseAsk;parseAsk=function(t){const n=norm(t);if(!/\?|quant|qual|quando|media|total|quais|como/.test(n)&&/\b(?:corri|dormi|gastei|pesei|bebi|treinei|andei)\b/.test(n)&&/\d|\b(?:uma|duas|tres|quatro|cinco|seis|sete|oito|nove|dez)\b/.test(n))return null;const r=askFala(t);return r?.q==="km"&&!/\bcorri\b|corrida|\bkm\b|quilomet/.test(n)?null:r};

/* ---- ações e respostas novas na fila ---- */
function novoJa(txt){
  const n=norm(txt).replace(/\s+/g," ").trim(),perg=/\?\s*$/.test(String(txt))||/^(?:quant|qual|como|quando|posso|devo|por ?que|o que|sera)/.test(n);let m;
  if(/\b(?:apaga|apague|tira|cancela|remove)\b.*\b(?:lembretes?|avisos? d)/.test(n)){const l=lembrs(),w=n.replace(/.*(?:lembretes?|avisos?)/,"").split(" ").filter(x=>x.length>3),q=/\btodos\b/.test(n)?l:w.length?l.filter(z=>w.some(x=>norm(z.txt).includes(x))):l.slice(-1);if(!q.length)return"Não tem lembrete marcado com isso.";const ids=new Set(q.map(z=>z.id));saveXt(x=>{x.lembr=x.lembr.filter(z=>!ids.has(z.id))});syncSlots();lembrLista();return`Apaguei: ${junta(q.map(z=>z.txt.toLowerCase()))}.`}
  if(/\b(?:quais|meus|que) lembretes\b|\blembretes (?:tenho|marcados)\b/.test(n)){const l=lembrs();return l.length?`Você pediu: ${junta(l.map(q=>`${q.txt.toLowerCase()} ${quandoL(q)}`))}.`:"Nenhum lembrete marcado. Diga “me lembra de comer às 16h”."}
  const r=pedeLembr(txt);if(r)return r;if(perg)return null;
  if(/\b(?:melhorei|estou melhor|to melhor|ja estou bem|sarei|to bem|estou bem)\b/.test(n)&&(leveHoje()||xt().leve?.d===dayAt(-1))){tiraLeve();return"Que bom! Volto ao normal com você. Hoje vá com calma."}
  if(SOU.test(n)||/^(?:doente|gripad|muito cansad|cansad)/.test(n)){
    if(DOENTE.test(n)&&!/\bnao (?:estou|to)\b|minha|meu (?:filho|pai)/.test(n)){const p=poeLeve("doente");return`Poxa, melhoras! Hoje é descanso${p?.k&&p.i!=null?`, e ${p.k} passou para ${DIAS7[p.i].toLowerCase()}`:""}. Beba água e coma leve. Se tiver febre alta, falta de ar ou não melhorar em 2 dias, procure um médico.`}
    if(CANSADO.test(n)&&!/\bnao (?:estou|to)\b|\bde (?:comer|voce|esperar)/.test(n)){poeLeve("cansado");const q=cruza("por que estou cansado");return`${q?q.split(". ").slice(0,1).join("")+". ":""}Deixei o dia leve: treino menor e sem cobrança.`}}
  if(/\bnao (?:vou|vai dar (?:para|pra)|consigo|posso|quero|da (?:para|pra))(?: \w+){0,2} (?:treinar|malhar|na academia|para a academia|pra academia|ir (?:n|para )?a? ?academia)\b|\b(?:hoje nao (?:vai dar|da|treino)|vou faltar(?: hoje)?|(?:adia|passa|muda) (?:o )?treino)/.test(n)&&!/amanha|\bja\b/.test(n))return naoVou();
  const c=falouCorrida(txt);if(c)return c;
  if(m=/^(?:eu |hoje )*dormi (?:umas? |so |por )?(.+)/.exec(n)){const v=horasTxt(comNum(m[1].replace(/\b(\w+) e meia\b/,"$1 horas e meia")))/36e5;if(v>=1&&v<=16){const h=Math.round(v*10)/10;saveXt(x=>{x.sleep[todayK()]=h});return`Anotei ${hTxt(v)} de sono. ${v<6?"Foi pouco: hoje mantenha a carga e deite mais cedo.":v<7?"Quase lá. Tente meia hora a mais hoje.":"Boa noite de sono!"}`}}
  return null;
}
const jaFala=fazJa;fazJa=function(txt){return novoJa(txt)||jaFala(txt)};
const aquiFala=zecaAqui;zecaAqui=function(txt){
  const n=norm(txt).replace(/[^a-z ]/g,"").trim(),s=SO_TEMA.find(q=>q[0].test(n));if(s)txt=s[1];const r=aquiFala(txt);
  return r.vazio||r.fala===naoSei()?{...r,fala:quisDizer(txt)}:r};
const respFala=zecaResponde;zecaResponde=async t=>{const q=ready?respQuis(t):null;if(q==="")return{say:"Então me conta com outras palavras. Pode ser curto, tipo “quanto falta hoje?”.",items:[]};return respFala(q||t)};
const entendeFala=understand;understand=async(text,q)=>{if(ready&&!q&&!busy&&/lembr|avis|esquecer|alarme/.test(norm(text||""))){const f=pedeLembr(text);if(f){$("text").value="";hints();msg("");self.zDiz?.(f);return"ok"}}return entendeFala(text,q)};
const renderFala=self.renderIdeias;self.renderIdeias=()=>{renderFala();if(ready){leveFaixa();lembrLista()}};
const readyFala=self.afterReady;self.afterReady=()=>{readyFala();leveFaixa();lembrLista()};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
#leveBox{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;border-left:5px solid var(--blue)}#leveBox p{margin:0;flex:1 1 220px}#leveBox b{font-weight:800}#leveBox .grid2{width:100%}#lembrL{display:grid;gap:4px;margin-bottom:12px}`}));
if(ready)self.afterReady();
