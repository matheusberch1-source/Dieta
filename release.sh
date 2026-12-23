#!/bin/sh
# Testa, monta, assina e só então publica: ./release.sh android.jar chave.keystore saida.apk "mensagem"
set -e
python3 -I build.py
node tests/test.js & a=$!
node tests/mais.js & c=$!
node tests/vivo.js & d=$!
node tests/mundo.js 1 & e=$!
node tests/mundo.js 2 & f=$!
node tests/fome.js & g=$!
node tests/melhor.js & i=$!
sh tests/gps.sh & k=$!
node tests/offline.js & o=$!
node tests/livre.js & l=$!
node tests/jeito.js & j=$!
sh tests/corpo.sh & b=$!
sh tests/banco.sh & n=$!
node tests/financas.js & z=$!
node tests/cartao.js & y=$!
for t in tesouro ferro prato; do node tests/$t.js || exit 1; done & x=$!
for t in marmita vivaz corre evolui; do node tests/$t.js || exit 1; done & m=$!
for t in quadros prosa avisos; do node tests/$t.js || exit 1; done & q=$!
node tests/novo.js
wait $a
wait $c
wait $d
wait $e
wait $f
wait $g
wait $i
wait $k
wait $o
wait $l
wait $j
wait $b
wait $m
wait $q
wait $n
wait $z
wait $y
wait $x
./build-apk.sh "$1" "$2" "$3"
git add -A
git commit -qm "$4"
git push origin main
