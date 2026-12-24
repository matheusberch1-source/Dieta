/* ---------- saldo sempre certo: pergunta ao banco na hora, mostra de quando é cada valor e aceita a correção da pessoa ---------- */
/* vale o mais novo: o que o banco disse ou o que a pessoa contou depois */
function valorDe(x,v){const m=fin?.mao?.[x.id];return m&&m.t>(x.em||0)?m.v:v}
const horaDe=t=>{if(!t)return"outro dia";const d=new Date(t),k=iso(d),h=d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});return k===todayK()?`hoje às ${h}`:k===dayAt(-1)?`ontem às ${h}`:`dia ${br(k)}`};
/* "agora", "hoje às 08:10", "ontem às 21:40" */
function idadeDe(x){const m=fin.mao?.[x.id];if(m&&m.t>(x.em||0))return`você contou ${horaDe(m.t)}`;return!x.em?"outro dia":Date.now()-x.em<9e5?"agora":horaDe(x.em)}
const velhoDe=x=>{const t=Math.max(x.em||0,fin.mao?.[x.id]?.t||0);return!t||Date.now()-t>432e5};
/* o mais antigo de vários valores, em duas palavras */
const diaDosValores=l=>{const t=Math.min(...l.map(x=>Math.max(x.em||0,fin.mao?.[x.id]?.t||0)));return t&&Date.now()-t<9e5?"de agora":("de "+horaDe(t).split(" às")[0]).replace("de dia","do dia")};
/* saldo direto do banco, sem esperar a leitura do dia. É só consulta */
let vendoSaldo=false;
async function saldosAgora(pediu){
  if(vendoSaldo||lendo||!temBanco()||!Android.bankOn()||semNet())return;vendoSaldo=true;let mudou=0;
  try{for(const c of finLe().contas){
    if(c.tipo!=="conta"||!pediu&&Date.now()-(c.ag||0)<6e5)continue;
    try{const r=await bancoLe(`/accounts/${c.id}/balance`),v=r?.balance;if(typeof v!=="number"||!Number.isFinite(v))throw{st:502};
      const agora=Date.now(),dito=Date.parse(r.updateDateTime),em=dito&&dito<agora-36e5?dito:agora;c.ag=agora;
      if(em>=(c.em||0)){/* o mesmo valor de antes: o banco ainda não viu o gasto que a pessoa contou */if(cent(v)!==c.saldo)delete c.q;else c.q??=c.em||agora;c.saldo=cent(v);c.em=em;c.vivo=1}mudou++}
    catch(e){if(e?.st===0)break;c.ag=Date.now();c.vivo=0;mudou++} // o banco não responde na hora: fica o último valor, com a data dele
  }if(mudou)finGuarda()}finally{vendoSaldo=false;if(mudou)self.finMuda?.()}
}
/* a pessoa conta quanto tem agora; o próximo valor novo do banco assume sozinho */
function contaValor(x,v){finLe();(fin.mao??={})[x.id]={v:cent(Math.max(x.tipo==="conta"?-1e7:0,v)),t:Date.now()};const vivos=new Set([...fin.contas,...fin.inv].map(q=>q.id));for(const k in fin.mao)if(!vivos.has(k))delete fin.mao[k];finGuarda();self.finMuda?.()}
const nomeDe=x=>x.tipo==="conta"?x.banco:x.n;
function acertaBox(x){
  const real=x.tipo==="conta"?fin.contas.find(c=>c.id===x.id):fin.inv.find(i=>i.id===x.id);if(!real)return;const v=valorDe(real,real.saldo??real.v);
  form(`Quanto tem agora em ${nomeDe(real)}?`,[["v","Valor em reais","text",escondido()?"":String(v).replace(".",",")]],r=>{const n=lerValor(r.v);if(n==null)return toast("Escreva só o valor, como 25,50.");contaValor(real,n);toast(`Pronto. ${nomeDe(real)}: ${R$(n)}.`)});
}
const lerValor=s=>{const m=/^-?\s*(?:r\$\s*)?(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)$/i.exec(String(s??"").trim());return m?+m[1].replace(/\.(?=\d{3}(?:\D|$))/g,"").replace(",",".")*(/^-/.test(String(s).trim())?-1:1):null};
function linhaConta(c){
  const v=valorDe(c,c.saldo),r=el("button","item contaS",`<div class="t"><b>${esc(c.banco)}</b><small>${c.nome}${c.final?" final "+esc(c.final):""}</small><small class="${velhoDe(c)?"velho":"novo"}">${velhoDe(c)?"⚠️ valor de ":""}${idadeDe(c)}</small></div><div class="dirF"><b>${c.moeda==="BRL"?R$(v):escondido()?"••••":v.toLocaleString("pt-BR",{style:"currency",currency:c.moeda})}</b><small>corrigir</small></div>`);
  r.type="button";r.onclick=()=>acertaBox(c);return r;
}
const falaSaldo=()=>{const l=fin.contas.filter(c=>c.tipo==="conta"&&c.moeda==="BRL"),velha=l.filter(velhoDe);return`${l.length>1?"Somando as contas, você":"Você"} tem ${R$(saldoTotal())}${velha.length?`. O valor do ${velha.map(c=>c.banco).join(" e ")} é de ${idadeDe(velha[0])}; se mudou, me conta`:""}.`};

/* ---- falar: "tirei 30 do Nubank", "agora tenho 12 reais no Mercado Pago", "zerei a conta" ---- */
function leSaldo(txt){
  const s=semAcento(txt).replace(/\s+/g," ").trim();if(/\?|^quanto|^qual|\bquanto (?:eu )?tenho\b/.test(s)||/kcal|caloria|proteina|\bkg\b|quilos?|gramas?|\bml\b/.test(s))return null;finLe();
  const alvos=[...fin.contas.filter(c=>c.tipo==="conta"),...fin.inv.filter(i=>i.cofre)],cofre=/cofrinho|caixinha|reserva|guardad/.test(s),bs=[...new Set(alvos.map(a=>a.banco))].filter(b=>s.includes(semAcento(b))),porNome=alvos.filter(a=>a.cofre&&semAcento(a.n).split(" ").some(w=>w.length>4&&!/cofrinho|caixinha/.test(w)&&s.includes(w)));
  const din=/r\$|\breais\b|\breal\b|\bcontos?\b|\bpila\b/.test(s),lugar=bs.length||porNome.length||cofre||/\b(?:minha |da |na |a )?conta\b|\bsaldo\b|\bbanco\b/.test(s);if(!lugar)return null;
  const zera=/\b(?:zerei|zerou|zerad[oa]|nao (?:tenho|tem) (?:mais )?nada|sem nada|esvaziei|tirei tudo|saquei tudo)\b/.test(s),m=VALOR.exec(s),tira=/\b(?:tirei|saquei|retirei|resgatei|transferi|mandei)\b/.test(s),poe=/\b(?:guardei|depositei|coloquei|botei|pus)\b/.test(s),tem=/\b(?:tenho|sobrou|sobraram|ficou|restou|restam|fiquei com|saldo (?:e|esta|ta|agora)|esta com|ta com|so tem|agora tem)\b/.test(s);
  if(!zera&&(!m||!(tira||poe||tem)))return null;if(/conta (?:de|da) (?:luz|agua|internet|telefone|gas)|fatura/.test(s)||/\b(?:salario|limite)\b/.test(s))return null;
  let n=0;if(!zera){n=+m[1].replace(/\.(?=\d{3}\b)/g,"").replace(",",".");if(m[2])n*=1000;if(!din&&!bs.length&&!porNome.length&&!cofre&&!/saldo|conta/.test(s))return null}
  let l=porNome.length?porNome:alvos.filter(a=>(!bs.length||bs.includes(a.banco))&&(cofre?a.cofre:!a.cofre));if(!l.length&&bs.length)l=alvos.filter(a=>bs.includes(a.banco));
  return{l,n,f:zera?"zera":tem&&!tira&&!poe?"tem":tira&&!(/\b(?:transferi|mandei)\b/.test(s)&&bs.some(b=>new RegExp(`\\b(?:pro|pra|para|para o|para a|no|na) ${semAcento(b)}`).test(s)))?"tira":"poe"};
}
const novoDe=(r,x)=>{const v=valorDe(x,x.saldo??x.v);return cent(r.f==="zera"?0:r.f==="tem"?r.n:r.f==="tira"?v-r.n:v+r.n)};
/* devolve a fala, ou null quando não é com ele. Mais de um lugar possível: pergunta qual */
function acertaFala(txt){
  const r=leSaldo(txt);if(!r)return null;if(!r.l.length)return fin.contas.length?"Não achei essa conta. Me diga o nome do banco.":null;
  const faz=x=>{contaValor(x,novoDe(r,x));return`Certo. ${nomeDe(x)} agora está com ${R$(valorDe(x,0))}.`};
  if(r.l.length===1)return faz(r.l[0]);const a=dialog("De qual?","");for(const x of r.l.slice(0,8))a.append(button(`${esc(nomeDe(x))}<small>${esc(x.cofre?x.banco:x.nome)} · ${R$(valorDe(x,x.saldo??x.v))}</small>`,()=>{$("dlg").close();toast(faz(x))},"plan wide"));a.closeBtn();return"De qual deles?";
}
const respondeSaldo=respondeFin;respondeFin=function(t){finLe();return acertaFala(t)||respondeSaldo(t)};
const entendeSaldo=understand;understand=async(text,q)=>{if(ready&&!q&&!busy){const f=acertaFala(text);if(f){$("text").value="";hints();msg("");if(!$("dlg").open)toast(f);finDesenha();return"ok"}}return entendeSaldo(text,q)};
document.head.append(Object.assign(document.createElement("style"),{textContent:`.contaS{width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--soft);border-radius:0;padding:12px 0;font-weight:500}.contaS .t small{display:block}.contaS .novo{color:var(--entrou,var(--leaf))}.contaS .velho{color:var(--orange);font-weight:700}.contaS .dirF small{color:var(--muted);text-decoration:underline}`}));
