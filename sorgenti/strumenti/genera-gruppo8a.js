// Gruppo 8a: vegetali (Lefteri pp. 80–87).
// Uso: node strumenti/genera-gruppo8a.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, voce } = require('./gruppo6-comuni');

const famPiante = 'Materiali ricavati dalle piante, tradizionali o nati da scarti agricoli e nuove ricerche; quasi tutti si rinnovano in fretta {{c:lefteri:68-69}} {{c:lefteri:72-95}}.';

// ---------- PAGLIA DI GRANO ----------
scrivi(scheda({
  slug: 'paglia', nome: 'Paglia di grano', sigla: '', nomeOriginale: 'Wheat Straw',
  sintesi: 'Pannelli di paglia di grano e sorgo legati con resine senza formaldeide: leggeri, duri in superficie, resistenti all’umidità e privi di emissioni {{c:lefteri:80}} {{c:lefteri:81}}.',
  inBreve: [
    'L’industria del legno è piena di scarti recuperati in nuovi compositi per l’edilizia e gli interni: MDF, truciolare e OSB usano i sottoprodotti della lavorazione del legno, mentre Paralam® e Glulam® uniscono resine e piccoli trefoli di legno in travi resistenti, rigide e stabili. Molti di questi materiali, però, usano come leganti formaldeidi nocive {{c:lefteri:80}}.',
    'L’azienda statunitense Kirei è andata oltre: recupera materiali agricoli che si rinnovano in fretta, come paglia di grano e gusci di girasole, e li lega con una resina senza formaldeide. Tra i suoi prodotti, Kirei Board™ e Wheatboard™ uniscono paglia di grano ed erba di sorgo: segno che l’agricoltura punta a sostituire nella produzione industriale non solo il legno, ma anche i polimeri {{c:lefteri:80}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È relativamente leggera, si rinnova in fretta, usa resine senza emissioni, ha una buona durezza superficiale e resiste bene all’umidità {{c:lefteri:81}}.',
    'Si lavora a macchina e si rifinisce bene, come i materiali più tradizionali, ma consuma meno gli utensili. Si trova in pannelli di varie misure e spessori {{c:lefteri:80}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'Pannelli da scarti: due strade',
    didascalia: 'Il primo riquadro elenca i pannelli ricavati dagli scarti del legno, spesso legati con formaldeidi; il secondo i materiali agricoli dei pannelli Kirei, legati con resine senza formaldeide {{c:lefteri:80}}.',
    gruppi: [
      { titolo: 'Da scarti del legno', voci: ['MDF', 'truciolare', 'OSB (scaglie orientate)', 'Paralam® e Glulam®', 'leganti spesso a base di formaldeide'] },
      { titolo: 'Da scarti agricoli', evidenzia: true, voci: ['paglia di grano', 'gusci di girasole', 'erba di sorgo', 'resine senza formaldeide'] }
    ] } ],
  proprieta: [
    riga('densita', v('relativamente leggera', '', L(81)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('buona durezza superficiale', '', L(81)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona resistenza all’umidità', '', L(81)), ND),
    riga('ottiche', v('poco attraente: adatta soprattutto a pannelli interni', '', L(80)), ND),
    riga('costo', v('venduta in pannelli: prezzo non confrontabile al kg', '', L(81)), ND)
  ],
  pro: [
    'È leggera e dura {{c:lefteri:80}}.',
    'Si lavora facilmente {{c:lefteri:80}}.',
    'Resiste all’umidità {{c:lefteri:80}}.',
    'Non emette composti organici volatili {{c:lefteri:80}}.',
    'È rinnovabile {{c:lefteri:80}}.'
  ],
  contro: [
    'Non è attraente, quindi si usa soprattutto per pannelli interni {{c:lefteri:80}}.'
  ],
  applicazioni: [
    'Wheatboard™ è un pannello per interni con tutti gli usi tipici di questi materiali: scuole, musei, ospedali, case di riposo, laboratori, biblioteche e altri edifici pubblici; poi falegnameria generica, armadi, rivestimenti e pareti divisorie, piani di lavoro e mobili per ufficio, sempre in usi non strutturali {{c:lefteri:81}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione meccanica', gemello: 'lavorazione-cnc' },
    { nome: 'giunzioni e mobili', gemello: 'giunzioni-legno' }
  ], fonte: '{{c:lefteri:80}}' },
  provenienza: [
    '**Provenienza.** Il prodotto si compra dalla statunitense Kirei {{c:lefteri:80}}.',
    '**Costo.** La fonte dà solo il prezzo di un pannello intero, non al kg, quindi non è confrontabile con gli altri materiali {{c:lefteri:81}}.',
    '**Sostenibilità.** Secondo il produttore, Wheatboard™ usa la parte di scarto del grano, dopo la raccolta di quella commestibile, che altrimenti finirebbe in discarica. Non usa {{l:urea-formaldeide|urea-formaldeide}} e non rilascia composti organici volatili nell’aria {{c:lefteri:80}}.'
  ],
  dubbi: ['Il prezzo del Lefteri è per pannello (spessori 13 mm o 2 cm, 1,2 × 2,4 m, p. 81), non al kg: come nella pagina dei materiali vegetali non è riportato. Il Del Curto non parla di paglia di grano: la sua colonna è n.d.'],
  famiglia: famPiante
}));

// ---------- FIBRE DI CAROTA ----------
scrivi(scheda({
  slug: 'fibre-carota', nome: 'Fibre di carota', sigla: '', nomeOriginale: 'Carrot Fibres',
  sintesi: 'Nanofibre di cellulosa ricavate dagli scarti delle carote: un composito rinnovabile, tenacissimo e rigido, venduto come Curran® {{c:lefteri:82}} {{c:lefteri:83}}.',
  inBreve: [
    'I compositi sembrano materiali avanzati, perché molti sono nati per l’aerospazio, il militare o la Formula 1, e il disegno a spina di pesce della {{l:fibra-carbonio|fibra di carbonio}} è entrato tra i materiali di lusso. Ma un composito di fibre di carota può dirsi avanzato? {{c:lefteri:82}}',
    'Sempre più piante guidano l’innovazione: l’amido di mais e delle bucce di patata, le fibre di {{l:canapa|canapa}}, l’{{l:olio-ricino|olio di ricino}}, la {{l:corteccia|corteccia}} e le {{l:alghe|alghe}}. Le loro applicazioni non sono più viste come rurali, ma portano novità radicali nel mondo dei compositi avanzati {{c:lefteri:82}}.',
    'La novità è usare fibre di carote e di altre radici, che si rinnovano in fretta, al posto del petrolio da cui nasce la fibra di carbonio. Nel Curran® servono comunque circa il 20% di petrolio e l’80% di fibre di carota. David Hepworth ed Eric Whale lo hanno messo a punto per sfruttare le nanofibre delle radici: le carote si riducono meccanicamente in particelle minutissime, in una poltiglia da cui si estraggono le fibre {{c:lefteri:82}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si produce a bassa temperatura, viene da una fonte rinnovabile, ha un alto rapporto resistenza-peso e tenacità e rigidità eccezionali {{c:lefteri:83}}.',
    'Allo stato iniziale il Curran® è una pasta simile al purè, con il 93% d’acqua e il 7% di fibre di {{l:cellulosa|cellulosa}}, che si mescola a polimeri diversi. Essendo semiliquido si unisce facilmente a pitture, rivestimenti e resine, ed è compatibile con molte resine comuni come epossidiche, poliuretaniche e poliestere. Si trova anche in polvere, in fogli e in feltro {{c:lefteri:82}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalla carota al composito',
    didascalia: 'Come si ottiene il Curran® dagli scarti delle carote, e in che forme si vende {{c:lefteri:82}} {{c:lefteri:83}}.',
    passi: [
      { titolo: 'Scarti di carote', testo: 'dall’industria alimentare' },
      { titolo: 'Frantumazione meccanica', testo: 'particelle minutissime in una poltiglia' },
      { titolo: 'Estrazione delle fibre' },
      { titolo: 'Pasta', testo: '93% acqua, 7% fibre di cellulosa' },
      { titolo: 'Fogli essiccati', testo: '85% fibre, 15% resina' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('rigidità eccezionale', '', L(83)), ND),
    riga('resistenza', v('alto rapporto resistenza-peso', '', L(83)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenacità eccezionale', '', L(83)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', ND, ND),
    riga('costo', v('fibre molto più economiche di quelle di carbonio o di vetro; il costo sta nel processo', '', L(83)), ND)
  ],
  pro: [
    'Ha un alto rapporto resistenza-peso {{c:lefteri:82}}.',
    'È tenace {{c:lefteri:82}}.',
    'Ha una buona rigidità {{c:lefteri:82}}.',
    'È sostenibile {{c:lefteri:82}}.'
  ],
  contro: [
    'Per ora si trova solo presso pochi fornitori {{c:lefteri:82}}.'
  ],
  applicazioni: [
    'CelluComp lo studia come additivo per pitture e rivestimenti, dove addensa e migliora le proprietà meccaniche. I fogli sminuzzati fanno da feltro in stampi 3D, con formatura sotto vuoto o per trasferimento di resina. La pasta, essiccata in fogli sottili, dà laminati per pannelli pieni, strati di sci e skateboard o pelli sopra anime in schiuma: con l’85% di fibre orientate a caso e il 15% di resina, le proprietà meccaniche sono notevoli {{c:lefteri:83}}. L’immagine della fonte mostra una canna da pesca in Curran® e fibra di carbonio {{c:lefteri:82}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'formatura sotto vuoto e trasferimento di resina', gemello: 'laminazione-compositi' },
    { nome: 'laminati in fogli', gemello: 'laminazione-compositi' }
  ], fonte: '{{c:lefteri:83}}' },
  provenienza: [
    '**Provenienza.** Per ora la tecnologia è solo della britannica CelluComp {{c:lefteri:83}}.',
    '**Costo.** La fonte non dà un prezzo: secondo CelluComp il costo sta soprattutto nel processo che produce il composito, non nelle fibre, che costano ancora molto meno di quelle di carbonio o di vetro {{c:lefteri:83}}.',
    '**Sostenibilità.** Il Curran® si ricava dagli scarti di carote dell’industria alimentare, quindi non toglie terreno alle colture alimentari {{c:lefteri:82}}.'
  ],
  dubbi: ['Il Del Curto non parla di fibre di carota: la sua colonna è n.d.'],
  famiglia: famPiante
}));

// ---------- MICELIO ----------
scrivi(scheda({
  slug: 'micelio', nome: 'Micelio', sigla: '', nomeOriginale: 'Mycelium',
  sintesi: 'La rete di filamenti che fa da radice ai funghi, fatta crescere in uno stampo in pochi giorni: leggera, ammortizzante, ignifuga e biodegradabile, al posto delle schiume plastiche {{c:lefteri:84}} {{c:lefteri:85}}.',
  inBreve: [
    'Cresce in fretta, consuma poca acqua, si composta e non toglie al pianeta nulla che non si possa restituire: sembra un materiale miracoloso, capace di rendere inutili le schiume plastiche da imballaggio {{c:lefteri:84}}.',
    'Ecovative, un’azienda fondata da designer, usa il {{t:micelio|l’apparato che fa da radice ai funghi}}, una rete di cellule filiformi, per sostituire le schiume plastiche. Come per la {{l:cellulosa-batterica|cellulosa batterica}}, si salta un passaggio della produzione: il materiale cresce direttamente nella forma che serve {{c:lefteri:84}}.',
    'Il prodotto, EcoCradle®, cresce al buio in cinque-sette giorni, senza acqua né derivati del petrolio. Nasce dall’idea che le schiume da imballaggio vengono dal petrolio, che impiega oltre 65 milioni di anni a formarsi, e servono per prodotti che durano pochissimo {{c:lefteri:84}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Una volta cresciuto ha proprietà simili a quelle delle schiume plastiche espanse, a un costo simile. Isola dal suono, dal calore e dagli urti ed è ignifugo di Classe 1. È morbido e resistente circa quanto le schiume di {{l:eps|polistirene espanso}} a bassa densità, ma meno durevole, salvo se unito ad altri materiali {{c:lefteri:84}}.',
    'È leggero, naturalmente ignifugo, ammortizzante, economico, isolante e assorbe gli urti; consuma poca acqua, si rinnova in fretta, è biodegradabile e a emissioni di carbonio neutre {{c:lefteri:85}}.',
    'Poiché cresce invece di essere fabbricato, le lavorazioni sono poche, ma quasi ogni forma si può far crescere in uno stampo in circa una settimana. È adatto a forme piene: per ora le pareti più sottili sono di circa 13 mm, ma si lavora a un materiale molto più sottile {{c:lefteri:84}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Un imballaggio che cresce',
    didascalia: 'Come si ottiene EcoCradle®: il materiale cresce direttamente nella forma che serve {{c:lefteri:84}}.',
    passi: [
      { titolo: 'Stampo', testo: 'quasi ogni forma, pareti da circa 13 mm' },
      { titolo: 'Crescita al buio', testo: 'cinque-sette giorni' },
      { titolo: 'Niente acqua né petrolio' },
      { titolo: 'Schiuma naturale', testo: 'simile al polistirene espanso' }
    ] } ],
  proprieta: [
    riga('densita', v('leggero', '', L(85)), ND),
    riga('modulo', v('morbido', '', L(84)), ND),
    riga('resistenza', v('circa come il polistirene espanso a bassa densità', '', L(84)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('ammortizza e assorbe gli urti', '', L(85)), ND),
    riga('tmax', v('ignifugo di Classe 1', '', L(84)), ND),
    riga('conducibilita-termica', v('buon isolante termico', '', L('84-85')), ND),
    riga('durabilita', v('meno durevole del polistirene espanso; biodegradabile', '', L('84-85')), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('pari o inferiore alle schiume di polistirene espanso', '', L(85)), ND)
  ],
  pro: [
    'Costa poco {{c:lefteri:84}}.',
    'Assorbe bene gli urti e isola {{c:lefteri:84}}.',
    'È un’ottima alternativa agli imballaggi in plastica {{c:lefteri:84}}.',
    'È sostenibile al 100% {{c:lefteri:84}}.'
  ],
  contro: [
    'Le possibilità di produzione sono limitate {{c:lefteri:84}}.',
    'È poco disponibile {{c:lefteri:84}}.'
  ],
  applicazioni: [
    'Ecovative propone usi che vanno ben oltre l’imballaggio: blocchi isolanti e pannelli acustici per l’edilizia, candele e vasi per erbe aromatiche e molti usi delle schiume plastiche nelle auto {{c:lefteri:85}}. Serve anche per prodotti usa e getta di grandi dimensioni e dove serve un composito leggero {{c:lefteri:84}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'crescita in stampo' }
  ], fonte: '{{c:lefteri:84}}' },
  provenienza: [
    '**Provenienza.** C’è un solo fornitore {{c:lefteri:85}}.',
    '**Costo.** La fonte non dà un prezzo al kg: costa quanto le schiume di polistirene espanso, o anche meno {{c:lefteri:85}}.',
    '**Sostenibilità.** EcoCradle® nasce per ridurre scarti e plastica. È del tutto biodegradabile, ma per avviare la biodegradazione servono gli organismi del suolo e un’esposizione prolungata all’acqua {{c:lefteri:84}}.'
  ],
  dubbi: [
    'Il Lefteri chiama l’azienda sia «Evocative» sia «Ecovative» (p. 84): il nome corretto, usato anche a p. 85, è Ecovative.',
    'Il Del Curto non parla di micelio: la sua colonna è n.d.'
  ],
  famiglia: famPiante
}));

// ---------- CANNA DA ZUCCHERO ----------
scrivi(scheda({
  slug: 'canna-zucchero', nome: 'Canna da zucchero', sigla: '', nomeOriginale: 'Sugarcane',
  sintesi: 'La coltura più grande del mondo: dallo zucchero si possono stampare oggetti che tornano alla terra, e la bagassa diventa carta e mobili {{c:lefteri:86}} {{c:lefteri:87}}.',
  inBreve: [
    'Lo zucchero è l’estratto evaporato e cristallizzato del fusto della canna. È una fonte importante di biocarburanti, ma non sembra un punto di partenza per il design. Il designer Emiliano Godoy, studiando al Pratt Institute di Brooklyn nel 2003, ne vide il potenziale per prodotti temporanei {{c:lefteri:86}}.',
    'Cresciuto a Città del Messico, si ispirò alla calaverita de azúcar, il teschio di zucchero del Giorno dei Morti: zucchero, cremor tartaro e acqua quanto basta per la consistenza della sabbia bagnata, stampati a forma di teschio e lasciati come offerta ai defunti. Godoy legò questo rito al pensiero “dalla culla alla culla” di William McDonough e Michael Braungart {{c:lefteri:86}}.',
    'I suoi prodotti, tra cui un tee da golf, piattelli per il tiro, un portacandele e una lampada, sono fatti quasi solo di zucchero: buttati via, tornano alla terra come “nutriente biologico”. Così non servono nemmeno i sistemi di raccolta dei rifiuti, che a loro volta consumano risorse {{c:lefteri:86}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È abbondante, si rinnova in fretta, è compostabile e dura poco {{c:lefteri:87}}.',
    'I fusti si schiacciano per estrarne il succo, che si concentra con la bollitura, si cristallizza e si chiarifica. I prodotti di Godoy sono fatti con una forma di stampaggio a compressione {{c:lefteri:86}}.'
  ] },
  schemi: [ { id: 'confronto', titolo: 'Quanta canna si produce', unita: 't', scalaLog: true,
    didascalia: 'Produzione del 2011 in Brasile, primo produttore mondiale sia di canna da zucchero sia di arance, secondo la FAO {{c:lefteri:87}}. La scala è logaritmica.',
    voci: [
      voce('Canna da zucchero', v('734.006.000', 't', L(87)), { numero: 734006000, evidenzia: true }),
      voce('Arance', v('19.000.000', 't', L(87)), { numero: 19000000 })
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('vita breve; biodegradabile al 100%', '', L('86-87')), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('relativamente economica', '', L(87)), ND)
  ],
  pro: [
    'È versatile {{c:lefteri:86}}.',
    'È molto abbondante {{c:lefteri:86}}.',
    'È biodegradabile al 100% {{c:lefteri:86}}.'
  ],
  contro: [
    'Dura poco {{c:lefteri:86}}.'
  ],
  applicazioni: [
    'L’uso principale è il saccarosio, ma se ne ricavano altri prodotti. Per il designer è utile la bagassa, la fibra legnosa che resta della canna, usata per polpa e prodotti di carta; sempre più importante è l’etanolo, sottoprodotto dello zucchero e uno dei principali biocarburanti {{c:lefteri:87}}. Le fibre di bagassa servono anche per i mobili {{c:lefteri:86}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'polpa di bagassa', gemello: 'polpa-carta' }
  ], fonte: '{{c:lefteri:86}} {{c:lefteri:87}}' },
  provenienza: [
    '**Provenienza.** Si coltiva in piantagioni a Cuba, in Indonesia, in Sud America, alle Hawaii e in alcuni stati del sud degli Stati Uniti. Per la FAO è la coltura più grande del mondo: nel 2011 il solo Brasile, primo produttore, ne ha prodotte circa 734 milioni di tonnellate, contro 19 milioni di tonnellate di arance {{c:lefteri:87}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economica {{c:lefteri:87}}.',
    '**Sostenibilità.** Con prodotti durevoli e non durevoli biodegradabili al 100%, lo smaltimento entra nel progetto: ogni prodotto prima o poi si butta, e non servono recupero e stoccaggio dei rifiuti. La canna è anche tra le piante più efficienti come fonte di biocarburante {{c:lefteri:86}}.'
  ],
  dubbi: ['Il Del Curto non parla di canna da zucchero: la sua colonna è n.d. Il valore di 734.006.000 t riguarda il solo Brasile, non la produzione mondiale (p. 87).'],
  famiglia: famPiante
}));
