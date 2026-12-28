# Zeca

Publicar uma atualização: `./release.sh` (roda os testes, assina `app.html` e envia). A chave de assinatura nunca entra no repositório.

Contador de dieta: calorias, proteína e água. `index.html` usa os dados de `taco.json`.

Dados de alimentos: Tabela TACO (NEPA/UNICAMP), via https://github.com/marcelosanto/tabela_taco


Exercícios e fotos: free-exercise-db (https://github.com/yuhonas/free-exercise-db), domínio público.

O APK é compilado com o android.jar da API 30 (https://github.com/Sable/android-platforms).

Animações: [Google Noto Animated Emoji](https://googlefonts.github.io/noto-emoji-animation/) (CC BY 4.0). Player: [lottie-web](https://github.com/airbnb/lottie-web) (MIT).

Mapa do corpo: [react-body-highlighter](https://github.com/giavinh79/react-body-highlighter) (MIT). O APK é compilado com o android.jar do Android 14 (API 34), necessário para o Health Connect.

Visual: ícones [Phosphor](https://github.com/phosphor-icons/core) (MIT), fonte [Nunito](https://github.com/googlefonts/nunito) (OFL-1.1, via Fontsource), cores geradas com [material-color-utilities](https://github.com/material-foundation/material-color-utilities) (Apache-2.0). A logo é uma adaptação do macaco do [Noto Animated Emoji](https://googlefonts.github.io/noto-emoji-animation/) (CC BY 4.0), com novas cores, topete e sorriso de banana.

Movimentos do Zeca: desenho do Noto Emoji separado em peças, com curvas de [animate.css](https://github.com/animate-css/animate.css) 3.7.2 (MIT, `vendor/animate-css-LICENSE`). Clima: [Open-Meteo](https://open-meteo.com) (CC BY 4.0).

Pacote de figurinhas: contrato do exemplo oficial [WhatsApp/stickers](https://github.com/WhatsApp/stickers) (BSD).

Roupas do Zeca: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT). Cronômetro e chave dos trajes: também Fluent Emoji (MIT). Chefões: Noto Animated Emoji (CC BY 4.0). Ideias inspiradas em OpenNutriTracker, wger, FoodYou e SparkyFitness (nenhum código copiado).

Sons e vozes do Zeca: motor de síntese e efeitos do [plinkfx](https://github.com/maximilianfeix/plinkfx) (motor MIT, efeitos CC0, `vendor/plinkfx-LICENSE`).

Busca de alimentos tolerante a erros: [uFuzzy](https://github.com/leeoniya/uFuzzy) (MIT, `vendor/ufuzzy-LICENSE`). Percurso da corrida: [simplify-js](https://github.com/mourner/simplify-js) (BSD-2-Clause, `vendor/simplify-LICENSE`). A curva dos movimentos segue a ideia do curveMonotoneX do [d3-shape](https://github.com/d3/d3-shape) (ISC) e a suavização do GPS usa um filtro de Kalman, na linha do [kalmanjs](https://github.com/wouterbulten/kalmanjs) (MIT); os dois foram escritos aqui, sem código copiado.

Sem internet: `offline/leitor.bin` junta [tesseract.js](https://github.com/naptha/tesseract.js), [tesseract.js-core](https://github.com/naptha/tesseract.js-core) e o português do [tessdata_fast](https://github.com/tesseract-ocr/tessdata_fast) (Apache-2.0, `vendor/tesseract-LICENSE`); `offline/fotos.bin` são as fotos do free-exercise-db. O app baixa os dois e só aceita se o SHA-256 for o que está no `app.html` assinado. Para refazer: `offline.py`.

Nomes e instruções dos exercícios em português: [exercicios-bd-ptbr](https://github.com/joao-gugel/exercicios-bd-ptbr) (CC0), com ajustes. Medidas caseiras e pratos de `cardapio.js`: valores médios escritos aqui, com a TACO como base quando o alimento existe nela.

Voz do Zeca: gravações de macacos de Jordan Irwin (CC0) e de Frédéric Berthommier (MIT), tratadas por `vozes.py`; passos, pousos e batidas na madeira: [Kenney Impact Sounds](https://kenney.nl/assets/impact-sounds) (CC0); origem e licença de cada arquivo em `vozes/`. Sons próprios de cada mascote (rugido, água, coroa e outros): gravações CC0 ou de domínio público, listadas em `vozes/bichos/LICENCAS.md` e montadas por `vozes/bichos.py`.

Finanças: leitura dos bancos pelo [Meu Pluggy](https://www.pluggy.ai/meu-pluggy), só consulta, com a chave de cada pessoa guardada no próprio celular. O caminho foi estudado em [pluggy-mcp-server](https://github.com/brunopedrazza/pluggy-mcp-server), [simplefinance-app](https://github.com/hadagalberto/simplefinance-app) e [open-finance-plugin-mcp](https://github.com/Moreti2002/open-finance-plugin-mcp) (MIT). Moeda, saco de dinheiro e ábaco: Fluent Emoji (MIT). `ajudante/` é o app opcional Zeca Avisos, que lê só os avisos dos apps de banco.

Ordem dos exercícios: [SortableJS](https://github.com/SortableJS/Sortable) (MIT, `vendor/sortable-LICENSE`). Lanches das redes (`mesa.js`): valores aproximados reunidos de cadastros públicos do [FatSecret Brasil](https://www.fatsecret.com.br); não são tabelas oficiais das lojas. Passos, sono, repetições e subidas são calculados no próprio celular, por código escrito aqui.

Comparação de trajetos da corrida (Fréchet) adaptada de [curve-matcher](https://github.com/chanind/curve-matcher) (MIT).

Zeca 3D (versão 48): modelo, idades e rosto feitos aqui, na fábrica de personagens (`.claude/skills/fabrica-de-personagens`), a partir de um boneco criado pelo dono do app. Movimentos: [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) (animações CC0), [KayKit](https://github.com/KayKit-Game-Assets) (CC0) e poses próprias. Motor: [three.js](https://github.com/mrdoob/three.js) (MIT) e [meshoptimizer](https://github.com/zeux/meshoptimizer) (MIT), licenças em `vendor/boneco3d-LICENSE`. O macaco do Noto Emoji ficou no código só como apoio dos gestos.

Receitas sem fim (versão 80): combinações, medidas e preparo de `receitas_infinitas.js` e fotos em camadas (`mascote/pratos/camadas.py`, feitas no Blender) criadas aqui; calorias pela TACO.
