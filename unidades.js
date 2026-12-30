/* ---------- comida contada: 1 ovo, 2 ovos, 1 pão, 2 pães. As gramas continuam guardadas por trás ---------- */
{
/* prato do cardápio ; como se chama um ; como se chamam vários ; f = feminino ; medida usada (un quando vazio) */
const CONTA=`
^Ovo de codorna;ovinho;ovinhos
^Ovo;ovo;ovos
^Clara de ovo;clara;claras;f
^Shakshuka;ovo;ovos
^Pizza;fatia;fatias;f;fatia
^Pão (?:de forma|integral|australiano);fatia;fatias;f;fatia
^Pão;pão;pães
^Bisnaguinha;bisnaguinha;bisnaguinhas;f
^Croissant;croissant;croissants
^Torta salgada;fatia;fatias;f;fatia
^Bolo;fatia;fatias;f;fatia
^Pudim;fatia;fatias;f;fatia
^Tapioca;tapioca;tapiocas;f
^Crepioca;crepioca;crepiocas;f
^Panqueca;panqueca;panquecas;f
^Omelete;omelete;omeletes
^Nuggets;nugget;nuggets
^Salsicha;salsicha;salsichas;f
^Linguiça;linguiça;linguiças;f
^Almôndega;almôndega;almôndegas;f
^Coxa de frango;coxa;coxas;f
^Asa de frango;asa;asas;f
^(?:Peito de frango|Peixe grelhado|Peixe frito|Salmão);filé;filés
^(?:Bife|Patinho|Alcatra);bife;bifes
^Bisteca;bisteca;bistecas;f
^Espetinho;espetinho;espetinhos
^(?:Presunto|Mortadela|Peito de peru|Salame|Bacon|Queijo muçarela|Queijo minas|Queijo prato);fatia;fatias;f;fatia
^(?:Sushi|Sashimi);peça;peças;f
^Temaki;temaki;temakis
^Coxinha;coxinha;coxinhas;f
^Pastel;pastel;pastéis
^Esfiha;esfiha;esfihas;f
^Quibe;quibe;quibes
^Empada;empada;empadas;f
^Enroladinho;enroladinho;enroladinhos
^(?:X-|Lanche|Big Mac|Sanduíche|Misto|Cachorro|Kebab);lanche;lanches
^Hambúrguer;hambúrguer;hambúrgueres
^Taco$;taco;tacos
^Banana com aveia;porção;porções;f
^Banana;banana;bananas;f
^Maçã;maçã;maçãs;f
^Laranja;laranja;laranjas;f
^Mexerica;mexerica;mexericas;f
^Pera;pera;peras;f
^Kiwi;kiwi;kiwis
^Goiaba;goiaba;goiabas;f
^Morango;morango;morangos
^Uva$;uva;uvas;f
^Caqui;caqui;caquis
^Ameixa;ameixa;ameixas;f
^Pêssego;pêssego;pêssegos
^Caju$;caju;cajus
^Limão;limão;limões
^Manga$;manga;mangas;f
^Mamão;fatia;fatias;f;fatia
^Batata assada;batata;batatas;f
^Tomate;tomate;tomates
^Azeitona;azeitona;azeitonas;f
^Castanhas;castanha;castanhas;f
^Paçoca;paçoca;paçocas;f
^Bis$;bis;bis
^Brigadeiro;brigadeiro;brigadeiros
^Picolé;picolé;picolés
^Barra de;barra;barras;f
^Chocolate;quadradinho;quadradinhos;;quadradinho
^(?:Biscoito|Bolacha);bolacha;bolachas;f
^(?:Iogurte natural|Iogurte de frutas);pote;potes;;pote
^Whey;scoop;scoops;;scoop
^(?:Refrigerante|Guaraná|Cerveja|Energético);lata;latas;f;lata`.trim().split("\n").map(l=>{const[r,um,varios,f,m]=l.split(";");return[new RegExp(r),um,varios,!!f,m||"un"]});
/* nomes compridos da tabela que são a mesma comida contada */
const TABELA=[[/^Ovo, (?:de )?codorna, inteiro/,"Ovo de codorna"],[/^Ovo, (?:de )?galinha, inteiro/,"Ovo cozido"],[/^Ovo, (?:de )?galinha, clara, c/,"Clara de ovo"],[/^Banana, (?:da terra|nanica|pacova), crua/,"Banana nanica"],[/^Banana, (?!ouro)[^,]+, (?:crua|in natura)/,"Banana"],[/^Laranja, [^,]+, crua/,"Laranja"],[/^Maçã, [^,]+, com casca, crua/,"Maçã"],[/^Pão, .*forma/,"Pão de forma"]];
let nomes=null;const guarda=new Map();
/* de quanto é um: {g, um, varios, f}. null = comida que não se conta (arroz, feijão, carne moída) */
self.undDe=nome=>{
  nome=String(nome||"");if(/\(\d+(?:[.,]\d+)? [^)]+\)\s*$/.test(nome))return null;if(guarda.has(nome))return guarda.get(nome);
  if(!nomes){nomes=new Map();for(const p of PRATOS){nomes.set(p.n,p);if(p.v[0]==="="){const r=p.v.slice(1).split("~")[0];if(!nomes.has(r))nomes.set(r,p)}}}
  const t=TABELA.find(t=>t[0].test(nome)),p=nomes.get(nome)||(t?nomes.get(t[1]):indice().m.get(semDe(chave(nome.replace(/\([^)]*\)/g," "))))),c=p&&CONTA.find(c=>c[0].test(p.n)),g=c&&p.m[c[4]],u=g?{g,um:c[1],varios:c[2],f:c[3]}:null;
  if(guarda.size>600)guarda.clear();guarda.set(nome,u);return u};
self.undNome=(u,q)=>q>=2?u.varios:u.um;
self.undTxt=(u,q)=>q===.5?`${u.f?"meia":"meio"} ${u.um}`:`${String(r1(q)).replace(".",",")} ${undNome(u,q)}`;
/* quantos deu: só quando o peso bate com um número redondo; 150 g de frango pesados continuam 150 g */
self.undQtd=(u,g)=>{const q=Math.round(g/u.g*2)/2;return q>=.5&&Math.abs(q*u.g-g)<=Math.max(1,g*.05)?q:0};
self.qtdCurta=(n,g)=>{const u=g>0&&undDe(n),q=u&&undQtd(u,g);return q?undTxt(u,q):`${r1(g)} g`};
self.qtdTxt=(n,g)=>{const c=qtdCurta(n,g);return/ g$/.test(c)?c:`${c} · ${r1(g)} g`};
/* − 2 + ovos, devolvendo sempre gramas. "em gramas" troca o campo para quem pesou */
self.contaUn=(u,g,on)=>{
  const c=el("div","contaU"),q0=undQtd(u,g);let peso=g>0&&!q0;
  const monta=()=>{const s=peso?stepper(r1(g),10,"g",v=>on(g=v)):stepper(undQtd(u,g)||r1(g/u.g),1,undNome(u,g/u.g),v=>{g=r1(v*u.g);s.querySelector("span").textContent=undNome(u,v);on(g)}),t=button(peso?`contar ${u.varios}`:"em gramas",()=>{peso=!peso;monta()},"trocaU");t.type="button";c.replaceChildren(s,t)};monta();return c};
/* quantos? para quem ainda não registrou */
self.quantoBox=(f,g,ok)=>{const u=undDe(f[0]);let v=g;const a=dialog(f[0].split(/[(]/)[0].slice(0,60),'<div class="quantoU"></div><p class="previa"></p>'),d=$("dlg"),ver=()=>{const x=scale(f,v);d.querySelector(".previa").innerHTML=`<b>${pt(x.k)} kcal · ${pt(x.p)} g prot</b>`};
  d.querySelector(".quantoU").append(contaUn(u,g,x=>{v=x;ver()}));ver();a.append(button("Registrar",()=>{d.close();if(v>0)ok(v)},"primary"));a.closeBtn()};
/* conferência: o que se conta aparece contado; o campo de gramas fica por trás e a soma continua a mesma */
const confere=confirmItems;confirmItems=(list,key)=>{confere(list,key);
  list.forEach((i,n)=>{const u=num(i.g)>0&&undDe(i.n),campo=$("dlg").querySelector(`[data-g="${n}"]`);if(!u||!campo)return;const l=campo.closest("label"),b=el("div","confU",`<span>${esc(i.n)} · ${Math.round(num(i.k))} kcal · ${Math.round(num(i.p))} g prot<br>Quantos? (0 = não comi)</span>`);
    campo.hidden=true;campo.type="hidden";b.append(campo,contaUn(u,num(i.g),g=>{campo.value=g;campo.dispatchEvent(new Event("input",{bubbles:true}))}));l.replaceWith(b)})};
document.head.append(Object.assign(document.createElement("style"),{textContent:`
.contaU{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.contaU .passo{grid-template-columns:44px 56px auto 44px}.contaU .passo span{min-width:40px;color:var(--fg);font-weight:700}.trocaU{background:none!important;border:0!important;color:var(--muted)!important;font-size:14px;padding:10px 6px;text-decoration:underline;width:auto}.confU{margin-top:12px}.confU>span{display:block;color:var(--muted);font-size:14px;margin-bottom:6px}.quantoU{display:flex;justify-content:center}
.porc .conta{display:grid;grid-template-columns:52px 1fr 52px;align-items:center}.porc .conta>button{height:52px;padding:0;font-size:26px;border-radius:50%}.porc .conta>button[hidden]{display:block;visibility:hidden}.porc .conta input[type=number]{width:auto;min-width:0;max-width:130px}`}));
}
