#!/bin/sh
# Confere o que o celular vai baixar, depois de publicar: sh publicado.sh
set -e
cd "$(dirname "$0")/../../../.."
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT; U=https://raw.githubusercontent.com/matheusberch1-source/Dieta
python3 -I - > "$W/p.der" <<'P'
import re,base64,sys
s=open('android/src/app/dieta/Safe.java',encoding='utf-8').read()
m=re.search(r'PUBLIC_KEY\s*=\s*((?:"[^"]*"\s*\+?\s*)+)',s).group(1)
sys.stdout.buffer.write(base64.b64decode(''.join(re.findall(r'"([^"]*)"',m))))
P
openssl pkey -pubin -inform DER -in "$W/p.der" -out "$W/p.pem"
for r in "$(git rev-parse HEAD)" main; do
  for f in app.html app.html.sig versao.json offline/leitor.bin offline/fotos.bin; do curl -fsS "$U/$r/$f" -o "$W/$(basename $f)"; cmp "$W/$(basename $f)" "$f"; done
  openssl dgst -sha256 -verify "$W/p.pem" -signature "$W/app.html.sig" "$W/app.html"; echo "$r $(cat "$W/versao.json")"
done
echo "no ar e igual ao daqui (main pode demorar até 5 minutos para virar)"
