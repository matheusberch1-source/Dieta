#!/bin/sh
# App ajudante opcional (lê os avisos de banco). uso: ./build-ajudante.sh android.jar chave.keystore saida.apk
set -e
JAR=$1; KEY=$2; OUT=$3; W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
mkdir -p "$W/obj" "$W/gen"
aapt package -f -m -J "$W/gen" -M ajudante/AndroidManifest.xml -S ajudante/res -I "$JAR"
javac -nowarn --release 8 -cp "$JAR" -d "$W/obj" ajudante/src/app/dieta/avisos/*.java "$W/gen/app/dieta/avisos/R.java"
dalvik-exchange --dex --min-sdk-version=24 --output="$W/classes.dex" "$W/obj"
aapt package -f -M ajudante/AndroidManifest.xml -S ajudante/res -I "$JAR" -F "$W/u.apk"
(cd "$W" && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 "$W/u.apk" "$W/a.apk"
apksigner sign --ks "$KEY" --ks-pass pass:android --out "$OUT" "$W/a.apk"
apksigner verify "$OUT"
