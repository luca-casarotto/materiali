// Gruppo 9b: polimeri tecnici (Lefteri pp. 122–131).
// Uso: node strumenti/genera-gruppo9b.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda } = require('./gruppo6-comuni');

const DUBBIO_TAB153 = 'La Tab. 15.3 del Del Curto (p. 321) dà 100–180 °C come massima temperatura di utilizzo dell’intero gruppo «PA, PP, PBT, PET, PC, POM», più bassa dei valori della Tab. 13.6 per alcuni di essi: in tabella si usano i valori del singolo polimero.';

// ---------- PCL ----------
scrivi(scheda({
  slug: 'pcl', nome: 'Policaprolattone', sigla: 'PCL', nomeOriginale: 'PCL (Polycaprolactones)', gruppoRighe: 'polimeri',
  sintesi: 'Una plastica che fonde in una tazza d’acqua calda e si modella a mano come la plastilina; poi si lavora a macchina, ed è biodegradabile {{c:lefteri:122}}.',
  inBreve: [
    'I policaprolattoni smentiscono molti luoghi comuni sulle plastiche: che servano calore e pressione alti per formarle, stampi d’{{l:acciaio|acciaio}} costosi, che non siano biodegradabili e che non vadano d’accordo con il corpo umano. Sono plastiche più sensoriali e giocose, grazie a una temperatura di fusione molto più bassa delle altre: hanno un carattere più vicino a un pezzo di plastilina che a un materiale da produzione di massa {{c:lefteri:122}}.',
    'Fondono tra 58 e 60 °C: in una tazza d’acqua calda del bollitore diventano una pasta morbida e gommosa che si tira, si allunga e si modella. Tornati a temperatura ambiente si lavorano a macchina, si forano e si tagliano, finché non si rimettono in acqua calda per fonderli di nuovo. Così hanno trovato posto sia in classe sia in fabbrica: un modo di formare a mano più vicino alla cucina che alla produzione di massa {{c:lefteri:122}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si trova in granuli o in polvere e si lavora con i normali metodi dei termoplastici: stampaggio a iniezione, estrusione e calandratura per i film. Serve anche come adesivo {{c:lefteri:122}}.',
    'La bassa temperatura di fusione permette di formarlo a mano dopo aver sciolto i granuli in acqua bollente, e di fare pareti spesse e piene, difficili da ottenere con lo stampaggio a iniezione. Indurito a temperatura ambiente, si lavora con i normali utensili da taglio {{c:lefteri:122}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Una plastica che si modella a mano',
    didascalia: 'Il ciclo del policaprolattone: si fonde in acqua calda, si forma a mano, si lavora da freddo e si può fondere di nuovo {{c:lefteri:122}}.',
    passi: [
      { titolo: 'Granuli in acqua calda', testo: 'fondono tra 58 e 60 °C' },
      { titolo: 'Pasta morbida', testo: 'si tira, si allunga, si modella a mano' },
      { titolo: 'Raffreddamento', testo: 'torna rigido a temperatura ambiente' },
      { titolo: 'Lavorazione', testo: 'si fora e si taglia a macchina' },
      { titolo: 'Di nuovo in acqua calda', testo: 'si fonde e si riforma' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('eccellente', '', L(123)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('fonde già in acqua calda', '', L(122)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona resistenza all’abrasione; biodegradabile', '', L(123)), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('4–5', '£/kg', L(123)), ND),
    riga('tg', ND, ND),
    riga('tm', v('58–60', '°C', L(122)), ND,
      'Ottimo per modelli e prototipi fatti a mano, ma non per oggetti che si scaldano {{c:lefteri:122-123}}.'),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, ND),
    riga('resistenza-uv', v('buona', '', L(123)), ND)
  ],
  pro: [
    'Si forma con grande facilità a bassa temperatura {{c:lefteri:122}}.',
    'È biodegradabile {{c:lefteri:122}}.',
    'È molto resistente {{c:lefteri:122}}.',
    'Non è tossico e aderisce facilmente ad altri materiali {{c:lefteri:123}}.',
    'È riciclabile {{c:lefteri:122}}.'
  ],
  contro: [
    'Deriva dal petrolio, quindi non da una fonte rinnovabile {{c:lefteri:122}}.'
  ],
  applicazioni: [
    'Unito al {{l:pet|PET}} nelle fibre delle cinture di sicurezza le rende più morbide e flessibili; in Corea si usa per i sacchi della spazzatura; come adesivo incolla suole, imballaggi laminati e tessuti. Poiché fonde a bassa temperatura e si forma facilmente, in medicina sostituisce il gesso per steccature e impronte dentali: un foglio ammorbidito si modella intorno all’osso rotto. Calandrato in film serve per imballaggi a contatto diretto con i cibi; si usa anche per prototipi, forme per la formatura sotto vuoto e stampi per colata {{c:lefteri:123}}. L’immagine della fonte mostra le sedie Amateur Masters di Jerszy Seymour {{c:lefteri:122}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'formatura a mano in acqua calda' },
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'calandratura di film' },
    { nome: 'lavorazione a macchina', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:122}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque; tra i nomi commerciali, InstaMorph®, ShapeLock®, PolyMorph®, Plastimake® e Protoplast® {{c:lefteri:123}}.',
    '**Costo.** Da 5,22 a 6,53 €/kg {{c:lefteri:123}}.',
    '**Sostenibilità.** Due vantaggi: fonde a bassa temperatura, quindi la lavorazione consuma poca energia, ed è biodegradabile {{c:lefteri:122}}.'
  ],
  dubbi: ['Il Del Curto non tratta il policaprolattone: la sua colonna è n.d.'],
  famiglia: 'Polimeri tecnici termoplastici a bassa temperatura di fusione {{c:lefteri:122}}.'
}));

// ---------- POM ----------
scrivi(scheda({
  slug: 'pom', nome: 'Poliossimetilene', sigla: 'POM', nomeOriginale: 'POM (Polyoxymethylene)', gruppoRighe: 'polimeri',
  sintesi: 'L’acetalica: resistente, tenace ed elastica, autolubrificante e stabile nelle dimensioni; è l’alternativa al nylon nelle parti in movimento e nelle clip che scattano {{c:lefteri:124}} {{c:delcurto:292}}.',
  inBreve: [
    'Il poliossimetilene ha un nome più semplice: acetalica. E a differenza di altre plastiche con il nome che finisce in “ene”, come {{l:ps|polistirene}}, {{l:pe|polietilene}} e {{l:pp|polipropilene}}, le acetaliche sono polimeri tecnici, con resistenza e tenacità superiori, tanto da essere considerate un’alternativa al nylon, che a sua volta sostituisce spesso i metalli {{c:lefteri:124}}.',
    'Proprio per resistenza e tenacità uno degli usi quotidiani più comuni sono le clip che scattano su borse e spallacci degli zaini. Questa elasticità permette di sostituire in parte il metallo in usi impegnativi e lo rende adatto ai plettri per chitarra. Per capirne la sensazione si può pensare alle piccole torce tascabili di plastica opaca, dalla superficie un po’ oleosa {{c:lefteri:124}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È un polimero semicristallino, noto anche come resina acetalica, con Tg di circa −70 °C e fusione a circa 175 °C. Resiste bene ai solventi organici ma è sensibile ad alcuni solventi inorganici e si degrada ai raggi ultravioletti. Come le poliammidi ha basso attrito e buona resistenza a usura e abrasione, ma assorbe poca acqua, lo 0,2% in aria al 50% di umidità, e quindi è più stabile nelle dimensioni {{c:delcurto:292}}.',
    'L’alta cristallinità gli dà un modulo elevato a temperatura ambiente, insieme a resistenza e tenacità elevate {{c:delcurto:293}}. Si lavora con le normali tecniche dei termoplastici {{c:lefteri:124}}.'
  ] },
  schemi: [ { id: 'scalaTemperature', titolo: 'Il POM sulla scala delle temperature',
    didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg e fusione {{c:delcurto:292}}, massima temperatura d’impiego {{c:delcurto:297}}.' } ],
  proprieta: [
    riga('densita', ND, v('1,42', 'g/cm³', D(292))),
    riga('modulo', v('rigidità eccellente', '', L(124)), v('3,2', 'GPa', D(297))),
    riga('resistenza', v('eccellente resistenza a flessione', '', L(124)), v('72', 'MPa', D(297))),
    riga('allungamento', v('si flette e torna in forma ripetutamente', '', L(125)), ND),
    riga('tenacita', v('tenace', '', L(124)), v('elevata', '', D(293))),
    riga('tmax', ND, v('155', '°C', D(297))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('autolubrificante', '', L(124)), v('buona resistenza a usura e abrasione; assorbe solo lo 0,2% d’acqua', '', D(292))),
    riga('ottiche', v('solo opaco; superficie cerosa', '', L(124)), ND),
    riga('costo', v('2,35', '£/kg', L(125)), v('circa 2,50', '€/kg', D('292,297'))),
    riga('tg', ND, v('circa −70', '°C', D(292))),
    riga('tm', ND, v('circa 175', '°C', D(292))),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, v('buona ai solventi organici; sensibile ad alcuni inorganici', '', D('292,297'))),
    riga('resistenza-uv', v('scarsa: serve un additivo', '', L('124-125')), v('scarsa', '', D('292,297')),
      'Per pezzi esposti alla luce del giorno va previsto un additivo anti UV {{c:lefteri:125}}.')
  ],
  pro: [
    'Ha basso attrito {{c:lefteri:124}} {{c:delcurto:292}}.',
    'È resistente ed elastico {{c:lefteri:124}}.',
    'È più stabile nelle dimensioni delle poliammidi {{c:delcurto:292}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:124}}.'
  ],
  contro: [
    'Esiste solo in gradi opachi {{c:lefteri:124}}.',
    'Se il prodotto sta alla luce serve un additivo contro i raggi UV {{c:lefteri:124}} {{c:delcurto:292}}.',
    'Durante la trasformazione può degradarsi per il calore {{c:delcurto:297}}.'
  ],
  applicazioni: [
    'Il basso attrito lo rende adatto alle parti in movimento: cuscinetti, ruote e altri componenti meccanici. Si sceglie spesso perché si flette e torna in forma più e più volte, e per questo sostituisce i metalli in molti usi {{c:lefteri:125}}. L’immagine della fonte mostra plettri per chitarra {{c:lefteri:124}}.',
    'I settori principali sono l’auto, gli elettrodomestici e la meccanica in generale, che sfruttano le ottime caratteristiche meccaniche e il basso attrito {{c:delcurto:293}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'tecniche standard dei termoplastici' }
  ], fonte: '{{c:lefteri:124}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; tra i nomi commerciali, Ultraform®, Delrin®, Celcon® e Hostaform® {{c:lefteri:125}}.',
    '**Costo.** 3,07 €/kg {{c:lefteri:125}}; circa 2,50 €/kg {{c:delcurto:292}}.',
    '**Sostenibilità.** È un termoplastico e si può riciclare, ma oggi non si ricicla in grandi quantità {{c:lefteri:124}}.'
  ],
  dubbi: [
    'Il Lefteri elenca tra le caratteristiche una «excellent chemical stiffness» (p. 124), probabilmente una fusione di due voci: non è riportata.',
    DUBBIO_TAB153
  ],
  famiglia: 'Polimeri semicristallini, noti anche come resine acetaliche {{c:delcurto:292}}.'
}));

// ---------- PPSU ----------
scrivi(scheda({
  slug: 'ppsu', nome: 'Polifenilsolfone', sigla: 'PPSU', nomeOriginale: 'PPSU (Polyphenylsulphone)', gruppoRighe: 'polimeri',
  sintesi: 'Una plastica ad alte prestazioni, trasparente e rigida, che regge fino a 207 °C e la sterilizzazione continua: sostituisce l’acciaio inossidabile negli strumenti medici {{c:lefteri:126}}.',
  inBreve: [
    'I designer conoscono di solito la divisione tra termoplastici, che si rifondono, e termoindurenti, che non si rifondono; ma conviene capire anche la piramide che va dai polimeri di largo consumo ai tecnici, a quelli ad alte prestazioni e agli ultra polimeri. Più si sale, più le proprietà sono specializzate e raffinate: in basso le plastiche più comuni, in alto il polifenilsolfone, per usi molto specifici {{c:lefteri:126}}.',
    'Come in tanti casi, le plastiche prendono il posto dei metalli. La medicina chiede materiali resistenti, sterilizzabili e stampabili in forme complesse: l’{{l:acciaio-inox|acciaio inossidabile}}, che non si corrode e resiste all’usura, è stato a lungo insuperato, ma è difficile da formare in modo complesso. Qui entra il polifenilsolfone {{c:lefteri:126}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È trasparente, rigido e stabile ad alta temperatura. È pensato per ambienti duri e regge fino a 207 °C; allo stato naturale è stabile e autoestinguente, mentre altri materiali hanno bisogno di additivi per esserlo {{c:lefteri:126}}.',
    'Si forma con le normali tecniche di stampaggio delle plastiche e si trova anche in lastre termoformabili {{c:lefteri:126}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'La piramide delle plastiche',
    didascalia: 'Dal basso verso l’alto, i livelli della piramide delle plastiche: più si sale, più le proprietà sono specializzate {{c:lefteri:126}}.',
    evidenzia: 2,
    passi: [
      { titolo: 'Polimeri di largo consumo', testo: 'le plastiche più comuni' },
      { titolo: 'Polimeri tecnici' },
      { titolo: 'Alte prestazioni', testo: 'qui sta il polifenilsolfone' },
      { titolo: 'Ultra polimeri', testo: 'usi molto specifici' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('rigido', '', L('126-127')), ND),
    riga('resistenza', v('resistente', '', L(126)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('alta resistenza all’urto', '', L(127)), ND),
    riga('tmax', v('207', '°C', L(126)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('biologicamente inerte; autoestinguente', '', L('126-127')), ND),
    riga('ottiche', v('buona trasparenza', '', L(127)), ND),
    riga('costo', v('alto', '', L(126)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('buona', '', L('126-127')), ND),
    riga('resistenza-uv', v('scarsa', '', L(126)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:126}}.',
    'È resistente e rigido {{c:lefteri:126}}.',
    'Resiste a temperature molto alte e agli agenti chimici {{c:lefteri:126}}.',
    'È adatto al contatto con gli alimenti ed emette pochi gas tossici {{c:lefteri:127}}.',
    'È riciclabile {{c:lefteri:126}}.'
  ],
  contro: [
    'Il costo alto lo limita a usi specialistici {{c:lefteri:126}}.',
    'Resiste poco ai raggi UV {{c:lefteri:126}}.'
  ],
  applicazioni: [
    'Molti usi sono in medicina: vassoi per strumenti, manici e componenti di attrezzi chirurgici, che vanno sterilizzati di continuo e devono reggere urti e cadute. È molto usato anche negli aerei, per i sedili, dove libera poco calore e pochi fumi e gas tossici {{c:lefteri:127}}. L’immagine della fonte mostra un vassoio chirurgico {{c:lefteri:126}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'termoformatura delle lastre', gemello: 'termoformatura' }
  ], fonte: '{{c:lefteri:126}}' },
  provenienza: [
    '**Provenienza.** Si trova facilmente da molti fornitori; tra i nomi commerciali, Radel®, Quadrant® e Ultrason® P {{c:lefteri:127}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è alto, ma Solvay, che produce il Radel®, offre l’Acudel®, un PPSU modificato più economico per usi meno impegnativi {{c:lefteri:126}}.',
    '**Sostenibilità.** È riciclabile {{c:lefteri:126}}.'
  ],
  dubbi: ['Il Del Curto non tratta il polifenilsolfone: la sua colonna è n.d. Il «polietersulfone (PES)» della Tab. 15.3 (p. 321) è un altro polimero.'],
  famiglia: 'Polimeri ad alte prestazioni, sotto gli ultra polimeri nella piramide delle plastiche {{c:lefteri:126}}.'
}));

// ---------- PS ----------
scrivi(scheda({
  slug: 'ps', nome: 'Polistirene', sigla: 'PS', nomeOriginale: 'PS (Polystyrene)', gruppoRighe: 'polimeri',
  sintesi: 'Limpido come l’acqua, rigido, economico e facile da stampare, ma fragile: è la plastica dei vassoi dei cioccolatini, delle penne BIC e dei bicchieri usa e getta {{c:lefteri:128}} {{c:delcurto:271}}.',
  inBreve: [
    'Nonostante la limpidezza cristallina, il polistirene non fa pensare alla qualità: basta il fruscio del vassoio in una scatola di cioccolatini o un modellino Airfix. Come {{l:pe|polietilene}} e {{l:pp|polipropilene}}, per il designer è economico e facile da lavorare {{c:lefteri:128}}.',
    'La sua dote principale è una limpidezza come quella dell’acqua: si pensi agli scomparti del frigorifero o alle penne BIC. È abbastanza duro, prende bene il colore, e la sottigliezza dei bicchieri usa e getta dà un’idea della sua rigidità {{c:lefteri:128}}.',
    'Ha meno varianti del polietilene, ma diversi gradi: l’HIPS, polistirene antiurto, contiene particelle di gomma che migliorano la resistenza all’urto. Nella famiglia degli stireni ci sono anche {{l:abs|ABS}}, SAN e SMA, adatti a usi tecnici, e il {{l:eps|polistirene espanso}}, dall’aspetto completamente diverso {{c:lefteri:128}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È un polimero amorfo, vetroso a temperatura ambiente, e come il {{l:pvc|PVC}} è un polimero di massa. È trasparente ma si graffia facilmente e resiste poco agli agenti chimici {{c:delcurto:271}}. A temperatura ambiente è fragile: cede per {{t:crazing|formazione di microfessure (in inglese crazes) con cui alcuni polimeri cedono, con una rottura di tipo fragile}}, e per questo si usa soprattutto per oggetti usa e getta. Si può tenacizzare con una seconda fase gommosa, come nell’HIPS, e si usa anche espanso {{c:delcurto:271-272}}.',
    'Fu sintetizzato nel 1930 {{c:delcurto:241}}. Si lavora con tutte le tecniche standard: stampaggio a iniezione, termoformatura, espansione. Puro è piuttosto fragile; miscelato diventa più resistente ma meno limpido {{c:lefteri:128}}.'
  ] },
  schemi: [
    { id: 'dueGruppi', titolo: 'La famiglia degli stireni',
      didascalia: 'Il polistirene e i suoi parenti più stretti, con le sigle {{c:lefteri:128-129}}.',
      gruppi: [
        { titolo: 'Polistirene e varianti', evidenzia: true, voci: ['PS: limpido, rigido, fragile', 'HIPS: con particelle di gomma', 'EPS: espanso per imballaggi'] },
        { titolo: 'Stireni per usi tecnici', voci: ['ABS', 'SAN (stirene-acrilonitrile)', 'SMA (stirene-anidride maleica)'] }
      ] },
    { id: 'scalaTemperature', titolo: 'Il PS sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg {{c:delcurto:271}} e massima temperatura d’impiego, pari a Tg − 20 °C {{c:delcurto:275}}. Il PS è amorfo e non ha una temperatura di fusione dei cristalli.' }
  ],
  proprieta: [
    riga('densita', ND, v('1,04', 'g/cm³', D(271))),
    riga('modulo', v('buona rigidità', '', L('128-129')), v('3,0', 'GPa', D(275))),
    riga('resistenza', v('buona', '', L(128)), ND),
    riga('allungamento', ND, v('minore di quello del PMMA', '', D(272))),
    riga('tenacita', v('fragile allo stato puro', '', L('128-129')), v('molto fragile a temperatura ambiente', '', D(275)),
      'Per pezzi che devono reggere urti conviene l’HIPS, il grado antiurto {{c:lefteri:128}} {{c:delcurto:272}}.'),
    riga('tmax', ND, v('80', '°C', D(275))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('basso ritiro', '', L(129)), v('si graffia facilmente; sensibilità all’invecchiamento moderata', '', D('271,275'))),
    riga('ottiche', v('limpidezza come quella dell’acqua', '', L(128)), [v('trasmittanza 92%', '', D(271)), v('trasmittanza 88%, torbidità < 3%, indice di rifrazione 1,59', '', D(275))]),
    riga('costo', v('1,30', '£/kg', L(128)), v('circa 1,60', '€/kg', D('271,275'))),
    riga('tg', ND, v('100', '°C', D(271))),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, v('scarsa; sensibile ai grassi', '', D('271,275'))),
    riga('resistenza-uv', ND, v('media', '', D(275)))
  ],
  pro: [
    'Si stampa facilmente {{c:lefteri:128}}.',
    'È limpidissimo {{c:lefteri:128}} {{c:delcurto:271}}.',
    'È rigido e resistente {{c:lefteri:128}}.',
    'È tra le plastiche trasparenti più economiche {{c:lefteri:128}}.',
    'È disponibile ovunque e tra le plastiche più riciclate {{c:lefteri:128}}.'
  ],
  contro: [
    'Allo stato puro è piuttosto fragile {{c:lefteri:128}} {{c:delcurto:271}}.',
    'Si graffia facilmente e resiste poco agli agenti chimici {{c:delcurto:271}}.'
  ],
  applicazioni: [
    'Per il basso costo e la facilità di lavorazione ha moltissimi usi: posate, bicchieri e piatti usa e getta, imballaggi per alimenti, custodie dei CD, penne e rasoi BIC, scomparti del frigorifero, modellini Airfix, che sfruttano la sua fragilità, e vassoi dei cioccolatini. Il polistirene espanso serve per imballaggi e isolamento termico {{c:lefteri:128}}. L’immagine della fonte mostra la sedia Sparkling di Marcel Wanders per Magis {{c:lefteri:128}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'termoformatura', gemello: 'termoformatura' },
    { nome: 'espansione' }
  ], fonte: '{{c:lefteri:128}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori {{c:lefteri:129}}.',
    '**Costo.** 1,70 €/kg, una delle plastiche trasparenti più economiche {{c:lefteri:128}}; circa 1,6 €/kg {{c:delcurto:271}}.',
    '**Sostenibilità.** È una delle plastiche più riciclate, come mostrano i tanti prodotti di Remarkable, che raccoglie i bicchieri gettati vicino ai distributori d’acqua e li trasforma in matite colorate; si riconosce dal numero 6 nel simbolo del riciclo {{c:lefteri:128}}.'
  ],
  dubbi: ['La trasmittanza del PS è 92% nel testo (p. 271) e 88% nella Tab. 13.2 (p. 275), che dà 92% al PMMA: le due cifre sono riportate entrambe, ciascuna con la sua pagina.'],
  famiglia: 'Polimeri amorfi, uno dei polimeri «di massa» {{c:delcurto:271}}.'
}));

// ---------- PTFE ----------
scrivi(scheda({
  slug: 'ptfe', nome: 'Politetrafluoroetilene', sigla: 'PTFE', nomeOriginale: 'PTFE (Polytetrafluoroethyl, aka Fluoroplastics)', gruppoRighe: 'polimeri',
  sintesi: 'Il Teflon®: antiaderente, scivolosissimo, resistente al calore e agli agenti chimici, ma difficile da formare e meccanicamente modesto; si usa soprattutto come rivestimento {{c:lefteri:130}} {{c:delcurto:295}}.',
  inBreve: [
    'Scoperto per caso, come tante plastiche, il PTFE è diventato una delle plastiche più famose della storia. Il modo più semplice per ricordarlo è il Teflon® di DuPont, sinonimo di antiaderente ed entrato nel linguaggio di tutti i giorni {{c:lefteri:130}}.',
    'Non è difficile indovinare la sua qualità principale: è autolubrificante, scivolosissimo e resiste benissimo agli agenti chimici anche ad alta temperatura. Il difetto principale è che, a differenza di quasi tutti gli altri materiali, è difficilissimo da lavorare con le normali tecniche delle plastiche. Questo non gli ha impedito di diffondersi come rivestimento, anche in tessuti come il Gore-Tex® e nella tensostruttura del Millennium Dome {{c:lefteri:130}}.',
    'Una fonte lo dice scoperto negli anni Trenta {{cv:lefteri:130}}, l’altra lo dà sintetizzato da Roy J. Plunkett nel 1941 {{cv:delcurto:241}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È un polimero semicristallino, con Tg di circa −90 °C, fusione intorno a 330 °C e densità alta, tra 2,1 e 2,3 g/cm³. Resiste molto bene al calore, agli agenti chimici e agli agenti atmosferici, isola molto bene dall’elettricità e ha un coefficiente d’attrito molto basso. Le proprietà meccaniche sono però modeste: il modulo non è alto, la resistenza è bassa e resiste poco all’usura {{c:delcurto:295}}.',
    'Fuso è troppo viscoso per lo stampaggio a iniezione, quindi i pezzi pieni sono difficili da fare. Si stampa a compressione dalla polvere e si estrude a pistone, ma soprattutto si spruzza in strato sottile {{c:lefteri:130}}. Servono tecniche diverse da quelle usuali per i polimeri, come la sinterizzazione: con il costo alto del polimero e la densità elevata, questo rende costoso un pezzo in PTFE {{c:delcurto:295}}.'
  ] },
  schemi: [
    { id: 'passi', titolo: 'L’estrusione a pistone',
      didascalia: 'Come si ottengono tubi, barre e profilati di PTFE, che non si può stampare a iniezione {{c:lefteri:130}}.',
      passi: [
        { titolo: 'Polvere di PTFE', testo: 'entra in un tubo di estrusione' },
        { titolo: 'Compressione', testo: 'un pistone la pressa e la spinge' },
        { titolo: 'Riscaldamento', testo: 'fino alla temperatura di sinterizzazione' },
        { titolo: 'Estruso continuo', testo: 'tubi, barre e profilati' }
      ] },
    { id: 'scalaTemperature', titolo: 'Il PTFE sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg e fusione {{c:delcurto:295}}, massima temperatura d’impiego {{c:delcurto:297}}.' }
  ],
  proprieta: [
    riga('densita', ND, v('2,1–2,3', 'g/cm³', D(295))),
    riga('modulo', ND, v('0,5', 'GPa', D(297))),
    riga('resistenza', ND, v('10', 'MPa', D(297), { nota: 'piuttosto bassa' })),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('resistenza al calore eccellente; non infiammabile', '', L('130-131')), v('310', '°C', D(297))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('antiaderente', '', L(131)), v('resiste molto agli agenti atmosferici, poco all’usura', '', D(295))),
    riga('ottiche', ND, ND),
    riga('costo', v('10,25', '£/kg', L(131)), v('circa 12', '€/kg', D('295,297'))),
    riga('tg', ND, v('circa −90', '°C', D(295))),
    riga('tm', ND, v('circa 330', '°C', D(295))),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L(131)), v('ottima', '', D('295,297'))),
    riga('resistenza-uv', v('eccellente', '', L(131)), v('ottima', '', D(297)))
  ],
  noteProprieta: ['Isola molto bene dall’elettricità e ha un coefficiente d’attrito molto basso {{c:delcurto:295}}.'],
  pro: [
    'Resiste molto bene al calore {{c:lefteri:130}} {{c:delcurto:295}}.',
    'È antiaderente {{c:lefteri:130}}.',
    'Resiste agli agenti chimici e atmosferici {{c:lefteri:131}} {{c:delcurto:295}}.',
    'È disponibile ovunque {{c:lefteri:130}}.'
  ],
  contro: [
    'È difficile formarlo in pezzi pieni {{c:lefteri:130}} {{c:delcurto:295}}.',
    'Alcuni PTFE usano nella lavorazione sostanze cancerogene {{c:lefteri:130}}.',
    'Le proprietà meccaniche sono modeste e resiste poco all’usura {{c:delcurto:295}}.'
  ],
  applicazioni: [
    'Oltre al Teflon® su tessuti e pentole, si usa come rivestimento interno di impianti chimici, in tubi, film, lastre e nastri, sotto la piastra dei ferri da stiro e nella sciolina {{c:lefteri:131}}. L’immagine della fonte mostra il filo interdentale {{c:lefteri:130}}.',
    'Serve per guarnizioni e attrezzature industriali e da laboratorio per alte temperature o ambienti aggressivi, per rivestire cavi elettrici destinati agli stessi ambienti e per rivestimenti antiaderenti {{c:delcurto:295-296}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'rivestimento a spruzzo', gemello: 'verniciatura-spruzzo' },
    { nome: 'stampaggio a compressione della polvere', gemello: 'stampaggio-compressione' },
    { nome: 'estrusione a pistone' },
    { nome: 'sinterizzazione' }
  ], fonte: '{{c:lefteri:130}} {{c:delcurto:295}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; tra i nomi commerciali, Teflon® e Gore-Tex® {{c:lefteri:131}}.',
    '**Costo.** 13,38 €/kg {{c:lefteri:131}}; circa 12 €/kg {{c:delcurto:295}}.',
    '**Sostenibilità.** Negli ultimi anni ci sono state denunce e cause perché l’acido perfluoroottanoico (PFOA), usato nella lavorazione di alcuni PTFE, è un possibile cancerogeno ed è stato trovato nell’ambiente e negli organismi marini {{c:lefteri:130}}. I tecnopolimeri come il PTFE costano 120–180 MJ/kg di energia {{c:delcurto:397}}.'
  ],
  conflitti: [
    'PTFE, data della scoperta: anni Trenta (lefteri p. 130) | 1941 (delcurto p. 241)'
  ],
  dubbi: ['Il Lefteri chiama il materiale «Polytetrafluoroethyl» (p. 130): il nome corretto, usato anche dal Del Curto (p. 295), è politetrafluoroetilene.'],
  famiglia: 'Polimeri semicristallini, famiglia dei fluoropolimeri {{c:delcurto:295}} {{c:lefteri:130}}.'
}));
