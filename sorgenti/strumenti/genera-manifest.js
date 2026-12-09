// Genera dati/manifest.json (le 139 pagine previste) da piano.md e dall'indice Lefteri.
// Si esegue una volta sola; build.js legge il manifest per distinguere
// pagine costruite, pagine previste (non ancora scritte) e slug sconosciuti.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const piano = fs.readFileSync(path.join(R, 'piano.md'), 'utf8');
const pagine = [];
const add = (slug, tipo, titolo, extra = {}) => pagine.push({ slug, tipo, titolo, ...extra });
add('index', 'home', 'Materiali per il design');
add('grown', 'sezione', 'Materiali coltivati');
add('oil-based', 'sezione', 'Materiali da petrolio');
add('mined', 'sezione', 'Materiali estratti');
const sezioneDi = { softwood: 'grown', hardwood: 'grown', fibre: 'grown', animal: 'grown', plant: 'grown',
  'engineering-polymers': 'oil-based', 'commodity-polymers': 'oil-based',
  'metal-non-ferrous': 'mined', 'metal-ferrous': 'mined', 'traditional-ceramics': 'mined', 'advanced-ceramics': 'mined', glass: 'mined' };
for (const m of piano.matchAll(/^\| `([a-z-]+)` \| ([^(|]+?) \(([^)]+)\) \| (\d+) \|/gm)) {
  if (sezioneDi[m[1]]) add(m[1], 'sottocategoria', m[2].trim(), { sezione: sezioneDi[m[1]], originale: m[3] });
}
// intestazioni Lefteri -> sottocategoria
const mapSc = { SOFTWOOD: 'softwood', HARDWOOD: 'hardwood', FIBRE: 'fibre', FIBRES: 'fibre', ANIMAL: 'animal', PLANT: 'plant',
  ENGINEERINGPOLYMERS: 'engineering-polymers', COMMODITYPOLYMERS: 'commodity-polymers',
  METALNONFERROUS: 'metal-non-ferrous', METALFERROUS: 'metal-ferrous', TRADITIONALCERAMICS: 'traditional-ceramics',
  ADVANCEDCERAMICS: 'advanced-ceramics', GLASS: 'glass' };
const perPagina = {};
for (const l of fs.readFileSync(path.join(R, 'fonti/lefteri/indice-intestazioni.txt'), 'utf8').trim().split('\n')) {
  const [p, h] = l.split('|');
  const k = h.replace(/^[A-Z-]+?—/, '').replace(/[^A-Z]/g, '');
  if (!mapSc[k]) throw new Error('intestazione sconosciuta: ' + l);
  perPagina[p] = mapSc[k];
}
for (const m of piano.matchAll(/^\| ([a-z0-9-]+) \| ([^|]+?) \((\d+)–(\d+)\) \| ([^|]+?) \|/gm)) {
  const sc = perPagina[m[3]];
  if (!sc) throw new Error('pagina Lefteri senza intestazione: ' + m[0]);
  add(m[1], 'scheda', m[5].replace(/\*|\(pilota\)/g, '').trim(), { originale: m[2].trim(), lefteri: [+m[3], +m[4]], sottocategoria: sc });
}
for (const m of piano.matchAll(/^\| `([a-z-]+)` \| ([^|]+?) \| cap\.|^\| `([a-z-]+)` \| ([^|]+?) \| Appendice/gm)) {
  add(m[1] || m[3], 'approfondimento', (m[2] || m[4]).trim());
}
for (const [s, t] of [['materiali', 'Indice dei materiali'], ['glossario', 'Glossario'], ['bibliografia', 'Bibliografia']]) add(s, 'servizio', t);
const cnt = {}; for (const p of pagine) cnt[p.tipo] = (cnt[p.tipo] || 0) + 1;
const dup = pagine.map(p => p.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (dup.length) throw new Error('slug duplicati: ' + dup);
fs.writeFileSync(path.join(R, 'dati/manifest.json'), JSON.stringify(pagine, null, 1));
console.log(cnt, 'totale', pagine.length);
