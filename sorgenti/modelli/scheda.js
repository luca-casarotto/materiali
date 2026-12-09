// Modello della scheda materiale: 10 sezioni, sempre in questo ordine (struttura parallela al sito Processi,
// report di fase A, §8).
'use strict';
const { FONTI, esc, testo, paragrafi, celleValori, collegamento, pagina } = require('./comuni');
const svg = require('./svg');

const SEZIONI = ['nomi', 'riepilogo', 'in-breve', 'schema', 'proprieta', 'pro-contro', 'applicazioni', 'compatibilita', 'provenienza', 'fonti'];
const TITOLI = ['Nomi', 'Riepilogo', 'In breve', 'Schema', 'Proprietà', 'Pro e contro', 'Applicazioni', 'Processi compatibili', 'Provenienza', 'Fonti e note'];
const compat = require('../relazioni/compatibilita-html');
let statoRelazioni = null;

const celle = celleValori;

module.exports = function scheda(ctx, d, amb) {
  const m = amb.manifest.get(d.slug);
  const sc = amb.manifest.get(m.sottocategoria);
  const sez = amb.manifest.get(sc.sezione);
  const colore = amb.config.colori[m.sottocategoria];
  const dove = d.slug;
  const N = Object.fromEntries(SEZIONI.map((s, i) => [s, i + 1]));
  ctx.rifDiscreti = true; // D3: riferimenti di pagina discreti
  if (!statoRelazioni) statoRelazioni = compat.carica();

  // righe obbligatorie della tabella proprietà
  const righeAttese = [...amb.config.righe.base, ...(amb.config.righe[d.gruppoRighe] || [])];
  const righeDate = d.proprieta.map(r => r.id);
  if (JSON.stringify(righeAttese) !== JSON.stringify(righeDate)) ctx.errori.push(`${dove}: righe proprietà attese ${righeAttese.join(',')} ma trovate ${righeDate.join(',')}`);

  const nomi = `<section class="sezione" id="nomi" aria-labelledby="t-nomi"><h2 id="t-nomi"><span class="num">${N.nomi}</span> Nomi, sigla e famiglia</h2>
<dl class="nomi">
<dt>Nome italiano</dt><dd>${esc(d.nome)}</dd>
<dt>Sigla</dt><dd>${d.sigla ? esc(d.sigla) : '<span class="nd">n.d.</span>'}</dd>
<dt>Nome inglese</dt><dd><span lang="en">${esc(d.nomeOriginale)}</span>${testo(ctx, `{{c:lefteri:${m.lefteri.join('-')}}}`, dove + '.nomi')}</dd>
<dt>Sottocategoria</dt><dd>${collegamento(ctx, sez.slug, sez.titolo, dove)} › ${collegamento(ctx, sc.slug, sc.titolo, dove)} <span lang="en" class="originale-inline">(${esc(sc.originale)})</span></dd>
<dt>Famiglia</dt><dd>${testo(ctx, d.famiglia, dove + '.famiglia')}</dd>
</dl></section>`;

  const inBreve = `<section class="sezione" id="in-breve" aria-labelledby="t-breve"><h2 id="t-breve"><span class="num">${N['in-breve']}</span> In breve</h2>
${paragrafi(ctx, d.inBreve, dove + '.inBreve')}
${d.struttura ? `<aside class="aggiunge" aria-labelledby="t-struttura"><h3 id="t-struttura">${esc(d.struttura.titolo)}</h3>${paragrafi(ctx, d.struttura.paragrafi, dove + '.struttura')}</aside>` : ''}
</section>`;

  const schemi = d.schemi.map((s, i) => {
    const disegno = svg[s.id];
    if (!disegno) { ctx.errori.push(`${dove}: schema sconosciuto ${s.id}`); return ''; }
    return `<figure class="figura-schema">
${disegno(ctx, d, s)}
<figcaption><b>${esc(s.titolo)}.</b> ${testo(ctx, s.didascalia, `${dove}.schemi[${i}]`)}</figcaption>
</figure>`;
  }).join('\n');
  const schema = `<section class="sezione" id="schema" aria-labelledby="t-schema"><h2 id="t-schema"><span class="num">${N.schema}</span> Schema</h2>${schemi}</section>`;

  const righe = d.proprieta.map((r, i) => {
    const def = amb.config.definizioniRighe[r.id];
    return `<tr><th scope="row">${esc(def.nome)}${def.unita ? `<span class="unita">${esc(def.unita)}</span>` : ''}</th>
<td>${celle(ctx, r.lefteri, `${dove}.proprieta.${r.id}.lefteri`)}</td>
<td>${celle(ctx, r.delcurto, `${dove}.proprieta.${r.id}.delcurto`)}</td>
<td class="significa">${r.perIlProgetto ? testo(ctx, r.perIlProgetto, `${dove}.proprieta.${r.id}.perIlProgetto`) : ''}</td></tr>`;
  }).join('\n');
  const proprieta = `<section class="sezione" id="proprieta" aria-labelledby="t-prop"><h2 id="t-prop"><span class="num">${N.proprieta}</span> Proprietà</h2>
<p class="avvertenza">I valori sono riportati come nelle fonti, senza medie né conversioni; quando una fonte dà due valori diversi compaiono entrambi, con la pagina. <span class="nd">n.d.</span> = dato non disponibile.</p>
<div class="tabella-scorri"><table class="tabella-proprieta">
<thead><tr><th scope="col">Proprietà</th><th scope="col">Lefteri (2014)</th><th scope="col">Del Curto et al. (2015)</th><th scope="col">Che cosa significa per il progetto</th></tr></thead>
<tbody>${righe}</tbody></table></div>
${d.noteProprieta ? paragrafi(ctx, d.noteProprieta, dove + '.noteProprieta') : ''}
</section>`;

  const lista = (arr, k) => `<ul>${arr.map((p, i) => `<li>${testo(ctx, p, `${dove}.${k}[${i}]`)}</li>`).join('')}</ul>`;
  const proContro = `<section class="sezione" id="pro-contro" aria-labelledby="t-pc"><h2 id="t-pc"><span class="num">${N['pro-contro']}</span> Pro e contro</h2>
<div class="pro-contro"><div class="pro"><h3>Punti di forza</h3>${lista(d.pro, 'pro')}</div><div class="contro"><h3>Limiti</h3>${lista(d.contro, 'contro')}</div></div></section>`;

  const lavora = d.siLavoraCon && d.siLavoraCon.processi.length ? (() => {
    const base = amb.config.urlSitoProcessi;
    const verificati = new Map(compat.coppieDi(statoRelazioni, d.slug).map(x => [x.slugAltro, x.voce]));
    const voci = d.siLavoraCon.processi.map(p => {
      if (p.gemello && !amb.processiGemello.has(p.gemello)) ctx.errori.push(`${dove}: processo gemello inesistente ${p.gemello}`);
      // D4: link puntuale solo se la coppia è verificata
      const v = verificati.get(p.gemello);
      return v ? `<a href="${esc(v.url)}">${esc(p.nome)}</a>` : esc(p.nome);
    });
    return `<p class="si-lavora"><b>Si lavora con…</b> ${voci.join(', ')}. ${testo(ctx, d.siLavoraCon.fonte, dove + '.siLavoraCon')}${base ? '' : ` <span class="nota-gemello"><a href="${esc(amb.config.linkApprofondimentoProcessi)}">Per approfondire i processi</a></span>`}</p>`;
  })() : '';
  const applicazioni = `<section class="sezione" id="applicazioni" aria-labelledby="t-app"><h2 id="t-app"><span class="num">${N.applicazioni}</span> Applicazioni e prodotti</h2>
${paragrafi(ctx, d.applicazioni, dove + '.applicazioni')}${lavora}</section>`;

  const provenienza = d.provenienza && d.provenienza.length ? `<section class="sezione" id="provenienza" aria-labelledby="t-prov"><h2 id="t-prov"><span class="num">${N.provenienza}</span> Provenienza, costo e sostenibilità</h2>
${paragrafi(ctx, d.provenienza, dove + '.provenienza')}</section>` : `<section class="sezione" id="provenienza" aria-labelledby="t-prov"><h2 id="t-prov"><span class="num">${N.provenienza}</span> Provenienza, costo e sostenibilità</h2><p><span class="nd">n.d.</span> nelle due fonti.</p></section>`;

  const corpo = corpo10();
  function corpo10() {
    // 2. Riepilogo generato dai dati della scheda: solo conteggi e voci presenti, nessun testo nuovo sul materiale.
    const tutte = d.proprieta.flatMap(r => [r.lefteri, r.delcurto]).flatMap(v => Array.isArray(v) ? v : [v]);
    const conValore = d.proprieta.filter(r => [r.lefteri, r.delcurto].flatMap(v => Array.isArray(v) ? v : [v]).some(v => v && v.v !== 'n.d.')).length;
    const cs = compat.sezione(statoRelazioni, d.slug, { numero: N.compatibilita });
    ctx.errori.push(...cs.errori);
    const riepilogo = `<section class="sezione" id="riepilogo" aria-labelledby="t-riep"><h2 id="t-riep"><span class="num">${N.riepilogo}</span> Riepilogo</h2>
<p class="avvertenza">Riepilogo generato dai dati di questa scheda.</p>
<dl class="riepilogo">
<dt>Classificazione</dt><dd>${esc(sez.titolo)} › ${esc(sc.titolo)}</dd>
<dt>Proprietà con almeno un valore nelle fonti</dt><dd>${conValore} su ${d.proprieta.length} (${tutte.filter(v => v && v.v !== 'n.d.').length} valori riportati)</dd>
<dt>Processi compatibili verificati</dt><dd>${cs.numero ? `<a href="#compatibilita">${cs.numero}</a>` : 'nessuno per ora (in verifica)'}</dd>
<dt>Schemi</dt><dd>${d.schemi.length}</dd>
</dl></section>`;
    const prima = `<p class="categoria" style="background:color-mix(in srgb, var(--famiglia) 16%, white)">${esc(sc.titolo)}</p>
<h1>${esc(d.nome)}${d.sigla ? ` <span class="sigla">${esc(d.sigla)}</span>` : ''}</h1>
<p class="originale" lang="en">${esc(d.nomeOriginale)}</p>
<p class="conf-pulsante" data-confronta="${d.slug}" data-chiave="materiali-comparison" data-nome="${esc(d.nome)}" hidden><button type="button" aria-pressed="false">Aggiungi al confronto</button> <span class="conf-pulsante-stato"></span> <a href="confronto.html" hidden>Apri il confronto</a></p>
<script src="assets/confronto-pulsante.js" defer></script>
<p class="sintesi">${testo(ctx, d.sintesi, dove + '.sintesi')}</p>
<nav class="indice-scheda" aria-label="Sezioni della scheda"><ol>${TITOLI.map((t, i) => `<li><a href="#${SEZIONI[i]}">${t}</a></li>`).join('')}</ol></nav>
${nomi}${riepilogo}${inBreve}${schema}${proprieta}${proContro}${applicazioni}${cs.html}${provenienza}`;
    // 10. Fonti e note: generata per ultima, quando tutte le pagine citate sono registrate.
    const pp = libro => [...ctx.citate[libro]].sort((a, b) => a - b).join(', ');
    // Le note interne che citano unità non SI, dollari o sterline (dati che la scheda sceglie di non mostrare) restano
    // nei dati e nel rapporto della build, ma non nella pagina: lo stesso controllo vale per tutto il sito.
    const NON_SI = /°\s?F\b|\blbs?\b|ft³|\bft3\b|\bfeet\b|\binch(es)?\b|\bmph\b|\$|£/;
    const tutteNote = [...(d.conflitti || []), ...(d.dubbi || [])];
    const note = tutteNote.filter(x => !NON_SI.test(x));
    // i conflitti sono scritti nel formato interno «valore (lefteri p. 98) | valore (delcurto p. 303)»: solo la presentazione cambia
    const leggibile = x => x.replace(/\((lefteri|delcurto) p\. ([^)]+)\)/g, (_, l, p) => `(${FONTI[l].breve}, p. ${p})`).replace(/ \| /g, '; ');
    if (note.length < tutteNote.length) (amb.noteNonPubblicate = amb.noteNonPubblicate || []).push(...tutteNote.filter(x => NON_SI.test(x)).map(x => `${d.slug}: ${x}`));
    const fonti = `<section class="sezione" id="fonti" aria-labelledby="t-fonti"><h2 id="t-fonti"><span class="num">${N.fonti}</span> Fonti e note</h2>
<p class="avvertenza">Pagine citate in questa scheda; nel testo le sigle <abbr title="Lefteri, 2014">L</abbr> e <abbr title="Del Curto et al., 2015">DC</abbr> rimandano ai due libri.</p>
<ul class="fonti-scheda">
${ctx.citate.lefteri.size ? `<li>${FONTI.lefteri.apa} Pagine: ${pp('lefteri')}.</li>` : ''}
${ctx.citate.delcurto.size ? `<li>${FONTI.delcurto.apa} Pagine: ${pp('delcurto')}.</li>` : ''}
</ul>
${note.length ? `<h3>Note sui dati</h3><ul>${note.map(x => `<li>${esc(leggibile(x))}</li>`).join('')}</ul>` : ''}
</section>`;
    // navigazione precedente / successiva nell'ordine del manifest (ordine del libro)
    const schede = [...amb.manifest.values()].filter(x => x.tipo === 'scheda' && amb.costruite.has(x.slug));
    const k = schede.findIndex(x => x.slug === d.slug);
    const nav = (x, rel, et) => x ? `<a rel="${rel}" href="${x.slug}.html"><span class="pn-et">${et}</span> ${esc(x.titolo)}</a>` : '<span></span>';
    const precSucc = `<nav class="prec-succ" aria-label="Scheda precedente e successiva">${nav(schede[k - 1], 'prev', '← Precedente')}${nav(schede[k + 1], 'next', 'Successiva →')}</nav>`;
    return prima + fonti + precSucc;
  }
  return pagina(ctx, {
    titolo: `${d.nome}${d.sigla ? ' (' + d.sigla + ')' : ''}`,
    descrizione: `Scheda del materiale ${d.nome}: proprietà, pro e contro, applicazioni, con le fonti.`,
    briciole: [[sez.slug, sez.titolo], [sc.slug, sc.titolo], [null, d.sigla || d.nome]],
    colore, corpo, script: true, altroSito: statoRelazioni.config.gemello.url
  });
};
module.exports.SEZIONI = SEZIONI;
module.exports.controllaCompatibilita = (slug, html) => (statoRelazioni ? compat.controllaHtml(statoRelazioni, slug, html) : []);
