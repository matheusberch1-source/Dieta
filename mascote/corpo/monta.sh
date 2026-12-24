#!/bin/sh
# Junta o corpo em um arquivo só: sh mascote/corpo/monta.sh CAMINHO_DO_ESBUILD
cd "$(dirname "$0")" && "$1" entra.js --bundle --minify --format=iife --global-name=CorpoZeca --outfile=../../vendor/corpo_zeca.min.js --log-level=warning
