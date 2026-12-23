#!/bin/sh
# uso: ./build-apk.sh android.jar chave.keystore saida.apk   (pacotes: aapt dalvik-exchange zipalign apksigner)
set -e
JAR=$1; KEY=$2; OUT=$3; W=$(mktemp -d)
mkdir -p "$W/obj" "$W/bin" "$W/assets" "$W/gen"
python3 -I build.py && cp app.html "$W/assets/"
openssl pkcs12 -in "$KEY" -nocerts -nodes -passin pass:android -out "$W/k.pem" 2>/dev/null
openssl dgst -sha256 -sign "$W/k.pem" -out app.html.sig app.html
rm "$W/k.pem"
aapt package -f -m -J "$W/gen" -M android/AndroidManifest.xml -S android/res -I "$JAR"
javac -nowarn --release 8 -cp "$JAR" -d "$W/obj" android/src/app/dieta/*.java "$W/gen/app/dieta/R.java"
dalvik-exchange --dex --min-sdk-version=24 --output="$W/bin/classes.dex" "$W/obj"
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$W/assets" -I "$JAR" -F "$W/bin/u.apk"
(cd "$W/bin" && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 "$W/bin/u.apk" "$W/bin/a.apk"
apksigner sign --ks "$KEY" --ks-pass pass:android --out "$OUT" "$W/bin/a.apk"
apksigner verify "$OUT"
