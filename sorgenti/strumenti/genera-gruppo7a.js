// Gruppo 7a: fibre, prima parte (Lefteri pp. 50–55).
// Uso: node strumenti/genera-gruppo7a.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda } = require('./gruppo6-comuni');

const famFibre = 'Fibre di origine vegetale o animale, rinnovabili e spesso compostabili {{c:lefteri:50-61}}.';

// ---------- FIBRA DI COCCO ----------
scrivi(scheda({
  slug: 'fibra-cocco', nome: 'Fibra di cocco', sigla: '', nomeOriginale: 'Coconut Fibres (Cocos nucifera)',
  sintesi: 'La fibra arruffata che protegge il cocco quando cade: tenace, elastica, traspirante e compostabile, per imbottiture e imballaggi {{c:lefteri:50}} {{c:lefteri:51}}.',
  inBreve: [
    'In una vecchia poltrona con le cuciture aperte si vede spesso un’imbottitura bruna, ruvida e fibrosa: può essere {{l:crine|crine}} gommato o fibra di cocco. Come il {{l:bambu|bambù}}, il cocco sta diventando uno dei simboli dei materiali “verdi”; ma a differenza di altri materiali vegetali, a innovare non è il tronco, è il frutto {{c:lefteri:50}}.',
    'Aprendo un cocco fresco si vede quanto è protetto il seme: dalla buccia dura allo strato arruffato di fibra, che fa da paraurti primitivo perché il guscio non si rompa cadendo dall’albero. Grazie a questo frutto la palma ha fama di albero tra i più produttivi al mondo {{c:lefteri:50}}.',
    'Il guscio duro è servito per piccole piastrelle da pavimento resistenti all’usura. Più nota è la fibra, ruvida, rigida ed elastica, che secca si usa per ogni tipo di imbottitura; secondo un fornitore, anche per imballaggi di uova, profumi e regali di lusso {{c:lefteri:50}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È compostabile; la struttura aperta la rende traspirante e fonoisolante. È resistente, molto tenace, relativamente rigida e buona a trazione; è impermeabile, anche se le fibre si gonfiano in acqua {{c:lefteri:51}}.',
    'Per sfruttarle al meglio le fibre si lavano, si asciugano, si arricciano con una filatura e si fissano al vapore. Poi si possono agugliare, per legarle tra loro, o unire al {{l:lattice|lattice}} in fogli di vari spessori, che si formano in 3D sotto pressa o si fustellano {{c:lefteri:50}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalla fibra al foglio',
    didascalia: 'Le fasi con cui la fibra di cocco diventa un materiale da imbottitura o da imballaggio {{c:lefteri:50}}.',
    passi: [
      { titolo: 'Lavaggio e asciugatura' },
      { titolo: 'Arricciatura', testo: 'con un processo di filatura' },
      { titolo: 'Fissaggio a vapore' },
      { titolo: 'Agugliatura o lattice', testo: 'le fibre si legano; con il lattice, fogli' },
      { titolo: 'Formatura', testo: 'pressatura in 3D o fustellatura' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('relativamente rigida', '', L(51)), ND),
    riga('resistenza', v('buona, soprattutto a trazione', '', L(51)), ND),
    riga('allungamento', v('elastica', '', L(50)), ND),
    riga('tenacita', v('molto tenace', '', L(51)), ND),
    riga('tmax', v('infiammabile: per alcuni usi va trattata con ritardanti di fiamma', '', L(50)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('impermeabile; le fibre si gonfiano in acqua', '', L(51)), ND),
    riga('ottiche', v('bruna, ruvida e arruffata', '', L(50)), ND),
    riga('costo', v('scarto dell’industria dell’olio di cocco; prezzo variabile', '', L(51)), ND)
  ],
  pro: [
    'Lascia passare l’aria e isola dal rumore {{c:lefteri:50}}.',
    'È resistente e tenace {{c:lefteri:50}}.',
    'È molto sostenibile e compostabile {{c:lefteri:50}}.'
  ],
  contro: [
    'È infiammabile: per alcuni usi va trattata con un ritardante di fiamma {{c:lefteri:50}}.'
  ],
  applicazioni: [
    'L’imbottitura che la fibra dà al cocco si trasferisce, per biomimesi, a scarpe, materassi e imbottiti. Spesso è ricoperta di lattice naturale, che aggiunge elasticità, per suole e cuscini. Serve anche per imballaggi, corde e spugne abrasive, si lavora per alimenti e olio e fa da rinforzo naturale nel calcestruzzo, da isolante, da zerbino e da spazzola. Poiché in acqua si gonfia, nelle barche chiude gli spazi tra le tavole {{c:lefteri:51}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'agugliatura' },
    { nome: 'pressatura in forme 3D', gemello: 'stampaggio-compressione' },
    { nome: 'fustellatura', gemello: 'fustellatura' },
    { nome: 'imbottitura', gemello: 'imbottitura' }
  ], fonte: '{{c:lefteri:50}} {{c:lefteri:51}}' },
  provenienza: [
    '**Provenienza.** India e Sri Lanka sono i maggiori coltivatori ed esportatori di cocco {{c:lefteri:51}}.',
    '**Costo.** La fonte non dà un prezzo al kg. Essendo uno scarto agricolo dell’industria dell’olio di cocco è facile da trovare e può sostituire materiali da costruzione più cari, ma il prezzo varia con l’uso {{c:lefteri:51}}.',
    '**Sostenibilità.** A differenza di molti alberi da frutto, la palma porta frutti a diversi gradi di maturazione e ne dà da 50 a 100 all’anno {{c:lefteri:50}}.'
  ],
  dubbi: ['Il nome latino nel Lefteri è stampato «Cocod nucifera» (p. 50): è un refuso per Cocos nucifera. Il Del Curto non nomina la fibra di cocco: la sua colonna è n.d.'],
  famiglia: famFibre
}));

// ---------- CORTECCIA ----------
scrivi(scheda({
  slug: 'corteccia', nome: 'Corteccia', sigla: '', nomeOriginale: 'Tree Bark',
  sintesi: 'Un tessuto ricavato dalla corteccia interna di un albero dell’Uganda: cellulosa pura, senza additivi, tra carta, cuoio e lino {{c:lefteri:52}}.',
  inBreve: [
    'La pelle di un albero è un punto di partenza insolito per un nuovo materiale, ma allargando la rete con cui raccogliamo gli ingredienti della natura scopriamo nuovi modi di usare materiali che esistono già. Questa alternativa ai tessuti tradizionali ha una texture croccante, a metà tra carta, cuoio e lino {{c:lefteri:52}}.',
    'Per capirla bisogna partire dalla produzione. La corteccia viene dalla parte interna del Mutaba, raccolta in aziende agricole certificate in Uganda: è un velo di rafia senza additivi, quindi {{l:cellulosa|cellulosa}} pura. Ogni pezzo è unico e lavorato a mano, con un procedimento simile alla decorticazione della quercia da sughero {{c:lefteri:52}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È organica al 100%; resiste allo strappo contro la direzione della fibra, all’abrasione e all’acqua; ogni pezzo è unico {{c:lefteri:53}}.',
    'Staccata dall’albero, la corteccia si ammorbidisce bollendola e si batte con mazzuoli di legno per stenderla e lisciarla; l’albero impiega circa un anno a rifarla. Si taglia, si confeziona e si lamina come gli altri tessuti {{c:lefteri:52}}.',
    'Nel tronco la corteccia è lo strato esterno che avvolge la parte legnosa {{c:delcurto:227}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalla corteccia al tessuto',
    didascalia: 'Come si ottiene il tessuto di corteccia, dalla raccolta alla ricrescita sull’albero {{c:lefteri:52}}.',
    passi: [
      { titolo: 'Raccolta', testo: 'si stacca la corteccia interna del Mutaba' },
      { titolo: 'Bollitura', testo: 'la corteccia si ammorbidisce' },
      { titolo: 'Battitura', testo: 'con mazzuoli di legno: si stende e liscia' },
      { titolo: 'Tessuto', testo: 'si lavora come gli altri tessuti' },
      { titolo: 'Ricrescita', testo: 'l’albero rifà la corteccia in circa un anno' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('resiste allo strappo contro la fibra', '', L(53)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste all’abrasione e all’acqua', '', L(53)), ND),
    riga('ottiche', v('ogni pezzo è unico; texture tra carta, cuoio e lino', '', L('52-53')), ND),
    riga('costo', v('21', '£/m²', L(53), 'per il Bark Cloth®'), ND)
  ],
  pro: [
    'È versatile {{c:lefteri:52}}.',
    'Resiste allo strappo {{c:lefteri:52}}.',
    'Resiste all’acqua {{c:lefteri:52}}.',
    'È organica al 100% e sostenibile {{c:lefteri:52}}.'
  ],
  contro: [
    'Costa relativamente cara {{c:lefteri:52}}.',
    'Si trova solo presso fornitori specializzati {{c:lefteri:52}}.'
  ],
  applicazioni: [
    'Si usa nella moda per borse, scarpe e cappelli; negli interni per tende e rivestimenti murali; poi per mobili e lampade. Riveste finiture e sedili delle auto e si sperimenta come pannello frontale di prodotti elettronici {{c:lefteri:53}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'taglio e confezione come un tessuto' },
    { nome: 'laminazione', gemello: 'laminazione-compositi' }
  ], fonte: '{{c:lefteri:52}}' },
  provenienza: [
    '**Provenienza.** Questo materiale viene da aziende certificate in Uganda ed è venduto da BarkTex® {{c:lefteri:53}}.',
    '**Costo.** Il Bark Cloth® costa circa 27,42 €/m², con fogli di circa 2 × 3 m e spessori da 0,5 a 2 mm {{c:lefteri:53}}.',
    '**Sostenibilità.** Si produce senza sostanze chimiche e, secondo il produttore, è organico al 100%. La decorticazione si può fare solo con le giuste condizioni di pioggia, sole e stagione {{c:lefteri:52}}.'
  ],
  dubbi: ['Il prezzo è al metro quadrato, non al chilo, e si riferisce a un prodotto commerciale (Bark Cloth®). Il Del Curto parla della corteccia solo come parte del tronco (p. 227).'],
  famiglia: famFibre
}));

// ---------- CRINE ----------
scrivi(scheda({
  slug: 'crine', nome: 'Crine', sigla: '', nomeOriginale: 'Horsehair',
  sintesi: 'Il pelo di cavallo, gommato con il lattice: traspirante, ammortizza urti e vibrazioni, antistatico e compostabile {{c:lefteri:54}} {{c:lefteri:55}}.',
  inBreve: [
    'Il pelo come materia prima non è così strano: è un materiale rinnovabile, e se ne usano tanti tipi, dai pennelli da barba in tasso ai pennelli in crine fino alla lana di pecora. C’è poi l’imbottitura delle poltrone, che da una cucitura aperta mostra il crine bruno e fibroso {{c:lefteri:54}}.',
    'Sempre più aziende cercano materiali naturali e rapidamente rinnovabili. Il pelo si unisce spesso a polimeri che fanno da riempitivo, riducendo il materiale vergine. Di solito questi materiali fibrosi si prestano poco a forme tridimensionali; il crine gommato delle poltrone, che si vede di solito sotto un materasso o dentro una scarpa, potrebbe però diventare un materiale semi-strutturale, che mostra apertamente la sua natura arruffata e gommosa {{c:lefteri:54}}.',
    'Il pelo lascia passare l’aria e tiene caldo. Il crine in particolare è molto resistente e, con le fibre lunghe e la loro superficie, allontana l’umidità dal corpo {{c:lefteri:54}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È compostabile; la struttura aperta lo rende traspirante e fonoisolante. Ammortizza urti e vibrazioni, resiste al degrado, è antistatico, assorbe suono e microonde, ha buone proprietà igroscopiche, è antimicrobico e traspirante {{c:lefteri:55}}.',
    'Si lavora come la {{l:fibra-cocco|fibra di cocco}}: lavaggio, asciugatura, arricciatura con una filatura e fissaggio a vapore, poi agugliatura. Si può trasformare con le tecniche tradizionali delle fibre o mescolare a resine, tra cui il {{l:lattice|lattice}} naturale, per le imbottiture dei mobili {{c:lefteri:54}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'Due forme in commercio',
    didascalia: 'Il primo riquadro elenca le lavorazioni del crine in fogli, il secondo quelle delle fibre sciolte {{c:lefteri:54}} {{c:lefteri:55}}.',
    gruppi: [
      { titolo: 'In fogli e blocchi', voci: ['fustellatura', 'punzonatura', 'taglio di componenti'] },
      { titolo: 'In fibre sciolte', voci: ['stampaggio a compressione', 'forme tridimensionali'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('molto resistente', '', L(54)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('ammortizza urti e vibrazioni', '', L(55)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('tiene caldo', '', L(54)), ND),
    riga('durabilita', v('resiste al degrado; poco resistente a UV e agenti chimici', '', L('54-55')), ND),
    riga('ottiche', v('bruno e fibroso', '', L(54)), ND),
    riga('costo', v('prezzo moderato', '', L(55)), ND)
  ],
  pro: [
    'Lascia passare l’aria e isola dal rumore {{c:lefteri:54}}.',
    'Resiste al degrado {{c:lefteri:54}}.',
    'È molto sostenibile e compostabile {{c:lefteri:54}}.'
  ],
  contro: [
    'Resiste poco ai raggi UV e agli agenti chimici {{c:lefteri:54}}.'
  ],
  applicazioni: [
    'Imbottiture e suole per scarpe; è proposto anche al posto degli imballaggi sintetici e per braccioli, sedie e sedili d’auto. Camper è tra i calzaturifici che lo usano come soletta interna {{c:lefteri:55}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'agugliatura' },
    { nome: 'fustellatura', gemello: 'fustellatura' },
    { nome: 'punzonatura', gemello: 'punzonatura-tranciatura' },
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' }
  ], fonte: '{{c:lefteri:54}}' },
  provenienza: [
    '**Provenienza.** Per la produzione industriale si possono usare molti tipi di pelo, tra cui quello di tasso. Si stampa in varie forme o si compra in fogli e blocchi semilavorati, da cui si tagliano i componenti {{c:lefteri:55}}.',
    '**Costo.** La fonte non dà un prezzo al kg: ha un prezzo moderato {{c:lefteri:55}}.',
    '**Sostenibilità.** È un prodotto rapidamente rinnovabile, che anzi trae vantaggio da raccolte frequenti {{c:lefteri:55}}.'
  ],
  dubbi: ['Il Del Curto non nomina il crine: la sua colonna è n.d.'],
  famiglia: famFibre
}));
