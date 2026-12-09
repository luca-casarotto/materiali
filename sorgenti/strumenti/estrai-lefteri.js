// Uso: node strumenti/estrai-lefteri.js SOTTOCATEGORIA [Titolo...]
// Per ogni voce Lefteri della sottocategoria stampa i riquadri "Key features", "Cost" e "Sources"
// letti per colonna dal testo del PDF (pagina libro = indice della pagina nel file, separatore \f).
'use strict';
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', 'fonti', 'lefteri');
const pagine = fs.readFileSync(path.join(R, 'lefteri.txt'), 'utf8').split('\f');
const voci = fs.readFileSync(path.join(R, 'indice-intestazioni.txt'), 'utf8').trim().split('\n').map(l => l.split('|'));
const filtro = (process.argv[2] || '').toUpperCase();
const TITOLI = /^(Key features|Cost|Sources|Typical applications|Derivatives|Sustainability|Production|Processing)/;

function riquadro(righe, i, col, max = 14) {
  const out = [];
  for (let k = i + 1; k < Math.min(righe.length, i + 1 + max); k++) {
    const r = righe[k];
    // testo che inizia vicino alla colonna del titolo
    let pezzo = r.slice(Math.max(0, col - 2));
    const m = pezzo.match(/^\s{0,3}(\S.*?)(\s{4,}|$)/);
    if (!m) { if (out.length && !r.trim()) { if (out[out.length - 1] === '') break; out.push(''); } continue; }
    if (TITOLI.test(m[1]) && out.length) break;
    out.push(m[1]);
  }
  return out.join(' / ').replace(/( \/ ){2,}/g, ' // ');
}

for (const [p, sc, titolo] of voci) {
  if (filtro && !sc.replace(/[^A-Z]/g, '').endsWith(filtro.replace(/[^A-Z]/g, ''))) continue;
  console.log(`\n### ${titolo} — pp. ${p}-${+p + 1} (${sc})`);
  for (const q of [+p, +p + 1]) {
    const righe = (pagine[q] || '').split('\n');
    righe.forEach((r, i) => {
      for (const t of ['Key features', 'Cost', 'Sources']) {
        const c = r.indexOf(t);
        if (c >= 0 && new RegExp('^\\s*' + t + '\\s*$').test(r.slice(c, c + t.length + 40).split(/\s{3,}/)[0] + ' ') ) {
          console.log(`  [p.${q}] ${t}: ${riquadro(righe, i, c)}`);
        }
      }
    });
  }
}
