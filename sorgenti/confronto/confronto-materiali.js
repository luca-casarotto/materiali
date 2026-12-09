/* Comparatore del sito Materiali: celle, avvertenze e CSV. Solo tabella: i valori restano come nelle
   fonti, con libro e pagina; nessun grafico, nessuna classifica. */
(function () {
  'use strict';
  var el = window.Confronto.el;
  var SIGLE = { lefteri: 'L', delcurto: 'DC' };

  function rif(c) { return el('span', { classe: 'rif' }, [el('abbr', { title: c.libroEsteso, testo: SIGLE[c.libro] }), ' ' + String(c.pagina).replace(/-/g, '–')]); }

  function cella(c) {
    if (c.stato === 'non-prevista') return el('span', { classe: 'conf-np', testo: 'riga non prevista per questa scheda' });
    var box = el('div', { classe: 'conf-celle' });
    c.celle.forEach(function (x) {
      var d = el('div', { classe: 'conf-valore' });
      if (x.classe === 'nd') { d.appendChild(el('span', { classe: 'nd', testo: 'n.d.' })); d.appendChild(document.createTextNode(' ')); d.appendChild(el('span', { classe: 'rif' }, [el('abbr', { title: x.libroEsteso, testo: SIGLE[x.libro] })])); box.appendChild(d); return; }
      d.appendChild(el('span', { classe: 'valore', testo: x.v + (x.u ? ' ' + x.u : '') }));
      d.appendChild(document.createTextNode(' '));
      d.appendChild(rif(x));
      if (x.classe !== 'puntuale' && x.classe !== 'qualitativo') d.appendChild(el('span', { classe: 'conf-classe', testo: x.etichettaClasse }));
      if (x.grandezza) d.appendChild(el('span', { classe: 'conf-classe', testo: x.grandezza }));
      if (x.famiglia) d.appendChild(el('span', { classe: 'conf-classe', testo: 'valore riferito alla famiglia' }));
      if (x.nota) d.appendChild(el('span', { classe: 'nota-valore', testo: x.nota }));
      if (x.daVerificare) d.appendChild(el('span', { classe: 'da-verificare', testo: 'da verificare' }));
      box.appendChild(d);
    });
    return box;
  }

  function avvisiRiga(r, celle) {
    var a = [], piene = [];
    celle.forEach(function (c) { if (c.celle) c.celle.forEach(function (x) { if (x.classe !== 'nd') piene.push(x); }); });
    if (piene.length < 2) return a;
    var libri = {}; piene.forEach(function (x) { libri[x.libro] = 1; });
    if (Object.keys(libri).length > 1) a.push('fonti diverse: valori da libri diversi, confronto indicativo');
    var num = piene.filter(function (x) { return x.numeri; }).length;
    if (num && num < piene.length) a.push('dati non omogenei: numeri e descrizioni');
    var unita = {}; piene.forEach(function (x) { if (x.numeri) unita[x.unitaBase || ('?' + x.u)] = 1; });
    if (Object.keys(unita).length > 1) a.push('unità non convertibili fra loro');
    var gr = {}; piene.forEach(function (x) { gr[x.grandezza || 'non specificata'] = 1; });
    if (r.id === 'resistenza' && Object.keys(gr).length > 1) a.push('grandezze diverse: ' + Object.keys(gr).join(', '));
    if (piene.some(function (x) { return x.famiglia; })) a.push('alcuni valori sono riferiti alla famiglia');
    if (r.id === 'costo') a.push('prezzi delle fonti (2014/15); Lefteri convertito da sterline a euro');
    return a;
  }

  function righeCSV(s, r, c) {
    if (c.stato === 'non-prevista') return [[s.nome, r.nome, r.unita || '', '', '', 'riga non prevista per questa scheda', '', '', '', '', '', '']];
    return c.celle.map(function (x) {
      return [s.nome, r.nome, r.unita || '', x.classe === 'nd' ? '' : x.v, x.u || '', x.etichettaClasse, (x.numeriBase || []).map(function (n) { return String(+n.toPrecision(6)).replace('.', ','); }).join('–'), x.unitaBase || '', x.originale || '',
        x.nota || '', x.daVerificare ? 'sì' : '', x.classe === 'nd' ? x.libroEsteso : x.libroEsteso + ', p. ' + x.pagina];
    });
  }

  fetch('assets/confronto-dati.json').then(function (r) { return r.json(); }).then(function (dati) {
    var radice = document.getElementById('confronto');
    radice.textContent = '';
    window.Confronto.avvia({ dati: dati, radice: radice, cella: cella, avvisiRiga: avvisiRiga, righeCSV: righeCSV });
  }).catch(function () {
    document.getElementById('confronto').textContent = 'Non è stato possibile caricare i dati del confronto.';
  });
})();
