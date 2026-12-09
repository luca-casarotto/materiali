// Schemi 2D originali (SVG). I numeri disegnati vengono SOLO dai dati della pagina,
// che hanno già la loro fonte: qui non si scrivono valori a mano.
'use strict';
const { esc, valore } = require('./comuni');

let n = 0;
const uid = p => `${p}-${++n}`;

// "circa −10" -> -10 ; "0,90–0,91" -> 0.9 ; "1,30" -> 1.3
function numero(v) {
  const m = String(v).replace(/−/g, '-').match(/-?\d+(?:[.,]\d+)?/);
  return m ? parseFloat(m[0].replace(',', '.')) : null;
}
const riga = (d, id) => d.proprieta.find(r => r.id === id);
const primo = x => (Array.isArray(x) ? x[0] : x);

// ---------- Scheda: posizione delle temperature caratteristiche ----------
function scalaTemperature(ctx, d) {
  const punti = [];
  const metti = (id, libro, etichetta) => {
    const r = riga(d, id); if (!r) return;
    const val = primo(r[libro]); if (!val || val.v === 'n.d.') return;
    const x = numero(val.v); if (x === null) return;
    punti.push({ x, etichetta, libro, testo: val.v + (val.u ? ' ' + val.u : '') });
  };
  metti('tg', 'delcurto', 'Tg');
  metti('tmax', 'delcurto', 'T max d’impiego');
  metti('rammollimento', 'lefteri', 'Rammollimento');
  metti('tm', 'delcurto', 'Tm');
  if (!punti.length) { ctx.errori.push(`${d.slug}: scalaTemperature senza valori`); return ''; }
  const min = Math.min(0, ...punti.map(p => p.x)) - 30, max = Math.max(...punti.map(p => p.x)) + 30;
  const W = 760, H = 270, L = 40, Rr = 720, Y = 160;
  const X = t => L + (t - min) / (max - min) * (Rr - L);
  const id = uid('temp');
  punti.sort((a, b) => a.x - b.x);
  const conta = { delcurto: 0, lefteri: 0 };
  const segni = punti.map(p => {
    const sopra = p.libro === 'delcurto';
    const dy = sopra ? -1 : 1;
    const k = conta[p.libro]++;
    const livello = sopra ? (k % 2 ? 85 : 40) : (k % 2 ? 75 : 30);
    const ly = Y + dy * livello;
    return `<g class="segno ${p.libro}"><line x1="${X(p.x)}" y1="${Y}" x2="${X(p.x)}" y2="${ly + (sopra ? 26 : -18)}" class="richiamo"/>
<circle cx="${X(p.x)}" cy="${Y}" r="6" class="pt-dc"/>
<text x="${X(p.x)}" y="${ly}" text-anchor="middle" class="et-forte">${esc(p.etichetta)}</text>
<text x="${X(p.x)}" y="${ly + 19}" text-anchor="middle" class="et">${esc(p.testo)}</text></g>`;
  }).join('');
  const tg = punti.find(p => p.etichetta === 'Tg'), tm = punti.find(p => p.etichetta === 'Tm');
  const fascia = tg && tm ? `<rect x="${X(tg.x)}" y="${Y - 10}" width="${X(tm.x) - X(tg.x)}" height="20" class="fascia-tenace"/>
<text x="${(X(tg.x) + X(tm.x)) / 2}" y="${Y + 4}" text-anchor="middle" class="et-fascia">fase amorfa gommosa + cristalli</text>` : '';
  return `<div class="schema-scorri"><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Temperature caratteristiche di ${esc(d.nome)}</title>
<desc id="${id}-d">${punti.map(p => `${p.etichetta}: ${p.testo}`).join('; ')}.</desc>
<line x1="${L}" y1="${Y}" x2="${Rr}" y2="${Y}" class="asse-pieno"/>
<polygon points="${Rr},${Y - 6} ${Rr + 12},${Y} ${Rr},${Y + 6}" class="riempi-testo"/>
${fascia}
<line x1="${X(0)}" y1="${Y - 14}" x2="${X(0)}" y2="${Y + 14}" class="zero"/><text x="${X(0)}" y="${Y + 52}" text-anchor="middle" class="et">0 °C</text>
${segni}
<text x="${Rr + 12}" y="${Y - 12}" text-anchor="end" class="et">T</text>
</svg></div>`;
}

// ---------- Scheda PP: cerniera a film (animata, con pausa) ----------
function cernieraFilm() {
  const id = uid('cern');
  return `<div class="animazione cerniera" data-anim>
<div class="schema-scorri"><svg viewBox="0 0 640 330" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Tappo con cerniera a film</title>
<desc id="${id}-d">Sezione di un tappo: corpo e coperchio sono un pezzo unico collegato da una lamina sottile che si piega quando il coperchio si apre.</desc>
<rect x="200" y="200" width="160" height="100" rx="10" class="m-finito contorno"/>
<rect x="250" y="190" width="60" height="14" class="cavita contorno"/>
<text x="280" y="258" text-anchor="middle" class="et-chiaro">corpo</text>
<g class="solo-ridotto"><rect x="200" y="166" width="160" height="28" rx="8" class="coperchio-aperto" transform="rotate(105 362 194)"/><text x="300" y="60" class="et">coperchio aperto</text></g>
<g class="coperchio-anim">
<rect x="200" y="166" width="160" height="28" rx="8" class="m-finito contorno"/>
<text x="280" y="186" text-anchor="middle" class="et-chiaro">coperchio</text>
</g>
<circle cx="362" cy="194" r="5" class="m-fuso"/>
<line x1="370" y1="196" x2="430" y2="236" class="richiamo"/>
<text x="436" y="240" class="et-forte">cerniera a film</text>
<text x="436" y="262" class="et">lamina sottile, parte</text>
<text x="436" y="282" class="et">dello stesso pezzo di PP</text>
</svg></div>
<div class="controlli"><button type="button" class="btn-anim" aria-pressed="false">Pausa</button>
<p class="nota-movimento">Con la riduzione del movimento attiva nel sistema l'animazione è sostituita da uno schema fermo, con il coperchio chiuso e aperto (tratteggiato).</p></div>
</div>`;
}

// ---------- Barre orizzontali generiche (valori già citati) ----------
function barre(ctx, { titolo, descrizione, voci, unita, scalaLog = false }) {
  const id = uid('barre');
  const valide = voci.filter(v => v.n !== null && v.n !== undefined);
  const max = Math.max(...valide.map(v => v.n));
  const minPos = Math.min(...valide.filter(v => v.n > 0).map(v => v.n));
  const lo = scalaLog ? Math.log10(minPos) - 0.3 : 0, hi = scalaLog ? Math.log10(max) : max;
  const W = 760, alt = 30, top = 10, L = 210, Rr = 640;
  const H = top + voci.length * alt + 30;
  const lung = n => n === 0 ? 0 : (((scalaLog ? Math.log10(n) : n) - lo) / (hi - lo)) * (Rr - L);
  const righe = voci.map((v, i) => {
    const y = top + i * alt;
    const nome = `<text x="${L - 10}" y="${y + 19}" text-anchor="end" class="${v.evidenzia ? 'et-forte' : 'et'}">${esc(v.nome)}</text>`;
    if (v.n === null || v.n === undefined) return `${nome}<text x="${L + 6}" y="${y + 19}" class="et-nd">n.d.</text>`;
    const w = Math.max(lung(v.n), v.n === 0 ? 0 : 2);
    // se l'etichetta non entra a destra della barra, va dentro la barra, allineata alla sua fine
    const dentro = L + w + 8 + v.etichetta.length * 7.6 > W - 4;
    const chiara = !v.colore || v.evidenzia;
    const et = dentro ? `<text x="${L + w - 8}" y="${y + 19}" text-anchor="end" class="${chiara ? 'et-chiaro' : 'et'}">${esc(v.etichetta)}</text>`
      : `<text x="${L + w + 8}" y="${y + 19}" class="et">${esc(v.etichetta)}</text>`;
    return `${nome}<rect x="${L}" y="${y + 5}" width="${w}" height="${alt - 10}" class="barra" style="fill:${v.colore || 'var(--famiglia)'}"/>
${et}`;
  }).join('');
  return `<div class="schema-scorri"><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">${esc(titolo)}</title><desc id="${id}-d">${esc(descrizione)}</desc>
<line x1="${L}" y1="${top}" x2="${L}" y2="${H - 25}" class="asse-pieno"/>
${righe}
<text x="${L}" y="${H - 6}" class="et">${esc(unita)}${scalaLog ? ' (scala logaritmica)' : ''}</text>
</svg></div>`;
}

// ---------- Intervalli Tg → Tm ----------
function finestreTemperatura(ctx, { titolo, descrizione, voci }) {
  const id = uid('fin');
  const tutti = voci.flatMap(v => [v.tg, v.tm].filter(x => x !== null));
  // colonna dei nomi a sinistra, etichette Tg a sinistra del punto e Tm a destra: margini dedicati
  const min = Math.min(...tutti) - 5, max = Math.max(...tutti) + 5;
  const W = 820, alt = 40, top = 30, L = 250, Rr = 680;
  const H = top + voci.length * alt + 40;
  const X = t => L + (t - min) / (max - min) * (Rr - L);
  const righe = voci.map((v, i) => {
    const y = top + i * alt;
    let g = `<text x="12" y="${y + 22}" class="et-forte">${esc(v.nome)}</text>`;
    if (v.tg !== null && v.tm !== null) g += `<rect x="${X(v.tg)}" y="${y + 10}" width="${X(v.tm) - X(v.tg)}" height="18" class="fascia-tenace"/>`;
    if (v.tg !== null) g += `<circle cx="${X(v.tg)}" cy="${y + 19}" r="6" class="pt-dc"/><text x="${X(v.tg) - 9}" y="${y + 23}" text-anchor="end" class="et">${esc(v.tgTesto)}</text>`;
    if (v.tm !== null) g += `<rect x="${X(v.tm) - 6}" y="${y + 13}" width="12" height="12" class="pt-tm"/><text x="${X(v.tm) + 10}" y="${y + 23}" class="et">${esc(v.tmTesto)}</text>`;
    else g += `<text x="${X(v.tg) + 12}" y="${y + 23}" class="et">amorfo: solo Tg</text>`;
    return g;
  }).join('');
  return `<div class="schema-scorri"><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">${esc(titolo)}</title><desc id="${id}-d">${esc(descrizione)}</desc>
<line x1="${X(0)}" y1="${top - 10}" x2="${X(0)}" y2="${H - 30}" class="zero"/><text x="${X(0)}" y="${H - 12}" text-anchor="middle" class="et">0 °C</text>
${righe}
<g transform="translate(12,14)"><circle r="6" cx="6" cy="-4" class="pt-dc"/><text x="18" y="0" class="et">Tg</text>
<rect x="60" y="-10" width="12" height="12" class="pt-tm"/><text x="80" y="0" class="et">Tm</text>
<rect x="130" y="-12" width="30" height="14" class="fascia-tenace"/><text x="168" y="0" class="et">tra Tg e Tm: fase amorfa gommosa e cristalli</text></g>
</svg></div>`;
}

// ---------- Approfondimento: curva sforzo-deformazione schematica (interattiva) ----------
function curvaSforzo() {
  const id = uid('curva');
  return `<div class="animazione curva-interattiva" data-anim data-curva>
<div class="controlli" role="group" aria-label="Tipo di comportamento">
<button type="button" class="btn-curva" data-mostra="elastico" aria-pressed="true">Elastico (fragile)</button>
<button type="button" class="btn-curva" data-mostra="plastico" aria-pressed="false">Elasto-plastico (duttile)</button>
<button type="button" class="btn-anim" aria-pressed="false">Pausa</button>
</div>
<div class="schema-scorri"><svg viewBox="0 0 640 360" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Curva sforzo-deformazione schematica</title>
<desc id="${id}-d">Due curve schematiche senza valori numerici. Elastico: retta fino alla rottura. Elasto-plastico: tratto rettilineo fino allo snervamento, poi tratto curvo fino alla rottura. Un punto percorre la curva come in una prova di trazione.</desc>
<line x1="70" y1="310" x2="610" y2="310" class="asse-pieno"/><line x1="70" y1="310" x2="70" y2="30" class="asse-pieno"/>
<text x="600" y="340" text-anchor="end" class="et">deformazione ε (%)</text>
<text x="20" y="40" class="et" transform="rotate(-90 20 40)" text-anchor="end">sforzo σ (MPa)</text>
<g class="curva" data-curva="elastico">
<path id="${id}-e" d="M70 310 L250 70" class="linea-curva"/>
<text x="258" y="66" class="et-forte">rottura</text>
<text x="150" y="215" class="et" transform="rotate(-53 150 215)">pendenza = modulo E</text>
</g>
<g class="curva" data-curva="plastico" hidden>
<path id="${id}-p" d="M70 310 L170 160 C 260 120, 380 100, 470 115 L 520 140" class="linea-curva"/>
<circle cx="170" cy="160" r="6" class="pt-dc"/><text x="182" y="178" class="et-forte">snervamento σsn</text>
<text x="300" y="92" class="et-forte">resistenza a rottura σR</text>
<text x="528" y="146" class="et-forte">rottura</text>
<path d="M70 310 L170 160 C 260 120, 380 100, 470 115 L 520 140 L 520 310 Z" class="area-tenacita"/>
<text x="330" y="250" text-anchor="middle" class="et">area sotto la curva ≈ energia assorbita (tenacità)</text>
<text x="190" y="290" class="et">tratto elastico</text><text x="360" y="200" class="et">tratto plastico</text>
</g>
<circle r="8" class="m-fuso punto-prova" cx="70" cy="310"/>
</svg></div>
<p class="nota-movimento">Schema qualitativo: gli assi non hanno valori. Con la riduzione del movimento attiva l'animazione parte ferma.</p>
</div>`;
}

// ---------- Approfondimento: 12 materiali, selettore di proprietà ----------
function dodiciMateriali(ctx, d, s) {
  // i dati arrivano già validati dalla pagina (tabelle con fonte); qui si serializzano per app.js
  const t = d.tabelle.dodici;
  const dati = { materiali: t.materiali, proprieta: t.proprieta.filter(p => !p.categoriale).map(p => ({ id: p.id, nome: p.nome, unita: p.unita, log: !!p.log, valori: p.valori.map(v => numero(v)), testi: p.valori })) };
  const id = uid('dodici');
  return `<div class="grafico-dodici" data-dodici>
<div class="controlli"><label for="${id}-sel">Proprietà da confrontare</label>
<select id="${id}-sel" class="sel-proprieta">${dati.proprieta.map((p, i) => `<option value="${i}">${esc(p.nome)} (${esc(p.unita)})</option>`).join('')}</select></div>
<div class="area-grafico" aria-live="polite"></div>
<script type="application/json" class="dati-dodici">${JSON.stringify(dati).replace(/</g, '\\u003c')}</script>
</div>`;
}

// ---------- Approfondimenti: schemi statici senza numeri (solo simboli) ----------
// freccia da (x1,y1) a (x2,y2) con punta piena
function freccia(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = 14, w = 7;
  const bx = x2 - l * Math.cos(a), by = y2 - l * Math.sin(a);
  const p1 = `${(bx + w * Math.sin(a)).toFixed(1)},${(by - w * Math.cos(a)).toFixed(1)}`, p2 = `${(bx - w * Math.sin(a)).toFixed(1)},${(by + w * Math.cos(a)).toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" class="forza"/><polygon points="${x2},${y2} ${p1} ${p2}" class="forza-punta"/>`;
}

function momentoBraccio() {
  const id = uid('momento');
  return `<div class="schema-scorri"><svg viewBox="0 0 640 270" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Il momento di una forza</title>
<desc id="${id}-d">Una chiave inglese stringe un bullone. All'estremità del manico agisce una forza F perpendicolare al manico, a distanza L dal centro del bullone. L'effetto di rotazione è il momento M, pari a F per L.</desc>
<polygon points="120,112 146,127 146,157 120,172 94,157 94,127" class="trave"/>
<circle cx="120" cy="142" r="10" class="appoggio"/>
<path d="M140 124 L520 124 Q536 124 536 140 Q536 156 520 156 L140 156 Z" class="trave"/>
${freccia(500, 30, 500, 120)}
<text x="514" y="52" class="et-forte">F</text>
<line x1="120" y1="190" x2="120" y2="232" class="quota"/><line x1="500" y1="162" x2="500" y2="232" class="quota"/>
<line x1="120" y1="220" x2="500" y2="220" class="quota"/>
<polygon points="120,220 130,215 130,225" class="appoggio"/><polygon points="500,220 490,215 490,225" class="appoggio"/>
<text x="310" y="248" text-anchor="middle" class="et">braccio L: distanza tra la retta della forza e il centro di rotazione</text>
<path d="M78 112 A 54 54 0 0 1 162 100" class="forza"/>
<polygon points="168,108 150,104 162,92" class="forza-punta"/>
<text x="120" y="64" text-anchor="middle" class="et-forte">M = F × L</text>
</svg></div>`;
}

function traveFlessa() {
  const id = uid('trave');
  return `<div class="schema-scorri"><svg viewBox="0 0 640 330" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Trave su due appoggi caricata al centro</title>
<desc id="${id}-d">Una trave poggia su due appoggi e porta al centro una forza F; ciascun appoggio reagisce con F/2. La trave si inflette: le fibre sopra l'asse neutro sono compresse e si accorciano, quelle sotto sono tese e si allungano; sull'asse neutro non c'è sforzo. Lo spostamento massimo al centro è la freccia.</desc>
<rect x="80" y="100" width="480" height="40" class="trave-ombra"/>
<path d="M80 100 Q320 160 560 100 L560 120 Q320 180 80 120 Z" class="zona-compressa"/>
<path d="M80 120 Q320 180 560 120 L560 140 Q320 200 80 140 Z" class="zona-tesa"/>
<path d="M80 100 Q320 160 560 100 L560 140 Q320 200 80 140 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M80 120 Q320 180 560 120" class="asse-neutro"/>
<polygon points="80,141 64,170 96,170" class="appoggio"/><polygon points="560,141 544,170 576,170" class="appoggio"/>
${freccia(320, 20, 320, 126)}
<text x="334" y="40" class="et-forte">F</text>
${freccia(80, 232, 80, 178)}${freccia(560, 232, 560, 178)}
<text x="80" y="254" text-anchor="middle" class="et-forte">F/2</text><text x="560" y="254" text-anchor="middle" class="et-forte">F/2</text>
<line x1="420" y1="140" x2="420" y2="165" class="quota"/>
<text x="430" y="190" class="et">freccia δ</text>
<text x="150" y="84" class="et">sopra: compressione, fibre accorciate</text>
<text x="170" y="222" class="et">sotto: trazione, fibre allungate</text>
<line x1="470" y1="139" x2="540" y2="282" class="quota"/>
<text x="560" y="300" text-anchor="end" class="et">asse neutro: né teso né compresso</text>
<text x="320" y="322" text-anchor="middle" class="et">la trave scarica è tratteggiata; la deformata è esagerata</text>
</svg></div>`;
}

// ---------- Barre con fonti: usato dal blocco "barre" e dallo schema "confronto" ----------
const etichettaValore = v => v.v === 'n.d.' ? 'n.d.' : `${v.v}${v.u ? ' ' + v.u : ''}${v.daVerificare ? ' (da verificare)' : ''}`;
function preparaBarre(ctx, voci, dove) {
  const pronte = voci.map((v, k) => {
    if (v.nome.length > 27) ctx.errori.push(`${dove}.voci[${k}]: nome «${v.nome}» troppo lungo per l'asse del grafico (max 27 caratteri)`);
    return { nome: v.nome, evidenzia: !!v.evidenzia, n: v.valore.v === 'n.d.' ? null : (v.numero !== undefined ? v.numero : v.valore.n !== undefined ? v.valore.n : numero(v.valore.v)), etichetta: etichettaValore(v.valore) };
  });
  const tab = `<details class="dati-grafico"><summary>Dati del grafico con le fonti</summary><table><thead><tr><th scope="col">Voce</th><th scope="col">Valore</th></tr></thead><tbody>${voci.map((v, k) => `<tr><th scope="row">${esc(v.nome)}</th><td>${valore(ctx, v.valore, `${dove}.tab[${k}]`)}</td></tr>`).join('')}</tbody></table></details>`;
  return { pronte, tab };
}

// ---------- Scheda: il materiale a confronto con altri (barre, materiale evidenziato) ----------
function confronto(ctx, d, s) {
  const dove = `${d.slug}.schemi.${s.titolo}`;
  if (!s.voci || !s.voci.length) { ctx.errori.push(`${dove}: confronto senza voci`); return ''; }
  if (!s.voci.some(v => v.evidenzia)) ctx.errori.push(`${dove}: nessuna voce evidenziata`);
  const { pronte, tab } = preparaBarre(ctx, s.voci, dove);
  pronte.forEach(v => { v.colore = v.evidenzia ? 'var(--famiglia)' : 'color-mix(in srgb, var(--famiglia) 30%, white)'; });
  const descr = pronte.map(v => `${v.nome}${v.evidenzia ? ' (evidenziato)' : ''}: ${v.etichetta}`).join('; ');
  return barre(ctx, { titolo: s.titolo, descrizione: descr, voci: pronte, unita: s.unita, scalaLog: !!s.scalaLog }) + tab;
}

// ---------- Scheda: espansi a celle chiuse e a celle aperte ----------
function celleEspanso() {
  const id = uid('celle');
  const R = 30, h = R * Math.sqrt(3) / 2;
  const esagono = (cx, cy) => [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 3 * k; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  const centri = ox => { const c = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) c.push([ox + i * 1.5 * R, 70 + j * 2 * h + (i % 2 ? h : 0)]); return c; };
  const pt = p => p.map(q => q.map(x => x.toFixed(1)).join(',')).join(' ');
  const chiuse = centri(80).map(([x, y]) => `<polygon points="${pt(esagono(x, y))}" class="cella-chiusa"/>`).join('');
  const aperte = centri(420).map(([x, y]) => { const e = esagono(x, y); return e.map((q, k) => { const r = e[(k + 1) % 6]; return `<line x1="${q[0].toFixed(1)}" y1="${q[1].toFixed(1)}" x2="${r[0].toFixed(1)}" y2="${r[1].toFixed(1)}" class="spigolo"/>`; }).join('') + e.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.5" class="vertice"/>`).join(''); }).join('');
  return `<div class="schema-scorri"><svg viewBox="0 0 760 330" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Espansi a celle chiuse e a celle aperte</title>
<desc id="${id}-d">A sinistra un espanso a celle chiuse: il materiale solido forma sia gli spigoli sia le pareti, e ogni cella è sigillata. A destra un espanso a celle aperte: il materiale sta solo negli spigoli e le celle comunicano tra loro.</desc>
${chiuse}${aperte}
<text x="160" y="270" text-anchor="middle" class="et-forte">Celle chiuse</text>
<text x="160" y="292" text-anchor="middle" class="et">solido negli spigoli e nelle pareti</text>
<text x="500" y="270" text-anchor="middle" class="et-forte">Celle aperte</text>
<text x="500" y="292" text-anchor="middle" class="et">solido solo negli spigoli</text>
</svg></div>`;
}

// ---------- Scheda: l'effetto piezoelettrico nei due sensi ----------
function effettoPiezo() {
  const id = uid('piezo');
  const segni = (x, y, s) => [0, 1, 2, 3].map(k => `<text x="${x + 22 + k * 34}" y="${y}" text-anchor="middle" class="et-forte">${s}</text>`).join('');
  return `<div class="schema-scorri"><svg viewBox="0 0 760 330" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">L'effetto piezoelettrico nei due sensi</title>
<desc id="${id}-d">A sinistra un cristallo viene schiacciato da due forze: sulle facce opposte compaiono cariche positive e negative, e una lampadina collegata si accende. A destra lo stesso cristallo, collegato a una pila, cambia forma: il contorno tratteggiato mostra la forma iniziale.</desc>
${freccia(150, 20, 150, 78)}${freccia(150, 250, 150, 192)}
<rect x="70" y="92" width="160" height="86" class="trave"/>
${segni(70, 112, '+')}${segni(70, 172, '−')}
<path d="M230 110 L300 110 L300 124" class="filo"/><path d="M230 160 L300 160 L300 146" class="filo"/>
<circle cx="300" cy="135" r="12" class="lampada"/>
<text x="150" y="290" text-anchor="middle" class="et-forte">Deformazione → carica elettrica</text>
<text x="150" y="312" text-anchor="middle" class="et">accendini, microfoni, raccolta di energia</text>
<rect x="455" y="80" width="190" height="110" class="trave"/>
<rect x="470" y="92" width="160" height="86" class="trave-ombra"/>
<path d="M645 110 L700 110 L700 125" class="filo"/><path d="M645 160 L700 160 L700 145" class="filo"/>
<line x1="684" y1="125" x2="716" y2="125" class="pila"/><line x1="692" y1="145" x2="708" y2="145" class="pila"/>
<text x="550" y="290" text-anchor="middle" class="et-forte">Carica elettrica → deformazione</text>
<text x="550" y="312" text-anchor="middle" class="et">il cristallo cambia forma</text>
</svg></div>`;
}

// ---------- Scheda: due gruppi messi a confronto (testi dai dati, nessun numero) ----------
function dueGruppi(ctx, d, s) {
  const dove = `${d.slug}.schemi.${s.titolo}`;
  if (!s.gruppi || s.gruppi.length !== 2) { ctx.errori.push(`${dove}: dueGruppi vuole esattamente due gruppi`); return ''; }
  s.gruppi.forEach((g, k) => {
    if (g.titolo.length > 40) ctx.errori.push(`${dove}.gruppi[${k}]: titolo troppo lungo (max 40 caratteri)`);
    g.voci.forEach(v => { if (v.length > 40) ctx.errori.push(`${dove}.gruppi[${k}]: voce «${v}» troppo lunga (max 40 caratteri)`); });
  });
  const id = uid('gruppi');
  const passo = 28, testa = 64;
  const H = testa + Math.max(...s.gruppi.map(g => g.voci.length)) * passo + 18;
  const colonna = (g, k) => `<svg viewBox="0 0 370 ${H}" role="img" aria-labelledby="${id}-t${k} ${id}-d${k}" class="schema">
<title id="${id}-t${k}">${esc(s.titolo)}: ${esc(g.titolo)}</title>
<desc id="${id}-d${k}">${esc(g.titolo)}: ${esc(g.voci.join(', '))}.</desc>
<rect x="10" y="8" width="350" height="${H - 16}" rx="8" class="${g.evidenzia ? 'trave' : 'trave-ombra'}"/>
<text x="185" y="40" text-anchor="middle" class="et-forte">${esc(g.titolo)}</text>
${g.voci.map((v, i) => { const forte = s.evidenzia && v === s.evidenzia;
    return `<circle cx="32" cy="${testa + i * passo + 14}" r="4" class="vertice"/><text x="46" y="${testa + i * passo + 19}" class="${forte ? 'et-forte' : 'et'}">${esc(v)}</text>`; }).join('')}
</svg>`;
  return `<div class="due-gruppi">${colonna(s.gruppi[0], 0)}${colonna(s.gruppi[1], 1)}</div>`;
}

// ---------- Scheda: fasi di una lavorazione, in colonna ----------
// s.passi = [{ titolo ≤ 30 caratteri, testo ≤ 44 caratteri (facoltativo) }]
function passi(ctx, d, s) {
  const dove = `${d.slug}.schemi.${s.titolo}`;
  if (!s.passi || s.passi.length < 2 || s.passi.length > 7) { ctx.errori.push(`${dove}: passi vuole da 2 a 7 fasi`); return ''; }
  s.passi.forEach((p, k) => {
    if (p.titolo.length > 30) ctx.errori.push(`${dove}.passi[${k}]: titolo troppo lungo (max 30 caratteri)`);
    if (p.testo && p.testo.length > 44) ctx.errori.push(`${dove}.passi[${k}]: testo troppo lungo (max 44 caratteri)`);
  });
  const id = uid('passi');
  const riga0 = 24, passo = 70, W = 420;
  const H = riga0 + s.passi.length * passo - 6;
  const corpo = s.passi.map((p, i) => {
    const y = riga0 + i * passo;
    const freccia = i < s.passi.length - 1 ? `<line x1="34" y1="${y + 40}" x2="34" y2="${y + passo - 10}" class="richiamo"/><path d="M28 ${y + passo - 16} L34 ${y + passo - 8} L40 ${y + passo - 16}" class="richiamo" fill="none"/>` : '';
    return `<circle cx="34" cy="${y + 20}" r="18" class="${s.evidenzia === i ? 'trave' : 'trave-ombra'}"/>
<text x="34" y="${y + 26}" text-anchor="middle" class="et-forte">${i + 1}</text>
<text x="64" y="${y + 16}" class="et-forte">${esc(p.titolo)}</text>
${p.testo ? `<text x="64" y="${y + 38}" class="et">${esc(p.testo)}</text>` : ''}${freccia}`;
  }).join('\n');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d" class="schema schema-passi">
<title id="${id}-t">${esc(s.titolo)}</title>
<desc id="${id}-d">${esc(s.passi.map((p, i) => `${i + 1}. ${p.titolo}${p.testo ? ': ' + p.testo : ''}`).join('; '))}.</desc>
${corpo}
</svg>`;
}

// ---------- Scheda: la fibra di PVA si accorcia e poi si scioglie ----------
function fibraPVA() {
  const id = uid('pva');
  const onda = (x0, lung, y) => { let d = `M${x0} ${y}`; const n = Math.round(lung / 20); for (let k = 0; k < n; k++) d += ` q5 -8 10 0 q5 8 10 0`; return `<path d="${d}" class="fibra"/>`; };
  return `<div class="schema-scorri"><svg viewBox="0 0 760 250" role="img" aria-labelledby="${id}-t ${id}-d" class="schema">
<title id="${id}-t">Una fibra di PVA in acqua</title>
<desc id="${id}-d">Tre momenti: la fibra intera; la stessa fibra, nell'acqua alla temperatura scelta, accorciata; infine la fibra sciolta, di cui restano solo alcune gocce.</desc>
<rect x="20" y="40" width="720" height="130" rx="10" class="acqua"/>
${onda(40, 200, 105)}
${onda(320, 100, 105)}
${[0, 1, 2, 3, 4].map(k => `<circle cx="${560 + k * 28}" cy="${95 + (k % 2) * 18}" r="5" class="goccia"/>`).join('')}
<text x="140" y="205" text-anchor="middle" class="et-forte">1. Fibra intera</text>
<text x="370" y="205" text-anchor="middle" class="et-forte">2. Si accorcia</text>
<text x="620" y="205" text-anchor="middle" class="et-forte">3. Si scioglie</text>
<text x="370" y="228" text-anchor="middle" class="et">tira il tessuto in cui è inserita</text>
</svg></div>`;
}

module.exports = { preparaBarre, etichettaValore, confronto, dueGruppi, passi, celleEspanso, effettoPiezo, fibraPVA, scalaTemperature, cernieraFilm, barre, finestreTemperatura, curvaSforzo, dodiciMateriali, numero, momentoBraccio, traveFlessa };
