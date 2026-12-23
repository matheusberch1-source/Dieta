#!/bin/sh
# Monta e roda todos os testes, dez por vez para o relógio dos testes não atrasar; mostra só o que falhou: sh testar.sh
cd "$(dirname "$0")/../../../.." || exit 1
python3 -I build.py || exit 1
export T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
{ for f in mundo:1 mundo:2 gps corpo banco; do echo $f; done; for f in tests/*.js; do n=$(basename "$f" .js); [ $n = mundo ] || echo $n; done; } | xargs -P 10 -I{} sh -c 'n={}; a=${n#*:}; b=${n%%:*}; if [ -f tests/$b.sh ]; then sh tests/$b.sh; elif [ "$a" != "$b" ]; then node tests/$b.js $a; else node tests/$b.js; fi >"$T/$n" 2>&1; echo $? >"$T/$n.fim"'
ruim=0
for f in "$T"/*.fim; do n=$(basename "$f" .fim); if [ "$(cat "$f")" = 0 ]; then echo "ok    $n ($(grep -c '^ok' "$T/$n"))"; else ruim=1; echo "FALHA $n"; grep -v '^ok' "$T/$n" | cut -c1-500 | head -12; fi; done
exit $ruim
