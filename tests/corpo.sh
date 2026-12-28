#!/bin/sh
# Simula passos, noites, séries e ladeiras: sh tests/corpo.sh
set -e
cd "$(dirname "$0")/.."
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
J=android/src/app/dieta
javac -encoding UTF-8 -d "$W" $J/Steps.java $J/Night.java $J/Reps.java $J/Climb.java $J/Stir.java $J/Cadence.java $J/Junta.java $J/Vez.java $J/Fome.java tests/BodyTest.java
java -Dstdout.encoding=UTF-8 -cp "$W" app.dieta.BodyTest "$@"
