// Pagine di servizio: indice A–Z dei materiali, glossario, bibliografia.
// Si costruiscono dopo tutte le altre pagine: il glossario usa i termini spiegati in questa build.
'use strict';
const { esc, testo, paragrafi, collegamento, pagina, registraFonte, FONTI } = require('./comuni');

const chiave = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const iniziale = s => { const c = chiave(s).replace(/^[^a-z0-9]+/, '')[0] || '#'; return /[a-z]/.test(c) ? c.toUpperCase() : '#'; };
const perLettera = (voci, nome) => {
  const g = new Map();
  for (const v of [...voci].sort((a, b) => chiave(nome(a)).localeCompare(chiave(nome(b)), 'it'))) {
    const l = iniziale(nome(v));
    if (!g.has(l)) g.set(l, []);
    g.get(l).push(v);
  }
  return g;
};
const navLettere = (gruppi, pre) => `<nav class="indice-nav" aria-label="Lettere"><ul>${[...gruppi.keys()].map(l => `<li><a href="#${pre}-${l}">${l}</a></li>`).join('')}</ul></nav>`;
const filtro = (id, etichetta, aiuto) => `<div class="indice-filtro" data-filtro="${id}" hidden><label for="${id}">${etichetta}</label><input type="search" id="${id}" autocomplete="off"><p aria-live="polite">${aiuto}</p></div>`;

function materiali(ctx, d, amb) {
  const schede = [...amb.manifest.values()].filter(p => p.tipo === 'scheda');
  const gruppi = perLettera(schede, p => p.titolo);
  const sezioni = [...gruppi].map(([l, voci]) => `<section class="indice-gruppo" aria-labelledby="m-${l}"><h2 id="m-${l}">${l}</h2><ul class="indice-cat">${voci.map(p => {
    registraFonte(ctx, 'lefteri', p.lefteri.join('-'), `materiali.${p.slug}`);
    const sc = amb.manifest.get(p.sottocategoria), sez = amb.manifest.get(sc.sezione);
    const cerca = chiave([p.titolo, p.originale, sc.titolo, sez.titolo].join(' '));
    return `<li data-cerca="${esc(cerca)}"${amb.costruite.has(p.slug) ? '' : ' class="non-pronta"'}>${collegamento(ctx, p.slug, esc(p.titolo), 'materiali')}<span lang="en">${esc(p.originale)}</span><span>${esc(sez.titolo)} · ${esc(sc.titolo)}</span></li>`;
  }).join('')}</ul></section>`).join('\n');
  const corpo = `<h1>${esc(d.titolo)}</h1>
<p class="sintesi">${testo(ctx, d.sintesi, 'materiali.sintesi')}</p>
${paragrafi(ctx, d.intro, 'materiali.intro')}
${filtro('filtro-materiali', 'Cerca un materiale', `${schede.length} materiali`)}
${navLettere(gruppi, 'm')}
<div class="indice-parte" data-filtrabile="filtro-materiali">${sezioni}</div>
${schede.some(p => !amb.costruite.has(p.slug)) ? '<p class="pag">Le voci tratteggiate sono previste ma non ancora scritte.</p>' : ''}`;
  return corpo;
}

function glossario(ctx, d, amb) {
  // un termine può essere spiegato in più pagine: si raggruppa per nome e si tengono le diverse definizioni
  const perNome = new Map();
  for (const t of amb.terminiSito) {
    const k = chiave(t.termine);
    if (!perNome.has(k)) perNome.set(k, { termine: t.termine, definizioni: [] });
    const voce = perNome.get(k);
    let def = voce.definizioni.find(x => x.testo === t.definizione);
    if (!def) voce.definizioni.push(def = { testo: t.definizione, pagine: [] });
    if (!def.pagine.includes(t.pagina)) def.pagine.push(t.pagina);
    for (const f of t.fonti || []) registraFonte(ctx, f.libro, f.pagina, `glossario.${k}`);
    if (!(t.fonti || []).length) ctx.errori.push(`glossario: il termine «${t.termine}» (${t.pagina}) viene da un paragrafo senza fonte`);
  }
  const voci = [...perNome.values()];
  const gruppi = perLettera(voci, v => v.termine);
  // termine e definizione sono già testo HTML sicuro (escapati quando sono stati raccolti)
  const sezioni = [...gruppi].map(([l, vv]) => `<section class="indice-gruppo" aria-labelledby="g-${l}"><h2 id="g-${l}">${l}</h2><dl class="glossario">${vv.map(v => `<div data-cerca="${esc(chiave(v.termine + ' ' + v.definizioni.map(x => x.testo).join(' ')))}"><dt>${v.termine}</dt>${v.definizioni.map(x => `<dd>${x.testo} <span class="glossario-dove">Vedi ${x.pagine.map(s => collegamento(ctx, s, esc(amb.manifest.get(s).titolo), 'glossario')).join(', ')}.</span></dd>`).join('')}</div>`).join('')}</dl></section>`).join('\n');
  return `<h1>${esc(d.titolo)}</h1>
<p class="sintesi">${testo(ctx, d.sintesi, 'glossario.sintesi', { richiediFonte: false })}</p>
${paragrafi(ctx, d.intro, 'glossario.intro', { richiediFonte: false })}
${filtro('filtro-glossario', 'Cerca un termine', `${voci.length} termini`)}
${navLettere(gruppi, 'g')}
<div class="indice-parte" data-filtrabile="filtro-glossario">${sezioni}</div>`;
}

function bibliografia(ctx, d) {
  const voci = d.voci.map((v, i) => {
    if (!FONTI[v.libro]) { ctx.errori.push(`bibliografia.voci[${i}]: libro sconosciuto ${v.libro}`); return ''; }
    return `<li><p class="apa">${FONTI[v.libro].apa}</p>${paragrafi(ctx, v.paragrafi, `bibliografia.voci[${i}]`)}</li>`;
  }).join('');
  return `<h1>${esc(d.titolo)}</h1>
<p class="sintesi">${testo(ctx, d.sintesi, 'bibliografia.sintesi')}</p>
<ul class="bibliografia">${voci}</ul>
${d.note ? paragrafi(ctx, d.note, 'bibliografia.note') : ''}`;
}

const PAGINE = { materiali, glossario, bibliografia };

module.exports = function paginaServizio(ctx, d, amb) {
  const f = PAGINE[d.slug];
  if (!f) { ctx.errori.push(`servizio: nessun modello per ${d.slug}`); return ''; }
  const corpo = `<p class="categoria" style="background:color-mix(in srgb, var(--famiglia) 16%, white)">Strumenti</p>\n` + f(ctx, d, amb);
  return pagina(ctx, { titolo: d.titolo, descrizione: d.descrizione, briciole: [[null, d.titolo]], colore: 'var(--accento)', corpo, script: true });
};
