// Gruppo 8c: polimeri tecnici (Lefteri pp. 98–105).
// Uso: node strumenti/genera-gruppo8c.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda } = require('./gruppo6-comuni');

// ---------- ABS ----------
scrivi(scheda({
  slug: 'abs', nome: 'Acrilonitrile-butadiene-stirene', sigla: 'ABS', nomeOriginale: 'ABS (Acrylonitrile Butadiene Styrene)', gruppoRighe: 'polimeri',
  sintesi: 'La plastica tuttofare: rigida, colorata, lucida e quasi indistruttibile, con tolleranze di stampaggio strettissime; è una matrice rigida resa tenace da una fase gommosa {{c:lefteri:98}} {{c:delcurto:303}}.',
  inBreve: [
    'L’ABS è una delle plastiche più versatili: per un designer è una scelta facile in distinta materiali, quella che si indica quando non viene in mente altro {{c:lefteri:98}}.',
    'Può essere rigido, colorato e lucido, e i mattoncini Lego mostrano quanto sia quasi indistruttibile per gli oltre 400 milioni di bambini che ci giocano ogni anno. Raggiunge una tolleranza di produzione altissima, 0,002 mm: è questa che fa funzionare sempre l’incastro tra bottoncini e tubetti, così che i mattoncini restino uniti {{c:lefteri:98}}.',
    'Appartiene alla famiglia degli stireni e unisce tre monomeri: circa il 25% di acrilonitrile, il 20% di gomma polibutadiene e il 55% di stirene. Dosando i tre ingredienti si regolano le proprietà, con un buon equilibrio di tenacità, durezza e rigidità che lo rende competitivo con metallo, legno e altri materiali tradizionali {{c:lefteri:98}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È un {{t:polimero tenacizzato|polimero rigido a cui si aggiunge una parte di polimero gommoso per renderlo resistente agli urti; si dice anche antiurto}}: si ottiene mescolando il copolimero stirene-acrilonitrile (SAN) con il polibutadiene (PB) in rapporto 80/20 {{c:delcurto:303}}.',
    'I due polimeri non si mescolano, quindi l’ABS è un materiale a due fasi, con due Tg: 110 °C la matrice di SAN, vetrosa a temperatura ambiente, e −80 °C il PB, gommoso. Il modulo dipende soprattutto dalla matrice e resta dell’ordine del GPa finché il SAN è vetroso; sopra i 110 °C anche la matrice diventa gommosa e il modulo scende all’ordine del MPa {{c:delcurto:303-304}}.',
    'A temperatura ambiente la matrice lo rende rigido e la fase gommosa dispersa lo rende tenace: snerva a sforzi di circa 40 MPa e si deforma a rottura molto più del solo SAN {{c:delcurto:303-304}}. Il campo d’uso va da 20 °C sopra la Tg del PB a 20 °C sotto quella del SAN {{c:delcurto:303}}.'
  ] },
  schemi: [
    { id: 'dueGruppi', titolo: 'Due fasi in un solo materiale',
      didascalia: 'L’ABS è una miscela di due polimeri che non si mescolano: una matrice rigida e una fase gommosa dispersa che la rende tenace {{c:delcurto:303}}.',
      gruppi: [
        { titolo: 'Matrice: SAN (80%)', evidenzia: true, voci: ['stirene-acrilonitrile', 'vetrosa a temperatura ambiente', 'Tg 110 °C', 'dà rigidità e modulo'] },
        { titolo: 'Fase dispersa: PB (20%)', voci: ['polibutadiene', 'gommosa a temperatura ambiente', 'Tg −80 °C', 'dà tenacità agli urti'] }
      ] },
    { id: 'scalaTemperature', titolo: 'L’ABS sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: la Tg della matrice di SAN e la massima temperatura d’impiego, pari a questa Tg meno 20 °C {{c:delcurto:303}}. L’ABS è amorfo e non ha una temperatura di fusione dei cristalli.' }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('rigidità eccellente', '', L(98)), v('dell’ordine del GPa', '', D(303))),
    riga('resistenza', v('duro e resistente ai graffi', '', L(98)), v('circa 40', 'MPa', D(304), { nota: 'sforzo di snervamento' })),
    riga('allungamento', ND, v('molto maggiore di quello del SAN', '', D(304))),
    riga('tenacita', v('estremamente tenace; buona resistenza all’urto anche a bassa temperatura', '', L(98)), v('tenace', '', D(304)),
      'È la scelta tipica per pezzi che devono resistere a urti e cadute {{c:lefteri:98}}.'),
    riga('tmax', v('infiammabile alle alte temperature', '', L(98)), v('90', '°C', D(303), { nota: 'calcolata con la regola Tg del SAN − 20 °C; la minima è Tg del PB + 20 °C, cioè −60 °C' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('ottima stabilità dimensionale', '', L(98)), ND),
    riga('ottiche', v('rigido, colorato e lucido; colori facili da riprodurre', '', L(98)), ND),
    riga('costo', v('1,90', '£/kg', L(99)), ND),
    riga('tg', ND, v('110', '°C', D(303), { nota: 'della matrice di SAN; la fase di PB ha −80 °C' })),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, v('il SAN della matrice resiste bene ai grassi', '', D(303))),
    riga('resistenza-uv', v('scarsa', '', L(98)), ND, 'Per l’esterno conviene l’ASA, che nasce proprio per resistere ai raggi UV {{c:lefteri:100}}.')
  ],
  pro: [
    'Costa poco ed è versatile {{c:lefteri:98}}.',
    'Si lavora facilmente, senza ritiri né avvallamenti in superficie {{c:lefteri:98}}.',
    'È tenacissimo e resiste bene agli urti {{c:lefteri:98}} {{c:delcurto:303-304}}.',
    'È riciclabile {{c:lefteri:98}}.'
  ],
  contro: [
    'È infiammabile alle alte temperature {{c:lefteri:98}}.',
    'Resiste poco ai raggi UV {{c:lefteri:98}}.'
  ],
  applicazioni: [
    'È impossibile elencare tutti gli usi: va dai Lego ai piatti doccia e ai robot da cucina, fino a tanti altri elettrodomestici. Miscelato con il {{l:pc|PC}}, dà gusci di cellulari più resistenti {{c:lefteri:99}}.',
    'I settori principali sono le carcasse degli elettrodomestici, come telefoni e computer, gli interni delle auto, gli oggetti d’arredamento e i giocattoli {{c:delcurto:304}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'espanso strutturale' },
    { nome: 'rivestimento galvanico', gemello: 'galvanostegia' }
  ], fonte: '{{c:lefteri:98}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori {{c:lefteri:99}}.',
    '**Costo.** 2,48 €/kg {{c:lefteri:99}}.',
    '**Sostenibilità.** È riciclabile, ma deriva dal petrolio e quindi non è una scelta sostenibile; si studia un ABS “verde” che usa la gomma naturale come ingrediente {{c:lefteri:98}}.'
  ],
  dubbi: ['La massima temperatura d’impiego (90 °C) non è scritta come numero: è ricavata con la regola Tmax = Tg del SAN − 20 °C riportata nella figura 13.86 (p. 303), come per il PMMA.'],
  famiglia: 'Miscele di polimeri: polimeri tenacizzati, detti anche antiurto {{c:delcurto:302-303}}.'
}));

// ---------- ASA ----------
scrivi(scheda({
  slug: 'asa', nome: 'Acrilonitrile-stirene-acrilato', sigla: 'ASA', nomeOriginale: 'ASA (Acrylonitrile Styrene Acrylate)', gruppoRighe: 'polimeri',
  sintesi: 'Un parente dell’ABS pensato per l’esterno: resiste ai raggi UV e alle intemperie e mantiene il colore senza verniciatura {{c:lefteri:100}}.',
  inBreve: [
    'Di solito non pensiamo che le plastiche si degradino, ma chi ha lasciato un giocattolo in giardino sotto pioggia, gelo o sole sa che non resta lucido e colorato a lungo: la superficie invecchia, sbiadisce o si crepa per effetto dell’ambiente {{c:lefteri:100}}.',
    'L’ASA è più robusto della maggior parte delle plastiche: la sua qualità principale è resistere all’uso all’aperto. È la resistenza ai raggi UV a distinguerlo da materiali da stampaggio come l’{{l:abs|ABS}}; per questo l’industria dell’auto lo usa per pezzi che non vanno verniciati e mantengono il colore {{c:lefteri:100}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Come l’ABS è una miscela di tre monomeri: acrilonitrile, stirene e acrilato. Le proprietà sono simili a quelle dell’ABS, ma al posto del butadiene c’è una gomma che resiste ai raggi UV e all’ossigeno: è questa la differenza principale, che lo rende adatto all’esterno {{c:lefteri:100}}.',
    'Allo stato fuso scorre bene, quindi si stampa a iniezione e si estrude facilmente, anche in forme complesse e con forti differenze di spessore. Spesso si coestrude con ABS o {{l:pc|PC}} per migliorarne la resistenza alle intemperie {{c:lefteri:100}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'ABS e ASA: cosa cambia',
    didascalia: 'I due materiali condividono acrilonitrile e stirene; cambia la gomma, e con lei la resistenza all’esterno {{c:lefteri:98}} {{c:lefteri:100}}.',
    gruppi: [
      { titolo: 'ABS', voci: ['acrilonitrile', 'gomma: butadiene', 'stirene', 'resiste poco ai raggi UV'] },
      { titolo: 'ASA', evidenzia: true, voci: ['acrilonitrile', 'gomma: acrilato', 'stirene', 'resiste a raggi UV e ossigeno'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('resistente all’usura', '', L(100)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('buona resistenza all’urto', '', L('100-101')), ND),
    riga('tmax', v('alta resistenza al calore', '', L(101)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste a luce e intemperie', '', L(100)), ND),
    riga('ottiche', v('alta limpidezza; mantiene il colore', '', L('100-101')), ND),
    riga('costo', v('3,80', '£/kg', L(101)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L(101)), ND),
    riga('resistenza-uv', v('eccellente', '', L(101)), ND, 'È il motivo per sceglierlo al posto dell’ABS nei pezzi da esterno {{c:lefteri:100}}.')
  ],
  pro: [
    'Resiste alla luce e alle intemperie {{c:lefteri:100}}.',
    'È disponibile ovunque {{c:lefteri:100}}.',
    'È resistente all’usura {{c:lefteri:100}}.',
    'Si colora facilmente {{c:lefteri:100}}.'
  ],
  contro: [
    'Bruciando produce fumi tossici {{c:lefteri:100}}.',
    'Deriva dal petrolio, con dubbi sulla sostenibilità {{c:lefteri:100}}.'
  ],
  applicazioni: [
    'Allunga la vita dei prodotti che stanno all’aperto, in tre mercati principali: auto, edilizia e tempo libero. Esempi sono mobili da giardino, irrigatori, lampade da giardino, vetrature estruse e antenne satellitari; poi forni a microonde, aspirapolvere e lavatrici {{c:lefteri:101}}. L’immagine della fonte mostra gli specchietti di un’auto in ASA {{c:lefteri:100}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione e coestrusione con ABS o PC' }
  ], fonte: '{{c:lefteri:100}}' },
  provenienza: [
    '**Provenienza.** Si trova facilmente da molti fornitori; tra i nomi commerciali, Geloy®, Luran®, Korad® e KIBILAC® {{c:lefteri:101}}.',
    '**Costo.** Abbastanza caro: 4,96 €/kg {{c:lefteri:101}}.',
    '**Sostenibilità.** Come tutte le plastiche da petrolio solleva dubbi sulla sostenibilità; essendo termoplastico si può rifondere e quindi riciclare {{c:lefteri:100}}.'
  ],
  dubbi: [
    'Il Lefteri (p. 100) mette l’ASA nella famiglia dei poliacrilati, mentre a p. 142 lo elenca tra i derivati del polistirene, come ABS e SAN: la famiglia indicata qui evita di scegliere.',
    'Il Del Curto non tratta l’ASA: la sua colonna è n.d.'
  ],
  famiglia: 'Polimeri tecnici termoplastici: una miscela di tre monomeri, come l’ABS {{c:lefteri:100}}.'
}));

// ---------- ACETATO DI CELLULOSA ----------
scrivi(scheda({
  slug: 'acetato-cellulosa', nome: 'Acetato di cellulosa', sigla: 'CA', nomeOriginale: 'CA (Cellulose Acetate)', gruppoRighe: 'polimeri',
  sintesi: 'Una delle plastiche più seducenti: superficie bellissima, caldo al tatto e molto tenace, ricavato in parte dalla polpa di legno; è il materiale delle montature degli occhiali {{c:lefteri:102}}.',
  inBreve: [
    'Superficie bellissima, lavorazione semplice e una sensazione di calore quando lo si tiene in mano: l’acetato di cellulosa è una delle plastiche più seducenti {{c:lefteri:102}}.',
    'Il nitrato di cellulosa fu una delle prime plastiche commerciali, scoperta a metà Ottocento e poi nota come celluloide, ma durò poco perché era molto infiammabile. Oggi l’acetato di cellulosa e gli altri cellulosici sono molto più presenti nel lavoro del designer: uniscono buone proprietà meccaniche, come tenacità e trasparenza, a molte qualità sensoriali. Per immaginarlo basta pensare agli occhiali da sole {{c:lefteri:102}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Nasce da due componenti: la {{l:cellulosa|cellulosa}}, un polimero naturale e abbondante ricavato dalla polpa di legno di {{l:faggio|faggio}}, e l’acido acetico {{c:lefteri:102}}.',
    'Nella stessa famiglia ci sono l’acetobutirrato di cellulosa (CAB), che rammollisce a temperatura più alta e resiste bene ai raggi UV, quindi va bene all’esterno, e il propionato di cellulosa (CAP), simile ma in alcuni gradi più resistente, per questo usato per i manici degli utensili; con un plastificante il CAP resiste meglio agli urti {{c:lefteri:102}}.',
    'Si stampa a iniezione, si cola e si estrude, ma a differenza di molti termoplastici non va bene per il soffiaggio e lo stampaggio rotazionale. Nelle sezioni sottili non è stabile nelle dimensioni: in quel caso conviene lavorarlo a macchina da un blocco colato. Le lastre permettono sia il pezzo unico sia la grande serie {{c:lefteri:102}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'La famiglia dei cellulosici',
    didascalia: 'Le alternative all’acetato di cellulosa nella stessa famiglia, con la qualità che le distingue {{c:lefteri:102}}.',
    gruppi: [
      { titolo: 'Acetato (CA)', evidenzia: true, voci: ['cellulosa + acido acetico', 'tenace e trasparente', 'caldo al tatto', 'occhiali, manici'] },
      { titolo: 'Altri cellulosici', voci: ['nitrato: la celluloide, infiammabile', 'CAB: più resistente al calore e agli UV', 'CAP: gradi più resistenti', 'CAP plastificato: regge meglio gli urti'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('molto tenace', '', L('102-103')), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('caldo al tatto', '', L('102-103')), ND),
    riga('durabilita', v('poco stabile nelle sezioni sottili', '', L(102)), ND),
    riga('ottiche', v('trasparente; superficie bella, si lucida anche a mano', '', L('102-103')), ND),
    riga('costo', v('2–3', '£/kg', L(103)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', v('più basso di quello del CAB', '', L(102)), ND),
    riga('resistenza-chimica', v('scarsa', '', L('102-103')), ND),
    riga('resistenza-uv', v('il CAB, della stessa famiglia, resiste bene', '', L(102)), ND)
  ],
  pro: [
    'È piacevole al tatto, quindi adatto agli oggetti a contatto con la pelle {{c:lefteri:102}}.',
    'È estremamente tenace {{c:lefteri:102}}.',
    'È disponibile ovunque {{c:lefteri:102}}.'
  ],
  contro: [
    'Resiste poco agli agenti chimici {{c:lefteri:102}}.',
    'Non è stabile nelle dimensioni nelle sezioni sottili {{c:lefteri:102}}.'
  ],
  applicazioni: [
    'Per le sue qualità calde e amichevoli si usa per tutto ciò che sta a contatto con la pelle: spazzolini, manici di utensili e posate, fermagli per capelli, giocattoli, carte da gioco, dadi, impugnature di cacciaviti e montature di occhiali da sole. È molto usato anche negli accessori di moda, come chiusure di borse, fibbie, cinture e gioielli {{c:lefteri:103}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'colata' },
    { nome: 'estrusione' },
    { nome: 'lavorazione a macchina da blocco', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:102}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque, ma gran parte della materia prima viene dalla statunitense Eastman Chemicals; le lastre per montature vengono dall’italiana Mazzucchelli 1849, che produce lastre nuvolate e venate {{c:lefteri:103}}.',
    '**Costo.** Da 2,61 a 3,92 €/kg {{c:lefteri:103}}.',
    '**Sostenibilità.** Poiché contiene polpa di legno, usa meno petrolio della maggior parte delle plastiche; è riciclabile {{c:lefteri:102-103}}.'
  ],
  dubbi: [
    'Il testo del Lefteri sul prodotto M49 di Mazzucchelli si interrompe a metà frase (p. 103): la parte mancante non è riportata.',
    'Il Del Curto non tratta l’acetato di cellulosa: la sua colonna è n.d.'
  ],
  famiglia: 'Polimeri tecnici termoplastici, famiglia dei cellulosici {{c:lefteri:102}}.'
}));

// ---------- EVA ----------
scrivi(scheda({
  slug: 'eva', nome: 'Etilene-vinilacetato', sigla: 'EVA', nomeOriginale: 'EVA (Ethylene Vinyl Acetate)', gruppoRighe: 'polimeri',
  sintesi: 'Un polimero morbido e gommoso che assorbe gli urti, resta flessibile al freddo e si colora facilmente: è il materiale delle suole delle scarpe da corsa {{c:lefteri:104}} {{c:lefteri:105}}.',
  inBreve: [
    'Guardare dove si usa un materiale aiuta a capirne le proprietà. L’EVA si usa molto nelle scarpe da corsa perché ammortizza bene e regge un’usura enorme. Visto che si corre spesso al freddo, deve anche resistere alle basse temperature restando flessibile; e poiché incontra ogni tanto olio e grasso, deve resistere a molti agenti chimici {{c:lefteri:104}}.',
    'È un materiale versatile, morbido e gommoso, che si lavora in molte forme, dalle gomme dense agli espansi che ammortizzano le scarpe da corsa {{c:lefteri:104}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Esistono gradi trasparenti, ma allo stato naturale l’EVA è di un traslucido pallido che accetta molto bene il colore. È più morbido, più limpido e più gommoso dell’LDPE, quindi si crepa meno. Il contenuto di vinilacetato va dal 4 al 30%: aumentandolo crescono trasparenza e flessibilità {{c:lefteri:104}}.',
    'Si stampa a iniezione, si estrude, si soffia e si termoforma; i pezzi si saldano a ultrasuoni, a piastra calda o a radiofrequenza. Assorbe bene le cariche e, per gli imballaggi, diventa film estruso, soffiato o colato e si miscela facilmente con altri materiali {{c:lefteri:104}}.',
    'Per altri materiali gommosi si possono considerare il {{l:silicone|silicone}}, che regge temperature più alte, e i {{l:tpe|TPE}} o TPV {{c:lefteri:104}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Più vinilacetato, più morbido',
    didascalia: 'Come cambia l’EVA al crescere del contenuto di vinilacetato, tra il 4 e il 30% {{c:lefteri:104}}.',
    passi: [
      { titolo: '4% di vinilacetato', testo: 'meno trasparente e meno flessibile' },
      { titolo: 'Più vinilacetato', testo: 'crescono trasparenza e flessibilità' },
      { titolo: '30% di vinilacetato', testo: 'più trasparente e più flessibile' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('morbido e flessibile', '', L('104-105')), ND),
    riga('resistenza', v('regge un’usura enorme', '', L(104)), ND),
    riga('allungamento', v('buona flessibilità', '', L(105)), ND),
    riga('tenacita', v('eccellente; ottimo assorbimento di energia', '', L(105)), ND,
      'È adatto a pezzi che devono ammortizzare, come suole e paracolpi {{c:lefteri:104}}.'),
    riga('tmax', v('resiste meno alle alte temperature che al freddo', '', L(104)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('biologicamente inerte', '', L(105)), ND),
    riga('ottiche', v('traslucido pallido; esistono gradi trasparenti', '', L(104)), ND),
    riga('costo', v('1,50', '£/kg', L(105)), ND),
    riga('tg', ND, ND),
    riga('tm', v('65', '°C', L(105)), ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('resiste a molti agenti chimici, come olio e grasso', '', L(104)), ND),
    riga('resistenza-uv', ND, ND)
  ],
  pro: [
    'È tenace e assorbe gli urti {{c:lefteri:104}}.',
    'È morbido e flessibile {{c:lefteri:104}}.',
    'Si colora bene {{c:lefteri:104}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:104}}.'
  ],
  contro: [
    'Resiste meno alle alte temperature che al freddo {{c:lefteri:104}}.'
  ],
  applicazioni: [
    'Uno degli usi più comuni è la colla delle pistole a caldo, che sfrutta la sua bassa resistenza al calore. Poi suole di scarpe da corsa, tappetini per auto, impugnature, basi di alcune cucitrici, tubi flessibili, selle di bicicletta, tappetini per giradischi, tubi di aspirapolvere, paracolpi, vaschette per il ghiaccio e le Crocs. Sostituisce spesso il {{l:pvc|PVC}}, anche nei dispositivi medici; non contenendo plastificanti per renderlo flessibile, va bene anche per le tettarelle dei biberon {{c:lefteri:104}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione e film' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'termoformatura', gemello: 'termoformatura' },
    { nome: 'saldatura a ultrasuoni', gemello: 'saldatura-ultrasuoni' },
    { nome: 'saldatura a piastra calda', gemello: 'saldatura-piastra-calda' }
  ], fonte: '{{c:lefteri:104}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori {{c:lefteri:105}}.',
    '**Costo.** Basso: 1,96 €/kg {{c:lefteri:105}}.',
    '**Sostenibilità.** Fonde a bassa temperatura, quindi non richiede molta energia; è riciclabile {{c:lefteri:104}}.'
  ],
  dubbi: [
    'Il Lefteri chiama l’EVA «copoliestere» (p. 104), ma il nome stesso dice che è un copolimero di etilene e vinilacetato: il termine non è riportato.',
    'Il piano indicava una citazione dell’EVA nel Del Curto a p. 270; sull’immagine della pagina non c’è. La colonna del Del Curto è n.d.'
  ],
  famiglia: 'Polimeri tecnici termoplastici, morbidi e gommosi {{c:lefteri:104}}.'
}));
