// Genera i JSON del gruppo 4: 17 schede dei metalli non ferrosi (Lefteri pp. 160–193).
// Uso: node strumenti/genera-gruppo4.js dati [slug…]
'use strict';
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const SOLO = process.argv.slice(3);
const scrivi = d => { if (!SOLO.length || SOLO.includes(d.slug)) fs.writeFileSync(path.join(OUT, d.slug + '.json'), JSON.stringify(d, null, 1) + '\n'); };
const L = p => ({ libro: 'lefteri', pagina: p });
const D = p => ({ libro: 'delcurto', pagina: p });
const v = (val, u, fonte, extra = {}) => Object.assign({ v: val }, u ? { u } : {}, fonte ? { fonte } : {}, extra);
const ND = { v: 'n.d.' };
const riga = (id, lefteri, delcurto, perIlProgetto) => Object.assign({ id, lefteri, delcurto }, perIlProgetto ? { perIlProgetto } : {});
const voce = (nome, valore, extra = {}) => Object.assign({ nome, valore }, extra);
const scheda = d => Object.assign({ tipo: 'scheda' }, d);

// prezzo in sterline -> testo in euro, con lo stesso cambio e lo stesso formato della build
const CAMBIO = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dati', 'config.json'), 'utf8')).cambio.euroPerSterlina;
const fmt = n => n < 100 ? n.toFixed(2).replace('.', ',') : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const euro = s => s.split('–').map(x => fmt(parseFloat(x.replace(',', '.')) * CAMBIO)).join('–') + ' €/kg';

// ---------- voci dei grafici condivisi ----------
const costoL = (nome, val, pag, slug, ev, extra = {}) => voce(nome, v(val, '£/kg', L(pag), extra), ev === slug ? { evidenzia: true } : {});
const vociPreziosi = ev => [
  costoL('Oro', '33245', 161, 'oro', ev),
  costoL('Platino', '30047', 165, 'platino', ev),
  costoL('Argento', '620', 163, 'argento', ev)
];
const vociCostiNF = ev => [
  costoL('Neodimio', '51', 185, 'neodimio', ev),
  costoL('Tungsteno', '70', 179, 'tungsteno', ev),
  costoL('Peltro', '30', 173, 'peltro', ev, { daVerificare: true }),
  costoL('Fibra di carbonio', '22,60', 191, 'fibra-carbonio', ev),
  costoL('Nichel', '22', 187, 'nichel', ev, { daVerificare: true }),
  costoL('Titanio', '13,40–17,90', 183, 'titanio', ev),
  costoL('Stagno', '13,80', 181, 'stagno', ev),
  costoL('Rame', '4,50', 169, 'rame', ev),
  costoL('Grafite', '0,32–2,60', 193, 'grafite', ev),
  costoL('Leghe di magnesio', '2,55', 177, 'magnesio', ev),
  costoL('Ottone e bronzo', '2,50', 167, 'ottone-bronzo', ev),
  costoL('Alluminio', '1,28', 175, 'alluminio', ev),
  costoL('Zinco', '1,15', 189, 'zinco', ev),
  costoL('Cromo', '0,36', 171, 'cromo', ev)
];
const schemaCosti = (ev, nome) => ({ id: 'confronto', titolo: `Quanto costa ${nome} rispetto agli altri metalli non ferrosi`, unita: '€/kg', scalaLog: true,
  didascalia: 'Prezzo al kg dei metalli non ferrosi meno costosi, esclusi oro, argento e platino {{c:lefteri:167-193}}. Dove la fonte dà un intervallo la barra arriva al valore più alto; i prezzi di peltro e nichel sono da verificare. La scala è logaritmica.',
  voci: vociCostiNF(ev) });
const fus = (nome, val, fonte, slug, ev) => voce(nome, v(val, '°C', fonte), ev === slug ? { evidenzia: true } : {});
const vociFusione = ev => [
  fus('Stagno', '232', L(181), 'stagno', ev),
  fus('Peltro', '250', L(173), 'peltro', ev),
  fus('Zinco', '419,5', D(140), 'zinco', ev),
  fus('Magnesio', '650', L(177), 'magnesio', ev),
  fus('Alluminio', '660', L(175), 'alluminio', ev),
  fus('Rame', '1083', D(130), 'rame', ev),
  fus('Nichel', '1455', L(186), 'nichel', ev),
  fus('Ferro', '1536', D(121), 'ferro', ev),
  fus('Titanio', '1668', D(136), 'titanio', ev),
  fus('Platino', '1768,3', L(165), 'platino', ev),
  fus('Tungsteno', '3410', L(179), 'tungsteno', ev)
];
const schemaFusione = (ev, nome) => ({ id: 'confronto', titolo: `Dove fonde ${nome}`, unita: '°C',
  didascalia: 'Temperatura di fusione di alcuni metalli e leghe {{c:lefteri:165-186}} {{c:delcurto:121}} {{c:delcurto:130}} {{c:delcurto:136}} {{c:delcurto:140}}.',
  voci: vociFusione(ev) });
const den = (nome, val, pag, slug, ev) => voce(nome, v(val, 'g/cm³', D(pag)), ev === slug ? { evidenzia: true } : {});
const schemaLeggeri = (ev, nome) => ({ id: 'confronto', titolo: `${nome} tra i metalli leggeri`, unita: 'g/cm³',
  didascalia: 'Densità dei tre metalli leggeri, con l’acciaio per confronto {{c:delcurto:121}} {{c:delcurto:133-134}} {{c:delcurto:136}} {{c:delcurto:139}}.',
  voci: [den('Magnesio', '1,74', 139, 'magnesio', ev), den('Alluminio', '2,71', 133, 'alluminio', ev), den('Titanio', '4,51', 136, 'titanio', ev), den('Acciaio', '7,87', 121, 'acciaio', ev)] });

// ======================================================================
// METALLI PREZIOSI
// ======================================================================

// ---------- ORO ----------
scrivi(scheda({
  slug: 'oro', nome: 'Oro', sigla: 'Au', nomeOriginale: 'Gold (Au)',
  sintesi: 'Il metallo del valore e del lusso: malleabilissimo, inalterabile e simbolo di status, ma raro e costoso {{c:lefteri:160}}.',
  inBreve: [
    'È uno dei materiali più importanti della storia, per la cultura come per l’economia. Insieme a {{l:rame|rame}}, {{l:argento|argento}}, piombo, {{l:stagno|stagno}}, ferro e mercurio ha formato da solo, per 7700 anni, la famiglia dei metalli conosciuti; ed è l’unico di loro chimicamente stabile: tutti gli altri reagiscono con l’ossigeno e con altri elementi e si corrodono {{c:lefteri:160}}.',
    'Non è mai stato un materiale da designer industriale. I gioiellieri lo usano di continuo, ma fuori dalla gioielleria l’oro rischia di sembrare kitsch, voluto o eccessivo. Come metro di valore e simbolo di status non è stato sostituito da materiali più recenti, come {{l:fibra-carbonio|fibra di carbonio}} e {{l:titanio|titanio}}: ne basta pochissimo perché un prodotto sembri di lusso {{c:lefteri:160}}.',
    'È l’unico metallo che negli ambienti naturali non si ossida, perché la sua trasformazione in ossido non è spontanea {{c:delcurto:163}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La purezza dell’oro si misura in {{t:carati|parti d’oro su 24: l’oro a 24 carati è puro, quello a 18 carati contiene 18 parti d’oro su 24, cioè il 75%}}: 24 carati indicano l’oro puro, 18 carati un metallo con 18 parti d’oro su 24, cioè al 75% {{c:lefteri:160}}.',
    'È estremamente malleabile e si può battere in fogli così sottili da lasciar passare la luce: con 28 grammi d’oro si copre una superficie di 16 m². È una delle ragioni per cui da millenni lo si lavora e lo si applica nei gioielli {{c:lefteri:160}}.',
    'È anche molto pesante: con 19,3 kg/dm³ ha una densità molto più alta di metalli ritenuti pesanti come il piombo e il mercurio, e più alta anche dell’uranio impoverito {{c:delcurto:30}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto pesa l’oro', unita: 'kg/dm³',
      didascalia: 'Densità dell’oro e di altri metalli: l’oro supera anche quelli considerati pesanti come piombo e mercurio {{c:delcurto:30}}.',
      voci: [
        voce('Oro', v('19,3', 'kg/dm³', D(30)), { evidenzia: true }),
        voce('Uranio impoverito', v('18,9', 'kg/dm³', D(30))),
        voce('Mercurio', v('13,5', 'kg/dm³', D(30))),
        voce('Piombo', v('11,3', 'kg/dm³', D(30))),
        voce('Ferro', v('7,8', 'kg/dm³', D(30))),
        voce('Alluminio', v('2,7', 'kg/dm³', D(30))),
        voce('Magnesio', v('1,8', 'kg/dm³', D(30)))
      ] }
  ],
  proprieta: [
    riga('densita', v('denso', '', L(160)), v('19,3', 'kg/dm³', D(30))),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('estremamente malleabile', '', L(160)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('elevata', '', L(161)), ND),
    riga('durabilita', v('resiste alla corrosione e non si ossida', '', L('160-161')), v('l’unico metallo che non si ossida negli ambienti naturali', '', D(163)),
      'Non formando prodotti di corrosione, nei contatti elettrici evita le distorsioni dei segnali {{c:delcurto:163}}.'),
    riga('ottiche', v('si lucida fino a una buona finitura', '', L(161)), ND),
    riga('costo', v('33245', '£/kg', L(161)), ND, 'Rarità e costo ne limitano l’uso {{c:lefteri:160}}.'),
  ],
  pro: [
    'È estremamente malleabile {{c:lefteri:160}}.',
    'Conduce molto bene il calore e l’elettricità {{c:lefteri:160}}.',
    'È biocompatibile {{c:lefteri:160}}.',
    'Non si corrode {{c:lefteri:160}} {{c:delcurto:163}}.',
    'È riciclabile {{c:lefteri:160}}.'
  ],
  contro: [
    'Rarità e costo ne limitano l’uso {{c:lefteri:160}}.',
    'La sua estrazione pone problemi ambientali ed etici {{c:lefteri:160}}.'
  ],
  applicazioni: [
    'Oltre che nei gioielli e nelle decorazioni si usa in lega per i restauri dentali, nei contatti e connettori placcati dell’elettronica, dove argento e rame si anneriscono troppo, nei dispositivi biomedicali e nelle nanotecnologie, e come rivestimento dei vetri per ridurre il passaggio del calore {{c:lefteri:161}}.',
    'Da sempre è usato per oggetti carichi di significati simbolici; oggi anche nell’industria, per i contatti elettrici delle apparecchiature elettroniche più sofisticate {{c:delcurto:163}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'fusione' },
    { nome: 'doratura' },
    { nome: 'elettrodeposizione', gemello: 'galvanostegia' },
    { nome: 'battitura in foglia' },
    { nome: 'filatura in fili' }
  ], fonte: '{{c:lefteri:160}}' },
  provenienza: [
    '**Provenienza.** Il primo produttore è la Cina, seguita da Australia e Stati Uniti; altri grandi produttori sono Indonesia, Perù, Russia e Ghana {{c:lefteri:161}}. Secondo una stima del World Gold Council della fine del 1999, tutto l’oro mai estratto formerebbe un cubo di 19,35 m di lato {{c:lefteri:160}}.',
    `**Costo.** ${euro('33245')} {{c:lefteri:161}}.`,
    '**Sostenibilità.** Oltre alla rarità, i problemi stanno nell’estrazione, spesso in paesi in via di sviluppo: condizioni di lavoro, rifiuti tossici, miniere in aree protette, scarti abbandonati. Per separare l’oro dal minerale si usa anche il mercurio, molto tossico. In compenso 28 grammi d’oro bastano a rivestire 92 m² di vetro, che respinge il sole e riduce i costi di raffrescamento degli edifici {{c:lefteri:160}}.'
  ],
  dubbi: [],
  famiglia: 'Metalli preziosi; è il più nobile dei metalli {{c:delcurto:163}}.'
}));

// ---------- ARGENTO ----------
scrivi(scheda({
  slug: 'argento', nome: 'Argento', sigla: 'Ag', nomeOriginale: 'Silver (Ag)',
  sintesi: 'Il miglior conduttore di elettricità, molto riflettente e sensibile alla luce; puro è troppo tenero, e per gioielli e posate si lega con il rame {{c:lefteri:162}}.',
  inBreve: [
    'Puro è molto tenero e si usa solo per le placcature. Per renderlo più duraturo in gioielli e posate lo si lega con il {{l:rame|rame}}: l’argento sterling contiene il 92,5% di argento e il 7,5% di rame, che lo indurisce {{c:lefteri:162}}.',
    'Viene spontaneo pensarlo come un materiale da gioielleria, ma ha proprietà eccezionali sfruttate in industrie meno note. È il conduttore di elettricità più efficiente e riflette molto la luce: per questo si accoppia al vetro negli specchi, nei vetri che riflettono luce e calore e nelle lenti fotocromatiche {{c:lefteri:162}}.',
    'Resiste molto bene alla corrosione, ma va curato per conservare l’aspetto lucente: all’aria lui e le sue leghe anneriscono e si opacizzano {{c:delcurto:163}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Reagisce con le sostanze chimiche e si annerisce: un tempo le posate d’argento servivano a scoprire il veleno nel cibo, perché diventavano nere a contatto con l’arsenico {{c:lefteri:162}}.',
    'Alla luce forma immagini latenti che si possono sviluppare in seguito: per questo è stato a lungo il materiale della fotografia tradizionale. Con il declino della pellicola, uno dei campi in crescita sono le applicazioni antimicrobiche, come il controllo degli odori nei capi da indossare {{c:lefteri:162}}.',
    'Le sue leghe sono molte: con il rame l’argento sterling, l’argento Britannia e lo shibuichi; con l’{{l:oro|oro}} l’elettro; con il mercurio l’amalgama; con rame e germanio l’Argentium; con il {{l:platino|platino}} lo sterling al platino; con rame e oro il goloid; il biglione è invece rame o bronzo, a volte con argento {{c:lefteri:163}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto costano i metalli preziosi', unita: '€/kg', scalaLog: true,
      didascalia: 'Prezzo al kg dei tre metalli preziosi {{c:lefteri:161-165}}. La scala è logaritmica: l’argento costa circa cinquanta volte meno dell’oro.',
      voci: vociPreziosi('argento') }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('molto malleabile e duttile', '', L(163)), ND),
    riga('tenacita', v('puro è molto tenero', '', L(162)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('eccezionale; ha anche la più alta conducibilità elettrica tra i metalli', '', L(163)), ND),
    riga('durabilita', v('resiste alla corrosione, ma si annerisce facilmente', '', L(163)), v('eccellente resistenza alla corrosione, ma all’aria annerisce e si opacizza', '', D(163)),
      'Per conservarne l’aspetto lucente serve manutenzione {{c:delcurto:163}}.'),
    riga('ottiche', v('riflette molto la luce; è sensibile alla luce', '', L(162)), ND),
    riga('costo', v('620', '£/kg', L(163)), ND),
  ],
  pro: [
    'Conduce in modo eccellente l’elettricità e il calore {{c:lefteri:162}}.',
    'È sensibile alla luce {{c:lefteri:162}}.',
    'È malleabile e duttile {{c:lefteri:162}}.',
    'È molto decorativo {{c:lefteri:162}}.',
    'È antibatterico {{c:lefteri:162}}.',
    'È riciclabile {{c:lefteri:162}}.'
  ],
  contro: [
    'Si scolorisce {{c:lefteri:162}}.',
    'Si annerisce facilmente {{c:lefteri:162}} {{c:delcurto:163}}.'
  ],
  applicazioni: [
    'Si usa soprattutto in gioielleria, nell’industria e in fotografia. Con la conducibilità più alta tra i metalli serve all’elettronica per le saldature; è molto usato per le placcature e scherma bene i campi elettromagnetici {{c:lefteri:163}}.',
    'Accoppiato al vetro fa specchi, vetri che riflettono luce e calore e lenti fotocromatiche; nei tessuti controlla gli odori e aiuta a regolare il calore del corpo {{c:lefteri:162}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione a freddo' },
    { nome: 'ricottura' },
    { nome: 'estrusione' },
    { nome: 'fusione a cera persa', gemello: 'microfusione' }
  ], fonte: '{{c:lefteri:162}}' },
  provenienza: [
    '**Provenienza.** Messico e Cina sono tra i maggiori produttori e insieme danno circa un terzo della produzione mondiale. Le riserve sono stimate intorno alle 530.000 tonnellate {{c:lefteri:163}}.',
    `**Costo.** ${euro('620')} {{c:lefteri:163}}.`,
    '**Sostenibilità.** Non è noto come dannoso per il corpo, e la capacità di frenare la crescita dei batteri è un vantaggio. È il principale ingrediente attivo delle celle fotovoltaiche, e nei rivestimenti dei vetri riduce la luce ultravioletta che passa {{c:lefteri:162}}.'
  ],
  dubbi: [],
  famiglia: 'Metalli preziosi, detti anche nobili {{c:delcurto:163}}.'
}));

// ---------- PLATINO ----------
scrivi(scheda({
  slug: 'platino', nome: 'Platino', sigla: 'Pt', nomeOriginale: 'Platinum (Pt)',
  sintesi: 'Un metallo prezioso bianco, tenero e duttile, che resiste al calore e alla corrosione: dai gioielli alle marmitte catalitiche {{c:lefteri:164-165}}.',
  inBreve: [
    'I materiali acquistano valore in molti modi: per associazione, per il peso, per l’età, per la produzione, per il contesto. I metalli danno valore a un prodotto più facilmente dei compositi high-tech o dei materiali intelligenti, e il platino, dai pennini delle stilografiche ai dischi dei computer, ha molti più usi della sola gioielleria {{c:lefteri:164}}.',
    'Fa parte dei metalli preziosi: è bianco, tenero e duttile, e dà il nome a una famiglia di metalli che comprende palladio, iridio, rodio, rutenio e osmio {{c:lefteri:164}}.',
    'Come l’oro e l’{{l:argento|argento}} mostra un’eccellente resistenza alla corrosione {{c:delcurto:163}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È più duttile di argento, {{l:rame|rame}} e {{l:oro|oro}}, ma più pesante dell’oro. Come l’oro è molto malleabile: con un solo grammo si può tirare un filo lungo un miglio. Proprio perché è duttile, spesso lo si lega con altri metalli per renderlo più duro {{c:lefteri:164}}.',
    'In gioielleria si usa per densità, durezza, resistenza e resistenza all’ossidazione, qualità che lo rendono adatto alle montature delle pietre preziose {{c:lefteri:164}}. Fonde a 1768,3 °C {{c:lefteri:165}}.',
    'Un esempio del valore dei metalli sono i pennini Montblanc, in oro massiccio a 18 carati: all’inizio l’oro resisteva alle sostanze chimiche dei primi inchiostri, oggi conta il prestigio e la capacità di flettersi durante la scrittura. L’oro però è tenero e si consumerebbe in fretta, perciò la punta è in iridio, un metallo durissimo del gruppo del platino {{c:lefteri:164}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto costano i metalli preziosi', unita: '€/kg', scalaLog: true,
      didascalia: 'Prezzo al kg dei tre metalli preziosi {{c:lefteri:161-165}}. Il platino costa poco meno dell’oro. La scala è logaritmica.',
      voci: vociPreziosi('platino') }
  ],
  proprieta: [
    riga('densita', v('alta; più pesante dell’oro', '', L('164-165')), ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('duttile, più di argento, rame e oro', '', L(164)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('eccellente resistenza al calore', '', L(164)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('non si ossida; ottima resistenza chimica e alla corrosione', '', L(165)), v('eccellente resistenza alla corrosione', '', D(163))),
    riga('ottiche', v('bianco; buona finitura superficiale', '', L('164-165')), ND),
    riga('costo', v('30047', '£/kg', L(165)), ND, 'Costa molto, e per questo si usa solo in oggetti di valore {{c:lefteri:164}}.'),
  ],
  pro: [
    'È duttile {{c:lefteri:164}}.',
    'È molto decorativo {{c:lefteri:164}}.',
    'Resiste molto bene al calore {{c:lefteri:164}}.',
    'È biocompatibile {{c:lefteri:164}}.',
    'Resiste alla corrosione {{c:lefteri:164}} {{c:delcurto:163}}.',
    'È riciclabile {{c:lefteri:164}}.'
  ],
  contro: [
    'È piuttosto costoso, quindi si usa solo in oggetti di valore {{c:lefteri:164}}.'
  ],
  applicazioni: [
    'È noto soprattutto per i gioielli, che però ne assorbono solo il 38% circa. Si usa nelle marmitte catalitiche, nelle stilografiche, nelle candele dei motori d’aereo, che sfruttano resistenza al calore e conducibilità, nei rivestimenti delle lamette, nei contatti elettrici e nei fili per resistenze. Rivestendo i dischi rigidi dei computer ne migliora le qualità magnetiche, così da memorizzare più dati {{c:lefteri:165}}.',
    'Grazie alla biocompatibilità si usa in chirurgia, e in lega con oro o argento, rame e {{l:zinco|zinco}} nei restauri dentali {{c:lefteri:165}}; in medicina serve anche a frenare la crescita delle cellule tumorali {{c:lefteri:164}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione a freddo' },
    { nome: 'ricottura' },
    { nome: 'estrusione' },
    { nome: 'fusione' }
  ], fonte: '{{c:lefteri:164}}' },
  provenienza: [
    '**Provenienza.** Il Sudafrica è il primo produttore e dà più di metà della produzione mondiale, che nel 2012 era di 192.000 kg. Le riserve mondiali sono stimate in 66.000.000 kg {{c:lefteri:165}}.',
    `**Costo.** ${euro('30047')} {{c:lefteri:165}}.`,
    '**Sostenibilità.** Il platino non è dannoso e non è tossico {{c:lefteri:164}}.'
  ],
  dubbi: ['Il Lefteri (p. 165) scrive «66,000,000 kg (933,190 lb)»: le due cifre non si corrispondono. Nella scheda si riporta solo il valore in kg.'],
  famiglia: 'Metalli preziosi, detti anche nobili {{c:delcurto:163}}.'
}));

// ======================================================================
// RAME E LEGHE
// ======================================================================

// ---------- RAME ----------
scrivi(scheda({
  slug: 'rame', nome: 'Rame', sigla: 'Cu', nomeOriginale: 'Copper (Cu)',
  sintesi: 'Un metallo antichissimo dal colore ramato, eccellente conduttore di calore ed elettricità, e la base di ottoni e bronzi {{c:lefteri:168}}.',
  inBreve: [
    'Si riconosce dal colore ramato, caldo e intenso, che forse stona con il linguaggio visivo di oggi, dove la tecnologia chiede metalli più chiari e brillanti. Eppure dal suo primo uso, circa 10.000 anni fa, ha avuto un ruolo in molti passaggi dell’evoluzione umana, tanto da dare il nome a un’epoca, il Calcolitico {{c:lefteri:168}}.',
    'È una materia prima che si combina con altri metalli: con lo {{l:stagno|stagno}} dà il bronzo, con lo {{l:zinco|zinco}} l’ottone, e si lega anche con {{l:nichel|nichel}}, berillio e {{l:alluminio|alluminio}}. Le sue leghe sono più di 400, quasi una famiglia di materiali a sé {{c:lefteri:168}}.',
    'Ha un insieme di proprietà che nessun altro materiale industriale possiede: alta conducibilità elettrica e termica, facilità di formatura a caldo e a freddo, buone caratteristiche meccaniche anche a temperature bassissime, buona resistenza alla corrosione, facilità di saldatura e brasatura, possibilità di essere colorato {{c:delcurto:130}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il rame ha densità 8,96 g/cm³, fonde a 1083 °C e a temperatura ambiente ha reticolo cubico a facce centrate {{c:delcurto:130}}.',
    'Le sue proprietà meccaniche sono relativamente basse: lo sforzo di rottura è di 235 MPa e il limite elastico di 76 MPa. Si possono aumentare solo con l’{{t:incrudimento|aumento di resistenza e durezza di un metallo ottenuto deformandolo plasticamente a freddo}}, fino a 395 MPa di rottura e 365 MPa di limite elastico {{c:delcurto:130}}.',
    'Con l’{{l:argento|argento}} è il materiale che conduce meglio il calore, ed è per questo che al tatto sembra freddo {{c:lefteri:168}}. La sua conducibilità termica è di 397 W/m K, contro i 238 dell’alluminio e i 78,2 del ferro {{c:delcurto:121}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Il rame conduce il calore meglio degli altri metalli', unita: 'W/m K',
      didascalia: 'Conducibilità termica dei principali metalli; per lo zinco la tabella non dà un valore {{c:delcurto:121}}.',
      voci: [
        voce('Rame', v('397', 'W/m K', D(121)), { evidenzia: true }),
        voce('Alluminio', v('238', 'W/m K', D(121))),
        voce('Ferro', v('78,2', 'W/m K', D(121))),
        voce('Titanio', v('21,6', 'W/m K', D(121))),
        voce('Magnesio', v('7,8', 'W/m K', D(121)))
      ] }
  ],
  proprieta: [
    riga('densita', ND, v('8,96', 'g/cm³', D(130), { nota: 'arrotondata a 8,9 nelle tabelle' })),
    riga('modulo', ND, [v('125', 'GPa', D(121), { nota: 'tabella dei metalli e dei dodici materiali' }), v('30', 'GPa', D(120), { nota: 'nel testo' })]),
    riga('resistenza', ND, [v('235', 'MPa', D(130), { nota: 'sforzo di rottura; fino a 395 MPa incrudito' }), v('50', 'MPa', D(36), { nota: 'tabella dei dodici materiali' })]),
    riga('allungamento', v('duttile e malleabile, quindi facile da lavorare', '', L(169)), v('40', '%', D(36))),
    riga('tenacita', v('tenace', '', L(169)), v('60', 'MPa√m', D(36))),
    riga('tmax', ND, v('200', '°C', D(46))),
    riga('conducibilita-termica', v('eccellente conduttore termico ed elettrico', '', L(169)), v('397', 'W/m K', D(121))),
    riga('durabilita', v('buona resistenza alla corrosione', '', L(169)), v('buona, anche in atmosfera marina', '', D(163)),
      'Si protegge da solo con i suoi prodotti di corrosione: la patina verde dei tetti in rame ha anche un valore estetico, ma possono servire anni perché si formi {{c:delcurto:163}}.'),
    riga('ottiche', v('colore ramato; buona finitura superficiale', '', L('168-169')), v('opaco', '', D(46))),
    riga('costo', v('4,50', '£/kg', L(169)), v('2,50', '€/kg', D(32), { nota: '22 €/dm³ per unità di volume' })),
  ],
  pro: [
    'È versatile {{c:lefteri:168}}.',
    'Ha un’ottima finitura {{c:lefteri:168}}.',
    'È tenace {{c:lefteri:168}}.',
    'Conduce in modo eccellente il calore e l’elettricità {{c:lefteri:168}} {{c:delcurto:130}}.',
    'Si forma facilmente a caldo e a freddo, si salda e si brasa facilmente {{c:delcurto:130}}.',
    'È riciclabile {{c:lefteri:168}}.'
  ],
  contro: [
    'Come l’ottone, può avere un’aria antiquata {{c:lefteri:168}}.',
    'Le proprietà meccaniche sono relativamente basse {{c:delcurto:130}}.',
    'Puro si cola male ed è troppo tenero per lavorarlo facilmente alle macchine utensili {{c:delcurto:131}}.'
  ],
  applicazioni: [
    'È impossibile elencare tutti i suoi usi: coperture, fili per l’elettricità e avvolgimenti dei motori, condotte d’acqua, pentole, gioielli. È la base di {{l:ottone-bronzo|ottone e bronzo}}, e in fibre si usa perfino nei calzini, dove grazie alle proprietà antimicrobiche riduce gli odori {{c:lefteri:169}}.',
    'Si usa in campo elettrico (conduttori, contatti, avvolgimenti, interruttori), civile (tubi per acqua e gas, tetti, grondaie, rivestimenti), chimico (serbatoi, bollitori, scambiatori di calore), meccanico (guarnizioni, chiodi, rivetti, radiatori per auto) ed elettronico {{c:delcurto:130-131}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'fusione in sabbia', gemello: 'fusione-sabbia' },
    { nome: 'pressofusione', gemello: 'pressofusione' },
    { nome: 'forgiatura', gemello: 'forgiatura' },
    { nome: 'estrusione' },
    { nome: 'elettrodeposizione', gemello: 'galvanostegia' },
    { nome: 'tranciatura', gemello: 'punzonatura-tranciatura' },
    { nome: 'laminazione' },
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' },
    { nome: 'lavorazione alle macchine utensili', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:168}}' },
  provenienza: [
    '**Provenienza.** Si trova anche puro in natura, ma le fonti principali sono minerali come cuprite, malachite, azzurrite, calcopirite e bornite; circa il 90% del rame primario viene da minerali solforati. I maggiori produttori sono Cile e Cina {{c:lefteri:169}}. Le quantità non coincidono nelle due fonti: secondo lo US Geological Survey, nel 2011 la produzione mondiale di rame era di circa 16 milioni di tonnellate l’anno, con riserve sfruttabili di circa 690 milioni {{cv:lefteri:168}}; per l’altra fonte la produzione annua di rame e leghe di rame è stimata in circa 10 milioni di tonnellate, contro i 700 dell’{{l:acciaio|acciaio}} {{cv:delcurto:130}}.',
    `**Costo.** I prezzi non coincidono nelle due fonti: ${euro('4,50')} {{cv:lefteri:169}}; 2,50 €/kg, cioè 22 €/dm³ {{cv:delcurto:32}}.`,
    '**Sostenibilità.** È così diffuso perché si estrae e si separa facilmente dai suoi minerali; i suoi depositi sono sparsi ovunque nell’ambiente, perché si lega facilmente alla materia organica e ai minerali {{c:lefteri:168}}.'
  ],
  conflitti: [
    'quantità di rame: produzione mondiale circa 16 milioni di t l’anno nel 2011 (lefteri p. 168) | produzione annua di rame e leghe circa 10 milioni di t (delcurto p. 130)',
    'costo del rame: 4,50 £/kg (lefteri p. 169) | 2,50 €/kg (delcurto p. 32)'
  ],
  dubbi: ['Il Del Curto dà per il rame un modulo elastico di 125 GPa nelle tabelle 6.1 e 3.4 (pp. 121, 36) ma di 30 GPa nel testo di p. 120; la cifra è stata controllata sull’immagine della pagina. Nella scheda compaiono entrambi.',
    'Per la resistenza del rame il Del Curto dà 235 MPa di rottura e 76 MPa di limite elastico (p. 130), 100 MPa di limite elastico nella tab. 6.1 (p. 121) e 50 MPa nella tab. 3.4 (p. 36). Nella tabella delle proprietà compaiono il valore di rottura e quello della tab. 3.4.'],
  famiglia: 'Rame e leghe di rame {{c:delcurto:130}}.'
}));

// ---------- OTTONE E BRONZO ----------
scrivi(scheda({
  slug: 'ottone-bronzo', nome: 'Ottone e bronzo', sigla: '', nomeOriginale: 'Brass & Bronze',
  sintesi: 'Le leghe di rame più note: si colano benissimo anche in forme complesse, resistono alla corrosione e costano meno del rame, ma possono sembrare antiquate {{c:lefteri:166-167}}.',
  inBreve: [
    'L’ottone sembra fermo nel tempo: non fa pensare all’estetica moderna, ma a epoche antiche, con il suo colore caldo da zucchero di canna. Le sue qualità acustiche ne hanno fatto il materiale di molti strumenti musicali, dalle campane alle trombe, e come l’{{l:argento|argento}} si ossida e va lucidato, un piccolo rito legato al suo uso {{c:lefteri:166}}.',
    'Rispetto al {{l:rame|rame}} puro le sue leghe sono più resistenti, si colano meglio, si lavorano meglio alle macchine utensili e resistono meglio alla corrosione, soprattutto in acqua di mare {{c:delcurto:131}}.',
    'Non sono materiali unici ma vaste famiglie, ciascuna con proprietà diverse {{c:lefteri:166}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La definizione non è la stessa nelle due fonti. Per una l’ottone semplice contiene circa il 65% di rame e non più del 40% di {{l:zinco|zinco}}, e il termine bronzo indica in genere le leghe di rame in cui l’elemento principale aggiunto è lo {{l:stagno|stagno}} o lo zinco {{cv:lefteri:166}}. Per l’altra gli ottoni sono leghe rame-zinco e i bronzi leghe rame-stagno, con stagno di norma fino al 12% e a volte fino al 25% {{cv:delcurto:131-132}}.',
    'Negli ottoni la resistenza e la duttilità crescono aggiungendo zinco fino al 30% circa; oltre, la resistenza continua a crescere fino al 45% di zinco ma la duttilità cala in fretta {{c:delcurto:131}}. Gli ottoni rossi, con il 5–20% di zinco, sono i più lavorabili alle macchine e i più resistenti alla corrosione, con colori dal rosa al dorato; i gialli, con il 30–35%, uniscono resistenza e ottima duttilità e sopportano forti deformazioni a freddo; quelli con il 35–40% hanno le migliori caratteristiche meccaniche ma si lavorano male a freddo {{c:delcurto:132}}.',
    'Lo stagno aumenta la durezza e la resistenza all’usura del rame molto più dello zinco {{c:delcurto:132}}: il bronzo delle statue ne contiene circa il 10%, la metà di quello usato per pezzi tecnici più tenaci come le pale delle turbine {{c:lefteri:166}}. Aggiungendo {{l:nichel|nichel}} agli ottoni si ottengono i {{t:metalli bianchi|leghe di rame, zinco e nichel di colore simile all’argento, come alpacche e packfong}}, bianchi come l’argento e molto più resistenti degli ottoni {{c:delcurto:133}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Limite elastico del rame e delle sue leghe', unita: 'MPa',
      didascalia: 'Limite elastico del rame puro {{c:delcurto:130}}, degli ottoni {{c:delcurto:132}} e dei bronzi {{c:delcurto:133}}, allo stato ricotto e incrudito. Dove la fonte dà un intervallo o un valore massimo la barra arriva al valore più alto.',
      voci: [
        voce('Rame puro', v('76', 'MPa', D(130))),
        voce('Rame incrudito', v('365', 'MPa', D(130))),
        voce('Ottoni', v('75–180', 'MPa', D(132)), { evidenzia: true, numero: 180 }),
        voce('Ottoni incruditi', v('fino a 450', 'MPa', D(132)), { evidenzia: true, numero: 450 }),
        voce('Bronzi ricotti', v('75–200', 'MPa', D(133)), { evidenzia: true, numero: 200 }),
        voce('Bronzi incruditi', v('600', 'MPa', D(133)), { evidenzia: true })
      ] }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('buona resistenza e duttilità', '', L(167)), v('75–200', 'MPa', D('132-133'), { nota: 'limite elastico: 75–180 negli ottoni, 75–200 nei bronzi ricotti; incruditi fino a 450 e 600' }),
      'Il {{t:incrudimento|aumento di resistenza e durezza di un metallo ottenuto deformandolo plasticamente a freddo}} può più che raddoppiare il limite elastico {{c:delcurto:132-133}}.'),
    riga('allungamento', v('duttile', '', L(166)), v('negli ottoni cresce con lo zinco fino al 30% circa, poi cala in fretta', '', D(131))),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente resistenza alla corrosione', '', L(167)), v('i bronzi resistono molto alla corrosione, anche in acqua di mare', '', D(132)),
      'Per conservare l’aspetto metallico gli ottoni vanno lucidati spesso; i colori che il bronzo prende corrodendosi sono invece spesso apprezzati {{c:delcurto:163}}.'),
    riga('ottiche', v('colore caldo, da zucchero di canna', '', L(166)), v('ottoni dal rosa al dorato; metalli bianchi simili all’argento', '', D('132-133'))),
    riga('costo', v('2,50', '£/kg', L(167), { nota: 'meno del rame' }), v('gli ottoni rossi, con più rame, costano più di quelli ricchi di zinco', '', D(132))),
  ],
  pro: [
    'Si cola molto bene {{c:lefteri:166}} {{c:delcurto:131}}.',
    'Si adatta a molti processi produttivi {{c:lefteri:166}}.',
    'Resiste alle radiazioni nucleari {{c:lefteri:166-167}}.',
    'È resistente e duttile {{c:lefteri:166}}.',
    'Costa meno del rame e si lavora bene alle macchine utensili {{c:lefteri:167}}.',
    'È antimicrobico e conduce molto bene l’elettricità {{c:lefteri:167}}.',
    'È riciclabile {{c:lefteri:166}}.'
  ],
  contro: [
    'Può avere un’aria antiquata {{c:lefteri:166}}.',
    'Per via dello zinco la saldatura può essere difficile {{c:lefteri:166}}.',
    'Gli ottoni più ricchi di zinco si lavorano male a freddo {{c:delcurto:132}}.'
  ],
  applicazioni: [
    'Le leghe di ottone si usano per spine elettriche, attacchi delle lampadine, strumenti medici, pressacavi, cuscinetti, ruote dentate, raccordi domestici e idraulici, parti di aerei, treni e auto. Un uso tipico sono le viti per legno, che sfruttano la resistenza alla corrosione; come il rame, si usa dove servono proprietà antimicrobiche, soprattutto negli ospedali {{c:lefteri:167}}.',
    'Ogni tipo di ottone ha i suoi usi: monete e medaglie, ferramenta marina, conduttori elettrici, strumenti musicali, radiatori, impieghi navali, corrimani {{c:delcurto:132}}. I bronzi si usano per monete e guarnizioni, ingranaggi e cuscinetti, getti resistenti all’usura, statue e campane {{c:delcurto:133}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'fusione in sabbia', gemello: 'fusione-sabbia' },
    { nome: 'pressofusione', gemello: 'pressofusione' },
    { nome: 'forgiatura', gemello: 'forgiatura' },
    { nome: 'estrusione' },
    { nome: 'elettroformatura', gemello: 'elettroformatura' },
    { nome: 'tranciatura', gemello: 'punzonatura-tranciatura' },
    { nome: 'laminazione' },
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' },
    { nome: 'lavorazione alle macchine utensili', gemello: 'lavorazione-cnc' },
    { nome: 'tornitura in lastra', gemello: 'tornitura-lastra' },
    { nome: 'brasatura', gemello: 'brasatura' },
    { nome: 'saldatura' }
  ], fonte: '{{c:lefteri:166}}' },
  provenienza: [
    '**Provenienza.** Ottone e bronzo sono fatti soprattutto di rame, e il Cile è una delle fonti principali {{c:lefteri:167}}.',
    `**Costo.** ${euro('2,50')}, meno del rame {{c:lefteri:167}}.`,
    '**Sostenibilità.** L’ottone si produce spesso da rottami riciclati: nel Regno Unito i produttori usano quasi il 100% di rottame d’ottone. Il rame, suo ingrediente principale, si produce in circa 16 milioni di tonnellate l’anno, con riserve sfruttabili di circa 690 milioni {{c:lefteri:166}}.'
  ],
  conflitti: ['definizione di bronzo: lega di rame con stagno o zinco come elemento principale (lefteri p. 166) | lega rame-stagno, mentre le leghe rame-zinco sono ottoni (delcurto p. 131-132)'],
  dubbi: ['Il Lefteri (p. 166) dà per lo zinco una produzione di «around 12,000 tonnes per year» con riserve di 250.000 tonnelate: cifre che non sono state riportate (vedi la scheda dello zinco).',
    'L’OCR del Del Curto a p. 133 legge «1 600 MPa» per il bronzo incrudito: sull’immagine della pagina si legge «600 MPa», il valore usato.'],
  famiglia: 'Leghe di rame {{c:delcurto:131}}.'
}));

// ======================================================================
// ALTRI METALLI
// ======================================================================

// ---------- CROMO ----------
scrivi(scheda({
  slug: 'cromo', nome: 'Cromo', sigla: 'Cr', nomeOriginale: 'Chromium (Cr)',
  sintesi: 'Un metallo duro e grigio che si lucida a specchio e resiste alla corrosione: si usa soprattutto come rivestimento e come elemento di lega degli acciai inossidabili {{c:lefteri:170}}.',
  inBreve: [
    'La sua caratteristica più evidente è la lucentezza. Come materia prima è un metallo duro e grigio, con un alto punto di fusione, che si può lucidare fino a una brillantezza straordinaria, come sa ogni appassionato di auto d’epoca {{c:lefteri:170}}.',
    'Resiste molto bene alla corrosione perché impedisce all’ossigeno di diffondere nelle superfici che riveste: si sono trovate spade e bulloni rivestiti di cromo di 2000 anni fa senza traccia di ruggine. Per questo è il rivestimento protettivo e decorativo di moltissimi prodotti in metallo {{c:lefteri:170}}.',
    'Negli acciai inossidabili ne serve almeno il 12% perché il metallo si possa {{l:corrosione|passivare}}: sulla superficie si forma un film di ossido sottilissimo e invisibile che lo protegge dalla corrosione {{c:delcurto:124-125}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La forma più comune del cromo metallico è come elemento di lega dell’{{l:acciaio-inox|acciaio inossidabile}}, dove ne aumenta la durezza {{c:lefteri:170}}. Negli inossidabili ferritici il cromo va dall’11,5 al 27%; il tipo più usato, l’AISI 430, ne contiene il 17% {{c:delcurto:127}}.',
    'Si lega anche con {{l:rame|rame}}, {{l:molibdeno|molibdeno}} e vanadio, e con l’{{l:acciaio|acciaio}} per gli acciai al cromo {{c:lefteri:171}}.',
    'Come rivestimento decorativo, per distinguerlo dalle cromature tecniche, si stende spesso sopra uno strato di {{l:nichel|nichel}} lucido e dà la finitura brillante, a specchio, che tutti conoscono {{c:lefteri:170}}.'
  ] },
  schemi: [ schemaCosti('cromo', 'il cromo') ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('alto punto di fusione', '', L(170)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente resistenza alla corrosione', '', L('170-171')), v('negli inossidabili, almeno il 12% di cromo rende il metallo passivabile', '', D('124-125'))),
    riga('ottiche', v('si lucida a specchio', '', L(170)), ND),
    riga('costo', v('0,36', '£/kg', L(171)), ND),
  ],
  pro: [
    'È molto duro {{c:lefteri:170-171}}.',
    'Resiste alla corrosione {{c:lefteri:170}}.',
    'Costa poco {{c:lefteri:170}}.',
    'Dà una finitura decorativa molto brillante {{c:lefteri:170}}.'
  ],
  contro: [
    'Alcuni processi di cromatura producono sostanze tossiche {{c:lefteri:170}}.'
  ],
  applicazioni: [
    'La cromatura decorativa è stata usata per moltissime parti delle auto, dalle maniglie delle portiere ai paraurti, e poi per biciclette, mobili e maniglie. In lega con l’acciaio al vanadio si usa per attrezzi come le chiavi inglesi, con il nichel per gli elettrodi delle candele. Oggi però molti produttori lo evitano per le sostanze tossiche legate alla cromatura {{c:lefteri:171}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'cromatura per elettrodeposizione', gemello: 'galvanostegia' }
  ], fonte: '{{c:lefteri:170}}' },
  provenienza: [
    '**Provenienza.** È ampiamente disponibile {{c:lefteri:171}}. È però meno abbondante del {{l:titanio|titanio}} {{c:delcurto:136}}.',
    `**Costo.** ${euro('0,36')} {{c:lefteri:171}}.`,
    '**Sostenibilità.** Il cromo esavalente è cancerogeno ed estremamente tossico: per questo i metodi di cromatura moderni usano il cromo trivalente {{c:lefteri:170}}.'
  ],
  dubbi: ['Il Lefteri (p. 170) dà per lo strato di cromo decorativo uno spessore di 0,0006 cm nel testo e di 0,3 micron nel riquadro sulla produzione: le due cifre non coincidono (0,0006 cm sono 6 micron). Nessuna delle due è stata riportata.'],
  famiglia: 'Metalli non ferrosi; negli acciai inossidabili è l’elemento di lega principale {{c:delcurto:124}}.'
}));

// ---------- PELTRO ----------
scrivi(scheda({
  slug: 'peltro', nome: 'Peltro', sigla: '', nomeOriginale: 'Pewter',
  sintesi: 'Una lega di stagno molto malleabile che si lucida bene e non si ossida, legata a un’immagine tradizionale e artigianale {{c:lefteri:172-173}}.',
  inBreve: [
    'Se la parola «tradizionale» fosse un materiale, potrebbe essere il peltro. È difficile trovarne usi nel design contemporaneo: più di altri metalli ha associazioni storiche, come i boccali, e si usa almeno dai tempi degli egizi {{c:lefteri:172}}.',
    'Le aziende del settore puntano sui valori tradizionali dell’artigianato; solo pochi designer contemporanei lo usano, per esempio in collezioni di stoviglie che lo allontanano dal boccale {{c:lefteri:172}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La sua qualità tecnica più evidente è la malleabilità, che viene dall’alta quota di {{l:stagno|stagno}}, almeno l’85%. Il resto è {{l:rame|rame}}, antimonio e un pizzico di bismuto: rame e antimonio induriscono lo stagno, che da solo è tenero {{c:lefteri:172}}.',
    'La quantità di stagno cambia molto con il luogo e l’epoca: il peltro dei romani conteneva circa il 70% di stagno e il 30% di piombo, mentre il peltro fine arriva al 95% di stagno {{c:lefteri:172}}.',
    'Fonde a una temperatura relativamente bassa, 250 °C {{c:lefteri:173}}.'
  ] },
  schemi: [ schemaFusione('peltro', 'il peltro') ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('molto malleabile', '', L(173)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('non si ossida', '', L(173)), ND),
    riga('ottiche', v('si lucida molto', '', L(173)), ND),
    riga('costo', v('30', '£/kg', L(173), { daVerificare: true }), ND),
  ],
  pro: [
    'È malleabile {{c:lefteri:172}}.',
    'Non si ossida {{c:lefteri:172}}.',
    'Si lucida molto {{c:lefteri:172}}.',
    'Non è tossico {{c:lefteri:173}}.',
    'È riciclabile {{c:lefteri:172}}.'
  ],
  contro: [
    'Può soffrire dell’associazione con i processi produttivi del passato {{c:lefteri:172}}.'
  ],
  applicazioni: [
    'I campi d’uso principali sono piatti, boccali di stile antico e oggetti ornamentali, in particolare per le chiese {{c:lefteri:173}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'colata per gravità' },
    { nome: 'fusione in sabbia', gemello: 'fusione-sabbia' },
    { nome: 'fusione centrifuga', gemello: 'fusione-centrifuga' },
    { nome: 'colata in stampi di gomma o silicone' },
    { nome: 'formatura a freddo' },
    { nome: 'laminazione' },
    { nome: 'tornitura in lastra', gemello: 'tornitura-lastra' },
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' },
    { nome: 'formatura a mano' },
    { nome: 'ricottura, tempra e rinvenimento' }
  ], fonte: '{{c:lefteri:172}}' },
  provenienza: [
    '**Provenienza.** Il maggior produttore di stagno è la Cina, ma l’industria del peltro britannica ha il suo centro a Sheffield {{c:lefteri:173}}.',
    `**Costo.** ${euro('30')}, prezzo da verificare {{c:lefteri:173}}.`,
    '**Sostenibilità.** Ingredienti come piombo e antimonio sono un problema serio e nel peltro moderno non si usano più. Il peltro è riciclabile {{c:lefteri:172}}.'
  ],
  dubbi: ['Il Lefteri (p. 173) dà il costo come «£30 ($20) per kg»: le due cifre sono incoerenti, perché altrove nel libro il dollaro vale meno della sterlina. Il prezzo è segnato da verificare.'],
  famiglia: 'Leghe di stagno {{c:lefteri:172}}.'
}));

// ---------- ALLUMINIO ----------
scrivi(scheda({
  slug: 'alluminio', nome: 'Alluminio', sigla: 'Al', nomeOriginale: 'Aluminium (Al)',
  sintesi: 'Il metallo leggero più usato: resistente rispetto al peso, resistente alla corrosione, facile da lavorare e riciclabile, ma molto energivoro da produrre {{c:lefteri:174-175}}.',
  inBreve: [
    'Quando le leghe di alluminio arrivarono sul mercato, alla fine dell’Ottocento, erano un materiale nuovo e ambito: per posate e stoviglie l’alluminio valeva più dell’{{l:oro|oro}} e costava circa il doppio. Negli anni Cinquanta la leggerezza e la resistenza lo portarono negli edifici e in veicoli diventati icone, come la roulotte Airstream {{c:lefteri:174}}.',
    'In poco più di un secolo è diventato uno dei metalli più usati al mondo, secondo solo all’{{l:acciaio|acciaio}}. Con il {{l:magnesio|magnesio}} e il {{l:titanio|titanio}} forma il trio dei metalli leggeri, e per la sua combinazione di resistenza, leggerezza e resistenza alla corrosione è il metallo ideale per i trasporti, dalle navi agli aerei {{c:lefteri:174}}.',
    'La qualità più importante è la leggerezza: la sua densità è circa un terzo di quella dell’acciaio. Si stima che i componenti strutturali di aerei ed elicotteri siano per il 90% in leghe di alluminio ad alta resistenza {{c:delcurto:134}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'L’alluminio ha densità 2,71 g/cm³, fonde a 660 °C e ha reticolo cubico a facce centrate {{c:delcurto:133}}. Il sistema più usato per classificarlo è quello dell’Aluminum Association, con quattro cifre: la prima indica la famiglia, da 1xxx per l’alluminio puro a 7xxx per le leghe alluminio-zinco {{c:delcurto:134}}.',
    'L’alluminio puro ha caratteristiche meccaniche relativamente basse: nell’alluminio 1050, puro al 99,5%, lo sforzo di rottura è di 76 MPa e con il massimo incrudimento arriva a 160 MPa {{c:delcurto:135}}. Le leghe sono molto più resistenti: aggiungendo il 4% di {{l:rame|rame}} si ottiene il duralluminio, e con tempra di soluzione e {{t:invecchiamento|trattamento termico che fa precipitare nel metallo particelle finissime, che ne ostacolano la deformazione e lo rafforzano}} lo sforzo di rottura sale fino a 485 MPa {{c:delcurto:120}}.',
    'Ogni famiglia di leghe ha il suo carattere: le alluminio-silicio (4000) resistono meglio alla corrosione e si colano benissimo, e sono soprattutto leghe da getto; le alluminio-zinco (7000) sono le più resistenti, con limite elastico anche di 500 MPa, ma più pesanti e meno resistenti alla corrosione {{c:delcurto:136}}.'
  ] },
  schemi: [
    schemaLeggeri('alluminio', 'L’alluminio'),
    { id: 'confronto', titolo: 'Come la lega rafforza l’alluminio', unita: 'MPa',
      didascalia: 'Sforzo di rottura dell’alluminio, del duralluminio (96% alluminio, 4% rame) e del duralluminio dopo tempra di soluzione e invecchiamento {{c:delcurto:120}}.',
      voci: [
        voce('Alluminio', v('75', 'MPa', D(120))),
        voce('Duralluminio', v('185', 'MPa', D(120)), { evidenzia: true }),
        voce('Duralluminio invecchiato', v('fino a 485', 'MPa', D(120)), { evidenzia: true, numero: 485 })
      ] }
  ],
  proprieta: [
    riga('densita', v('leggero', '', L(174)), v('2,71', 'g/cm³', D(133), { nota: 'circa un terzo di quella dell’acciaio' })),
    riga('modulo', ND, v('74', 'GPa', D(121))),
    riga('resistenza', v('buon rapporto resistenza/peso', '', L(175)), v('260', 'MPa', D(121), { nota: 'sforzo di rottura indicativo; fino a 550 MPa nelle leghe migliori' })),
    riga('allungamento', ND, v('22', '%', D(36))),
    riga('tenacita', ND, v('28', 'MPa√m', D(36))),
    riga('tmax', ND, v('200', '°C', D(46))),
    riga('conducibilita-termica', ND, v('238', 'W/m K', D(121))),
    riga('durabilita', v('eccellente resistenza alla corrosione', '', L(175)), v('buona: si passiva, ma con i cloruri può corrodersi localmente', '', D(164)),
      'Per evitare macchie e opacizzazioni lo si protegge con vernici o con l’anodizzazione, un’ossidazione controllata della superficie {{c:delcurto:164}}.'),
    riga('ottiche', v('si lucida molto; in polvere resta lucente', '', L('174-175')), v('opaco', '', D(46))),
    riga('costo', v('1,28', '£/kg', L(175)), v('1,50', '€/kg', D(32), { nota: '4 €/dm³ per unità di volume' }),
      'Al kg costa tre volte l’acciaio, ma per unità di volume costa uguale {{c:delcurto:32}}.'),
  ],
  pro: [
    'È facile da lavorare e versatile {{c:lefteri:174}}.',
    'Ha un buon rapporto tra resistenza e peso {{c:lefteri:174}} {{c:delcurto:134}}.',
    'Resiste alla corrosione {{c:lefteri:174}} {{c:delcurto:134}}.',
    'È compatibile con gli alimenti, conduce calore ed elettricità, non fa scintille e non è magnetico {{c:delcurto:135}}.',
    'È riciclabile {{c:lefteri:174}}.'
  ],
  contro: [
    'Produrlo richiede moltissima energia {{c:lefteri:174}}.',
    'Puro ha caratteristiche meccaniche relativamente basse {{c:delcurto:135}}.',
    'In presenza di cloruri può subire corrosione localizzata {{c:delcurto:164}}.'
  ],
  applicazioni: [
    'È così diffuso che è impossibile indicarne gli usi «tipici»: vanno dalle parti centrali delle ali dell’Airbus A380, lavorate con precisione estrema, alla linguetta delle lattine {{c:lefteri:175}}. In polvere resta lucente, e per questo si aggiunge a vernici e plastiche per dare un effetto metallico {{c:lefteri:174}}.',
    'L’alluminio puro si usa dove contano altre qualità più della resistenza: serramenti e pannelli di rivestimento, lattine e utensili da cucina, profilati e stampati, linee elettriche, applicazioni fotografiche, schermature elettriche {{c:delcurto:135}}. Per le leghe si prevede un uso crescente anche nelle auto {{c:delcurto:134}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione' },
    { nome: 'fusione' },
    { nome: 'lavorazione alle macchine utensili', gemello: 'lavorazione-cnc' },
    { nome: 'estrusione a impatto' }
  ], fonte: '{{c:lefteri:174}}' },
  provenienza: [
    '**Provenienza.** Si estrae dalla bauxite, che si trova soprattutto in zone tropicali e subtropicali, in Africa, nelle Indie Occidentali, in Sud America e in Australia, con qualche giacimento in Europa {{c:lefteri:175}}.',
    `**Costo.** ${euro('1,28')} {{c:lefteri:175}}; 1,50 €/kg {{c:delcurto:32}}.`,
    '**Sostenibilità.** Produrlo richiede moltissima energia, e per questo si ricicla molto: riciclare costa poca energia e fa risparmiare il 95% rispetto al metallo primario. È riciclabile al 100%, e quasi tre quarti di tutto l’alluminio mai prodotto è ancora in uso. Leggerezza e durata fanno risparmiare peso e allungano la vita dei prodotti {{c:lefteri:174}}.'
  ],
  dubbi: [],
  famiglia: 'Metalli leggeri, con magnesio e titanio {{c:delcurto:134}}.'
}));

// ---------- MAGNESIO ----------
scrivi(scheda({
  slug: 'magnesio', nome: 'Leghe di magnesio', sigla: 'Mg', nomeOriginale: 'Magnesium Alloys (Mg)',
  sintesi: 'Il metallo d’uso comune più leggero, rigido rispetto al peso e facile da colare, ma poco resistente alla corrosione e infiammabile {{c:lefteri:176}}.',
  inBreve: [
    'Dai primi utensili ai primi tentativi di volare abbiamo cercato materiali leggeri e resistenti. Con città sempre più popolose, spostamenti continui e prodotti in cui conta ridurre il peso, la leggerezza ha un valore: e il magnesio, il metallo d’uso comune più leggero, pesa un quarto dell’{{l:acciaio|acciaio}} e due terzi dell’{{l:alluminio|alluminio}} {{c:lefteri:176}}.',
    'Pesa poco più di un polimero, ma ha un modulo elastico molto più alto, 45 GPa contro 2–4 GPa, e buone caratteristiche meccaniche: è la soluzione ideale quando servono peso minimo e grande rigidezza, come nei computer portatili, nei telefoni e nei cerchioni delle auto sportive {{c:delcurto:139}}.',
    'È anche infiammabile e prende fuoco facilmente se ridotto in polvere o in strisce sottili: per questo è un ottimo accendifuoco nei kit da campeggio e di sopravvivenza, dove bastano le scintille di una pietra focaia, ed era usato nei primi flash fotografici {{c:lefteri:176}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il magnesio ha densità 1,74 g/cm³, fonde a 650 °C e a temperatura ambiente ha reticolo esagonale compatto {{c:delcurto:139}}. Fu prodotto per la prima volta dal chimico inglese Humphry Davy nel 1808 {{c:lefteri:176}}. In genere si lega con l’alluminio {{c:lefteri:177}}.',
    'Le sue leghe, dette ultraleggere, sono le più leggere tra i metalli, hanno un alto rapporto tra rigidezza e peso e tra resistenza e peso, si colano facilmente, smorzano le vibrazioni, resistono agli urti e alle ammaccature e si saldano {{c:delcurto:139-140}}.',
    'Uno dei pregi principali è che si lavorano molto bene alle macchine utensili: tempi più brevi, meno energia e quindi costi di produzione più bassi {{c:delcurto:140}}.'
  ] },
  schemi: [ schemaLeggeri('magnesio', 'Il magnesio') ],
  proprieta: [
    riga('densita', v('leggerissimo: un quarto dell’acciaio, due terzi dell’alluminio', '', L(176)), v('1,74', 'g/cm³', D(139), { nota: 'arrotondata a 1,7 o 1,8 in altre pagine' })),
    riga('modulo', ND, v('45', 'GPa', D(139), { nota: 'contro 2–4 GPa dei polimeri' })),
    riga('resistenza', ND, v('100–270', 'MPa', D(139), { nota: 'limite elastico; fino a 379 MPa di rottura nelle leghe migliori {{c:delcurto:121}}' })),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, v('resiste agli urti e alle ammaccature', '', D(140))),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, v('7,8', 'W/m K', D(121))),
    riga('durabilita', v('scarsa resistenza alla corrosione', '', L('176-177')), v('non particolarmente alta', '', D(140)),
      'Lo macchiano perfino i succhi di frutta e l’acqua gassata {{c:lefteri:176}}. A contatto con un metallo più resistente si degrada più in fretta: vedi {{l:corrosione|La corrosione}} {{c:delcurto:140}}.'),
    riga('ottiche', v('all’aria si opacizza e diventa grigio; finitura scarsa', '', L('176-177')), ND),
    riga('costo', v('2,55', '£/kg', L(177)), ND),
  ],
  pro: [
    'È leggerissimo {{c:lefteri:176}} {{c:delcurto:139}}.',
    'È molto disponibile {{c:lefteri:176}}.',
    'Si cola facilmente e smorza le vibrazioni {{c:delcurto:139-140}}.',
    'Si lavora alle macchine utensili in modo economico {{c:delcurto:140}}.',
    'È riciclabile {{c:lefteri:176}}.'
  ],
  contro: [
    'Si corrode facilmente {{c:lefteri:176}}.',
    'Ha una finitura superficiale scarsa {{c:lefteri:176}}.',
    'È difficile da lavorare a freddo {{c:lefteri:176}}.',
    'È molto infiammabile {{c:lefteri:176}}.'
  ],
  applicazioni: [
    'Un tempo si facevano in magnesio alcuni temperamatite; oggi si usa per i telai dell’elettronica di consumo, che ne sfruttano la leggerezza, per i telai delle valigie e per parti come i pedali delle biciclette {{c:lefteri:177}}.',
    'Le sue leghe sono la scelta giusta per computer portatili, telefoni e cerchioni delle auto sportive {{c:delcurto:139}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione' },
    { nome: 'microfusione', gemello: 'microfusione' },
    { nome: 'pressofusione', gemello: 'pressofusione' },
    { nome: 'saldatura' },
    { nome: 'anodizzazione', gemello: 'anodizzazione' }
  ], fonte: '{{c:lefteri:176}}' },
  provenienza: [
    '**Provenienza.** È uno dei metalli più abbondanti della Terra: ce n’è abbastanza da fare un pianeta della massa di Marte, con degli avanzi. Dopo il sodio è l’elemento più abbondante nel mare {{c:lefteri:177}}.',
    `**Costo.** ${euro('2,55')} {{c:lefteri:177}}.`,
    '**Sostenibilità.** Usare materiali leggeri come le leghe di magnesio riduce molto i consumi di energia e i costi di trasporto {{c:lefteri:176}}.'
  ],
  dubbi: ['La tab. 6.1 del Del Curto (p. 121) dà per il magnesio una conducibilità termica di 7,8 W/m K e una resistività di 160 µΩ·cm; la cifra è stata controllata sull’immagine della pagina e riportata com’è.'],
  famiglia: 'Metalli leggeri; le sue leghe sono dette ultraleggere {{c:delcurto:139}}.'
}));

// ---------- TUNGSTENO ----------
scrivi(scheda({
  slug: 'tungsteno', nome: 'Tungsteno', sigla: 'W', nomeOriginale: 'Tungsten (W, aka Wolfram)',
  sintesi: 'Un metallo pesantissimo e durissimo, con la resistenza alla temperatura più alta tra i metalli: il materiale dei filamenti delle lampadine {{c:lefteri:178-179}}.',
  inBreve: [
    'Come il {{l:titanio|titanio}}, il tungsteno è diventato per i designer un simbolo di prestazioni avanzate. Ma mentre il titanio ha il miglior rapporto resistenza/peso tra i metalli, il tungsteno è un metallo superpesante: il nome viene dallo svedese e significa «pietra pesante» {{c:lefteri:178}}.',
    'Evoca tecnologia, durezza e in certi prodotti qualità superiore, come nelle freccette. Nel design ha usi piuttosto limitati, ma le sue proprietà meritano attenzione {{c:lefteri:178}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Oltre al peso, le sue qualità principali sono una durezza eccezionale e la resistenza alle alte temperature, la più alta tra i metalli. Ha uno dei punti di fusione più alti, 3410 °C, e alle alte temperature dà il massimo della sua resistenza {{c:lefteri:178-179}}.',
    'La {{t:durezza|capacità di un materiale di resistere alla penetrazione: un materiale duro resiste a graffi, usura e abrasione ed è difficile da lavorare}} non è la stessa cosa della {{t:tenacità|capacità di un materiale di assorbire l’energia di un urto senza rompersi}}: il tungsteno è durissimo, e quindi resiste a graffi, usura e abrasione ed è difficile da lavorare {{c:lefteri:178}}.',
    'La sua forma più nota è il carburo di tungsteno, che come tutti i carburi ha il punto di fusione più alto tra i materiali tecnici {{c:lefteri:178}}. Si lega anche con {{l:acciaio|acciaio}}, {{l:cromo|cromo}}, bronzo, cobalto, {{l:rame|rame}} e {{l:argento|argento}} {{c:lefteri:179}}.'
  ] },
  schemi: [ schemaFusione('tungsteno', 'il tungsteno') ],
  proprieta: [
    riga('densita', v('molto alta: è un metallo superpesante', '', L('178-179')), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('alle alte temperature dà il massimo della resistenza', '', L(178)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('la più alta resistenza alla temperatura tra i metalli', '', L(178)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('alta resistenza alla corrosione', '', L(179)), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('70', '£/kg', L(179)), ND),
  ],
  pro: [
    'È molto duro e denso {{c:lefteri:178}}.',
    'Resiste alla corrosione {{c:lefteri:178}}.',
    'Resiste alle alte temperature {{c:lefteri:178}}.',
    'Ha bassa tossicità {{c:lefteri:179}}.',
    'È riciclabile {{c:lefteri:178}}.'
  ],
  contro: [
    'È difficile da fondere e da lavorare alle macchine {{c:lefteri:178}}.'
  ],
  applicazioni: [
    'Come «metallo duro» si usa soprattutto nell’industria pesante, per formare e tagliare altri materiali, in particolare gli acciai da utensili: ha trasformato il settore degli utensili. È il metallo del filamento delle lampadine a incandescenza e, con {{l:alluminio|alluminio}}, cobalto, rame e {{l:zinco|zinco}}, della punta delle penne a sfera {{c:lefteri:179}}.',
    'Usi meno comuni sono i gioielli in tungsteno e carburo di tungsteno, durissimi e antigraffio, i pesi da pesca, i proiettili, i vetri che si scuriscono da soli, con strati di ossido di tungsteno, le incudini per saldatura e i fili riscaldanti dei lunotti delle auto; nelle freccette il suo peso ne stabilizza la traiettoria {{c:lefteri:179}}. In polvere si mette nelle scarpe da calcio, per spostare il peso verso il punto d’impatto e controllare meglio la palla {{c:lefteri:178}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'sinterizzazione delle polveri' },
    { nome: 'lavorazione alle macchine utensili', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:178}}' },
  provenienza: [
    '**Provenienza.** In natura non si trova libero; il minerale principale è la wolframite. Estrazione e mercato sono dominati dalla Cina, che produce più di metà del totale mondiale: nel 2011 la produzione era di 72.000 tonnellate, con riserve di 3.100.000 tonnellate {{c:lefteri:179}}.',
    `**Costo.** ${euro('70')} {{c:lefteri:179}}.`,
    '**Sostenibilità.** Non ci sono grandi problemi ambientali, ma la polvere di tungsteno ha effetti lievi sugli animali e secondo alcuni studi potrebbe essere un «contaminante emergente». Si ricicla, e il 30% della produzione viene da materiale riciclato {{c:lefteri:178}}.'
  ],
  dubbi: [],
  famiglia: 'Metalli non ferrosi; è uno dei «metalli duri» {{c:lefteri:179}}.'
}));

// ---------- STAGNO ----------
scrivi(scheda({
  slug: 'stagno', nome: 'Stagno', sigla: 'Sn', nomeOriginale: 'Tin (Sn)',
  sintesi: 'Un metallo tenero e malleabile che fonde a bassa temperatura e protegge l’acciaio dalla corrosione: è il metallo della latta e delle saldature {{c:lefteri:180-181}}.',
  inBreve: [
    'Come la carta, lo stagno è entrato nella lingua comune: in inglese un suono metallico e povero si dice «di stagno». Anche per questo non è un materiale legato a un’idea di valore, e non ha le associazioni forti di altri metalli, come l’{{l:alluminio|alluminio}} con il design contemporaneo o il {{l:rame|rame}} con le cucine tradizionali {{c:lefteri:180}}.',
    'Oltre a essere il componente principale del {{l:peltro|peltro}}, si usa moltissimo negli imballaggi: una scatola di metallo è quasi sempre in banda stagnata, cioè {{l:acciaio|acciaio}} rivestito di stagno sui due lati, che così resiste bene alla corrosione {{c:lefteri:180}}.',
    'Nel bronzo è lo stagno, legato al rame, ad aumentare la durezza, la resistenza all’usura e la resistenza alla corrosione in acqua di mare {{c:delcurto:132}}.'
  ] ,
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È tenero e molto malleabile, si lega facilmente con altri metalli e fonde a soli 232 °C {{c:lefteri:181}}. Non rivestito si confonde facilmente con l’alluminio, per il colore bianco, pallido e lucente {{c:lefteri:180}}.',
    'Una sua curiosità è che quando lo si piega emette un suono, il «grido dello stagno», prodotto dai cristalli che si deformano {{c:lefteri:180}}.',
    'È alla base di molte leghe: il peltro ne contiene di solito più dell’85%, il metallo di Field circa il 17%, e si trova nel bronzo {{c:lefteri:181}}; nei bronzi lo stagno arriva di norma al 12%, a volte al 25% {{c:delcurto:132}}.'
  ] },
  schemi: [ schemaFusione('stagno', 'lo stagno') ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('tenero e molto malleabile', '', L(181)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona resistenza alla corrosione, ma non agli acidi minerali', '', L(181)), v('nel bronzo aumenta la resistenza alla corrosione in acqua di mare', '', D(132)),
      'Gli acidi che lo attaccano sono l’acido solforico, cloridrico e nitrico {{c:lefteri:181}}.'),
    riga('ottiche', v('bianco, pallido e lucente, simile all’alluminio', '', L(180)), ND),
    riga('costo', v('13,80', '£/kg', L(181)), ND),
  ],
  pro: [
    'Ha moltissimi usi {{c:lefteri:180}}.',
    'Si lavora in molti modi {{c:lefteri:180}}.',
    'Resiste alla corrosione {{c:lefteri:180}}.',
    'Costa poco {{c:lefteri:180}}.',
    'È riciclabile {{c:lefteri:180}}.'
  ],
  contro: [
    'È percepito come un materiale di poco valore {{c:lefteri:180}}.'
  ],
  applicazioni: [
    'Lo stagno si usa soprattutto per le saldature e per la banda stagnata; con il piombo ha uno dei punti di fusione più bassi tra i metalli. La banda stagnata è uno dei materiali preferiti per i giocattoli a molla; altri usi sono i vecchi tubetti del dentifricio, il rivestimento delle «latte» d’acciaio e il bagno liquido su cui si fa galleggiare il vetro per produrre il vetro float {{c:lefteri:181}}.',
    'La lavorazione della banda stagnata, tagliata e piegata, è stata dal Trecento la base di una grande tradizione artigianale, e in banda stagnata si fanno ancora giocattoli semplici {{c:lefteri:180}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'laminazione' },
    { nome: 'saldatura dolce' },
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' },
    { nome: 'punzonatura', gemello: 'punzonatura-tranciatura' },
    { nome: 'taglio laser', gemello: 'taglio-laser' },
    { nome: 'fusione' }
  ], fonte: '{{c:lefteri:180}}' },
  provenienza: [
    '**Provenienza.** I maggiori produttori sono Cina e Indonesia, seguite da alcuni paesi sudamericani come Perù e Brasile {{c:lefteri:181}}.',
    `**Costo.** ${euro('13,80')} {{c:lefteri:181}}.`,
    '**Sostenibilità.** Lo stagno non è tossico ed è molto riciclato {{c:lefteri:180}}.'
  ],
  dubbi: ['Il Lefteri (p. 180) scrive che l’imballaggio «accounts for about 90 per cent of its production», in una frase in cui non è chiaro se il soggetto sia lo stagno o la banda stagnata; la percentuale non è stata riportata.'],
  famiglia: 'Metalli non ferrosi; nel bronzo è l’elemento che si lega al rame {{c:delcurto:132}}.'
}));

// ---------- TITANIO ----------
scrivi(scheda({
  slug: 'titanio', nome: 'Titanio', sigla: 'Ti', nomeOriginale: 'Titanium (Ti)',
  sintesi: 'Il metallo con il miglior rapporto tra resistenza e peso: leggero, resistentissimo alla corrosione e biocompatibile, ma costoso da produrre {{c:lefteri:182}}.',
  inBreve: [
    'Come molti materiali dalle prestazioni elevate, quando arriva sui prodotti di consumo il titanio alimenta la nostra passione per i «materiali avanzati», a volte con qualche eccesso. Questa immagine è cresciuta dagli anni Cinquanta, quando entrò in commercio per applicazioni high-tech che ne sfruttano lo straordinario rapporto tra resistenza e peso {{c:lefteri:182}}.',
    'Le due fonti non danno lo stesso confronto con l’{{l:acciaio|acciaio}}: per una il titanio è resistente come la maggior parte degli acciai e pesa meno della metà {{cv:lefteri:182}}; per l’altra la sua densità è circa il 60% di quella dell’acciaio, con proprietà meccaniche paragonabili a quelle dell’inossidabile {{cv:delcurto:136}}.',
    'Le sue qualità tipiche sono leggerezza, resistenza alla corrosione, bassa dilatazione termica, alte proprietà meccaniche, assenza di magnetismo e {{t:biocompatibilità|capacità di un materiale di stare a contatto con i tessuti del corpo senza danneggiarli né provocare reazioni}} {{c:delcurto:136}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Fu scoperto nel 1791 dal reverendo inglese William Gregor e prende il nome dal titano della mitologia greca, incarnazione della forza naturale {{c:lefteri:182}}. È il quarto metallo strutturale per abbondanza nella crosta terrestre, dopo {{l:alluminio|alluminio}}, ferro e {{l:magnesio|magnesio}}, più disponibile di {{l:rame|rame}}, {{l:zinco|zinco}} e {{l:cromo|cromo}} {{c:delcurto:136}}.',
    'A temperatura ambiente ha reticolo esagonale compatto, la fase alfa, stabile fino a 882,5 °C; sopra diventa cubico a corpo centrato, la fase beta, fino alla fusione a 1668 °C {{c:delcurto:136}}. Gli elementi di lega stabilizzano l’una o l’altra fase: le leghe alfa sono duttili e saldabili, quelle alfa-beta, come la Ti-6Al-4V, più resistenti, quelle beta arrivano a quasi 1500 MPa di snervamento ma sono difficili da lavorare e non si saldano {{c:delcurto:138-139}}.',
    'Ha un’alta {{t:resistenza specifica|rapporto tra resistenza meccanica e densità: a parità di prestazioni, un materiale con resistenza specifica più alta dà un pezzo più leggero}}, un modulo elastico di 110 GPa, più basso dei circa 200 dell’acciaio, e una buona tenacità a frattura, circa 75 MPa√m, che conserva anche alle basse temperature. Si dilata poco, quanto pietre, ceramiche e compositi, ai quali si può accoppiare senza problemi {{c:delcurto:136-137}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Sforzo di rottura massimo delle leghe dei metalli principali', unita: 'MPa',
      didascalia: 'Valore massimo dello sforzo di rottura raggiunto dalle leghe di ciascun metallo {{c:delcurto:121}}. Le leghe di titanio sono seconde solo a quelle di ferro, che però pesano quasi il doppio {{c:delcurto:136}}.',
      voci: [
        voce('Leghe di ferro', v('1800', 'MPa', D(121))),
        voce('Leghe di titanio', v('1500', 'MPa', D(121)), { evidenzia: true }),
        voce('Leghe di rame', v('550', 'MPa', D(121))),
        voce('Leghe di alluminio', v('550', 'MPa', D(121))),
        voce('Leghe di magnesio', v('379', 'MPa', D(121))),
        voce('Leghe di zinco', v('330', 'MPa', D(121)))
      ] },
    schemaLeggeri('titanio', 'Il titanio')
  ],
  proprieta: [
    riga('densita', v('meno della metà di quella degli acciai', '', L(182)), v('4,51', 'g/cm³', D(136), { nota: 'circa il 60% di quella dell’acciaio' })),
    riga('modulo', ND, [v('110', 'GPa', D(137), { nota: 'a 25 °C' }), v('105', 'GPa', D(121), { nota: 'tabella dei metalli' })]),
    riga('resistenza', v('resistente come la maggior parte degli acciai', '', L(182)), v('275', 'MPa', D(121), { nota: 'sforzo di rottura indicativo; fino a 1500 MPa nelle leghe migliori' })),
    riga('allungamento', v('duttile', '', L(183)), ND),
    riga('tenacita', ND, v('circa 75', 'MPa√m', D(137), { nota: 'buona anche alle basse temperature' })),
    riga('tmax', v('1660', '°C', L(183), { nota: 'resistenza alle alte temperature' }), v('adatto a temperature particolarmente elevate', '', D(137))),
    riga('conducibilita-termica', v('scarsa', '', L(183)), v('21,6', 'W/m K', D(121))),
    riga('durabilita', v('alta resistenza alla corrosione', '', L(183)), v('eccellente: si ricopre di un film di ossido che si rigenera', '', D(137)),
      'Resiste ad acidi ossidanti, acqua di mare, cloro umido, soluzioni basiche e all’atmosfera anche a caldo; il film protettivo, spesso pochi nanometri, è trasparente e incolore: vedi {{l:corrosione|La corrosione}} {{c:delcurto:137}} {{c:delcurto:163}}.'),
    riga('ottiche', v('grigio scuro; dorato con il rivestimento di nitruro', '', L(183)), v('color argento', '', D(136)),
      'Anodizzato, il titanio si colora a scopo decorativo {{c:delcurto:161}}.'),
    riga('costo', v('13,40–17,90', '£/kg', L(183)), ND,
      'È un elemento abbondante, ma trasformarlo in metallo costa molto {{c:lefteri:183}}.'),
  ],
  pro: [
    'Ha il miglior rapporto tra resistenza e peso tra i metalli {{c:lefteri:182}}.',
    'Resiste alla corrosione {{c:lefteri:182}} {{c:delcurto:137}}.',
    'È biocompatibile: non è tossico e non provoca allergie {{c:lefteri:182}} {{c:delcurto:137}}.',
    'Si dilata poco con il calore {{c:delcurto:137}}.',
    'È riciclabile {{c:lefteri:182}}.'
  ],
  contro: [
    'Ha costi di produzione alti {{c:lefteri:182}}.',
    'È difficile da lavorare a freddo {{c:lefteri:182}}.',
    'Produrlo richiede molta energia {{c:lefteri:182}}.'
  ],
  applicazioni: [
    'Circa il 95% del titanio estratto diventa biossido di titanio, il pigmento bianco usato dalla carta al dentifricio; meno del 5% si usa come metallo: protesi articolari, aerei, turbine, involucri dell’elettronica di consumo ed edifici, come il museo di Frank Gehry a Bilbao. I rivestimenti di nitruro di titanio, color oro, proteggono lame, punte e lamette e ne conservano il filo {{c:lefteri:182-183}}.',
    'Si usa per articoli sportivi, scambiatori di calore, impianti dentali e da poco anche per rivestimenti architettonici {{c:delcurto:137}}; la lega Ti-6Al-4V per palette di turbina, raccorderia aeronautica e protesi ortopediche, le leghe beta per fissaggi molto resistenti e montature di occhiali {{c:delcurto:139}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'formatura a caldo e a freddo' },
    { nome: 'saldatura' }
  ], fonte: '{{c:lefteri:182}}' },
  provenienza: [
    '**Provenienza.** I due maggiori produttori sono Sudafrica e Australia {{c:lefteri:183}}. Secondo lo US Geological Survey la produzione mondiale nel 2011 era di 6.700.000 tonnellate, con riserve di 690.000.000 tonnellate {{c:lefteri:182}}.',
    `**Costo.** ${euro('13,40–17,90')} {{c:lefteri:183}}.`,
    '**Sostenibilità.** Come per la maggior parte dei metalli, estrarlo richiede molta energia, e questo ne alza il costo. Non esiste una vera filiera del riciclo, ma si può riciclare {{c:lefteri:182}}.'
  ],
  conflitti: ['densità del titanio rispetto all’acciaio: meno della metà (lefteri p. 182) | circa il 60% (delcurto p. 136)'],
  dubbi: ['Il Lefteri (p. 183) indica come esempio di edificio rivestito di titanio «the Frank Gehry-designed MOMA building in Bilbao»: l’edificio di Gehry a Bilbao rivestito di titanio è il Museo Guggenheim, come nella didascalia di fig. 6.41 del Del Curto (p. 136). Nella scheda si scrive «il museo di Frank Gehry a Bilbao».',
    'Il Lefteri (p. 183) dà «High temperature resistance, 1660ºC», il Del Curto (p. 136) una temperatura di fusione di 1668 °C. Non sono la stessa grandezza dichiarata, quindi non sono state trattate come conflitto.'],
  famiglia: 'Metalli leggeri, con alluminio e magnesio {{c:delcurto:134}}.'
}));

// ---------- NEODIMIO ----------
scrivi(scheda({
  slug: 'neodimio', nome: 'Neodimio', sigla: 'Nd', nomeOriginale: 'Neodymium (Nd)',
  sintesi: 'Una terra rara che conta per ciò che fa, non per come appare: con il neodimio si fanno i magneti più potenti, essenziali per motori elettrici, turbine eoliche e telefoni {{c:lefteri:184}}.',
  inBreve: [
    'È un metallo tenero e argenteo che si opacizza facilmente, ma conta quello che fa, non come appare; per alcuni vale più dell’{{l:oro|oro}} {{c:lefteri:184}}.',
    'Fino a poco tempo fa era solo una delle 16 {{t:terre rare|gruppo di 16 elementi della tavola periodica, tra cui neodimio e cerio, sempre più usati nelle tecnologie per l’energia e nell’elettronica}}. Oggi la domanda di questi elementi cresce in fretta, tanto che nel 2011, secondo il British Geological Survey, erano il quinto gruppo di elementi più a rischio {{c:lefteri:184}}.',
    'La crescita viene da una serie di dispositivi legati soprattutto alle energie rinnovabili, dove servono motori molto efficienti, e da nuove tecnologie come gli smartphone {{c:lefteri:184}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il campo d’uso principale sono i magneti: neodimio e cerio, le terre rare più diffuse, coprono il 30% dei magneti usati. Il neodimio si lega per ottenere i supermagneti detti «magneti alle terre rare», i più potenti del mondo; molte ricerche cercano alternative sintetiche {{c:lefteri:184}}.',
    'Dà un magnetismo fortissimo con poco peso, ma ad alta temperatura perde il magnetismo {{c:lefteri:185}}.',
    'Nel vetro riduce i riflessi e ne cambia il colore: il vetro al neodimio, detto anche vetro alessandrite, appare lilla alla luce del sole o a quella artificiale gialla, azzurro sotto luce fluorescente e bianca {{c:lefteri:184}}.'
  ] },
  schemi: [ schemaCosti('neodimio', 'il neodimio') ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('tenero', '', L(184)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('ad alta temperatura perde il magnetismo', '', L(185)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('si opacizza facilmente', '', L(184)), ND),
    riga('ottiche', v('argenteo; nel vetro riduce i riflessi', '', L('184-185')), ND),
    riga('costo', v('51', '£/kg', L(185)), ND),
  ],
  pro: [
    'Serve alle fonti di energia rinnovabile {{c:lefteri:184}}.',
    'Riduce i riflessi nel vetro {{c:lefteri:184}}.',
    'Ha un campo di applicazioni in crescita {{c:lefteri:184}}.'
  ],
  contro: [
    'La disponibilità è limitata {{c:lefteri:184}}.',
    'L’estrazione ha un forte impatto ambientale {{c:lefteri:184}}.'
  ],
  applicazioni: [
    'Ogni Toyota Prius ne usa circa 1 kg nel motore elettrico; in forma di magneti si usa nelle turbine eoliche, e nei telefoni per la vibrazione e per gli auricolari. Nei vetri delle auto riduce i riflessi, nel vetro delle lampadine a basso consumo e degli schermi TV ne migliora i colori {{c:lefteri:184}}.',
    'Dagli smartphone alle macchine a raggi X, molti dispositivi dipendono dalle proprietà dei suoi magneti {{c:lefteri:184}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'magneti sinterizzati o legati' }
  ], fonte: '{{c:lefteri:184}}' },
  provenienza: [
    '**Provenienza.** È diventato un materiale strategico: la Cina ha il monopolio della produzione mondiale, il 97%, in gran parte da una sola miniera nella Mongolia Interna. Le restrizioni cinesi all’esportazione creano tensioni politiche con il resto del mondo industriale e spingono a sviluppare un neodimio artificiale {{c:lefteri:185}}.',
    `**Costo.** ${euro('51')} {{c:lefteri:185}}.`,
    '**Sostenibilità.** Lo sfruttamento eccessivo rende scarse queste terre rare; secondo alcune segnalazioni, l’estrazione del neodimio può provocare perdite di scorie radioattive {{c:lefteri:185}}.'
  ],
  dubbi: [],
  famiglia: 'Terre rare {{c:lefteri:184}}.'
}));

// ---------- NICHEL ----------
scrivi(scheda({
  slug: 'nichel', nome: 'Nichel', sigla: 'Ni', nomeOriginale: 'Nickel (Ni)',
  sintesi: 'Un metallo bianco argenteo e duttile che conviene pensare come ingrediente: dà duttilità e resistenza alla corrosione all’inox, ed è la base delle superleghe e delle leghe a memoria di forma {{c:lefteri:186}}.',
  inBreve: [
    'È il sesto elemento più abbondante della Terra, e uno dei suoi usi principali è dare duttilità e resistenza alla corrosione all’{{l:acciaio-inox|acciaio inossidabile}}. Più che come metallo a sé, conviene parlarne come ingrediente di molte leghe {{c:lefteri:186}}.',
    'Da solo è un metallo duttile, bianco argenteo, con buona resistenza alla corrosione. Legato con altri metalli come {{l:acciaio|acciaio}}, {{l:cromo|cromo}} e {{l:titanio|titanio}} forma le {{t:superleghe|leghe a base di nichel con altri metalli come cromo e titanio, usate nelle parti più calde dei motori d’aereo}}, usate nelle parti più calde dei motori d’aereo {{c:lefteri:186}}.',
    'Negli acciai migliora la tenacità {{c:delcurto:124}}; ed è soprattutto il nichel a rendere gli inossidabili austenitici i più costosi {{c:delcurto:126}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Con il 18% di cromo e il 10% di nichel si ottiene l’acciaio inossidabile 18/10, la sigla che si trova spesso sulle posate {{c:lefteri:186}}. Aggiunto agli ottoni dà i metalli bianchi, leghe di {{l:rame|rame}}, {{l:zinco|zinco}} e nichel di colore simile all’{{l:argento|argento}}, molto resistenti e resistenti alla corrosione {{c:delcurto:133}}.',
    'Legato con il titanio forma il Nitinol, una lega a {{t:memoria di forma|capacità di una lega deformata di riprendere la forma originale quando viene scaldata oltre una certa temperatura}}, molto elastica: si deforma elasticamente 20 volte più dell’acciaio. Si può «programmare» una forma nel metallo, spesso un filo, che dopo essere stato deformato la riprende se viene scaldato {{c:lefteri:186}}.',
    'Il Nitinol contiene metà atomi di titanio e metà di nichel; il nome unisce i simboli dei due metalli e la sigla del Naval Ordnance Laboratory, nel Maryland, dove nel 1961 fu scoperta la memoria di forma. A differenza delle altre leghe a memoria di forma è biocompatibile e si può usare nel corpo umano {{c:delcurto:375}}. Un filo deformato a temperatura ambiente riprende la sua forma se scaldato oltre una temperatura critica, per esempio intorno ai 30–40 °C {{c:delcurto:375}}.'
  ] },
  schemi: [ schemaFusione('nichel', 'il nichel') ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('duttile; con il titanio è superelastico', '', L(186)), ND),
    riga('tenacita', v('buona durezza', '', L(186)), v('negli acciai ne migliora la tenacità', '', D(124))),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona resistenza alla corrosione', '', L(186)), v('nei metalli bianchi dà alta resistenza alla corrosione, specie in ambienti acidi', '', D(133))),
    riga('ottiche', v('bianco argenteo', '', L(186)), v('nei metalli bianchi dà un colore simile all’argento', '', D(133))),
    riga('costo', v('22', '£/kg', L(187), { daVerificare: true }), v('rende più costosi gli acciai che lo contengono', '', D(126))),
  ],
  pro: [
    'È un componente chiave delle superleghe {{c:lefteri:186}}.',
    'Ha una buona durezza {{c:lefteri:186}}.',
    'Resiste alla corrosione {{c:lefteri:186}}.',
    'Legato con il titanio è superelastico {{c:lefteri:186}}.'
  ],
  contro: [
    'Può irritare la pelle {{c:lefteri:186}}.'
  ],
  applicazioni: [
    'Si usa soprattutto come elemento di lega: molle, batterie al nichel-cadmio, fili riscaldanti e leghe superelastiche, più comuni di quanto si pensi, dai ferretti dei reggiseni alle montature flessibili degli occhiali, dall’ortodonzia ai gioielli. È molto usato per le placcature e sostituisce l’acciaio nelle pale delle turbine dei motori a reazione, dove regge temperature estreme {{c:lefteri:186-187}}.',
    'Si usa anche nei pigmenti per vernici, ceramica, vetro e plastica {{c:lefteri:186}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' },
    { nome: 'forgiatura', gemello: 'forgiatura' },
    { nome: 'laminazione' },
    { nome: 'trafilatura a freddo' }
  ], fonte: '{{c:lefteri:186}}' },
  provenienza: [
    '**Provenienza.** Nel 2009 il primo produttore era la Russia, con circa un quinto del totale mondiale, seguita da vicino da Brasile, Canada e Australia {{c:lefteri:187}}.',
    `**Costo.** ${euro('22')}, prezzo da verificare {{c:lefteri:187}}.`,
    '**Sostenibilità.** Alcune persone sono sensibili o allergiche al nichel, ma il solo vero rischio per la salute è in certe fasi della lavorazione, dove l’esposizione può essere forte {{c:lefteri:186}}.'
  ],
  dubbi: ['Il Lefteri (p. 186) scrive che nei motori d’aereo le superleghe di nichel lavorano a «temperatures exceed 16000ºC (28832ºF)»: la cifra è evidentemente errata e non è stata riportata.',
    'Il Lefteri (p. 187) dà il costo come «£22 ($14) per kg»: le due cifre sono incoerenti, perché altrove nel libro il dollaro vale meno della sterlina. Il prezzo è segnato da verificare.'],
  famiglia: 'Metalli non ferrosi; si usa soprattutto come elemento di lega {{c:lefteri:186}}.'
}));

// ---------- ZINCO ----------
scrivi(scheda({
  slug: 'zinco', nome: 'Zinco', sigla: 'Zn', nomeOriginale: 'Zinc (Zn)',
  sintesi: 'Un metallo economico che fonde a bassa temperatura e si cola in pezzi complessi; soprattutto, protegge l’acciaio dalla corrosione {{c:lefteri:188}}.',
  inBreve: [
    'Non ha la personalità e le associazioni forti di altri metalli, come la leggerezza di pregio del {{l:magnesio|magnesio}} o il lusso dell’{{l:argento|argento}}, e alla vista non colpisce. Eppure è un materiale importante, da solo e come compagno di altri metalli {{c:lefteri:188}}.',
    'È il terzo metallo non ferroso più usato, dopo {{l:alluminio|alluminio}} e {{l:rame|rame}}. Le sue leghe sono i metalli che più spesso sostituiscono le plastiche nei componenti complessi {{c:lefteri:188}}.',
    'Si può usare anche in pezzi massicci e come elemento degli ottoni, ma l’uso principale è il rivestimento dell’{{l:acciaio|acciaio}} per proteggerlo dalla corrosione {{c:delcurto:140}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Lo zinco ha densità 7,13 g/cm³, fonde a 419,5 °C e a temperatura ambiente ha reticolo esagonale compatto {{c:delcurto:140}}.',
    'Il basso punto di fusione è uno dei motivi per cui è ideale per i getti: i getti di zinco sono ovunque ci siano parti metalliche dettagliate e complesse, per esempio sotto la cromatura di maniglie, rubinetti e cavatappi {{c:lefteri:188}}.',
    'Ha proprietà meccaniche scarse, ma usato come rivestimento protegge l’acciaio dalla corrosione. Si corrode più lentamente dell’acciaio, e sempre meno con il tempo, perché i suoi prodotti di corrosione schermano in parte la superficie; rendono il metallo opaco e chiaro, ma in modo abbastanza uniforme {{c:delcurto:164}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto dura un rivestimento di zinco di 25–30 µm', unita: 'anni',
      didascalia: 'Durata di un rivestimento di zinco di 25–30 µm in diversi ambienti: gli inquinanti accelerano molto la corrosione {{c:delcurto:165}}. Dove la fonte dà un limite la barra arriva a quel valore.',
      voci: [
        voce('Rurale e secco', v('più di 100', 'anni', D(165)), { evidenzia: true, numero: 100 }),
        voce('Rurale e umido', v('più di 20', 'anni', D(165)), { evidenzia: true, numero: 20 }),
        voce('Marino o industriale', v('anche meno di 5', 'anni', D(165)), { evidenzia: true, numero: 5 })
      ] }
  ],
  proprieta: [
    riga('densita', ND, v('7,13', 'g/cm³', D(140))),
    riga('modulo', ND, ND),
    riga('resistenza', ND, v('160', 'MPa', D(121), { nota: 'sforzo di rottura indicativo; fino a 330 MPa nelle leghe' })),
    riga('allungamento', ND, ND),
    riga('tenacita', v('relativamente fragile; buona durezza', '', L(189)), v('proprietà meccaniche scarse', '', D(164))),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('alta resistenza alla corrosione', '', L(189)), v('minore di quella dell’alluminio, ma superiore a quella dell’acciaio al carbonio', '', D(164)),
      'Sull’acciaio fa da protezione: vedi {{l:corrosione|La corrosione}} {{c:delcurto:164}}.'),
    riga('ottiche', v('grigio-azzurro argenteo; accetta bene le finiture decorative', '', L(188)), v('la corrosione lo rende opaco e chiaro', '', D(164))),
    riga('costo', v('1,15', '£/kg', L(189)), ND),
  ],
  pro: [
    'Costa poco {{c:lefteri:188}}.',
    'È ideale per i getti {{c:lefteri:188}}.',
    'Resiste alla corrosione {{c:lefteri:188}}.',
    'Si lega bene con altri metalli ed è igienico {{c:lefteri:189}}.',
    'È riciclabile {{c:lefteri:188}}.'
  ],
  contro: [
    'È relativamente fragile {{c:lefteri:188}}.',
    'Non è bello, ma accetta bene le finiture decorative {{c:lefteri:188}}.',
    'Gli inquinanti ne accelerano molto la corrosione {{c:delcurto:165}}.'
  ],
  applicazioni: [
    'Oltre che per la {{t:zincatura|rivestimento di zinco che protegge l’acciaio dalla corrosione}} dell’acciaio, si usa in getti di lega. Le leghe di zinco si vedono di rado al naturale, perché quasi sempre sono rivestite: il comune cavatappi da cucina è spesso in lega di zinco nichelata {{c:lefteri:189}}.',
    'È anche un elemento indispensabile per il corpo umano, dove sostiene il sistema immunitario {{c:lefteri:189}}; secondo lo US Bureau of Mines, una persona ne usa in media 331 kg nella vita {{c:lefteri:188}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'pressofusione', gemello: 'pressofusione' },
    { nome: 'fusione centrifuga', gemello: 'fusione-centrifuga' },
    { nome: 'elettrodeposizione', gemello: 'galvanostegia' },
    { nome: 'verniciatura', gemello: 'verniciatura-spruzzo' },
    { nome: 'anodizzazione', gemello: 'anodizzazione' }
  ], fonte: '{{c:lefteri:188}}' },
  provenienza: [
    '**Provenienza.** È il ventiquattresimo elemento più comune sulla Terra. Ci sono miniere in tutto il mondo; le principali zone sono Cina, Australia e Perù, e nel 2010 la Cina ha prodotto il 29% dello zinco mondiale {{c:lefteri:189}}.',
    `**Costo.** ${euro('1,15')} {{c:lefteri:189}}.`,
    '**Sostenibilità.** Nel 2011, negli Stati Uniti, circa il 53% dello zinco usato veniva da recupero. Fondendo a bassa temperatura, si può sostenere che abbia meno energia incorporata dei metalli che fondono a temperature alte {{c:lefteri:188}}.'
  ],
  dubbi: ['Il Lefteri (pp. 166 e 188) dà per lo zinco, secondo lo US Geological Survey 2011, una produzione di «around 12,000 tons per year» e riserve di 250.000 tonnellate: cifre molto basse per il terzo metallo non ferroso più usato, forse per un errore di unità. Non sono state riportate.'],
  famiglia: 'Metalli non ferrosi {{c:delcurto:140}}.'
}));

// ======================================================================
// CARBONIO
// ======================================================================

// ---------- FIBRA DI CARBONIO ----------
scrivi(scheda({
  slug: 'fibra-carbonio', nome: 'Fibra di carbonio', sigla: '', nomeOriginale: 'Carbon Fibre',
  sintesi: 'Filamenti neri e lucenti di carbonio, leggeri e resistentissimi a trazione: con le resine formano compositi più resistenti dell’acciaio, simbolo di alta tecnologia e di lusso {{c:lefteri:190}} {{c:delcurto:320}}.',
  inBreve: [
    'Il carbonio esiste in forma cristallina e amorfa, e questo spiega come da una sola sostanza nascano materiali dalle proprietà opposte, dalla {{l:grafite|grafite}} alla fibra di carbonio {{c:lefteri:190}}.',
    'Pur venendo dallo stesso elemento del diamante, la fibra di carbonio è uno dei nuovi materiali artificiali high-tech, associato al lusso e all’alta gamma. I suoi filamenti neri e lucenti contengono circa il 90% di carbonio; il fascino viene dal bel disegno della trama e dall’alta resistenza a trazione {{c:lefteri:190}}.',
    'Le fibre di carbonio sono uno dei rinforzi dei materiali compositi a matrice polimerica: con loro si ottengono caratteristiche superiori a quelle dell’{{l:acciaio|acciaio}} {{c:delcurto:320}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'A differenza della grafite, fatta di strati sovrapposti come una rete da pollaio, la fibra di carbonio è fatta di nastri di atomi di carbonio allineati lungo l’asse della fibra: da qui la sua grande resistenza {{c:lefteri:190}}.',
    'La resistenza a trazione non è la stessa nelle due fonti: un capello umano arriva a 380 MPa, la fibra di carbonio a 4137 MPa, una delle più alte tra i materiali d’uso comune {{cv:lefteri:190}}; per l’altra fonte le fibre ad alta resistenza arrivano a circa 3,0 GPa e quelle ad alto modulo a 1,2–2,2 GPa, contro 0,4 GPa dell’acciaio {{cv:delcurto:320}}.',
    'Le fibre restano elastiche fino alla rottura, che è sempre di tipo fragile {{c:delcurto:321}}. Nei compositi contano soprattutto i valori di modulo e resistenza rapportati alla densità: proprietà specifiche più alte danno, a pari prestazioni, un pezzo più leggero {{c:delcurto:321}}. I compositi sono {{t:anisotropo|che si comporta in modo diverso a seconda della direzione in cui viene sollecitato}} {{c:delcurto:320}}: caricati fuori dalla direzione delle fibre perdono rigidezza, tanto più quanto più le fibre sono rigide, come nel composito di fibra di carbonio e resina epossidica; per questo in progetto bisogna prevedere la direzione dei carichi e controllare l’orientamento delle fibre {{c:delcurto:324}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Rigidità delle fibre di rinforzo', unita: 'GPa',
      didascalia: 'Modulo elastico delle fibre più usate come rinforzo dei compositi, con l’acciaio per confronto {{c:delcurto:320}}. Dove la fonte dà un intervallo la barra arriva al valore più alto.',
      voci: [
        voce('Carbonio ad alto modulo', v('400–800', 'GPa', D(320)), { evidenzia: true, numero: 800 }),
        voce('Carbonio ad alta resistenza', v('250', 'GPa', D(320)), { evidenzia: true }),
        voce('Acciaio', v('210', 'GPa', D(320))),
        voce('Arammide (kevlar)', v('60–125', 'GPa', D(320)), { numero: 125 }),
        voce('Vetro S', v('85', 'GPa', D(320))),
        voce('Vetro E', v('76', 'GPa', D(320)))
      ] }
  ],
  noteProprieta: ['Nella terza colonna alcuni valori riguardano la fibra e altri il composito di fibra di carbonio e resina: la nota di ogni cella lo indica {{c:delcurto:320}} {{c:delcurto:30-46}}.'],
  proprieta: [
    riga('densita', v('relativamente leggera', '', L(190)), v('1,8–2,8', 'kg/dm³', D(320), { nota: 'fibra: 2,8 ad alta resistenza, 1,8 ad alto modulo' }),
      'Nel composito con resina la densità scende a 1,6 kg/dm³ {{c:delcurto:30}}.'),
    riga('modulo', v('buona rigidezza', '', L(191)), v('250–800', 'GPa', D(320), { nota: 'fibra: 250 ad alta resistenza, 400–800 ad alto modulo; il composito 110 GPa {{c:delcurto:36}}' })),
    riga('resistenza', v('4137', 'MPa', L(190), { nota: 'a trazione' }), v('1,2–3,0', 'GPa', D(320), { nota: 'fibra: circa 3,0 ad alta resistenza, 1,2–2,2 ad alto modulo; il composito 800 MPa {{c:delcurto:36}}' }),
      'È quattro volte più resistente dell’acciaio ad alta resistenza {{c:lefteri:191}}.'),
    riga('allungamento', ND, v('0,3', '%', D(36), { nota: 'composito' })),
    riga('tenacita', ND, v('10', 'MPa√m', D(36), { nota: 'composito' })),
    riga('tmax', v('resiste alle alte temperature', '', L(191)), v('180', '°C', D(46), { nota: 'composito' })),
    riga('conducibilita-termica', ND, v('scarso isolante', '', D(44), { nota: 'composito' })),
    riga('durabilita', v('chimicamente inerte; resiste agli agenti chimici', '', L(191)), v('buona', '', D(46), { nota: 'composito' })),
    riga('ottiche', v('filamenti neri e lucenti', '', L(190)), v('opaco', '', D(46), { nota: 'composito' })),
    riga('costo', v('22,60', '£/kg', L(191)), v('60', '€/kg', D(32), { nota: 'composito; 96 €/dm³' }),
      'Il composito con fibre di carbonio è il più costoso dei dodici materiali di riferimento {{c:delcurto:32}}.'),
  ],
  pro: [
    'È relativamente leggera {{c:lefteri:190}}.',
    'Ha un’alta resistenza a trazione {{c:lefteri:190}}.',
    'Resiste alle alte temperature {{c:lefteri:190}}.',
    'È chimicamente inerte, ha basso attrito e non è tossica {{c:lefteri:191}}.'
  ],
  contro: [
    'Le possibilità di riciclo sono limitate {{c:lefteri:190}}.',
    'La rottura è fragile {{c:delcurto:321}}.'
  ],
  applicazioni: [
    'Gli usi vanno dal banale, come i sedili dei WC, ai telai delle auto di Formula 1; e poi penne «esclusive», racchette da tennis, canne da pesca e applicazioni industriali per l’aviazione {{c:lefteri:191}}.',
    'Nelle costruzioni aerospaziali si usano laminati di strati di fibre di carbonio impregnati di resina, a volte accoppiati a strati metallici, per resistere bene a fatica e ai danneggiamenti {{c:delcurto:329}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'tessitura', gemello: 'tessitura' },
    { nome: 'avvolgimento di filamenti', gemello: 'avvolgimento-filamenti' },
    { nome: 'pultrusione' },
    { nome: 'stampaggio in autoclave' }
  ], fonte: '{{c:lefteri:190}}' },
  provenienza: [
    '**Provenienza.** È ampiamente disponibile {{c:lefteri:191}}.',
    `**Costo.** ${euro('22,60')} {{c:lefteri:191}}. Il composito con fibre di carbonio costa 60 €/kg, cioè 96 €/dm³ {{c:delcurto:32}}.`,
    '**Sostenibilità.** L’alto rapporto tra resistenza e peso permette di alleggerire molti prodotti, soprattutto nell’aviazione e nei trasporti, con risparmi di carburante. Il problema di ogni composito è il riciclo: separarne i componenti è difficile, anche se ci sono sempre più aziende in grado di farlo, e poche riciclano le fibre di carbonio {{c:lefteri:190}}.'
  ],
  conflitti: ['resistenza a trazione della fibra di carbonio: 4137 MPa (lefteri p. 190) | circa 3,0 GPa ad alta resistenza, 1,2–2,2 GPa ad alto modulo (delcurto p. 320)'],
  dubbi: [],
  famiglia: 'Qui è tra i metalli non ferrosi; in un’altra classificazione le fibre di carbonio sono un rinforzo dei materiali compositi {{c:delcurto:320}}.'
}));

// ---------- GRAFITE ----------
scrivi(scheda({
  slug: 'grafite', nome: 'Grafite', sigla: '', nomeOriginale: 'Graphite',
  sintesi: 'Una forma del carbonio fatta di strati sovrapposti: scivolosa, conduttrice e resistente al calore, dalla mina delle matite agli attrezzi sportivi {{c:lefteri:192}}.',
  inBreve: [
    'Come può un materiale avere usi high-tech, come negli articoli sportivi, ed essere così scivoloso da fare la mina di una matita? Che la mina sia di piombo è un errore comune: è di grafite {{c:lefteri:192}}.',
    'Grafite, {{l:fibra-carbonio|fibra di carbonio}} e diamante sono {{t:allotropi|forme diverse dello stesso elemento, con strutture atomiche diverse: grafite, fibra di carbonio e diamante sono allotropi del carbonio}} del carbonio: strutture atomiche diverse dello stesso elemento. Grafite e diamante mostrano bene quanto la struttura conti per le proprietà {{c:lefteri:192}}.',
    'Pur essendo fatta solo di carbonio, in un’altra classificazione la grafite, come il diamante, è un materiale ceramico {{c:delcurto:172}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La durezza estrema del diamante viene dalla sua struttura tetraedrica; la grafite invece è fatta di strati, come reti da pollaio sovrapposte. È questa struttura a strati a renderla scivolosa: tre milioni di strati fanno un millimetro {{c:lefteri:192}}.',
    'È un allotropo nero argenteo, scivoloso, con riflessi metallici, e ha tre forme principali: la grafite in scaglie, cristallina; quella amorfa, tenera e non cristallina; quella sintetica, la più usata commercialmente {{c:lefteri:192}}.',
    'Conduce molto bene l’elettricità: basta tracciare una linea a matita tra due contatti per chiudere un circuito, l’idea di una lampada del designer Paul Cocksedge {{c:lefteri:192}}. Come il diamante, conduce il calore quanto i metalli o più {{c:delcurto:44}}.'
  ] },
  schemi: [ schemaCosti('grafite', 'la grafite') ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('buona rigidezza', '', L(192)), ND),
    riga('resistenza', v('alto rapporto resistenza/peso; resiste a compressione', '', L(192)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('si sfalda e si rompe; assorbe bene l’energia', '', L(192)), ND),
    riga('tmax', v('3000', '°C', L(192), { nota: 'resistenza alla temperatura' }), ND),
    riga('conducibilita-termica', ND, v('paragonabile o superiore a quella dei metalli', '', D(44), { nota: 'detto di grafite e diamante' })),
    riga('durabilita', v('chimicamente inerte; alta resistenza agli agenti chimici e agli shock termici', '', L(192)), ND),
    riga('ottiche', v('nero argenteo, con riflessi metallici', '', L(192)), ND),
    riga('costo', v('0,32–2,60', '£/kg', L(193), { nota: 'varia con il tipo' }), ND),
  ],
  pro: [
    'Conduce bene l’elettricità {{c:lefteri:192}}.',
    'Ha un alto rapporto tra resistenza e peso {{c:lefteri:192}}.',
    'Resiste bene agli agenti chimici {{c:lefteri:192}}.',
    'Resiste bene agli shock termici {{c:lefteri:192}}.',
    'Ha basso attrito ed è autolubrificante {{c:lefteri:192}}.'
  ],
  contro: [
    'La sua produzione pone problemi ambientali {{c:lefteri:192}}.',
    'Tende a sfaldarsi e a rompersi {{c:lefteri:192}}.'
  ],
  applicazioni: [
    'Al livello più semplice è la mina delle matite, dove morbidezza e scivolosità lasciano una traccia sulla carta; la struttura a lamelle ne fa anche un buon lubrificante, soprattutto ad alte temperature. Al livello più avanzato si usa negli attrezzi sportivi, come mazze da golf e racchette, per l’ottimo rapporto resistenza/peso e il forte assorbimento di energia, e nelle batterie agli ioni di litio, sempre più importanti per i veicoli elettrici {{c:lefteri:193}}.',
    'Ne derivano il grafene, un singolo strato di grafite, che ha valso il premio Nobel per la fisica del 2010 ad Andre Geim e Konstantin Novoselov dell’Università di Manchester, e la grafite pirolitica, che levita sopra magneti potenti {{c:lefteri:193}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio' },
    { nome: 'sinterizzazione' },
    { nome: 'uso in polvere come lubrificante o come additivo di metalli e plastiche' }
  ], fonte: '{{c:lefteri:192}}' },
  provenienza: [
    '**Provenienza.** La Cina è di gran lunga il primo produttore; altri paesi produttori sono Ucraina, Brasile, Russia, Canada, India, Zimbabwe, Norvegia, Mozambico, Sri Lanka, Germania e Madagascar {{c:lefteri:193}}.',
    `**Costo.** Varia con il tipo, ma in genere va da ${euro('0,32–2,60')} {{c:lefteri:193}}.`,
    '**Sostenibilità.** Se non sono gestiti bene, gli impianti di lavorazione della grafite possono inquinare l’aria e, con le polveri disperse, contaminare il suolo di metalli pesanti. La grafite si può riciclare ed è tra i materiali studiati per le energie alternative {{c:lefteri:192}}.'
  ],
  dubbi: [],
  famiglia: 'Qui è tra i metalli non ferrosi; in un’altra classificazione grafite e diamante sono ceramici, pur essendo fatti solo di carbonio {{c:delcurto:172}}.'
}));
