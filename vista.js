/* ---------- versão 43, visual: topo limpo, balão que não tapa nada, botão + que sai da frente e o dia em 4 círculos ---------- */

/* ---- balão: uma frase curta, um por vez, só onde há espaço ---- */
const fraseCurta=t=>{t=String(t).trim();if(t.length<=74)return t;const p=t.match(/[^.!?]+[.!?…]+/g)||[t];let o="";for(const x of p){if((o+x).trim().length>74)break;o+=x}return(o.trim()||t.slice(0,70).replace(/\s\S*$/,"")+"…")};
self.cabeFala=t=>{
  const f=$("zfala"),b=$("streak")?.querySelector(".say");f.hidden=true;f.pos=null;f.className="";
  /* em Hoje a frase já aparece no topo: dois balões seriam demais */
  if(tabNow()===0&&b?.offsetParent){const r=b.getBoundingClientRect();if(r.bottom>50&&r.top<navTopo())return false}
  f.textContent=fraseCurta(t);f.hidden=false;const w=f.offsetWidth,h=f.offsetHeight,k=zUn(Solto.s),x=Solto.x,y=Solto.y-scrollY,C=CAIXA[zecaVivo()?.pose0||"sentado"][0],topo=y+C[1]*k,meia=Math.max(C[2],-C[0])*k,l=tapados(),L=q=>clamp(q,8,innerWidth-w-8),lugares=[["",L(x-w/2),topo-h-8],["",L(x-w*.85),topo-h-8],["",L(x-w*.15),topo-h-8],["la",x+meia+8,topo],["la",x-meia-w-8,topo]];let m=null;
  if(Math.abs(Solto.r)<45)for(const[c,a,e]of lugares){if(a<6||a+w>innerWidth-6||e<8||e+h>navTopo()-6)continue;const q=custo(l,[{left:a,right:a+w,top:e,bottom:e+h}]);if(q<=.02&&(!m||q<m.q))m={c,a,e,q}}
  if(!m){f.hidden=true;return false}f.className=m.c;f.pos=[m.a-x,m.e-y];f.style.setProperty("--p",clamp(x-m.a,16,w-16)+"px");return true;
};

/* ---- topo limpo: o sol e a lua ficam ao lado da data, sem encostar no título ---- */
function astroTopo(){const a=$("ceu")?.querySelector(".astro"),d=$("topDate");if(!d)return;let s=$("astroT");if(!s){s=el("span");s.id="astroT";s.dataset.emoji="";s.setAttribute("aria-hidden","true")}if(s.nextSibling!==d)d.before(s);const t=a?.textContent||"";if(s.dataset.t!==t){s.dataset.t=t;s.innerHTML=a?.innerHTML||""}}
const ceuVista=self.ceu;self.ceu=()=>{ceuVista();astroTopo()};
const temaVista=theme;theme=function(...a){const r=temaVista(...a);if(ready)self.ceu();return r}; /* o céu acompanha a troca de tema na hora */

/* ---- o botão + sai da frente quando a tela desce e volta quando ela sobe ---- */
let rolaY=0;addEventListener("scroll",()=>{const b=$("mao"),y=scrollY,d=y-rolaY;if(Math.abs(d)<6)return;rolaY=y;if(!b||$("maoM"))return;const foi=b.classList.contains("saiu"),sai=y>30&&d>0;if(sai!==foi){b.classList.toggle("saiu",sai);b.inert=sai}},{passive:true});
const showVista=show;show=(...a)=>{const r=showVista(...a),b=$("mao"),p=zecaVivo?.();/* prato e copo ficam na tela Hoje */if(p?.now&&tabNow()!==0&&(p.now.group||ZECA.find(z=>z.id===(p.now.id||p.now))?.group)==="comer")p.finish();if(b){b.style.transition="none";b.classList.remove("saiu");b.inert=false;void b.offsetWidth;b.style.transition=""}rolaY=scrollY;return r};

/* ---- o dia em 4 círculos: quanto já foi, com o número dentro ---- */
const circulo=(p,cor,txt)=>`<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35" fill="none" stroke="var(--line)" stroke-width="6.5"/>${p>0?`<circle cx="40" cy="40" r="35" fill="none" stroke="var(${cor})" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${(219.9*clamp(p,0,1)).toFixed(1)} 220" transform="rotate(-90 40 40)"/>`:""}<text x="40" y="${txt.length>5?45:46.5}" text-anchor="middle" font-size="${txt.length>5?16:txt.length>4?18.5:21}" font-weight="900" fill="var(--fg)">${txt}</text></svg>`;
function dia4(){
  const m=$("meters"),meds=m?.querySelector(".meds");if(!m||!meds||!ready)return;let g=$("dia4");if(!g){g=el("div","dia4");g.id="dia4"}if(g.nextSibling!==meds)meds.before(g);
  const d=day(todayK()),G=goals(),k=total(d,"k"),p=total(d,"p"),n=d.steps||0,meta=stepGoal(),h=xt().sleep[todayK()],s=sleepScore(),liga=self.Android?.body&&!corpoZ?.on&&!n,cama=$("corpo2")?.children[1]?.querySelector("span small:last-child")?.textContent||"",resta=(v,g,u)=>v<=g?`faltam ${pt(Math.round(g-v))}${u}`:`passou ${pt(Math.round(v-g))}${u}`;
  const L=[["Calorias",k/G.k,k>G.k?"--red":"--kcal",pt(Math.round(k)),resta(k,G.k,""),()=>vaiPara("hoje","O que comi")],["Proteína",p/G.p,"--leaf",pt(Math.round(p))+" g",p>=G.p?"meta batida":resta(p,G.p," g"),()=>vaiPara("hoje","O que comi")],["Passos",n/meta,"--orange",n?n>=1e4?(n/1000).toFixed(1).replace(".",",")+"k":pt(n):"0",liga?"ligar":n>=meta?"meta batida":resta(n,meta,""),()=>stepsBox()],["Sono",s?s.s/100:0,"--blue",h?hText(h):"–",/^cama/.test(cama)?cama:s?sleepWord(s.s):"ver",()=>nightBox()]];
  g.replaceChildren(...L.map(([t,q,c,v,b,f])=>{const x=button(`${circulo(q,c,v)}<b>${t}</b><small>${b}</small>`,f);x.setAttribute("aria-label",`${t}: ${v}, ${b}`);return x}));
  /* um recado só, o mais útil agora */
  const N=[...$("corpo2")?.querySelectorAll(".note")||[]],q=N.find(x=>x.matches(".empurra"))||N.find(x=>/kcal/.test(x.textContent))||N[0];for(const x of N)if(x!==q)x.remove();
}
const tilesVista=corpoTiles;corpoTiles=()=>{tilesVista();dia4()};
const readyVista=self.afterReady;self.afterReady=()=>{readyVista();astroTopo();corpoTiles()};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
#ceu .astro{display:none!important}#astroT{margin-left:auto;font-size:24px;line-height:1;flex:none;display:inline-flex}#astroT .ic,#astroT svg,#astroT img{width:24px;height:24px;margin:0}#astroT:empty{display:none}#top #astroT+small{margin-left:0;white-space:nowrap;color:var(--fg);opacity:.86}#top h1{white-space:nowrap}#topDate{min-width:0;overflow:hidden;text-overflow:ellipsis}body.letraG #astroT{display:none}body.letraG #astroT+#topDate{margin-left:auto}
#ceu .estrelas{opacity:.75;background:radial-gradient(circle at 1.6% 118px,#fff 1px,transparent 2px),radial-gradient(circle at 98.4% 176px,#fff 1.3px,transparent 2.3px),radial-gradient(circle at 98.8% 92px,#cde 1px,transparent 2px),radial-gradient(circle at 1.2% 214px,#cde 1.2px,transparent 2.2px)}
#quick small{font-size:13px}
#zfala{max-width:200px;font-size:15px}#zfala.la::after{display:none}
#mao{transition:transform .25s,opacity .2s}#mao.saiu{transform:translateY(90px) scale(.7);opacity:0;pointer-events:none}
.dia4{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.dia4 button{display:block;min-width:0;padding:4px 0;border:0;background:none;text-align:center;border-radius:14px}.dia4 svg{display:block;width:min(100%,82px);margin:0 auto 6px}.dia4 text{font-variant-numeric:tabular-nums;letter-spacing:-.5px}.dia4 b{display:block;font-size:14.5px;line-height:1.2}.dia4 small{display:block;color:var(--muted);font-size:13px;font-weight:600;line-height:1.25;margin-top:2px}
.dia4~.meds,.dia4~.corpo2>button{display:none}#meters .corpo2{display:block;margin-top:6px}#meters .corpo2:not(:has(.note)){display:none}#meters .corpo2 .note{margin:4px 0 0}#meters .corpo2 .note b{display:inline;font-size:inherit}
@media(prefers-reduced-motion:reduce){#mao{transition:none}}`}));
