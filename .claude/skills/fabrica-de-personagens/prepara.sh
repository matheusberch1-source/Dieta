#!/bin/sh
# monta a oficina numa pasta de trabalho: sh prepara.sh /pasta
set -e; A=$(cd "$(dirname "$0")" && pwd); T=$1; mkdir -p "$T/repos" "$T/out"; cp -r "$A/fab" "$A/web" "$A/lista.json" "$A/monta.sh" "$A/tudo.sh" "$T/"; cd "$T"
c(){ [ -d "repos/$2" ] || GIT_LFS_SKIP_SMUDGE=1 git clone -q --depth 1 --filter=blob:limit=5m "https://github.com/$1" "repos/$2"; }
c Mesh2Motion/mesh2motion-app Mesh2Motion_mesh2motion-app & c KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0 KayKit-Game-Assets_KayKit-Character-Pack-Adventures-1.0 &
( python3 -m venv bl && bl/bin/pip install -q numpy scipy scikit-image pillow 2>&1 | grep -v notice || true ) &
( cd web && { [ -f package.json ] || npm init -y >/dev/null; } && npm i --silent three esbuild @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer gltf-validator ) & wait
node web/solta.mjs repos/Mesh2Motion_mesh2motion-app/static/assets/human/animations movs_m
