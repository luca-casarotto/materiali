// Costruisce fonti/delcurto/mappa-pagine.csv (pagina PDF -> pagina libro)
// leggendo il numero nell'intestazione OCR di ogni pagina.
// metodo: "intestazione" = numero letto; "inferita" = pagina senza numero (aperture di capitolo,
// pagine illustrate), dedotta dalle pagine vicine; "romana" = pagine iniziali.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'fonti', 'delcurto');
const N = 429;
const rows = [];
for (let p = 1; p <= N; p++) {
  const f = path.join(dir, `p${String(p).padStart(3, '0')}.txt`);
  const txt = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const lines = txt.split('\n').map(s => s.trim()).filter(Boolean);
  const head = lines.slice(0, 4);
  const hasIsbn = head.some(l => /ISBN/.test(l));
  let num = null, roman = null, chap = '';
  for (const l of head) {
    if (/^\d{1,3}$/.test(l)) { num = +l; }
    else if (/^[IVXL]{1,6}$/.test(l)) { roman = l; }
    const m = l.match(/^(Capitolo \d+|Appendice|Indice analitico|Bibliografia)\s*[•·.]?\s*(.*)$/);
    if (m && !chap) chap = (m[1] + (m[2] ? ' - ' + m[2] : '')).trim();
  }
  rows.push({ p, num, roman, hasIsbn, chap, first: (lines[0] || '').slice(0, 60) });
}
// Controllo di coerenza: un numero letto e' accettato solo se compatibile con i vicini
// (stesso scarto PDF-libro della pagina letta precedente o successiva, o scarto che cresce
// per pagine mancanti nella scansione). Altrimenti viene marcato "da verificare".
const read = rows.filter(r => r.num !== null);
for (const r of rows) r.off = r.num !== null ? r.p - r.num : null;
// stima per pagine senza numero
for (const r of rows) {
  if (r.num !== null || r.roman) continue;
  const prev = [...rows].reverse().find(x => x.p < r.p && x.num !== null);
  const next = rows.find(x => x.p > r.p && x.num !== null);
  if (prev && next && prev.off === next.off) { r.inf = r.p - prev.off; }
  else if (prev && next) { r.inf = null; r.dubbio = `tra libro ${prev.num} (PDF ${prev.p}) e ${next.num} (PDF ${next.p})`; }
  else if (next && !prev) { r.inf = null; }
}
// segnala numeri letti incoerenti (scarto diverso da entrambi i vicini letti)
for (let i = 0; i < read.length; i++) {
  const r = read[i], a = read[i - 1], b = read[i + 1];
  const okA = a && r.off === a.off, okB = b && r.off === b.off;
  if (!okA && !okB) r.incoerente = true;
}
// Aperture di capitolo senza numero, comprese tra due pagine con scarto diverso:
// pagina libro presa dal Sommario (OCR di PDF 1-11) e controllata con il titolo
// "Capitolo N" in testa alla pagina.
const sommario = { 3: 25, 7: 155, 8: 171, 9: 191, 10: 207, 11: 225, 12: 239, 15: 317, 16: 327, 17: 341 };
sommario[1] = 1;
for (const r of rows) {
  if (r.num !== null || r.roman || r.inf) continue;
  const f = path.join(dir, `p${String(r.p).padStart(3, '0')}.txt`);
  const m = fs.readFileSync(f, 'utf8').match(/^Capitolo (\d+)/);
  if (m && sommario[+m[1]]) { r.inf = sommario[+m[1]]; r.daSommario = `apertura cap. ${m[1]} (Sommario)`; r.dubbio = null; }
}
let out = 'pagina_pdf,pagina_libro,metodo,nota\n';
for (const r of rows) {
  let lib = '', met = '', nota = '';
  if (r.num !== null) { lib = r.num; met = r.incoerente ? 'da_verificare' : 'intestazione'; }
  else if (r.roman) { lib = r.roman; met = 'romana'; }
  else if (r.inf && r.daSommario) { lib = r.inf; met = 'sommario'; nota = r.daSommario; }
  else if (r.inf) { lib = r.inf; met = 'inferita'; }
  else { met = r.dubbio ? 'da_verificare' : 'fuori_numerazione'; nota = r.dubbio || r.first; }
  if (r.chap) nota = (nota ? nota + ' | ' : '') + r.chap;
  out += `${r.p},${lib},${met},"${nota.replace(/"/g, "'")}"\n`;
}
fs.writeFileSync(path.join(dir, 'mappa-pagine.csv'), out);
const cnt = {};
for (const l of out.trim().split('\n').slice(1)) { const m = l.split(',')[2]; cnt[m] = (cnt[m] || 0) + 1; }
console.log(cnt);
// pagine del libro assenti nella scansione (numerazione araba)
const present = new Set(out.trim().split('\n').slice(1).map(l => l.split(',')[1]).filter(x => /^\d+$/.test(x)).map(Number));
const max = Math.max(...present), missing = [];
for (let i = 1; i <= max; i++) if (!present.has(i)) missing.push(i);
const dup = [];
const seen = {};
for (const l of out.trim().split('\n').slice(1)) { const [pp, b] = l.split(','); if (/^\d+$/.test(b)) { if (seen[b]) dup.push(`${b} (PDF ${seen[b]} e ${pp})`); seen[b] = pp; } }
console.log('ultima pagina libro:', max, '| mancanti:', missing.join(', '), '| duplicate:', dup.join('; ') || 'nessuna');
