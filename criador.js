/* ---------- criar o macaco: cores, olhos, cabelo, marcas, corpo, voz e roupas ---------- */
const C3=(n,a,b,c)=>[n,a,b,c];
/* pelo: [nome, cor, sombra do braço de trás, barriga] */
const LOOK={
 pelo:["Pelo",{castanho:C3("Castanho","#b5875d","#94683f","#845a53"),chocolate:C3("Chocolate","#7a4b2c","#5e371d","#54302a"),mel:C3("Mel","#d99a3e","#b67b28","#a4672f"),caramelo:C3("Caramelo","#c8783c","#a35c28","#8d4c33"),areia:C3("Areia","#d8bd92","#b99c70","#a5835f"),ruivo:C3("Ruivo","#cf5a2a","#a8431b","#8f3b26"),cinza:C3("Cinza","#8c97a0","#6f7982","#5d6570"),preto:C3("Preto","#3d3f46","#2b2d33","#26272d"),branco:C3("Branco","#e9e4da","#c9c3b6","#b3a898"),dourado:C3("Dourado","#f2c230","#cb9b13","#b1810f"),rosa:C3("Rosa","#f28bb0","#cf688d","#b8567c"),roxo:C3("Roxo","#8f6ad8","#6f4bb6","#5e3f9c"),azul:C3("Azul","#4d8fe0","#336fbb","#2c5d9e"),verde:C3("Verde","#58b368","#3f914e","#357a45"),turquesa:C3("Turquesa","#2fb8ad","#1f938a","#1b7b78"),vermelho:C3("Vermelho","#d8413f","#ae2e2d","#932a30"),noite:C3("Azul-noite","#36457e","#283461","#222b52"),lavanda:C3("Lavanda","#b7a3e6","#9784c9","#8371b3")}],
 pele:["Pele",{clara:C3("Pêssego","#ffcf8b","#e8b878"),creme:C3("Creme","#ffe3bd","#e8c99f"),bege:C3("Bege","#f0bd86","#d6a26c"),bronze:C3("Bronze","#d99860","#bd7f4a"),cacau:C3("Cacau","#a86a45","#8d5534"),rosada:C3("Rosada","#ffc2b3","#e8a696"),prata:C3("Prata","#d7dee4","#b9c2ca"),menta:C3("Menta","#c8efcf","#a7d3af"),ceu:C3("Céu","#c5e4ff","#a3c6e4")}],
 olho:["Cor dos olhos",{preto:["Preto",""],castanho:["Castanho","#7a4522"],mel:["Mel","#c98a1c"],verde:["Verde","#2f9e52"],azul:["Azul","#2f7fe0"],cinza:["Cinza","#7d8b99"],violeta:["Violeta","#8a4fd6"],rosa:["Rosa","#e0528f"],vermelho:["Vermelho","#d63a3a"],turquesa:["Turquesa","#14a89c"]}],
 forma:["Formato dos olhos",{normal:["Clássico"],branco:["Com branco"],grande:["Grandões"],pequeno:["Pequenos"],cilios:["Com cílios"]}],
 cabelo:["Cabelo",{nada:["Sem"],topete:["Topete"],moicano:["Moicano"],franja:["Franja"],cachos:["Cachos"],black:["Black power"],espetado:["Espetado"],coque:["Coque"],maria:["Maria-chiquinha"],surfista:["Surfista"]}],
 corcabelo:["Cor do cabelo",{marrom:["Marrom","#5b3318"],preto:["Preto","#23201f"],loiro:["Loiro","#f0c14b"],ruivo:["Ruivo","#c8481c"],branco:["Branco","#f1eee8"],azul:["Azul","#2f8cff"],verde:["Verde","#3fbf5a"],rosa:["Rosa","#ff6fae"],roxo:["Roxo","#8a4fe0"],vermelho:["Vermelho","#e03131"]}],
 marca:["Marca do rosto",{nada:["Sem"],sardas:["Sardas"],corado:["Corado"],coracao:["Coração"],estrela:["Estrela"],raio:["Raio"],curativo:["Curativo"],guerreiro:["Guerreiro"],pinta:["Pinta"],bigode:["Bigode"],cavanhaque:["Cavanhaque"],tapa:["Tapa-olho"]}],
 sobr:["Sobrancelha",{nada:["Sem"],fina:["Fina"],grossa:["Grossa"],arqueada:["Arqueada"],falha:["Com risco"]}],
 boca:["Cor da boca",{laranja:["Laranja",""],rosa:["Rosa","#ff6f91"],vermelha:["Vermelha","#e2333f"],vinho:["Vinho","#9c2740"],roxa:["Roxa","#a04fd0"],azul:["Azul","#3b8be0"]}],
 corpo:["Corpo",{normal:["Normal"],magro:["Magrinho"],fofo:["Fofinho"],forte:["Fortão"]}],
 voz:["Voz",{fina:["Fininha",1.65],esquilo:["Esquilo",1.95],normal:["Normal",1.4],grossa:["Grossa",.8],robo:["Lenta e grave",.65]}]};
const DEFAULT={pelo:"castanho",pele:"clara",olho:"preto",forma:"normal",cabelo:"nada",corcabelo:"marrom",marca:"nada",sobr:"nada",boca:"laranja",corpo:"normal",voz:"fina"};
const look=()=>({...DEFAULT,...xt().look});
const zName=()=>xt().nome||"Zeca";
const voiceRate=()=>LOOK.voz[1][look().voz]?.[1]||1.65;
const HAIR0={black:'<circle cx="372" cy="262" r="292" fill="C"/><circle cx="140" cy="330" r="92" fill="C"/><circle cx="600" cy="210" r="96" fill="C"/>',maria:'<circle cx="112" cy="222" r="78" fill="C"/><circle cx="640" cy="130" r="78" fill="C"/><circle cx="150" cy="238" r="20" fill="#ff6fae"/><circle cx="596" cy="160" r="20" fill="#ff6fae"/>',coque:'<circle cx="395" cy="66" r="82" fill="C"/>'};
const CAP='M128,330C108,200 220,96 372,100C520,104 606,190 604,268C560,232 520,236 484,250C420,214 372,240 330,286C280,262 206,268 180,330C160,352 136,356 128,330Z';
const HAIR={topete:'<path d="M262,150C250,60 330,8 420,30C388,42 372,60 380,82C420,52 480,58 508,92C472,92 456,108 452,136C392,116 320,122 262,150Z" fill="C"/>',moicano:'<path d="M296,250C262,170 268,60 330,-6C332,26 344,36 358,20C368,-2 384,-16 406,-22C400,8 410,22 428,16C442,8 456,10 470,20C444,70 424,140 420,226C376,228 340,250 330,290C318,282 306,270 296,250Z" fill="C"/>',franja:`<path d="${CAP}" fill="C"/><path d="M176,322C196,250 270,232 316,292C340,250 410,216 484,254C450,262 430,284 424,316C396,290 366,296 348,336C310,300 262,300 238,350C222,330 200,322 176,322Z" fill="C"/>`,cachos:[[150,268,56],[196,196,62],[262,146,64],[342,120,66],[424,122,64],[500,154,60],[560,206,54],[232,246,46],[318,206,48],[404,192,48],[482,216,44]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="C"/>`).join("")+'<path d="M190,200q24,-22 46,0M318,130q26,-24 50,2M470,164q22,-20 42,4M300,212q18,-16 34,2" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="11" stroke-linecap="round"/>',black:`<path d="${CAP}" fill="C"/>`,espetado:'<path d="M126,306L92,190L176,232L166,104L254,176L286,40L352,142L424,24L452,146L556,82L546,196L630,196L600,268C540,226 500,236 480,250C420,214 372,240 330,286C280,256 206,266 178,318Z" fill="C"/>',coque:`<path d="${CAP}" fill="C"/><path d="M340,116Q396,92 452,118" stroke="#ff6fae" stroke-width="20" fill="none" stroke-linecap="round"/>`,maria:`<path d="${CAP}" fill="C"/>`,surfista:'<path d="M112,392C86,220 208,84 376,92C540,100 622,196 616,308C612,340 604,360 596,372C592,300 560,256 512,250C404,176 330,232 322,282C250,254 196,290 176,350C160,384 128,408 112,392Z" fill="C"/>'};
const MARK={sardas:'<g fill="#a5602c" opacity=".75"><circle cx="-118" cy="16" r="8"/><circle cx="-92" cy="30" r="7"/><circle cx="-136" cy="38" r="7"/><circle cx="118" cy="16" r="8"/><circle cx="92" cy="30" r="7"/><circle cx="136" cy="38" r="7"/></g>',corado:'<g fill="#ff8f7a" opacity=".6"><ellipse cx="-124" cy="26" rx="36" ry="23"/><ellipse cx="124" cy="26" rx="36" ry="23"/></g>',coracao:`<path d="${HEART}" fill="#ff4d6d" transform="translate(124 26) scale(.62)"/>`,estrela:`<path d="${STAR}" fill="#ffc21a" transform="translate(124 26) scale(.68)"/>`,raio:'<path d="M128,-22L100,28H122L112,72L152,14H130L144,-22Z" fill="#ffc21a" stroke="#c97b00" stroke-width="4"/>',curativo:'<g transform="translate(118 30) rotate(-28)"><rect x="-46" y="-17" width="92" height="34" rx="17" fill="#f3b58a" stroke="#d18f62" stroke-width="4"/><rect x="-16" y="-17" width="32" height="34" fill="#ffe1c8"/></g>',guerreiro:'<g stroke-linecap="round" stroke-width="13"><path d="M-150,8L-98,22M98,22L150,8" stroke="#e03131"/><path d="M-146,36L-98,46M98,46L146,36" stroke="#2b3440"/></g>',pinta:'<circle cx="86" cy="58" r="9" fill="#4a2b1a"/>',bigode:'<path d="M0,40C-26,22 -58,30 -72,56C-96,60 -108,48 -108,48C-104,82 -60,92 -34,76C-16,66 -4,58 0,54C4,58 16,66 34,76C60,92 104,82 108,48C108,48 96,60 72,56C58,30 26,22 0,40Z" fill="H"/>',cavanhaque:'<path d="M-34,112C-18,102 18,102 34,112C34,146 14,166 0,170C-14,166 -34,146 -34,112Z" fill="H"/>',tapa:'<path d="M-170,-128L176,-74" stroke="#23201f" stroke-width="12"/><path d="M28,-108H126C132,-52 110,-14 77,-12C44,-14 22,-52 28,-108Z" fill="#23201f"/>'};
const BROW={fina:'<path d="M-112,-132Q-78,-150 -44,-132M44,-132Q78,-150 112,-132" stroke-width="11"/>',grossa:'<path d="M-114,-130Q-78,-148 -42,-130M42,-130Q78,-148 114,-130" stroke-width="24"/>',arqueada:'<path d="M-116,-122Q-92,-162 -44,-138M44,-138Q92,-162 116,-122" stroke-width="13"/>',falha:'<path d="M-112,-132Q-78,-150 -44,-132M44,-132Q56,-140 70,-141M88,-140Q102,-138 112,-132" stroke-width="18"/>'};
const LASH='<path d="M-24,-40l-14,-20M0,-47v-24M24,-40l14,-20" stroke="#0b0b0b" stroke-width="9" stroke-linecap="round" fill="none"/>';

/* roupas novas */
const H=[330,140,430,-14];
for(const[n,t,h]of[["vm","vermelho",145],["vd","verde",265],["rs","rosa",105],["am","amarelo",190]])SHOP.push(["bone_"+n,"🧢","Boné "+t,7,"hat",[...H,h]]);
for(const[n,t,h]of[["az","azul",215],["rx","roxo",290],["vd","verde",130]])SHOP.push(["laco_"+n,"🎀","Laço "+t,9,"hat",[520,170,240,14,h]]);
for(const[n,t,h]of[["vm","vermelhos",105],["vd","verdes",230],["rs","rosa",60]])SHOP.push(["escuros_"+n,"🕶️","Óculos "+t,13,"face",[352,372,340,-11,h]]);
SHOP.push(["militar","🪖","Capacete militar",12,"hat",[335,150,500,-9]],["flor","🌺","Flor na orelha",8,"hat",[566,214,190,12]],["girassol","🌻","Girassol",8,"hat",[420,40,230,4]],["cerejeira","🌸","Flor de cerejeira",8,"hat",[540,190,170,10]],["rosa","🌹","Rosa",8,"hat",[430,40,190,16]],["pintinho","🐣","Pintinho",14,"hat",[372,44,210,-5]],["burguer","🍔","Hambúrguer",14,"hat",[360,52,280,-8]],["abacaxi","🍍","Abacaxi",14,"hat",[372,14,220,-2]],["melancia","🍉","Melancia",12,"hat",[368,60,240,-22]],["cogumelo","🍄","Cogumelo",12,"hat",[370,40,230,-6]],["rosquinha","🍩","Rosquinha",12,"hat",[362,66,250,-10]],["morango","🍓","Morango",12,"hat",[372,40,190,-6]],["cacto","🌵","Cacto",12,"hat",[374,20,180,-3]],["sapo","🐸","Sapo",16,"hat",[362,50,260,-9]],["polvo","🐙","Polvo",18,"hat",[362,46,270,-9]],["aguaviva","🪼","Água-viva",18,"hat",[366,40,250,-6]],["pinguim","🐧","Pinguim",18,"hat",[374,18,210,-4]],["guarda","☂️","Guarda-chuva",16,"hat",[380,-20,420,-6]],
 ["ouro","🥇","Medalha de ouro",18,"neck",[400,730,150,4]],["sino","🔔","Sino",10,"neck",[395,700,110,4]],["coracao","❤️","Pingente de coração",12,"neck",[395,700,95,4]],["chave","🔑","Chave",10,"neck",[395,712,100,40]],["trevo","🍀","Trevo da sorte",12,"neck",[395,700,105,4]],
 ["guitarra","🎸","Guitarra",22,"back",[680,640,430,-32]],["sax","🎷","Saxofone",22,"back",[690,640,360,10]],["escudo","🛡️","Escudo",20,"back",[665,690,300,8]],["arco","🏹","Arco e flecha",20,"back",[680,620,380,0]],["balao","🎈","Balão",10,"back",[640,330,230,8]]);
for(const[n,t,a]of[["az","azul",["#2f6fe0","#204fa8","#fff"]],["vd","verde",["#2f9e52","#207539","#ffd23f"]],["rx","roxo",["#8a4fd6","#6735aa","#ffd23f"]],["pt","preto",["#2b2d33","#17181c","#fff"]]])SHOP.push(["cachecol_"+n,"🧣","Cachecol "+t,12,"neck",a]);
for(const[n,t,a]of[["az","azul",["#2f6fe0","#204fa8"]],["pt","preta",["#2b2d33","#17181c"]],["rx","roxa",["#8a4fd6","#6735aa"]],["ou","dourada",["#f2c230","#c99a12"]]])SHOP.push(["capa_"+n,"🦸","Capa "+t,25,"back",a]);
for(const[n,t,a]of[["br","branca",["#f4f4f1","#d93636"]],["pt","preta",["#2b2d33","#ffd23f"]],["vd","verde",["#2f9e52","#ffffff"]],["rs","rosa",["#ff7fae","#ffffff"]],["rx","roxa",["#8a4fd6","#ffd23f"]],["lj","laranja",["#ff8a3d","#2b2d33"]],["marinheiro","de marinheiro",["#ffffff","#2f6fe0","listras"]],["abelha","de abelha",["#ffd23f","#2b2d33","listras"]],["bolinha","de bolinhas",["#e2333f","#ffffff","bolinhas"]],["festa","confete",["#8a4fd6","#ffd23f","bolinhas"]],["lenhador","xadrez",["#d93636","#1b1b1b","xadrez"]],["junina","de festa junina",["#ffb703","#d93636","xadrez"]]])SHOP.push(["camisa_"+n,"👕","Camisa "+t,18,"shirt",a]);
SHOP.push(["neve","❄️","Neve",12,"scene","linear-gradient(#a9d8f5 60%,#f4fbff 60%)"],["deserto","🏜️","Deserto",12,"scene","linear-gradient(#ffd08a 58%,#e0a458 58%)"],["mar","🐠","Fundo do mar",15,"scene","linear-gradient(#0f7fb8,#063a5e)"],["cidade","🌃","Cidade",15,"scene","linear-gradient(#1b2150 68%,#3a3f63 68%)"],["vulcao","🌋","Vulcão",18,"scene","linear-gradient(#3b0d0d,#d9480f 70%,#2b0a0a 70%)"],["arcoiris","🌈","Arco-íris",18,"scene","linear-gradient(135deg,#ff8b8b,#ffd98b,#a8f0a0,#8bd3ff,#c79bff)"],["castelo","🏰","Castelo",20,"scene","linear-gradient(#b9a7e8 64%,#6b8f5a 64%)"],["estadio","🏟️","Estádio",20,"scene","linear-gradient(#0f172a 55%,#2f9e44 55%)"]);
/* raros: só chegam como presente da semana */
const RAROS=["planeta","unicornio","asa","varinha","diamante","foguete","estrela","borboleta"];
SHOP.push(["planeta","🪐","Planeta",0,"hat",[366,40,300,-8]],["unicornio","🦄","Unicórnio",0,"hat",[368,30,280,-6]],["estrela","⭐","Estrela",0,"hat",[372,30,220,-6]],["diamante","💎","Diamante",0,"neck",[395,702,130,4]],["asa","🪽","Asa de anjo",0,"back",[720,560,430,18]],["borboleta","🦋","Asas de borboleta",0,"back",[560,640,820,-8]],["foguete","🚀","Foguete nas costas",0,"back",[690,560,400,-40]],["varinha","🪄","Varinha mágica",0,"back",[690,560,330,-10]]);
/* só vêm dos desafios de 30 dias */
const DE_DESAFIO=["golfinho","leao","raio"];
SHOP.push(["golfinho","🐬","Golfinho",0,"hat",[368,34,290,-8]],["leao","🦁","Juba de leão",0,"hat",[368,40,270,-8]],["raio","⚡","Raio nas costas",0,"back",[690,560,360,10]]);
const CREATE=["pelo","pele","olho","forma","cabelo","corcabelo","marca","sobr","boca","corpo","voz"];
const optionCount=()=>CREATE.reduce((s,k)=>s+Object.keys(LOOK[k][1]).length,0)+SHOP.length;

/* aplica no desenho */
const wearBase=wear;
wear=function(){
  wearBase();const l=look(),v=self.vida?.(),f=phase();
  document.querySelectorAll(".pet").forEach(b=>{
    const p=b.puppet;if(!p?.rig)return;p.size=f;
    const strong=Math.min(1,(v?.forca||0)*.75+(l.corpo==="forte"?.45:0)),key=JSON.stringify([l,f,v&&[v.forca,v.energia<.5,v.limpo<.25].join()]);if(p.lookKey===key)return;p.lookKey=key;
    const st=p.root.style,pl=LOOK.pelo[1][l.pelo]||LOOK.pelo[1].castanho,pe=LOOK.pele[1][l.pele]||LOOK.pele[1].clara,set=(k,c)=>c?st.setProperty(k,c):st.removeProperty(k);
    set("--pelo",pl[1]);set("--pelo2",pl[2]);set("--barriga",pl[3]);set("--pele",pe[1]);set("--pele2",pe[2]);set("--olho",LOOK.olho[1][l.olho]?.[1]);set("--boca",LOOK.boca[1][l.boca]?.[1]);
    p.root.classList.toggle("iris-on",l.olho!=="preto");p.root.classList.toggle("esc-on",l.forma==="branco");
    const c=LOOK.corcabelo[1][l.corcabelo]?.[1]||"#5b3318",paint=s=>(s||"").replaceAll('"C"',`"${c}"`).replaceAll('"H"',`"${c}"`);
    p.q.hair0.innerHTML=paint(HAIR0[l.cabelo]);p.q.hair.innerHTML=paint(HAIR[l.cabelo]);p.q.mark0.innerHTML=l.marca==="corado"?MARK.corado:"";p.q.mark.innerHTML=l.marca==="corado"?"":paint(MARK[l.marca]);
    p.q.brow.innerHTML=BROW[l.sobr]?`<g fill="none" stroke="${c}" stroke-linecap="round">${BROW[l.sobr]}</g>`:"";
    p.eyeScale={grande:1.28,pequeno:.74}[l.forma]||1;p.lash=l.forma==="cilios"?LASH:"";p.eyes="";
    p.wide={magro:.92,fofo:1.1,forte:1.05}[l.corpo]||1;const w=Math.round(74*({magro:.88,fofo:1.08}[l.corpo]||1)+strong*24);
    for(const k of["a","b"]){p.q[k].children[0].setAttribute("stroke-width",w);p.q[k].children[1].setAttribute("stroke-width",w-6-Math.round(strong*10))}
    p.tired=!!v&&v.energia<.5;p.q.bag.setAttribute("opacity",p.tired?1:0);if(!p.foam?.length)p.q.foam.innerHTML=v&&v.limpo<.25?DIRT:"";
  });
};
const DIRT='<g fill="#6b4a2b" opacity=".55"><path d="M520,700q34,-26 60,4q30,30 -8,48q-50,18 -62,-14q-8,-24 10,-38Z"/><path d="M230,250q22,-18 42,2q20,24 -8,34q-36,10 -42,-10q-4,-16 8,-26Z"/><circle cx="470" cy="850" r="24"/><circle cx="560" cy="590" r="15"/></g>';
self.wear=wear;

/* ateliê: o macaco ao vivo em cima e as opções embaixo */
const TILES=[...CREATE.map(k=>[k,LOOK[k][0]]),...Object.entries(KINDS)];
let tile="pelo";
function studio(open){
  if(open)tile=open;$("studio")?.remove();
  const o=overlay("studio"),st=stage("macaco",false),bar=el("div","chips"),grid=el("div","opts"),top=el("div","stop"),done=button("Pronto",()=>{closeLayer(o);streakKey="";if($("den"))den();render()},"primary wide sair");
  const nm=button("",()=>form("Nome do macaco",[["n","Nome","text",zName()]],v=>{saveXt(x=>{x.nome=String(v.n).trim().slice(0,16)||"Zeca"});draw()}),"nome"),dice=button("🎲 Sortear",()=>{saveXt(x=>{x.look={...x.look};for(const k of CREATE)if(k!=="voz"){const l=Object.keys(LOOK[k][1]);x.look[k]=l[Math.floor(Math.random()*l.length)]}});say("coin");after()});
  top.append(nm,dice);o.append(top,st,bar,grid,done);self.touchPet?.(st,{full:1});
  const say=()=>sound("toque"),after=()=>{wear();poke(st,"roupa");draw()};
  function draw(){
    nm.textContent="✏️ "+zName();dice.hidden=false;
    bar.replaceChildren(...TILES.map(([k,t])=>button(t,()=>{tile=k;grid.scrollTop=0;draw()},k===tile?"primary":"")));bar.querySelector(".primary")?.scrollIntoView({block:"nearest",inline:"center"});
    grid.replaceChildren();const l=look(),x=xt(),b=progress().bananas;
    if(LOOK[tile])for(const[id,q]of Object.entries(LOOK[tile][1])){const col=/^#/.test(q[1])?q[1]:null,k=button(`${col||tile==="olho"||tile==="boca"?`<i style="background:${col||(tile==="olho"?"#0b0b0b":"#ff6b18")}"></i>`:""}<span>${q[0]}</span>`,()=>{saveXt(y=>{y.look={...y.look,[tile]:id}});sound("toque");if(tile==="voz"){self.Android?.voice?.(voiceRate());sfx("macaco");speakOut(`Oi! Eu sou o ${zName()}`)}after()},l[tile]===id?"primary":"");if(/cabelo|marca|sobr|forma|corpo/.test(tile)&&tile!=="corcabelo"){const v=preview(st,tile,id);if(v)k.prepend(v)}grid.append(k)}
    else for(const[id,e,n,price,kind]of SHOP.filter(s=>s[4]===tile)){
      const own=x.own.includes(id),on=x[kind]===id,desaf=DE_DESAFIO.includes(id),raro=RAROS.includes(id)||desaf,img=ROUPA[id.split("_")[0]],item=SHOP.find(s=>s[0]===id),col=Array.isArray(item[5])&&/^#/.test(item[5][0])?item[5]:null;
      const pic_=kind==="scene"?`<i style="background:${item[5]}"></i>`:col?`<i style="background:linear-gradient(135deg,${col[0]} 55%,${col[1]} 55%)"></i>`:img?`<img src="${img[0]}" alt="" style="${item[5]?.[4]!=null?`filter:hue-rotate(${item[5][4]}deg)`:""}">`:`<em data-emoji>${e}</em>`;
      const k=button(`${pic_}<span>${n}</span><small>${on?"usando":own?"seu":desaf?"🏁 desafio":raro?"🎁 semanal":price+" 🍌"}</small>`,()=>{
        if(!own&&raro)return toast(`${n} é raro: ${desaf?"complete um desafio de 30 dias":"ganhe como presente da semana"}.`);if(!own&&progress().bananas<price)return toast(`Faltam ${price-progress().bananas} bananas.`);
        saveXt(y=>{if(!y.own.includes(id)){y.own.push(id);y.spent+=price}y[kind]=on?"":id});sound("festa");after()},on?"primary":own?"own":"");if(!own&&(raro||b<price))k.style.opacity=.5;grid.append(k)}
  }
  draw();wear();draw();
}
/* prévia: o próprio macaco, com aquela opção */
function preview(st,kind,id){
  const p=st.querySelector(".pet").puppet;if(!p?.rig)return null;const r=p.root.cloneNode(true),s=r.querySelector("svg"),l=look(),c=LOOK.corcabelo[1][l.corcabelo][1],q=n=>r.querySelector(".z-"+n),paint=h=>(h||"").replaceAll('"C"',`"${c}"`).replaceAll('"H"',`"${c}"`);
  r.className="previa "+p.root.className.replace(/layer|puppet/g,"");r.style.visibility="";s.setAttribute("viewBox",kind==="corpo"?"40 0 900 1000":"20 -30 720 720");for(const n of["prop","fx","aura","extra","foam"])q(n)?.replaceChildren();if(kind!=="corpo")for(const n of["hat","face"])q(n)?.replaceChildren();
  if(kind==="cabelo"){q("hair0").innerHTML=paint(HAIR0[id]);q("hair").innerHTML=paint(HAIR[id])}
  if(kind==="marca"){q("mark0").innerHTML=id==="corado"?MARK.corado:"";q("mark").innerHTML=id==="corado"?"":paint(MARK[id])}
  if(kind==="sobr")q("brow").innerHTML=BROW[id]?`<g fill="none" stroke="${c}" stroke-linecap="round">${BROW[id]}</g>`:"";
  if(kind==="forma"){r.classList.toggle("esc-on",id==="branco");const k={grande:1.28,pequeno:.74}[id]||1;for(const[n,d]of[["e1",-1],["e2",1]])q(n).innerHTML=`<g transform="scale(${k})">${EYES.normal(d)}${id==="cilios"?LASH:""}</g>`}
  if(kind==="corpo"){const w=Math.round(74*({magro:.88,fofo:1.08}[id]||1)+(id==="forte"?12:0));for(const n of["a","b"]){q(n).children[0].setAttribute("stroke-width",w)}const f={magro:.92,fofo:1.1,forte:1.05}[id]||1;q("body").setAttribute("transform",`translate(470 960) scale(${f} 1) translate(-470 -960)`)}
  return r;
}
shop=()=>studio("hat");
(()=>{const css=document.createElement("style");css.textContent=`
.esc,.iris{display:none}.esc-on .esc,.iris-on .iris{display:inline}
#studio{position:fixed;inset:0;z-index:22;background:linear-gradient(#2f5b7c,#12261d 46%,var(--bg) 46%);color:var(--fg);display:flex;flex-direction:column;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))}
#studio>*{flex:none}#studio .stage{width:min(36vh,270px);margin:0 auto}#studio .stage>.scene{border-radius:30px}
#studio .stop{display:flex;justify-content:space-between;gap:8px}#studio .stop button{padding:9px 14px;font-size:14px}
.chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0}.chips button{flex:none;font-size:13px;padding:8px 13px;border-radius:99px}
#studio .opts{flex:1 1 0;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:7px;align-content:start}
#studio .opts button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px;font-size:12px;line-height:1.15;border-radius:16px}#studio .opts .own{border-color:var(--leaf)}
.previa{position:relative;width:66px;height:66px;pointer-events:none}
#studio .opts i{width:40px;height:40px;border-radius:50%;border:2px solid #ffffff55}#studio .opts img{width:42px;height:42px;object-fit:contain}#studio .opts em{font-style:normal;font-size:30px;line-height:42px}#studio .opts small{font-size:11px;opacity:.8}
`;document.head.append(css)})();
