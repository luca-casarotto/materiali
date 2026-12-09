// Aggiunge {{l:slug|testo}} alla prima menzione di un altro materiale in ogni scheda.
// Agisce sui dati (dati/*.json) e, con la stessa sostituzione, sul generatore della scheda,
// così il collegamento resta anche se la scheda viene rigenerata.
// Uso: node strumenti/collega-schede.js [--famiglie] [--scrivi]
//   --famiglie: lavora su sezioni, sottocategorie e approfondimenti invece che sulle schede.
//   (senza --scrivi mostra solo cosa farebbe)
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const DATI = path.join(R, 'dati');
const scrivi = process.argv.includes('--scrivi');

const manifest = JSON.parse(fs.readFileSync(path.join(DATI, 'manifest.json'), 'utf8'));
const schede = manifest.filter(p => p.tipo === 'scheda');
const leggi = s => JSON.parse(fs.readFileSync(path.join(DATI, s + '.json'), 'utf8'));

// varianti del nome: nome della scheda e sigla tutta maiuscola
const bersagli = [];
for (const p of schede) {
  const d = leggi(p.slug);
  bersagli.push({ slug: p.slug, testo: d.nome, sigla: false });
  if (d.sigla && /^[A-Z]{2,}$/.test(d.sigla)) bersagli.push({ slug: p.slug, testo: d.sigla, sigla: true });
}
// forme brevi con cui i testi nominano le schede dal nome lungo
const BREVI = { 'bone-china': ['bone china'], magnesio: ['magnesio'], borosilicato: ['borosilicato'], allumina: ['allumina'], silice: ['silice'], zirconia: ['zirconia'] };
for (const [slug, v] of Object.entries(BREVI)) for (const t of v) bersagli.push({ slug, testo: t, sigla: false });
bersagli.sort((a, b) => b.testo.length - a.testo.length); // i nomi più lunghi vincono

// menzioni da non collegare: il nome compare con un altro significato
const ESCLUSI = [
  /ossido di alluminio/i, /biossido di titanio/i, /nitruro di titanio/i, /carburo di tungsteno/i,
  /grigio argento/i, /epoca d’oro/i, /color oro/i, /color porcellana/i, /“platino dei legni”/i,
  /in tasso/i, /pitture al lattice/i, /poliammide-immidi/i, /olio di silicone/i, /quercia da sughero/i,
  /alluminio-zinco/i, /quello di tasso/i, /nitrato di cellulosa/i, /argento Britannia/i, /sterling al platino/i,
  /ossido di magnesio/i, /ossido di zirconio/i, /fibre? di allumina/i, /fumo di silice/i, /sabbia di silice/i
];

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// campi di testo come percorsi: ['inBreve', 0], ['blocchi', 2, 'paragrafi', 0]...
const famiglie = process.argv.includes('--famiglie');
const CAMPI = d => famiglie
  ? (d.blocchi || []).flatMap((b, i) => [
      ...(b.paragrafi || []).map((_, j) => ['blocchi', i, 'paragrafi', j]),
      ...(b.intro || []).map((_, j) => ['blocchi', i, 'intro', j]),
      ...(b.tipo === 'collegamenti' ? b.voci.map((_, j) => ['blocchi', i, 'voci', j, 'testo']) : [])
    ])
  : [
      ...(d.inBreve || []).map((_, i) => ['inBreve', i]),
      ...((d.struttura || {}).paragrafi || []).map((_, i) => ['struttura', 'paragrafi', i]),
      ...(d.applicazioni || []).map((_, i) => ['applicazioni', i]),
      ...(d.provenienza || []).map((_, i) => ['provenienza', i])
    ];
const prendi = (d, c) => c.reduce((o, k) => o[k], d);
const metti = (d, c, v) => { c.slice(0, -1).reduce((o, k) => o[k], d)[c[c.length - 1]] = v; };
const pagine = manifest.filter(p => famiglie ? /^(sezione|sottocategoria|approfondimento)$/.test(p.tipo) : p.tipo === 'scheda');

// sorgenti di tutti i generatori: ogni frammento modificato deve comparire una volta sola in tutto l'insieme
const generatori = fs.readdirSync(path.join(R, 'strumenti')).filter(f => /^genera-gruppo.*\.js$/.test(f));
const sorgenti = Object.fromEntries(generatori.map(f => [f, fs.readFileSync(path.join(R, 'strumenti', f), 'utf8')]));
const conta = fr => Object.values(sorgenti).reduce((n, s) => n + s.split(fr).length - 1, 0);
const toccati = new Set();
const fatti = [], problemi = [];
for (const p of pagine) {
  const d = leggi(p.slug);
  const campi = CAMPI(d);
  const gia = new Set();
  for (const c of campi) for (const m of prendi(d, c).matchAll(/\{\{l:([^|]+)\|/g)) gia.add(m[1]);
  const usati = []; // per campo: intervalli già occupati da un nome più lungo
  const modifiche = [];
  for (const b of bersagli) {
    // anche quando non si collega, il nome occupa le sue menzioni: un nome più corto non può finirci dentro
    const collegabile = !(b.slug === p.slug || gia.has(b.slug));
    let trovato = !collegabile;
    for (const c of campi) {
      const t = prendi(d, c);
      const marcatori = [...t.matchAll(/\{\{[^}]*\}\}|\*\*[^*]+\*\*/g)].map(m => [m.index, m.index + m[0].length]);
      const re = new RegExp('(^|[^\\p{L}])(' + esc(b.testo) + ')(?![\\p{L}-])', b.sigla ? 'gu' : 'giu');
      for (const m of t.matchAll(re)) {
        const ini = m.index + m[1].length, fin = ini + m[2].length;
        if (marcatori.some(([a, z]) => ini < z && fin > a)) continue;
        const chiave = c.join(':');
        if (usati.some(u => u.c === chiave && ini < u.fin && fin > u.ini)) continue;
        const esclusi = ESCLUSI.flatMap(r => [...t.matchAll(new RegExp(r.source, 'gi'))].map(e => [e.index, e.index + e[0].length]));
        if (esclusi.some(([a, z]) => ini < z && fin > a)) continue;
        usati.push({ c: chiave, ini, fin });
        if (!trovato) { modifiche.push({ c, ini, fin, slug: b.slug, testo: m[2] }); trovato = true; gia.add(b.slug); }
      }
    }
  }
  if (!modifiche.length) continue;
  // applica dal fondo, campo per campo
  modifiche.sort((a, b) => a.c.join().localeCompare(b.c.join()) || b.ini - a.ini);
  for (const mo of modifiche) {
    const t = prendi(d, mo.c);
    // frammento attorno alla menzione, allargato a sinistra e a destra finché è unico tra tutti i generatori
    // (0 = pagina scritta a mano). Più copie identiche si accettano solo se il frammento è lungo:
    // è la stessa pagina definita in due generatori, e si correggono tutte.
    let sx, dx, frammento, n;
    for (let k = 20; k <= 160; k += 10) {
      sx = Math.max(0, mo.ini - k); dx = Math.min(t.length, mo.fin + Math.max(0, k - (mo.ini - sx)));
      frammento = t.slice(sx, dx); n = conta(frammento);
      if (n <= 1) break;
    }
    if (n > 1 && frammento.length < 80) { problemi.push(`${p.slug}: frammento corto e non unico per ${mo.slug} («${frammento}»), saltato`); continue; }
    if (n > 1) problemi.push(`${p.slug}: ${n} copie identiche nei generatori per ${mo.slug} («${mo.testo}»), corrette tutte`);
    if (n === 0) problemi.push(`${p.slug}: nessun generatore, modificato solo il JSON (${mo.slug})`);
    const link = `{{l:${mo.slug}|${mo.testo}}}`;
    const nuovo = t.slice(sx, mo.ini) + link + t.slice(mo.fin, dx);
    for (const f of generatori) if (sorgenti[f].includes(frammento)) { sorgenti[f] = sorgenti[f].split(frammento).join(nuovo); toccati.add(f); }
    metti(d, mo.c, t.slice(0, mo.ini) + `{{l:${mo.slug}|${mo.testo}}}` + t.slice(mo.fin));
    fatti.push(`${p.slug} → ${mo.slug} («${t.slice(Math.max(0, mo.ini - 25), mo.fin + 15).replace(/\n/g, ' ')}»)`);
  }
  if (scrivi) fs.writeFileSync(path.join(DATI, p.slug + '.json'), JSON.stringify(d, null, 1) + '\n');
}
if (scrivi) for (const f of toccati) fs.writeFileSync(path.join(R, 'strumenti', f), sorgenti[f]);
console.log(fatti.join('\n'));
console.log(`\ncollegamenti: ${fatti.length}; problemi: ${problemi.length}`);
if (problemi.length) console.log(problemi.join('\n'));
