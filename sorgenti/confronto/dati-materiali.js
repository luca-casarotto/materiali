// Prepara i dati del comparatore (assets/confronto-dati.json) e la pagina confronto.html.
// Legge solo i dati già caricati dalla build (dopo la conversione delle sterline). Non include le note interne
// («dubbi»): solo i valori come nelle schede, con fonte, nota del valore e classificazione.
'use strict';
const fs = require('fs');
const path = require('path');
const { classifica, ETICHETTE, UNITA } = require('./classifica');

const REGOLE = JSON.parse(fs.readFileSync(path.join(__dirname, 'regole-grafici.json'), 'utf8'));

// testo semplice dai marcatori dei dati: {{c:...}} tolto, {{l:slug|testo}} -> testo, {{t:t|d}} -> t (d), *corsivo*
const piano = s => String(s || '')
  .replace(/\{\{cv?:[^}]+\}\}/g, '').replace(/\{\{l:[a-z0-9-]+\|([^}]+)\}\}/g, '$1').replace(/\{\{t:([^|}]+)\|([^}]+)\}\}/g, '$1 ($2)')
  .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/ +(?=[.,;:!?)])/g, '').replace(/\s{2,}/g, ' ').trim();

function genera(schede, amb, FONTI) {
  const { config, manifest } = amb;
  const errori = [];
  const cambio = config.cambio.euroPerSterlina;
  const ordineRighe = [...config.righe.base, ...config.righe.polimeri];
  const righe = ordineRighe.map(id => {
    const def = config.definizioniRighe[id];
    return { id, nome: def.nome, unita: def.unita === 'come nella fonte' ? '' : def.unita, grafico: !!UNITA[id], unitaBase: UNITA[id] ? UNITA[id].base : undefined,
      notaAsse: id === 'costo' ? 'Costo: prezzi delle fonti del 2014/15; quelli del Lefteri sono convertiti da sterline a euro al cambio medio 2014–2015 (' + String(cambio).replace('.', ',') + ' €/£).' : undefined };
  });
  const regoleUsate = new Set();
  const grandezze = REGOLE.grandezzeResistenza.map(g => ({ chiave: g.chiave, re: new RegExp(g.cerca, 'i') }));
  const perSlug = new Map(schede.map(d => [d.slug, d]));
  const ordinate = [...manifest.values()].filter(m => m.tipo === 'scheda' && perSlug.has(m.slug));
  const valori = {};
  for (const m of ordinate) {
    const d = perSlug.get(m.slug);
    const v = valori[d.slug] = {};
    for (const r of d.proprieta) {
      v[r.id] = { celle: [] };
      for (const libro of ['lefteri', 'delcurto']) for (const x of [].concat(r[libro])) {
        const c = classifica(r.id, x, cambio);
        if (c.avviso && c.classe !== 'qualitativo' && !/non convertibile|assente/.test(c.avviso)) errori.push(`confronto: ${d.slug}.${r.id}: ${c.avviso}`);
        if (c.classe === 'nd') { v[r.id].celle.push({ libro, libroEsteso: FONTI[libro].breve, classe: 'nd', etichettaClasse: ETICHETTE.nd, confronto: 'n.d.' }); continue; }
        const nota = piano(x.nota);
        const cella = {
          libro, libroEsteso: FONTI[libro].breve, pagina: x.fonte.pagina, v: x.v, u: x.u || '', classe: c.classe, etichettaClasse: ETICHETTE[c.classe],
          numeri: c.numeri, numeriBase: c.numeriBase, unitaBase: c.unitaBase, limite: c.limite, nota: nota || undefined,
          daVerificare: x.daVerificare || undefined, originale: x.originale || undefined, confronto: `${x.v} ${x.u || ''}`.trim(),
        };
        if (r.id === 'resistenza') { const g = grandezze.find(g => g.re.test(nota)); if (g) cella.grandezza = g.chiave; }
        if (nota.includes(REGOLE.valoriDiFamiglia)) cella.famiglia = true;
        const regola = REGOLE.escluseDaiGrafici.find(e => e.scheda === d.slug && e.riga === r.id && e.libro === libro && String(e.pagina) === String(x.fonte.pagina));
        if (regola) { cella.esclusa = regola.motivo; regoleUsate.add(regola); }
        v[r.id].celle.push(cella);
      }
    }
  }
  REGOLE.escluseDaiGrafici.filter(e => !regoleUsate.has(e)).forEach(e => errori.push(`confronto: regola senza cella ${e.scheda}.${e.riga} ${e.libro} p. ${e.pagina}`));

  // gruppi: le sottocategorie nell'ordine del manifest
  const gruppi = [...manifest.values()].filter(m => m.tipo === 'sottocategoria')
    .map(sc => ({ id: sc.slug, titolo: sc.titolo, voci: ordinate.filter(m => m.sottocategoria === sc.slug).map(m => m.slug) }))
    .filter(g => g.voci.length);
  const elenco = ordinate.map(m => {
    const d = perSlug.get(m.slug);
    return { slug: d.slug, nome: d.nome, sigla: d.sigla || '', altriNomi: d.nomeOriginale, url: d.slug + '.html', sottotitolo: manifest.get(m.sottocategoria).titolo };
  });

  // conteggio delle coppie di assi utilizzabili (almeno due schede con numeri su entrambi gli assi)
  const usabile = (slug, rid) => (valori[slug][rid] || { celle: [] }).celle.some(c => c.numeriBase && !c.esclusa && c.classe !== 'limite');
  const graf = righe.filter(r => r.grafico);
  const coppie = [];
  for (let i = 0; i < graf.length; i++) for (let j = i + 1; j < graf.length; j++) {
    const n = elenco.filter(s => usabile(s.slug, graf[i].id) && usabile(s.slug, graf[j].id)).length;
    coppie.push({ x: graf[i].id, y: graf[j].id, schede: n });
  }

  const dati = {
    sito: 'materiali', chiaveMemoria: 'materiali-comparison', generato: 'build', righe, gruppi, schede: elenco, valori,
    testi: {
      titoloScelta: 'Scegli da 2 a 4 materiali',
      istruzioni: 'Apri un gruppo e spunta i materiali. La scelta resta salvata in questo browser e nell’indirizzo della pagina, che puoi condividere.',
      etichettaFiltro: 'Cerca un materiale', segnapostoFiltro: 'es. pino, ABS, rame…',
      selezionaAlmeno: 'Scegli almeno due materiali per vedere il confronto.', intestazioneRighe: 'Proprietà',
      nessunaRiga: 'Nessuna proprietà con dati per tutte le schede scelte: togli l’opzione «Solo le proprietà con dati per tutte le schede».',
      avvertenza: 'I valori sono riportati come nelle schede, con la fonte e la pagina (L = Lefteri, 2014; DC = Del Curto et al., 2015). Le fonti non indicano sempre il metodo di prova: valori di libri diversi o di grandezze diverse (per esempio limite elastico e sforzo di rottura) non sono direttamente confrontabili. Il confronto non indica quale materiale sia migliore: dipende dal progetto.',
      grafico: 'Grafico originale in stile Ashby: mostra solo i materiali scelti e solo i valori numerici delle fonti, nell’unità indicata sull’asse (le conversioni sono esatte; l’unità originale è nella tabella). Gli intervalli sono rettangoli. Si possono scegliere solo le proprietà con dati per almeno due dei materiali scelti; i valori indicati come «non usato nei grafici» nella tabella sono esclusi.',
    },
    csv: {
      intestazione: ['Materiale', 'Proprietà', 'Unità della riga', 'Valore come nella fonte', 'Unità del valore', 'Tipo di dato', 'Valore in unità di confronto', 'Unità di confronto', 'Valore originale (prima della conversione in euro)', 'Nota', 'Da verificare', 'Fonte e pagina', 'Escluso dai grafici'],
      fonti: 'Lefteri, C. (2014). Materials for design. Laurence King. — Del Curto, B., Marano, C., & Pedeferri, M. P. (A cura di). (2015). Materiali per il design. CEA. Prezzi del 2014/15; prezzi del Lefteri convertiti da sterline a euro al cambio medio 2014–2015 (' + String(cambio).replace('.', ',') + ' €/£).',
      nomeFile: 'confronto-materiali-{schede}.csv',
    },
  };
  return { dati, errori, coppie };
}

module.exports = { genera, piano };
