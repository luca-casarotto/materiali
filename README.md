# materiali
Materiali per il design

**Sito:** https://luca-casarotto.github.io/materiali/

Sito statico in italiano con una scheda per ciascuno dei 112 materiali descritti in C. Lefteri, *Materials for design* (Laurence King, 2014), affiancati dai dati di B. Del Curto, C. Marano, M.P. Pedeferri (a cura di), *Materiali per il design: Introduzione ai materiali e alle loro proprietà*, 2ª ed. (CEA, 2015). In tutto 140 pagine: schede, famiglie di materiali, approfondimenti, glossario, indice e comparatore. È pensato per gli studenti del corso di laurea triennale in Design (L-4). Fa coppia con il sito [Processi per il design](https://luca-casarotto.github.io/processi/).

Ogni valore riporta libro e pagina da cui viene; quando un dato manca è scritto «n.d.», e quando i due libri non concordano compaiono entrambi i valori, ciascuno con la sua fonte. I prezzi in sterline sono convertiti in euro. Gli schemi sono disegni 2D originali in SVG.

## Com'è organizzato il repository

| Dove | Cosa |
|---|---|
| radice (`index.html`, `*.html`, `assets/`) | il sito pubblicato da GitHub Pages |
| `sorgenti/dati/<slug>.json` | testi e valori di ciascuna pagina, con le fonti |
| `sorgenti/dati/manifest.json`, `config.json` | elenco delle pagine e impostazioni (cambio £/€, collegamenti) |
| `sorgenti/modelli/` | template delle pagine, schemi SVG, stile |
| `sorgenti/strumenti/` | strumenti di controllo sulle fonti; i generatori `genera-gruppo*.js` sono storici (vedi sotto) |
| `sorgenti/relazioni/` | relazioni materiali–processi verificate e copia locale dei dati del sito Processi |
| `sorgenti/confronto/` | comparatore (`confronto.html`): classificazione dei valori, regole dei grafici, modulo comune ai due siti |
| `.github/workflows/controlli.yml` | controlli automatici a ogni push: build e confronto tra sorgenti e sito pubblicato (solo lettura) |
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

**I file JSON in `sorgenti/dati/` sono la fonte autorevole.** I generatori `strumenti/genera-gruppo*.js` sono serviti a crearli la prima volta; da allora i JSON sono stati corretti a mano, quindi i generatori **non vanno rieseguiti**: sovrascriverebbero le correzioni.

Gli strumenti di controllo sulle fonti (`strumenti/verifica-*.js`, `cerca.js`, `leggi-delcurto.sh`) hanno bisogno del testo dei libri in `sorgenti/fonti/`, che c'è solo sul computer dell'autore.

## Comparatore

`confronto.html` mette a confronto da 2 a 4 materiali. I valori restano quelli delle fonti, con libro e pagina; il tipo di dato (puntuale, intervallo, «circa», limite, qualitativo) è indicato, e il grafico in stile Ashby usa solo valori numerici convertiti in modo esatto. I valori esclusi dai grafici sono elencati, con il motivo, in `sorgenti/confronto/regole-grafici.json`. La scelta resta nel browser (`localStorage`, chiave `materiali-comparison`) e nell'indirizzo della pagina. Nessun dato esce dal browser.

## Accessibilità e prestazioni: che cosa è stato verificato

Verifiche del dicembre 2026, in locale con Chrome headless: axe-core 4.14.1 a 375, 768, 1280 e 1440 px, Lighthouse 13.7.0 (mediana di 5 misure) su un campione di 6 pagine più il comparatore, prove a mano con la tastiera e stampa A4 in PDF. Non sono stati fatti test con lettori di schermo. I risultati sono nel rapporto finale della fase E.

## Crediti

A cura di prof. Luca Casarotto.
