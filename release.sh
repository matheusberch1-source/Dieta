#!/bin/sh
# Testa, monta, assina e só então publica: ./release.sh android.jar chave.keystore saida.apk "mensagem"
set -e
python3 -I build.py
node tests/test.js & a=$!
node tests/mais.js & c=$!
node tests/vivo.js & d=$!
node tests/novo.js
wait $a
wait $c
wait $d
./build-apk.sh "$1" "$2" "$3"
git add -A
git commit -qm "$4"
git push origin main
