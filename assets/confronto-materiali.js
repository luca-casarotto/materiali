/* Comparatore del sito Materiali: celle, avvertenze, CSV e grafico originale «in stile Ashby».
   Il grafico mostra SOLO le schede scelte, con i valori numerici così come nelle fonti (intervalli come
   rettangoli, valori puntuali come simboli). Niente diagrammi copiati dai libri, niente grafici radar,
   nessuna classifica. Ogni scheda ha un simbolo diverso e un'etichetta: il colore non è l'unico segno. */
(function () {
  'use strict';
  var el = window.Confronto.el;
  var SIGLE = { lefteri: 'L', delcurto: 'DC' };
  var SIMBOLI = ['cerchio', 'quadrato', 'triangolo', 'rombo'];
  var NOMI_SIMBOLI = { cerchio: '●', quadrato: '■', triangolo: '▲', rombo: '◆' };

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
      if (x.esclusa) d.appendChild(el('span', { classe: 'conf-escluso', testo: 'non usato nei grafici: ' + x.esclusa }));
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
    if (c.stato === 'non-prevista') return [[s.nome, r.nome, r.unita || '', '', '', 'riga non prevista per questa scheda', '', '', '', '', '', '', '']];
    return c.celle.map(function (x) {
      return [s.nome, r.nome, r.unita || '', x.classe === 'nd' ? '' : x.v, x.u || '', x.etichettaClasse, (x.numeriBase || []).map(function (n) { return String(+n.toPrecision(6)).replace('.', ','); }).join('–'), x.unitaBase || '', x.originale || '',
        x.nota || '', x.daVerificare ? 'sì' : '', x.classe === 'nd' ? x.libroEsteso : x.libroEsteso + ', p. ' + x.pagina, x.esclusa || ''];
    });
  }

  // ---------- grafico ----------
  var NS = 'http://www.w3.org/2000/svg';
  function s(tag, attr, testo) { var e = document.createElementNS(NS, tag); Object.keys(attr || {}).forEach(function (k) { e.setAttribute(k, attr[k]); }); if (testo != null) e.textContent = testo; return e; }

  function creaGrafico(dati) {
    return {
      crea: function (radice) {
        var selX = el('select', { id: 'graf-x' }), selY = el('select', { id: 'graf-y' });
        var area = el('div', { classe: 'graf-area' });
        var msg = el('p', { classe: 'graf-msg', 'aria-live': 'polite' });
        var sez = el('section', { classe: 'conf-grafico', 'aria-labelledby': 'graf-t' }, [
          el('h2', { id: 'graf-t', testo: 'Grafico di due proprietà' }),
          el('p', { testo: dati.testi.grafico }),
          el('p', { classe: 'graf-scelte' }, [el('label', { 'for': 'graf-x', testo: 'Asse orizzontale' }), selX, el('label', { 'for': 'graf-y', testo: 'Asse verticale' }), selY]),
          msg, area]);
        radice.appendChild(sez);
        var scelte = [];
        var righe = dati.righe.filter(function (r) { return r.grafico; });
        function punti(slug, rid) {
          var c = dati.valori[slug][rid];
          return c && c.celle ? c.celle.filter(function (x) { return x.numeriBase && !x.esclusa && x.classe !== 'limite' && x.classe !== 'dipendente'; }) : [];
        }
        function opzioni() {
          [selX, selY].forEach(function (sel, i) {
            var prima = sel.value; sel.textContent = '';
            righe.forEach(function (r) {
              var n = scelte.filter(function (sl) { return punti(sl, r.id).length; }).length;
              var o = el('option', { value: r.id, testo: r.nome + ' (' + r.unitaBase + ') – dati per ' + n + ' di ' + scelte.length });
              if (n < 2) o.disabled = true;
              sel.appendChild(o);
            });
            var ok = [].filter.call(sel.options, function (o) { return !o.disabled; });
            if (prima && sel.querySelector('option[value="' + prima + '"]:not([disabled])')) sel.value = prima;
            else if (ok.length) sel.value = (ok[i] || ok[0]).value;
          });
        }
        function disegna() {
          area.textContent = '';
          if (scelte.length < 2) { msg.textContent = 'Scegli almeno due schede per vedere il grafico.'; return; }
          var rx = dati.righe.filter(function (r) { return r.id === selX.value; })[0], ry = dati.righe.filter(function (r) { return r.id === selY.value; })[0];
          if (!rx || !ry) { msg.textContent = 'Per queste schede non ci sono abbastanza valori numerici per un grafico.'; return; }
          if (rx.id === ry.id) { msg.textContent = 'Scegli due proprietà diverse.'; return; }
          var serie = scelte.map(function (sl, i) {
            var px = punti(sl, rx.id), py = punti(sl, ry.id), el2 = [];
            px.forEach(function (a) { py.forEach(function (b) { el2.push({ x: a, y: b }); }); });
            return { slug: sl, scheda: dati.schede.filter(function (x) { return x.slug === sl; })[0], simbolo: SIMBOLI[i], el: el2 };
          }).filter(function (x) { return x.el.length; });
          if (serie.length < 2) { msg.textContent = 'Solo ' + serie.length + ' scheda ha valori numerici per entrambe le proprietà: servono almeno due schede.'; return; }
          var mancano = scelte.length - serie.length;
          var avv = [];
          if (mancano) avv.push(mancano === 1 ? '1 scheda non ha valori numerici per entrambe le proprietà e non compare.' : mancano + ' schede non hanno valori numerici per entrambe le proprietà e non compaiono.');
          [rx, ry].forEach(function (r) {
            if (r.id !== 'resistenza') return;
            var g = {}; serie.forEach(function (se) { se.el.forEach(function (e) { g[(r === rx ? e.x : e.y).grandezza || 'non specificata'] = 1; }); });
            if (Object.keys(g).length > 1) avv.push('Resistenza: grandezze diverse (' + Object.keys(g).join(', ') + '): il confronto è solo indicativo.');
          });
          msg.textContent = avv.join(' ');
          area.appendChild(svgGrafico(rx, ry, serie, area.clientWidth));
        }
        selX.addEventListener('change', disegna); selY.addEventListener('change', disegna);
        var attesa; window.addEventListener('resize', function () { clearTimeout(attesa); attesa = setTimeout(disegna, 200); });
        return { aggiorna: function (sc) { scelte = sc; opzioni(); disegna(); } };
      }
    };
  }

  function scala(valori, a, b) {
    var min = Math.min.apply(null, valori), max = Math.max.apply(null, valori);
    var log = min > 0 && max / min >= 20;
    if (log) {
      var l0 = Math.floor(Math.log10(min)), l1 = Math.ceil(Math.log10(max)); if (l1 === l0) l1++;
      var tacche = []; for (var k = l0; k <= l1; k++) tacche.push(Math.pow(10, k));
      return { log: true, f: function (v) { return a + (Math.log10(v) - l0) / (l1 - l0) * (b - a); }, tacche: tacche };
    }
    var pad = (max - min) * 0.1 || Math.abs(max) * 0.1 || 1, lo = min - pad, hi = max + pad;
    if (min >= 0 && lo < 0) lo = 0;
    var passo = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4)));
    [1, 2, 5, 10].some(function (m) { if ((hi - lo) / (passo * m) <= 6) { passo *= m; return true; } return false; });
    var t = []; for (var v = Math.ceil(lo / passo) * passo; v <= hi + 1e-9; v += passo) t.push(+v.toPrecision(6));
    return { log: false, f: function (v) { return a + (v - lo) / (hi - lo) * (b - a); }, tacche: t };
  }
  function fmt(v) { return Math.abs(v) >= 10000 ? v.toExponential(0).replace('e+', '·10^') : String(+v.toPrecision(4)).replace('.', ','); }

  function svgGrafico(rx, ry, serie, larghezza) {
    // su schermi stretti il disegno si fa più piccolo invece di essere rimpicciolito: il testo resta leggibile
    var W = Math.max(320, Math.min(720, larghezza || 720)), H = W < 520 ? 380 : 460, L = W < 520 ? 72 : 90, R = 20, T = 20, B = 70;
    var vx = [], vy = [];
    serie.forEach(function (se) { se.el.forEach(function (e) { vx = vx.concat(e.x.numeriBase); vy = vy.concat(e.y.numeriBase); }); });
    var sx = scala(vx, L, W - R), sy = scala(vy, H - B, T);
    var id = 'g' + rx.id + ry.id;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-labelledby': id + '-t ' + id + '-d', 'class': 'graf-svg' });
    svg.appendChild(s('title', { id: id + '-t' }, ry.nome + ' in funzione di ' + rx.nome));
    var desc = serie.map(function (se) {
      return se.scheda.nome + ': ' + se.el.map(function (e) { return rx.nome + ' ' + descr(e.x) + ', ' + ry.nome + ' ' + descr(e.y); }).join('; ');
    }).join('. ');
    svg.appendChild(s('desc', { id: id + '-d' }, desc));
    // griglia e assi
    sx.tacche.forEach(function (v) { var x = sx.f(v); svg.appendChild(s('line', { x1: x, x2: x, y1: T, y2: H - B, 'class': 'graf-griglia' })); svg.appendChild(s('text', { x: x, y: H - B + 18, 'text-anchor': 'middle', 'class': 'graf-tacca' }, fmt(v))); });
    sy.tacche.forEach(function (v) { var y = sy.f(v); svg.appendChild(s('line', { x1: L, x2: W - R, y1: y, y2: y, 'class': 'graf-griglia' })); svg.appendChild(s('text', { x: L - 8, y: y + 4, 'text-anchor': 'end', 'class': 'graf-tacca' }, fmt(v))); });
    svg.appendChild(s('rect', { x: L, y: T, width: W - L - R, height: H - T - B, 'class': 'graf-cornice' }));
    svg.appendChild(s('text', { x: (L + W - R) / 2, y: H - 22, 'text-anchor': 'middle', 'class': 'graf-asse' }, rx.nome + ' (' + rx.unitaBase + (rx.id === 'costo' ? ', prezzi 2014/15' : '') + ')' + (sx.log ? ', scala logaritmica' : '')));
    svg.appendChild(s('text', { x: 18, y: (T + H - B) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 18 ' + (T + H - B) / 2 + ')', 'class': 'graf-asse' }, ry.nome + ' (' + ry.unitaBase + (ry.id === 'costo' ? ', prezzi 2014/15' : '') + ')' + (sy.log ? ', scala logaritmica' : '')));
    serie.forEach(function (se, i) {
      var g = s('g', { 'class': 'graf-serie graf-serie-' + i });
      se.el.forEach(function (e) {
        var x0 = sx.f(e.x.numeriBase[0]), x1 = sx.f(e.x.numeriBase[e.x.numeriBase.length - 1]);
        var y0 = sy.f(e.y.numeriBase[0]), y1 = sy.f(e.y.numeriBase[e.y.numeriBase.length - 1]);
        var tit = se.scheda.nome + ': ' + descr(e.x) + '; ' + descr(e.y);
        var incerto = segni(e.x).length || segni(e.y).length;
        if (x1 - x0 > 1 || y0 - y1 > 1) {
          var r = s('rect', { x: x0 - 3, y: y1 - 3, width: Math.max(6, x1 - x0 + 6), height: Math.max(6, y0 - y1 + 6), rx: 4, 'class': 'graf-intervallo' });
          r.appendChild(s('title', {}, tit)); g.appendChild(r);
        }
        var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, m = simbolo(se.simbolo, cx, cy);
        if (incerto) m.setAttribute('class', 'graf-simbolo graf-incerto');
        m.appendChild(s('title', {}, tit)); g.appendChild(m);
      });
      var e0 = se.el[0], lx = (sx.f(e0.x.numeriBase[0]) + sx.f(e0.x.numeriBase[e0.x.numeriBase.length - 1])) / 2, ly = (sy.f(e0.y.numeriBase[0]) + sy.f(e0.y.numeriBase[e0.y.numeriBase.length - 1])) / 2;
      g.appendChild(s('text', { x: Math.min(lx + 9, W - R - 4), y: ly - 9, 'text-anchor': lx > W - 140 ? 'end' : 'start', 'class': 'graf-etichetta' }, se.scheda.sigla || se.scheda.nome));
      svg.appendChild(g);
    });
    var fig = el('figure', { classe: 'graf-figura' });
    fig.appendChild(svg);
    fig.appendChild(el('figcaption', { testo: 'Legenda: ' + serie.map(function (se) { return NOMI_SIMBOLI[se.simbolo] + ' ' + se.scheda.nome; }).join(' · ') + '. I rettangoli indicano intervalli; un materiale con valori di due fonti compare più volte. Simbolo vuoto: almeno uno dei due valori è indicativo («circa»), riferito alla famiglia o da verificare. Valori, fonti e pagine sono nella tabella di confronto.' + [rx.notaAsse, ry.notaAsse].filter(Boolean).map(function (t) { return ' ' + t; }).join('') }));
    return fig;
  }
  function segni(x) {
    var a = [];
    if (x.classe === 'indicativo') a.push('valore indicativo');
    if (x.famiglia) a.push('riferito alla famiglia');
    if (x.daVerificare) a.push('da verificare');
    return a;
  }
  function descr(x) { var g = segni(x); return x.v + ' ' + (x.u || '') + (g.length ? ' [' + g.join(', ') + ']' : '') + ' (' + x.libroEsteso + ', p. ' + x.pagina + ')'; }
  function simbolo(tipo, x, y) {
    var r = 6;
    if (tipo === 'cerchio') return s('circle', { cx: x, cy: y, r: r, 'class': 'graf-simbolo' });
    if (tipo === 'quadrato') return s('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, 'class': 'graf-simbolo' });
    if (tipo === 'triangolo') return s('polygon', { points: [x, y - r - 1, x + r + 1, y + r, x - r - 1, y + r].join(' '), 'class': 'graf-simbolo' });
    return s('polygon', { points: [x, y - r - 2, x + r + 2, y, x, y + r + 2, x - r - 2, y].join(' '), 'class': 'graf-simbolo' });
  }

  fetch('assets/confronto-dati.json').then(function (r) { return r.json(); }).then(function (dati) {
    var radice = document.getElementById('confronto');
    radice.textContent = '';
    window.Confronto.avvia({ dati: dati, radice: radice, cella: cella, avvisiRiga: avvisiRiga, righeCSV: righeCSV, grafico: creaGrafico(dati) });
  }).catch(function () {
    document.getElementById('confronto').textContent = 'Non è stato possibile caricare i dati del confronto.';
  });
})();
