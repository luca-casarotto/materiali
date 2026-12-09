// Gruppo 5d: allumina, carburo di silicio, carburo di boro (Lefteri pp. 220–225).
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, euro, schemaFusioneCer, schemaCostiAvanzati } = require('./gruppo5-comuni');

const sostAvanzati = pag => `**Sostenibilità.** Essendo inerte, non si degrada; ma per produrla serve una reazione chimica irreversibile, e a differenza dei termoplastici non si può rifondere: non si ricicla in senso stretto, anche se frantumata diventa riempitivo e ghiaia per usi industriali {{c:lefteri:${pag}}}.`;

// ---------- ALLUMINA ----------
scrivi(scheda({
  slug: 'allumina', nome: 'Ossido di alluminio (allumina)', sigla: 'Al₂O₃', nomeOriginale: 'Aluminium Oxide (aka Alumina)',
  sintesi: 'Uno dei ceramici avanzati più usati: durissimo, rigido, inerte e ottimo isolante elettrico, dalle candele di accensione ai coltelli e alle protesi d’anca {{c:lefteri:220}} {{c:lefteri:221}}.',
  inBreve: [
    'Prima di tutto, gli {{t:ossidi metallici|composti di un metallo con l’ossigeno: sono ceramici, non metalli, come la ruggine non è ferro}} come allumina e {{l:zirconia|zirconia}} non sono metalli, così come la ruggine, ossido di ferro, non è ferro. Il nome segue una regola: il suffisso “-io” diventa “-a”, e l’ossido di alluminio si chiama allumina, un materiale che sta a pieno titolo tra i ceramici {{c:lefteri:220}}.',
    'In quarant’anni i ceramici sono cambiati moltissimo. Restano le associazioni con l’artigianato, la {{l:porcellana|porcellana}} fragile e la {{l:terracotta|terracotta}}, ma i ceramici avanzati portano nuovi significati: durezza (un coltello ceramico perde il filo meno di uno metallico), inerzia e rigidità li spingono nel territorio dei metalli {{c:lefteri:220}}.',
    'I designer cercano di portarli dalle auto ai telefoni; gli ostacoli sono i costi e le tolleranze dei piccoli componenti, che devono accoppiarsi a parti in plastica stampata. Allumina e zirconia, i più diffusi, stanno trasformando i ceramici in materiali di tecnologia e di lusso {{c:lefteri:220}}.'
  ],
  struttura: { titolo: 'Ceramico avanzato', paragrafi: [
    'I ceramici sono in genere solidi inorganici fatti di ossidi metallici, come l’allumina, cioè ossido di alluminio {{c:delcurto:172}}. I ceramici avanzati sono circa il 5% di tutti i ceramici prodotti, ma hanno un valore aggiunto più alto {{c:delcurto:175}}.',
    'Tra gli abrasivi sintetici c’è l’allumina, una forma sintetica del corindone {{c:delcurto:184}}. Lo zaffiro, un monocristallo di allumina, unisce trasparenza e resistenza ai graffi e protegge le finestre dei lettori di codici a barre {{c:delcurto:189}}.',
    'Sinterizzata con magnesia, l’allumina diventa un refrattario che lascia passare la luce: contiene la scarica delle lampade al sodio ad alta pressione, dove il plasma arriva a 1200 °C {{c:delcurto:189}}.'
  ] },
  schemi: [ schemaFusioneCer('allumina', 'l’allumina'), schemaCostiAvanzati('allumina', 'l’allumina') ],
  proprieta: [
    riga('densita', v('poco più bassa della zirconia', '', L(231)), ND),
    riga('modulo', v('buona rigidità', '', L(221)), ND),
    riga('resistenza', v('resistente e tenace; durezza eccellente', '', L('220-221')), ND),
    riga('allungamento', v('fragile', '', L(221)), ND),
    riga('tenacita', v('fragile', '', L(221)), ND),
    riga('tmax', v('2072', '°C', L(221), { nota: 'punto di fusione' }), v('1200', '°C', D(189), { nota: 'plasma contenuto nelle lampade al sodio in allumina' })),
    riga('conducibilita-termica', v('buona stabilità termica; eccellente isolante elettrico', '', L(221)), ND),
    riga('durabilita', v('buona resistenza alla corrosione; all’usura più della zirconia', '', L(221)), ND),
    riga('ottiche', ND, v('lo zaffiro, monocristallo di allumina, è trasparente', '', D(189))),
    riga('costo', v('3,20', '£/kg', L(221)), ND, 'È cara, ma meno della zirconia {{c:lefteri:221}}.')
  ],
  pro: [
    'È resistente e tenace {{c:lefteri:220}}.',
    'Si lavora in molti modi {{c:lefteri:220}}.',
    'È durissima e resiste all’usura {{c:lefteri:220}}.',
    'È largamente disponibile {{c:lefteri:220}}.'
  ],
  contro: [
    'È fragile {{c:lefteri:220}}.',
    'Costa molto {{c:lefteri:220}}.',
    'Non è riciclabile {{c:lefteri:220}}.'
  ],
  applicazioni: [
    'È uno dei ceramici avanzati più diffusi: isola le candele di accensione e, resistendo all’usura, serve per matrici, cuscinetti e coltelli da cucina. Si usa per substrati elettronici, fibre e carte ceramiche, giubbotti antiproiettile e protesi d’anca, dove non rilascia le particelle prodotte dai giunti metallici; e in telefoni Vertu e orologi Rado {{c:lefteri:221}}.',
    'L’allumina trasparente, lo zaffiro, protegge le finestre dei lettori di codici a barre; quella sinterizzata con magnesia contiene la luce delle lampade al sodio {{c:delcurto:189}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione' },
    { nome: 'pressatura a secco o a umido', gemello: 'pressatura-ceramica' },
    { nome: 'sinterizzazione' },
    { nome: 'rettifica con diamante', gemello: 'rettifica-levigatura' },
    { nome: 'taglio laser', gemello: 'taglio-laser' },
    { nome: 'brasatura ai metalli', gemello: 'brasatura' }
  ], fonte: '{{c:lefteri:220}}' },
  provenienza: [
    '**Provenienza.** È tra i ceramici avanzati più disponibili, in varie purezze per usi diversi; l’Australia ha di gran lunga le maggiori riserve di bauxite, il suo minerale principale {{c:lefteri:221}}. Un derivato, l’allumina tenacizzata con zirconia (ZTA), contiene il 10–20% di particelle fini di zirconia: è molto più resistente e tenace, costa di più ma dura di più {{c:lefteri:221}}.',
    `**Costo.** ${euro('3,20')} {{c:lefteri:221}}.`,
    sostAvanzati(220)
  ],
  famiglia: 'Ceramici avanzati, ossidi metallici {{c:delcurto:172}} {{c:lefteri:220}}.'
}));

// ---------- CARBURO DI SILICIO ----------
scrivi(scheda({
  slug: 'carburo-silicio', nome: 'Carburo di silicio', sigla: '', nomeOriginale: 'Silicon Carbide (aka Carborundum or Moissanite)',
  sintesi: 'Sabbia e carbonio trasformati in un ceramico durissimo, che regge oltre 1000 °C e gli sbalzi termici: è l’abrasivo delle mole e dei freni ad alte prestazioni {{c:lefteri:222}}.',
  inBreve: [
    'Fu sintetizzato per caso alla fine dell’Ottocento, mentre si cercava di riprodurre il diamante: un’impresa allora frequente, che portò a scoprire diversi carburi e nitruri, le alternative più dure al diamante. Sembra lo abbiano scoperto insieme l’inventore americano Edward G. Acheson e il chimico Henri Moissan {{c:lefteri:222}}.',
    'Miscela di sabbia ({{l:silice|silice}}) e carbonio, come il diamante si distingue per l’incredibile resistenza all’usura. Mantiene la forma oltre i 1000 °C e sopporta molto bene gli shock termici, passando da un estremo di temperatura all’altro senza danni {{c:lefteri:222}}.',
    'Da oltre cento anni, in polvere, forma una pietra grezza e dura, verde scuro o grigia, usata come abrasivo nella rettifica e nella levigatura. Dalla scoperta di Moissan è nata la moissanite, un’altra forma di carburo di silicio venduta come gemma: dura quasi come il diamante ma più limpida {{c:lefteri:222}}.'
  ],
  struttura: { titolo: 'Un abrasivo sintetico', paragrafi: [
    'Gli abrasivi sono materiali duri a spigoli vivi che asportano e spianano le superfici più tenere; sono l’unico modo per ottenere pezzi molto precisi o superfici lisce e riflettenti. Quasi tutti sono particelle ceramiche {{c:delcurto:183}}.',
    'Quelli naturali, come diamante, corindone e smeriglio, sono stati sostituiti da quelli sintetici, tra cui il carburo di silicio, perché l’industria vuole proprietà costanti e, tranne il diamante naturale, gli abrasivi naturali variano troppo {{c:delcurto:183}} {{c:delcurto:184}}.'
  ] },
  schemi: [
    { id: 'dueGruppi', titolo: 'Abrasivi naturali e sintetici',
      didascalia: 'Gli abrasivi ceramici naturali, estratti e lavorati poco, e quelli sintetici, che li hanno sostituiti quasi ovunque {{c:delcurto:183}} {{c:delcurto:184}}.',
      evidenzia: 'carburo di silicio',
      gruppi: [
        { titolo: 'Naturali', voci: ['diamante', 'corindone', 'smeriglio'] },
        { titolo: 'Sintetici', evidenzia: true, voci: ['carburo di silicio', 'diamante sintetico', 'allumina (corindone sintetico)'] }
      ] }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('eccellente a compressione; durezza eccellente', '', L(223)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('mantiene la forma oltre i 1000 °C', '', L(222)), ND),
    riga('conducibilita-termica', v('alta; bassa dilatazione termica; alta resistenza agli shock termici', '', L(223)), ND),
    riga('durabilita', v('resistenza all’usura molto alta; chimicamente molto inerte', '', L(223)), ND),
    riga('ottiche', v('verde scuro o grigio come abrasivo; limpido come gemma (moissanite)', '', L(222)), ND),
    riga('costo', v('varia con il tipo, in genere conveniente', '', L(223)), ND)
  ],
  pro: [
    'Si lavora in molti modi {{c:lefteri:222}}.',
    'È durissimo e resistente {{c:lefteri:222}}.',
    'Conduce molto il calore {{c:lefteri:222}}.'
  ],
  contro: [
    'Si trova solo presso fornitori specializzati {{c:lefteri:222}}.'
  ],
  applicazioni: [
    'Serve soprattutto come abrasivo e corpo macinante dove la temperatura cambia di colpo e l’usura è forte: nell’industria pesante per tenute, cuscinetti e componenti di turbine. Oltre alla moissanite in gioielleria, un uso di consumo sono le pastiglie dei freni, per esempio della Porsche Carrera. Le sue fibre, aggiunte alle plastiche stampate, ne aumentano durezza, rigidità e resistenza all’usura {{c:lefteri:222}} {{c:lefteri:223}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'pressatura a secco e isostatica', gemello: 'pressatura-ceramica' },
    { nome: 'sinterizzazione' },
    { nome: 'stampaggio a iniezione di polveri ceramiche' },
    { nome: 'estrusione' },
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'rettifica con mole diamantate', gemello: 'rettifica-levigatura' }
  ], fonte: '{{c:lefteri:222}}' },
  provenienza: [
    '**Provenienza.** Si trova presso fornitori specializzati in tutto il mondo {{c:lefteri:223}}.',
    '**Costo.** La fonte non dà un prezzo al kg: varia molto perché i tipi sono tanti, ma in genere è un’opzione conveniente {{c:lefteri:223}}.',
    '**Sostenibilità.** Allo stato cristallino è considerato pericoloso: irrita occhi, pelle e polmoni e danneggia l’ambiente {{c:lefteri:222}}.'
  ],
  dubbi: ['Il Del Curto nomina il carburo di silicio solo tra gli abrasivi sintetici (p. 184); la citazione di p. 148 è nei §§6.14–6.18, esclusi. Per questo la sua colonna è n.d. e il riferimento compare solo nel riquadro e nello schema.'],
  famiglia: 'Ceramici avanzati: carburi e nitruri, le alternative più dure al diamante {{c:lefteri:222}}.'
}));

// ---------- CARBURO DI BORO ----------
scrivi(scheda({
  slug: 'carburo-boro', nome: 'Carburo di boro', sigla: '', nomeOriginale: 'Boron Carbide',
  sintesi: 'Il terzo materiale più duro conosciuto: nero, lucidabile a specchio, oltre i 1100 °C senz’aria più duro del diamante; serve per corazze e reattori nucleari {{c:lefteri:224}} {{c:lefteri:225}}.',
  inBreve: [
    'A compressione i ceramici sono forse i materiali più resistenti della Terra, ed è per questo che costruiamo ancora con i mattoni. Oltre agli usi tradizionali, i ceramici avanzati entrano sempre più nei prodotti di consumo, quasi sempre nascosti sotto la superficie; {{l:allumina|allumina}} e {{l:zirconia|zirconia}} negli oggetti di casa mostrano che stanno trovando nuovi spazi {{c:lefteri:224}}.',
    'Il loro vantaggio è la durezza estrema e la resistenza all’usura, oltre al valore di tecnologia avanzata che portano a chi li compra {{c:lefteri:224}}.',
    'Anche tra i ceramici duri il carburo di boro è speciale: è il terzo materiale più duro conosciuto. Grigio scuro o nero, si lucida fino a diventare uno specchio, come l’avrebbero immaginato gli scrittori di fantascienza degli anni Cinquanta per i dischi volanti. Sopra i 1100 °C, senza aria, è più duro perfino del diamante, che costa molto di più ed è molto meno versatile {{c:lefteri:224}}.'
  ],
  struttura: { titolo: 'Duro e leggero', paragrafi: [
    'Resiste moltissimo all’usura e a compressione, ha una durezza eccellente ed è leggero rispetto agli altri ceramici. È chimicamente inerte e resiste agli acidi, ma all’ossidazione resiste meno del {{l:carburo-silicio|carburo di silicio}} e sopporta male gli shock termici {{c:lefteri:225}}.'
  ] },
  schemi: [ schemaCostiAvanzati('carburo-boro', 'il carburo di boro') ],
  proprieta: [
    riga('densita', v('bassa rispetto agli altri ceramici', '', L(225)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('eccellente a compressione; terzo materiale più duro conosciuto', '', L('224-225')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('oltre 1100 °C, senza aria, più duro del diamante', '', L(224)), ND),
    riga('conducibilita-termica', v('bassa resistenza agli shock termici', '', L(225)), ND),
    riga('durabilita', v('resistenza all’usura estrema; inerte e resistente agli acidi; meno resistente all’ossidazione del carburo di silicio', '', L(225)), ND),
    riga('ottiche', v('grigio scuro o nero; lucidabile a specchio', '', L(224)), ND),
    riga('costo', v('50', '£/kg', L(225)), ND)
  ],
  pro: [
    'È durissimo e resistente {{c:lefteri:224}}.',
    'Si lavora in molti modi {{c:lefteri:224}}.',
    'Resiste bene all’usura {{c:lefteri:224}}.',
    'Si lucida a specchio {{c:lefteri:224}}.'
  ],
  contro: [
    'Costa molto, e per questo resta limitato a usi specialistici {{c:lefteri:224}}.'
  ],
  applicazioni: [
    'Molti usi riguardano corpi macinanti e ambienti con usura estrema, nell’industria pesante: tenute, cuscinetti e componenti di turbine. Uno dei più singolari sono le corazze. È comune nell’industria nucleare, perché è uno dei pochi materiali che contengono in sicurezza le barre di controllo e impediscono le fughe di radiazioni {{c:lefteri:225}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'pressatura a secco e isostatica', gemello: 'pressatura-ceramica' },
    { nome: 'estrusione' },
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'rettifica con mole diamantate', gemello: 'rettifica-levigatura' }
  ], fonte: '{{c:lefteri:224}}' },
  provenienza: [
    '**Provenienza.** Turchia e Stati Uniti sono i maggiori produttori di boro; il materiale si trova presso fornitori specializzati in tutto il mondo {{c:lefteri:225}}. Un derivato è il carburo di tungsteno {{c:lefteri:224}}.',
    `**Costo.** ${euro('50')} {{c:lefteri:225}}.`,
    '**Sostenibilità.** Non è tossico ed è chimicamente inerte {{c:lefteri:224}}.'
  ],
  dubbi: [
    'Il Del Curto non tratta il carburo di boro: la sua colonna è n.d.',
    'Il Lefteri dice che il carburo di boro è «the third hardest material known to man» (p. 224) e che il nitruro di silicio è il terzo più duro «within the family of nitrides and carbides» (p. 228): i due ambiti sono diversi, quindi non è stato trattato come conflitto.'
  ],
  famiglia: 'Ceramici avanzati: carburi {{c:lefteri:224}}.'
}));
