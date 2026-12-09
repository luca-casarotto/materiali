// Gruppo 8b: vegetali (Lefteri pp. 88–95).
// Uso: node strumenti/genera-gruppo8b.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, voce } = require('./gruppo6-comuni');

const famPiante = 'Materiali ricavati dalle piante, tradizionali o nati da scarti agricoli e nuove ricerche; quasi tutti si rinnovano in fretta {{c:lefteri:68-69}} {{c:lefteri:72-95}}.';

// ---------- BUCCIA D’ARANCIA ----------
scrivi(scheda({
  slug: 'buccia-arancia', nome: 'Buccia d’arancia', sigla: '', nomeOriginale: 'Orange Peel',
  sintesi: 'Un materiale rigido e stampabile ricavato dagli scarti dei succhi d’arancia, legato solo con la pectina della buccia: si propone al posto dell’MDF {{c:lefteri:88}} {{c:lefteri:89}}.',
  inBreve: [
    'Questo sottoprodotto dell’industria dei succhi è un materiale rinnovabile e compostabile. Come mostrano tanti casi, i designer trasformano scarti insoliti e biomateriali in nuove forme producibili, con nuove “ricette” fatte di ingredienti naturali: dopo BioCouture di Suzanne Lee, un altro esempio è APeel di Alkesh Parmar {{c:lefteri:88}}.',
    'Parmar ha trasformato buccia, albedo e semi scartati dai succhi d’arancia in un materiale rigido e stampabile. Secondo la FAO il Brasile è il primo produttore di arance al mondo, con circa 19 milioni di tonnellate nel 2011 {{c:lefteri:88}}.',
    'APeel usa solo leganti naturali e organici, senza resine né leganti sintetici, ed è pensato per consumare il meno possibile di acqua ed energia con metodi di produzione economici. Duro o flessibile secondo la ricetta, usa la buccia essiccata in particelle, che danno la texture grossa, e come legante la pectina della buccia. E sì, profuma di agrumi, ma solo se lo si strofina {{c:lefteri:88}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È molto resistente e denso, conduce bene il calore, assorbe bene il suono, neutralizza gli odori, è compostabile e resta impermeabile per periodi limitati {{c:lefteri:89}}.',
    'Si stampa a compressione, si cola e si estrude; in lastre si taglia al laser e si lavora con le normali macchine per il legno. Parmar studia anche la stampa 3D rapida {{c:lefteri:88}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dallo scarto al materiale',
    didascalia: 'Come gli scarti dei succhi d’arancia diventano APeel, e come si lavorano {{c:lefteri:88}}.',
    passi: [
      { titolo: 'Scarti dei succhi', testo: 'buccia, albedo e semi' },
      { titolo: 'Buccia essiccata', testo: 'particelle che danno la texture' },
      { titolo: 'Legante: la pectina', testo: 'nessuna resina sintetica' },
      { titolo: 'Formatura', testo: 'compressione, colata o estrusione' },
      { titolo: 'Lastre', testo: 'taglio laser, macchine per il legno' }
    ] } ],
  proprieta: [
    riga('densita', v('alta', '', L(89)), ND),
    riga('modulo', v('duro o flessibile secondo la ricetta', '', L(88)), ND),
    riga('resistenza', v('alta', '', L(89)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('buon conduttore di calore', '', L(89)), ND),
    riga('durabilita', v('impermeabile per periodi limitati; compostabile', '', L(89)), ND),
    riga('ottiche', v('texture grossa; profumo di agrumi se strofinato', '', L(88)), ND),
    riga('costo', v('può costare meno dei materiali tipo cartone, simile all’MDF', '', L(89)), ND)
  ],
  pro: [
    'Si produce in molti modi {{c:lefteri:88}}.',
    'Usa gli scarti dell’industria alimentare {{c:lefteri:88}}.',
    'È sostenibile al 100% {{c:lefteri:88}}.'
  ],
  contro: [
    'Le arance sono stagionali: garantire la fornitura tutto l’anno è difficile {{c:lefteri:88}}.'
  ],
  applicazioni: [
    'Parmar lo propone al posto dell’MDF in edilizia e come materiale per prototipi. Altri usi: tacchi di scarpe al posto del poliuretano, solette che neutralizzano gli odori, confezioni per cosmetici, vasi, contenitori per uova e vassoi per la frutta {{c:lefteri:89}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'taglio laser delle lastre', gemello: 'taglio-laser' },
    { nome: 'lavorazione con macchine per il legno', gemello: 'lavorazione-cnc' },
    { nome: 'stampa 3D (allo studio)', gemello: 'prototipazione-rapida' }
  ], fonte: '{{c:lefteri:88}}' },
  provenienza: [
    '**Provenienza.** Le arance crescono nei climi tropicali e subtropicali, e il Brasile è di gran lunga il primo produttore. APeel potrebbe diventare un materiale “locale” nei paesi caldi dove crescono le arance {{c:lefteri:89}}.',
    '**Costo.** È difficile dare un prezzo preciso: rispetto ai materiali tipo cartone può costare meno, e come alternativa sostenibile all’MDF ha un costo paragonabile {{c:lefteri:89}}.',
    '**Sostenibilità.** Secondo Parmar ci sono circa 15,6 milioni di tonnellate di scarti di agrumi l’anno da trasformare. Usare colture alimentari per i materiali è spesso criticato perché toglie cibo; APeel usa invece solo uno scarto che di solito non serve a nulla {{c:lefteri:88}}.'
  ],
  dubbi: [
    'Il Lefteri stima che, se un terzo dei 19 milioni di tonnellate di arance brasiliane va all’industria, gli scarti sono «95,000,000,000 tonnes» (p. 88): il numero è impossibile, perché supera la produzione stessa. Non è riportato.',
    'Il Del Curto non parla di buccia d’arancia: la sua colonna è n.d.'
  ],
  famiglia: famPiante
}));

// ---------- PLA ----------
scrivi(scheda({
  slug: 'pla', nome: 'Acido polilattico', sigla: 'PLA', nomeOriginale: 'PLA (Polylactic Acid)',
  sintesi: 'Una delle prime e più diffuse plastiche “verdi”: dall’amido di mais o canna, trasparente, rigida e compostabile, ma poco durevole e ancora più cara delle plastiche da petrolio {{c:lefteri:90}} {{c:lefteri:91}}.',
  inBreve: [
    'Con le nanotecnologie, i materiali intelligenti e i compositi, le plastiche verdi sono tra le famiglie di materiali che crescono più in fretta. Ci sono plastiche che esibiscono le loro credenziali di riciclo, come quelle della britannica Smile Plastics, tra le prime al mondo a produrre lastre da vasetti di yogurt, stivali di gomma e cover di telefoni; e anche i grandi gruppi petrolchimici esplorano fonti rinnovabili {{c:lefteri:90}}.',
    'Uno dei primi e più popolari ingredienti delle plastiche verdi è l’acido polilattico. Si basa sull’estrazione del carbonio dalle piante, che a loro volta lo hanno tolto all’aria con la fotosintesi: il carbonio è conservato negli amidi, che si scompongono in zuccheri vegetali {{c:lefteri:90}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si rinnova ogni anno, ha poco odore, è compostabile, trasparente e rigido, con una buona finitura superficiale; è poco durevole {{c:lefteri:91}}.',
    'Mais, {{l:canna-zucchero|canna da zucchero}} o altre piante ricche di amido si macinano e se ne separa l’amido, da cui si ottiene destrosio grezzo; con una fermentazione simile a quella del vino e della birra, il destrosio diventa acido lattico {{c:lefteri:90}}.',
    'Si lavora con le tecniche standard della plastica: estrusione di espansi, stampaggio a iniezione, termoformatura e calandratura {{c:lefteri:90}}. Si può modificare per farne fibre, espansi, emulsioni e intermedi chimici {{c:lefteri:91}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dall’amido al PLA',
    didascalia: 'Come si passa da una pianta ricca di amido all’acido polilattico {{c:lefteri:90}}.',
    passi: [
      { titolo: 'Mais o canna da zucchero', testo: 'il carbonio viene dalla fotosintesi' },
      { titolo: 'Macinazione', testo: 'si separa l’amido' },
      { titolo: 'Destrosio grezzo' },
      { titolo: 'Fermentazione', testo: 'come per il vino e la birra' },
      { titolo: 'Acido lattico e PLA' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('buona rigidità', '', L(91)), ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('poco durevole; compostabile', '', L(91)), ND),
    riga('ottiche', v('buona trasparenza; buona finitura superficiale', '', L(91)), ND),
    riga('costo', v('non ancora competitivo con le plastiche da petrolio', '', L(91)), ND)
  ],
  pro: [
    'Si produce in molti modi {{c:lefteri:90}}.',
    'È trasparente {{c:lefteri:90}}.',
    'È rigido {{c:lefteri:90}}.',
    'È compostabile {{c:lefteri:90}}.'
  ],
  contro: [
    'Costa più delle plastiche da petrolio {{c:lefteri:90}}.',
    'È poco durevole {{c:lefteri:90}}.'
  ],
  applicazioni: [
    'Carte di credito, bottiglie d’acqua soffiate, gusci di prodotti elettronici, emulsioni all’acqua, abbigliamento, piastrelle di moquette, film rigidi e flessibili per contenitori termoformati di cibi e bevande {{c:lefteri:91}}. L’immagine della fonte mostra cuffie in bioplastica di Michael Young {{c:lefteri:90}}.',
    'Pressato con fogli di carta, il PLA fonde e li lega in pezzi molto resistenti {{c:lefteri:56}}; è adatto al contatto con gli alimenti {{c:lefteri:57}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'termoformatura', gemello: 'termoformatura' },
    { nome: 'estrusione di espansi' },
    { nome: 'calandratura' },
    { nome: 'soffiaggio di bottiglie', gemello: 'soffiaggio' }
  ], fonte: '{{c:lefteri:90}} {{c:lefteri:91}}' },
  provenienza: [
    '**Provenienza.** Si ricava da patate, mais e canna da zucchero; si trova facilmente da molti fornitori, con molti nomi commerciali {{c:lefteri:91}}.',
    '**Costo.** La fonte non dà un prezzo al kg: queste plastiche non sono ancora competitive con quelle da petrolio {{c:lefteri:91}}.',
    '**Sostenibilità.** I PLA sono biodegradabili e compostabili; rispetto a plastiche tradizionali come {{l:pet|PET}} e {{l:ps|PS}} rilasciano il 60% in meno di gas serra e usano il 50% in meno di energia non rinnovabile. Il problema principale di questa prima generazione di bioplastiche è l’uso di colture alimentari e di terreno come materia prima {{c:lefteri:90}}.'
  ],
  dubbi: ['Il Del Curto tratta il PLA solo nel capitolo 17, escluso dal progetto: la sua colonna è n.d.'],
  famiglia: famPiante
}));

// ---------- OLIO DI RICINO ----------
scrivi(scheda({
  slug: 'olio-ricino', nome: 'Olio di ricino', sigla: '', nomeOriginale: 'Castor Oil',
  sintesi: 'Dall’olio dei semi di ricino una poliammide rinnovabile, tenace e trasparente, con le proprietà del nylon {{c:lefteri:92}} {{c:lefteri:93}}.',
  inBreve: [
    'Quando la plastica smette di essere plastica? Lo stratega del design sostenibile Ezio Manzini paragona il tentativo di definire materiali in rapida evoluzione a scattare una foto di famiglia mentre tutti si muovono. Se la plastica può nascere dall’amido, dalle piume di pollo e ora dall’olio di ricino, fin dove regge la definizione di plastica come derivato del petrolio? {{c:lefteri:92}}',
    'L’olio di ricino, che nell’immaginario è un lassativo, è un liquido viscoso estratto dai semi della pianta ed è tra gli oli vegetali più usati. Fino a poco fa le bioplastiche erano associate a oggetti fragili e usa e getta, ma hanno fatto molta strada: gli occhiali da sole dell’immagine usano Rilsan® Clear Renew di Arkema, una plastica di qualità ottica fatta di olio di ricino, con le proprietà del nylon: tenace e resistente agli urti {{c:lefteri:92}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È tenace, molto resistente, ha basso attrito e resiste bene all’usura e allo strappo; la pianta resiste alla siccità ed è facile da coltivare. Esistono gradi trasparenti; la resistenza agli agenti chimici è limitata {{c:lefteri:93}}.',
    'Questa {{l:pa|poliammide}} rinnovabile, cioè un nylon, si lavora facilmente con le tecniche dei termoplastici: stampaggio a iniezione, soffiaggio, stampaggio rotazionale ed estrusione. Si può caricare con molti riempitivi, come il vetro e vari coloranti, e si estrude anche in una fibra tenace per i tessuti {{c:lefteri:92}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'Dall’olio alla plastica',
    didascalia: 'Il primo riquadro elenca le lavorazioni della poliammide da olio di ricino, il secondo gli altri usi dell’olio {{c:lefteri:92}} {{c:lefteri:93}}.',
    gruppi: [
      { titolo: 'La poliammide si lavora per', evidenzia: true, voci: ['stampaggio a iniezione', 'soffiaggio', 'stampaggio rotazionale', 'estrusione', 'fibre tessili'] },
      { titolo: 'L’olio serve anche per', voci: ['lassativo e usi curativi', 'lubrificanti', 'cosmetici e saponi', 'biodiesel senza calore'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('alta', '', L(93)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenace; resistente agli urti', '', L('92-93')), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste all’usura e allo strappo; poco agli agenti chimici', '', L(93)), ND),
    riga('ottiche', v('esistono gradi trasparenti, di qualità ottica', '', L('92-93')), ND),
    riga('costo', v('più caro di oli di semi come girasole e colza', '', L(93)), ND)
  ],
  pro: [
    'Si produce in molti modi {{c:lefteri:92}}.',
    'È resistente {{c:lefteri:92}}.',
    'Resiste bene all’usura e allo strappo {{c:lefteri:92}}.',
    'Ha basso attrito {{c:lefteri:92}}.'
  ],
  contro: [
    'Coltivarlo e lavorarlo può essere pericoloso per l’ambiente {{c:lefteri:92}}.',
    'Resiste poco agli agenti chimici {{c:lefteri:92}}.'
  ],
  applicazioni: [
    'Oltre all’uso come lassativo e ad altri usi curativi, l’olio di ricino ha più di 700 derivati, dai lubrificanti ai cosmetici per i saponi, e ora alimenta l’industria della plastica. Come molte poliammidi, questa versione rinnovabile serve soprattutto in ingegneria e negli usi impegnativi, che chiedono proprietà meccaniche superiori a quelle delle plastiche di largo consumo {{c:lefteri:93}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'stampaggio rotazionale', gemello: 'stampaggio-rotazionale' },
    { nome: 'estrusione di fibre', gemello: 'tessitura' }
  ], fonte: '{{c:lefteri:92}}' },
  provenienza: [
    '**Provenienza.** Oltre che come pianta ornamentale, il ricino è comune nei climi tropicali, come in Brasile e in India {{c:lefteri:93}}.',
    '**Costo.** La fonte non dà un prezzo al kg: l’olio di ricino costa più di oli di semi simili come quelli di girasole e di colza {{c:lefteri:93}}.',
    '**Sostenibilità.** L’ampio uso dell’olio contrasta con la tossicità della pianta, che contiene alcaloidi, glicosidi, resine e oli volatili, pericolosi per chi la coltiva; alcune città e stati degli Stati Uniti cercano di vietarne l’uso ornamentale. Dalla pianta si ricava anche la ricina, un veleno usato per armi chimiche e biologiche. Come biocarburante è insolito: diventa biodiesel senza bisogno di calore, quindi con meno energia {{c:lefteri:92}}.'
  ],
  dubbi: ['Il Del Curto non parla di olio di ricino: la sua colonna è n.d. Le proprietà della tabella sono quelle della poliammide Rilsan® Clear Renew ricavata dall’olio, non dell’olio stesso.'],
  famiglia: famPiante
}));

// ---------- LATTICE ----------
scrivi(scheda({
  slug: 'lattice', nome: 'Lattice', sigla: '', nomeOriginale: 'Latex', gruppoRighe: 'polimeri',
  sintesi: 'La linfa lattiginosa dell’albero della gomma, base della gomma naturale: molto resiliente e resistente a trazione, si allunga fino al 700% {{c:lefteri:94}} {{c:lefteri:95}} {{c:delcurto:36}}.',
  inBreve: [
    'Molti usi degli alberi non riguardano mobili o strutture: la storia è piena di rimedi, unguenti e pozioni ricavati dalle piante. Il lattice è la linfa estratta dal succo lattiginoso di diverse piante da gomma, tra cui l’albero della gomma {{c:lefteri:94}}.',
    'Come per tutto ciò che cresce, le sue proprietà cambiano con l’albero da cui viene: luogo, età, clima e metodo d’incisione contano. Oltre a essere materia prima di molti prodotti, è la base commerciale della gomma naturale, da non confondere con le gomme sintetiche da petrolio, l’altro grande tipo di gomma {{c:lefteri:94}}.',
    'Il marchio britannico di calzature Terra Plana progetta tutto pensando all’ambiente: pochi componenti, pochissima colla, tela organica, tessuti di {{l:pa|poliammide}} da bottiglie riciclate e suole di lattice naturale ricostituito con lolla di riso {{c:lefteri:94}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si rinnova in fretta, ha resilienza e resistenza a trazione eccellenti e un’ottima adesione, come negli adesivi a contatto. Resiste poco agli agenti chimici e ai raggi UV, è antimicrobico, difficilmente provoca allergie e si decompone in discarica {{c:lefteri:95}}.',
    'La gomma naturale è un poliisoprene. Gli elastomeri hanno la Tg sotto la temperatura ambiente, un modulo dell’ordine del MPa e recuperano subito e del tutto la deformazione quando si toglie il carico {{c:delcurto:275}}. Per diventare elastici e stabili le loro catene vanno legate tra loro: è la {{t:vulcanizzazione|reazione con lo zolfo che lega tra loro le catene della gomma}}, in cui il polimero si scalda con lo zolfo e si formano ponti tra catene diverse {{c:delcurto:277}}.',
    'La gomma naturale si può formare in molti modi: si applica liquida su uno stampo per immersione, come per i preservativi, si cola in pezzi pieni in uno stampo e si espande {{c:lefteri:94}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto si allunga prima di rompersi', unita: '%',
      didascalia: 'Allungamento a rottura della gomma naturale e di altri materiali rappresentativi {{c:delcurto:36}}.',
      voci: [
        voce('Gomma naturale', v('700', '%', D(36)), { evidenzia: true }),
        voce('Polietilene', v('600', '%', D(36))),
        voce('Policarbonato', v('110', '%', D(36))),
        voce('Rame', v('40', '%', D(36))),
        voce('Acciaio', v('30', '%', D(36))),
        voce('Legno massello', v('2', '%', D(36))),
        voce('Vetro', v('0,05', '%', D(36)))
      ] },
    { id: 'scalaTemperature', titolo: 'La gomma naturale sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg {{c:delcurto:278}} e massima temperatura d’impiego secondo la tabella dei dodici materiali, 85 °C {{c:delcurto:46}}; la tabella degli elastomeri dà 100 °C {{c:delcurto:278}}. Sotto la Tg la gomma diventa vetrosa e rigida, quindi la Tg limita dal basso il campo d’impiego {{c:delcurto:276}}.' }
  ],
  proprieta: [
    riga('densita', ND, v('0,9', 'kg/dm³', D(30), 'gomma naturale')),
    riga('modulo', ND, v('0,002', 'GPa', D(36), 'gomma naturale')),
    riga('resistenza', v('eccellente resistenza a trazione', '', L(95)), v('25', 'MPa', D(36), 'gomma naturale')),
    riga('allungamento', v('eccellente resilienza', '', L(95)), v('700', '%', D(36), 'gomma naturale')),
    riga('tenacita', v('resistente e resiliente', '', L(94)), v('0,2', 'MPa·√m', D(36), 'gomma naturale')),
    riga('tmax', ND, [v('85', '°C', D(46), 'gomma naturale, Tab. 3.6'), v('100', '°C', D(278), 'poliisoprene naturale o sintetico, Tab. 13.3')]),
    riga('conducibilita-termica', ND, v('buon isolante', '', D(44))),
    riga('durabilita', v('si decompone in discarica', '', L(95)), v('buona', '', D(46))),
    riga('ottiche', ND, v('traslucida', '', D(46))),
    riga('costo', v('prezzo molto variabile', '', L(95)), [v('0,90', '€/kg', D(32), 'gomma naturale, Tab. 3.3'), v('1,10', '€/kg', D(278), 'poliisoprene, Tab. 13.3')]),
    riga('tg', ND, v('−70', '°C', D(278))),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('bassa', '', L(95)), v('scarsa agli idrocarburi, discreta ai solventi', '', D(278))),
    riga('resistenza-uv', v('bassa', '', L(95)), v('discreta ai raggi UV, scarsa a ossigeno e ozono', '', D(278)))
  ],
  noteProprieta: ['La terza colonna riporta i valori della gomma naturale e del poliisoprene, il polimero di cui è fatta. Dove due tabelle dello stesso libro danno valori diversi compaiono entrambi {{c:delcurto:46}} {{c:delcurto:278}}.'],
  pro: [
    'Ha un’ottima adesione a contatto {{c:lefteri:94}}.',
    'È versatile {{c:lefteri:94}}.',
    'È resistente e resiliente {{c:lefteri:94}}.',
    'Provoca poche allergie {{c:lefteri:94}}.',
    'È rinnovabile {{c:lefteri:94}}.'
  ],
  contro: [
    'Resiste poco agli agenti chimici e ai raggi UV {{c:lefteri:94}}.'
  ],
  applicazioni: [
    'Tra i primi usi della gomma naturale ci sono le gomme da cancellare. Espansa serve per materassi e imbottiture; fa da legante con varie fibre per tappeti e altri materiali ammortizzanti. Il lattice dell’albero di jelutong si usa per la gomma da masticare. Formata per immersione dà preservativi, palloncini e guanti chirurgici; la colla Copydex è lattice sciolto in acqua. Il mercato principale è il trasporto: pneumatici e prodotti collegati assorbono da soli più del 50% del consumo {{c:lefteri:95}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio per immersione', gemello: 'stampaggio-immersione' },
    { nome: 'colata in stampo', gemello: 'colata-sottovuoto' },
    { nome: 'espansione' },
    { nome: 'vulcanizzazione' }
  ], fonte: '{{c:lefteri:94}} {{c:delcurto:277}}' },
  provenienza: [
    '**Provenienza.** La gomma naturale si ricava quasi solo da Hevea brasiliensis, un albero alto originario dei paesi tropicali e subtropicali. L’Asia è di gran lunga il primo produttore; anche la Malesia produce molto {{c:lefteri:95}}.',
    '**Costo.** La gomma naturale costa 0,90 €/kg secondo una tabella e 1,10 €/kg secondo un’altra dello stesso libro {{cv:delcurto:32}} {{cv:delcurto:278}}. Il prezzo cambia molto nel tempo {{c:lefteri:95}}.',
    '**Sostenibilità.** È un termoindurente e non si può rifondere, ma il lattice e quasi tutte le gomme si riciclano: i prodotti si macinano in briciole e granuli che fanno da riempitivo in altri prodotti. L’albero impiega da cinque a dieci anni per arrivare alla maturità, quando si può incidere; la linfa raccolta contiene dal 20 al 50% di gomma vera e propria {{c:lefteri:94}}.'
  ],
  dubbi: [
    'Il Lefteri dà prezzi della gomma per il 2009 e il 2011, al chilo e alla tonnellata (p. 95): come nella pagina dei materiali vegetali non sono riportati, perché datati.',
    'La Tab. 13.3 del Del Curto riguarda il poliisoprene «naturale/sintetico» (p. 278), non solo la gomma naturale: i suoi valori sono segnati come tali. Ho controllato la tabella sull’immagine della pagina.',
    'Il Lefteri (p. 94) scrive che dallo sciroppo d’acero si ricava l’olio di ricino: la frase è chiaramente sbagliata e non è riportata.'
  ],
  famiglia: famPiante
}));
