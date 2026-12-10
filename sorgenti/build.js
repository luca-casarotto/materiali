#!/usr/bin/env node
// Genera il sito "Materiali per il design" da dati/*.json e modelli/.
// Nessuna dipendenza: solo Node. Esce con codice 1 se un controllo fallisce.
//   node build.js            costruisce il sito nella cartella superiore (materiali-design/)
//   node build.js --dati X   usa un'altra cartella dati (per le prove)
'use strict';
const fs = require('fs');
const path = require('path');
const { nuovoContesto } = require('./modelli/comuni');

const R = __dirname;
const arg = process.argv.indexOf('--dati');
const DATI = arg > 0 ? path.resolve(process.argv[arg + 1]) : path.join(R, 'dati');
const config = JSON.parse(fs.readFileSync(path.join(R, 'dati', 'config.json'), 'utf8'));
const OUT = path.join(R, config.cartellaUscita);
const errori = [];

// ---- ambiente comune ----
const manifest = new Map(JSON.parse(fs.readFileSync(path.join(R, 'dati', 'manifest.json'), 'utf8')).map(p => [p.slug, p]));
const pagineDelCurto = new Set();
for (const l of fs.readFileSync(path.join(R, 'fonti', 'delcurto', 'mappa-pagine.csv'), 'utf8').trim().split('\n').slice(1)) {
  const b = l.split(',')[1];
  if (/^\d+$/.test(b)) pagineDelCurto.add(+b);
}
const LEFTERI = [9, 248]; // dall'Introduzione (p. 9) ai Websites (p. 248): pagina libro = PDF − 1
// elenco delle pagine del sito gemello, copiato in dati/ (il sito gemello non si legge durante la build)
const processiGemello = new Set(JSON.parse(fs.readFileSync(path.join(R, 'dati', 'processi-gemello.json'), 'utf8')).pagine);

const amb = {
  config, manifest, processiGemello, costruite: new Set(),
  paginaValida: (libro, p) => libro === 'delcurto' ? pagineDelCurto.has(p) : libro === 'lefteri' ? p >= LEFTERI[0] && p <= LEFTERI[1] : false
};

// ---- cambio: i prezzi in sterline si mostrano in euro (cambio medio 2014-2015, vedi config) ----
// "1,55" -> 1.55 ; "2–3" -> [2, 3] ; i numeri nei dati non hanno separatori delle migliaia
const numeriDa = v => String(v).replace(/−/g, '-').split(/\s*[–-]\s*(?=\d)/).map(t => parseFloat(t.replace(/^[^\d]*/, '').replace(',', '.')));
// formato italiano: due decimali sotto 100, interi con punto delle migliaia da 100 in su
function formatoEuro(n) {
  if (n < 100) return n.toFixed(2).replace('.', ',');
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
function convertiSterline(x) {
  if (Array.isArray(x)) return x.forEach(convertiSterline);
  if (!x || typeof x !== 'object') return;
  if (/^£\/(kg|m²)$/.test(x.u || '') && x.v !== 'n.d.') {
    const nn = numeriDa(x.v);
    if (nn.some(isNaN)) { errori.push(`prezzo in sterline non leggibile: "${x.v}"`); return; }
    const pre = /^circa /.test(x.v) ? 'circa ' : '';
    const eur = nn.map(n => n * config.cambio.euroPerSterlina);
    x.originale = `${x.v} ${x.u}`;
    x.v = pre + eur.map(formatoEuro).join('–');
    x.n = eur[eur.length - 1]; // la barra arriva al valore più alto dell'intervallo
    x.u = x.u.replace('£', '€');
  }
  for (const k of Object.keys(x)) if (k !== 'fonte') convertiSterline(x[k]);
}

// ---- dati ----
const dati = [];
for (const f of fs.readdirSync(DATI).filter(f => f.endsWith('.json') && !['config.json', 'manifest.json', 'processi-gemello.json'].includes(f)).sort()) {
  let d;
  try { d = JSON.parse(fs.readFileSync(path.join(DATI, f), 'utf8')); } catch (e) { errori.push(`${f}: JSON non valido (${e.message})`); continue; }
  const m = manifest.get(d.slug);
  if (!m) { errori.push(`${f}: slug orfano "${d.slug}" (non è nel manifest)`); continue; }
  if (m.tipo !== d.tipo) { errori.push(`${f}: tipo "${d.tipo}" ma nel manifest è "${m.tipo}"`); continue; }
  if (f !== d.slug + '.json') errori.push(`${f}: il nome del file deve essere ${d.slug}.json`);
  convertiSterline(d);
  dati.push(d);
  amb.costruite.add(d.slug);
}

const blocchi = require('./modelli/blocchi');
const modelli = { scheda: require('./modelli/scheda'), home: blocchi, sezione: blocchi, sottocategoria: blocchi, approfondimento: blocchi, servizio: require('./modelli/servizio') };
// le pagine di servizio vanno per ultime: il glossario raccoglie i termini spiegati nelle altre pagine di questa build
dati.sort((a, b) => (a.tipo === 'servizio') - (b.tipo === 'servizio'));
const rapporto = { pagine: [], valori: 0, nd: 0, conflitti: [], dubbi: [], termini: [] };
const uscite = {};
for (const d of dati) {
  if (d.tipo === 'servizio') amb.terminiSito = rapporto.termini;
  const ctx = nuovoContesto(d.slug, amb);
  const modello = modelli[d.tipo];
  if (!modello) { errori.push(`${d.slug}: nessun modello per il tipo ${d.tipo}`); continue; }
  const html = modello(ctx, d, amb);
  errori.push(...ctx.errori.map(e => `${d.slug}: ${e}`));
  uscite[d.slug + '.html'] = html;
  rapporto.pagine.push({ slug: d.slug, tipo: d.tipo, valori: ctx.valori, nd: ctx.nd });
  rapporto.valori += ctx.valori; rapporto.nd += ctx.nd;
  rapporto.termini.push(...ctx.termini);
  for (const c of d.conflitti || []) rapporto.conflitti.push(`${d.slug}: ${c}`);
  // celle con più valori: conflitto se i numeri differiscono (stesso valore in pagine diverse = conferma)
  (function giro(x, via, chiave) {
    if (Array.isArray(x)) {
      if (chiave !== "celle" && x.length > 1 && x.every(v => v && v.v !== undefined && v.fonte)) {
        const norm = v => String(v.v).replace(/circa\s*/, '').replace(/,0+$/, '').replace(/(,\d*?)0+$/, '$1') + (v.u || '');
        if (new Set(x.map(norm)).size > 1) rapporto.conflitti.push(`${d.slug} ${via}: ${x.map(v => v.v + (v.u ? ' ' + v.u : '') + ' (' + v.fonte.libro + ' p. ' + v.fonte.pagina + ')').join(' | ')}`);
      }
      x.forEach((v, i) => giro(v, via + '[' + i + ']'));
    } else if (x && typeof x === 'object') for (const k of Object.keys(x)) giro(x[k], via + "." + (x.id || x.nome ? (x.id || x.nome) + "." + k : k), k);
  })(d, '');
  for (const x of d.dubbi || []) rapporto.dubbi.push(`${d.slug}: ${x}`);
  JSON.stringify(d, (k, v) => { if (v && v.daVerificare) rapporto.dubbi.push(`${d.slug}: valore "${v.v}" da verificare`); return v; });
}

// ---- comparatore (fase D, prototipo: pagina senza collegamenti dal resto del sito finché non è approvata) ----
const confronto = require('./confronto/dati-materiali');
const { FONTI, pagina: paginaComune } = require('./modelli/comuni');
const conf = confronto.genera(dati.filter(d => d.tipo === 'scheda'), amb, FONTI);
errori.push(...conf.errori);
{
  const ctx = nuovoContesto('confronto', amb);
  uscite['confronto.html'] = paginaComune(ctx, {
    titolo: 'Confronta materiali', descrizione: 'Confronto fra 2 e 4 materiali: proprietà come nelle fonti, con unità, tipo di dato e pagina.',
    briciole: [[null, 'Confronta materiali']], senzaFonti: true,
    corpo: `<h1>Confronta materiali</h1>
<p class="sintesi">Metti a confronto da 2 a 4 materiali: le proprietà sono quelle delle schede, con la fonte e la pagina di ogni valore.</p>
<div id="confronto" class="confronto"><p>Il confronto richiede JavaScript. Le stesse informazioni sono nelle schede dei materiali, raggiungibili dall’<a href="materiali.html">indice A–Z</a>.</p></div>
<script src="assets/confronto-comune.js" defer></script>
<script src="assets/confronto-materiali.js" defer></script>`
  });
}

// ---- pagina «Nuovi materiali»: categorie e novità di Material ConneXion, solo con i link alle pagine ufficiali ----
{
  const nm = require('./nuovi-materiali/pagina').genera(nuovoContesto('nuovi-materiali', amb));
  errori.push(...nm.errori);
  uscite['nuovi-materiali.html'] = nm.html;
}

// ---- scrittura ----
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT, f));
for (const [f, html] of Object.entries(uscite)) fs.writeFileSync(path.join(OUT, f), html);
// Sitemap senza date (la build resta deterministica). robots.txt non serve: in un sito di progetto
// (…github.io/materiali/) i motori di ricerca leggono solo il robots.txt della radice del dominio.
{
  const { urlPagina } = require('./modelli/comuni');
  const voci = Object.keys(uscite).filter(f => f.endsWith('.html')).sort().map(f => `  <url><loc>${urlPagina(f.replace(/\.html$/, ''))}</loc></url>`);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${voci.join('\n')}\n</urlset>\n`);
}
fs.writeFileSync(path.join(OUT, 'assets', 'stile.css'),
  fs.readFileSync(path.join(R, 'modelli', 'stile-base.css'), 'utf8') + '\n' + fs.readFileSync(path.join(R, 'modelli', 'stile-materiali.css'), 'utf8') + '\n' + fs.readFileSync(path.join(R, 'confronto', 'confronto.css'), 'utf8'));
fs.copyFileSync(path.join(R, 'modelli', 'app.js'), path.join(OUT, 'assets', 'app.js'));
fs.writeFileSync(path.join(OUT, 'assets', 'confronto-dati.json'), JSON.stringify(conf.dati));
for (const f of ['confronto-comune.js', 'confronto-materiali.js', 'confronto-pulsante.js']) fs.copyFileSync(path.join(R, 'confronto', f), path.join(OUT, 'assets', f));

// ---- controlli sul sito generato ----
const tuttiFile = [];
// controlla solo il sito: si saltano i sorgenti e le cartelle nascoste (.git) che stanno nella stessa cartella
(function giro(dir) { for (const f of fs.readdirSync(dir)) { if (f.startsWith('.') || (dir === OUT && f === 'sorgenti')) continue; const p = path.join(dir, f); fs.statSync(p).isDirectory() ? giro(p) : tuttiFile.push(p); } })(OUT);
const VIETATI = [/<video/i, /<iframe/i, /webgl/i, /canvas/i, /\.(mp4|webm|gif)\b/i, /youtube|vimeo/i, /<img\b/i, /\bvideo\b/i, /three\.js|three\.min/i];
for (const f of tuttiFile) {
  const rel = path.relative(OUT, f);
  if (/\.(jpe?g|png|gif|mp4|webm|webp)$/i.test(f)) errori.push(`${rel}: file multimediale non ammesso`);
  const s = fs.readFileSync(f, 'utf8');
  for (const re of VIETATI) if (re.test(s)) errori.push(`${rel}: contiene ${re}`);
  if (!f.endsWith('.html')) continue;
  const visibile = s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  const imp = visibile.match(/°\s?F\b|\blbs?\b|ft³|\bft3\b|\bfeet\b|\binch(es)?\b|\bmph\b|\$/);
  if (imp) errori.push(`${rel}: unità non SI o dollari: "${imp[0]}"`);
  for (const m of s.matchAll(/href="([^"#:]+?)(#[^"]*)?"/g)) if (!fs.existsSync(path.join(OUT, m[1]))) errori.push(`${rel}: collegamento rotto ${m[1]}`);
  for (const m of s.matchAll(/href="#([^"]+)"/g)) if (!s.includes(`id="${m[1]}"`)) errori.push(`${rel}: ancora rotta #${m[1]}`);
  if (!/<footer[\s\S]*Fonti: C\. Lefteri[\s\S]*Del Curto[\s\S]*2014\/15[\s\S]*<\/footer>/.test(s)) errori.push(`${rel}: piede senza fonti o senza nota sugli anni`);
  if (/£/.test(visibile)) errori.push(`${rel}: prezzo in sterline non convertito`);
  if (/data-anim/.test(s) && (!/class="btn-anim"/.test(s) || !/assets\/app\.js/.test(s))) errori.push(`${rel}: animazione senza pulsante di pausa o senza app.js`);
  const slug = rel.replace(/\.html$/, '');
  if (manifest.get(slug) && manifest.get(slug).tipo === 'scheda') {
    const ordine = [...s.matchAll(/<section class="sezione[^"]*" id="([a-z-]+)"/g)].map(m => m[1]);
    const M = require('./modelli/scheda');
    const atteso = M.SEZIONI;
    errori.push(...M.controllaCompatibilita(slug, s).map(e => `${rel}: ${e}`));
    if (JSON.stringify(ordine) !== JSON.stringify(atteso)) errori.push(`${rel}: sezioni ${ordine.join(',')} invece di ${atteso.join(',')}`);
  }
}
const app = fs.readFileSync(path.join(OUT, 'assets', 'app.js'), 'utf8');
if (!/prefers-reduced-motion/.test(app)) errori.push('assets/app.js: manca il controllo prefers-reduced-motion');
const css = fs.readFileSync(path.join(OUT, 'assets', 'stile.css'), 'utf8');
if (!/prefers-reduced-motion/.test(css)) errori.push('assets/stile.css: manca la regola prefers-reduced-motion');

fs.writeFileSync(path.join(R, 'rapporto-build.json'), JSON.stringify(rapporto, null, 1));
console.log(`Pagine generate: ${rapporto.pagine.length} di ${manifest.size} previste (${rapporto.pagine.map(p => p.slug).join(', ')})`);
if (amb.noteNonPubblicate) console.log(`Note sui dati non pubblicate (unità non SI o valute citate dalla fonte): ${amb.noteNonPubblicate.length}\n - ${amb.noteNonPubblicate.join('\n - ')}`);
console.log(`Valori: ${rapporto.valori}, di cui n.d.: ${rapporto.nd}. Conflitti segnalati: ${rapporto.conflitti.length}. Dubbi: ${rapporto.dubbi.length}. Termini spiegati: ${rapporto.termini.length}.`);
console.log(`Comparatore: ${conf.dati.schede.length} schede.`);
if (errori.length) {
  console.error(`\nBUILD FALLITA: ${errori.length} errori`);
  for (const e of errori) console.error(' - ' + e);
  process.exit(1);
}
console.log('Controlli superati: fonti, pagine citate, slug, collegamenti, piede con fonti, prezzi in euro, ordine delle sezioni, media vietati, unità SI, movimento ridotto.');
