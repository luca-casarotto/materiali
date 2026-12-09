// Interazioni del sito: animazioni 2D con pausa, curva sforzo-deformazione, grafico dei 12 materiali.
// Rispetta prefers-reduced-motion: con la riduzione attiva le animazioni partono ferme.
(function () {
  'use strict';
  var ridotto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Animazioni con pulsante Pausa/Avvia ----
  document.querySelectorAll('[data-anim]').forEach(function (box) {
    var btn = box.querySelector('.btn-anim');
    function imposta(ferma) {
      box.classList.toggle('in-pausa', ferma);
      if (btn) { btn.textContent = ferma ? 'Avvia' : 'Pausa'; btn.setAttribute('aria-pressed', ferma ? 'true' : 'false'); }
      box.dispatchEvent(new CustomEvent(ferma ? 'pausa' : 'avvia'));
    }
    imposta(ridotto);
    if (btn) btn.addEventListener('click', function () { imposta(!box.classList.contains('in-pausa')); });
  });

  // ---- Curva sforzo-deformazione: scelta del comportamento e punto che percorre la curva ----
  document.querySelectorAll('[data-curva]').forEach(function (box) {
    if (!box.classList.contains('curva-interattiva')) return;
    var punto = box.querySelector('.punto-prova');
    var attuale = 'elastico', t = 0, ultimo = null, raf = null;
    function percorso() { return box.querySelector('g[data-curva="' + attuale + '"] .linea-curva'); }
    function disegna() {
      var p = percorso(); if (!p || !punto) return;
      var L = p.getTotalLength(), q = p.getPointAtLength(L * t);
      punto.setAttribute('cx', q.x); punto.setAttribute('cy', q.y);
    }
    function passo(ora) {
      if (ultimo !== null) t = (t + (ora - ultimo) / 4000) % 1;
      ultimo = ora; disegna(); raf = requestAnimationFrame(passo);
    }
    function avvia() { if (raf === null) { ultimo = null; raf = requestAnimationFrame(passo); } }
    function ferma() { if (raf !== null) cancelAnimationFrame(raf); raf = null; t = t || 1; disegna(); }
    box.addEventListener('avvia', avvia);
    box.addEventListener('pausa', ferma);
    box.querySelectorAll('.btn-curva').forEach(function (b) {
      b.addEventListener('click', function () {
        attuale = b.getAttribute('data-mostra');
        box.querySelectorAll('.btn-curva').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        box.querySelectorAll('g[data-curva]').forEach(function (g) { if (g.getAttribute('data-curva') === attuale) g.removeAttribute('hidden'); else g.setAttribute('hidden', ''); });
        if (raf === null) { t = 1; disegna(); }
      });
    });
    if (box.classList.contains('in-pausa')) { t = 1; disegna(); } else avvia();
  });

  // ---- Grafico dei dodici materiali con selettore ----
  var NS = 'http://www.w3.org/2000/svg';
  function el(nome, attr, testo) {
    var e = document.createElementNS(NS, nome);
    for (var k in attr) e.setAttribute(k, attr[k]);
    if (testo !== undefined) e.textContent = testo;
    return e;
  }
  document.querySelectorAll('[data-dodici]').forEach(function (box) {
    var dati = JSON.parse(box.querySelector('.dati-dodici').textContent);
    var sel = box.querySelector('.sel-proprieta');
    var area = box.querySelector('.area-grafico');
    function disegna() {
      var p = dati.proprieta[+sel.value];
      var W = 760, alt = 28, top = 8, L = 210, R = 620, H = top + dati.materiali.length * alt + 34;
      var num = p.valori.filter(function (v) { return v !== null && v > 0; });
      var max = Math.max.apply(null, num), min = Math.min.apply(null, num);
      var lo = p.log ? Math.log10(min) - 0.3 : 0, hi = p.log ? Math.log10(max) : max;
      function lung(v) { if (v === null || v <= 0) return 0; return ((p.log ? Math.log10(v) : v) - lo) / (hi - lo) * (R - L); }
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'class': 'schema', 'aria-label': p.nome + ' dei dodici materiali: ' + dati.materiali.map(function (m, i) { return m + ' ' + p.testi[i]; }).join('; ') });
      svg.appendChild(el('line', { x1: L, y1: top, x2: L, y2: H - 28, 'class': 'asse-pieno' }));
      dati.materiali.forEach(function (m, i) {
        var y = top + i * alt, v = p.valori[i], w = lung(v);
        svg.appendChild(el('text', { x: L - 10, y: y + 18, 'text-anchor': 'end', 'class': 'et' }, m));
        if (v !== null && v > 0) svg.appendChild(el('rect', { x: L, y: y + 5, width: Math.max(w, 2), height: alt - 10, 'class': 'barra' }));
        svg.appendChild(el('text', { x: L + Math.max(w, 0) + 8, y: y + 18, 'class': v === null ? 'et-nd' : 'et' }, p.testi[i]));
      });
      svg.appendChild(el('text', { x: L, y: H - 8, 'class': 'et' }, p.unita + (p.log ? ' · scala logaritmica' : '')));
      area.innerHTML = '';
      area.appendChild(svg);
    }
    sel.addEventListener('change', disegna);
    disegna();
  });

  // ---- Filtro degli indici (Indice A–Z, Glossario): senza JS l'elenco resta tutto visibile ----
  function normalizza(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  document.querySelectorAll('[data-filtro]').forEach(function (box) {
    var id = box.getAttribute('data-filtro');
    var campo = document.getElementById(id);
    var area = document.querySelector('[data-filtrabile="' + id + '"]');
    var esito = box.querySelector('p');
    if (!campo || !area) return;
    var voci = area.querySelectorAll('[data-cerca]');
    var testoIniziale = esito.textContent;
    box.hidden = false;
    campo.addEventListener('input', function () {
      var q = normalizza(campo.value), n = 0;
      voci.forEach(function (v) { var ok = !q || v.getAttribute('data-cerca').indexOf(q) !== -1; v.hidden = !ok; if (ok) n++; });
      area.querySelectorAll('.indice-gruppo').forEach(function (g) { g.hidden = !g.querySelector('[data-cerca]:not([hidden])'); });
      esito.textContent = q ? (n === 0 ? 'Nessun risultato' : n === 1 ? '1 risultato' : n + ' risultati') : testoIniziale;
    });
  });
})();

// ---- Aree che scorrono in orizzontale (fase E, identico nei due siti): raggiungibili da tastiera
// solo quando scorrono davvero, con un nome preso dal titolo dello schema o della tabella ----
(function () {
  'use strict';
  var aree = [].slice.call(document.querySelectorAll('.schema-scorri, .tabella-scorri'));
  if (!aree.length) return;
  function nome(a) {
    var t = a.querySelector('svg > title, caption');
    return (t && t.textContent.trim()) || (a.classList.contains('schema-scorri') ? 'Schema' : 'Tabella');
  }
  function aggiorna() {
    aree.forEach(function (a) {
      if (a.scrollWidth > a.clientWidth + 1) {
        a.setAttribute('tabindex', '0'); a.setAttribute('role', 'region');
        a.setAttribute('aria-label', nome(a) + ' (scorre in orizzontale)');
      } else if (a.getAttribute('role') === 'region') {
        a.removeAttribute('tabindex'); a.removeAttribute('role'); a.removeAttribute('aria-label');
      }
    });
  }
  aggiorna();
  var attesa; window.addEventListener('resize', function () { clearTimeout(attesa); attesa = setTimeout(aggiorna, 200); });
})();

// ---- Stampa (fase E, identico nei due siti): i riquadri chiusi si aprono, così tabelle e fonti finiscono sulla carta ----
(function () {
  'use strict';
  var aperti = [];
  window.addEventListener('beforeprint', function () {
    aperti = [].filter.call(document.querySelectorAll('details:not([open])'), function (d) { d.open = true; return true; });
  });
  window.addEventListener('afterprint', function () { aperti.forEach(function (d) { d.open = false; }); aperti = []; });
})();
