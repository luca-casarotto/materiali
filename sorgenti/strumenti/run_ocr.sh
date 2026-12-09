#!/bin/bash
F="/Users/luca_mec/Drive/DOWNLOADS/Materiali per il design. Introduzione ai materiali e alle loro proprietà (Barbara Del Curto, Claudia Marano etc.).pdf"
# Uso: OCR=<binario compilato da ocr.swift> strumenti/run_ocr.sh <pdf_inizio> <pdf_fine>
# Nota: tesseract non era installato; si usa il motore OCR nativo di macOS (Vision) tramite ocr.swift.
S=${SCRATCH:-/tmp/ocr-delcurto}; mkdir -p $S/img
OUT="$(cd "$(dirname "$0")/.." && pwd)/fonti/delcurto"
start=$1; end=$2
for ((a=start; a<=end; a+=10)); do
  b=$((a+9)); [ $b -gt $end ] && b=$end
  pdftoppm -r 200 -f $a -l $b -png "$F" $S/img/p
  for ((p=a; p<=b; p++)); do
    n=$(printf "%03d" $p)
    $OCR $S/img/p-$n.png > $OUT/p$n.txt 2>/dev/null
  done
done
