/* ---------- backup, erros, versão anterior, teste no celular e relatório semanal ---------- */
/* registro de erros para copiar e mandar */
function logError(t){try{const l=JSON.parse(localStorage.getItem("erros")||"[]");l.push(new Date().toISOString().slice(0,16)+" "+String(t).slice(0,200));localStorage.setItem("erros",JSON.stringify(l.slice(-30)))}catch{}}
addEventListener("error",e=>logError(e.message+" @"+e.lineno));
addEventListener("unhandledrejection",e=>logError(e.reason?.message||e.reason?.code||e.reason));

/* backup automático no arquivo escolhido (celular ou Google Drive) */
let backupTimer;
self.autoBackup=()=>{if(!self.Android?.backupWrite)return;clearTimeout(backupTimer);backupTimer=setTimeout(()=>{Android.backupWrite(JSON.stringify(data));setTimeout(renderSolid,1500)},3000)};

function renderSolid(){
  if(!self.Android?.backupState)return;
  const box=$("solid");box.hidden=false;
  const b=JSON.parse(Android.backupState());
  box.innerHTML=`<h2>🛡️ Segurança dos dados</h2><p class="note">${b.on?(b.last?"Backup automático ligado. Último: "+esc(b.last):"Backup escolhido, ainda sem gravar."):"⚠️ Backup automático desligado."}${b.error?" · "+esc(b.error):""}</p><div style="display:grid;gap:8px"></div><input type="file" accept="application/json,text/plain,*/*" hidden>`;
  const list=box.querySelector("div"),file=box.querySelector("input");
  const add=(label,fn,cls)=>{const x=btn(label,label,fn);x.className=cls||"";list.append(x)};
  add(b.on?"Trocar o arquivo de backup":"Ligar backup automático (celular ou Drive)",()=>Android.backupChoose(),b.on?"":"primary");
  add("Restaurar de um arquivo",()=>file.click());
  file.onchange=async()=>{const f=file.files[0];if(!f)return;$("backup").value=await f.text();$("import").click()};
  if(Android.canRollback())add("↩️ Voltar à versão anterior",()=>form("Voltar à versão anterior do app? Seus registros não mudam.",[],()=>Android.rollback(),"Voltar"));
  add("🐞 Copiar registro de erros",()=>{const t=(JSON.parse(localStorage.getItem("erros")||"[]").join("\n"))||"Nenhum erro registrado.";$("backup").value=t;$("backup").select();let ok=false;try{ok=document.execCommand("copy")}catch{}toast(ok?"Copiado. Cole na conversa.":"Veja o texto em Backup.")});
  add("📱 Testar no meu celular",checklist);
}
function checklist(){
  const tests=["Creatina: Testar em 10 s com a tela bloqueada","GPS: caminhar 5 min com a tela apagada e conferir a distância","Widget: adicionar na tela inicial","Comida: escrever, mandar foto e mandar print","Print: compartilhar um pedido com o app","Backup: ligar e ver a data do último","Lembretes: ligar e esperar um","Widget: botões de água, foto e creatina","Zeca na tela bloqueada durante treino e corrida"];
  let done={};try{done=JSON.parse(localStorage.getItem("testes")||"{}")}catch{}
  const d=$("dlg");d.innerHTML=`<h2>Testes no celular</h2>${tests.map((t,i)=>`<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" data-t="${i}" style="width:22px" ${done[i]?"checked":""}>${esc(t)}</label>`).join("")}<button class="wide" style="margin-top:12px">Fechar</button>`;
  d.onchange=e=>{if(e.target.dataset.t){done[e.target.dataset.t]=e.target.checked;localStorage.setItem("testes",JSON.stringify(done))}};
  d.querySelector("button").onclick=()=>d.close();d.showModal();
}
/* relatório semanal: compara com os 7 dias anteriores */
function weekly(){
  const all=lastDays(14),part=(list)=>{const used=list.filter(x=>x.items.length),avg=f=>used.length?Math.round(used.reduce((s,x)=>s+total(x,f),0)/used.length):0,keys=new Set(list.map(x=>x.key)),t=data.treino||{};
    return{dias:used.length,k:avg("k"),p:avg("p"),treinos:(t.logs||[]).filter(l=>keys.has(l.d)).length,km:(t.runs||[]).filter(r=>keys.has(r.d)).reduce((s,r)=>s+r.m,0)/1000,agua:list.filter(x=>x.water>=goals().w).length}};
  const a=part(all.slice(0,7)),b=part(all.slice(7)),g=goals(),arrow=(x,y)=>!y?"":x>y?" ▲":x<y?" ▼":" =";
  const tips=[a.treinos<3&&`${a.treinos===2?"Faltou":"Faltaram"} ${nDe(3-a.treinos,"treino")} para os 3 da semana.`,a.dias&&a.p<g.p*.9&&`Proteína média ${g.p-a.p} g abaixo: some uma porção no café ou lanche.`,a.dias<6&&"Registre todos os dias para o relatório ficar fiel.",a.agua<4&&"Água: a meta foi batida em poucos dias."].filter(Boolean);
  return`<h2>📋 Relatório dos últimos 7 dias</h2><p>Dias registrados: <b>${a.dias}</b>${arrow(a.dias,b.dias)}<br>Média: <b>${pt(a.k)} kcal</b>${arrow(a.k,b.k)} · <b>${a.p} g prot</b>${arrow(a.p,b.p)}<br>Treinos: <b>${a.treinos}</b>${arrow(a.treinos,b.treinos)} · Corrida: <b>${a.km.toFixed(1).replace(".",",")} km</b>${arrow(a.km,b.km)}<br>Meta de água: <b>${a.agua}</b> ${a.agua===1?"dia":"dias"}</p><p class="note">${esc(tips.join(" ")||"Semana muito boa. Mantenha.")}</p><small class="note">▲▼ comparado aos 7 dias anteriores</small>`;
}
function renderReport(){let c=$("report");if(!c){c=document.createElement("div");c.className="card";c.id="report";$("v-hist").prepend(c)}c.innerHTML=weekly()}
$("t-hist")?.addEventListener("click",renderReport);
self.afterReady=()=>{renderSolid();renderReport();autoBackup()};
document.addEventListener("visibilitychange",()=>{if(!document.hidden)renderSolid()});
self.onBackupChosen=()=>{Android.backupWrite(JSON.stringify(data));setTimeout(()=>{renderSolid();toast("Backup automático ligado")},1200)};
