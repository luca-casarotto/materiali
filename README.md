# materiali
Materiali per il design

**Sito:** https://luca-casarotto.github.io/materiali/

Sito statico in italiano con una scheda per ciascuno dei 112 materiali descritti in C. Lefteri, *Materials for design* (Laurence King, 2014), affiancati dai dati di B. Del Curto, C. Marano, M.P. Pedeferri (a cura di), *Materiali per il design: Introduzione ai materiali e alle loro proprietà*, 2ª ed. (CEA, 2015). In tutto 139 pagine: schede, famiglie di materiali, approfondimenti, glossario e indice. È pensato per gli studenti del corso di laurea triennale in Design (L-4). Fa coppia con il sito [Processi per il design](https://luca-casarotto.github.io/processi/).

Ogni valore riporta libro e pagina da cui viene; quando un dato manca è scritto «n.d.», e quando i due libri non concordano compaiono entrambi i valori, ciascuno con la sua fonte. I prezzi in sterline sono convertiti in euro. Gli schemi sono disegni 2D originali in SVG.

## Com'è organizzato il repository

| Dove | Cosa |
|---|---|
| radice (`index.html`, `*.html`, `assets/`) | il sito pubblicato da GitHub Pages |
| `sorgenti/dati/<slug>.json` | testi e valori di ciascuna pagina, con le fonti |
| `sorgenti/dati/manifest.json`, `config.json` | elenco delle pagine e impostazioni (cambio £/€, collegamenti) |
| `sorgenti/modelli/` | template delle pagine, schemi SVG, stile |
| `sorgenti/strumenti/` | generatori dei JSON e strumenti di controllo sulle fonti |
| `sorgenti/build.js` | genera il sito e ne controlla fonti, pagine citate, collegamenti, prezzi, unità |
| `sorgenti/riepiloghi/` | resoconti delle fasi di lavoro |
| `sorgenti/piano.md` | piano del sito |
| `sorgenti/fonti/` | solo la mappa delle pagine del Del Curto: il testo trascritto dei libri non è nel repository |

Il sito funziona anche aprendo `index.html` direttamente dal disco, senza server.

## Modificare e ripubblicare

Serve solo Node.js, senza dipendenze.

```bash
cd sorgenti
node build.js
```

Il comando riscrive le pagine `*.html` e `assets/` nella radice del repository. Per pubblicare:

```bash
cd ..
git add -A && git commit -m "Aggiornamento" && git push
```

Gli strumenti di controllo sulle fonti (`strumenti/verifica-*.js`, `cerca.js`, `leggi-delcurto.sh`) hanno bisogno del testo dei libri in `sorgenti/fonti/`, che c'è solo sul computer dell'autore.

## Crediti

A cura di prof. Luca Casarotto.
