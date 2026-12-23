#!/bin/sh
# Prepara uma máquina nova para montar o APK: sh preparar.sh PASTA_DE_TRABALHO CHAVE.keystore
set -e
R=$(cd "$(dirname "$0")/../../../.." && pwd); D=$1; KEY=$2; mkdir -p "$D"
for c in aapt apksigner zipalign dalvik-exchange javac openssl; do command -v $c >/dev/null || falta=1; done
[ -z "$falta" ] || { apt-get update -qq; DEBIAN_FRONTEND=noninteractive apt-get install -y -qq aapt apksigner zipalign dalvik-exchange default-jdk-headless openssl; } >"$D/apt.log" 2>&1
[ -s "$D/android34.jar" ] || curl -fsSL -m 200 -o "$D/android34.jar" https://raw.githubusercontent.com/Sable/android-platforms/master/android-34/android.jar
# a chave tem de ser a mesma que o app instalado conhece; com outra, o celular recusa a atualização
a=$(openssl pkcs12 -in "$KEY" -nocerts -nodes -passin pass:android 2>/dev/null | openssl pkey -pubout -outform DER 2>/dev/null | base64 -w0)
[ -n "$a" ] || { echo "PARE: não consegui abrir a chave $KEY"; exit 1; }
tr -d '\n "+' < "$R/android/src/app/dieta/Safe.java" | grep -qF "$(printf %s "$a" | tr -d '+')" || { echo "PARE: esta não é a chave do app"; exit 1; }
echo "pronto: $D/android34.jar e a chave certa"
