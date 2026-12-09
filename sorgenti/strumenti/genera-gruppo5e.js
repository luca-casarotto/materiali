// Gruppo 5e: silice, nitruro di silicio, zirconia (Lefteri pp. 226–231).
'use strict';
const { scrivi, L, D, v, ND, riga, voce, scheda, schemaFusioneCer } = require('./gruppo5-comuni');

// ---------- SILICE ----------
scrivi(scheda({
  slug: 'silice', nome: 'Biossido di silicio (silice)', sigla: 'SiO₂', nomeOriginale: 'Silicon Dioxide (aka Silica and Sand)',
  sintesi: 'La sabbia: una delle sostanze più comuni della Terra, ingrediente di vetro, smalti e cemento, e materia prima di nuove tecniche a bassa energia {{c:lefteri:226}} {{c:lefteri:227}}.',
  inBreve: [
    'La sabbia non è certo nel radar dei designer, ma merita un posto per due progetti molto diversi da cui sono nate nuove tecniche di produzione. Sempre più spesso il futuro sembra passare da nuovi usi di materiali antichi, e inventori con una formazione da designer esplorano sostanze che non si consideravano materiali {{c:lefteri:226}}.',
    'Il mattone biofabbricato, sviluppato da Ginger Krieg Dosier all’American University of Sharjah, negli Emirati Arabi Uniti, unisce batteri, sabbia, sale e urea per ottenere un elemento da costruzione senza il gran calore che di solito serve per i ceramici {{c:lefteri:226}}.',
    'Il progetto SolarSinter di Markus Kayser usa una macchina alimentata solo dal sole per fondere insieme i grani di sabbia e ricavarne oggetti solidi. È più un nuovo processo che un nuovo materiale, ma mostra come i designer guidino la ricerca di materiali alternativi {{c:lefteri:226}}.'
  ],
  struttura: { titolo: 'Dove si trova la silice', paragrafi: [
    'I ceramici tradizionali nascono soprattutto da silicati, composti a base di silice, e da alluminosilicati; la silice è così diffusa che si parla di ceramici silicei e di “industria della silice” {{c:delcurto:175}} {{c:delcurto:176}}. Nell’impasto, di solito sotto forma di sabbia di quarzo, fa da riempitivo inerte: dà al pezzo crudo la resistenza per essere formato e mantenere la forma in cottura, e regola il ritiro {{c:delcurto:176}}.',
    'Nel vetro è il principale formatore: ogni atomo di silicio si lega a quattro di ossigeno in strutture a tetraedro. I vetri comuni sono per circa il 75% silice {{c:delcurto:194}}.',
    'La silice si trova come quarzo nel {{l:granito|granito}} ed è l’ingrediente principale dell’arenaria; ne derivano anche l’aerogel di silice, il vetro e il {{l:cemento|cemento}} Portland, che ne contiene circa il 24% {{c:lefteri:227}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Quanta silice c’è nei vetri e nel cemento', unita: '%',
      didascalia: 'Contenuto di silice di alcuni vetri {{c:delcurto:195}} e del cemento Portland {{c:lefteri:227}}. Dove la fonte dà un intervallo la barra arriva al valore più alto.',
      voci: [
        voce('Vetro di silice', v('99,5', '%', D(195)), { evidenzia: true }),
        voce('Vetro al borosilicato', v('80,5', '%', D(195))),
        voce('Vetro sodico-calcico', v('65–73', '%', D(195))),
        voce('Vetro al piombo', v('51–56', '%', D(195))),
        voce('Cemento Portland', v('circa 24', '%', L(227)))
      ] }
  ],
  proprieta: [
    riga('densita', v('blocco di 0,028 m³ per le piastrelle dello Space Shuttle: meno di 4 kg', '', L(227)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('durezza eccellente', '', L(227)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('1704', '°C', L(227), { nota: 'resistenza alle alte temperature, come la indica la fonte' }), ND),
    riga('conducibilita-termica', v('non conduce; alta resistenza agli shock termici', '', L(227)), ND),
    riga('durabilita', ND, ND),
    riga('ottiche', ND, ND),
    riga('costo', v('impossibile da definire con precisione', '', L(227)), ND)
  ],
  pro: [
    'È durissima {{c:lefteri:226}}.',
    'Resiste alle alte temperature e agli shock termici {{c:lefteri:226}}.',
    'È largamente disponibile {{c:lefteri:226}}.'
  ],
  contro: [
    'I processi per lavorarla in modo nuovo sono ancora in sviluppo {{c:lefteri:226}}.'
  ],
  applicazioni: [
    'È l’ingrediente dominante del vetro, degli smalti ceramici e del cemento. Per la resistenza alla temperatura si usa nelle piastrelle dello Space Shuttle: un blocco leggerissimo di 0,028 m³ pesa meno di 4 kg {{c:lefteri:227}}.',
    'Nei ceramici tradizionali è il maggiore ingrediente dei refrattari e delle ceramiche bianche {{c:delcurto:176}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'sinterizzazione solare della sabbia' },
    { nome: 'colata di fibre di silice in stampo poroso, come nel colaggio', gemello: 'colaggio-ceramico' }
  ], fonte: '{{c:lefteri:226}}' },
  provenienza: [
    '**Provenienza.** Il biossido di silicio è una delle sostanze più comuni della Terra {{c:lefteri:227}}.',
    '**Costo.** Impossibile da definire con precisione {{c:lefteri:227}}.',
    '**Sostenibilità.** La sabbia è ovunque, e i due progetti descritti la trasformano con poca energia {{c:lefteri:226}}.'
  ],
  dubbi: [
    'Il Lefteri (p. 227) dà «High temperature resistance - 1704ºC» senza dire se si tratti di fusione o di temperatura d’impiego: nella tabella è riportato con questa nota e non entra nel grafico delle temperature di fusione.',
    'Il Del Curto tratta la silice come materia prima dei ceramici (pp. 175–176, solo la parte prima del §8.4.2) e dei vetri (pp. 194–195): non dà proprietà della silice in sé, quindi la sua colonna è n.d.'
  ],
  famiglia: 'Ceramici avanzati; per l’altra fonte è la materia prima di ceramici tradizionali e vetri {{c:lefteri:226}} {{c:delcurto:175}}.'
}));

// ---------- NITRURO DI SILICIO ----------
scrivi(scheda({
  slug: 'nitruro-silicio', nome: 'Nitruro di silicio', sigla: '', nomeOriginale: 'Silicon Nitride',
  sintesi: 'Un ceramico avanzato nato per i motori a reazione: resistentissimo a compressione, leggero e liscissimo, è il materiale delle sfere dei cuscinetti {{c:lefteri:228}}.',
  inBreve: [
    'La famiglia dei nitruri e dei carburi comprende alcune delle sostanze artificiali più dure, usate per lo più nell’ingegneria di punta. Il nitruro di silicio sfugge di solito ai designer, in parte per il costo, in parte perché alcune sue qualità non sono ancora arrivate ai prodotti di consumo; ma merita un posto nella loro tavolozza {{c:lefteri:228}}.',
    'In questa famiglia è il terzo materiale più duro. Fu sintetizzato negli anni Sessanta, quando l’esplorazione spaziale produceva molti materiali nuovi, per resistere alle condizioni estreme dei motori a reazione {{c:lefteri:228}}.',
    'Anche tra i materiali superresistenti si distingue. La resistenza a compressione è tale che un pezzo grande come una zolletta di zucchero reggerebbe 80 elefanti; un cavo di 2,5 cm di diametro solleverebbe 50 auto. E se una sua sfera da cuscinetto fosse grande come la Terra, il picco più alto della superficie misurerebbe appena 6 metri {{c:lefteri:228}}.'
  ],
  struttura: { titolo: 'Rispetto all’acciaio', paragrafi: [
    'È tre volte più duro dell’{{l:acciaio|acciaio}} ma più leggero del 60%, con un attrito più basso dell’80%, ed è più rigido della maggior parte dei metalli comuni {{c:lefteri:229}}.',
    'Resiste molto all’usura e agli shock termici e ha un’eccellente resistenza a compressione {{c:lefteri:229}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Il nitruro di silicio rispetto all’acciaio', unita: 'acciaio = 1',
      didascalia: 'Durezza, peso e attrito del nitruro di silicio, fatto 1 il valore dell’acciaio {{c:lefteri:229}}.',
      voci: [
        voce('Acciaio (riferimento)', v('1', '', L(229))),
        voce('Durezza del nitruro', v('tre volte l’acciaio', '', L(229)), { evidenzia: true, numero: 3 }),
        voce('Peso del nitruro', v('60% più leggero', '', L(229)), { evidenzia: true, numero: 0.4 }),
        voce('Attrito del nitruro', v('80% in meno', '', L(229)), { evidenzia: true, numero: 0.2 })
      ] }
  ],
  proprieta: [
    riga('densita', v('più leggero dell’acciaio del 60%', '', L(229)), ND),
    riga('modulo', v('più rigido della maggior parte dei metalli comuni', '', L(229)), ND),
    riga('resistenza', v('altissima a compressione e a trazione; estremamente duro', '', L('228-229')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('adatto a parti di motore ad alta temperatura', '', L(229)), ND),
    riga('conducibilita-termica', v('alta resistenza agli shock termici', '', L(229)), ND),
    riga('durabilita', v('alta resistenza all’usura; attrito dell’80% più basso dell’acciaio', '', L(229)), ND),
    riga('ottiche', v('superficie liscissima', '', L(228)), ND),
    riga('costo', v('alto se prodotto in modo tradizionale; più conveniente se sinterizzato', '', L(229)), ND)
  ],
  pro: [
    'Ha una resistenza a compressione altissima {{c:lefteri:228}}.',
    'Resiste agli shock termici {{c:lefteri:228}}.',
    'Resiste molto all’usura {{c:lefteri:228}}.',
    'È relativamente leggero {{c:lefteri:228}}.'
  ],
  contro: [
    'Si trova solo presso fornitori specializzati {{c:lefteri:228}}.',
    'Prodotto con i metodi tradizionali è carissimo {{c:lefteri:228}}.'
  ],
  applicazioni: [
    'Conta per le sue proprietà fisiche e meccaniche più che per l’aspetto. È ideale per componenti sotto carico e parti di motore, soprattutto ad alta temperatura: il motore principale dello Space Shuttle, missili militari e giroscopi. Si usa anche per i cuscinetti dei mulinelli da pesca in mare, delle bici da corsa, dei pattini e degli skateboard {{c:lefteri:229}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'pressatura a secco e isostatica a caldo e a freddo', gemello: 'pressatura-ceramica' },
    { nome: 'stampaggio a iniezione di polveri ceramiche' },
    { nome: 'estrusione' },
    { nome: 'colaggio', gemello: 'colaggio-ceramico' },
    { nome: 'rettifica con mole diamantate', gemello: 'rettifica-levigatura' }
  ], fonte: '{{c:lefteri:228}}' },
  provenienza: [
    '**Provenienza.** Si trova presso fornitori specializzati in tutto il mondo {{c:lefteri:229}}. Ne esistono vari tipi a seconda di come è consolidato: pressato a caldo, anche isostaticamente, sinterizzato con o senza pressione, o legato per reazione {{c:lefteri:228}}.',
    '**Costo.** La fonte non dà un prezzo al kg. Il costo alto ne ha limitato l’uso in passato, ma il nuovo nitruro sinterizzato è molto più conveniente {{c:lefteri:229}}.',
    '**Sostenibilità.** I nuovi metodi di sinterizzazione accorciano la lavorazione e consumano molta meno energia di quelli tradizionali {{c:lefteri:228}}.'
  ],
  dubbi: [
    'Il Lefteri (p. 228) dà la resistenza a compressione come «4 million psi»: è un’unità non SI e il valore convertito non è nel libro, quindi la scheda la descrive solo a parole.',
    'Nel grafico i valori di peso (0,4) e attrito (0,2) rispetto all’acciaio sono ricavati da «60% lighter» e «80% lower» (p. 229); le etichette riportano le frasi della fonte.',
    'Il Del Curto nomina il nitruro di silicio solo come esempio (p. 20; p. 148 è nei §§6.14–6.18, esclusi): la sua colonna è n.d.'
  ],
  famiglia: 'Ceramici avanzati: nitruri e carburi {{c:lefteri:228}}; il nitruro di silicio è tra i composti puri dei ceramici avanzati {{c:delcurto:20}}.'
}));

// ---------- ZIRCONIA ----------
scrivi(scheda({
  slug: 'zirconia', nome: 'Ossido di zirconio (zirconia)', sigla: '', nomeOriginale: 'Zirconium Oxide (aka Zirconia)',
  sintesi: 'Un ceramico avanzato che sembra metallo lucidato: durissimo, un po’ meno fragile dell’allumina, usato per coltelli, orologi di lusso e stampi che durano dieci volte di più {{c:lefteri:230}}.',
  inBreve: [
    'I ceramici avanzati sono una parte importante del nuovo mercato dei materiali di lusso, sia per l’eco dell’ingegneria di punta sia perché sembrano davvero avanzati: la finitura va da una superficie liscia, opaca e fredda a colori scuri lucidi come cromature colorate {{c:lefteri:230}}.',
    'Il legame con i metalli non è solo visivo. La durezza è uno dei motivi per cui li sostituiscono: i bordi metallici si consumano molto prima. Oltre che per i coltelli da cucina, gli stampi in zirconia servono a tranciare le lattine di {{l:alluminio|alluminio}}: durano 20 mesi senza consumarsi, contro i due degli utensili metallici {{c:lefteri:230}}.',
    'Con l’{{l:allumina|allumina}} è il ceramico avanzato più usato. Le somiglia, ma è un po’ più tenace, cioè meno fragile; si lucida a specchio come il metallo e resiste alla corrosione anche a temperature ben oltre il punto di fusione dell’allumina {{c:lefteri:230}}.'
  ],
  struttura: { titolo: 'Isolante, ma non sempre', paragrafi: [
    'È un eccellente isolante elettrico, ma una sua forma conduttrice si usa nei sensori di ossigeno delle auto {{c:lefteri:231}}. È un’eccezione tra i ceramici: grazie alla conducibilità ionica, questa zirconia traduce in segnale elettrico la concentrazione di ossigeno nel motore {{c:delcurto:172}}.',
    'Lo zircone, un monocristallo di biossido di zirconio, imita il diamante: i gioiellieri li distinguono perché il diamante conduce il calore più del {{l:rame|rame}} {{c:delcurto:172}}.'
  ] },
  schemi: [
    schemaFusioneCer('zirconia', 'la zirconia'),
    { id: 'confronto', titolo: 'Quanto dura uno stampo per lattine', unita: 'mesi',
      didascalia: 'Durata degli stampi per tranciare le lattine di alluminio: in zirconia e in metallo tradizionale {{c:lefteri:230}}.',
      voci: [
        voce('Stampo in zirconia', v('20', 'mesi', L(230)), { evidenzia: true }),
        voce('Stampo in metallo', v('2', 'mesi', L(230)))
      ] }
  ],
  proprieta: [
    riga('densita', v('poco più alta dell’allumina', '', L(231)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('durezza eccellente, il 50% più dell’acciaio', '', L(231)), ND),
    riga('allungamento', v('fragile', '', L(231)), ND),
    riga('tenacita', v('un po’ più tenace dell’allumina', '', L(230)), ND),
    riga('tmax', v('2549', '°C', L(231), { nota: 'punto di fusione' }), ND),
    riga('conducibilita-termica', v('eccellente isolante elettrico; alta resistenza agli shock termici', '', L(231)), v('una sua forma conduce ioni', '', D(172))),
    riga('durabilita', v('buona resistenza alla corrosione; all’usura meno dell’allumina', '', L(231), { daVerificare: true }), ND),
    riga('ottiche', v('lucidabile a specchio, simile al metallo', '', L(230)), ND),
    riga('costo', v('paragonabile agli altri ceramici ad alte prestazioni', '', L(231)), ND)
  ],
  pro: [
    'È un eccellente isolante elettrico {{c:lefteri:230}}.',
    'È durissima {{c:lefteri:230}}.',
    'Resiste alla corrosione {{c:lefteri:230}}.',
    'Si lavora in molti modi {{c:lefteri:230}}.'
  ],
  contro: [
    'È fragile {{c:lefteri:230}}.',
    'Resiste all’usura meno di materiali simili {{c:lefteri:230}}.'
  ],
  applicazioni: [
    'La superficie liscia e fine e la tenacità la rendono ideale per lame e coltelli da cucina. Si usa nei telefoni Vertu, negli orologi Rado e, in una forma che conduce l’elettricità, nei sensori di ossigeno delle auto {{c:lefteri:231}}.',
    'I ceramici conduttori servono nei sensori di ossigeno dei motori, negli elementi riscaldanti dei tostapane e nelle batterie {{c:delcurto:188}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione' },
    { nome: 'pressatura a secco o a umido', gemello: 'pressatura-ceramica' },
    { nome: 'sinterizzazione' },
    { nome: 'rettifica con diamante', gemello: 'rettifica-levigatura' },
    { nome: 'taglio laser', gemello: 'taglio-laser' },
    { nome: 'brasatura ai metalli', gemello: 'brasatura' }
  ], fonte: '{{c:lefteri:230}}' },
  provenienza: [
    '**Provenienza.** La fonte non dà indicazioni proprie: con l’allumina è il ceramico avanzato più usato {{c:lefteri:230}}.',
    '**Costo.** La fonte non dà un prezzo al kg: dipende dal tipo, ed è paragonabile a quello degli altri ceramici ad alte prestazioni {{c:lefteri:231}}.',
    '**Sostenibilità.** Non è tossica ed è improbabile che danneggi l’ambiente {{c:lefteri:230}}.'
  ],
  dubbi: [
    'Il riquadro «Sources» della zirconia nel Lefteri (p. 231) ripete il testo dell’allumina («Alumina is one of the most commonly used materials…»): nella scheda non è stato usato.',
    'Resistenza all’usura della zirconia: a p. 230 il Lefteri la dice maggiore di quella dell’allumina, ma a p. 230 (contro), p. 231 (Key features) e p. 221 (allumina) la dice minore. Nella scheda si riporta «minore», segnato da verificare.',
    'Il Lefteri (p. 231) scrive «2549ºC (46200ºF)»: la conversione in °F è sbagliata, ma non viene mostrata.',
    'Il Lefteri (p. 221) dice la zirconia più cara dell’allumina, a p. 231 «comparable with other high performance ceramics»: non sono la stessa affermazione, quindi non è stato trattato come conflitto.'
  ],
  famiglia: 'Ceramici avanzati, ossidi metallici {{c:lefteri:220}} {{c:delcurto:20}}.'
}));
