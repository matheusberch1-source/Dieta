/* ---------- Zeca vivo: parado ele respira, pisca e mexe o rabo; cada acontecimento dispara uma animação ---------- */
const ZSVG="http://www.w3.org/2000/svg",REST=[338,785],REST2=[285,745];
/* onde a mão pode ir (coordenadas do desenho, 1024 × 1024) */
const HAND={"-":null,boca:[385,545],boca2:[400,590],barriga:[440,770],barriga2:[400,740],cabeca:[430,150],cabeca2:[470,190],queixo:[400,610],olhos:[350,390],olhos2:[330,365],alto:[790,330],alto2:[850,400],alto3:[740,290],frente:[170,650],frente2:[210,600],peito:[455,680],peito2:[440,650],orelha:[640,310],orelha2:[625,340],nariz:[365,450],testa:[470,300],lado:[800,560],baixo:[300,880],costas:[680,640],forte:[770,520],forte2:[750,470],esq:[120,430],esq2:[90,360],esq3:[150,300],meio:[250,700]};
/* olhos e bocas, desenhados no eixo do rosto */
const eye=(d,w=15)=>`<path d="${d}" fill="none" stroke="#0b0b0b" stroke-width="${w}" stroke-linecap="round"/>`;
const ball=(rx=31,ry=46)=>`<ellipse rx="${rx}" ry="${ry}" fill="#0b0b0b"/><ellipse cx="9" cy="-${ry*.4}" rx="${rx*.3}" ry="${ry*.24}" fill="#fff"/>`;
const HEART="M0,36C-62,-4 -44,-48 -18,-46C-6,-45 0,-34 0,-26C0,-34 6,-45 18,-46C44,-48 62,-4 0,36Z",STAR="M0,-46L13,-15L46,-13L20,8L29,41L0,22L-29,41L-20,8L-46,-13L-13,-15Z";
const EYES={normal:s=>ball(),feliz:s=>eye("M-32,14Q0,-42 32,14"),fecha:s=>eye("M-32,-6Q0,26 32,-6"),grande:s=>ball(40,56)+'<circle cx="-12" cy="22" r="7" fill="#fff"/>',coracao:s=>`<path d="${HEART}" fill="#ff4d6d"/>`,estrela:s=>`<path d="${STAR}" fill="#ffc21a" stroke="#c97b00" stroke-width="5"/>`,xis:s=>eye("M-24,-24L24,24M24,-24L-24,24"),tonto:s=>eye("M0,0C10,-10 20,6 4,16C-18,24 -30,-6 -10,-24C16,-42 46,-10 36,18",9),bravo:s=>ball(29,36)+eye(s>0?"M-34,-34L30,-58":"M34,-34L-30,-58",14),triste:s=>ball(28,38)+eye(s>0?"M-30,-66L34,-48":"M30,-66L-34,-48",12),choro:s=>EYES.triste(s)+'<path d="M0,44C-20,74 -14,92 0,92C14,92 20,74 0,44Z" fill="#4cc9f0"/>',sono:s=>ball()+'<path d="M-40,-52H40V-4Q0,8 -40,-4Z" fill="#ffcf8b"/>'+eye("M-34,-2Q0,10 34,-2",9),pisca:s=>s>0?EYES.feliz(s):ball(),desconfia:s=>'<ellipse rx="30" ry="17" fill="#0b0b0b"/><path d="M-38,-14H38" stroke="#0b0b0b" stroke-width="11" stroke-linecap="round"/>',brilho:s=>ball(38,52)+`<path d="${STAR}" transform="translate(8 -14) scale(.38)" fill="#fff"/>`,dinheiro:s=>'<text text-anchor="middle" y="28" font-size="82" font-weight="900" fill="#1e9e5a">$</text>'};
const line=d=>`<path d="${d}" fill="none" stroke="#8a2f12" stroke-width="13" stroke-linecap="round"/>`;
const MOUTHS={sorriso:"",o:'<ellipse rx="24" ry="30" fill="#8a2f12"/>',triste:line("M-46,16Q0,-28 46,16"),reta:line("M-40,0H40"),lingua:'<path d="M-72,-20Q0,-6 72,-20Q58,44 0,44Q-58,44 -72,-20Z" fill="#8a2f12"/><path d="M-24,18Q0,4 24,18V52Q0,82 -24,52Z" fill="#ff7b8f"/>',dentes:'<path d="M-76,-24Q0,-10 76,-24Q62,38 0,38Q-62,38 -76,-24Z" fill="#fff" stroke="#8a2f12" stroke-width="9"/><path d="M-66,4Q0,18 66,4M0,-14V36M-34,-16V30M34,-16V30" stroke="#8a2f12" stroke-width="5" fill="none"/>',ri:'<path d="M-80,-30Q0,-14 80,-30Q74,64 0,64Q-74,64 -80,-30Z" fill="#8a2f12"/><path d="M-44,44Q0,14 44,44Q22,62 0,62Q-22,62 -44,44Z" fill="#ff7b8f"/>',beijo:'<path d="M-6,-24Q26,-18 8,0Q26,18 -6,24" fill="none" stroke="#e0434f" stroke-width="15" stroke-linecap="round"/>',mastiga:'<ellipse rx="42" ry="17" fill="#ff6b18"/>',bocejo:'<ellipse rx="48" ry="58" fill="#8a2f12"/><ellipse cy="34" rx="28" ry="18" fill="#ff7b8f"/>',onda:line("M-50,4Q-34,-16 -17,4T17,4T50,4"),sorrisinho:line("M-38,-8Q0,28 38,-8")};

/* catálogo: [id, nome, grupo, duração em ms, canais]
   a/b = mãos · x,y,r,sx,sy = corpo · h,hx,hy = cabeça · t = rabo · l = olhar · e,m = olhos e boca · p = objetos · f = partículas · c = movimento do animate.css · n = repetições */
const ZECA=[];
const Z=(id,name,group,ms,k)=>ZECA.push({id,name,group,ms,...k});
/* parado: gestos pequenos que aparecem de vez em quando */
Z("olha","Olhar em volta","parado",3200,{l:"0,0 -14,0 -14,0 14,0 14,0 0,0",h:"0 -5 -5 6 6 0"});
Z("cocar","Coçar a cabeça","parado",2600,{a:"- cabeca cabeca2 cabeca cabeca2 cabeca -",h:"0 7 5 7 5 7 0",m:"onda"});
Z("bocejo","Bocejar","parado",2800,{e:"normal fecha fecha fecha normal",m:"sorriso bocejo bocejo bocejo sorriso",a:"- - boca2 boca2 -",h:"0 -6 -10 -8 0"});
Z("rabo","Balançar o rabo","parado",2600,{t:"0 22 -16 20 -12 14 0"});
Z("suspiro","Suspirar","parado",2400,{sy:"1 1.05 1.05 .96 1",e:"normal fecha fecha fecha normal",f:"💨"});
Z("pisquinha","Piscar um olho","parado",1400,{e:"normal pisca pisca normal",h:"0 6 6 0"});
Z("queixo","Pensar","parado",3400,{a:"- queixo queixo queixo queixo -",l:"0,0 10,-16 10,-16 -8,-16 0,0",m:"reta",p:"💭 topo"});
Z("barriga","Coçar a barriga","parado",2400,{a:"- barriga barriga2 barriga barriga2 -",m:"sorrisinho",e:"fecha"});
Z("cheirar","Cheirar o ar","parado",2200,{hy:"0 -16 -6 -18 -6 0",l:"0,0 0,-14 0,-14 0,0",m:"o"});
Z("orelha","Escutar","parado",2400,{a:"- orelha orelha orelha -",h:"0 9 9 9 0",m:"o",e:"grande"});
Z("espreguica","Espreguiçar","parado",2800,{a:"- alto alto3 alto3 -",b:"- esq esq3 esq3 -",sy:"1 1.05 1.1 1.1 1",e:"normal fecha fecha fecha normal",m:"bocejo"});
Z("borboleta","Seguir uma borboleta","parado",4000,{l:"0,0 -14,-10 -6,-16 10,-14 14,-4 0,0",h:"0 -8 -3 6 9 0",p:"🦋 voa",e:"grande"});
Z("assobio","Assobiar","parado",2800,{m:"o",l:"0,0 12,-12 -12,-12 0,0",f:"🎵🎶",h:"0 4 -4 4 0"});
Z("sorrisao","Abrir um sorrisão","parado",1900,{m:"sorriso dentes dentes sorriso",e:"feliz",h:"0 5 5 0"});
Z("espirro","Espirrar","parado",2000,{e:"normal fecha fecha xis normal",m:"sorriso o bocejo ri sorriso",h:"0 -8 -14 20 0",f:"💦"});
Z("olhapraca","Olhar para você","parado",2400,{e:"brilho",hy:"0 14 14 0",m:"sorrisinho"});
/* toque */
Z("cocegas","Cócegas","toque",1900,{e:"feliz",m:"ri",r:"0 -5 5 -5 5 -4 0",a:"- barriga barriga2 barriga barriga2 -",f:"😆"});
Z("oi","Dar oi","toque",2200,{a:"- alto alto2 alto alto2 alto -",e:"feliz",m:"ri",h:"0 6 2 6 2 6 0"});
Z("beijinho","Mandar beijo","toque",2200,{a:"- boca boca frente frente -",m:"sorriso beijo beijo sorrisinho sorriso",e:"pisca",f:"💋❤️"});
Z("tchans","Fazer tcharam","toque",1700,{a:"- alto3 alto3 alto3 -",b:"- esq3 esq3 esq3 -",m:"dentes",e:"estrela",c:"tada"});
Z("escondeu","Esconde-esconde","toque",2600,{a:"- olhos olhos olhos alto -",e:"fecha fecha fecha fecha grande",m:"sorriso reta reta reta ri"});
Z("gelatina","Virar gelatina","toque",1300,{c:"jello",e:"tonto",m:"onda"});
Z("elastico","Esticar","toque",1200,{c:"rubberBand",e:"grande",m:"o"});
Z("careta","Fazer careta","toque",1900,{e:"tonto",m:"lingua",h:"0 -12 12 -12 12 0"});
Z("lingua","Mostrar a língua","toque",1500,{e:"pisca",m:"lingua",h:"0 10 10 0"});
Z("coracaozinho","Coração na mão","toque",2200,{a:"- peito peito2 peito peito2 -",e:"coracao",m:"sorrisinho",p:"❤️ mao",f:"💕"});
Z("timido","Ficar com vergonha","toque",2300,{a:"- olhos2 olhos2 olhos2 -",h:"0 14 14 14 0",m:"sorrisinho",e:"fecha",k:1});
Z("susto","Levar susto","toque",1500,{y:"0 -90 0 -20 0",e:"grande",m:"o",t:"0 -30 20 0",f:"❗"});
Z("dedo","Dizer que não","toque",1700,{a:"- frente frente2 frente frente2 -",c:"headShake",m:"reta",e:"desconfia"});
Z("sim","Dizer que sim","toque",1500,{hy:"0 26 0 26 0 20 0",e:"feliz",m:"sorrisinho"});
Z("nariz","Cutucar o nariz","toque",1700,{a:"- nariz nariz nariz -",e:"desconfia",m:"onda"});
Z("tontinho","Ficar tonto","toque",2200,{r:"0 4 -5 6 -5 3 0",e:"tonto",m:"onda",p:"💫 topo"});
Z("soco","Toca aqui","toque",1500,{a:"- meio frente frente -",m:"ri",e:"feliz",x:"0 12 -16 0",f:"👊"});
Z("continencia","Bater continência","toque",1700,{a:"- testa testa testa -",e:"normal",m:"reta",sy:"1 1.04 1.04 1"});
/* comer: o objeto vira o que você registrou */
Z("morder","Dar mordidas","comer",2600,{a:"- boca boca2 boca boca2 boca -",m:"sorriso ri mastiga ri mastiga mastiga sorriso",e:"feliz",p:"FOOD mao some"});
Z("engolir","Comer de uma vez","comer",1900,{p:"FOOD cai",m:"bocejo bocejo mastiga mastiga sorriso",h:"0 -14 -6 0 0",e:"grande grande feliz feliz feliz"});
Z("delicia","Lamber os beiços","comer",2200,{m:"lingua",e:"brilho",a:"- barriga barriga2 barriga -",p:"FOOD topo"});
Z("cheiro","Sentir o cheirinho","comer",2400,{p:"FOOD frente",hx:"0 -14 -14 -14 0",e:"fecha",m:"sorrisinho",f:"✨"});
Z("lambuzar","Comer com vontade","comer",2200,{a:"- boca boca2 boca -",b:"- meio meio meio -",m:"mastiga",e:"feliz",c:"pulse",p:"FOOD mao some",f:"✨"});
Z("cozinheiro","Aprovar o prato","comer",2100,{a:"- boca frente frente -",m:"sorriso beijo sorrisinho sorriso",e:"fecha",p:"FOOD topo",f:"👌"});
Z("guloso","Ficar de olho grande","comer",2000,{e:"estrela",m:"lingua",p:"FOOD topo",c:"heartBeat"});
Z("barrigudo","Alisar a barriga cheia","comer",2500,{a:"- barriga barriga2 barriga barriga2 -",e:"fecha",m:"sorrisinho",sx:"1 1.07 1.07 1.05 1",f:"😋"});
/* água */
Z("beber","Beber um copo","agua",2400,{a:"- boca boca boca -",h:"0 -10 -16 -16 0",e:"fecha",m:"o",p:"🥤 mao",f:"💧"});
Z("chuveirada","Tomar uma chuveirada","agua",2400,{p:"🚿 topo",e:"feliz",m:"ri",f:"💧💧",a:"- cabeca cabeca2 cabeca -"});
Z("guardachuva","Abrir o guarda-chuva","agua",2400,{p:"☂️ cobre",f:"💧",a:"- alto3 alto3 alto3 -",m:"sorrisinho"});
Z("mergulho","Mergulhar","agua",2200,{y:"0 -40 130 130 0",sy:"1 1.05 .9 .9 1",p:"🤿 topo",f:"🫧🫧",e:"grande"});
Z("refrescou","Ahhh, refrescou","agua",1900,{e:"fecha",m:"ri",f:"❄️💧",sy:"1 1.04 1.04 1",hy:"0 -10 -10 0"});
Z("garrafa","Virar a garrafa","agua",2300,{a:"- boca boca boca2 -",p:"🍶 mao",m:"mastiga",e:"feliz",h:"0 -12 -12 -4 0"});
Z("surfe","Surfar","agua",2600,{r:"0 -8 6 -6 4 0",y:"0 -14 0 -14 0",p:"🌊 chao",a:"- lado lado lado -",b:"- esq esq esq -",e:"feliz",m:"ri"});
/* treino */
Z("rosca","Fazer rosca","treino",3000,{a:"- lado forte lado forte lado -",p:"🏋️‍♂️ nada",o:"HALTER",e:"bravo",m:"dentes"});
Z("supino","Levantar a barra","treino",3000,{a:"- peito alto3 peito alto3 -",b:"- meio esq3 meio esq3 -",o:"BARRA",e:"bravo",m:"dentes",sy:"1 .95 1.05 .95 1.05 1"});
Z("agacha","Agachar","treino",2800,{y:"0 34 0 34 0 34 0",sy:"1 .88 1.03 .88 1.03 .88 1",sx:"1 1.06 .99 1.06 .99 1.06 1",a:"- frente frente frente -",m:"o",e:"bravo"});
Z("musculo","Mostrar o músculo","treino",2300,{a:"- forte2 forte forte2 forte -",e:"pisca",m:"dentes",f:"💪",c:"pulse"});
Z("polichinelo","Fazer polichinelo","treino",2600,{a:"- alto - alto - alto -",b:"- esq3 - esq3 - esq3 -",y:"0 -40 0 -40 0 -40 0",m:"ri",e:"feliz"});
Z("corda","Pular corda","treino",2600,{y:"0 -46 0 -46 0 -46 0 -46 0",a:"- lado lado lado -",b:"- esq esq esq -",o:"CORDA",m:"o",e:"feliz"});
Z("gorila","Bater no peito","treino",2200,{a:"- peito peito2 peito peito2 peito -",b:"- meio - meio - meio -",m:"ri",e:"bravo",f:"💥"});
Z("suor","Enxugar o suor","treino",2300,{a:"- testa testa testa -",e:"fecha",m:"ri",f:"💦"});
Z("socos","Treinar boxe","treino",2200,{a:"- frente peito frente peito -",b:"- peito esq peito esq -",e:"bravo",m:"reta",x:"0 -10 6 -10 6 0",f:"💥"});
Z("peso","Quase não aguentar","treino",2600,{a:"- alto3 alto3 alto3 -",b:"- esq3 esq3 esq3 -",o:"BARRA",r:"0 3 -3 3 -3 0",e:"xis",m:"dentes",f:"💦"});
Z("monstro","Virar monstro","treino",1900,{sx:"1 1.12 1.12 1",sy:"1 1.12 1.12 1",e:"bravo",m:"ri",f:"🔥🔥",c:"heartBeat"});
Z("along","Alongar","treino",2800,{r:"0 -9 -9 9 9 0",a:"- alto3 alto3 alto3 alto3 -",e:"fecha",m:"sorrisinho"});
Z("trofeu","Erguer o troféu","treino",2400,{a:"- alto3 alto3 alto3 -",p:"🏆 mao",e:"estrela",m:"ri",y:"0 -30 0 -30 0"});
/* corrida */
Z("correr","Correr no lugar","corrida",2400,{y:"0 -22 0 -22 0 -22 0 -22 0",r:"-3 3 -3 3 -3 3 0",a:"- frente lado frente lado frente -",b:"- lado esq meio esq meio -",e:"feliz",m:"ri",f:"💨"});
Z("chegada","Cruzar a chegada","corrida",2400,{x:"0 -30 20 0",a:"- alto alto alto -",b:"- esq3 esq3 esq3 -",p:"🏁 topo",e:"feliz",m:"ri",f:"🎉"});
Z("bike","Chegar voando","corrida",1600,{c:"lightSpeedIn",e:"grande",m:"ri",f:"💨"});
Z("cansado","Recuperar o fôlego","corrida",2600,{sy:"1 1.06 .97 1.06 .97 1.06 1",m:"lingua",e:"fecha",f:"💦"});
Z("fantasma","Fugir do fantasma","corrida",2400,{x:"0 -26 18 -26 18 0",e:"grande",m:"o",p:"👻 lado",f:"💨"});
Z("medalha","Morder a medalha","corrida",2300,{a:"- boca boca boca -",p:"🏅 mao",m:"dentes",e:"pisca"});
/* festa: aqui ele pode girar */
Z("estrelinha","Dar uma estrela","festa",1780,{lottie:1});
Z("mortal","Salto mortal","festa",1500,{v:1,y:"0 40 -200 -200 30 0",r:"0 0 -120 -260 -360 -360",sy:"1 .85 1.05 1.05 .88 1",e:"feliz",m:"ri",f:"✨"});
Z("pirueta","Fazer pirueta","festa",1300,{c:"flip",e:"feliz",m:"ri",f:"✨"});
Z("caixa","Sair da caixa","festa",1300,{c:"jackInTheBox",e:"estrela",m:"ri",f:"🎁"});
Z("confete","Jogar confete","festa",2200,{a:"- barriga alto alto -",b:"- meio esq3 esq3 -",y:"0 0 -50 0 0",e:"feliz",m:"ri",f:"🎉🎊✨"});
Z("danca1","Dançar de lado","festa",2800,{x:"0 -36 36 -36 36 0",r:"0 -8 8 -8 8 0",a:"- alto lado alto lado -",b:"- meio esq meio esq -",e:"feliz",m:"ri",f:"🎵"});
Z("danca2","Dançar robô","festa",2800,{a:"- forte forte lado lado forte -",b:"- esq esq meio meio esq -",h:"0 -14 -14 14 14 0",e:"desconfia",m:"reta",q:1,p:"🤖 topo"});
Z("danca3","Sambar","festa",2600,{x:"0 -16 16 -16 16 -16 16 0",y:"0 -14 0 -14 0 -14 0",r:"0 5 -5 5 -5 5 0",t:"0 20 -20 20 -20 0",e:"feliz",m:"dentes",f:"🥁🎶"});
Z("dj","Tocar como DJ","festa",2800,{a:"- meio frente meio frente -",b:"- orelha2 orelha2 orelha2 -",p:"🎧 cabeca",e:"feliz",m:"sorrisinho",hy:"0 16 0 16 0 16 0",f:"🎵🎶"});
Z("foguete","Decolar","festa",2200,{y:"0 24 -300 -300 0",sy:"1 .85 1.12 1.12 1",e:"grande",m:"ri",f:"🔥💨"});
Z("pulos","Pular de alegria","festa",1900,{y:"0 -80 0 -80 0 -50 0",sy:"1 1.06 .9 1.06 .9 1.03 1",a:"- alto alto alto -",b:"- esq3 esq3 esq3 -",e:"feliz",m:"ri"});
Z("rolar","Entrar rolando","festa",1300,{c:"rollIn",e:"tonto",m:"ri"});
Z("rei","Virar rei por um dia","festa",2300,{p:"👑 cabeca",sy:"1 1.05 1.05 1",e:"fecha",m:"sorrisinho",f:"✨"});
Z("violao","Tocar violão","festa",2800,{a:"- barriga barriga2 barriga barriga2 barriga -",b:"- meio meio meio -",p:"🎸 colo",h:"0 8 -8 8 -8 0",e:"feliz",m:"ri",f:"🎵🎶"});
Z("fogos","Soltar fogos","festa",2400,{a:"- alto3 alto3 alto3 -",e:"brilho",m:"ri",f:"🎆🎇✨"});
Z("balao","Voar de balão","festa",3000,{y:"0 -70 -110 -90 0",r:"0 -3 3 -3 0",a:"- alto3 alto3 alto3 -",p:"🎈 mao",e:"grande",m:"ri"});
/* passou da conta, faltou algo */
Z("vergonha","Não querer ver","ops",2400,{a:"- olhos olhos olhos olhos2 -",h:"0 10 10 10 0",m:"onda",e:"fecha fecha fecha fecha desconfia"});
Z("facepalm","Mão na testa","ops",2100,{a:"- testa testa testa -",c:"headShake",e:"fecha",m:"reta"});
Z("eita","Eita!","ops",1700,{e:"grande",m:"o",c:"wobble",f:"❗"});
Z("abracinho","Tudo bem, acontece","ops",2500,{a:"- peito peito peito -",b:"- meio meio meio -",e:"triste feliz feliz feliz",m:"sorrisinho",f:"💛"});
Z("culpado","Olhar para o lado","ops",2400,{l:"0,0 14,-10 14,-10 -14,-10 0,0",m:"onda",e:"normal",h:"0 8 8 -6 0"});
Z("calculo","Fazer as contas","ops",2600,{a:"- queixo queixo queixo -",e:"desconfia",m:"reta",p:"🧮 topo",f:"➕➖"});
/* fome e saudade */
Z("fome","Barriga roncando","fome",2600,{a:"- barriga barriga2 barriga barriga2 -",e:"triste",m:"onda",p:"🍽️ topo",x:"0 -4 4 -4 4 0"});
Z("sonhar","Sonhar com comida","fome",2800,{l:"0,0 12,-16 12,-16 0,0",m:"lingua",p:"FOOD pensa",e:"brilho"});
Z("prato","Mostrar o prato vazio","fome",2500,{a:"- frente frente frente -",p:"🍽️ mao",e:"triste",m:"triste"});
Z("pedir","Pedir com jeitinho","fome",2600,{a:"- peito peito2 peito peito2 -",b:"- meio meio meio -",e:"brilho",m:"sorrisinho",hy:"0 12 12 12 0"});
Z("relogio","Olhar as horas","fome",2300,{p:"⏰ lado",l:"0,0 14,0 14,0 0,0",e:"desconfia",m:"reta",h:"0 8 8 0"});
Z("chorinho","Fazer drama","fome",2600,{e:"choro",m:"triste",hy:"0 10 4 10 4 0",f:"💧"});
/* sono */
Z("ronco","Roncar","sono",3000,{e:"fecha",m:"o",sy:"1 1.06 .98 1.06 1",f:"💤"});
Z("cochilo","Cabecear de sono","sono",3200,{e:"sono fecha fecha sono sono",hy:"0 20 40 0 0",h:"0 10 18 -6 0",m:"reta"});
Z("sonhobom","Sonhar com banana","sono",3200,{e:"fecha",m:"sorrisinho",p:"🍌 pensa",f:"💤"});
Z("travesseiro","Ajeitar o travesseiro","sono",2800,{e:"fecha",a:"- orelha orelha orelha -",h:"0 12 12 12 0",m:"sorrisinho",f:"💤"});
Z("lua","Dar boa noite","sono",2600,{a:"- alto alto2 alto -",e:"sono",m:"sorrisinho",p:"🌙 topo",f:"⭐"});
Z("ovelhas","Contar carneirinhos","sono",3600,{e:"sono",p:"🐑 voa",l:"0,0 -14,-6 0,-12 14,-6 0,0",m:"reta"});
/* conversa e dia a dia */
Z("falar","Falar","fala",2200,{m:"sorriso ri o ri mastiga ri sorriso",h:"0 4 -3 4 -3 0",a:"- frente frente2 frente -"});
Z("ideia","Ter uma ideia","fala",2000,{p:"💡 topo",e:"grande",m:"ri",a:"- alto3 alto3 alto3 -",y:"0 -20 0 0"});
Z("escutar","Prestar atenção","fala",2600,{a:"- queixo queixo queixo -",h:"0 7 7 7 0",e:"normal",m:"sorrisinho"});
Z("telefone","Atender o telefone","fala",2600,{a:"- orelha orelha orelha -",p:"📞 mao",m:"sorriso ri o ri sorriso",e:"feliz"});
Z("professor","Explicar","fala",2600,{p:"👓 rosto",a:"- frente frente2 frente frente2 -",m:"sorriso ri mastiga ri sorriso"});
Z("lupa","Procurar com a lupa","fala",2600,{a:"- olhos olhos2 olhos -",p:"🔍 mao",e:"grande",m:"o",x:"0 -14 14 0"});
Z("anotar","Anotar","fala",2400,{a:"- barriga barriga2 barriga barriga2 -",p:"📝 colo",e:"fecha",m:"sorrisinho",h:"0 12 12 12 0"});
/* prêmios e carinho */
Z("bau","Abrir o baú","premio",2300,{a:"- meio alto3 alto3 -",p:"🎁 chao",e:"grande grande estrela estrela",m:"o o ri ri",f:"✨🍌"});
Z("rico","Ficar rico","premio",2100,{e:"dinheiro",m:"dentes",f:"🍌🍌",a:"- alto alto2 alto -"});
Z("abraco","Dar um abraço","premio",2400,{a:"- peito frente peito -",b:"- meio esq meio -",e:"feliz",m:"sorrisinho",f:"❤️",sx:"1 1.04 .97 1"});
Z("malabares","Fazer malabarismo","premio",3000,{a:"- alto lado alto lado -",b:"- esq3 esq esq3 esq -",p:"🍌 malabares",e:"grande",m:"ri",l:"-10,-16 10,-16 -10,-16 10,-16 0,0"});
Z("aplauso","Bater palmas","premio",2000,{a:"- meio peito meio peito meio peito -",b:"- - meio - meio - meio -",e:"feliz",m:"ri",f:"👏"});
Z("roupa","Desfilar de roupa nova","premio",2400,{c:"swing",e:"pisca",m:"dentes",f:"✨",a:"- costas costas costas -"});
/* clima e datas */
Z("calor","Sentir calor","clima",2600,{f:"💦",m:"lingua",e:"fecha",p:"☀️ topo",a:"- testa testa testa -"});
Z("frio","Tremer de frio","clima",2200,{x:"0 -7 7 -7 7 -7 7 -7 7 0",m:"dentes",e:"triste",f:"❄️"});
Z("chuva","Pegar chuva","clima",2600,{p:"☔ cobre",f:"💧",e:"desconfia",m:"onda"});
Z("natal","Ganhar presente","clima",2400,{p:"🎁 frente",e:"estrela",m:"ri",f:"❄️✨",y:"0 -24 0 -24 0"});
Z("parabens","Soprar a velinha","clima",2600,{p:"🎂 frente",m:"sorriso o o ri ri",e:"fecha fecha fecha feliz feliz",hx:"0 -16 -20 0 0",f:"🎉"});
Z("carnaval","Cair na folia","clima",2600,{p:"🎭 lado",x:"0 -24 24 -24 24 0",r:"0 6 -6 6 -6 0",e:"feliz",m:"ri",f:"🎊🎉"});
Z("aplaudirsol","Bom dia, sol","clima",2400,{p:"🌅 topo",a:"- alto3 alto3 alto3 -",b:"- esq3 esq3 esq3 -",e:"feliz",m:"ri"});
Z("mapa","Explorar a selva","clima",2600,{p:"🔭 rosto2",a:"- olhos olhos olhos -",x:"0 -16 -16 16 0",m:"o"});

const ease=t=>t*t*(3-2*t);
/* valor no instante u (0 a 1) de uma lista de quadros espaçados igualmente */
const track=(s,read)=>{const v=s.trim().split(/\s+/).map(read);return(u,hard)=>{if(v.length===1)return v[0];const q=Math.min(.99999,u)*(v.length-1),i=Math.floor(q),f=hard?0:ease(q-i),a=v[i],b=v[i+1];return Array.isArray(a)?a.map((n,k)=>n+(b[k]-n)*f):a+(b-a)*f}};
const step_=(s,u)=>{const v=s.split(" ");return v[Math.min(v.length-1,Math.floor(u*v.length))]};
for(const z of ZECA){z.ch={};for(const k of["x","y","r","sx","sy","h","hx","hy","t"])if(z[k])z.ch[k]=track(z[k],Number);if(z.l)z.ch.l=track(z.l,s=>s.split(",").map(Number));if(z.a)z.ch.a=track(z.a,s=>HAND[s]||REST);if(z.b)z.ch.b=track(z.b,s=>HAND[s]||REST2)}
const zGroup=g=>ZECA.filter(z=>z.group===g);
/* braço com cotovelo: acha a dobra entre o ombro e a mão */
function limb([sx,sy],[hx,hy],l1,l2,side){
  let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const m=l1+l2-4;if(d>m){dx*=m/d;dy*=m/d;hx=sx+dx;hy=sy+dy;d=m}
  const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ex=sx+dx*a/d+side*h*-dy/d,ey=sy+dy*a/d+side*h*dx/d,wx=ex+(hx-ex)*.5,wy=ey+(hy-ey)*.5;
  return{arm:`M${sx},${sy}Q${ex},${ey} ${wx},${wy}`,hand:`M${wx},${wy}L${hx},${hy}`,at:[hx,hy]};
}
const n1=v=>Math.round(v*10)/10;
/* rabo flexível: cada ponto gira conforme a distância da base */
const TAIL=ZPARTS[0][0].match(/[A-Za-z]|-?[\d.]+,-?[\d.]+/g).map(t=>/[A-Za-z]/.test(t)?t:t.split(",").map(Number));
const bendTail=g=>TAIL.map(t=>{if(typeof t==="string")return t;const w=Math.max(0,Math.min(1,(900-t[1])/820)),an=g*w*w*Math.PI/180,c=Math.cos(an),s=Math.sin(an),x=t[0]-700,y=t[1]-860;return n1(700+x*c-y*s)+","+n1(860+x*s+y*c)+" "}).join("");

function rigSvg(){
  const p=(i,x="")=>`<path d="${ZPARTS[i][0]}" fill="${ZPARTS[i][1]}" ${x}/>`,limbs=(k,arm,hand,w)=>`<g class="z-${k}"><path class="arm" fill="none" stroke="${arm}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path class="hand" fill="none" stroke="${hand}" stroke-width="${w-6}" stroke-linecap="round"/></g>`;
  return`<svg viewBox="0 0 1024 1024" width="100%" height="100%"><g class="z-extra"></g><g class="z-all"><g class="z-back"></g>${p(0,'class="z-tail"')}<g class="z-body">${p(1)}${p(2)}<g class="z-b0">${p(3)}${p(4)}</g>${p(5)}${p(6)}<g class="z-shirt"></g></g>${limbs("b","#94683f","#e8b878",70)}<g class="z-low"></g><g class="z-head mkhead"><g class="z-skull">${p(9)}${p(10)}${p(11)}${p(12)}</g><g transform="translate(360 430) rotate(-11)"><g class="z-blush" opacity="0"><ellipse cx="-128" cy="26" rx="34" ry="22" fill="#ff8f7a"/><ellipse cx="128" cy="26" rx="34" ry="22" fill="#ff8f7a"/></g><g class="z-look"><g transform="translate(-77 -62)"><g class="z-e1"></g></g><g transform="translate(77 -62)"><g class="z-e2"></g></g></g><g class="z-m" transform="translate(2 68)"></g></g>${p(15)}<g class="z-face"></g><g class="z-hat"></g></g><g class="z-neck"></g><g class="z-top">${limbs("a","#b5875d","#ffcd87",74)}</g><g class="z-prop"></g></g><g class="z-fx"></g></svg>`;
}
const SMILE=`<g transform="translate(-2 -68) rotate(11) translate(-360 -430)"><path d="${ZPARTS[16][0]}" fill="${ZPARTS[16][1]}"/></g>`;
MOUTHS.sorriso=SMILE;
const glyph=(e,size,x=0,y=0)=>`<text x="${x}" y="${y+size*.35}" font-size="${size}" text-anchor="middle">${e}</text>`;
const GEAR={HALTER:'<g><rect x="-70" y="-11" width="140" height="22" rx="9" fill="#9aa4ad"/><rect x="-98" y="-46" width="36" height="92" rx="12" fill="#39434c"/><rect x="62" y="-46" width="36" height="92" rx="12" fill="#39434c"/></g>'};
/* o que está sendo comido, pelo nome do alimento */
const FOODS=[[/banana/,"🍌"],[/pizza/,"🍕"],[/hamb|burg|x-/,"🍔"],[/ovo|omelete/,"🍳"],[/frango|galinha/,"🍗"],[/carne|bife|patinho|churras|alcatra|picanha/,"🥩"],[/arroz|feij|marmita/,"🍛"],[/macarr|massa|lasanha/,"🍝"],[/peixe|til[aá]pia|atum|salm/,"🐟"],[/salada|alface|br[oó]col|legume|verdura/,"🥗"],[/p[aã]o|torrada|sandu/,"🥪"],[/caf[eé]/,"☕"],[/leite|whey|vitamina|shake/,"🥛"],[/iogurte/,"🥣"],[/ma[cç][aã]/,"🍎"],[/uva/,"🍇"],[/laranja|suco/,"🍊"],[/morango/,"🍓"],[/chocolate|brigadeiro/,"🍫"],[/bolo|torta/,"🍰"],[/sorvete|a[cç]a[ií]/,"🍨"],[/batata/,"🍟"],[/queijo/,"🧀"],[/sushi|temaki/,"🍣"],[/tapioca|cuscuz/,"🫓"],[/castanha|amendoim|noz/,"🥜"],[/aveia|granola/,"🥣"],[/cerveja/,"🍺"]];
const foodIcon=n=>FOODS.find(f=>f[0].test(String(n).toLowerCase()))?.[1]||"🍽️";

/* boneco: vale para o Zeca (em partes) e para os amigos (animação inteira) */
class Puppet{
  constructor(box,name){
    this.box=box;this.name=name;this.rig=name==="macaco";this.root=el("div","layer puppet");this.root.dataset.emoji="";this.t0=performance.now()-Math.random()*3000;this.blink=2e3+Math.random()*2e3;this.nextIdle=5000+Math.random()*4000;this.now=null;this.recent=[];this.eyes=this.mouth="";
    if(this.rig)this.root.innerHTML=rigSvg();
    else{const art=JSON.parse(JSON.stringify(ANIM[name]));for(const l of[...art.layers,...(art.assets||[]).flatMap(x=>x.layers||[])])if(/^head $/i.test(l.nm))l.cl="mkhead";
      const hold=el("div","z-friend");this.root.append(hold);this.root.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 1024 1024" width="100%" height="100%" style="position:absolute;inset:0"><g class="z-prop"></g><g class="z-fx"></g></svg>');
      this.lot=lottie.loadAnimation({container:hold,renderer:"svg",loop:false,autoplay:false,animationData:art});this.lot.setSubframe(false);
      const free=()=>{hold.querySelectorAll("g[clip-path]").forEach(g=>{const c=hold.querySelector(g.getAttribute("clip-path").replace(/^url\((.*)\)$/,"$1"));if(c?.firstElementChild?.tagName==="rect")g.removeAttribute("clip-path")});this.lot.goToAndStop(0,true);self.wear?.()};this.lot.isLoaded?free():this.lot.addEventListener("DOMLoaded",free);this.hold=hold}
    this.q={};this.root.querySelectorAll("[class^='z-']").forEach(n=>this.q[n.getAttribute("class").split(" ")[0].slice(2)]=n);
    this.frame=this.frame.bind(this);this.draw(performance.now());this.on=true;if(!calm())requestAnimationFrame(this.frame);
  }
  mode(){return self.zecaMode?.(this)||"normal"}
  frame(t){
    if(!this.root.isConnected){if(this.lived)return this.end();return void(this.wait=setTimeout(()=>requestAnimationFrame(this.frame),200))}
    this.lived=true;if(!this.on)return;
    if(document.hidden||this.root.offsetParent===null)return void setTimeout(()=>requestAnimationFrame(this.frame),400);
    if(this.now||t-(this.last||0)>30){this.last=t;this.draw(t)}
    requestAnimationFrame(this.frame);
  }
  end(){this.on=false;clearTimeout(this.wait);this.lot?.destroy();this.cart?.destroy()}
  set(node,k,v){if(node&&node["_"+k]!==v){node["_"+k]=v;node.setAttribute(k,v)}}
  face(e,m){
    if(!this.rig)return;
    if(e!==this.eyes){this.eyes=e;this.q.e1.innerHTML=EYES[e](-1);this.q.e2.innerHTML=EYES[e](1)}
    if(m!==this.mouth){this.mouth=m;this.q.m.innerHTML=MOUTHS[m]}
  }
  draw(t){
    const s=(t-this.t0)/1000,mode=this.mode(),slow=mode==="sono"?.6:1,br=this.breath?this.breath(t):Math.sin(s*1.85*slow),z=this.now;let u=0;
    if(z){u=Math.max(0,(t-z.start)/z.ms);if(u>=1){this.finish();return this.draw(t)}}
    const c=z?.ch||{},v=(k,d)=>c[k]?c[k](u,z.q):d,deep=this.deep||0;
    /* respiração, rabo e cabeça sempre em movimento leve */
    const sy=v("sy",1)*(1+(.014+deep*.05)*br),sx=v("sx",1)*(1-(.006+deep*.02)*br),x=v("x",0),y=v("y",0),r=v("r",0);
    this.pose={r,x,y};
    if(!this.rig)this.hold.style.transform=`translate(${x/10.24}%,${y/10.24}%) rotate(${n1(r)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    else{
      this.set(this.q.all,"transform",`translate(${n1(480+x)} ${n1(960+y)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) `+(z?.v?`translate(0 -400) rotate(${n1(r)}) translate(-480 -560)`:`rotate(${n1(r)}) translate(-480 -960)`));
      this.q.tail.setAttribute("d",bendTail(v("t",0)+5*Math.sin(s*1.1)+2.5*Math.sin(s*2.3)));
      const down=mode==="sono"&&!z?14:0,look=v("l",[0,0]),h=v("h",0)+1.6*Math.sin(s*.9)+down*.5;
      this.set(this.q.head,"transform",`translate(${n1(v("hx",0))} ${n1(v("hy",0)+down-5*br)}) rotate(${n1(h)} 470 590)`);
      /* piscar */
      let lid=1;if(t>this.blink){const q=(t-this.blink)/170;if(q>=1)this.blink=t+1800+Math.random()*4200;else lid=Math.max(.08,Math.abs(1-2*q))}
      const calmE=mode==="sono"?"fecha":mode==="fome"?"triste":"normal",e=z?.e?step_(z.e,u):calmE,m=z?.m?step_(z.m,u):mode==="sono"?"sorrisinho":mode==="fome"?"onda":"sorriso";
      this.face(e,m);if(!/normal|grande|brilho|triste|bravo/.test(e))lid=1;
      this.set(this.q.look,"transform",`translate(${n1(look[0])} ${n1(look[1])})`);for(const k of["e1","e2"])this.set(this.q[k],"transform",`scale(1 ${lid.toFixed(2)})`);
      if(m==="mastiga")this.set(this.q.m,"transform",`translate(2 68) scale(${(1+.12*Math.sin(s*22)).toFixed(2)} ${(1+.35*Math.sin(s*22)).toFixed(2)})`);else this.set(this.q.m,"transform","translate(2 68)");
      this.set(this.q.blush,"opacity",z?.k||/feliz|coracao/.test(e)?".55":"0");
      const ha=v("a",REST),hb=v("b",null),A=limb([592,735],[ha[0],ha[1]-4*br],172,176,1);
      this.q.a.children[0].setAttribute("d",A.arm);this.q.a.children[1].setAttribute("d",A.hand);this.hand=A.at;
      const top=ha[1]<625,home=top?this.q.top:this.q.low;if(this.q.a.parentNode!==home)home.append(this.q.a);
      this.q.b.style.display=hb?"":"none";this.q.b0.style.display=hb?"none":"";
      if(hb){const B=limb([345,700],hb,170,170,-1);this.q.b.children[0].setAttribute("d",B.arm);this.q.b.children[1].setAttribute("d",B.hand);this.hand2=B.at}
    }
    if(z)this.props(z,u);
    if(!z&&!this.breath&&t-this.t0>this.nextIdle&&!calm()){this.nextIdle=t-this.t0+7000+Math.random()*7000;const g=mode==="sono"?"sono":mode==="fome"&&Math.random()<.5?"fome":"parado";if(this.root.isConnected&&mode!=="quieto"&&!document.hidden)this.play(this.pick(g),{quiet:1})}
  }
  props(z,u){
    const g=this.q.prop,h=this.rig?this.hand:[512,760],h2=this.hand2||[230,600];let out="";
    if(z.o==="HALTER")out+=`<g transform="translate(${n1(h[0])} ${n1(h[1])}) rotate(12)">${GEAR.HALTER}</g>`;
    if(z.o==="BARRA"&&this.rig){const an=Math.atan2(h[1]-h2[1],h[0]-h2[0])*180/Math.PI;out+=`<g transform="translate(${n1((h[0]+h2[0])/2)} ${n1((h[1]+h2[1])/2-10)}) rotate(${n1(an)})"><rect x="-440" y="-10" width="880" height="20" rx="10" fill="#9aa4ad"/><rect x="-440" y="-95" width="42" height="190" rx="16" fill="#e0434f"/><rect x="398" y="-95" width="42" height="190" rx="16" fill="#e0434f"/></g>`}
    if(z.o==="CORDA"&&this.rig){const w=Math.sin(u*Math.PI*8);out+=`<path d="M${h2[0]},${h2[1]}C${h2[0]-60},${n1(560+w*620)} ${h[0]+60},${n1(560+w*620)} ${h[0]},${h[1]}" fill="none" stroke="#ff8a3d" stroke-width="13"/>`}
    const[i,at,mod]=(z.p||"").split(" ");
    if(i&&at!=="nada"){const e=i==="FOOD"?this.food||"🍌":i,pop=Math.min(1,u*7,(1-u)*7),S={mao:210,topo:200,lado:220,chao:280,frente:300,colo:330,cobre:620,cabeca:330,rosto:300,rosto2:220,voa:170,pensa:190,cai:230,malabares:130}[at];
      const P={mao:[h[0]-10,h[1]-20],topo:[400,40-20*Math.sin(u*9)],lado:[870,330],chao:[480,930],frente:[170,760],colo:[380,790],cobre:[430,60],cabeca:[375,at==="cabeca"&&i==="👑"?70:240],rosto:[365,365],rosto2:[300,380],voa:[130+u*780,110+60*Math.sin(u*14)],pensa:[790,150],cai:[380,-60+Math.min(1,u*2.6)*560]}[at];
      const k=at==="cai"?(u<.38?1:0):mod==="some"?Math.max(0,pop*(1-Math.max(0,u-.2)*1.25)):pop;
      if(at==="pensa")out+=`<g opacity="${pop}"><circle cx="640" cy="260" r="17" fill="#fff"/><circle cx="680" cy="220" r="26" fill="#fff"/><ellipse cx="790" cy="150" rx="150" ry="118" fill="#fff"/></g>`;
      if(at==="malabares")for(let n=0;n<4;n++){const q=(u*3+n/4)%1;out+=glyph(e,S,n1(180+q*620),n1(420-Math.sin(q*Math.PI)*400))}
      else if(k>.02)out+=`<g transform="translate(${n1(P[0])} ${n1(P[1])}) scale(${k.toFixed(2)})">${glyph(e,S)}</g>`}
    if(g._h!==out){g._h=out;g.innerHTML=out}
    if(z.f){let f="";const l=[...new Intl.Segmenter("pt",{granularity:"grapheme"}).segment(z.f)].map(s=>s.segment);for(let n=0;n<7;n++){const q=u*1.5-n*.09;if(q<=0||q>=1)continue;const side=n%2?1:-1,px=390+side*(300+n%3*55+q*70),py=430-n%4*60-q*300;f+=`<g transform="translate(${n1(px)} ${n1(py)}) scale(${Math.min(1,q*5).toFixed(2)})" opacity="${Math.min(1,(1-q)*2.5).toFixed(2)}">${glyph(l[n%l.length],100+n%3*22)}</g>`}this.q.fx.innerHTML=f}
  }
  pick(group){const all=zGroup(group),free=all.filter(z=>!this.recent.includes(z.id)&&(this.rig||!z.lottie)),z=(free.length?free:all)[Math.floor(Math.random()*(free.length||all.length))];this.recent.push(z.id);this.recent=this.recent.slice(-Math.min(6,all.length-1));return z}
  play(z,{food,quiet}={}){
    if(typeof z==="string")z=ZECA.find(q=>q.id===z);if(!z||calm())return;
    if(this.now)this.finish();this.food=food||["🍌","🍗","🍕","🍎"][Math.floor(Math.random()*4)];
    this.now=Object.assign(Object.create(z),{start:performance.now()});
    if(z.c&&MOVES[z.c])this.css=this.root.animate(MOVES[z.c],{duration:Math.min(z.ms,1300)});
    if(!this.rig&&!quiet)this.lot.goToAndPlay(0,true);
    if(z.lottie&&this.rig){ // estrela: usa a animação original do Google, que começa e termina nesta mesma pose
      const d=el("div","layer");this.box.append(d);this.cart=lottie.loadAnimation({container:d,renderer:"svg",loop:false,autoplay:false,animationData:JSON.parse(JSON.stringify(ANIM.macaco))});this.cart.setSubframe(false);this.cartBox=d;
      d.querySelectorAll("g[clip-path]").forEach(g=>g.removeAttribute("clip-path"));this.cart.goToAndPlay(0,true);this.root.style.visibility="hidden"}
  }
  finish(){
    this.now=null;this.css?.cancel();this.css=null;this.root.style.visibility="";this.cart?.destroy();this.cartBox?.remove();this.cart=this.cartBox=null;
    if(this.q.prop){this.q.prop.innerHTML="";this.q.prop._h="";this.q.fx.innerHTML=""}if(!this.rig)this.lot.goToAndStop(0,true);
    this.nextIdle=Math.max(this.nextIdle,performance.now()-this.t0+5000);
  }
}
function puppet(box,name){
  if(box.puppet?.name===name)return box.puppet;
  const old=box.puppet,p=new Puppet(box,name);box.dataset.anim=name;box.puppet=p;box.append(p.root);
  if(old){old.end();old.cartBox?.remove();old.root.remove()}
  requestAnimationFrame(()=>self.wear?.());return p;
}
/* quadros parados para a notificação e o segundo widget */
const zecaStill=(p,z,u)=>{p.now=z&&Object.assign(Object.create(z),{start:performance.now()-z.ms*u});p.draw(performance.now())};
