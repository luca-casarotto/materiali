// Funzioni comuni ai modelli: layout di pagina, citazioni APA, riferimenti, collegamenti.
// Nessuna dipendenza esterna.
'use strict';

const FONTI = {
  delcurto: {
    breve: 'Del Curto et al., 2015',
    apa: 'Del Curto, B., Marano, C., &amp; Pedeferri, M. P. (A cura di). (2015). <i>Materiali per il design: Introduzione ai materiali e alle loro proprietà</i> (2a ed.). CEA. ISBN 978-88-08-18750-5.'
  },
  lefteri: {
    breve: 'Lefteri, 2014',
    apa: 'Lefteri, C. (2014). <i>Materials for design</i>. Laurence King. ISBN 978-1-78067-344-8.'
  }
};

const SIGLE = { lefteri: 'L', delcurto: 'DC' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Contesto di una pagina in costruzione: raccoglie pagine citate, termini, valori n.d.
function nuovoContesto(slug, ambiente) {
  return { slug, ambiente, citate: { delcurto: new Set(), lefteri: new Set() }, termini: [], nd: 0, valori: 0, errori: [] };
}

// "287" | "287-289" | "30,32" -> array di numeri
function pagineDa(spec) {
  const out = [];
  for (const parte of String(spec).split(',')) {
    const m = parte.trim().match(/^(\d+)(?:-(\d+))?$/);
    if (!m) return null;
    const a = +m[1], b = m[2] ? +m[2] : a;
    if (b < a) return null;
    for (let i = a; i <= b; i++) out.push(i);
  }
  return out;
}

function etichettaPagine(spec) {
  const s = String(spec).replace(/-/g, '–').replace(/,/g, ', ');
  return (/[–,]/.test(s) ? 'pp. ' : 'p. ') + s;
}

function registraFonte(ctx, libro, spec, dove) {
  if (!FONTI[libro]) { ctx.errori.push(`${dove}: libro sconosciuto "${libro}"`); return false; }
  const pp = pagineDa(spec);
  if (!pp) { ctx.errori.push(`${dove}: pagine non valide "${spec}"`); return false; }
  for (const p of pp) {
    if (!ctx.ambiente.paginaValida(libro, p)) { ctx.errori.push(`${dove}: ${libro} p. ${p} non esiste (mappa pagine / intervallo Lefteri)`); return false; }
    ctx.citate[libro].add(p);
  }
  return true;
}

// La fonte viene sempre registrata e controllata, ma nel testo non compare:
// le fonti sono nel piede della pagina. Si mostra solo dove serve (valori in conflitto).
function citazione(ctx, libro, spec, dove, { visibile = false } = {}) {
  if (!registraFonte(ctx, libro, spec, dove)) return '';
  if (visibile) return `<span class="cit">(${FONTI[libro].breve}, ${etichettaPagine(spec)})</span>`;
  // D3 (prototipo di fase C): riferimento di pagina discreto, es. «L 98», «DC 303–304».
  if (ctx.rifDiscreti) return `<span class="rif"><abbr title="${FONTI[libro].breve}">${SIGLE[libro]}</abbr> ${String(spec).replace(/-/g, '–').replace(/,/g, ', ')}</span>`;
  return '';
}

function collegamento(ctx, slug, testo, dove) {
  const p = ctx.ambiente.manifest.get(slug);
  if (!p) { ctx.errori.push(`${dove}: slug sconosciuto "${slug}"`); return esc(testo); }
  if (ctx.ambiente.costruite.has(slug)) return `<a href="${slug === 'index' ? 'index' : slug}.html">${testo}</a>`;
  return `<span class="in-arrivo" title="Pagina in preparazione">${testo}</span>`;
}

// Testo con marcatori:
//   {{c:delcurto:287-289}}  citazione (registrata, non visibile: le fonti sono nel piede)
//   {{cv:delcurto:248}}     citazione visibile, solo per valori in conflitto
//   {{l:slug|testo}}        collegamento interno
//   {{t:termine|definizione breve}}  termine tecnico spiegato (prima comparsa)
//   *corsivo*  **grassetto**
// Ogni paragrafo di contenuto deve avere almeno una citazione.
function testo(ctx, s, dove, { richiediFonte = true } = {}) {
  if (typeof s !== 'string') { ctx.errori.push(`${dove}: testo non valido`); return ''; }
  let haFonte = false;
  // fonti del paragrafo: servono al glossario, che cita le stesse pagine del testo da cui viene il termine
  const fontiPar = [...s.matchAll(/\{\{cv?:([a-z]+):([0-9,\- ]+)\}\}/g)].map(m => ({ libro: m[1], pagina: m[2].replace(/ /g, '') }));
  let out = esc(s)
    .replace(/\{\{c(v?):([a-z]+):([0-9,\- ]+)\}\}/g, (_, vis, l, p) => { haFonte = true; return citazione(ctx, l, p.replace(/ /g, ''), dove, { visibile: !!vis }); })
    .replace(/\{\{l:([a-z0-9-]+)\|([^}]+)\}\}/g, (_, sl, t) => collegamento(ctx, sl, t, dove))
    .replace(/\{\{t:([^|}]+)\|([^}]+)\}\}/g, (_, t, d) => { ctx.termini.push({ termine: t, definizione: d, pagina: ctx.slug, fonti: fontiPar }); return `<dfn>${t}</dfn> <span class="definizione">(${d})</span>`; })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/ +(?=[.,;:!?)])/g, '').replace(/ {2,}/g, ' ').trim();
  if (/\{\{/.test(out)) ctx.errori.push(`${dove}: marcatore non riconosciuto in "${s.slice(0, 60)}…"`);
  if (richiediFonte && !haFonte) ctx.errori.push(`${dove}: paragrafo senza fonte: "${s.slice(0, 70)}…"`);
  return out;
}

const paragrafi = (ctx, arr, dove, opz) => (arr || []).map((p, i) => `<p>${testo(ctx, p, `${dove}[${i}]`, opz)}</p>`).join('\n');

// Valore: { v, u, fonte: {libro, pagina}, nota }  oppure { v: "n.d." }
function valore(ctx, val, dove, { mostraFonte = false } = {}) {
  if (!val || val.v === undefined) { ctx.errori.push(`${dove}: valore mancante`); return ''; }
  ctx.valori++;
  if (val.v === 'n.d.') { ctx.nd++; return '<span class="nd">n.d.</span>'; }
  if (!val.fonte || !val.fonte.libro || val.fonte.pagina === undefined) { ctx.errori.push(`${dove}: valore "${val.v}" senza fonte`); return esc(val.v); }
  const c = citazione(ctx, val.fonte.libro, val.fonte.pagina, dove, { visibile: mostraFonte });
  const nota = val.nota ? ` <span class="nota-valore">${testo(ctx, val.nota, dove + '.nota', { richiediFonte: false })}</span>` : '';
  const dubbio = val.daVerificare ? ' <span class="da-verificare">da verificare</span>' : '';
  return `<span class="valore">${esc(val.v)}${val.u ? ' ' + esc(val.u) : ''}</span>${c ? ' ' + c : ''}${nota}${dubbio}`;
}

// Valori in conflitto (stessa cella, valori diversi): si mostrano tutti, ciascuno con la sua fonte.
function celleValori(ctx, vals, dove) {
  const arr = Array.isArray(vals) ? vals : [vals];
  const conflitto = arr.length > 1;
  return arr.map((v, i) => `<div class="cella-valore">${valore(ctx, v, `${dove}[${i}]`, { mostraFonte: conflitto })}</div>`).join('');
}

// Le fonti stanno nel piede di ogni pagina; qui si controlla solo che la pagina ne abbia citata almeno una.
function controllaFonti(ctx) {
  if (!ctx.citate.lefteri.size && !ctx.citate.delcurto.size) ctx.errori.push('pagina senza fonti');
}

function navigazione(ctx) {
  const voci = [['index', 'Home'], ['grown', 'Coltivati'], ['oil-based', 'Da petrolio'], ['mined', 'Estratti'], ['materiali', 'Indice A–Z'], ['glossario', 'Glossario']];
  return voci.map(([s, t]) => collegamento(ctx, s, t, 'navigazione')).join(' ') + ' <a href="nuovi-materiali.html">Nuovi materiali</a> <a href="confronto.html">Confronta</a>';
}

// Indirizzo pubblico del sito (dalla configurazione delle relazioni): serve per canonical, Open Graph e sitemap.
const URL_SITO = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'relazioni', 'config.json'), 'utf8')).url;
// link al sito gemello, nel menu di ogni pagina
const URL_GEMELLO = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'relazioni', 'config.json'), 'utf8')).gemello.url;
const urlPagina = slug => URL_SITO + (slug === 'index' ? '' : slug + '.html');
// Nessuna immagine di anteprima: il sito non usa immagini raster.
function metaCondivisione(ctx, titolo, descrizione) {
  const u = urlPagina(ctx.slug);
  return `<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Materiali per il design">
<meta property="og:locale" content="it_IT">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(descrizione)}">
<meta property="og:url" content="${u}">`;
}

function pagina(ctx, { titolo, descrizione, briciole = [], colore, corpo, script = false, altroSito = URL_GEMELLO, senzaFonti = false }) {
  // senzaFonti: solo per il comparatore, dove ogni valore porta con sé fonte e pagina
  if (!senzaFonti) controllaFonti(ctx);
  // briciole = null: nessuna riga di briciole (home)
  const bric = briciole === null ? '' : [['index', 'Home'], ...briciole].map(([s, t], i, a) => !s ? `<span${i === a.length - 1 ? ' aria-current="page"' : ''}>${t}</span>` : collegamento(ctx, s, t, 'briciole')).join(' › ');
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titolo === 'Materiali per il design' ? esc(titolo) : esc(titolo) + ' – Materiali per il design'}</title>
<meta name="description" content="${esc(descrizione)}">
${metaCondivisione(ctx, titolo, descrizione)}
<link rel="stylesheet" href="assets/stile.css">
<noscript><style>.conf-pulsante { display: none; }</style></noscript>
</head>
<body style="--famiglia:${colore || 'var(--accento)'}">
<a class="salta" href="#contenuto">Vai al contenuto</a>
<header class="testata"><div class="contenitore">
<span class="marchio">${collegamento(ctx, 'index', 'Materiali per il design', 'marchio')}</span>
<nav aria-label="Sezioni" class="nav-principale">${navigazione(ctx)}${altroSito ? ` <a class="altro-sito" href="${esc(altroSito)}">Processi produttivi <span class="sr-only">(sito collegato)</span>↗</a>` : ''}</nav>
</div></header>
<main id="contenuto" class="contenitore">
${bric ? `<p class="briciole">${bric}</p>` : ''}
${corpo}
</main>
<footer class="piede contenitore"><hr>
<p class="piede-fonti">Fonti: C. Lefteri, <i>Materials for design</i>, Laurence King, 2014.<br>
B. Del Curto, C. Marano, M.P. Pedeferri (A cura di), <i>Materiali per il design: Introduzione ai materiali e alle loro proprietà</i>, CEA, 2015.</p>
<p>Nota. Le informazioni variabili nel tempo, come i prezzi, fanno riferimento al 2014/15.</p>
<p>Progetto del <a href="https://iuav.unifind.cineca.it/get/person/004039">prof. Luca Casarotto</a> dell'<a href="https://www.iuav.it">Università Iuav di Venezia</a>, realizzato con Claude</p>
</footer>
${script ? '<script src="assets/app.js" defer></script>' : ''}
</body>
</html>
`;
}

module.exports = { URL_SITO, urlPagina, FONTI, esc, nuovoContesto, testo, paragrafi, valore, celleValori, citazione, collegamento, pagina, pagineDa, registraFonte };
