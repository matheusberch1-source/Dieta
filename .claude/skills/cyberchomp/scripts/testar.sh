#!/bin/sh
# Monta e roda todos os testes ao mesmo tempo; mostra só o que falhou: sh testar.sh
cd "$(dirname "$0")/../../../.." || exit 1
python3 -I build.py || exit 1
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
r() { n=$1; shift; "$@" >"$T/$n" 2>&1; echo $? >"$T/$n.fim"; }
r gps sh tests/gps.sh &
r corpo sh tests/corpo.sh &
r banco sh tests/banco.sh &
for f in tests/*.js; do n=$(basename "$f" .js); if [ $n = mundo ]; then r mundo1 node "$f" 1 & r mundo2 node "$f" 2 & else r $n node "$f" & fi; done
wait; ruim=0
for f in "$T"/*.fim; do n=$(basename "$f" .fim); if [ "$(cat "$f")" = 0 ]; then echo "ok    $n ($(grep -c '^ok' "$T/$n"))"; else ruim=1; echo "FALHA $n"; grep -v '^ok' "$T/$n" | cut -c1-500 | head -12; fi; done
exit $ruim
