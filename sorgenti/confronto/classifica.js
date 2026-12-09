// Classificazione dei valori delle proprietà per il comparatore (fase D).
// Regole (approvate nel brief): si distinguono valore puntuale, intervallo, indicativo, limite, dipendente da
// grado o condizioni, qualitativo, n.d., riga non prevista. I numeri si estraggono SOLO da celle che sono
// interamente un numero o un intervallo (grammatica rigida): mai dalla prosa («dell’ordine del GPa» resta
// qualitativo). Il testo originale e la fonte restano sempre accanto al numero.
'use strict';

const PREFISSI = [
  [/^circa\s+/i, 'indicativo'], [/^≈\s*/, 'indicativo'], [/^~\s*/, 'indicativo'],
  [/^(<|≤|fino a|meno di)\s*/i, 'limite-sup'], [/^(>|≥|oltre|più di)\s*/i, 'limite-inf'],
];
const NUM = '[-−]?\\d+(?:,\\d+)?';
const RE_NUM = new RegExp(`^(${NUM})$`);
const RE_INT = new RegExp(`^(${NUM})\\s*[–-]\\s*(${NUM})$`);
const num = t => parseFloat(t.replace('−', '-').replace(',', '.'));
// dipendenza esplicita dal grado o dalle condizioni: solo se la cella o la nota lo dicono
const RE_DIPENDE = /\b(secondo (il|la|lo|i|le|gli) |a seconda d|dipende d|varia con|in funzione d)/i;

// Unità per i grafici: conversioni esatte; l'unità originale resta nei dati.
const UNITA = {
  densita: { base: 'kg/m³', da: { 'kg/m³': 1, 'g/cm³': 1000, 'kg/dm³': 1000 } },
  modulo: { base: 'GPa', da: { GPa: 1 } },
  resistenza: { base: 'MPa', da: { MPa: 1, GPa: 1000 } },
  allungamento: { base: '%', da: { '%': 1 } },
  tenacita: { base: 'MPa·√m', da: { 'MPa√m': 1, 'MPa·√m': 1, 'MPa·m½': 1 } },
  tmax: { base: '°C', da: { '°C': 1 } }, tg: { base: '°C', da: { '°C': 1 } }, tm: { base: '°C', da: { '°C': 1 } }, rammollimento: { base: '°C', da: { '°C': 1 } },
  'conducibilita-termica': { base: 'W/(m·K)', da: { 'W/m K': 1, 'W/m °C': 1 } },
  costo: { base: '€/kg', da: { '€/kg': 1 } },
};

// val: { v, u, nota, originale?, daVerificare? } dopo la conversione delle sterline.
// cambio: euro per sterlina (config), per riportare a euro i numeri letti dal valore originale.
function classifica(riga, val, cambio) {
  const v = String(val.v).trim();
  if (v === 'n.d.') return { classe: 'nd' };
  // per i prezzi convertiti si legge il valore originale in sterline (il valore in euro usa il punto delle migliaia)
  let sorgente = v, fattoreValuta = 1;
  if (val.originale) { sorgente = val.originale.replace(/\s*£\/(kg|m²)$/, '').trim(); fattoreValuta = cambio; }
  let tipo = 'esatto', t = sorgente;
  for (const [re, k] of PREFISSI) if (re.test(t)) { tipo = k; t = t.replace(re, ''); break; }
  let numeri = null;
  const m1 = t.match(RE_NUM), m2 = t.match(RE_INT);
  if (m1) numeri = [num(m1[1])];
  else if (m2) numeri = [num(m2[1]), num(m2[2])];
  if (!numeri || numeri.some(isNaN)) return { classe: 'qualitativo' };
  numeri = numeri.map(n => +(n * fattoreValuta).toPrecision(6));
  if (numeri.length === 2 && numeri[1] < numeri[0]) return { classe: 'qualitativo', avviso: 'intervallo decrescente: non interpretato' };
  let classe = numeri.length === 2 ? 'intervallo' : tipo === 'indicativo' ? 'indicativo' : tipo.startsWith('limite') ? 'limite' : 'puntuale';
  if (RE_DIPENDE.test(v) || RE_DIPENDE.test(val.nota || '')) classe = 'dipendente';
  const out = { classe, numeri, limite: tipo.startsWith('limite') ? tipo.slice(7) : undefined, indicativo: tipo === 'indicativo' || undefined };
  // unità normalizzata per i grafici
  const U = UNITA[riga], u = val.originale ? '€/' + val.originale.match(/£\/(kg|m²)$/)[1] : val.u;
  if (U && u && U.da[u] !== undefined) { out.unitaBase = U.base; out.numeriBase = numeri.map(n => +(n * U.da[u]).toPrecision(6)); }
  else if (U && u) out.avviso = `unità «${u}» non convertibile in ${U.base}`;
  else if (U && !u) out.avviso = 'unità assente';
  return out;
}

const ETICHETTE = {
  puntuale: 'valore puntuale', intervallo: 'intervallo', indicativo: 'valore indicativo («circa»)', limite: 'limite (minimo o massimo)',
  dipendente: 'dipende dal grado o dalle condizioni', qualitativo: 'dato qualitativo', nd: 'n.d. nelle fonti', 'non-prevista': 'riga non prevista per questa scheda',
};

module.exports = { classifica, ETICHETTE, UNITA };
