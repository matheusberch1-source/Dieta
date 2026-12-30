/* ---------- telas cheias, foto do Zeca e montar o prato ---------- */
function fullLayer(id,title){
  const o=overlay(id),bar=el("div","gtop"),h=el("b",null,title),x=button("✕",()=>closeLayer(o),"sair");x.setAttribute("aria-label","Voltar");o.className="jogao";o.dataset.emoji="";bar.append(x,h);o.append(bar);o.head=h;return o;
}
/* em tela cheia ele fica animado, mesmo com fome ou sono */
const modeFull=self.zecaMode;self.zecaMode=p=>p?.snap||p?.root?.closest?.(".jogao")?"normal":modeFull(p);
FOODS.unshift([/batata.*doce/i,"🍠"],[/chocolate/i,"🍫"],[/cenoura/i,"🥕"],[/tomate/i,"🍅"],[/alface|couve|repolho/i,"🥬"],[/br[óo]colis/i,"🥦"],[/abacate/i,"🥑"],[/abacaxi/i,"🍍"],[/melancia/i,"🍉"],[/manga/i,"🥭"],[/mandioca|inhame/i,"🍠"],[/sardinha|sarda/i,"🐟"],[/feij/i,"🍲"],[/milho/i,"🌽"],[/pepino/i,"🥒"],[/lim[ãa]o/i,"🍋"],[/p[êe]ssego/i,"🍑"],[/melão/i,"🍈"],[/^pera|, pera/i,"🍐"],[/coco/i,"🥥"],[/camar[ãa]o/i,"🍤"]);

/* foto: escolha a pose e o fundo; vira imagem para compartilhar */
const POSES=[["","Normal",0],["oi","Oi",.5],["joinha","Joinha",.5],["beijinho","Beijo",.5],["sorrisao","Sorrisão",.5],["lingua","Língua",.5],["coracaozinho","Coração",.5],["rei","Rei",.5],["rosca","Halter",.35],["morder","Comendo",.3],["violao","Violão",.5],["confete","Festa",.45],["tchans","Tchãrã",.5]];
/* o macaco do jeito que está vestido, como imagem com fundo transparente */
async function petSnap(z,u=0,{size=1080,view="-70 -120 1164 1164",bare,breath,pose,traje,cara}={}){
  const box=el("div","pet"),p=puppet(box,"macaco");p.on=false;p.quiet=p.snap=1;box.style.cssText="position:fixed;left:-2000px;width:512px;height:512px";document.body.append(box);
  try{
    wear();p.tired=false;p.q.bag?.setAttribute("opacity",0);if(pose)p.pose0=pose;if(traje)self.veste?.(p,traje);if(cara)p.cara=cara;p.nextIdle=1e12;for(const k in p.sp)p.sp[k].v=p.sp[k].s=0;if(breath!=null)p.breath=()=>breath;p.blink=1e12;zecaStill(p,typeof z==="string"?ZECA.find(q=>q.id===z)||null:z,u);/* o olho abre aos poucos ao trocar de cara; na imagem ele já sai aberto */p.eyeAt=p.mouthAt=0;p.draw(performance.now());
    const s=p.root.querySelector("svg").cloneNode(true),l=look();s.setAttribute("xmlns","http://www.w3.org/2000/svg");s.setAttribute("width",size);s.setAttribute("height",size);s.setAttribute("viewBox",view);s.setAttribute("style",p.root.getAttribute("style")||"");
    if(l.forma!=="branco")s.querySelectorAll(".esc").forEach(n=>n.remove());if(l.olho==="preto")s.querySelectorAll(".iris").forEach(n=>n.remove());if(bare)s.querySelectorAll(".z-extra,.z-shade").forEach(n=>n.remove());
    const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(s));await img.decode();return img;
  }finally{p.end();box.remove()}
}
/* o = {bg, text, art:[[imagem,x,y,largura]]} em frações do lado */
async function petImage(pose,scene,size=1080,o={}){
  const img=await petSnap(pose[0],pose[2],{size});await document.fonts.ready;
  const c=document.createElement("canvas"),x=c.getContext("2d");c.width=size;c.height=Math.round(size*1.2);
  const bg=o.bg||SHOP.find(q=>q[0]===scene)?.[5]||"linear-gradient(#ffd23f,#ff9f5f)",deg=/(\d+)deg/.exec(bg),cols=[...bg.matchAll(/#([0-9a-f]{3,8})\s*([\d.]+)?%?/gi)].map(m=>["#"+m[1],m[2]==null?null:+m[2]/100]);
  const g=deg?x.createLinearGradient(0,0,c.width,c.height):x.createLinearGradient(0,0,0,c.height);cols.forEach(([q,at],i)=>g.addColorStop(clamp(at??(i/Math.max(1,cols.length-1))),q));x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
  for(const[src,ax,ay,w]of o.art||[]){const a=new Image();a.src=src[0];await a.decode();x.drawImage(a,ax*size,ay*size,w*size,w*size*src[2]/src[1])}
  if(o.art)x.drawImage(img,size*.2,size*.3,size*.78,size*.78);else x.drawImage(img,size*.02,size*.06,size*.96,size*.96);
  const t=o.text||zName();x.textAlign="center";let f=size*.075;do x.font=`900 ${f}px Nunito,sans-serif`;while(x.measureText(t).width>size*.92&&(f-=2)>20);x.lineWidth=size*.014;x.strokeStyle="#0b1511";x.fillStyle="#fff";x.lineJoin="round";x.strokeText(t,size/2,size*1.145);x.fillText(t,size/2,size*1.145);
  return c.toDataURL("image/png");
}
function photoBox(){
  const o=overlay("fotoz"),pic=el("img"),a=el("div","chips"),b=el("div","chips"),g=el("div","grid2");o.className="jogao";pic.alt="Foto do "+zName();let pose=POSES[1],scene=xt().scene||"",url="",run=0;
  const scenes=[["","Banana"],...SHOP.filter(s=>s[4]==="scene").map(s=>[s[0],s[2]])];
  const draw=async()=>{const n=++run;a.replaceChildren(...POSES.map(p=>button(p[1],()=>{pose=p;draw()},p===pose?"primary":"")));b.replaceChildren(...scenes.map(([id,t])=>button(t,()=>{scene=id;draw()},id===scene?"primary":"")));try{const u=await petImage(pose,scene);if(n===run){url=u;pic.src=u}}catch{toast("Não consegui montar a foto.")}};
  g.append(button("Voltar",()=>closeLayer(o),"sair"),button("📷 Compartilhar",()=>{if(!url)return;sfx("toggleOn");o.animate?.([{filter:"brightness(3)"},{filter:"none"}],280);if(self.Android?.shareImage)Android.shareImage(url.split(",")[1]);else{const l=el("a");l.href=url;l.download="zeca.png";l.click()}},"primary"));
  o.append(pic,a,b,g);draw();
}

/* montar o prato: escolher, ajustar gramas e ver os totais antes de comer */
let plate=[];
function plateBox(){
  const o=overlay("prato"),bar=el("div","gtop"),find=el("input"),res=el("div"),list=el("div"),sum=el("div","card soma"),g=el("div","grid2");o.className="jogao claro";find.placeholder="Buscar alimento: arroz, frango…";find.setAttribute("aria-label","Buscar alimento");find.autocomplete="off";
  const x=button("✕",()=>closeLayer(o),"sair");x.setAttribute("aria-label","Voltar");bar.append(x,el("b",null,"Montar meu prato"));
  const add=button("Vou comer",()=>{if(!plate.length)return;addItems(plate.map(q=>({...scale(q.f,q.g),n:q.f[0]})));plate=[];closeLayer(o)},"primary");g.append(button("Limpar",()=>{plate=[];draw()}),add);
  const base=()=>["arroz tipo 1 cozido","feijão carioca cozido","frango peito grelhado","ovo inteiro cozido","banana prata","patinho grelhado"].map(q=>search(q,1)[0]).filter(Boolean);
  const hits=()=>{const q=find.value.trim(),l=q?search(q,7):base();res.replaceChildren(el("small","note",q?(l.length?"Toque para pôr no prato":"Não achei esse alimento."):"Mais comuns"));for(const f of l){const b=el("button","item",`<div class="t"><span data-emoji>${foodIcon(f[0])}</span> ${esc(f[0])}<small>${Math.round(f[1])} kcal · ${r1(f[2])} g prot em 100 g</small></div><b>+</b>`);b.type="button";b.onclick=()=>{const u=undDe(f[0])?.g||100;const old=plate.find(q=>q.f[0]===f[0]);old?old.g+=u:plate.push({f,g:u});find.value="";sfx("pop",{volume:.5});vib(10);draw()};res.append(b)}};
  const draw=()=>{hits();const t=plateSum(plate),d=day(todayK()),m=goals(),lk=m.k-total(d,"k"),lp=m.p-total(d,"p");
    list.replaceChildren(...plate.map((q,i)=>{const r=el("div","pr"),s=scale(q.f,q.g),U=undDe(q.f[0]),nu=U&&undQtd(U,q.g),by=nu?U.g:10,v=el("b",null,nu?`${String(nu).replace(".",",")}<small>${undNome(U,nu)}</small>`:q.g+" g"),step=n=>()=>{q.g=Math.max(0,q.g+n);if(!q.g)plate.splice(i,1);draw()};r.append(el("span",null,`${esc(q.f[0])}<small>${nu?q.g+" g · ":""}${Math.round(s.k)} kcal · ${Math.round(s.p)} g prot</small>`),button("−",step(-by)),v,button("+",step(by)));r.children[1].setAttribute("aria-label",nu?"Menos 1 "+U.um:"Menos 10 g");r.children[3].setAttribute("aria-label",nu?"Mais 1 "+U.um:"Mais 10 g");return r}));
    sum.innerHTML=`<b>${t.k} kcal · ${t.p} g de proteína</b><small>${plate.length?t.k<=lk?`✅ Cabe: ainda sobram ${Math.round(lk-t.k)} kcal${t.p>=lp?" e a proteína do dia fecha":` e faltam ${Math.round(lp-t.p)} g de proteína`}.`:`⚠️ Passa ${Math.round(t.k-lk)} kcal da meta de hoje.`:`Hoje ainda cabem ${Math.max(0,Math.round(lk))} kcal e faltam ${Math.max(0,Math.round(lp))} g de proteína.`}</small>`;add.disabled=!plate.length};
  find.oninput=hits;o.append(bar,sum,list,find,res,g);draw();
}
const plateSum=l=>{const s=l.map(q=>scale(q.f,q.g)),f=k=>Math.round(s.reduce((a,i)=>a+i[k],0));return{k:f("k"),p:f("p")}};
(()=>{const css=document.createElement("style");css.textContent=`
.jogao{position:fixed;inset:0;z-index:24;background:linear-gradient(#5cc0ef,#c9efc0 70%,#4c9a45);color:#0b1511;display:flex;flex-direction:column;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
.jogao>*{flex:none}.jogao .stage>.scene,.jogao .z-extra,.jogao .mama{display:none}.jogao .stage>.pet{inset:0}.gtop{display:flex;gap:12px;align-items:center;width:100%;max-width:480px;font-size:20px;position:relative;z-index:3}.gtop b{font-weight:800}.gtop button{width:44px;height:44px;padding:0;background:#0b1511;color:#fff;border:0}
.jogao:not(.claro)>.grid2 button:not(.primary),.jogao:not(.claro)>.wide:not(.primary){background:#fff;color:#0b1511;border-color:#fff}
#fotoz{background:var(--bg);color:var(--fg)}#fotoz img{flex:1 1 0;min-height:0;max-width:100%;object-fit:contain;border-radius:24px}#fotoz .chips{max-width:100%;touch-action:pan-x}#fotoz .grid2,#prato .grid2{width:100%;max-width:480px}
#prato{background:var(--bg);color:var(--fg);overflow-y:auto;touch-action:pan-y;user-select:auto}#prato>*{width:100%;max-width:480px}#prato .soma{position:sticky;top:0;z-index:2;text-align:center;box-shadow:0 8px 20px #0006}#prato .soma b{font-size:21px;display:block}#prato small{display:block;color:var(--muted);text-align:left}#prato .soma small{text-align:center}#prato .grid2{position:sticky;bottom:0;background:var(--bg);padding-top:8px;margin-top:auto}
.pr{display:grid;grid-template-columns:1fr 44px 58px 44px;gap:6px;align-items:center;padding:7px 0;border-top:1px solid var(--line)}.pr button{padding:9px 0;font-size:20px}.pr b{text-align:center}#prato .pr b small{text-align:center;font-size:11px;font-weight:600;overflow-wrap:anywhere}
`;document.head.append(css)})();
