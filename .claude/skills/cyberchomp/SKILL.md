---
name: cyberchomp
description: Padrão de trabalho do Zeca (antes Cyberchomp), o app Android de dieta e treino com o macaco Zeca (repositório Dieta). Use sempre que o pedido for sobre esse app - melhorar, corrigir, adicionar ou tirar algo, dar ideias, analisar uma foto de tela dele, lançar versão, mandar o APK ou mexer no botão de atualizar - mesmo que a pessoa diga só "o app", "a dieta", "o macaco" ou "atualiza aí". Não use para perguntas de dieta que não mudam o app nem para outros projetos.
---

# Zeca: como fazemos cada atualização

A pessoa usa o app no celular Android, não programa e lê pelo telefone. O resultado que importa é: ela toca em **Atualizar app** e tudo funciona, sem perder dado nenhum.

## O ciclo

1. **Entender.** Leia o pedido e as imagens. Pedido claro: faça, sem perguntar. Pediu ideias: mande em lista de marcar, em blocos por assunto, e faça só o que for marcado.
2. **Procurar base pronta** antes de criar: skill `repos-primeiro`. Confira a licença e dê crédito no README.
3. **Fazer**, melhorando o que já existe antes de criar tela nova.
4. **Testar e olhar.** Todos os testes, mais fotos das telas mudadas, nos dois temas. Olhe as fotos de verdade; teste que passa não mostra texto cortado.
5. **Publicar** pelo botão de atualizar e conferir o que ficou no ar.
6. **Contar** em poucas linhas.

## O que o app é

- **Simples.** Já reclamaram de muitas funções e confusão. Prefira juntar, esconder em grupo ou tirar a somar botão.
- **Atualiza pelo botão**, não por APK novo. Só mande APK quando mudar algo em `android/`, e diga por quê.
- **Funciona sem internet.** Toda função nova precisa funcionar offline ou ter um plano B claro.
- **Foto e print (`envia.js`):** o botão abre sempre as fotos, no Android e no navegador. Print é lido no aparelho, sem chave (`pegaLeitor`); a chave só é oferecida para foto de prato. Nunca bloqueie a escolha da imagem. Teste: `tests/envia.js`.
- **Rápido e estável.** Sem piscar, sem travar, sem animação girando à toa. O Zeca fica respirando e reage quando algo acontece: come e bebe junto com o que foi registrado.
- **O Zeca é de fogo e fica no topo.** Desde a versão 44 ele é um macaco de fogo, em todas as abas, sempre só no alto, sem quadrado em volta e sem andar pela tela. É calmo: respira, pisca e a chama balança; só se anima quando a pessoa come, bebe ou treina. Começa só cabeça e ganha corpo até 1,93 m, forte se treinar, gordo e velho se falhar. Fala com som de macaco e balão, nunca com voz de gente.
- **Um jeito em cada aba** (`jeito.js`): fofo em Hoje, personal no Treino, corredor na Corrida, visionário de óculos no Progresso, mecânico nos Ajustes. Aba nova ganha um item em `JEITO`: poses, traje, animações, sons, voz e frases tiradas dos registros. Pose nova entra em `CORPOS` e tem o espaço medido em `CAIXA` (`poses.js`). Ele não pode parecer sempre igual.
- **Ele cresce com os treinos** (`evolui.js`): bebê até 1,93 m em cerca de um ano treinando 3 vezes por semana; o músculo sobe com treino e cai com pausa, a barriga aparece depois de 9 dias parado, a altura nunca diminui. O corpo sai só dos registros: não volte a pôr "Corpo" no criador.
- **Bonito.** Paleta selva e banana, ícones Phosphor, arte profissional. Nada de desenho genérico feito à mão nem arte de personagem de outra marca.
- **Saiu e não volta, a menos que peçam:** jogos, casa e cuidados do macaco (banho e parecidos), aquecimento guiado, modo economia, fotos do corpo, versão para PC.

## Como o código funciona

- Uma página só: `index.html` + arquivos `.js`. `python3 -I build.py` junta tudo em `app.html`. Arquivo novo entra nos dois: na ordem de `<script>` do `index.html` e na lista do `build.py`.
- Todos os `.js` dividem o mesmo espaço: nomes de topo (`const`, `let`, `function`) não podem se repetir.
- Para acrescentar algo à tela, embrulhe `self.renderIdeias` ou `self.afterReady` como os outros arquivos fazem.
- `android/` é a casca em Java. O `app.html` novo roda também em APK antigo: teste a função antes, com `self.Android?.nome`.
- Dados pesados vão como JSON na página (`dado()` no `build.py`) e só são lidos ao usar.
- `offline/` guarda as fotos dos exercícios e o leitor de prints. O app só aceita se o SHA-256 for o do `offline/pacote.json`; para refazer, `offline.py`.
- Comida: `cardapio.js` entende a frase no celular; a IA só entra no que ele não conhece. Prato que faltou: acrescente em `PRATOS` e um caso em `tests/offline.js`.
- Passos, sono, repetições e subidas são contados em Java puro (`Steps`, `Night`, `Reps`, `Climb`, `Stir`, `Cadence`) e testados sem celular em `tests/corpo.sh`. A página lê por `Android.body()` e recebe avisos em `self.onBody`, `onRep`, `takeSets`.
- Arquivos da versão 30: `marmita.js` (foto dividida), `exercicio.js` (o Zeca faz o exercício certo), `vivaz.js` (corpo e sons), `corre.js` (mapa, replay, cadência, 5 km, teste do mês), `quadros.js` (gráficos, metas, sono, ordem dos cartões), `evolui.js`, `prosa.js` (conversa com memória, semana em cena, carta) e `avisos.js` (avisos, widget, figurinhas). O último da lista embrulha os outros.
- Finanças (versão 31): `dinheiro.js` (contas, tipos, leitura dos bancos) e `financas.js`, `tesouro.js` (aba). No Java: `Bank` só faz consulta e só em endereços da lista, `Money` guarda cifrado, `Spend` entende o aviso do banco. Chave, código do banco, valor e compra nunca vão para backup, IA, repositório ou texto da tela travada.
- Treino e comida (versão 34): `ferro.js` (`feitaSerie` é o único caminho para marcar série pela tela, voz ou contador) e `prato.js` (corrigir falando, por quilo, troca, café, janta). Cenas em sequência: `emCena`.
- Corrida, sono e progresso (versão 35): `trilha.js` (previsão por hora, `saiRua` para sair com plano falado, rotas repetidas) e `noite.js` (hora ideal, fatores da noite, noites seguidas, missão do despertador, você há um tempo). Voz da ida e volta por distância e missão dependem do APK.
- A alma dele (versão 36): `alma.js` tem as 30 poses novas (`POSES2`, `POSES_ABA`), o rosto (`TESTA`, `BOCH`, `rosto`), a idade (`IDADE`), a reação por comida (`REACOES`), a corrida na troca de aba (`pulaAba`, `arrastaZeca`), datas (`marcoDe`) e o álbum. `scripts/poses.js` desenha a folha e mede cada pose.
- Tudo à mão (versão 37): `perto.js` tem o Hoje enxuto (`olhar`: cartão novo na tela Hoje entra em `SEMPRE`, em `AGORA` ou fica guardado), a última tela na abertura (`guardaCapa` e o trecho logo depois do `<nav>` no `index.html`), a entrada das telas cheias, o céu (`corCeu`, `solDe`, `estacao`), a busca (`achados_`, `LUGARES`, `SINON`), o botão do dedão e a letra. No Java: `Alarms` junta avisos próximos (`Junta`, testado em `tests/corpo.sh`), aceita resposta no aviso (`said`, lida por `takeSaid`) e monta o resumo da manhã; `Zeca` leva a fila de séries para a tela travada; `WidgetDay` é o widget grande. A página sabe que o APK é novo por `apk37()`.
- Volume e giro (versão 38): `volume.js` põe luz e sombra por cima das cores, sem filtro (`montaVolume` uma vez, `volume` a cada quadro). O giro é por dentro: `ga` vai de 1 (de lado) a 0 (de frente) e move cabeça, braços, pernas e rabo. Nunca volte a espremer o desenho na largura: a pessoa reclamou que parecia uma página. `LUZ` é a luz da hora; bocas `fala_*` seguem a vogal. `monta.js` monta o prato com o que tem em casa (`leTem`, `acerta`, `mostraPrato`). `tela.js`: ele usa cartões, botões e gráficos.
- **Gosto e dedo (versão 39):** `sabor.js` (não gosto, fome, registro de outro dia, foto que aprende, restaurantes, receitas com `COMO`) e `dedo.js` (porção que arrasta, deslizar, segurar, abas que voltam onde pararam). Toda sugestão nova de comida passa por `naoQuer`. O que abre ao segurar só aceita toque depois que o dedo sai. Teste: `tests/sabor.js`.
- **Treino, corrida, passos e sono (versão 40):** `folego.js`. `restFor` aprende com as pausas reais (`pausaBase` é a conta sem aprender); `plansNow` já traz a semana remontada e o plano de 12 semanas, então nunca leia `PLANS` direto; compare treinos por `chaveO(nome)`, porque o dia no nome pode mudar. Na tela da corrida, só três números; o resto vai em "Mapa e mais". Teste: `tests/folego.js`.
- **Finanças e progresso (versão 41):** `bolso.js` (posso comprar, `fimMes`, `ritmoDia`, calendário, lojas, dia mais caro, desejos; no topo de Finanças ficam só três números e cartão novo entra dobrado com `emDobra`) e `porque.js` (`mudouPeso`, diário por voz). O diário e o dinheiro nunca vão para a IA. No Java: `Calma.java` segura os lembretes no treino, na corrida e dormindo (remédio toca sempre), `RunService` guarda a corrida a cada 15 s, `Vez.java` escolhe a frase do widget e o aviso de fim do descanso leva os botões da série para o relógio. Testes: `tests/bolso.js` e `tests/corpo.sh`.
- **Abertura, saldo, janta e sem internet (versão 42):** `saldo.js` (saldo na hora por `/accounts/ID/balance`, hora de cada valor, correção falada em `leSaldo`; vale o mais novo entre banco e pessoa. Não use `PATCH /items`: conexão do MeuPluggy recusa), `limpo.js` (`temBox` no topo de Hoje, `fazJa` faz pelo que se fala, `sabeJa` responde sem IA, `onOuve`/`onSemVoz` da voz sem internet, `enxuga` guarda o que é pouco usado atrás de um botão por aba; o que for novo em Treino, Progresso, Ajustes ou Finanças nasce guardado, a não ser que entre em `USA`). A voz não põe vírgula: `separa` em `cardapio.js` corta a lista. No Java: `Trava.java` (digital por cima do amarelo, Android 11+), `Ear.java`/`Ear33.java` (ouvir no aparelho). Teste: `tests/limpo.js`.
- **Conversa, dinheiro, visual e portal (versão 43):** `monta.js` (prato em porção de verdade), `fala.js` (assunto, lembrete com hora, doente ou cansado, hoje não vai dar, `feriadoDe`/`horaFolga`), `pista.js` (corrida e treino esquecido), `grana.js` (`contados`: gasto falado desce do saldo até o banco mandar valor diferente, marcado em `c.q`; `falaPaguei`, `diferencas`, `planoMes`, os 3 cartões em `g3`), `vista.js` (`cabeFala`, `dia4`, `#mao.saiu`). O mês das finanças é o da pessoa: use `perDe`/`perAgora`, nunca `slice(0,7)`. Na abertura, `render()` se junta em um só (`nascendo`). No Java: `Alarms.java`: aviso com `exato` toca na hora, `so`/`nao` são datas, e `clear` tira da tela o que já foi registrado. Função nova só do APK novo: teste `self.Android?.runEasy`. Testes: `tests/fala.js`, `pista.js`, `grana.js`, `vista.js`, `folga.js`.
- **Zeca de fogo (versão 44):** `fogo.js` troca o desenho antigo pelo corpo do Rive (gerado no celular por `vendor/corpo_zeca.min.js`; fonte em `mascote/corpo`, junte com `monta.sh`) e pela cabeça de `cabeca.js` (desenho em canvas, rostos em `CARAS`), juntos em `Figura`. Corpo e rosto de cada animação: `FAZ_GRUPO`, `FAZ_ID`; pose de cada aba: `REPOUSO`; idade e forma: `FOGO.forma`. `exGesto` só devolve exercício que ele faz certo. Roupas, pelos, poses de passeio e `scripts/poses.js` são do desenho antigo e não aparecem mais. Imagem para fora: `petSnap` (devolve o desenho pronto). Mudou o visual dele: refaça também `android/res/drawable-nodpi` a partir de `looksNovos()`. Ícone (versão 45): cabeça com contorno branco, em `drawable/icon*.png`, `drawable-nodpi/logo_*.png` e no `#logo` do `index.html`. Teste: `tests/fogo.js`.
- **Macaco de verdade e telas arejadas (versão 46):** aprovado pela pessoa: orelhas grandes, rosto em coração, pelo marrom, fogo só no topete (cresce com os dias seguidos, `FOGO.chama`) e na ponta do rabo; senta (`FOGO.sentado`), se coça, bate no peito no recorde; velho fica prateado (`PRATEADO`). `arejado.js` carrega por último: cartão sem contorno, comida em um lugar só (`temBox` dentro de `reg`), água em um botão (segurar abre `aguaMais`), semana só ao tocar no fogo, Treino só com o do dia, Corrida em um cartão, `+` só no Hoje, explicação atrás do "?" (`dicas`). Coisa nova nasce guardada. Teste: `tests/arejado.js`.
- **Visual novo e tela lisa (versão 47):** escolhido por fotos: `visual.js` (carrega por último) traz vidro colorido no claro e escuro com luz no escuro, trocando sozinho; as cores ficam em `#fundo`, folha fixa que não repinta. Movimentos: `molaCartoes`, `encheTudo`, `--mola`; anime só `transform` e `opacity`. `liso.js` cuida do ritmo: Zeca fora da tela não é desenhado (`fora_`), `folgaDele` diz de quanto em quanto tempo, e na troca de aba cada parte se monta uma vez (`umaVez`). Nada de `backdrop-filter`. A pessoa quer a tela no ritmo máximo do celular: no Java, `liso()` em `Tela.java` pede o maior modo da tela. Abertura (`Abre.java`): uma foto parada, `abre_zeca.webp` (288 dp, igual à tela do Android), sempre no amarelo; portal, anel 3D e abertura preta foram recusados. Teste: `tests/visual.js`.
- **Zeca 3D (versão 48, é o que vale; substitui o desenho da 44 e da 46):** o boneco vem do modelo que a pessoa criou. Começa bebê com corpo; idades `bebe`, `crianca`, `jovem`, `forte`, `gordo` em `zeca3d/*.glb` (`FOGO.fase` escolhe). `figura.js` desenha: um só WebGL (`FOGO.P`) copia o quadro para o canvas de cada lugar. `fogo.js` decide o que ele faz: `FAZ_GRUPO`, `FAZ_ID`, `REPOUSO`; número do gesto em `CP`, movimento em `CLIPE`, versão sentada em `SENTADO`, rosto em `ROSTO3`. Em Hoje ele fica sentado com as mãos na frente (escolha da pessoa). Comida e água vão na mão de verdade (`Figura.come`). O 3D só acorda depois que a tela apareceu (`FOGO.acorda`); até lá fica a última foto dele (`FOGO.poster`). `FOGO.refaz` monta de novo se o Android tirar o 3D; `folgaDele` diminui os quadros em celular fraco. Não use `burpee`, `mortal` nem `dorme` deitado parado: encostam no corpo. Mudou o boneco: refaça o motor e os modelos na skill `fabrica-de-personagens` (`tudo.sh`), copie para `zeca3d/` e `vendor/boneco3d.min.js`, e refaça as imagens com `web/arte.js` + `icones.py` (abertura, ícones, topo), `web/looks.js` (widget e avisos) e `web/poster.js`. Meça a abertura com `abertura.js`: tem de ficar igual à anterior. Teste: `tests/fogo.js`.
- **Mascotes adultos em 2D (versão 68, é o que vale; o 3D da 48 está desligado):** a pessoa achou os bonecos infantis e pediu adultos, rústicos, com roupa e atitude de academia. Desenho em `zeca_rigs.js` (corpo por espécie em `BICHO`), movimento em `zeca_motor.js`, `zeca_cenas.js` e `zeca_elenco.js`, cores em `zeca_duo.js`. Braço nunca faz círculo na frente do peito. Fases: Novato, Focado, Atleta, Monstro (1,65 m a 1,93 m), nunca bebê. Imagem para fora: `ZECA_DUO.foto` e `petSnap`. Mudou o desenho: `node .claude/skills/cyberchomp/scripts/arte.js` refaz ícone, abertura, widgets e cartões.
- Bancos: o que cada campo quer dizer está nos tipos do pacote `pluggy-sdk` (npm). `balance` de cartão é o limite usado, não a fatura; a fatura sai de `faturaDe`. Cofrinho vem em `bankData.reservedBalances`, fora do saldo. Campo novo a ler: suba o `lv` do banco em `sincroniza`, para ler tudo de novo uma vez.
- `ajudante/` + `build-ajudante.sh`: app separado Zeca Avisos, que lê os avisos dos bancos. Fica fora do app principal porque o Android no Brasil bloqueia a instalação de quem pede essa permissão.
- Todos os arquivos dividem os mesmos nomes. Antes de testar um arquivo novo: `node .claude/skills/cyberchomp/scripts/nomes.js novo.js`.
- Avisos: frases em `AVISOS`; o celular guarda quando cada um apareceu e foi tocado (`Android.avisos()`) e `avisoHora` acerta o horário. Imagem para fora do app sai de `petSnap`, com `pose`, `traje` e `cara`.
- Nomes que não mudam, senão a pessoa perde dados ou a atualização falha: repositório `Dieta`, pacote `app.dieta`, a entrada `Main` no manifesto e os bancos `cyberchomp` do navegador.
- Dados da pessoa ficam só no celular. Nunca mude o formato sem ler também o antigo.

## Ferramentas

Em `scripts/`, ao lado deste arquivo. Rode da raiz do repositório:

| Para | Comando |
|---|---|
| Preparar máquina nova | `sh .claude/skills/cyberchomp/scripts/preparar.sh PASTA CHAVE` |
| Todos os testes | `sh .claude/skills/cyberchomp/scripts/testar.sh` |
| Fotos das telas | `node .claude/skills/cyberchomp/scripts/telas.js PASTA hoje,musc,hist,meta,passos,sono,claro` |
| Tempo de abertura | `node .claude/skills/cyberchomp/scripts/abertura.js antigo.html app.html` |
| Conferir o que está no ar | `sh .claude/skills/cyberchomp/scripts/publicado.sh` |

`PASTA` fica fora do repositório.

- **Musculação de cada um (versão 73):** `montador.js` pergunta foco, nível, lugar, dias e horário na primeira visita; `data.treino.meu.plans` troca o conteúdo de `PLANS` (`aplica`). Exercício sugerido entra em `LISTA`, por lugar. Teste: `tests/montador.js`.
- **Capa do app (versão 83, pedido da pessoa):** o Caramelo fazendo careta, com fome e dormindo (`mascote/icone/icone.js` e `monta.py`). Substitui o Z de barras da versão 73.

- **Cozinha e receitas sem fim (versão 80):** a aba se chama Cozinha (a pessoa não quer mais "Recipy"; por dentro o arquivo, `RECIPY` e as chaves `zeca_recipy_*` ficam, para não perder dados). `receitas_infinitas.js` monta mais de 53 mil receitas por família (`FAM`); o código `g.familia.escolhas` é guardado em favoritas e cardápio: nunca renomeie o `k` de uma opção. Toda receita precisa de foto: opção nova pede peça nova em `mascote/pratos/camadas.py` (`python camadas.py PASTA id`, depois `--junta PASTA camadas_fotos.js`). `<foto-prato>` em `fotos.js` empilha as peças. Mudou a conta: acerte `TOTAL`. Teste: `tests/infinitas.js`.

- **Revisão geral (versão 81):** `tests/perfeito.js` passa por todas as abas procurando número com ponto, "dia(s)", palavra partida (320 e 360 px) e texto quebrado. Use `nDe(n,"dia")`, `kmTxt(m)`, `stepKcal(n)`, `kgText` e `pt` nos textos novos, e `form(título, [], fn, "Apagar")` para confirmar com o verbo certo. O mascote só come ou bebe quando algo foi registrado (`petEats`, `petDrinks` em `zeca_palco.js`), nunca no toque do botão. Os testes olham o mascote de agora por `ZECA_DUO.palcos`; `#zeca .pet` é o boneco antigo, escondido. Nos testes que reabrem o app, chame `context.storageState()` antes de recarregar: sob carga o navegador de teste perde o `localStorage`, até em página vazia.

- **Treino por músculo e treino finalizado (versão 82):** `montador.js` monta um músculo por dia com 5 exercícios (`DIV`, `COMFOCO`, `SEMPESO`: cada letra é um exercício), a pedido da pessoa; só tira exercício quando passa do tempo escolhido. Treino já feito no dia vira o cartão `.comeca.feito` ("Treino de segunda finalizado", `feitoBtn` em `treino.js`), na aba Treino e em Hoje. Com todas as séries marcadas, `pista.js` finaliza sozinho em 5 minutos. Testes: `tests/montador.js` e `tests/finalizado.js`.

- **Fotos de comida (versão 83):** a pessoa achou feias as fotos montadas em camadas; agora são fotos reais. `mascote/fotos/monta.py` recorta e escreve `comida_fotos.js` (cada linha: código, tipos de prato, o que aparece, recorte); `foto_certa.js` escolhe a mais parecida com a receita. Foto nova: licença livre para uso no app, uma linha na tabela e olhar a folha antes de publicar. Cada uma pesa uns 25 KB, então a mesma foto serve a muitas receitas. `mascote/pratos/` ficou só como histórico.

- **Widgets (versão 83):** a cara e o fundo vêm de `Fome.java` (`de`, `agua`, `fogo`, `treino`) e `Humor.java`; `Humor.marca` agenda o próximo desenho com `Fome.muda`, porque o Android sozinho demorava e o Caramelo não ficava triste na hora. Todo widget novo entra em `Widget.refresh`. Para ver: `node mascote/widgets/previa.js FOLHA.png`; `--previas` refaz as imagens da lista do celular.

- **Barras e abertura (versão 83):** `barras.js` manda `Android.barras(cima, baixo)`: em cima a cor do céu do Caramelo, embaixo a da página. `voltaInicio()` leva para Hoje quando a pessoa toca no ícone ou volta depois de 5 minutos, menos com treino, corrida ou tela aberta. Teste: `tests/abertura.js`.

- **Comida sem áudio (versão 84, pedido da pessoa):** comida entra só por escrito, foto ou print; não ponha microfone de comida de volta em tela, widget, atalho ou painel rápido. `escreve.js`: `escreveComi()` abre o campo com teclado e `fotoDoTem` monta a janta pela foto. A voz ficou só em gastos, carga do treino, diário e conversa. Teste: `tests/escrito.js`. A pessoa também pediu para não usar mais o Adobe.

- **Tabela nutricional e fotos (versão 86, pedido da pessoa):** `rotulo.js`: `rotuloFoto()` escolhe câmera ou galeria, `rotuloDe(arquivo)` lê (IA com chave; sem chave, `leRotulo` no celular) e `rotuloBox(r)` pergunta tudo, unidades, porções ou peso. Sem o peso do pacote, pergunta; nunca inventa. `leRotulo` confere a coluna de 100 g pela proporção entre as colunas. No Android, `Android.imagem(tamanho)` abre HEIC e foto enorme; sem essa função (APK até 85), `#file` fica sem `multiple`, porque algumas galerias devolvem a foto única só no ClipData. Teste: `tests/rotulo.js`.
- **Comida contada (versão 85, pedido da pessoa):** ovo, pão, fruta, fatia e afins aparecem por unidade ("2 ovos · 100 g"); o registro continua guardado em gramas. `unidades.js`: `undDe(nome)` diz quanto pesa um e como se chama (lista `CONTA`), `qtdTxt` escreve e `contaUn` é o − 2 + ovos. Tela nova que mostra ou pede peso usa essas três. Quem pesou (150 g de frango) continua vendo gramas. Teste: `tests/unidades.js`.

## Lançar uma versão

**Toda atualização chega por dentro do app** (pedido da pessoa, versão 73): `atualiza.js` mostra em Ajustes "Tem nova versão disponível" com o botão **Atualizar**, no Android e no navegador, lendo `versao.json` (número e `NEWS`, feitos pelo `build.py`). Nunca troque a versão sem o toque. No navegador a página vem do GitHub Pages; se a nova não abrir, `#rumo` no `index.html` volta para a anterior. Só o que mexe em `android/` ainda pede APK: avise. Testes: `tests/atualiza.js` e `tests/iphone.js`.

1. Suba `VERSAO` e o texto "Versão N" no `index.html`; troque `NEWS` no `mais.js` por até 5 linhas do que mudou, em linguagem comum.
2. Se mudou `android/`, suba também `versionCode` e `versionName` no `AndroidManifest.xml`.
3. Mudança de comportamento pede teste novo. Teste antigo que falha: descubra se foi o app ou a expectativa que mudou, e nunca apague o teste só para passar.
4. Procure segredo ou dado pessoal no que vai subir: o repositório é público.
5. `export _JAVA_OPTIONS=; ./release.sh PASTA/android34.jar CHAVE PASTA/app.apk "Versão N: resumo"`. Ele testa, assina, faz o commit com tudo que estiver na pasta e publica na `main`; olhe o `git status` antes.
6. Rode `publicado.sh`. Só diga que está no ar depois que ele passar.

### A chave de assinatura

O celular só aceita atualização assinada com a chave original. Ela não fica no repositório: a pessoa recebeu o arquivo `chave-nova-do-zeca-GUARDAR.keystore` (criado na versão 67, a pedido dela, porque a chave antiga se perdeu; a antiga não serve mais). Em conversa nova, faça o trabalho e os testes e peça que ela anexe esse arquivo na hora de publicar. Nunca gere outra chave: o app instalado recusaria tudo dali em diante. O arquivo não entra em commit.

## Segurança

- A chave do Gemini fica só no celular. Não peça na conversa nem grave em arquivo.
- Áudio do microfone não é salvo nem enviado pelo app.
- Nada de nome, e-mail, peso, rotina ou outro dado da pessoa em código, teste, commit ou print de exemplo.

## A resposta

Em português, curta, sem termo técnico. Diga: o que mudou, o que ela precisa fazer (quase sempre só tocar em **Atualizar app**), o que não foi testado em celular de verdade e o que ainda tem limite. Se mandar APK: instalar por cima, sem desinstalar, senão os dados somem.
