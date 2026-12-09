// Gruppo 5a: bone china, porcellana, terraglia (Lefteri pp. 202–207).
// Uso: node strumenti/genera-gruppo5a.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, voce, scheda, sostCeramici, schemaCottura } = require('./gruppo5-comuni');

// ---------- BONE CHINA ----------
scrivi(scheda({
  slug: 'bone-china', nome: 'Porcellana bone china', sigla: '', nomeOriginale: 'Bone China',
  sintesi: 'Una ceramica bianca, dura e traslucida, fatta per metà di cenere d’ossa: così resistente da poter essere colata in pareti sottilissime {{c:lefteri:202}}.',
  inBreve: [
    'La resistenza di un materiale decide le forme che se ne possono ricavare. La bone china è così resistente che si forma in sezioni sottili e delicate, con un’eleganza che richiama l’immagine raffinata del tè servito in salotto {{c:lefteri:202}}.',
    'Curiosamente nasce in parte da un sottoprodotto dell’industria alimentare: metà dell’impasto è cenere d’ossa (fosfato di calcio), il resto è per un quarto {{t:caolino|argilla bianca e pura, detta anche china clay, usata per le ceramiche bianche di qualità}} e per un quarto quarzo {{c:lefteri:202}}.',
    'La mise a punto un vasaio inglese nel Settecento, cercando di imitare la porcellana cinese, prodotta da oltre mille anni. Sono entrambe dure, bianche e traslucide, ma sono materiali diversi e si lavorano in modo diverso: la bone china, per esempio, cuoce a temperature più basse della {{l:porcellana|porcellana}} {{c:lefteri:202}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Appartiene alle ceramiche {{t:vetrificate|ceramiche che contengono vetro: sono compatte, poco porose e trattengono i liquidi anche senza smalto}}, cioè che contengono vetro. Il caolino le dà durezza, e per questo si ottengono sezioni sottili e dettagli fini; la natura vetrosa la rende resistente all’umidità {{c:lefteri:202}}.',
    'È bianca, ma di un bianco leggermente più caldo, quasi crema, rispetto alla porcellana; entrambe sono traslucide {{c:lefteri:202}}.',
    'Il caolino è il tipo di argilla impiegato per le ceramiche bianche di qualità migliore, perché dà al materiale un aspetto bianco, traslucido e vetroso {{c:delcurto:181}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Di che cosa è fatta la bone china', unita: '% dell’impasto',
      didascalia: 'Composizione dell’impasto: metà cenere d’ossa, un quarto caolino e un quarto quarzo {{c:lefteri:202}}.',
      voci: [
        voce('Cenere d’ossa', v('50', '%', L(202)), { evidenzia: true }),
        voce('Caolino', v('25', '%', L(202))),
        voce('Quarzo', v('25', '%', L(202)))
      ] }
  ],
  proprieta: [
    riga('densita', v('non porosa', '', L(203)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('alta: permette sezioni sottili', '', L(203)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('meno fragile della porcellana', '', L(203)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('buona resistenza elettrica', '', L(203)), ND),
    riga('durabilita', v('eccellente resistenza chimica; vetrosa, quindi resiste all’acqua', '', L(203)), ND),
    riga('ottiche', v('traslucida, più bianca della porcellana', '', L(203)), ND),
    riga('costo', v('cara rispetto agli altri ceramici', '', L(203)), ND, 'Pesano le materie prime, la cottura che richiede temperature molto precise e la cura della produzione {{c:lefteri:203}}.')
  ],
  pro: [
    'È molto resistente e dura {{c:lefteri:202}}.',
    'Resiste all’acqua {{c:lefteri:202}}.',
    'Ha un’eccellente resistenza chimica {{c:lefteri:202}}.',
    'Si forma in sezioni molto sottili {{c:lefteri:202}}.'
  ],
  contro: [
    'Costa relativamente molto {{c:lefteri:202}}.',
    'Non è riciclabile {{c:lefteri:202}}.',
    'Produrla richiede molta energia {{c:lefteri:202}}.'
  ],
  applicazioni: [
    'È una ceramica inglese di pregio, usata soprattutto per il servizio da tavola {{c:lefteri:203}}.',
    'Il caolino, suo ingrediente, serve anche per varie porcellane, come polvere abrasiva, materiale refrattario, isolante elettrico, pigmento per vernici e riempitivo delle plastiche stampate, dove riduce l’assorbimento di umidità. La porcellana vetrosa si usa per i sanitari, perché non assorbe acqua {{c:lefteri:203}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'estrusione' },
    { nome: 'calibratura (jiggering e jollying)' },
    { nome: 'pressatura', gemello: 'pressatura-ceramica' }
  ], fonte: '{{c:lefteri:202}}' },
  provenienza: [
    '**Provenienza.** Il caolino si estrae in diverse zone del Regno Unito, in particolare in Cornovaglia, e in Francia a Limoges; Stoke-on-Trent, in Inghilterra, è la patria di molti prodotti ceramici {{c:lefteri:203}}. Una pietra derivata è la pietra di Cornovaglia, meno decomposta del caolino e ricca di feldspato, usata come fondente {{c:lefteri:202}}.',
    '**Costo.** La fonte non dà un prezzo al kg: rispetto agli altri ceramici è cara {{c:lefteri:203}}.',
    sostCeramici(202)
  ],
  dubbi: ['Il Lefteri (p. 203) indica una cottura a biscotto «at around 1200ºC» e a p. 202 dice che la bone china cuoce a temperature più basse della porcellana: per la porcellana non dà un valore. Le temperature di cottura del Del Curto (p. 179) sono nel §8.4.2, escluso.'],
  famiglia: 'Ceramici tradizionali, ceramiche bianche {{c:delcurto:181}}.'
}));

// ---------- PORCELLANA ----------
scrivi(scheda({
  slug: 'porcellana', nome: 'Porcellana', sigla: '', nomeOriginale: 'Porcelain',
  sintesi: 'Ceramica bianca, dura e traslucida, nata in Cina: va dal servizio da tavola agli isolatori delle linee elettriche {{c:lefteri:204}}.',
  inBreve: [
    'È un materiale di nobili origini: sottile e delicata, ha una storia che risale alla Cina del 600 d.C., ed è per questo che in inglese la si chiama china. Fino all’invenzione della {{l:bone-china|bone china}}, nell’Inghilterra del Settecento, non ebbe rivali come ceramica bianca, fine, dura e traslucida {{c:lefteri:204}}.',
    'Non serve solo per i servizi raffinati: durezza e buon isolamento elettrico la rendono adatta anche a usi gravosi. È stata usata per le candele di accensione e per isolare i cavi della luce e della corrente, e la sua storia in questi prodotti è andata di pari passo con quella dell’elettricità {{c:lefteri:204}}.',
    'Gli isolatori in porcellana per linee elettriche e ferrovie hanno forme e colori diversi a seconda della potenza in gioco, del grado di isolamento e del modo di reggere il filo; alcuni produttori ne hanno perfino brevettato la forma {{c:lefteri:204}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Le porcellane sono ceramiche bianche completamente vetrose: grazie all’alto contenuto di vetro si possono usare senza smalto, sono resistenti e tenaci, cioè resistono agli urti, e assorbono poca acqua {{c:delcurto:181}}.',
    'Le ceramiche bianche sono fatte di argilla, {{l:silice|silice}} e {{t:feldspato|minerale (alluminosilicato con sodio, potassio o calcio) che nell’impasto ceramico fa da fondente e abbassa la temperatura di fusione}}; per quelle di qualità migliore l’argilla è il caolino {{c:delcurto:181}}.',
    'Come gli altri ceramici tradizionali è di solito opaca, ma le porcellane più fini, soprattutto se sottili, diventano traslucide {{c:delcurto:180}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto è rigida una ceramica', unita: 'GPa',
      didascalia: 'Modulo elastico dei ceramici tradizionali in genere {{c:delcurto:180}} confrontato con quello di alcuni materiali rappresentativi {{c:delcurto:36}}. Per i ceramici la barra arriva al valore più alto dell’intervallo.',
      voci: [
        voce('Ceramici tradizionali', v('100–400', 'GPa', D(180)), { evidenzia: true }),
        voce('Acciaio', v('200', 'GPa', D(36))),
        voce('Rame', v('125', 'GPa', D(36))),
        voce('Alluminio', v('74', 'GPa', D(36))),
        voce('Vetro', v('70', 'GPa', D(36))),
        voce('Calcestruzzo', v('20', 'GPa', D(36)))
      ] }
  ],
  proprieta: [
    riga('densita', v('non porosa', '', L(205)), v('2–2,5', 'g/cm³', D(180), { nota: 'per i ceramici tradizionali in genere' })),
    riga('modulo', ND, v('100–400', 'GPa', D(180), { nota: 'per i ceramici tradizionali in genere' })),
    riga('resistenza', v('alta: permette sezioni sottili', '', L(205)), v('elevata', '', D(181), { nota: 'per le porcellane' })),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, v('elevata, resiste all’impatto', '', D(181), { nota: 'per le porcellane' })),
    riga('tmax', ND, v('elevata', '', D(180), { nota: 'per i ceramici tradizionali in genere' })),
    riga('conducibilita-termica', v('eccellente resistenza elettrica', '', L(205)), v('ottimo isolante termico ed elettrico', '', D(180), { nota: 'per i ceramici tradizionali in genere' })),
    riga('durabilita', v('eccellente resistenza chimica; vetrosa, quindi resiste all’acqua; resiste ai graffi', '', L(205)), v('chimicamente inerte anche in ambienti corrosivi', '', D(181), { nota: 'per le porcellane tecniche' })),
    riga('ottiche', v('traslucida', '', L(205)), v('traslucida se fine e sottile', '', D(180))),
    riga('costo', v('circa metà della bone china, più di terraglia, gres e terracotta', '', L(204)), ND)
  ],
  pro: [
    'È molto resistente e dura {{c:lefteri:204}}.',
    'Ha un’eccellente resistenza elettrica e chimica {{c:lefteri:204}}.',
    'Si lavora in molti modi {{c:lefteri:204}}.',
    'Si forma in sezioni sottili {{c:lefteri:204}}.'
  ],
  contro: [
    'Non è riciclabile {{c:lefteri:204}}.',
    'Produrla richiede molta energia {{c:lefteri:204}}.'
  ],
  applicazioni: [
    'Si usa per protesi e corone dentali, isolatori elettrici, servizi da tavola e statuine decorative, e per le piastrelle in porcellana da interno e da esterno. La porcellana ad alta tensione serve dove ci sono tensioni elevate, ma anche per mortai e pestelli; lo smalto porcellanato protegge e decora i metalli che lavorano ad alta temperatura {{c:lefteri:205}}.',
    'Le ceramiche bianche servono per stoviglie, lavandini, sanitari, impianti dentali e isolanti delle candele di accensione, perché sono impermeabili, conducono poco l’elettricità, sono chimicamente inerti e si producono in forme complesse {{c:delcurto:181}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'tornitura', gemello: 'tornitura-argilla' },
    { nome: 'estrusione' },
    { nome: 'calibratura (jiggering e jollying)' },
    { nome: 'pressatura', gemello: 'pressatura-ceramica' }
  ], fonte: '{{c:lefteri:204}}' },
  provenienza: [
    '**Provenienza.** Si trova in molte parti del mondo, ma i maggiori produttori di porcellana sono Francia e Regno Unito {{c:lefteri:205}}.',
    '**Costo.** La fonte non dà un prezzo al kg: costa circa metà della bone china, ma più di {{l:terraglia|terraglia}}, {{l:gres|gres}} e {{l:terracotta|terracotta}} {{c:lefteri:204}}.',
    sostCeramici(204)
  ],
  dubbi: ['Nella colonna Del Curto alcuni valori sono dei ceramici tradizionali in genere (p. 180) e sono segnati come tali; le temperature di cottura delle porcellane (p. 179) sono nel §8.4.2, escluso.'],
  famiglia: 'Ceramici tradizionali, ceramiche bianche completamente vetrose {{c:delcurto:181}}.'
}));

// ---------- TERRAGLIA ----------
scrivi(scheda({
  slug: 'terraglia', nome: 'Terraglia', sigla: '', nomeOriginale: 'Earthenware',
  sintesi: 'La ceramica più comune e meno costosa: porosa, opaca e facile da lavorare, è probabilmente la tazza che avete sulla scrivania {{c:lefteri:206}}.',
  inBreve: [
    'È una ceramica semplice, senza una personalità spiccata, ma il suo contributo è innegabile: occupa la fetta più grande della produzione ceramica perché unisce caratteristiche utili a un prezzo giusto {{c:lefteri:206}}.',
    'Rispetto a {{l:porcellana|porcellana}}, {{l:gres|gres}} e {{l:bone-china|bone china}} contiene meno vetro: è porosa e per trattenere i liquidi va coperta di smalto. È opaca, meno resistente e meno densa di bone china e porcellana, e tende a scheggiarsi {{c:lefteri:206}}.',
    'In cambio, cuocendo a temperature più basse si deforma meno ed è più stabile durante la lavorazione: un’altra ragione della sua diffusione {{c:lefteri:206}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Un ceramico cotto sotto i 1200 °C si classifica come terraglia {{c:lefteri:207}}.',
    'Un ceramico poroso si rende impermeabile, o più bello in superficie, con uno strato sottile di materiale vetroso: trasparente, la vetrina, oppure opaco, lo smalto {{c:delcurto:180}}.'
  ] },
  schemi: [ schemaCottura('terraglia', 'A che temperatura cuoce la terraglia') ],
  proprieta: [
    riga('densita', v('meno densa del gres', '', L(207)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('meno resistente del gres', '', L(207)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('si scheggia più facilmente di bone china e porcellana', '', L(207)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('porosa: per trattenere liquidi va smaltata', '', L(206)), ND),
    riga('ottiche', v('opaca', '', L(206)), ND),
    riga('costo', v('molto economica', '', L(207)), ND)
  ],
  pro: [
    'Si lavora in molti modi {{c:lefteri:206}}.',
    'Costa poco {{c:lefteri:206}}.',
    'È stabile durante la lavorazione, a differenza di altri ceramici {{c:lefteri:206}}.'
  ],
  contro: [
    'Si scheggia facilmente {{c:lefteri:206}}.',
    'Non è riciclabile {{c:lefteri:206}}.',
    'Produrla richiede molta energia {{c:lefteri:206}}.'
  ],
  applicazioni: [
    'È difficile dire dove non si usi: per la ceramica è quello che un tempo il pino era per i mobili da cucina, presente in tutti i settori, dai grandi sanitari alle tazze e ai piatti {{c:lefteri:207}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione' },
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'tornitura', gemello: 'tornitura-argilla' },
    { nome: 'calibratura (jiggering e jollying)' }
  ], fonte: '{{c:lefteri:206}}' },
  provenienza: [
    '**Provenienza.** È largamente disponibile {{c:lefteri:207}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è una ceramica molto economica {{c:lefteri:207}}.',
    sostCeramici(206)
  ],
  dubbi: ['Il Del Curto non nomina la terraglia: la sua colonna è n.d. Le temperature di cottura dei laterizi e delle terracotte (p. 179) sono nel §8.4.2, escluso.'],
  famiglia: 'Ceramici tradizionali, a base di argilla {{c:lefteri:206}}.'
}));
