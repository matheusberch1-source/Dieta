/* ---------- liso: a tela acompanha o celular (até 180 quadros por segundo) porque o app só trabalha no que aparece ---------- */

/* ---- o Zeca só é desenhado quando está à vista, e o tamanho dele não é medido a cada quadro ---- */
const olhoZ=self.IntersectionObserver&&new IntersectionObserver(l=>{for(const e of l)e.target.dono_.fora_=!e.isIntersecting&&e.boundingClientRect.width>0},{rootMargin:"40px"});
const reguaZ=self.ResizeObserver&&new ResizeObserver(l=>{for(const e of l){const p=e.target.dono_;p.larg_=e.contentRect.width||undefined;if(calm()||!p.on)p.draw(performance.now())}});
self.vigia=(p,c)=>{c.dono_=p;for(const q of p.root.querySelectorAll("svg"))q.style.contain="layout size style";olhoZ?.observe(c);reguaZ?.observe(c)};
const endLiso=Puppet.prototype.end;Puppet.prototype.end=function(){if(this.tela){olhoZ?.unobserve(this.tela);reguaZ?.unobserve(this.tela)}endLiso.call(this)};
/* de quanto em quanto tempo ele redesenha: o dedo na tela vem primeiro; celular forte ganha mais quadros */
let rolouEm=0;addEventListener("scroll",()=>{rolouEm=performance.now()},{passive:true});
self.folgaDele=(p,t)=>{
  const c=p.custo||2,leve=c<2.2;if(c>9)return Math.min(110,c*3); /* celular sem força para o 3D: menos quadros, app solto */
  if(t-rolouEm<160)return 32;
  if(p.now||p.mexe||p.passo!=null||p.hold_||p.held||p.target||p.aura.length||p.talk)return leve?7:15;return leve?15:30;
};

/* contas que olham semanas de dados e mudam devagar: na troca de aba vale a conta do último minuto */
const guardaMin=(f,ms)=>{const g=new Map;return function(...a){if(!abaJa)return f.apply(this,a);const k=todayK()+JSON.stringify(a),q=g.get(k),t=Date.now();if(q&&t-q.t<ms&&t>=q.t)return q.v;const v=f.apply(this,a);g.set(k,{t,v});return v}};
let abaJa=0;funciona=guardaMin(funciona,6e4);const cantosLiso=cantos;cantos=(...a)=>{abaJa++;try{return cantosLiso(...a)}finally{abaJa--}};

/* ---- trocar de aba: cada parte da tela se monta uma vez só ---- */
let trocando=0;const pede=new Set;
const umaVez=f=>function(...a){if(trocando){pede.add(f);return}return f.apply(this,a)};
cantos=umaVez(cantos);enxugaTudo=umaVez(enxugaTudo);
const showLiso=show;show=(...a)=>{trocando++;try{return showLiso(...a)}finally{if(!--trocando){const l=[...pede];pede.clear();for(const f of l)f()}}};
