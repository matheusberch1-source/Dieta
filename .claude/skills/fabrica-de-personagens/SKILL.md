---
name: fabrica-de-personagens
description: Cria personagem 3D animado do zero a partir de fotos, print ou descrição (mascote, bicho, gente), com esqueleto, rosto vivo, várias idades e movimentos prontos, leve para celular e sem internet. Usar sempre que o pedido for criar, refazer, melhorar ou animar um personagem ou mascote.
---

# Fábrica de personagens

Junta o melhor de 20 repositórios num caminho só: **foto → escultura → esqueleto → movimentos → rosto → vídeo para aprovar → app**.

## Caminho
1. Olhar as fotos (frente, lado, costas) e anotar medidas em "cabeças".
2. `sh prepara.sh /pasta` baixa tudo e arma a oficina (uns 2 minutos).
3. Copiar `fab/zeca.py` como receita e trocar formas, cores e fases (`FASES`). O corpo é feito de formas que se fundem (`fab/barro.py`); cada forma tem um osso, e o peso da pele sai dela.
4. `sh tudo.sh "bebe jovem"` gera `out/*.m.glb` (cerca de 225 KB cada) e `out/movs.*`.
5. `node web/v2.js out/bebe.m.glb out/x.png '[["parado",0.5,"normal"]]'` tira fotos. Olhar SEMPRE de frente, lado e costas, e em pose.
6. `node web/valida.mjs out/*.m.glb` confere os arquivos. `node web/filme.js A` grava quadros; `ffmpeg` junta.
7. Mostrar foto e vídeo e só trocar no app depois do sim.

## Peças
- `fab/barro.py` fusão de formas, malha, tubo. `fab/glb.py` grava com esqueleto. `web/enxuga.mjs` deixa leve.
- `web/movs.mjs` traduz movimento pronto para o nosso esqueleto (`m:` Mesh2Motion, `k:` KayKit, `f:` feito à mão em `FEITOS`). `lista.json` diz quais entram.
- `web/boneco.js` dá vida: mistura de movimentos, chão certo, mão que não entra na barriga, braço que alcança a boca, mola de orelha e rabo, chama, olhos, boca com dentes e língua, coisas para a mão.

## Aprendido
- Boca é geometria com máscara: nunca pintar no rosto. Olho achata ao fechar.
- Coisa na mão vive no mundo do boneco e segue a mão; não prender no osso quando for para a boca.
- Braço curto estica até 1,6 vez para alcançar; ninguém percebe.
- Sentar: bumbum no chão primeiro, depois pés, depois mãos.
- Osso de orelha, barriga e rabo com atraso (filtro por osso) tira o tranco dos movimentos prontos; velocidade por peso (`PESO`) dá idade.
- Barriga com osso próprio (`panca`) balança; braço preso entre cabeça e barriga abre de lado devagar.
- O que é medido na malha (sobrancelha, dentes) usa a posição de repouso, nunca a pose atual.
- Dois modelos dividem o mesmo programa de cor: medida própria de cada um vai em uniform, não escrita dentro do shader.
- Material com luz de ambiente demora a compilar: abra a tela antes, com uma foto no lugar.
- `web/lote.sh` mede o que atravessa o corpo em todas as idades; `web/tab.py` resume.
- Pele por baixo do rosto claro precisa ser empurrada para dentro, senão aparecem pontinhos.

## Os 20
**Trabalhando aqui:** three.js (MIT) · Mesh2Motion (movimentos CC0) · KayKit Adventurers (movimentos CC0) · meshoptimizer (MIT) · glTF-Transform (MIT) · glTF-Validator (Apache 2) · scikit-image (BSD) · esbuild (MIT) · fogleman/sdf (MIT, técnica de fundir formas).
**De reserva, conferidos:** pixiv/three-vrm (molas de cabelo) · closed-chain-ik-js · retargeting-threejs · three-mesh-bvh · manifold · trimesh · xatlas (textura) · theatre (linha do tempo).
**Só com placa de vídeo forte** (não rodam na sessão na nuvem): TRELLIS (foto vira 3D) · TripoSR (foto vira 3D) · UniRig (esqueleto automático).
Fora por licença: libigl-python (GPL).
