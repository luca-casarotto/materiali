# Del Curto et al. (2015) – pagine del libro assenti nella scansione

Fonte: `mappa-pagine.csv`, generato da `strumenti/mappa-pagine.js` leggendo il numero di pagina nell'intestazione OCR di ciascuna delle 429 pagine del PDF.

## Corpo del libro (numerazione araba, pp. 1–423)

Mancano **10 pagine**, tutte pari e tutte subito prima dell'apertura di un capitolo. Probabilmente sono pagine bianche o illustrate di fine capitolo che la scansione ha saltato. Non è verificabile, perché le pagine non ci sono.

| Pagina libro mancante | Si trova tra (PDF) | Capitolo che si apre dopo |
|---|---|---|
| 24 | PDF 38 (p. 23) e PDF 39 (p. 25) | Cap. 3 |
| 154 | PDF 167 (p. 153) e PDF 168 (p. 155) | Cap. 7 |
| 170 | PDF 182 (p. 169) e PDF 183 (p. 171) | Cap. 8 |
| 190 | PDF 201 (p. 189) e PDF 202 (p. 191) | Cap. 9 |
| 206 | PDF 216 (p. 205) e PDF 217 (p. 207) | Cap. 10 |
| 224 | PDF 233 (p. 223) e PDF 234 (p. 225) | Cap. 11 |
| 238 | PDF 246 (p. 237) e PDF 247 (p. 239) | Cap. 12 |
| 316 | PDF 323 (p. 315) e PDF 324 (p. 317) | Cap. 15 |
| 326 | PDF 332 (p. 325) e PDF 333 (p. 327) | Cap. 16 |
| 340 | PDF 345 (p. 339) e PDF 346 (p. 341) | Cap. 17 |

Le pagine di apertura dei capitoli non hanno un numero stampato. Il loro numero viene dal Sommario (pp. V–XV, PDF 1–11, controllato sull'immagine) e dal titolo "Capitolo N" letto in testa alla pagina (metodo `sommario` nel CSV). Le altre pagine senza numero sono `inferita`: stanno tra due pagine con lo stesso scarto PDF–libro.

Lo scarto PDF − libro scende da 15 (cap. 1) a 5 (dal cap. 17 alla fine): così si conferma che p. 420 del libro = PDF 425.

## Parti iniziali (numerazione romana)

- Mancano copertina, frontespizio e pagine I–IV: **la scansione non ha il frontespizio**. PDF 1 è la prima pagina del Sommario (p. V).
- PDF 2–11 = pp. VI–XV (Sommario). PDF 12–14 ("Realtà aumentata", "Tipologia di contenuto", "Prefazione") non hanno un numero leggibile. PDF 15 = p. XX: le pp. XVI–XIX sono in parte assenti o senza numero.
- Il colophon è a PDF 429 (pagina non numerata): "© 2015, 2008 C.E.A.", seconda edizione settembre 2015.
