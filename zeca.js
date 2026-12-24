/* ---------- Zeca vivo: parado ele respira, pisca e mexe o rabo; cada acontecimento dispara uma animação ---------- */
const ZSVG="http://www.w3.org/2000/svg",REST=[338,785],REST2=[285,745];
/* onde a mão pode ir (coordenadas do desenho, 1024 × 1024) */
const HAND={"-":null,boca:[385,545],boca2:[400,590],boca3:[300,590],barriga:[440,770],barriga2:[400,740],cabeca:[430,150],cabeca2:[470,190],queixo:[400,610],olhos:[350,390],olhos2:[330,365],alto:[790,330],alto2:[850,400],alto3:[740,290],frente:[170,650],frente2:[210,600],peito:[455,680],peito2:[440,650],orelha:[640,310],orelha2:[625,340],nariz:[365,450],testa:[470,300],lado:[800,560],baixo:[300,880],costas:[680,640],forte:[770,520],forte2:[750,470],esq:[120,430],esq2:[90,360],esq3:[150,300],meio:[250,700]};
/* olhos e bocas, desenhados no eixo do rosto */
const eye=(d,w=15)=>`<path d="${d}" fill="none" stroke="#0b0b0b" stroke-width="${w}" stroke-linecap="round"/>`;
const ball=(rx=31,ry=46)=>`<ellipse class="esc" rx="${rx*1.6}" ry="${ry*1.32}" fill="#fff" stroke="#0002" stroke-width="5"/><ellipse rx="${rx}" ry="${ry}" fill="#0b0b0b"/><ellipse class="iris" rx="${rx*.8}" ry="${ry*.8}" fill="var(--olho,#0b0b0b)"/><ellipse class="iris" rx="${rx*.4}" ry="${ry*.42}" fill="#0b0b0b"/><ellipse cx="9" cy="-${ry*.4}" rx="${rx*.3}" ry="${ry*.24}" fill="#fff"/>`;
const HEART="M0,36C-62,-4 -44,-48 -18,-46C-6,-45 0,-34 0,-26C0,-34 6,-45 18,-46C44,-48 62,-4 0,36Z",STAR="M0,-46L13,-15L46,-13L20,8L29,41L0,22L-29,41L-20,8L-46,-13L-13,-15Z";
const EYES={serio:s=>`${ball()}<path d="M-52,-66H52V${-24-s*9}L-52,${-24+s*9}Z" fill="var(--pele,#ffcf8b)"/><path d="M-42,${-24+s*8}L42,${-24-s*8}" stroke="#5a3a22" stroke-width="14" stroke-linecap="round"/>`,normal:s=>ball(),feliz:s=>eye("M-32,14Q0,-42 32,14"),fecha:s=>eye("M-32,-6Q0,26 32,-6"),grande:s=>ball(40,56)+'<circle cx="-12" cy="22" r="7" fill="#fff"/>',coracao:s=>`<path d="${HEART}" fill="#ff4d6d"/>`,estrela:s=>`<path d="${STAR}" fill="#ffc21a" stroke="#c97b00" stroke-width="5"/>`,xis:s=>eye("M-24,-24L24,24M24,-24L-24,24"),tonto:s=>eye("M0,0C10,-10 20,6 4,16C-18,24 -30,-6 -10,-24C16,-42 46,-10 36,18",9),bravo:s=>ball(29,36)+eye(s>0?"M-34,-34L30,-58":"M34,-34L-30,-58",14),triste:s=>ball(28,38)+eye(s>0?"M-30,-66L34,-48":"M30,-66L-34,-48",12),choro:s=>EYES.triste(s)+'<path d="M0,44C-20,74 -14,92 0,92C14,92 20,74 0,44Z" fill="#4cc9f0"/>',sono:s=>ball()+'<path d="M-40,-52H40V-4Q0,8 -40,-4Z" fill="var(--pele,#ffcf8b)"/>'+eye("M-34,-2Q0,10 34,-2",9),pisca:s=>s>0?EYES.feliz(s):ball(),desconfia:s=>'<ellipse rx="30" ry="17" fill="#0b0b0b"/><path d="M-38,-14H38" stroke="#0b0b0b" stroke-width="11" stroke-linecap="round"/>',brilho:s=>ball(38,52)+`<path d="${STAR}" transform="translate(8 -14) scale(.38)" fill="#fff"/>`,dinheiro:s=>'<text text-anchor="middle" y="28" font-size="82" font-weight="900" fill="#1e9e5a">$</text>'};
const line=d=>`<path d="${d}" fill="none" stroke="#8a2f12" stroke-width="13" stroke-linecap="round"/>`;
const MOUTHS={sorriso:"",o:'<ellipse rx="24" ry="30" fill="#8a2f12"/>',triste:line("M-46,16Q0,-28 46,16"),reta:line("M-40,0H40"),lingua:'<path d="M-72,-20Q0,-6 72,-20Q58,44 0,44Q-58,44 -72,-20Z" fill="#8a2f12"/><path d="M-24,18Q0,4 24,18V52Q0,82 -24,52Z" fill="#ff7b8f"/>',dentes:'<path d="M-76,-24Q0,-10 76,-24Q62,38 0,38Q-62,38 -76,-24Z" fill="#fff" stroke="#8a2f12" stroke-width="9"/><path d="M-66,4Q0,18 66,4M0,-14V36M-34,-16V30M34,-16V30" stroke="#8a2f12" stroke-width="5" fill="none"/>',ri:'<path d="M-80,-30Q0,-14 80,-30Q74,64 0,64Q-74,64 -80,-30Z" fill="#8a2f12"/><path d="M-44,44Q0,14 44,44Q22,62 0,62Q-22,62 -44,44Z" fill="#ff7b8f"/>',aberta:'<path d="M-84,-34Q0,-22 84,-34Q88,92 0,92Q-88,92 -84,-34Z" fill="#8a2f12"/><path d="M-50,66Q0,22 50,66Q30,88 0,88Q-30,88 -50,66Z" fill="#ff7b8f"/><path d="M-62,-31Q0,-22 62,-31L56,-12Q0,-4 -56,-12Z" fill="#fff"/>',beijo:'<path d="M-6,-24Q26,-18 8,0Q26,18 -6,24" fill="none" stroke="#e0434f" stroke-width="15" stroke-linecap="round"/>',mastiga:'<ellipse rx="42" ry="17" fill="var(--boca,#ff6b18)"/>',bocejo:'<ellipse rx="48" ry="58" fill="#8a2f12"/><ellipse cy="34" rx="28" ry="18" fill="#ff7b8f"/>',onda:line("M-50,4Q-34,-16 -17,4T17,4T50,4"),sorrisinho:line("M-38,-8Q0,28 38,-8")};

/* catálogo: [id, nome, grupo, duração em ms, canais]
   a/b = mãos · x,y,r,sx,sy = corpo · h,hx,hy = cabeça · t = rabo · l = olhar · e,m = olhos e boca · p = objetos · f = partículas · c = movimento do animate.css · n = repetições */
const ZECA=[];
/* os canais são preparados na primeira vez que a animação toca; vale para as que chegam de outros arquivos também */
const Z=(id,name,group,ms,k)=>{const z={id,name,group,ms,...k};Object.defineProperty(z,"ch",{configurable:true,get(){const v=channels(z);Object.defineProperty(z,"ch",{value:v});return v}});ZECA.push(z)};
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

/* reação ao lugar tocado */
Z("narizinho","Apertar o nariz","nariz",1300,{e:"desconfia grande grande normal",m:"o o ri sorriso",hy:"0 10 -8 0",h:"0 -4 4 0"});
Z("atchim","Espirro de cócega no nariz","nariz",1900,{e:"desconfia fecha fecha xis grande",m:"onda o bocejo ri sorrisinho",h:"0 -8 -16 24 -4 0",hy:"0 -10 -20 26 0",f:"💦"});
Z("farejar","Farejar seu dedo","nariz",1800,{hy:"0 -8 4 -8 4 -8 0",hx:"0 -10 -14 -10 -14 0",e:"grande",m:"reta reta sorrisinho"});
Z("aiolho","Ai, meu olho!","olho",1600,{e:"xis xis fecha bravo normal",m:"o triste triste onda",a:"- olhos olhos2 olhos -",h:"0 14 10 4 0"});
Z("bravinho","Ficar bravinho","olho",2200,{e:"bravo",m:"triste onda triste onda",a:"- barriga barriga barriga -",b:"- meio meio meio -",h:"0 -9 9 -9 0"});
Z("virar","Virar a cara","olho",2400,{e:"fecha fecha desconfia desconfia",h:"0 16 18 18 6 0",hx:"0 26 30 30 0",m:"reta",hy:"0 -10 -12 -10 0"});
Z("morderdedo","Morder seu dedo","boca",1500,{m:"o dentes dentes ri sorriso",hy:"0 -14 10 4 0",e:"grande fecha fecha feliz"});
Z("lamber","Lamber seu dedo","boca",1700,{m:"lingua",e:"feliz",h:"0 -6 5 -6 5 0"});
Z("fazbico","Fazer bico","boca",1500,{m:"beijo",e:"pisca",hy:"0 8 8 0",f:"💋"});
Z("arroto","Soltar um arroto","boca",1700,{m:"reta bocejo bocejo ri sorrisinho",e:"grande fecha fecha feliz",sy:"1 .95 1.08 1",f:"💨"});
Z("orelhinha","Mexer a orelha","orelha",1500,{h:"0 8 -4 6 0",e:"pisca feliz",m:"ri",o1:"0 24 -18 22 -12 0",o2:"0 -10 8 0"});
Z("ouvido","Ai, meu ouvido","orelha",1700,{a:"- orelha orelha orelha -",e:"xis triste normal",m:"o triste onda",h:"0 12 9 0",o2:"0 26 10 0"});
Z("cafune","Cafuné","carinho",2400,{e:"fecha",m:"sorrisinho",h:"0 7 -5 7 -5 0",hy:"0 8 8 8 0",f:"❤️"});
Z("derreter","Derreter de carinho","carinho",2400,{e:"feliz",m:"sorrisinho",sy:"1 .94 .92 .94 1",sx:"1 1.04 1.06 1.04 1",f:"💗❤️",h:"0 10 12 10 0"});
Z("maiscarinho","Pedir mais carinho","carinho",2200,{e:"brilho",m:"sorrisinho",a:"- cabeca cabeca2 cabeca -",hy:"0 14 14 14 0"});
Z("gargalhada","Gargalhada","barriga",2300,{e:"feliz",m:"ri",a:"- barriga barriga2 barriga barriga2 barriga -",sy:"1 .95 1.04 .95 1.04 .95 1",h:"0 -8 6 -8 6 0",f:"😂"});
Z("rolarrir","Rir até cair","barriga",2600,{e:"feliz xis feliz xis feliz",m:"ri",r:"0 9 14 12 14 6 0",y:"0 -6 0 -6 0",t:"0 20 -20 20 0",f:"😂🤣"});
Z("batucar","Batucar na barriga","barriga",2100,{a:"- barriga barriga2 barriga barriga2 barriga -",e:"feliz",m:"dentes",f:"🥁🎵",sy:"1 .97 1 .97 1 .97 1"});
Z("rabopuxado","Ei, meu rabo!","rabo",1700,{e:"grande grande bravo normal",m:"o o triste onda",t:"0 -30 26 -18 10 0",h:"0 18 16 6 0",hx:"0 18 14 0"});
Z("rabofeliz","Rabo dançarino","rabo",2300,{t:"0 26 -22 26 -22 26 -14 0",e:"feliz",m:"sorrisinho",x:"0 -8 8 -8 8 0"});
Z("tocaaqui","Toca aqui!","mao",1400,{a:"- frente alto2 frente -",e:"feliz",m:"ri",f:"🖐️✨"});
Z("soquinho","Soquinho","mao",1500,{a:"- frente2 frente frente2 -",e:"pisca",m:"dentes",f:"👊💥"});
Z("aperto","Apertar a mão","mao",1900,{a:"- frente frente2 frente frente2 frente -",e:"feliz",m:"sorriso ri sorriso"});
Z("pezinho","Cócega no pé","pe",1700,{y:"0 -26 0 -26 0",e:"feliz",m:"ri",r:"0 4 -4 4 0",f:"😆"});
Z("chule","Cheirar o chulé","pe",2100,{hy:"0 60 60 -14 0",e:"normal desconfia xis xis normal",m:"reta reta lingua lingua onda",f:"🦨💨"});
/* parado: mais vida */
Z("espiar","Espiar embaixo","parado",2400,{hy:"0 46 50 46 0",h:"0 -10 -12 -8 0",l:"0,0 0,14 -8,14 8,14 0,0",e:"grande"});
Z("orelhas","Mexer as orelhas","parado",1500,{o1:"0 20 -14 20 0",o2:"0 -20 14 -20 0",m:"sorrisinho"});
Z("pulga","Achar uma pulga","parado",2600,{a:"- costas costas alto3 peito -",l:"0,0 14,10 14,10 8,-6 0,0",e:"grande desconfia grande",m:"reta o reta sorrisinho"});
Z("mosquito","Caçar o mosquito","parado",3000,{p:"🦟 voa",l:"0,0 -14,-10 0,-16 12,-10 14,0 0,0",a:"- - - alto2 alto3 -",e:"desconfia grande"});
Z("cantarolar","Cantarolar","parado",2800,{m:"o sorrisinho o sorrisinho o",h:"0 6 -6 6 -6 0",x:"0 6 -6 6 -6 0",f:"🎵"});
Z("ajeitar","Ajeitar o cabelo","parado",2200,{a:"- cabeca cabeca2 cabeca -",e:"pisca feliz",m:"sorrisinho"});
Z("estalar","Alongar o pescoço","parado",2600,{h:"0 -14 -14 14 14 0",e:"fecha",m:"reta reta sorrisinho"});
Z("soluco","Soluçar","parado",2400,{sy:"1 1.05 1 1 1.05 1 1 1.05 1",hy:"0 -12 0 0 -12 0 0 -12 0",m:"sorriso o sorriso o sorriso o",e:"normal grande normal"});
/* bola e afins */
Z("cabecada","Cabecear a bola","truque",1300,{hy:"0 26 -46 0",y:"0 0 -46 0",e:"fecha feliz",m:"dentes ri",p:"⚽ topo"});
Z("chute","Chutar a bola","truque",1500,{r:"0 7 -12 0",x:"0 10 -18 0",e:"bravo feliz",m:"reta ri",a:"- lado esq -",f:"⚽"});
Z("pega","Pegar no ar","truque",1600,{a:"- alto alto barriga -",y:"0 -60 0 0",e:"grande estrela feliz",m:"o ri"});
Z("pousar","Cair em pé","truque",900,{sy:"1 .8 1.08 .97 1",sx:"1 1.14 .95 1.01 1",e:"xis grande normal",m:"dentes ri"});
Z("orgulho","Mostrar os músculos","premio",2200,{a:"- forte forte2 forte -",e:"pisca estrela",m:"dentes",sx:"1 1.05 1.05 1",f:"💪"});
Z("joinha","Fazer joinha","fala",1700,{a:"- frente frente frente -",e:"pisca feliz",m:"dentes",f:"👍"});
Z("gracas","Agradecer","premio",2000,{hy:"0 40 40 0",h:"0 -10 -10 0",e:"fecha feliz",m:"sorrisinho",a:"- peito peito -"});

const ease=t=>t*t*(3-2*t);
/* aparece passando um pouco do tamanho e volta */
const pop_=q=>{q=Math.max(0,Math.min(1,q))-1;return+(1+2.4*q**3+1.4*q*q).toFixed(3)};
/* valor no instante u (0 a 1) de uma lista de quadros espaçados igualmente */
/* curva cúbica monótona (a mesma ideia do curveMonotoneX do d3-shape, ISC): passa pelos quadros sem frear em cada um e sem estourar os extremos */
const slopes=v=>{const d=v.slice(1).map((n,i)=>n-v[i]);return v.map((_,i)=>{if(!i||i===v.length-1)return 0;const a=d[i-1],b=d[i];return a*b<=0?0:Math.sign(a)*Math.min(3*Math.abs(a),3*Math.abs(b),Math.abs(a+b)/2)})};
const curve=(a,b,ma,mb,f)=>{const g=f*f,h=g*f;return(2*h-3*g+1)*a+(h-2*g+f)*ma+(3*g-2*h)*b+(h-g)*mb};
const track=(s,read)=>{const v=s.trim().split(/\s+/).map(read),arr=Array.isArray(v[0]),m=arr?[0,1].map(k=>slopes(v.map(n=>n[k]))):slopes(v);return(u,hard)=>{if(v.length===1)return v[0];const q=Math.min(.99999,Math.max(0,u))*(v.length-1),i=Math.floor(q),f=hard?0:q-i,a=v[i],b=v[i+1];return arr?a.map((n,k)=>curve(n,b[k],m[k][i],m[k][i+1],f)):curve(a,b,m[i],m[i+1],f)}};
const step_=(s,u)=>{const v=s.split(" ");return v[Math.min(v.length-1,Math.floor(u*v.length))]};
function channels(z){const ch={};for(const k of["x","y","r","sx","sy","h","hx","hy","t","o1","o2"])if(z[k])ch[k]=track(z[k],Number);if(z.l)ch.l=track(z.l,s=>s.split(",").map(Number));if(z.a)ch.a=track(z.a,s=>HAND[s]||REST);if(z.b)ch.b=track(z.b,s=>HAND[s]||REST2);return ch}
const zGroup=g=>ZECA.filter(z=>z.group===g);
/* braço com cotovelo: acha a dobra entre o ombro e a mão */
function limb([sx,sy],[hx,hy],l1,l2,side){
  let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const m=l1+l2-4;if(d>m){dx*=m/d;dy*=m/d;hx=sx+dx;hy=sy+dy;d=m}
  const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ex=sx+dx*a/d+side*h*-dy/d,ey=sy+dy*a/d+side*h*dx/d,wx=ex+(hx-ex)*.5,wy=ey+(hy-ey)*.5;
  return{arm:`M${sx},${sy}Q${ex},${ey} ${wx},${wy}`,hand:`M${wx},${wy}L${hx},${hy}`,at:[hx,hy]};
}
const n1=v=>Math.round(v*10)/10;
/* rabo flexível: uma linha grossa que dobra ponto a ponto; a ponta chega depois da base. a = quanto ele está de lado (1) ou de frente (0) */
const TAIL=[[640,862],[725,862],[812,800],[858,680],[846,540],[806,400],[768,270],[766,165],[822,96],[895,100],[932,168]];
function bendTail(g,a=1){
  const q=TAIL.map(([X,Y],i)=>{const w=Math.max(0,Math.min(1,(900-Y)/820)),an=(Array.isArray(g)?g[i]:g)*w*w*Math.PI/180,c=Math.cos(an),s=Math.sin(an),x=X-700,y=Y-860;return[480+(700+x*c-y*s-480)*a,860+x*s+y*c]});
  let d=`M${n1(q[0][0])},${n1(q[0][1])}`;for(let i=0;i<q.length-1;i++){const p0=q[i-1]||q[i],p1=q[i],p2=q[i+1],p3=q[i+2]||p2;d+=`C${n1(p1[0]+(p2[0]-p0[0])/6)},${n1(p1[1]+(p2[1]-p0[1])/6)} ${n1(p2[0]-(p3[0]-p1[0])/6)},${n1(p2[1]-(p3[1]-p1[1])/6)} ${n1(p2[0])},${n1(p2[1])}`}
  return d}

/* cabeça sem as orelhas, que agora se mexem sozinhas */
const SKULL="M609.9,489.9C626.2,454.9 625.5,421.4 625.5,421.4C632,355 622,290 600.9,237.4C600.9,237.4 555.4,142.8 433.3,116.8C311.1,90.7 204.1,151.1 159.1,212.1C106.9,282.9 115.9,373.8 115.9,373.8C114,440 132,505 171.8,551.1C171.8,551.1 210.5,592.9 255.2,611.5C301.1,630.6 344.6,633.1 397.5,627.8C450.5,622.6 488.3,607.3 526.7,582C565.2,556.7 593.5,524.9 609.9,489.9z";
const EAR1="M150,380C150,380 75.6,370.1 57.1,405.9C37.8,442.9 44.4,503.4 80.2,531.1C115.9,558.6 190,551 190,551z",EAR2="M590,425C590,425 704.7,400.6 684.7,302.7C667.9,219.8 585,238 585,238z";
/* cor de cada peça: pelo, sombra da barriga e pele podem ser trocados no criador */
const TINT={0:"--pelo,#b5875d",1:"--barriga,#845a53",2:"--pelo,#b5875d",3:"--barriga,#845a53",4:"--pelo,#b5875d",5:"--pele,#ffcd87",6:"--pelo,#b5875d",9:"--pelo,#b5875d",10:"--pele,#ffcf8b",11:"--pele,#ffcf8b",12:"--pele,#ffcf8b"};
function rigSvg(){
  const col=i=>TINT[i]?`var(${TINT[i]})`:ZPARTS[i][1],p=(i,x="")=>`<path d="${ZPARTS[i][0]}" fill="${col(i)}" ${x}/>`,limbs=(k,arm,hand,w)=>`<g class="z-${k}"><path class="arm" fill="none" stroke="${arm}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path class="hand" fill="none" stroke="${hand}" stroke-width="${w-6}" stroke-linecap="round"/></g>`;
  return`<svg viewBox="0 0 1024 1024" width="100%" height="100%"><g class="z-extra"></g><ellipse class="z-shade" cx="470" cy="972" rx="300" ry="26" fill="#000" opacity=".16"/><g class="z-all"><g class="z-back"></g><g class="z-tail"><path fill="none" stroke="var(--pelo,#b5875d)" stroke-width="86" stroke-linecap="round" stroke-linejoin="round"/></g><g class="z-body">${p(1)}${p(2)}<g class="z-b0">${p(3)}${p(4)}</g>${p(5)}${p(6)}<g class="z-shirt"></g></g><g class="z-chao"></g>${corpoSvg()}<g class="z-cima">${limbs("b","var(--pelo2,#94683f)","var(--pele2,#e8b878)",70)}<g class="z-atras"></g><g class="z-low"></g><g class="z-head mkhead"><g class="z-hair0"></g><g class="z-o1"><path d="${EAR1}" fill="var(--pelo,#b5875d)"/>${p(11)}</g><g class="z-o2"><path d="${EAR2}" fill="var(--pelo,#b5875d)"/>${p(10)}</g><g class="z-skull"><path d="${SKULL}" fill="var(--pelo,#b5875d)"/>${p(12)}</g><g class="z-hair"></g><g transform="translate(360 430) rotate(-11)"><g class="z-mark0"></g><g class="z-blush" opacity="0"><ellipse cx="-128" cy="26" rx="34" ry="22" fill="#ff8f7a"/><ellipse cx="128" cy="26" rx="34" ry="22" fill="#ff8f7a"/></g><g class="z-look"><g transform="translate(-77 -62)"><g class="z-bag" opacity="0"><path d="M-36,52Q0,74 36,52" fill="none" stroke="#7a5a8a" stroke-width="12" stroke-linecap="round" opacity=".5"/><path d="M118,52Q154,74 190,52" fill="none" stroke="#7a5a8a" stroke-width="12" stroke-linecap="round" opacity=".5"/></g><g class="z-e1"></g></g><g transform="translate(77 -62)"><g class="z-e2"></g></g></g><g class="z-brow"></g><g class="z-m" transform="translate(2 68)"></g><g class="z-mark"></g></g>${p(15)}<g class="z-jface"></g><g class="z-face"></g><g class="z-hat"></g></g><g class="z-jneck"></g><g class="z-neck"></g><g class="z-top">${limbs("a","var(--pelo,#b5875d)","var(--pele,#ffcd87)",74)}</g><g class="z-jmao"></g><g class="z-foam"></g><g class="z-prop"></g></g></g><g class="z-fx"></g><g class="z-aura"></g></svg>`;
}
const SMILE=`<g transform="translate(-2 -68) rotate(11) translate(-360 -430)"><path d="${ZPARTS[16][0]}" fill="var(--boca,${ZPARTS[16][1]})"/></g>`;
MOUTHS.sorriso=SMILE;
const glyph=(e,size,x=0,y=0)=>`<text x="${x}" y="${y+size*.35}" font-size="${size}" text-anchor="middle">${e}</text>`;
const GEAR={HALTER:'<g><rect x="-70" y="-11" width="140" height="22" rx="9" fill="#9aa4ad"/><rect x="-98" y="-46" width="36" height="92" rx="12" fill="#39434c"/><rect x="62" y="-46" width="36" height="92" rx="12" fill="#39434c"/></g>'};
/* o que está sendo comido, pelo nome do alimento */
const FOODS=[[/banana/,"🍌"],[/pizza/,"🍕"],[/hamb|burg|x-/,"🍔"],[/\bovos?\b|omelete/,"🍳"],[/frango|galinha/,"🍗"],[/carne|bife|patinho|churras|alcatra|picanha/,"🥩"],[/arroz|feij|marmita/,"🍛"],[/macarr|massa|lasanha/,"🍝"],[/peixe|til[aá]pia|atum|salm/,"🐟"],[/salada|alface|br[oó]col|legume|verdura/,"🥗"],[/p[aã]o|torrada|sandu/,"🥪"],[/caf[eé]/,"☕"],[/leite|whey|vitamina|shake/,"🥛"],[/iogurte/,"🥣"],[/ma[cç][aã]/,"🍎"],[/uva/,"🍇"],[/suco/,"🧃"],[/laranja|tangerina|mexerica/,"🍊"],[/refri|coca|guaran|soda|energ[ée]tico/,"🥤"],[/\bch[áa]\b|mate/,"🍵"],[/morango/,"🍓"],[/chocolate|brigadeiro/,"🍫"],[/bolo|torta/,"🍰"],[/sorvete|a[cç]a[ií]/,"🍨"],[/batata/,"🍟"],[/queijo/,"🧀"],[/sushi|temaki/,"🍣"],[/tapioca|cuscuz/,"🫓"],[/castanha|amendoim|noz/,"🥜"],[/aveia|granola/,"🥣"],[/cerveja/,"🍺"]];
const foodIcon=n=>FOODS.find(f=>f[0].test(String(n).toLowerCase()))?.[1]||"🍽️";

/* boneco: vale para o Zeca (em partes) e para os amigos (animação inteira) */
class Puppet{
  constructor(box,name){
    this.box=box;this.name=name;this.rig=name==="macaco";this.root=el("div","layer puppet");this.root.dataset.emoji="";this.t0=performance.now()-Math.random()*3000;this.blink=2e3+Math.random()*2e3;this.nextIdle=5000+Math.random()*4000;this.now=null;this.recent=[];this.eyes=this.mouth="";
    /* molas: cada parte persegue o alvo com atraso e balanço próprios [rigidez, amortecimento] */
    this.sp={};for(const[k,a,b]of[["tu",150,6],["x",150,13],["y",190,13],["r",120,9],["q",260,11],["lx",170,20],["ly",170,20],["hr",110,12],["hx",120,14],["hy",120,14],["t",42,5],["o1",240,9],["o2",240,9],["fy",210,12],["fr",120,9]])this.sp[k]={v:0,s:0,to:0,a,b};
    this.size=3;this.last_={};this.from=null;this.switchAt=0;this.aura=[];this.gazeAt=0;
    if(this.rig)this.root.innerHTML=rigSvg();
    else{const art=JSON.parse(JSON.stringify(ANIM[name]));for(const l of[...art.layers,...(art.assets||[]).flatMap(x=>x.layers||[])])if(/^head $/i.test(l.nm))l.cl="mkhead";
      const hold=el("div","z-friend");this.root.append(hold);this.root.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 1024 1024" width="100%" height="100%" style="position:absolute;inset:0"><g class="z-prop"></g><g class="z-fx"></g><g class="z-aura"></g></svg>');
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
    if(this.fora_){if(this.now&&t-this.now.start>this.now.ms)this.finish()} /* fora da tela não gasta nada */
    else if(t-(this.last||0)>=(self.folgaDele?.(this,t)??(this.now||this.mexe||this.passo!=null||this.hold_||this.held||this.target||this.aura.length||this.talk?0:30))){const a=performance.now();this.last=t;this.draw(t);this.custo=(this.custo||2)*.9+(performance.now()-a)*.1}
    requestAnimationFrame(this.frame);
  }
  end(){this.on=false;clearTimeout(this.wait);this.lot?.destroy();this.cart?.destroy()}
  set(node,k,v){if(node&&node["_"+k]!==v){node["_"+k]=v;node.setAttribute(k,v)}}
  face(e,m){
    if(!this.rig)return;
    if(e!==this.eyes){this.eyes=e;this.eyeAt=this.live?this.tn:0;const w=h=>(this.eyeScale||1)!==1||this.lash?`<g transform="scale(${this.eyeScale||1})">${h}${/normal|grande|brilho|manhoso/.test(e)?this.lash||"":""}</g>`:h;this.q.e1.innerHTML=w(EYES[e](-1));this.q.e2.innerHTML=w(EYES[e](1))}
    if(m!==this.mouth){this.mouth=m;this.mouthAt=this.live?this.tn:0;this.q.m.innerHTML=MOUTHS[m]}
  }
  /* empurrão numa parte: a mola faz o resto */
  kick(k,s){if(!calm())this.sp[k].s+=s}
  aim(o){this.target=o}
  emit(e,x,y,size=90){if(calm())return;this.aura.push({e,x,y,size,t:performance.now(),dx:Math.random()*120-60});if(this.aura.length>16)this.aura.shift()}
  physics(t){
    let dt=Math.min(.05,Math.max(0,(t-(this.pt||t))/1000));this.pt=t;if(calm())return;
    const S=this.sp;
    if(!this.held){S.x.to=S.y.to=0;S.r.to=this.lean||0}
    if(this.target){const[x,y]=this.target;S.lx.to=Math.max(-19,Math.min(19,(x-360)/22));S.ly.to=Math.max(-17,Math.min(17,(y-390)/24));S.hr.to=Math.max(-9,Math.min(9,(x-400)/60));S.hx.to=Math.max(-16,Math.min(16,(x-400)/38));S.hy.to=Math.max(-14,Math.min(16,(y-420)/42))}
    else if(t>this.gazeAt){ /* parado, o olhar passeia e a cabeça acompanha de leve */
      this.gazeAt=t+1100+Math.random()*2800;const home=Math.random()<.45||this.now;S.lx.to=home?0:Math.random()*26-13;S.ly.to=home?0:Math.random()*16-9;S.hr.to=home?0:S.lx.to*.22;S.hx.to=home?0:S.lx.to*.5;S.hy.to=home?0:S.ly.to*.4;
      if(!this.now&&Math.random()<.35)S[Math.random()<.5?"o1":"o2"].s+=(Math.random()<.5?-1:1)*150;if(Math.random()<.3)S.t.s+=Math.random()*70-35}
    while(dt>0){const h=Math.min(dt,.012);dt-=h;for(const k in S){const p=S[k];p.s+=((p.to-p.v)*p.a-p.s*p.b)*h;p.v+=p.s*h}
      if(!this.held&&S.y.v>0){S.y.v=0;if(S.y.s>260){S.q.s+=Math.min(9,S.y.s/170);this.onLand?.(S.y.s)}S.y.s*=-.3}}
  }
  draw(t){
    const s=(t-this.t0)/1000,mode=this.mode(),slow=mode==="sono"?.6:1,br=this.breath?this.breath(t):Math.sin(s*1.85*slow),z=this.now;let u=0;
    if(z){u=Math.max(0,(t-z.start)/z.ms);if(u>=1){this.finish();return this.draw(t)}}
    this.live=t-(this.tn||0)<90;this.tn=t;this.physics(t);const S=this.sp,H=this.hold_,deep=this.deep||0;
    /* ao trocar de animação, parte de onde estava em vez de pular */
    const mix=this.from?Math.min(1,(t-this.switchAt)/300):1,c=z?.ch||{};if(mix>=1)this.from=null;
    const v=(k,d)=>{let n=H?.[k]??(c[k]?c[k](u,z.q):d);const o=this.from?.[k];if(o!=null&&n!=null&&mix<1&&!(z?.v&&k==="r")){const f=ease(mix);n=Array.isArray(n)?n.map((q,i)=>o[i]+(q-o[i])*f):o+(n-o)*f}this.last_[k]=n;return n};
    const x=v("x",0),y=v("y",0),r=v("r",0);this.pose={r,x,y};
    /* orelhas e rabo chegam depois do corpo */
    if(this.live&&this.was){const d=Math.max(8,t-this.was[2]);if(t>this.was[2]){S.fy.to=Math.max(-26,Math.min(26,(y-this.was[0])/d*70));S.fr.to=z?.v?0:Math.max(-16,Math.min(16,(r-this.was[1])/d*260))}}else S.fy.to=S.fr.to=0;this.was=[y,r,t];
    const q=Math.max(-.32,Math.min(.32,S.q.v)),sy=v("sy",1)*(1+(.014+deep*.05)*br)*(1-q),sx=v("sx",1)*(1-(.006+deep*.02)*br)*(1+q*.7),X=x+S.x.v,Y=y+S.y.v,R=r+S.r.v;
    if(!this.rig)this.hold.style.transform=`translate(${X/10.24}%,${Y/10.24}%) rotate(${n1(R)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    else{
      /* vira para o lado aonde vai: o giro é rápido e passa de perfil */
      const lado=this.lado||1,D0=this.dv??=lado;if(this.dvForca!=null)this.dv=this.dvForca;else if(this.live&&!calm()){const n=Math.min(50,t-(this.gt||t))*.0052;this.dv+=Math.max(-n,Math.min(n,lado-this.dv))}else this.dv=lado;this.gt=t;if(D0*this.dv<0)this.kick("q",1.4);
      const D=this.dv<0?-1:1,A=this.ga=Math.sin(Math.min(1,Math.abs(this.dv))*Math.PI/2),F=1-A,C=this.corpo(t,s,br,z,u);
      this.set(this.q.cima,"transform",C?`translate(${n1(C.U[0])} ${n1(C.U[1])}) rotate(${n1(C.g*A)} ${NECK[0]} ${NECK[1]})`:"");this.set(this.q.back,"transform",C?`translate(${n1(C.U[0])} ${n1(C.U[1])})`:"");this.set(this.q.tail,"transform",C?`translate(${n1(C.t[0])} ${n1(C.t[1])}) rotate(${n1(C.t[2]*A)} 670 860)`:"");
      const G=this.evoG??1,K=this.evoK??1,W=1;this.G=G;
      this.set(this.q.all,"transform",`translate(${n1(480+X)} ${n1(960+Y)}) scale(${(sx*G*(C?C.k:1)*D).toFixed(3)} ${(sy*G*(C?C.k:1)).toFixed(3)}) `+(z?.v?`translate(0 -400) rotate(${n1(R)}) translate(-480 -560)`:`rotate(${n1(R)}) translate(-480 -960)`));
      const up=Math.min(1,Math.max(0,-Y)/420);this.set(this.q.shade,"transform",`translate(${n1(470+X)} 972) scale(${((1-up*.55)*G).toFixed(2)}) translate(-470 -972)`);
      this.set(this.q.body,"transform",`translate(${n1(470+S.hx.v*.25)} 960) scale(${(W*(1+.008*br)).toFixed(3)} 1) translate(-470 -960)`);
      {const g=v("t",0)+S.t.v-S.fr.v+S.fy.v*.6+5*Math.sin(s*1.1)+2.5*Math.sin(s*2.3),L=this.rabo_??=TAIL.map(()=>g),dt=Math.min(60,t-(this.rat||t)),vivo=this.live&&!calm();this.rat=t;L.forEach((x,i)=>{L[i]=vivo?x+(g*(1+i*.018)-x)*(1-Math.exp(-dt/(12+i*i*1.9))):g});this.q.tail.children[0].setAttribute("d",bendTail(L,C?Math.max(.04,A):1))}
      const down=mode==="sono"&&!z&&!C?14:0,look=v("l",[0,0]),h=v("h",0)+S.hr.v+1.6*Math.sin(s*.9)+down*.5;
      this.set(this.q.head,"transform",`translate(${n1(v("hx",0)+S.hx.v+F*109)} ${n1(v("hy",0)+S.hy.v+down-5*br)}) rotate(${n1(h*A)} 470 590)`+(F>.001?` rotate(${n1(11*F)} 371 400)`:"")+(K!==1?` translate(440 612) scale(${K}) translate(-440 -612)`:""));
      const e1=v("o1",0)+S.o1.v-h*.35+S.fy.v,e2=v("o2",0)+S.o2.v-h*.35-S.fy.v;this.set(this.q.o1,"transform",`rotate(${n1(e1)} 145 465)`+(this.pull1?` translate(145 0) scale(${this.pull1.toFixed(2)} 1) translate(-145 0)`:""));this.set(this.q.o2,"transform",`rotate(${n1(e2)} 600 335)`+(this.pull2?` translate(600 0) scale(${this.pull2.toFixed(2)} 1) translate(-600 0)`:""));
      /* piscar, às vezes duas vezes seguidas */
      let lid=1;if(t>this.blink){const q=(t-this.blink)/170;if(q>=1)this.blink=t+(Math.random()<.18?120:1800+Math.random()*4200);else lid=Math.max(.08,Math.abs(1-2*q))}
      const calmE=mode==="sono"?"fecha":mode==="fome"||mode==="sede"?"triste":this.tired?"sono":this.cara?.e||"normal",e=H?.e||(z?.e?step_(z.e,u):calmE),m=H?.m||(z?.m?step_(z.m,u):mode==="sono"?"sorrisinho":mode==="sede"?"lingua":mode==="fome"?"onda":mode==="normal"&&this.cara?.m||"sorriso");
      this.face(e,m);if(!/normal|grande|brilho|triste|bravo|serio|meia|manhoso/.test(e))lid=1;
      /* olho e boca trocam com uma piscada rápida em vez de pular */
      const eye_=this.eyeAt?ease(Math.min(1,(t-this.eyeAt)/120)):1,mo=this.mouthAt?.72+.28*ease(Math.min(1,(t-this.mouthAt)/130)):1;lid*=.2+.8*eye_;
      this.set(this.q.look,"transform",`translate(${n1(look[0]+(/normal|grande|brilho|bravo|triste|desconfia|serio|meia|manhoso/.test(e)?S.lx.v:0))} ${n1(look[1]+(/normal|grande|brilho|bravo|triste|desconfia|serio|meia|manhoso/.test(e)?S.ly.v:0))})`);for(const k of["e1","e2"])this.set(this.q[k],"transform",`scale(1 ${lid.toFixed(2)})`);
      this.set(this.q.brow,"transform",`translate(${n1(S.lx.v*.6)} ${n1((/grande|estrela|brilho/.test(e)?-16:/fecha|desconfia/.test(e)?9:0)+S.ly.v*.5)})`);if(this.rosto)this.rosto(e,m,t,z,H);else this.set(this.q.brow,"opacity",/bravo|triste|choro/.test(e)?"0":"1");
      const open=this.talk?this.talk(t):null;
      if(open!=null){const V=this.vogal&&MOUTHS["fala_"+this.vogal]?"fala_"+this.vogal:"aberta";this.boca_=(this.boca_??open)+(open-(this.boca_??open))*.45;const o=this.boca_;this.face(e,o>.14?V:"sorrisinho");this.set(this.q.m,"transform",o>.14?`translate(2 66) scale(${(V==="aberta"?.72+o*.2:.86+.14*o).toFixed(2)} ${(.35+.65*o).toFixed(2)})`:"translate(2 66)")}
      else if(m==="mastiga")this.set(this.q.m,"transform",`translate(2 68) scale(${(1+.12*Math.sin(s*22)).toFixed(2)} ${(1+.35*Math.sin(s*22)).toFixed(2)})`);else this.set(this.q.m,"transform",`translate(2 68)`+(mo<1?` scale(${mo.toFixed(2)})`:""));
      this.set(this.q.blush,"opacity",z?.k||H?.k||/feliz|coracao/.test(e)?".55":"0");
      const ha=[...v("a",C?.a||REST)];let hb=v("b",C?.b||null);if(C&&F>.001){hb=hb?[...hb]:[398,ha[1]];ha[0]=473+(ha[0]-473)*A+92*F;hb[0]=473+(hb[0]-473)*A-92*F}const A_=C?limb([548+70*(this.musc||0)+18*(this.gordo||0),728-14*(this.musc||0)],[ha[0],ha[1]-4*br],150,152,c.a||this.hold_?1:C.ca):limb([592,735],[ha[0],ha[1]-4*br],172,176,1);
      this.q.a.children[0].setAttribute("d",A_.arm);this.q.a.children[1].setAttribute("d",A_.hand);this.hand=A_.at;if(this.leva){const some=!!(z&&(z.p||z.o||z.ch.a))||!!H?.a;this.q.jmao.style.display=some?"none":"";this.set(this.q.jmao,"transform",`translate(${n1(A_.at[0])} ${n1(A_.at[1])})`)}
      const top=ha[1]<625,home=top?this.q.top:this.q.low;if(this.q.a.parentNode!==home)home.append(this.q.a);
      this.q.b.style.display=hb?"":"none";this.q.b0.style.display=hb?"none":"";
      if(hb){const B=C?limb([398-72*(this.musc||0)-14*(this.gordo||0),722-14*(this.musc||0)],hb,150,152,c.b||this.hold_?-1:C.cb):limb([345,700],hb,170,170,-1);this.q.b.children[0].setAttribute("d",B.arm);this.q.b.children[1].setAttribute("d",B.hand);this.hand2=B.at}
    }
    if(this.rig)this.volume?.(t,S);
    if(this.q.aura&&(this.aura.length||this.aired)){this.aura=this.aura.filter(p=>t-p.t<1300);this.aired=this.aura.length;this.paint(this.q.aura,this.aura.map(p=>{const f=(t-p.t)/1300;return[p.e,p.size,`translate(${n1(p.x+p.dx*f+14*Math.sin(f*7))} ${n1(p.y-260*(1-(1-f)**2))}) scale(${pop_(f*6)})`,Math.min(1,(1-f)*2.4)]}))}
    if(z)this.props(z,u);
    if(!z&&!this.breath&&!H&&!this.held&&!this.quiet&&t-this.t0>this.nextIdle&&!calm()){this.nextIdle=t-this.t0+7000+Math.random()*7000;const g=mode==="sono"?"sono":/fome|sede/.test(mode)&&Math.random()<.5?mode:"parado";if(this.root.isConnected&&mode!=="quieto"&&!document.hidden)this.play(this.pick(g),{quiet:1})}
  }
  props(z,u){
    const g=this.q.prop,h=this.rig?this.hand:[512,760],h2=this.hand2||[230,600];const out=[],raw=(h,t="",o=1)=>out.push([h,0,t,o]);
    if(z.o==="HALTER")raw(GEAR.HALTER,`translate(${n1(h[0])} ${n1(h[1])}) rotate(12)`);
    if(z.o==="BARRA"&&this.rig){const an=Math.atan2(h[1]-h2[1],h[0]-h2[0])*180/Math.PI;raw('<rect x="-440" y="-10" width="880" height="20" rx="10" fill="#9aa4ad"/><rect x="-440" y="-95" width="42" height="190" rx="16" fill="#e0434f"/><rect x="398" y="-95" width="42" height="190" rx="16" fill="#e0434f"/>',`translate(${n1((h[0]+h2[0])/2)} ${n1((h[1]+h2[1])/2-10)}) rotate(${n1(an)})`)}
    if(z.eq&&this.rig)self.aparelho(this,z,h,h2,raw);if(z.cena&&this.rig&&this.cp){const c=self.cenario(this,z);if(this.chao!==c)this.q.chao.innerHTML=this.chao=c}
    if(z.o==="CORDA"&&this.rig){const w=Math.sin(u*Math.PI*8);raw(`<path d="M${h2[0]},${h2[1]}C${h2[0]-60},${n1(560+w*620)} ${h[0]+60},${n1(560+w*620)} ${h[0]},${h[1]}" fill="none" stroke="#ff8a3d" stroke-width="13"/>`)}
    if(z.o==="QUEIJO"&&this.rig&&u>.3&&u<.66){const d=Math.hypot(h[0]-375,h[1]-560),w=Math.max(4,22-d/16),sag=30+d*.12;raw(`<path d="M352,558Q${n1((352+h[0])/2)},${n1((558+h[1])/2+sag)} ${n1(h[0]-34)},${n1(h[1]-60)}M396,556Q${n1((396+h[0])/2)},${n1((556+h[1])/2+sag*.6)} ${n1(h[0]+20)},${n1(h[1]-64)}" fill="none" stroke="#ffd45e" stroke-width="${n1(w)}" stroke-linecap="round"/>`)}
    for(const part of(z.p||"").split(" + ")){
      const[i,at,mod]=part.split(" ");if(!i||at==="nada")continue;
      const e=i==="FOOD"?this.food||"🍌":i,pop=pop_(Math.min(u*7,(1-u)*7)),S={mao:210,boca:270,topo:200,lado:220,chao:280,frente:300,colo:330,cobre:620,cabeca:330,rosto:300,rosto2:220,voa:170,pensa:190,cai:230,malabares:130}[at];
      const P={mao:[h[0]-10,h[1]-20],boca:[372,600],topo:[400,40-20*Math.sin(u*9)],lado:[870,330],chao:[480,930],frente:[170,760],colo:[380,790],cobre:[430,60],cabeca:[375,at==="cabeca"&&i==="👑"?70:240],rosto:[365,365],rosto2:[300,380],voa:[130+u*780,110+60*Math.sin(u*14)],pensa:[790,150],cai:[380,-60+Math.min(1,u*2.6)**2*560]}[at];
      const k=at==="cai"?(u<.38?1:0):mod==="some"?pop*Math.max(0,1-ease(Math.min(1,Math.max(0,(u-.2)/.65)))):pop;
      if(at==="pensa")raw('<circle cx="640" cy="260" r="17" fill="#fff"/><circle cx="680" cy="220" r="26" fill="#fff"/><ellipse cx="790" cy="150" rx="150" ry="118" fill="#fff"/>',"",Math.min(1,pop));
      if(at==="malabares")for(let n=0;n<4;n++){const q=(u*3+n/4)%1;out.push([e,S,`translate(${n1(180+q*620)} ${n1(420-Math.sin(q*Math.PI)*400)}) rotate(${n1(q*360)})`,1])}
      else if(k>.02)out.push([e,S,`translate(${n1(P[0])} ${n1(P[1])}) scale(${k.toFixed(2)})`,1]);
    }
    this.paint(g,out);
    if(z.f){const l=z.fl??=[...new Intl.Segmenter("pt",{granularity:"grapheme"}).segment(z.f)].map(s=>s.segment),f=[];for(let n=0;n<7;n++){const q=u*1.5-n*.09;if(q<=0||q>=1)continue;const side=n%2?1:-1,px=390+side*(300+n%3*55+q*70)+18*Math.sin(q*6+n),py=430-n%4*60-300*(1-(1-q)**1.7);f.push([l[n%l.length],100+n%3*22,`translate(${n1(px)} ${n1(py)}) scale(${pop_(q*5)})`,Math.min(1,(1-q)*2.5)])}this.paint(this.q.fx,f)}
  }
  /* reaproveita as peças da tela: só muda a posição, sem redesenhar o emoji a cada quadro */
  paint(g,l){
    while(g.children.length>l.length)g.lastChild.remove();
    l.forEach(([e,size,tf,o],i)=>{let n=g.children[i];if(!n){n=document.createElementNS(ZSVG,"g");g.append(n)}if(n._e!==e||n._z!==size){n._e=e;n._z=size;n.innerHTML=size?glyph(e,size):e}this.set(n,"transform",tf);this.set(n,"opacity",(+o).toFixed(2))});
  }
  pick(group){const all=zGroup(group),free=all.filter(z=>!this.recent.includes(z.id)&&(this.rig||!z.lottie)),z=(free.length?free:all)[Math.floor(Math.random()*(free.length||all.length))];this.recent.push(z.id);this.recent=this.recent.slice(-Math.min(6,all.length-1));return z}
  play(z,{food,quiet}={}){
    if(typeof z==="string")z=ZECA.find(q=>q.id===z);if(!z||calm())return;
    const was={...this.last_};if(this.now)this.finish();this.from=was;this.switchAt=performance.now();this.food=food||["🍌","🍗","🍕","🍎"][Math.floor(Math.random()*4)];
    this.now=Object.assign(Object.create(z),{start:performance.now()});
    if(!quiet)self.zecaSound?.(z,this);
    if(z.c&&MOVES[z.c])this.css=this.root.animate(MOVES[z.c],{duration:Math.min(z.ms,1300)});
    if(!this.rig&&!quiet)this.lot.goToAndPlay(0,true);
    if(z.lottie&&this.rig){ // estrela: usa a animação original do Google, que começa e termina nesta mesma pose
      const d=el("div","layer");this.box.append(d);this.cart=lottie.loadAnimation({container:d,renderer:"svg",loop:false,autoplay:false,animationData:JSON.parse(JSON.stringify(ANIM.macaco))});this.cart.setSubframe(false);this.cartBox=d;
      d.querySelectorAll("g[clip-path]").forEach(g=>g.removeAttribute("clip-path"));this.cart.goToAndPlay(0,true);this.root.style.visibility="hidden"}
  }
  finish(){
    this.from={...this.last_};this.switchAt=performance.now();this.now=null;this.css?.cancel();this.css=null;this.root.style.visibility="";this.cart?.destroy();this.cartBox?.remove();this.cart=this.cartBox=null;
    if(this.chao){this.chao="";this.q.chao.innerHTML=""}if(this.tras_){this.tras_="";this.q.atras.innerHTML=""}if(this.q.prop){this.q.prop.innerHTML="";this.q.fx.innerHTML=""}if(!this.rig)this.lot.goToAndStop(0,true);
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
const zecaStill=(p,z,u)=>{p.tn=0;p.now=z&&Object.assign(Object.create(z),{start:performance.now()-z.ms*u});p.draw(performance.now())};
