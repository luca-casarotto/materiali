// Gruppo 9a: polimeri tecnici (Lefteri pp. 112–121).
// Uso: node strumenti/genera-gruppo9a.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, voce } = require('./gruppo6-comuni');

const DUBBIO_TAB153 = 'La Tab. 15.3 del Del Curto (p. 321) dà 100–180 °C come massima temperatura di utilizzo dell’intero gruppo «PA, PP, PBT, PET, PC, POM», più bassa dei valori della Tab. 13.6 per alcuni di essi: in tabella si usano i valori del singolo polimero.';

// ---------- PA ----------
scrivi(scheda({
  slug: 'pa', nome: 'Poliammide', sigla: 'PA', nomeOriginale: 'PA (Polyamide)', gruppoRighe: 'polimeri',
  sintesi: 'Il nylon: scivoloso, tenace e resistente, con basso attrito e ottima resistenza all’abrasione, tanto da sostituire spesso i metalli; il suo punto debole è l’acqua che assorbe {{c:lefteri:112}} {{c:delcurto:290}}.',
  inBreve: [
    'Scoperta a quanto pare per caso in un laboratorio DuPont, la poliammide diede agli anni Quaranta un materiale rivoluzionario. Nylon, il nome commerciale DuPont, entrò nella cultura popolare: nato per sostituire la {{l:seta|seta}}, divenne il simbolo dell’età della plastica. Scorrevolezza setosa, tenacità e resistenza a trazione spiegano il successo delle calze da donna {{c:lefteri:112}}.',
    'Oggi le poliammidi sono ovunque, dalle setole dello spazzolino alla suola delle scarpe, e come materiale stampato hanno preso il posto dei metalli in molti usi {{c:lefteri:112}}. Fu sintetizzata nel 1941 da Wallace Hume Carothers, alla DuPont {{c:delcurto:241}}.',
    'Le formulazioni sono moltissime: PA 6,6, PA 6,12, PA 4,6, PA 6 e PA 12, con molti gradi intermedi. Le più diffuse sono la PA 6,6 e la PA 6, con proprietà meccaniche simili; più basso è il numero, più bassa è in genere la temperatura di fusione e più leggero il materiale {{c:lefteri:112}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Le poliammidi sono polimeri {{t:semicristallino|polimero fatto di due fasi: una cristallina, con catene ordinate, e una amorfa, con catene disordinate}}, con Tg di circa 60 °C e temperatura di fusione tra 180 e 260 °C, secondo la composizione chimica. Resistono bene agli agenti chimici, hanno un basso coefficiente d’attrito e resistono bene all’abrasione {{c:delcurto:290}}.',
    'Per i gruppi ammidici della catena assorbono acqua, tanto più quanti più gruppi ammidici ci sono rispetto agli atomi di carbonio {{c:delcurto:290}}. L’acqua abbassa la Tg: nella PA 6,6 passa da 60 °C, appena stampata, a 20 °C dopo l’esposizione ad aria al 50% di umidità e a −10 °C al 100%. Il materiale diventa più tenace ma meno resistente; la temperatura di fusione resta invece costante {{c:delcurto:291}}.',
    'Per l’umidità perde resistenza e i pezzi a parete sottile risentono nelle dimensioni {{c:lefteri:112}}. Si estrude con difficoltà, perché fusa è poco viscosa, ma si stampa bene a iniezione; si fila in fibre, si estrude in film multistrato per bottiglie, si carica con fibre di vetro e con i plastificanti diventa più flessibile {{c:lefteri:112}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanta acqua assorbe', unita: '%',
      didascalia: 'Acqua assorbita a 23 °C fino a saturazione da quattro poliammidi {{c:delcurto:290}}. In aria al 50% di umidità i valori sono più bassi: 2,7% la PA 6, 0,7% la PA 12 {{c:delcurto:290}}.',
      voci: [
        voce('PA 6', v('9,5', '%', D(290)), { evidenzia: true }),
        voce('PA 6,6', v('8,5', '%', D(290))),
        voce('PA 11', v('1,9', '%', D(290))),
        voce('PA 12', v('1,5', '%', D(290)))
      ] },
    { id: 'scalaTemperature', titolo: 'La PA 6 sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà, per la PA 6: Tg {{c:delcurto:290}}, massima temperatura d’impiego {{c:delcurto:297}} e fusione {{c:delcurto:290}}. L’acqua assorbita abbassa la Tg {{c:delcurto:291}}.' }
  ],
  proprieta: [
    riga('densita', v('più leggera nei gradi con numero più basso', '', L(112)), v('1,13', 'g/cm³', D(290), { nota: 'PA 6; la PA 6,6 ha 1,14' })),
    riga('modulo', v('rigida', '', L(112)), v('2,8', 'GPa', D(297), { nota: 'PA 6; la PA 6,6 ha 3,0' })),
    riga('resistenza', v('alta resistenza a trazione', '', L(112)), v('45', 'MPa', D(297), { nota: 'PA 6 al 50% di umidità; la PA 6,6 ha 60' })),
    riga('allungamento', ND, v('aumenta con l’acqua assorbita', '', D(291))),
    riga('tenacita', v('tenace', '', L(112)), v('più tenace con l’acqua assorbita', '', D(291))),
    riga('tmax', v('resiste alle alte temperature', '', L(112)), v('200', '°C', D(297), { nota: 'PA 6; la PA 6,6 ha 240' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste poco all’umidità', '', L(112)), v('assorbe acqua: fino al 9,5% la PA 6', '', D(290)),
      'Nei pezzi di precisione va considerato che l’acqua cambia dimensioni e proprietà {{c:lefteri:112}} {{c:delcurto:291}}.'),
    riga('ottiche', ND, ND),
    riga('costo', v('2,55', '£/kg', L(113), { nota: 'PA 6' }), v('1,5–2,5', '€/kg', D(290), { nota: 'per le più comuni' })),
    riga('tg', ND, v('circa 60', '°C', D(290), { nota: 'secca da stampaggio; scende con l’acqua assorbita' })),
    riga('tm', ND, v('220', '°C', D(290), { nota: 'PA 6; la PA 6,6 ha 265' })),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('limitata', '', L(112)), v('buona', '', D('290,297'))),
    riga('resistenza-uv', ND, v('discreta', '', D(297)))
  ],
  pro: [
    'Ha basso attrito ed è molto resistente all’abrasione {{c:lefteri:112-113}} {{c:delcurto:290}}.',
    'Ha un’alta resistenza a trazione {{c:lefteri:112}}.',
    'Resiste alle alte temperature {{c:lefteri:112}}.',
    'Si mescola bene con altri materiali {{c:lefteri:113}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:112}}.'
  ],
  contro: [
    'Resiste poco all’umidità {{c:lefteri:112}} {{c:delcurto:290-291}}.',
    'La resistenza agli agenti chimici è limitata {{c:lefteri:112}}.'
  ],
  applicazioni: [
    'I gradi rinforzati con fibra di vetro sostituiscono spesso il metallo, anche in parti strutturali di mobili e in usi faticosi come le attrezzature sportive. Si trova in tessuti, tappeti, corde di strumenti musicali, cinture di sicurezza, ingranaggi, cuscinetti e camme; le fibre in lenze e tappeti. Il film, tenace e poco permeabile ai gas, serve per imballare cibi, anche quelli da bollire nella busta {{c:lefteri:113}}.',
    'Il mercato principale di PA 6 e PA 6,6 è il tessile, ma si usano anche nei trasporti, nell’elettronica e nell’arredamento {{c:delcurto:291}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'filatura di fibre' },
    { nome: 'estrusione di film multistrato' },
    { nome: 'rinforzo con fibre di vetro' }
  ], fonte: '{{c:lefteri:112}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; tra i nomi commerciali, Nylon®, Perlon®, Grilon® ed Enkalon® {{c:lefteri:112-113}}.',
    '**Costo.** La PA 6 costa 3,33 €/kg {{c:lefteri:113}}; le poliammidi più comuni tra 1,5 e 2,5 €/kg {{c:delcurto:290}}.',
    '**Sostenibilità.** È un termoplastico e si può riciclare, ma oggi la PA usata dai consumatori non si ricicla in grandi quantità; alcuni fornitori offrono PA da scarti industriali. I gradi rinforzati con fibre sono difficili da riciclare {{c:lefteri:112}}. I tecnopolimeri come il nylon costano 120–180 MJ/kg di energia, quelli riciclati 15–20 {{c:delcurto:397}}.'
  ],
  conflitti: [
    'Poliammide, resistenza agli agenti chimici: limitata (lefteri p. 112) | buona (delcurto p. 290, Tab. 13.6 p. 297)'
  ],
  dubbi: [
    'Il Lefteri (p. 112) scrive che i pezzi a parete sottile sono «particularly dimensionally stable» subito dopo aver detto che l’umidità ne riduce la resistenza: probabilmente manca una negazione. Non è riportato come pregio.',
    'La figura 13.58 (p. 290) dà 265 °C di fusione per la PA 6,6; il testo di p. 291 dice circa 260 °C. In tabella c’è la PA 6.',
    DUBBIO_TAB153
  ],
  famiglia: 'Polimeri semicristallini {{c:delcurto:290}}.'
}));

// ---------- PBT ----------
scrivi(scheda({
  slug: 'pbt', nome: 'Polibutilentereftalato', sigla: 'PBT', nomeOriginale: 'PBT (Polybutylene Terephthalate)', gruppoRighe: 'polimeri',
  sintesi: 'Un poliestere tecnico parente del PET: resistente, rigido e tenace anche in pareti sottili, cristallizza in fretta e si stampa con cicli brevi {{c:lefteri:114}} {{c:delcurto:294}}.',
  inBreve: [
    'I prodotti diventano sempre più piccoli e ai materiali si chiede di lavorare in sezioni sempre più sottili, senza perdere la resistenza alla torsione che ci si aspetta da un prodotto di qualità. Il PBT è un poliestere tecnico tenace, della stessa famiglia del {{l:pet|PET}} {{c:lefteri:114}}.',
    'Le sue doti principali sono resistenza e rigidità; è versatile per i molti gradi e per le cariche e i rinforzi con cui si stampa. Non ha la cedevolezza di plastiche di largo consumo come {{l:pp|PP}}, {{l:ps|PS}} e HDPE: è più resistente anche dell’{{l:abs|ABS}} e dà una sensazione di pezzo solido e di valore anche in stampati piccoli e sottili {{c:lefteri:114}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'PET e PBT sono poliesteri: hanno il gruppo estere nella catena. Il PBT ha Tg tra 20 e 50 °C e fonde a circa 230 °C; cristallizza facilmente e si usa per articoli tecnici anche senza rinforzo di fibre. Le curve di modulo dei due poliesteri si somigliano e differiscono soprattutto per la Tg {{c:delcurto:294}}.',
    'Poiché cristallizza in fretta, i cicli di stampaggio sono brevi e le temperature dello stampo più basse di molte altre plastiche ad alte prestazioni. Si caricano bene fibre di vetro per aumentare la resistenza a trazione; resiste agli agenti chimici, motivo per cui si miscela spesso con il {{l:pc|PC}} {{c:lefteri:114}}.',
    'Si stampa a iniezione, si estrude, si soffia e si usa per incapsulare componenti; nei pezzi elettrici si salda al laser. Accetta molto bene finiture, rivestimenti metallici e decorazioni per sublimazione molto durevoli, e cariche minerali o fibre di vetro per aumentare la rigidità {{c:lefteri:114}}.'
  ] },
  schemi: [
    { id: 'scalaTemperature', titolo: 'Il PBT sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg, che la fonte dà tra 20 e 50 °C (il punto è sul valore più basso), e fusione {{c:delcurto:294}}; massima temperatura d’impiego {{c:delcurto:297}}.' }
  ],
  proprieta: [
    riga('densita', ND, v('1,31', 'g/cm³', D(294))),
    riga('modulo', v('rigidità eccellente', '', L(115)), v('2,1', 'GPa', D(297))),
    riga('resistenza', v('alta; più dell’ABS', '', L('114-115')), v('55', 'MPa', D(297))),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenacità all’urto eccezionale', '', L(115)), ND),
    riga('tmax', v('adatto all’uso prolungato ad alta temperatura', '', L(115)), v('210', '°C', D(297))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente resistenza all’usura', '', L(115)), ND),
    riga('ottiche', v('accetta bene finiture e decorazioni', '', L(114)), ND),
    riga('costo', v('3,20', '£/kg', L(115)), v('2,50–4,20', '€/kg', D(294))),
    riga('tg', ND, v('20–50', '°C', D(294), { nota: 'la Tab. 13.6 dà il valore medio di 30 °C' })),
    riga('tm', ND, v('circa 230', '°C', D(294))),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('buona', '', L('114-115')), v('buona', '', D(297))),
    riga('resistenza-uv', ND, ND)
  ],
  pro: [
    'È resistente e tenace {{c:lefteri:114}}.',
    'Resiste all’usura {{c:lefteri:114}}.',
    'Si stampa con cicli brevi {{c:lefteri:114}} {{c:delcurto:294}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:114}}.'
  ],
  contro: [
    'Costa relativamente tanto rispetto alle plastiche di largo consumo {{c:lefteri:114}}.'
  ],
  applicazioni: [
    'Finiture esterne delle auto, come coperture dei tergicristalli, maniglie e gusci degli specchietti; maniglie dei forni e manici dei ferri da stiro. È anche il materiale della spina elettrica pieghevole premiata del designer sudcoreano Min-Kyu Choi {{c:lefteri:115}}. L’immagine della fonte mostra la sedia Myto di Konstantin Grcic {{c:lefteri:114}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'saldatura laser' },
    { nome: 'rivestimento galvanico', gemello: 'galvanostegia' }
  ], fonte: '{{c:lefteri:114}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; tra i nomi commerciali, Ultradur® e Crastin® {{c:lefteri:114-115}}.',
    '**Costo.** 4,18 €/kg {{c:lefteri:115}}; tra circa 2,50 e 4,20 €/kg {{c:delcurto:294}}.',
    '**Sostenibilità.** Scorre molto bene, si attacca meno allo stampo e richiede meno calore: il processo consuma meno energia e i cicli sono più veloci; è riciclabile {{c:lefteri:114}}.'
  ],
  dubbi: [
    'Tg e prezzo del Del Curto sono diversi nel testo (20–50 °C e 2,50–4,20 €/kg, p. 294) e nella Tab. 13.6 (30 °C e 2,50–4 €/kg, p. 297), che riporta valori medi (p. 296): si usa il testo, come nella pagina dei polimeri tecnici.',
    DUBBIO_TAB153
  ],
  famiglia: 'Polimeri semicristallini, famiglia dei poliesteri {{c:delcurto:294}}.'
}));

// ---------- PC ----------
scrivi(scheda({
  slug: 'pc', nome: 'Policarbonato', sigla: 'PC', nomeOriginale: 'PC (Polycarbonate)', gruppoRighe: 'polimeri',
  sintesi: 'La plastica trasparente più tenace e diffusa: sostituisce il vetro in vetrate e bicchieri, regge alte temperature, ma ingiallisce al sole e si discute per il bisfenolo A {{c:lefteri:116}} {{c:delcurto:273}}.',
  inBreve: [
    'Molti materiali sono molto trasparenti, ma se alla trasparenza si unisce la tenacità, la plastica più diffusa e adatta è il policarbonato. È la plastica che sostituisce il vetro in usi diversi come vetrate e bicchieri: nei locali pubblici, dove i reati commessi con vetri rotti sono un problema crescente, l’industria delle bevande lo usa da tempo al posto del vetro {{c:lefteri:116}}.',
    'È uno dei termoplastici più tenaci, con ottima limpidezza e una certa resistenza ai graffi; ma chi ha messo questi bicchieri in lavastoviglie sa che presto diventano opachi. Si miscela facilmente con altre plastiche, come {{l:abs|ABS}} o {{l:pet|PET}}, per renderle più tenaci {{c:lefteri:116}}.',
    'È sempre più associato al bisfenolo A (BPA), un estrogeno di sintesi e possibile interferente ormonale usato per aumentarne la durezza: può migrare dal materiale con l’uso, i graffi e le sollecitazioni, e questo potrebbe portare a ritirarlo dagli oggetti a contatto con i cibi, come i biberon {{c:lefteri:116}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È un polimero {{t:amorfo|con atomi o catene disposti senza un ordine regolare}}, vetroso a temperatura ambiente, con una Tg alta, 150 °C. È trasparente, resiste bene alla fiamma, ma tende a ingiallire ai raggi ultravioletti e resiste poco all’abrasione {{c:delcurto:273}}.',
    'A temperatura ambiente snerva per scorrimento, quindi si comporta in modo tenace. La tenacità però cala anche molto in presenza di intagli, con spessori grandi, alle basse temperature e a contatto con sostanze come le benzine {{c:delcurto:274}}.',
    'Si stampa a iniezione, si estrude, si soffia e si espande, con macchine standard. Si trova anche in lastre estruse per vetrate, piane o alveolari {{c:lefteri:116}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Dove si usa il policarbonato', unita: '%',
      didascalia: 'Quota dei principali settori d’impiego del policarbonato {{c:delcurto:275}}.',
      voci: [
        voce('Elettrico ed elettronico', v('38', '%', D(275)), { evidenzia: true }),
        voce('Lastre', v('20', '%', D(275))),
        voce('Altri', v('14', '%', D(275))),
        voce('CD, CD-ROM e DVD', v('12', '%', D(275))),
        voce('Auto', v('10', '%', D(275))),
        voce('Medicale', v('3', '%', D(275))),
        voce('Imballaggio', v('3', '%', D(275)))
      ] },
    { id: 'scalaTemperature', titolo: 'Il PC sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg {{c:delcurto:273}} e massima temperatura d’impiego della tabella dei polimeri amorfi, 135 °C {{c:delcurto:275}}; la tabella dei dodici materiali dà 120 °C {{c:delcurto:46}}. Il PC è amorfo e non ha una temperatura di fusione dei cristalli.' }
  ],
  proprieta: [
    riga('densita', ND, v('1,2', 'g/cm³', D(273))),
    riga('modulo', ND, [v('2,3', 'GPa', D(275), { nota: 'Tab. 13.2' }), v('2,2', 'GPa', D(36), { nota: 'Tab. 3.4' })]),
    riga('resistenza', v('discreta durezza', '', L(117)), v('65', 'MPa', D(36))),
    riga('allungamento', ND, v('110', '%', D(36))),
    riga('tenacita', v('molto tenace', '', L('116-117')), v('3,5', 'MPa·√m', D(36), { nota: 'tenace a temperatura ambiente, meno con intagli, forti spessori e freddo' }),
      'Evitare intagli e spigoli vivi: è lì che la tenacità cala di più {{c:delcurto:274}}.'),
    riga('tmax', v('alta temperatura d’esercizio', '', L('116-117')), [v('135', '°C', D(275), { nota: 'Tab. 13.2' }), v('120', '°C', D(46), { nota: 'Tab. 3.6' })]),
    riga('conducibilita-termica', ND, v('buon isolante', '', D(44))),
    riga('durabilita', v('in lavastoviglie diventa presto opaco', '', L(116)), v('sensibilità all’invecchiamento alta', '', D(275))),
    riga('ottiche', v('limpidezza eccellente', '', L('116-117')), v('trasmittanza 89%, torbidità < 3%, indice di rifrazione 1,58', '', D('273,275'))),
    riga('costo', v('2,90', '£/kg', L(117)), [v('3,50', '€/kg', D('273,275')), v('4,20', '€/kg', D(32), { nota: 'Tab. 3.3' })]),
    riga('tg', ND, v('150', '°C', D(273))),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, v('sensibile alle benzine', '', D('274,275'))),
    riga('resistenza-uv', ND, v('buona', '', D(275), { nota: 'ma tende a ingiallire ai raggi ultravioletti' }))
  ],
  pro: [
    'È molto versatile e si lavora facilmente {{c:lefteri:116}}.',
    'È tenace e resistente {{c:lefteri:116}} {{c:delcurto:274}}.',
    'È limpidissimo {{c:lefteri:116}} {{c:delcurto:273}}.',
    'Resiste bene alla fiamma {{c:delcurto:273}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:116}}.'
  ],
  contro: [
    'La lavorazione consuma molta energia {{c:lefteri:116}}.',
    'Ci sono possibili problemi di biocompatibilità, per il bisfenolo A {{c:lefteri:116}}.',
    'Ingiallisce ai raggi ultravioletti e resiste poco all’abrasione {{c:delcurto:273}}.'
  ],
  applicazioni: [
    'Miscelato con l’ABS rende più resistenti agli urti i gusci dei cellulari; la limpidezza lo rende adatto a finestre infrangibili, la tenacità a visiere dei caschi e occhiali. È il materiale di CD e DVD e del guscio del primo iMac {{c:lefteri:117}}. L’immagine della fonte mostra il portariviste Front Page di Kartell {{c:lefteri:116}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione di lastre piane e alveolari' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'espansione' }
  ], fonte: '{{c:lefteri:116}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; un nome commerciale noto è Lexan® {{c:lefteri:117}}.',
    '**Costo.** 3,79 €/kg {{c:lefteri:117}}. Circa 3,50 €/kg secondo il capitolo sui polimeri {{cv:delcurto:273}}, 4,20 €/kg secondo la tabella dei dodici materiali {{cv:delcurto:32}}.',
    '**Sostenibilità.** Come tutti i termoplastici, se non è miscelato con fibre si può rifondere e riusare; si riconosce dal numero 7 nel simbolo del riciclo. Regge alte temperature d’esercizio, ma per lo stesso motivo la lavorazione richiede molto calore {{c:lefteri:116}}.'
  ],
  dubbi: [
    'La Tab. 13.2 (p. 275) dà la massima temperatura d’impiego come Tg − 20 °C, ma per il PC scrive 135 °C, mentre 150 − 20 = 130 °C: è riportato il valore stampato.',
    'La Tab. 13.2 dà al PC una resistenza ai raggi UV «buona» (p. 275), mentre il testo dice che tende a ingiallire (p. 273): la nota lo segnala.',
    DUBBIO_TAB153
  ],
  famiglia: 'Polimeri amorfi {{c:delcurto:273}}.'
}));

// ---------- PEEK ----------
scrivi(scheda({
  slug: 'peek', nome: 'Polietereterchetone', sigla: 'PEEK', nomeOriginale: 'PEEK (Polyetheretherketone)', gruppoRighe: 'polimeri',
  sintesi: 'Al vertice dei polimeri: rigido e resistente agli agenti chimici anche a 300 °C, biocompatibile, sostituisce alluminio e altri metalli; costa moltissimo {{c:lefteri:118}} {{c:lefteri:119}}.',
  inBreve: [
    'Materiali e usi sono in continuo movimento: metalli al posto della plastica, plastiche al posto del legno, ceramici al posto delle plastiche. Alcuni materiali “banditi” si appropriano di proprietà tipiche di altre famiglie {{c:lefteri:118}}.',
    'In cima all’albero genealogico dei polimeri, oltre i polimeri tecnici, c’è il gruppo degli ultra polimeri: materiali poco comuni nel design, come solfoni, poliammide-immidi e polietereterchetoni, noti come PEEK. Le loro prestazioni vanno oltre quelle di quasi tutte le plastiche e permettono di entrare in usi riservati ad altri materiali, come i metalli {{c:lefteri:118}}.',
    'Sono pochi gli oggetti in cui lo si vede e se ne apprezzano le doti. Rigidità e resistenza chimica, che a differenza di quasi tutte le plastiche restano anche ad alta temperatura, gli permettono di sostituire l’{{l:alluminio|alluminio}} e altri metalli in vari settori {{c:lefteri:118}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Conserva le proprietà fino a 300 °C e resiste in modo eccellente a usura, fatica, agenti chimici e radiazioni {{c:lefteri:119}}. È anche la massima temperatura di utilizzo indicata per il PEEK come matrice dei materiali compositi {{c:delcurto:321}}.',
    'Si forma con le normali macchine di stampaggio: un vantaggio rispetto alla pressofusione a bassa temperatura di {{l:zinco|zinco}}, alluminio o {{l:magnesio|magnesio}}, che ha materiali più cari e stampi che durano meno. Victrex, un produttore importante, ha introdotto rivestimenti e film di PEEK: il film, da 6 a 750 micron, va dalle membrane degli altoparlanti ai distanziali dei microfoni dei cellulari, che reggono le alte temperature di produzione; come rivestimento rende i metalli più resistenti agli agenti chimici {{c:lefteri:118}}.',
    'Esistono gradi caricati con vetro o carbonio, e la svizzera Sefar produce tessuti di PEEK {{c:lefteri:119}}.'
  ] },
  schemi: [ { id: 'confronto', titolo: 'Fino a che temperatura si usa', unita: '°C',
    didascalia: 'Massima temperatura di utilizzo dei polimeri più usati come matrice nei materiali compositi {{c:delcurto:321}}. Per il gruppo dei termoplastici comuni la barra arriva al valore più alto dell’intervallo.',
    voci: [
      voce('PEEK', v('300', '°C', D(321)), { evidenzia: true }),
      voce('Poliammideimmide (PAI)', v('260', '°C', D(321))),
      voce('Polietersulfone (PES)', v('200', '°C', D(321))),
      voce('Resine fenoliche', v('200', '°C', D(321))),
      voce('Resine epossidiche', v('180', '°C', D(321))),
      voce('PA, PP, PBT, PET, PC, POM', v('100–180', '°C', D(321)), { numero: 180 }),
      voce('Resine poliestere', v('120', '°C', D(321)))
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('alta rigidità, anche ad alta temperatura', '', L(118)), ND),
    riga('resistenza', v('robusto', '', L(118)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('eccellente resistenza a fatica', '', L(119)), ND),
    riga('tmax', v('conserva le proprietà fino a 300 °C', '', L(119)), v('300', '°C', D(321))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente resistenza all’usura; resiste alle radiazioni', '', L('118-119')), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('64', '£/kg', L(119)), ND,
      'Il prezzo lo limita a componenti tecnici ad alte prestazioni {{c:lefteri:118-119}}.'),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente, anche ad alta temperatura', '', L('118-119')), ND),
    riga('resistenza-uv', ND, ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:118}}.',
    'È robusto e resiste all’usura {{c:lefteri:118}}.',
    'È biocompatibile {{c:lefteri:118}}.',
    'Resiste alle radiazioni {{c:lefteri:118}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:118}}.'
  ],
  contro: [
    'Il costo alto lo limita a componenti tecnici ad alte prestazioni {{c:lefteri:118}}.'
  ],
  applicazioni: [
    'Il prezzo lo limita a componenti con alte prestazioni strutturali e meccaniche: cuscinetti, boccole, rivestimenti, guaine protettive e connettori elettrici. In medicina si usa perché è biocompatibile e si sterilizza di continuo. Si studia per gli ingranaggi dei cambi delle auto, al posto del metallo, per ridurre il rumore. In film isola acusticamente gli interni degli aerei; nell’alimentare serve per gli imballaggi asettici, che devono reggere temperature capaci di uccidere i batteri. Un uso più visibile è la pentola interna dei cuoci-riso, prima in alluminio, che si corrodeva {{c:lefteri:119}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'film da 6 a 750 micron' },
    { nome: 'rivestimento di metalli' }
  ], fonte: '{{c:lefteri:118}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; Victrex è un produttore importante {{c:lefteri:118-119}}.',
    '**Costo.** Alto: 83,55 €/kg {{c:lefteri:119}}.',
    '**Sostenibilità.** È uno dei polimeri più puri e stabili: non contiene additivi che possano liberarsi scaldandolo durante lo stampaggio, ed è per questo adatto anche agli impianti nel corpo umano {{c:lefteri:118}}. È riciclabile {{c:lefteri:119}}.'
  ],
  dubbi: ['Del PEEK il Del Curto dà solo la massima temperatura di utilizzo come matrice di compositi (Tab. 15.3, p. 321): le altre righe della sua colonna sono n.d.'],
  famiglia: 'Ultra polimeri: le plastiche dalle prestazioni più alte, al vertice della famiglia {{c:lefteri:118}}.'
}));

// ---------- FENOLICA ----------
scrivi(scheda({
  slug: 'fenolica', nome: 'Resina fenolica', sigla: 'PF', nomeOriginale: 'PF (Phenol-formaldehyde, aka Phenolic)', gruppoRighe: 'polimeri',
  sintesi: 'La bachelite: il primo grande termoindurente, scuro, duro e isolante, che aprì l’età della plastica; oggi ha pochi usi, dai manici delle pentole ai laminati {{c:lefteri:120}} {{c:delcurto:241}}.',
  inBreve: [
    'La resina fenolica evoca i “vecchi tempi”: il suo marrone semilucido ricorda i mercatini dell’usato, dove oggetti consumati aspettano che la moda li renda di nuovo desiderabili. Con questa plastica di un’epoca passata è difficile che succeda {{c:lefteri:120}}.',
    'Messa a punto da Leo Baekeland nel 1907, è stata un termoindurente pionieristico, che annunciò l’età della plastica del Novecento {{c:lefteri:120}}. Fenolo e formaldeide, due sostanze chimiche comunissime, diedero la Bakelite, dura e resistente ai solventi, usata per l’isolamento elettrico: il primo grande successo commerciale dei polimeri sintetici {{c:delcurto:241}}.',
    'All’inizio imitava altri materiali, legno o ceramica, con la sua superficie marrone torbida. Solo a metà Novecento arrivarono plastiche più facili da produrre in colori vivaci invece della tavolozza scura della Bakelite {{c:lefteri:120}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È un {{t:termoindurenti|plastiche che, una volta formate, non si possono più fondere}}: le lavorazioni possibili sono poche. Si stampa a compressione e si trova come resina colata, che si lavora a macchina o si intaglia; a differenza di quasi tutti i termoplastici si può stampare con spessori variabili {{c:lefteri:120}}.',
    'I termoindurenti nascono da polimeri a basso peso molecolare, di solito liquidi o gommosi, mescolati con agenti reticolanti: una reazione, avviata da un catalizzatore, dal calore o dai raggi ultravioletti, li trasforma in un solido vetroso {{c:delcurto:322}}.',
    'Negli usi si può paragonare a {{l:urea-formaldeide|urea-formaldeide}} e {{l:melammina|melammina-formaldeide}}, ma ha meno colori della melammina. Oggi le plastiche alla formaldeide hanno pochi usi, perché i termoplastici si lavorano in molti più modi {{c:lefteri:120}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Un laminato ad alta pressione',
    didascalia: 'Come si fanno i laminati di carta impregnata, il primo dei quali fu la “formica” {{c:delcurto:332-333}}.',
    passi: [
      { titolo: 'Carta kraft', testo: 'più strati' },
      { titolo: 'Impregnazione', testo: 'con adesivi fenolici o melamminici' },
      { titolo: 'Assemblaggio a caldo', testo: 'pressioni tra 70 e 100 bar' },
      { titolo: 'Laminato HPL', testo: 'buone proprietà ed elevata durabilità' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('durezza eccellente', '', L(121)), v('dura', '', D(241))),
    riga('allungamento', ND, ND),
    riga('tenacita', v('alta resistenza all’urto, ma fragile in pareti sottili', '', L('120-121')), ND),
    riga('tmax', v('resistenza al calore eccellente', '', L(121)), v('200', '°C', D(321), { nota: 'resine fenoliche come matrice di compositi' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente stabilità dimensionale', '', L(121)), v('elevata, nei laminati', '', D(333))),
    riga('ottiche', v('marrone semilucido; pochi colori', '', L('120-121')), ND),
    riga('costo', v('1,30', '£/kg', L(121)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L(121)), v('resiste ai solventi', '', D(241))),
    riga('resistenza-uv', ND, ND)
  ],
  noteProprieta: ['È un ottimo isolante elettrico {{c:lefteri:121}} {{c:delcurto:241}}.'],
  pro: [
    'Costa poco {{c:lefteri:120}}.',
    'È robusta e resistente {{c:lefteri:120}}.',
    'Ha un’eccellente stabilità dimensionale {{c:lefteri:120}}.',
    'Non è tossica ed è disponibile ovunque {{c:lefteri:120}}.'
  ],
  contro: [
    'I colori sono pochi {{c:lefteri:120}}.',
    'Può essere fragile {{c:lefteri:120}}.',
    'Non si ricicla {{c:lefteri:120}}.'
  ],
  applicazioni: [
    'Negli oggetti di consumo gli usi sono pochi: la spugna per composizioni floreali, il legante dei pannelli di legno lamellare, posaceneri, tappi di profumo, bocce da bowling, manici di pentole, maniglie di porte, spine e interruttori domestici e piastre dei ferri da stiro a vapore {{c:lefteri:121}}. L’immagine della fonte mostra il manico di una pentola Le Creuset {{c:lefteri:120}}.',
    'Con la carta kraft forma laminati ad alta pressione; il primo fu la “formica”, nata all’inizio del Novecento per sostituire la mica nelle parti elettriche e poi usata per pannelli da interni {{c:delcurto:333}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'colata di resina' },
    { nome: 'lavorazione a macchina e intaglio', gemello: 'lavorazione-cnc' },
    { nome: 'laminati ad alta pressione' }
  ], fonte: '{{c:lefteri:120}} {{c:delcurto:333}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori; tra i nomi commerciali, Bakelite®, Novotex® e Oasis® {{c:lefteri:120-121}}.',
    '**Costo.** 1,70 €/kg {{c:lefteri:121}}.',
    '**Sostenibilità.** Come tutti i termoindurenti non si può rifondere né riformare {{c:lefteri:120}}.'
  ],
  dubbi: [
    'Il Lefteri paragona la resina fenolica a «urea, melamine formaldehyde and urea formaldehyde» (p. 120), ripetendo l’urea: nel testo sono nominate una volta sola.'
  ],
  famiglia: 'Polimeri termoindurenti {{c:lefteri:120}}.'
}));
