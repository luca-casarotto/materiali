// Gruppo 5b: gres, terracotta, cemento (Lefteri pp. 208–213; Del Curto cap. 10).
'use strict';
const { scrivi, L, D, v, ND, riga, voce, scheda, sostCeramici, schemaCottura } = require('./gruppo5-comuni');

// ---------- GRES ----------
scrivi(scheda({
  slug: 'gres', nome: 'Gres', sigla: '', nomeOriginale: 'Stoneware',
  sintesi: 'Una ceramica vetrosa dall’aspetto di pietra: dura, impermeabile anche senza smalto, economica e resistente all’usura {{c:lefteri:208}}.',
  inBreve: [
    'I primi esempi risalgono alla dinastia Shang, in Cina, due millenni prima di Cristo. Il nome inglese, stoneware, cioè “oggetti di pietra”, dice bene il carattere di questa ceramica ruvida {{c:lefteri:208}}.',
    'Come {{l:porcellana|porcellana}} e {{l:bone-china|bone china}} non è porosa, è dura e resiste all’acqua. A differenza della {{l:terraglia|terraglia}} è una ceramica vetrosa: contiene vetro e può contenere liquidi senza smalto, anche se stoviglie e oggetti decorativi spesso si smaltano per una finitura più bella {{c:lefteri:208}}.',
    'Si scheggia meno della terraglia ed è più opaca della porcellana. Di solito è grigia o marrone per le impurità dell’argilla; Wedgwood ne usa una variante, il Jasperware, riconoscibile dalla superficie ruvida azzurro pallido {{c:lefteri:208}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ne esistono vari tipi: il gres tradizionale, denso ed economico, fatto con argille secondarie, e il gres chimico, fatto con materie prime più pure, con cui si costruiscono grandi recipienti per liquidi molto corrosivi come gli acidi {{c:lefteri:208}}.',
    'Non è facile da lavorare come un’argilla, ma in cottura è più stabile; cuoce a 1183 °C {{c:lefteri:209}}.'
  ] },
  schemi: [ schemaCottura('gres', 'A che temperatura cuoce il gres') ],
  proprieta: [
    riga('densita', v('denso; non poroso', '', L('208-209')), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('molto duro', '', L(208)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('si scheggia meno della terraglia', '', L(208)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('buona resistenza elettrica', '', L(209)), ND),
    riga('durabilita', v('vetroso, quindi resiste all’acqua; buona resistenza ad abrasione e usura', '', L(209)), ND),
    riga('ottiche', v('opaco, di solito grigio o marrone', '', L(208)), ND),
    riga('costo', v('varia con la qualità, in genere economico', '', L(209)), ND)
  ],
  pro: [
    'È molto duro {{c:lefteri:208}}.',
    'Resiste all’acqua {{c:lefteri:208}}.',
    'Costa poco {{c:lefteri:208}}.',
    'Ha una buona resistenza elettrica e all’usura {{c:lefteri:208}}.'
  ],
  contro: [
    'Non è riciclabile {{c:lefteri:208}}.',
    'Produrlo richiede molta energia {{c:lefteri:208}}.'
  ],
  applicazioni: [
    'Essendo duro e vetrificato, si usa per stoviglie impermeabili anche senza smalto. Molto vetrificato, isola bene e lascia passare poca acqua, e per questo si usa anche nei prodotti chimici ed elettrici {{c:lefteri:209}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'tornitura', gemello: 'tornitura-argilla' },
    { nome: 'estrusione' },
    { nome: 'calibratura (jiggering e jollying)' },
    { nome: 'pressatura', gemello: 'pressatura-ceramica' }
  ], fonte: '{{c:lefteri:208}}' },
  provenienza: [
    '**Provenienza.** È largamente disponibile {{c:lefteri:209}}.',
    '**Costo.** La fonte non dà un prezzo al kg: varia con la qualità, ma in genere è economico {{c:lefteri:209}}.',
    sostCeramici(209)
  ],
  dubbi: ['Il Del Curto non nomina il gres: la sua colonna è n.d.'],
  famiglia: 'Ceramici tradizionali, ceramiche vetrose {{c:lefteri:208}}.'
}));

// ---------- TERRACOTTA ----------
scrivi(scheda({
  slug: 'terracotta', nome: 'Terracotta', sigla: '', nomeOriginale: 'Terracotta',
  sintesi: 'Argilla cotta e non smaltata, porosa ed economica: lascia evaporare l’acqua attraverso le pareti, e per questo è perfetta per vasi e brocche {{c:lefteri:210}}.',
  inBreve: [
    'Si usa fin dai tempi più antichi: l’esercito di terracotta cinese risale al 210–209 a.C. È una delle forme più semplici di ceramica a base di argilla, quella dei vasi da fiori, ma dietro la sua grana color biscotto c’è un fenomeno che pochi conoscono {{c:lefteri:210}}.',
    'Il nome viene dall’italiano “terra cotta”: è argilla semicotta e non smaltata, dalla grana asciutta, rossa e cremosa, ottenuta lavando l’argilla e aggiungendo solo la sabbia più fine. Oltre alla rossa, la più comune, esiste gialla e perfino bianco latte, a seconda di dove si estrae {{c:lefteri:210}}.',
    'Grazie ai pori, l’acqua passa attraverso la parete ed evapora in superficie. Insieme al basso costo è ciò che la rende ottima per i vasi: le piante drenano meglio e la terra resta umida. Lo stesso effetto tiene fresca l’acqua nelle brocche tradizionali dei paesi caldi, idea ripresa in una caraffa contemporanea che unisce la terracotta a un piede in {{l:silicone|silicone}} {{c:lefteri:210}}.'
  ],
  struttura: { titolo: 'Mattoni e tegole', paragrafi: [
    'La terracotta si usa per tegole e mattoni forati perché resiste al gelo {{c:lefteri:211}}. Mattoni, tegole e tubi di scarico sono prodotti strutturali a base di argilla: coprono almeno il 50% del mercato dei ceramici e il loro colore, dal marrone chiaro al rosso fino al nero, viene dalle impurezze, soprattutto ossidi di ferro {{c:delcurto:182}}.',
    'Rispetto alle ceramiche bianche si usano particelle più grandi e si cuoce a temperature più basse, di solito 1050–1100 °C: le particelle di quarzo restano com’erano, mentre l’argilla fonde in parte e forma il vetro che le lega {{c:delcurto:182}}.',
    'La cottura decide la qualità: i pezzi poco cotti resistono poco a compressione e al gelo, quelli troppo cotti hanno troppo vetro e diventano resistenti ma fragili, sensibili agli urti e agli {{t:shock termici|sbalzi rapidi di temperatura: in un pezzo raffreddato in fretta la superficie si contrae prima dell’interno, e possono aprirsi fessure}} {{c:delcurto:183}}.'
  ] },
  schemi: [ schemaCottura('terracotta', 'A che temperatura cuociono mattoni e tegole') ],
  proprieta: [
    riga('densita', v('bassa; porosa', '', L(211)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, v('bassa a compressione se poco cotta', '', D(183), { nota: 'per i prodotti strutturali a base di argilla' })),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, v('fragile se troppo cotta', '', D(183), { nota: 'per i prodotti strutturali a base di argilla' })),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste al gelo', '', L(211)), v('resiste poco al gelo se poco cotta', '', D(183), { nota: 'per i prodotti strutturali a base di argilla' })),
    riga('ottiche', v('opaca, di solito rossa; anche gialla o bianco latte', '', L(210)), v('dal marrone chiaro al rosso e al nero', '', D(182), { nota: 'per i prodotti strutturali a base di argilla' })),
    riga('costo', v('relativamente economica', '', L(211)), ND)
  ],
  pro: [
    'Si lavora in molti modi {{c:lefteri:210}}.',
    'Costa poco {{c:lefteri:210}}.',
    'Lascia passare e evaporare l’acqua {{c:lefteri:210}}.'
  ],
  contro: [
    'Non è riciclabile {{c:lefteri:210}}.',
    'Produrla richiede energia, anche se meno di molti altri ceramici {{c:lefteri:210}}.'
  ],
  applicazioni: [
    'In India il tè chai si serviva ai passeggeri dei treni in tazze di terracotta, gettate dal finestrino dopo l’uso. Sfruttando le qualità acustiche della ceramica la si usa negli altoparlanti; più in generale per tegole, vasi da esterno e mattoni forati, perché resiste al gelo, e nei porta bottiglie che, bagnati, raffreddano il vino {{c:lefteri:211}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'tornitura al tornio da vasaio', gemello: 'tornitura-argilla' },
    { nome: 'calibratura (jiggering e jollying)' }
  ], fonte: '{{c:lefteri:210}}' },
  provenienza: [
    '**Provenienza.** È un’argilla largamente disponibile, in molte parti del mondo {{c:lefteri:211}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economica {{c:lefteri:211}}.',
    '**Sostenibilità.** Come gli altri ceramici è inerte e non si rifonde, ma frantumata diventa riempitivo e ghiaia. Cuocendo a temperatura relativamente bassa e senza smalto, richiede meno energia di molti altri ceramici {{c:lefteri:210}}.'
  ],
  dubbi: ['Nella colonna Del Curto i valori sono dei prodotti strutturali a base di argilla (mattoni, tegole, tubi; pp. 182–183), segnati come tali: il Del Curto nomina la terracotta solo in elenchi (p. 30) e a p. 179, nel §8.4.2 escluso.'],
  famiglia: 'Ceramici tradizionali, a base di argilla {{c:lefteri:210}}.'
}));

// ---------- CEMENTO ----------
scrivi(scheda({
  slug: 'cemento', nome: 'Cemento', sigla: '', nomeOriginale: 'Cement',
  sintesi: 'Il legante del calcestruzzo, il materiale più usato nelle costruzioni: con l’acqua fa presa e diventa pietra, e oggi entra anche nel design di oggetti {{c:lefteri:212}} {{c:delcurto:217}}.',
  inBreve: [
    'Nel 2002 una mostra al Royal Institute of British Architects raccontava l’ascesa del calcestruzzo “dall’utilità al lusso”: in cento anni ha cambiato il nostro ambiente e continua a ridefinire funzioni e significati {{c:lefteri:212}}.',
    'Il cemento è l’ingrediente principale del calcestruzzo, il suo impiego maggiore. È una miscela di calcare, argilla e scisto: con l’acqua la polvere fa presa e si può gettare in stampo. Troppa acqua lo rende meno duro, troppo poca impedisce alla reazione di completarsi. Il più comune nelle costruzioni è il cemento Portland, che indurito diventa simile alla pietra {{c:lefteri:212}}.',
    'Designer come Alexa Lixfeld lo hanno portato sulla tavola; Nicolas le Moigne, con il produttore di fibrocemento Eternit, ha ricavato sgabelli da materiale grezzo di recupero {{c:lefteri:212}}.'
  ],
  struttura: { titolo: 'Legante, malta, calcestruzzo', paragrafi: [
    'È un {{t:legante idraulico|materiale inorganico in polvere che, impastato con acqua, fa presa e indurisce anche sott’acqua e poi mantiene resistenza e stabilità}}: impastato con acqua indurisce e resta resistente anche sott’acqua. Si ottiene macinando il {{t:clinker|prodotto della cottura in forno di una miscela di argilla e calcare, da cui si ricava per macinazione il cemento Portland}}, cotto in forno rotante a 1400–1650 °C; almeno il 66% sono silicati di calcio, e piccole aggiunte di gesso regolano i tempi di presa {{c:delcurto:214}} {{c:delcurto:215}}.',
    'La sigla CEM, seguita dal tipo e da un numero, 32,5, 42,5 o 52,5, indica la classe di resistenza a compressione in MPa a 28 giorni: a quella data si sono sviluppate di norma il 90% delle proprietà meccaniche {{c:delcurto:215}} {{c:delcurto:216}}.',
    'Raramente si usa da solo: con aggregati fini sotto i 5 mm forma la malta, con aggregati fino a 10 cm il calcestruzzo. Gli aggregati costano poco e soprattutto limitano il ritiro della pasta {{c:delcurto:216}} {{c:delcurto:217}}.',
    'Come la maggior parte dei ceramici il calcestruzzo ha una resistenza meccanica 10–15 volte superiore a quella a trazione: per i carichi di flessione e trazione si arma con {{l:acciaio|acciaio}}. È alcalino, pH 13, e così protegge dalla corrosione le barre d’acciaio annegate al suo interno {{c:delcurto:218}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanto cemento c’è nel calcestruzzo', unita: '% del calcestruzzo',
      didascalia: 'Composizione tipica del calcestruzzo: il cemento Portland ne è solo una piccola parte {{c:delcurto:217}}. Le barre arrivano al valore più alto dell’intervallo.',
      voci: [
        voce('Aggregato grossolano', v('31–50', '%', D(217))),
        voce('Aggregato fine', v('24–30', '%', D(217))),
        voce('Acqua', v('14–21', '%', D(217))),
        voce('Cemento Portland', v('7–15', '%', D(217)), { evidenzia: true })
      ] },
    { id: 'confronto', titolo: 'Fino a che temperatura resiste', unita: '°C',
      didascalia: 'Temperatura sopportata dal cemento Portland e dal Ciment Fondu®, un cemento più pregiato {{c:lefteri:213}}.',
      voci: [
        voce('Ciment Fondu®', v('2000', '°C', L(213))),
        voce('Cemento Portland', v('500', '°C', L(213)), { evidenzia: true })
      ] }
  ],
  proprieta: [
    riga('densita', ND, v('2,5', 'g/cm³', D(30), { nota: 'calcestruzzo' })),
    riga('modulo', ND, v('20', 'GPa', D(36), { nota: 'calcestruzzo' })),
    riga('resistenza', v('eccezionale a compressione', '', L(213)), v('2', 'MPa', D(36), { nota: 'calcestruzzo, a compressione' }),
      'Il cemento si classifica per resistenza a compressione dopo 28 giorni: classi 32,5, 42,5 e 52,5 MPa {{c:delcurto:215}}.'),
    riga('allungamento', ND, v('0', '%', D(36), { nota: 'calcestruzzo' })),
    riga('tenacita', ND, v('0,4', 'MPa·m½', D(36), { nota: 'calcestruzzo' })),
    riga('tmax', v('500', '°C', L(213), { nota: 'cemento Portland' }), v('490', '°C', D(46), { nota: 'calcestruzzo' })),
    riga('conducibilita-termica', ND, v('scarso isolante termico ed elettrico', '', D(44), { nota: 'calcestruzzo' })),
    riga('durabilita', ND, v('buona', '', D(46), { nota: 'calcestruzzo' })),
    riga('ottiche', v('il colore si cambia facilmente', '', L(213)), v('opaco', '', D(46), { nota: 'calcestruzzo' })),
    riga('costo', v('relativamente basso, ma alti costi di produzione', '', L(213)), v('0,05', '€/kg', D(32), { nota: 'calcestruzzo' }))
  ],
  noteProprieta: [
    'Nella terza colonna quasi tutti i valori sono del calcestruzzo, uno dei dodici materiali rappresentativi delle tabelle di confronto, e non del cemento da solo {{c:delcurto:30}} {{c:delcurto:36}}.'
  ],
  pro: [
    'Ha una resistenza a compressione straordinaria {{c:lefteri:212}}.',
    'Si getta facilmente {{c:lefteri:212}}.',
    'Permette molti colori ed effetti {{c:lefteri:212}}.',
    'È riciclabile {{c:lefteri:212}}.'
  ],
  contro: [
    'Produrlo richiede molta energia {{c:lefteri:212}}.',
    'Pone problemi ambientali {{c:lefteri:212}}.',
    'Ha alti costi di produzione {{c:lefteri:212}}.'
  ],
  applicazioni: [
    'L’uso principale è il calcestruzzo, fatto di cemento, sabbia e un aggregato inerte, di solito piccole pietre, e destinato soprattutto all’edilizia. Artisti e designer ne hanno trovato nuovi usi: gioielli, mobili, piani di cucina e stoviglie. Serve anche per le stuccature {{c:lefteri:213}}.',
    'Il calcestruzzo è il materiale più usato nelle costruzioni {{c:delcurto:217}}. Con il biossido di titanio diventa fotocatalitico e autopulente, come nella chiesa Dives in Misericordia a Roma {{c:delcurto:219}}; esistono calcestruzzi traslucidi con fibre ottiche e calcestruzzi ultraperformanti, usati anche per mobili {{c:delcurto:220}} {{c:delcurto:222}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'getto in stampo' }
  ], fonte: '{{c:lefteri:212}}' },
  provenienza: [
    '**Provenienza.** Dopo l’acqua, il cemento è il prodotto più usato del pianeta; la Cina ne produce la metà {{c:lefteri:213}}. Tra i derivati: il Portland bianco e grigio; il Ciment Fondu®, più resistente, adatto a forme complesse e disponibile in colori ricchi; l’Eternit, un fibrocemento riciclabile al 100% {{c:lefteri:213}}.',
    '**Costo.** La fonte non dà un prezzo al kg: il materiale costa relativamente poco, ma produrlo è caro {{c:lefteri:213}}. Il calcestruzzo costa 0,05 €/kg, cioè 0,12 €/dm³, ed è tra i materiali più economici {{c:delcurto:31}} {{c:delcurto:32}}.',
    '**Sostenibilità.** Il cemento è considerato uno dei grandi ostacoli verso un’economia a basse emissioni: i forni bruciano molto carbone e l’estrazione del calcare libera anidride carbonica, stimata in 5 miliardi di tonnellate l’anno entro il 2050. Sempre più aziende riciclano il calcestruzzo come macerie; contiene {{l:cromo|cromo}}, che lo rende irritante per la pelle {{c:lefteri:212}}.'
  ],
  dubbi: [
    'Le tabelle del Del Curto (pp. 30–46) danno valori del calcestruzzo, non del cemento: nella scheda sono tutti segnati «calcestruzzo». I 500 °C del Portland (Lefteri p. 213) e i 490 °C del calcestruzzo (Del Curto p. 46) riguardano materiali diversi e non sono trattati come conflitto.',
    'A p. 36 del Del Curto il calcestruzzo ha resistenza «2*», e l’asterisco rimanda a «A compressione» (verificato sull’immagine della pagina). Il valore è riportato com’è, ma è molto più basso delle classi di resistenza a compressione del cemento a p. 215 (32,5–52,5 MPa).',
    'Del Curto p. 218: «la resistenza meccanica del calcestruzzo è superiore di 10-15 volte la resistenza a trazione» (verificato sull’immagine): la fonte non dice quale resistenza; nella scheda è riportato con le stesse parole.'
  ],
  famiglia: 'Ceramici tradizionali; in un’altra classificazione è un legante idraulico, trattato con malte e calcestruzzi {{c:delcurto:209}} {{c:delcurto:214}}.'
}));
