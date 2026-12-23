/* ---------- versão 41, progresso: por que o peso mudou, diário por voz e o dedo no gráfico ---------- */

/* ---- por que mudou: compara o que a balança mostrou com o que a comida explica ---- */
function mudouPeso(){
  const l=(data.corpo?.log||[]).filter(e=>num(e.peso)>0).sort((a,b)=>a.d<b.d?-1:1),u=l.at(-1);if(!u||u.d<dayAt(-14))return null;
  const D=e=>diaN(u.d)-diaN(e.d),a=l.slice(0,-1).filter(e=>D(e)>=1&&D(e)<=16).sort((x,y)=>Math.abs(D(x)-7)-Math.abs(D(y)-7))[0];if(!a)return null;const dias=D(a),delta=r1(num(u.peso)-num(a.peso)),ks=[...Array(dias)].map((_,i)=>maisDia(u.d,-i-1)),com=ks.filter(k=>day(k).items.length>=2),o=[],on=ks[0],don=day(on);
  const obj=num(data.perfil?.obj??-500),b=realBurn(),gasto=b.ok?b.burn:goals(u.d).k-obj,med=com.length?com.reduce((s,k)=>s+total(day(k),"k"),0)/com.length:0,sabe=com.length>=Math.max(2,dias*.6),dif=sabe?med-gasto:0,espera=sabe?dif*dias/7700:0,resto=delta-espera;
  const antes=[...Array(14)].map((_,i)=>maisDia(u.d,-i-2)).filter(k=>day(k).items.length>=2),mc=antes.length>=4?median(antes.map(k=>total(day(k),"c"))):0,co=total(don,"c"),sal=salDia(on),W=goals(on).w,noite=don.items.filter(i=>{const t=itemTime(i);return t&&new Date(t).getHours()*60+new Date(t).getMinutes()>=1290}).reduce((s,i)=>s+num(i.k),0),tl=tr().logs.filter(x=>x.d>=maisDia(u.d,-2)&&x.d<=u.d),ant=tr().logs.filter(x=>x.d<maisDia(u.d,-2)).at(-1),cor=tr().runs.filter(r=>r.d===on||r.d===u.d).reduce((s,r)=>s+r.m,0),q=(id,p,i,t,x)=>o.push({id,p,i,t,x});
  if(resto>.25){
    if(sal.na>2600)q("sal",3+sal.na/2000,"🧂","Sal de ontem",`Foram ${pt(Math.round(sal.na))} mg de sódio. O corpo segura água e solta em 1 a 3 dias.`);
    if(mc&&co>mc*1.3&&co-mc>60)q("carbo",3+(co-mc)/100,"🍞","Mais carboidrato ontem",`${Math.round(co-mc)} g acima do seu normal. Cada grama guardado leva água junto.`);
    if(noite>=400)q("tarde",3,"🌙","Comeu tarde",`${pt(Math.round(noite))} kcal depois das 21h30: parte ainda estava no caminho.`);
    if(tl.length&&(!ant||diaN(tl[0].d)-diaN(ant.d)>=7))q("treino",3.5,"💪","Voltou a treinar","Músculo cansado segura água nos primeiros dias. É sinal bom.");else if(tl.length)q("treino",1.2,"💪","Treino recente","O músculo segura um pouco de água para se recuperar.");
    if(don.water&&don.water<W*.5)q("agua",1.6,"💧","Pouca água ontem","Quando falta água, o corpo guarda a que tem.");
  }
  if(espera>.15)q("mais",2+espera*4,"🍽️","Comeu mais que gastou",`Uma média de ${pt(Math.round(dif/10)*10)} kcal a mais por dia, o que dá uns ${numC(r1(espera))} kg em ${dias} dias.`);
  if(espera<-.15&&delta<0)q("menos",2-espera*4,"🎯","A dieta está funcionando",`Uma média de ${pt(Math.round(-dif/10)*10)} kcal a menos por dia, o que explica uns ${numC(r1(-espera))} kg.`);
  if(resto<-.4){if(cor>=3000)q("suor",3.2,"🏃","Suor da corrida","Parte foi água que saiu no suor. Ela volta quando você bebe.");if(mc&&co<mc*.6)q("carbo-",3,"🥗","Menos carboidrato ontem","O corpo solta a água que estava guardada com ele.");if(don.water&&don.water<W*.5)q("seco",2.6,"💧","Pouca água","Você pode estar mais seco, não mais magro. Beba água.")}
  if(Math.abs(delta)<.3&&espera<-.25)q("escondido",5,"⏳","A gordura saiu, a água ficou","Pela comida, era para ter descido. Costuma aparecer de uma vez, em alguns dias.");
  if(!o.length)q("normal",1,"⚖️",Math.abs(delta)<.3?"Peso estável":"Variação normal",sabe?"De um dia para o outro o peso balança até 1 kg, por água e intestino.":"Faltam refeições anotadas para eu achar o motivo certo.");
  return{delta,dias,peso:num(u.peso),d:u.d,sabe,l:o.sort((x,y)=>y.p-x.p).slice(0,2)};
}
const porqueTit=r=>Math.abs(r.delta)<.1?`Igual há ${r.dias} ${r.dias===1?"dia":"dias"}`:`${r.delta>0?"Subiu":"Desceu"} ${numC(Math.abs(r.delta))} kg em ${r.dias} ${r.dias===1?"dia":"dias"}`;
function porqueCard(){const r=mudouPeso();if(!r)return null;return el("div","pqW",`<h2>${porqueTit(r)}</h2>${r.l.map((q,i)=>`<div class="pq"><i data-emoji>${q.i}</i><div><small>${i?"Também pode ser":"Motivo mais provável"}</small><b>${q.t}</b><p>${q.x}</p></div></div>`).join("")}`)}
const pesoPorque=weightCard;weightCard=box=>{pesoPorque(box);const c=porqueCard();if(c)box.prepend(c)};
const grafPorque=chartCard;chartCard=function(){grafPorque();const b=$("grafBox");if(!b)return;const tem=b.querySelector(".pqW");if(metric!=="peso"||span!=="mes"||monthKey()!==todayK().slice(0,7)){tem?.remove();return}const c=porqueCard();if(!c)return void tem?.remove();if(tem?.innerHTML===c.innerHTML)return;const pv=b.querySelector(".prevW");tem?tem.replaceWith(c):pv?pv.before(c):b.append(c)};
const salvaPorque=save;save=function(k,v){const era=k==="corpo"?data.corpo?.log?.length:0,r=salvaPorque(k,v);if(k==="corpo"&&ready&&(v?.log?.length||0)>era&&v.log.at(-1)?.d===todayK())setTimeout(()=>{const q=mudouPeso();if(q)self.zDiz?.(`${porqueTit(q)}. ${q.l[0].t}: ${q.l[0].x}`)},700);return r};

/* ---- diário por voz: só o texto fica, e só neste celular ---- */
const diario=()=>xt().diario||[];
const HUM={bom:/\b(feliz|otim[oa]|incrivel|maravilh\w+|consegui|orgulh\w+|alegre|animad[oa]|bati|venci|gostei|melhor dia|muito bom|foi bom)\b/,ruim:/\b(triste|cansad[oa]|estress\w+|ansios[oa]|chatead[oa]|mal|dificil|sozinh[oa]|desanimad[oa]|exaust[oa]|raiva|pessim[oa]|chorei)\b/};
function poeDiario(t){
  t=String(t||"").trim().slice(0,1200);if(!t)return;t=t[0].toUpperCase()+t.slice(1);const id=uid();saveXt(x=>{x.diario=[...(x.diario||[]),{id,d:todayK(),t:Date.now(),x:t}].slice(-500)});
  const n=norm(t),h=HUM.ruim.test(n)?"ruim":HUM.bom.test(n)?"bom":"",z=zecaVivo();z?.play(h==="ruim"?"abraco":h==="bom"?"pulos":"escutar",{quiet:1});toast("Guardei no diário 📓",()=>saveXt(x=>{x.diario=x.diario.filter(q=>q.id!==id)}));setTimeout(()=>self.zDiz?.(h==="ruim"?"Obrigado por me contar. Amanhã a gente recomeça junto.":h==="bom"?"Que dia bom! Guardei para a gente lembrar.":"Guardado. Pode me contar sempre."),500);$("diario_")&&diarioBox();
}
const LEDIARIO=/^(?:(?:o |zeca,? )?(?:meu |querido )?diario[,:. ]+|(?:anota|escreve|guarda|coloca|poe)(?: isso)? no (?:meu )?diario[,:. ]*)(?:que )?/;
function leDiario(t){const n=norm(t||""),m=LEDIARIO.exec(n);return m&&n.length>m[0].length+2?String(t).normalize("NFC").trim().slice(m[0].length).trim():""}
const conversaPq=self.conversa;self.conversa=async t=>{const d=ready&&leDiario(t);if(d)return poeDiario(d);return conversaPq(t)};
const entendePq=understand;understand=async(t,q)=>{const d=ready&&!q&&!busy&&leDiario(t);if(d){$("text").value="";hints();poeDiario(d);return"ok"}return entendePq(t,q)};
const respPq=zecaResponde;zecaResponde=async t=>{const n=norm(t||""),dz=ready&&leDiario(t);if(dz){poeDiario(dz);return{say:"Guardei no seu diário.",items:[]}}if(ready&&/por ?que|motivo/.test(n)&&/peso|balanca|engord|emagrec|subi|desc/.test(n)&&!/passo/.test(n)){const r=mudouPeso();if(r)return{say:`${porqueTit(r)}. ${r.l.map((q,i)=>`${i?"Também pode ser: ":""}${q.t.toLowerCase()}. ${q.x}`).join(" ")}`,items:[]}}return respPq(t)};
const diaD=d=>d===todayK()?"Hoje":d===dayAt(-1)?"Ontem":new Date(d+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",...(d.slice(0,4)===todayK().slice(0,4)?{}:{year:"numeric"})});
function diarioBox(){
  const o=folha("diario_","Diário"),c=el("div","card novoD"),f=el("form","finA"),L=el("div");let busca="",n=40;c.innerHTML='<p class="fraseG">Como foi o seu dia?</p>';
  if(self.Android?.listen)c.append(button("🎤 Falar",()=>{self.speechTo=poeDiario;Android.listen("Como foi o seu dia?")},"primary wide falaD"));
  f.innerHTML='<input placeholder="Ou escreva aqui" aria-label="Escrever no diário" autocomplete="off" enterkeyhint="send"><button class="primary" type="submit" aria-label="Guardar">✅</button>';f.onsubmit=e=>{e.preventDefault();const t=f.firstChild.value;f.firstChild.value="";poeDiario(t)};c.append(f,el("p","note",self.Android?.listen?"Você também pode me dizer: “diário, hoje foi um dia puxado”. A voz não fica gravada, só o texto.":"Só o texto fica guardado."));
  const pinta=()=>{L.replaceChildren();let dia="";const l=diario().filter(q=>!busca||norm(q.x).includes(norm(busca))).reverse();for(const q of l.slice(0,n)){if(q.d!==dia){dia=q.d;const k=q.d,h=xt().sleep?.[k],kc=Math.round(total(day(k),"k")),x=[day(k).train||tr().logs.some(z=>z.d===k)?"💪 treinou":"",h?`💤 ${hText(h)}`:"",kc?`${pt(kc)} kcal`:""].filter(Boolean).join(" · ");L.append(el("h3","diaF",diaD(dia)));if(x)L.append(el("p","note infoD",x))}const b=el("div","item entD",`<div class="t"><small>${hora(q.t)}</small><p>${esc(q.x)}</p></div>`);b.append(btn("🗑️","Apagar",()=>{const v=q;saveXt(z=>{z.diario=z.diario.filter(w=>w.id!==v.id)});pinta();toast("Apagado",()=>{saveXt(z=>{z.diario=[...z.diario,v].sort((a,b)=>a.t-b.t)});$("diario_")&&pinta()})}));L.append(b)}if(l.length>n)L.append(button("Mostrar mais",()=>{n+=60;pinta()},"wide"));if(!l.length)L.append(el("p","note",busca?"Nada com essa palavra.":"O que você contar aparece aqui."))};
  o.append(c);const d=el("div","card");if(diario().length>12){const i=el("input");i.type="search";i.placeholder="Procurar no diário";i.oninput=()=>{busca=i.value;pinta()};d.append(i)}d.append(L);o.append(d);pinta();
}
const contaPq=contaDia;contaDia=function(k,m){const t=contaPq(k,m),d=diario().find(q=>q.d===k);return d?`${t} No diário: “${d.x.length>90?d.x.slice(0,88)+"…":d.x}”`:t};
const readyPq=self.afterReady;self.afterReady=()=>{readyPq();if(!$("diarioB")&&$("grafBox")){const b=button("📓 Diário<small>conte por voz como foi o dia</small>",diarioBox,"plan wide");b.id="diarioB";$("grafBox").after(b)}};
(()=>{const css=document.createElement("style");css.textContent=`
.pqW{margin:0 0 14px}.contaD+.pqW,#grafBox>.pqW{margin:14px 0 0;padding-top:14px;border-top:1px solid var(--line)}#grafBox>.pqW+.prevW{margin-top:14px}.pqW h2{font-size:18px}.pq{display:flex;gap:12px;margin-top:10px}.pq>i{font-style:normal;font-size:24px;line-height:1.2}.pq small{color:var(--muted);display:block}.pq b{font-size:16px}.pq p{margin:3px 0 0;line-height:1.4}
#diario_{justify-content:flex-start;overflow:auto;gap:12px}#diario_>.card{width:100%;max-width:480px;box-sizing:border-box;text-align:left}.novoD .finA{padding:0;margin-top:10px}.novoD .fraseG{margin-top:0}.falaD{min-height:60px;font-size:19px}.entD{align-items:flex-start}.entD p{margin:3px 0 0;white-space:pre-wrap;line-height:1.45}.infoD{text-align:left;margin:0 0 4px}
.lchart output{font-size:15px;font-weight:800}
`;document.head.append(css)})();
if(ready)self.afterReady();
