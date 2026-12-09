// Funzioni e voci dei grafici condivise dai generatori del gruppo 5 (ceramici).
'use strict';
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const SOLO = process.argv.slice(3);
const scrivi = d => { if (!SOLO.length || SOLO.includes(d.slug)) fs.writeFileSync(path.join(OUT, d.slug + '.json'), JSON.stringify(d, null, 1) + '\n'); };
const L = p => ({ libro: 'lefteri', pagina: p });
const D = p => ({ libro: 'delcurto', pagina: p });
const v = (val, u, fonte, extra = {}) => Object.assign({ v: val }, u ? { u } : {}, fonte ? { fonte } : {}, typeof extra === 'string' ? { nota: extra } : extra);
const ND = { v: 'n.d.' };
const riga = (id, lefteri, delcurto, perIlProgetto) => Object.assign({ id, lefteri, delcurto }, perIlProgetto ? { perIlProgetto } : {});
const voce = (nome, valore, extra = {}) => Object.assign({ nome, valore }, extra);
const scheda = d => Object.assign({ tipo: 'scheda', conflitti: [], dubbi: [] }, d);
const ev = (a, b) => (a === b ? { evidenzia: true } : {});

const CAMBIO = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dati', 'config.json'), 'utf8')).cambio.euroPerSterlina;
const fmt = n => n < 100 ? n.toFixed(2).replace('.', ',') : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const euro = s => s.split('–').map(x => fmt(parseFloat(x.replace(',', '.')) * CAMBIO)).join('–') + ' €/kg';

// testo comune sulla sostenibilità dei ceramici cotti (Lefteri, ripetuto su più pagine)
const sostCeramici = pag => `**Sostenibilità.** Essendo inerte, la ceramica non si degrada. Per ottenerla serve una reazione chimica irreversibile: a differenza dei termoplastici non si può rifondere e rimodellare, quindi non si ricicla in senso stretto, ma frantumata diventa riempitivo e ghiaia per usi industriali. Il problema principale è il gran calore della cottura, spesso ripetuta una seconda volta per lo smalto {{c:lefteri:${pag}}}.`;

// ---------- grafici condivisi ----------
const schemaCottura = (k, titolo) => ({ id: 'confronto', titolo, unita: '°C',
  didascalia: 'Temperature di cottura indicate dalle fonti: la cottura a biscotto della bone china {{c:lefteri:203}}, il gres {{c:lefteri:209}}, il limite sotto cui un ceramico si classifica come terraglia {{c:lefteri:207}} e i prodotti strutturali a base di argilla come mattoni e tegole {{c:delcurto:182}}. Per la terraglia la barra arriva al limite, per mattoni e tegole al valore più alto dell’intervallo.',
  voci: [
    voce('Bone china (biscotto)', v('circa 1200', '°C', L(203)), ev(k, 'bone-china')),
    voce('Terraglia', v('sotto i 1200', '°C', L(207)), ev(k, 'terraglia')),
    voce('Gres', v('1183', '°C', L(209)), ev(k, 'gres')),
    voce('Mattoni e tegole', v('1050–1100', '°C', D(182)), ev(k, 'terracotta'))
  ] });

const schemaFusioneCer = (k, nome) => ({ id: 'confronto', titolo: `Dove fonde ${nome} rispetto ad alcuni metalli`, unita: '°C',
  didascalia: 'Temperatura di fusione di allumina e zirconia {{c:lefteri:221}} {{c:lefteri:231}} e di alcuni metalli {{c:lefteri:175}} {{c:lefteri:179}} {{c:delcurto:121}} {{c:delcurto:136}}.',
  voci: [
    voce('Tungsteno', v('3410', '°C', L(179))),
    voce('Zirconia', v('2549', '°C', L(231)), ev(k, 'zirconia')),
    voce('Allumina', v('2072', '°C', L(221)), ev(k, 'allumina')),
    voce('Titanio', v('1668', '°C', D(136))),
    voce('Ferro', v('1536', '°C', D(121))),
    voce('Alluminio', v('660', '°C', L(175)))
  ] });

const schemaCostiAvanzati = (k, nome) => ({ id: 'confronto', titolo: `Quanto costa ${nome} rispetto ad alcuni metalli`, unita: '€/kg', scalaLog: true,
  didascalia: 'Prezzo al kg dei due ceramici avanzati per cui la fonte lo indica {{c:lefteri:221}} {{c:lefteri:225}} e di tre metalli {{c:lefteri:175}} {{c:lefteri:179}} {{c:lefteri:183}}. Per il titanio la barra arriva al valore più alto. La scala è logaritmica.',
  voci: [
    voce('Tungsteno', v('70', '£/kg', L(179))),
    voce('Carburo di boro', v('50', '£/kg', L(225)), ev(k, 'carburo-boro')),
    voce('Titanio', v('13,40–17,90', '£/kg', L(183))),
    voce('Allumina', v('3,20', '£/kg', L(221)), ev(k, 'allumina')),
    voce('Alluminio', v('1,28', '£/kg', L(175)))
  ] });

const schemaShore = k => ({ id: 'confronto', titolo: 'Granito e marmo: quanto sono duri', unita: 'durezza Shore',
  didascalia: 'Durezza Shore delle due pietre: il granito è molto più duro del marmo {{c:lefteri:214}}. Le barre arrivano al valore più alto dell’intervallo.',
  voci: [
    voce('Granito', v('85–100', '', L(214)), ev(k, 'granito')),
    voce('Marmo', v('45–56', '', L(214)), ev(k, 'marmo'))
  ] });

module.exports = { scrivi, L, D, v, ND, riga, voce, scheda, ev, euro, sostCeramici, schemaCottura, schemaFusioneCer, schemaCostiAvanzati, schemaShore };
