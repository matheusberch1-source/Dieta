#!/bin/sh
# uso: ./build-apk.sh android.jar chave.keystore saida.apk   (BT = pasta do build-tools 35.0.0 do Android SDK; não use o d8 do 34)
set -e
BT=${BT:-$ANDROID_HOME/build-tools/35.0.0}; PATH=$BT:$PATH
JAR=$1; KEY=$2; OUT=$3; W=$(mktemp -d)
mkdir -p "$W/obj" "$W/bin" "$W/assets" "$W/gen"
python3 -I build.py && cp app.html "$W/assets/"
openssl pkcs12 -in "$KEY" -nocerts -nodes -passin pass:android -out "$W/k.pem" 2>/dev/null
openssl dgst -sha256 -sign "$W/k.pem" -out app.html.sig app.html
rm "$W/k.pem"
aapt package -f -m -J "$W/gen" -M android/AndroidManifest.xml -S android/res -I "$JAR"
javac -nowarn --release 8 -cp "$JAR" -d "$W/obj" android/src/app/dieta/*.java "$W/gen/app/dieta/R.java"
(cd "$W/obj" && jar cf "$W/obj.jar" .)
d8 --release --min-api 24 --lib "$JAR" --output "$W/bin" "$W/obj.jar"
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$W/assets" -I "$JAR" -F "$W/bin/u.apk"
(cd "$W/bin" && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 "$W/bin/u.apk" "$W/bin/a.apk"
apksigner sign --ks "$KEY" --ks-pass pass:android --out "$OUT" "$W/bin/a.apk"
apksigner verify "$OUT"
