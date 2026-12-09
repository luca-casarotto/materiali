#!/bin/bash
# Uso: strumenti/leggi-delcurto.sh <pagina_libro> [<pagina_libro_fine>] -> stampa l'OCR delle pagine del libro
D="$(cd "$(dirname "$0")/.." && pwd)/fonti/delcurto"
a=$1; b=${2:-$1}
for ((p=a; p<=b; p++)); do
  pdf=$(awk -F, -v p=$p '$2==p{print $1}' $D/mappa-pagine.csv | head -1)
  [ -z "$pdf" ] && { echo "=== p. $p: assente"; continue; }
  echo "=== p. $p (PDF $pdf)"; cat $D/p$(printf %03d $pdf).txt
done
