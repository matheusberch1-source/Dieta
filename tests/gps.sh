#!/bin/sh
# Simula corridas com o GPS tremendo e confere a distância do Track.java: sh tests/gps.sh
set -e
cd "$(dirname "$0")/.."
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
javac -encoding UTF-8 -d "$W" android/src/app/dieta/Track.java tests/TrackTest.java
java -cp "$W" app.dieta.TrackTest
javac -encoding UTF-8 -d "$W" android/src/app/dieta/Leve.java tests/LeveTest.java
java -cp "$W" app.dieta.LeveTest
