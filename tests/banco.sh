#!/bin/sh
# Leitura dos bancos contra um serviço de mentira e avisos de compra: sh tests/banco.sh
set -e
cd "$(dirname "$0")/.."
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
J=android/src/app/dieta
javac -encoding UTF-8 -d "$W" $J/Bank.java $J/Spend.java tests/BankTest.java
java -Dstdout.encoding=UTF-8 -Dhttp.nonProxyHosts=127.0.0.1 -cp "$W" app.dieta.BankTest
