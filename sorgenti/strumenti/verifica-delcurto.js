// Per ogni testo o tabella con fonte Del Curto: ogni numero deve comparire nell'OCR delle pagine citate.
'use strict';
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const mappa = new Map();
for (const l of fs.readFileSync(path.join(R, 'fonti/delcurto/mappa-pagine.csv'), 'utf8').trim().split('\n').slice(1)) {
  const [pdf, libro] = l.split(','); if (/^\d+$/.test(libro)) mappa.set(+libro, +pdf);
}
const ocr = spec => String(spec).split(',').flatMap(x => { const [a, b] = x.split('-').map(Number); const o = []; for (let i = a; i <= (b || a); i++) o.push(i); return o; })
  .map(p => { const f = path.join(R, 'fonti/delcurto', 'p' + String(mappa.get(p)).padStart(3, '0') + '.txt'); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; }).join(' ')
  .replace(/(\d)\s(?=\d{3}\b)/g, '$1').replace(/\./g, ',');
const numeri = s => (s.replace(/\{\{[^}]*\}\}/g, ' ').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, ' ').replace(/(\d) (?=\d{3}\b)/g, '$1').match(/\d+(?:,\d+)?/g) || []);
let ok = 0; const male = [];
for (const slug of process.argv.slice(2)) {
  const d = JSON.parse(fs.readFileSync(path.join(R, 'dati', slug + '.json'), 'utf8'));
  (function giro(x, via) {
    if (typeof x === 'string') {
      const cit = [...x.matchAll(/\{\{cv?:delcurto:([0-9,\- ]+)\}\}/g)].map(m => m[1]);
      if (!cit.length) return;
      const t = ocr(cit.join(','));
      for (const n of numeri(x)) { if (t.includes(n)) ok++; else male.push(`${slug} ${via}: «${n}» non trovato in p. ${cit.join(',')}`); }
    } else if (Array.isArray(x)) x.forEach((y, i) => giro(y, via + '[' + i + ']'));
    else if (x && typeof x === 'object') {
      if (x.fonte && x.fonte.libro === 'delcurto' && (x.righe || x.v !== undefined)) {
        const t = ocr(x.fonte.pagina);
        const valori = x.righe ? x.righe.flat() : [x.v];
        for (const s of valori) for (const n of numeri(String(s))) { if (t.includes(n)) ok++; else male.push(`${slug} ${via}: «${n}» (${s}) non trovato in p. ${x.fonte.pagina}`); }
      }
      for (const k of Object.keys(x)) if (k !== 'fonte') giro(x[k], via + '.' + k);
    }
  })(d, '');
}
console.log(`trovati ${ok}, non trovati ${male.length}`); male.forEach(m => console.log(' - ' + m));
