// Funzioni e grafici condivisi dai generatori del gruppo 6 (legni).
'use strict';
const g5 = require('./gruppo5-comuni');
const { L, D, v, voce, ev } = g5;

const densConifere = k => ({ id: 'confronto', titolo: 'Quanto pesa rispetto alle altre conifere', unita: 'kg/m³',
  didascalia: 'Densità dei cinque legni di conifera; per il pino la fonte dà un intervallo e la barra arriva al valore più alto {{c:lefteri:15}} {{c:lefteri:17}} {{c:lefteri:19}} {{c:lefteri:21}} {{c:lefteri:23}}.',
  voci: [
    voce('Cedro rosso', v('380', 'kg/m³', L(15)), ev(k, 'cedro-rosso')),
    voce('Pioppo', v('448', 'kg/m³', L(21)), ev(k, 'pioppo')),
    voce('Douglas', v('530', 'kg/m³', L(19)), ev(k, 'douglas')),
    voce('Tasso', v('670', 'kg/m³', L(23)), ev(k, 'tasso')),
    voce('Pino', v('390–690', 'kg/m³', L(17)), Object.assign({ numero: 690 }, ev(k, 'pino')))
  ] });

const densLatifoglie = k => ({ id: 'confronto', titolo: 'Quanto pesa rispetto alle altre latifoglie', unita: 'kg/m³',
  didascalia: 'Densità dei tredici legni di latifoglia {{c:lefteri:25-49}}. Per il teak la barra arriva al valore più alto dell’intervallo. Per la balsa le due fonti non coincidono, e compaiono entrambe {{cv:lefteri:47}} {{cv:delcurto:231}}.',
  voci: [
    voce('Bosso', v('885', 'kg/m³', L(45)), ev(k, 'bosso')),
    voce('Hickory', v('835', 'kg/m³', L(49)), ev(k, 'hickory')),
    voce('Quercia', v('720', 'kg/m³', L(27)), ev(k, 'quercia')),
    voce('Faggio', v('720', 'kg/m³', L(29)), ev(k, 'faggio')),
    voce('Acero', v('720', 'kg/m³', L(31)), ev(k, 'acero')),
    voce('Teak', v('630–720', 'kg/m³', L(33)), Object.assign({ numero: 720 }, ev(k, 'teak'))),
    voce('Frassino', v('680', 'kg/m³', L(39)), ev(k, 'frassino')),
    voce('Noce', v('610', 'kg/m³', L(35)), ev(k, 'noce')),
    voce('Betulla', v('580', 'kg/m³', L(37)), ev(k, 'betulla')),
    voce('Tiglio', v('535', 'kg/m³', L(25)), ev(k, 'tiglio')),
    voce('Salice', v('450', 'kg/m³', L(43)), ev(k, 'salice')),
    voce('Pioppo tremolo', v('417', 'kg/m³', L(41)), ev(k, 'pioppo-tremolo')),
    voce('Balsa (2015)', v('0,2', 'g/cm³', D(231)), Object.assign({ numero: 200 }, ev(k, 'balsa'))),
    voce('Balsa (2014)', v('40', 'kg/m³', L(47)), ev(k, 'balsa'))
  ] });

// righe della tabella: il Del Curto non dà valori per specie
const RIGHE_ND = ['modulo', 'resistenza', 'allungamento', 'tenacita', 'tmax', 'conducibilita-termica', 'durabilita', 'ottiche', 'costo'];

module.exports = Object.assign({}, g5, { densConifere, densLatifoglie, RIGHE_ND });
