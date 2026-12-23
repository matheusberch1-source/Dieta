#!/bin/sh
# Testa, monta, assina e só então publica: ./release.sh android.jar chave.keystore saida.apk "mensagem"
set -e
sh .claude/skills/cyberchomp/scripts/testar.sh
./build-apk.sh "$1" "$2" "$3"
git add -A
git commit -qm "$4"
git push origin main
