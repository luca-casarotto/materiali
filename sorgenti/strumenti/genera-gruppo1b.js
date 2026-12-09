// Genera i JSON delle 11 sottocategorie del gruppo 1. Uso: node genera-gruppo1b.js dati
'use strict';
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const scrivi = d => fs.writeFileSync(path.join(OUT, d.slug + '.json'), JSON.stringify(d, null, 1) + '\n');
const L = p => ({ libro: 'lefteri', pagina: p });
const D = p => ({ libro: 'delcurto', pagina: p });
const v = (val, u, fonte, extra = {}) => Object.assign({ v: val }, u ? { u } : {}, fonte ? { fonte } : {}, extra);
const nd = { v: 'n.d.' };
const t = (val, p) => ({ v: val, fonte: L(p) }); // testo qualitativo dalla fonte principale
const riga = (slug, nome, ...celle) => ({ slug, nome, celle });
const barra = (nome, valore, numero) => Object.assign({ nome, valore }, numero !== undefined ? { numero } : {});
const sterline = (val, p, extra) => v(val, '£/kg', L(p), extra);

// ===================== GROWN =====================
scrivi({
  tipo: 'sottocategoria', slug: 'softwood', titolo: 'Legni di conifera', originale: 'Grown — Softwood',
  descrizione: 'I legni di conifera: densità, costo, provenienza e il rapporto con l’acqua.',
  sintesi: 'Cinque legni di densità medio-bassa, facili da trovare e in genere a prezzo moderato {{c:lefteri:14-23}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'I legni di conifera sono detti anche legni dolci e coprono circa il 40% della produzione mondiale di legno {{c:delcurto:227}}. Il nome indica l’origine botanica, non la durezza: il {{l:tasso|tasso}}, una conifera, è più duro di alcuni legni di latifoglia come la {{l:balsa|balsa}} {{c:delcurto:227}}.',
      'Le densità vanno da circa 380 kg/m³ del {{l:cedro-rosso|cedro rosso}} ai 670 kg/m³ del tasso, che è duro ed elastico {{c:lefteri:15}} {{c:lefteri:23}}. Pino e douglas sono legni da lavoro: il primo è facile da lavorare e si ritira poco, il secondo è rigido e resiste bene a compressione e flessione {{c:lefteri:17}} {{c:lefteri:19}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le cinque schede', intro: ['Ogni legno ha la sua scheda {{c:lefteri:14-23}}.'] },
    { tipo: 'barre', titolo: 'Quanto pesano', unita: 'kg/m³',
      didascalia: 'Densità di ciascun legno. Per il pino la fonte dà un intervallo: la barra arriva al valore più alto {{c:lefteri:14-23}}.',
      voci: [
        barra('Cedro rosso', v('380', 'kg/m³', L(15))),
        barra('Pino', v('390–690', 'kg/m³', L(17)), 690),
        barra('Douglas', v('530', 'kg/m³', L(19))),
        barra('Pioppo', v('448', 'kg/m³', L(21))),
        barra('Tasso', v('670', 'kg/m³', L(23)))
      ] },
    { tipo: 'tabella', titolo: 'Costo e provenienza', colonne: ['Legno', 'Costo', 'Provenienza'],
      intro: ['Per i legni la fonte non dà prezzi al kg, ma indicazioni da usare per confronto {{c:lefteri:14-23}}.'],
      righe: [
        riga('cedro-rosso', 'Cedro rosso', t('prezzo moderato, facile da trovare', 15), t('soprattutto USA orientali e Canada; Uganda, Kenya, Tanzania', 15)),
        riga('pino', 'Pino', t('in genere prezzo moderato', 17), t('Canada, USA, Regno Unito, Europa, Scandinavia; più il clima è freddo, più la crescita è lenta e la qualità alta', 17)),
        riga('douglas', 'Douglas', t('prezzo moderato rispetto ad altri legnami', 19), t('soprattutto USA e Canada', 19)),
        riga('pioppo', 'Pioppo', t('relativamente economico', 21), t('Europa, USA, Canada', 21)),
        riga('tasso', 'Tasso', t('prezzo ragionevole; i pezzi grandi sono rari e possono costare cari', 23), t('Europa, Scandinavia, Algeria, Asia Minore, Himalaya, Birmania', 23))
      ] },
    { tipo: 'riquadro', titolo: 'Il legno e l’acqua', paragrafi: [
      'Il legno assorbe e cede acqua all’ambiente. Le sue proprietà si misurano di solito a un’umidità del 12%; sotto il {{t:punto di saturazione delle fibre|umidità, circa il 30%, sotto la quale l’acqua resta solo nelle pareti delle cellule}} il legno cambia dimensioni quando si asciuga o si bagna {{c:delcurto:228}}.',
      'Il legno appena tagliato può contenere dal 60 al 200% di acqua rispetto al peso secco {{c:delcurto:228}}. Funghi e insetti lo attaccano più facilmente quando è umido: sotto il 20% di umidità il rischio di degrado biologico è basso {{c:delcurto:233}}.'
    ]}
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'hardwood',
  conflitti: ['Balsa, densità: 40 kg/m³ (lefteri p. 47) | circa 0,2 g/cm³ (delcurto p. 231)'], titolo: 'Legni di latifoglia', originale: 'Grown — Hardwood',
  descrizione: 'Tredici legni di latifoglia: densità, costo relativo, derivati del legno.',
  sintesi: 'Tredici legni molto diversi tra loro, dalla balsa leggerissima al bosso pesante e compatto {{c:lefteri:24-49}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'I legni di latifoglia sono detti legni duri e rappresentano circa il 60% della produzione mondiale di legno {{c:delcurto:227}}. Anche qui il nome è botanico: il {{l:pioppo-tremolo|pioppo tremolo}}, per esempio, è più tenero di alcuni legni di conifera come il pino {{c:lefteri:41}}.',
      'Molti si curvano bene a vapore – {{l:frassino|frassino}}, {{l:faggio|faggio}}, acero, {{l:hickory|hickory}}, {{l:betulla|betulla}} – e diversi sono scelti per la venatura e la finitura, come {{l:noce|noce}}, {{l:quercia|quercia}} e frassino {{c:lefteri:27}} {{c:lefteri:29}} {{c:lefteri:31}} {{c:lefteri:35}} {{c:lefteri:37}} {{c:lefteri:39}} {{c:lefteri:49}}.',
      'Nel legno la densità va di pari passo con resistenza e rigidità: più un legno è denso, più è resistente e rigido {{c:delcurto:231-232}}. In natura si va da circa 1,3 g/cm³ del guaiaco a circa 0,2 g/cm³ della {{l:balsa|balsa}} {{c:delcurto:231}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le tredici schede', intro: ['Ogni legno ha la sua scheda {{c:lefteri:24-49}}.'] },
    { tipo: 'barre', titolo: 'Quanto pesano', unita: 'kg/m³',
      didascalia: 'Densità di ciascun legno. Per il teak la fonte dà un intervallo: la barra arriva al valore più alto {{c:lefteri:24-49}}.',
      voci: [
        barra('Tiglio', v('535', 'kg/m³', L(25))),
        barra('Quercia', v('720', 'kg/m³', L(27))),
        barra('Faggio', v('720', 'kg/m³', L(29))),
        barra('Acero', v('720', 'kg/m³', L(31))),
        barra('Teak', v('630–720', 'kg/m³', L(33)), 720),
        barra('Noce', v('610', 'kg/m³', L(35))),
        barra('Betulla', v('580', 'kg/m³', L(37))),
        barra('Frassino', v('680', 'kg/m³', L(39))),
        barra('Pioppo tremolo', v('417', 'kg/m³', L(41))),
        barra('Salice', v('450', 'kg/m³', L(43))),
        barra('Bosso', v('885', 'kg/m³', L(45))),
        barra('Balsa', v('40', 'kg/m³', L(47))),
        barra('Hickory', v('835', 'kg/m³', L(49)))
      ] },
    { tipo: 'riquadro', titolo: 'La densità della balsa', paragrafi: [
      'Per la balsa le due fonti non coincidono: una indica 40 kg/m³ {{cv:lefteri:47}}, l’altra circa 0,2 g/cm³, cioè 200 kg/m³ {{cv:delcurto:231}}. Le riportiamo entrambe.'
    ]},
    { tipo: 'tabella', titolo: 'Costo a confronto', colonne: ['Legno', 'Costo'],
      intro: ['Per i legni non ci sono prezzi al kg, ma confronti: la quercia sta a metà della gamma e il {{l:teak|teak}} costa circa cinque volte tanto {{c:lefteri:27}} {{c:lefteri:33}}.'],
      righe: [
        riga('tiglio', 'Tiglio', t('relativamente economico', 25)),
        riga('quercia', 'Quercia', t('a metà della gamma di prezzo dei legni duri', 27)),
        riga('faggio', 'Faggio', t('prezzo economico', 29)),
        riga('acero', 'Acero', t('prezzo moderato', 31)),
        riga('teak', 'Teak', t('circa cinque volte più caro della quercia', 33)),
        riga('noce', 'Noce', t('costo relativamente alto', 35)),
        riga('betulla', 'Betulla', t('prezzo moderato, simile a quercia e acero', 37)),
        riga('frassino', 'Frassino', t('prezzo moderato, simile alla quercia', 39)),
        riga('pioppo-tremolo', 'Pioppo tremolo', t('relativamente economico', 41)),
        riga('salice', 'Salice', t('massello a prezzo moderato, vimini economici', 43)),
        riga('bosso', 'Bosso', t('tra i legni è caro, perché raro e a crescita lenta', 45)),
        riga('balsa', 'Balsa', t('relativamente economica', 47)),
        riga('hickory', 'Hickory', t('fascia media', 49))
      ] },
    { tipo: 'testo', titolo: 'I derivati del legno', paragrafi: [
      'I derivati del legno si ottengono riducendo il legno in elementi più piccoli e incollandoli di nuovo {{c:delcurto:234}}. Il compensato sovrappone strati sottili, di 1–3 mm, con le fibre orientate in direzioni diverse: più strati ci sono, meno il pannello si comporta diversamente nelle varie direzioni, ma più costa {{c:delcurto:235}}.',
      'Il truciolato ha una densità di 0,5–0,8 g/cm³; l’MDF, fatto di fibre di legno incollate, di 0,5–0,9 g/cm³, con spessori da 2 a 50 mm {{c:delcurto:236}}. Il legno lamellare incolla lamelle con le fibre parallele: si ottengono elementi strutturali di qualsiasi dimensione e forma, anche curvi, più resistenti del legno massiccio {{c:delcurto:236}}.',
      'Con il fuoco il legno forma in superficie uno strato carbonizzato che rallenta la combustione degli strati interni {{c:delcurto:234}}.'
    ]}
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'fibre', titolo: 'Fibre', originale: 'Grown — Fibre',
  descrizione: 'Sei fibre naturali, dalla fibra di cocco alla cellulosa batterica.',
  sintesi: 'Sei materiali fibrosi di origine vegetale o animale, alcuni comuni come la cellulosa, altri ancora sperimentali {{c:lefteri:50-61}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa le accomuna', paragrafi: [
      'Sono materiali rinnovabili e spesso compostabili: la {{l:fibra-cocco|fibra di cocco}} e il {{l:crine|crine}} si possono compostare, la {{l:cellulosa-batterica|cellulosa batterica}} è compostabile e non tossica {{c:lefteri:51}} {{c:lefteri:55}} {{c:lefteri:61}}.',
      'Per la struttura aperta lasciano passare l’aria e isolano dal rumore: è il caso della fibra di cocco e del crine {{c:lefteri:51}} {{c:lefteri:55}}. Il legno stesso è la materia prima della pasta di {{l:cellulosa|cellulosa}} e della carta {{c:delcurto:226}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le sei schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:50-61}}.'] },
    { tipo: 'tabella', titolo: 'Caratteri, costo e disponibilità', colonne: ['Materiale', 'Caratteri principali', 'Costo o disponibilità'],
      righe: [
        riga('fibra-cocco', 'Fibra di cocco', t('compostabile, isola dal rumore, molto tenace', 51), t('scarto dell’industria dell’olio di cocco, facile da trovare; prezzo variabile', 51)),
        riga('corteccia', 'Corteccia', t('organica, resistente all’abrasione e all’acqua, ogni pezzo è unico', 53), v('21', '£/m²', L(53))),
        riga('crine', 'Crine', t('compostabile, ammortizza urti e vibrazioni, antistatico', 55), t('prezzo moderato', 55)),
        riga('cellulosa', 'Cellulosa', t('molto diffusa', 57), t('relativamente economica', 57)),
        riga('seta', 'Seta', t('alto rapporto resistenza/peso, biodegradabile, biocompatibile', 59), t('gli usi descritti sono ancora in fase di ricerca', 59)),
        riga('cellulosa-batterica', 'Cellulosa batterica', t('non tossica, compostabile, antimicrobica', 61), t('in sviluppo, non ancora in commercio', 61))
      ],
      note: ['Il prezzo della corteccia è al metro quadrato, per un tessuto venduto in fogli di circa 2 × 3 m e spesso da 0,5 a 2 mm {{c:lefteri:53}}.'] }
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'animal', titolo: 'Di origine animale', originale: 'Grown — Animal',
  descrizione: 'Cuoio, pelle di pesce, squame e proteine.',
  sintesi: 'Quattro materiali di origine animale: il cuoio, materiale tradizionale, e tre materiali che nascono da scarti o da ricerche recenti {{c:lefteri:62-67}} {{c:lefteri:70-71}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Cuoio e {{l:pelle-pesce|pelle di pesce}} respingono l’acqua e offrono una buona presa; la pelle di pesce ha resistenza a trazione e allo strappo relativamente alte ed è traspirante {{c:lefteri:63}} {{c:lefteri:65}}.',
      'Squame e proteine sono materiali ancora sperimentali: il composito di squame sembra una plastica, si colora facilmente e si scioglie in acqua; la {{l:proteine|plastica da proteine}} è trasparente, fragile e biodegradabile {{c:lefteri:67}} {{c:lefteri:71}}. Molti di questi progetti partono da scarti, come le {{l:squame|squame di pesce}} {{c:lefteri:13}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le quattro schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:62-67}} {{c:lefteri:70-71}}.'] },
    { tipo: 'tabella', titolo: 'Costo e disponibilità', colonne: ['Materiale', 'Costo', 'Disponibilità'],
      righe: [
        riga('cuoio', 'Cuoio', t('molto variabile: dipende da manodopera, qualità, dimensione della pelle e scarti dovuti alla sua forma', 63), t('largamente disponibile', 63)),
        riga('pelle-pesce', 'Pelle di pesce', t('prezzo moderato', 64), t('pesci di mare e d’acqua dolce di tutto il mondo', 65)),
        riga('squame', 'Squame di pesce', nd, t('non ancora in commercio', 67)),
        riga('proteine', 'Proteine', nd, t('in sviluppo, non ancora in commercio', 71))
      ] }
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'plant', titolo: 'Di origine vegetale', originale: 'Grown — Plant',
  descrizione: 'Tredici materiali di origine vegetale, dal sughero al PLA.',
  sintesi: 'Tredici materiali ricavati dalle piante: alcuni tradizionali come sughero, bambù e rattan, altri nati da scarti agricoli o da nuove ricerche {{c:lefteri:68-69}} {{c:lefteri:72-95}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Quasi tutti si rinnovano in fretta: {{l:bambu|bambù}}, {{l:rattan|rattan}}, {{l:paglia|paglia di grano}}, {{l:micelio|micelio}}, {{l:canna-zucchero|canna da zucchero}} e {{l:lattice|lattice}} sono indicati come rapidamente rinnovabili, il {{l:pla|PLA}} come rinnovabile ogni anno {{c:lefteri:75}} {{c:lefteri:77}} {{c:lefteri:81}} {{c:lefteri:85}} {{c:lefteri:87}} {{c:lefteri:91}} {{c:lefteri:95}}.',
      'Alcuni nascono per sostituire materiali da petrolio: il micelio prende il posto delle schiume di {{l:ps|polistirene}}, il PLA e l’{{l:olio-ricino|olio di ricino}} diventano plastiche {{c:lefteri:85}} {{c:lefteri:91}} {{c:lefteri:93}}. Per le plastiche da {{l:alghe|alghe}} la ricerca è ancora esplorativa e mancano dati sulle proprietà {{c:lefteri:69}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le tredici schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:68-69}} {{c:lefteri:72-95}}.'] },
    { tipo: 'tabella', titolo: 'Caratteri e costo', colonne: ['Materiale', 'Caratteri principali', 'Costo'],
      righe: [
        riga('alghe', 'Alghe', t('ricerca in fase esplorativa, nessun dato sulle proprietà', 69), nd),
        riga('sughero', 'Sughero', t('elastico, impermeabile a liquidi e gas, buon isolante termico, biodegradabile', 73), t('relativamente economico', 73)),
        riga('bambu', 'Bambù', t('300–400 kg/m³, ottimo rapporto resistenza/peso', 75), t('relativamente economico', 75)),
        riga('rattan', 'Rattan', t('leggero, molto tenace, resiste allo spacco', 77), t('il prezzo oscilla con i raccolti', 77)),
        riga('canapa', 'Canapa', t('leggera, più resistente e durevole del cotone, biodegradabile', 79), t('relativamente economica, varia con il settore', 79)),
        riga('paglia', 'Paglia di grano', t('leggera, buona durezza superficiale, resine senza emissioni', 81), t('venduta in pannelli: prezzo non confrontabile al kg', 81)),
        riga('fibre-carota', 'Fibre di carota', t('tenacità e rigidità eccellenti', 83), t('fibre molto più economiche di quelle di carbonio o di vetro; il costo sta nel processo', 83)),
        riga('micelio', 'Micelio', t('leggero, naturalmente ignifugo, ammortizza, biodegradabile', 85), t('pari o inferiore alle schiume di polistirene', 85)),
        riga('canna-zucchero', 'Canna da zucchero', t('abbondante, compostabile, vita breve', 87), t('relativamente economica', 87)),
        riga('buccia-arancia', 'Buccia d’arancia', t('resistente, assorbe il suono, compostabile', 89), t('può costare meno dei materiali tipo cartone, simile all’MDF', 89)),
        riga('pla', 'PLA', t('compostabile, trasparente, rigido, poco durevole', 91), t('non ancora competitivo con le plastiche da petrolio', 91)),
        riga('olio-ricino', 'Olio di ricino', t('tenace, resistente, basso attrito', 93), t('più caro di altri oli di semi come girasole e colza', 93)),
        riga('lattice', 'Lattice', t('ottima resilienza e resistenza a trazione, poco resistente a sostanze chimiche e raggi UV', 95), t('prezzo molto variabile', 95))
      ] },
    { tipo: 'riquadro', titolo: 'Sughero e gomma naturale', paragrafi: [
      'Il {{l:sughero|sughero}} è leggerissimo: la sua densità è di 0,10–0,22 g/cm³ {{c:delcurto:237}}. Il Portogallo ne produce circa il 60% del totale mondiale, oltre 300.000 tonnellate l’anno {{c:lefteri:73}}.',
      'Il lattice è la materia prima della gomma naturale, che diventa elastica e stabile con la {{t:vulcanizzazione|reazione con lo zolfo che lega tra loro le catene della gomma}} {{c:delcurto:277}} {{c:lefteri:95}}.'
    ]}
  ],
  dubbi: ['Rattan (p. 77) e lattice (p. 95): Lefteri dà prezzi degli anni ’90 e del 2009/2011, non del 2014/15: non riportati in tabella. Nella scheda del lattice ci sono i prezzi in € di Del Curto (pp. 32 e 278).', 'Paglia di grano (p. 81): prezzo per pannello, non al kg: non riportato.']
});

// ===================== OIL-BASED =====================
scrivi({
  tipo: 'sottocategoria', slug: 'engineering-polymers', titolo: 'Polimeri tecnici', originale: 'Oil-based — Engineering Polymers',
  descrizione: 'Ventuno polimeri tecnici: costo, temperature caratteristiche, densità.',
  sintesi: 'Ventuno plastiche usate dove servono prestazioni particolari: tenacità, resistenza al calore o agli agenti chimici, trasparenza, basso attrito {{c:lefteri:98-139}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Sono materiali scelti per una prestazione: il {{l:pc|PC}} per la trasparenza e la tenacità, la PA per il basso attrito e la resistenza all’abrasione, il {{l:peek|PEEK}} perché conserva le sue proprietà fino a 300 °C, il {{l:ptfe|PTFE}} perché non si attacca a nulla e resiste agli agenti chimici {{c:lefteri:117}} {{c:lefteri:113}} {{c:lefteri:119}} {{c:lefteri:131}}.',
      'Molti sono termoplastici riciclabili, come {{l:abs|ABS}}, PC, PA e {{l:pom|POM}} {{c:lefteri:98}} {{c:lefteri:117}} {{c:lefteri:113}} {{c:lefteri:124}}. Melammina, {{l:fenolica|resina fenolica}} e {{l:urea-formaldeide|urea-formaldeide}} sono invece termoindurenti: non si possono rifondere né riformare {{c:lefteri:110}} {{c:lefteri:120}} {{c:lefteri:138}}. Anche il {{l:silicone|silicone}} non è riciclabile {{c:lefteri:132}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le ventuno schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:98-139}}.'] },
    { tipo: 'barre', titolo: 'Quanto costano', unita: '€/kg', scalaLog: true,
      didascalia: 'Prezzo al kg; dove la fonte dà un intervallo la barra arriva al valore più alto. La scala è logaritmica perché il PEEK costa decine di volte più degli altri {{c:lefteri:98-139}}. Per LCP, PPSU e SMMA la fonte dà solo indicazioni qualitative {{c:lefteri:109}} {{c:lefteri:127}} {{c:lefteri:135}}.',
      voci: [
        barra('ABS', sterline('1,90', 99)), barra('ASA', sterline('3,80', 101)), barra('Acetato di cellulosa', sterline('2–3', 103)),
        barra('EVA', sterline('1,50', 105)), barra('Ionomeri', sterline('2', 107)), barra('LCP', nd),
        barra('Melammina', sterline('1,20', 111)), barra('PA (PA 6)', sterline('2,55', 113)), barra('PBT', sterline('3,20', 115)),
        barra('PC', sterline('2,90', 117)), barra('PEEK', sterline('64', 119)), barra('Fenolica (PF)', sterline('1,30', 121)),
        barra('PCL', sterline('4–5', 123)), barra('POM', sterline('2,35', 125)), barra('PPSU', nd),
        barra('PS', sterline('1,30', 128)), barra('PTFE', sterline('10,25', 131)), barra('Silicone', sterline('5–12', 133)),
        barra('SMMA', nd), barra('TPE', sterline('13', 137)), barra('Urea-formaldeide', sterline('0,64', 139))
      ] },
    { tipo: 'finestre', titolo: 'Le temperature caratteristiche',
      didascalia: 'Per sei polimeri: la transizione vetrosa Tg e, per i semicristallini, la fusione Tm. PS e PC sono amorfi e hanno solo la Tg {{c:delcurto:271}} {{c:delcurto:273}} {{c:delcurto:290}} {{c:delcurto:292}} {{c:delcurto:294-295}}.',
      voci: [
        { nome: 'PS', tg: v('100', '°C', D(271)), tm: nd },
        { nome: 'PC', tg: v('150', '°C', D(273)), tm: nd },
        { nome: 'PA', tg: v('circa 60', '°C', D(290)), tm: v('180–260', '°C', D(290)), tmNumero: 260 },
        { nome: 'POM', tg: v('−70', '°C', D(292)), tm: v('175', '°C', D(292)) },
        { nome: 'PBT', tg: v('20–50', '°C', D(294)), tm: v('230', '°C', D(294)) },
        { nome: 'PTFE', tg: v('−90', '°C', D(295)), tm: v('330', '°C', D(295)) }
      ] },
    { tipo: 'tabella', titolo: 'Densità e costo di sei polimeri', colonne: ['Polimero', 'Densità', 'Costo'],
      intro: ['Per sei polimeri sono disponibili anche densità e prezzo in euro. Quando i prezzi delle due fonti non coincidono li riportiamo entrambi, ciascuno con la sua fonte {{c:delcurto:271-295}}.'],
      righe: [
        riga('ps', 'PS', [v('1,04', 'g/cm³', D(271))], [sterline('1,30', 128), v('1,6', '€/kg', D(271))]),
        riga('pc', 'PC', [v('1,2', 'g/cm³', D(273))], [sterline('2,90', 117), v('3,50', '€/kg', D(273))]),
        riga('pa', 'PA', [v('1,13 (PA 6)', 'g/cm³', D(290))], [sterline('2,55', 113, { nota: 'PA 6' }), v('1,5–2,5', '€/kg', D(290))]),
        riga('pom', 'POM', [v('1,42', 'g/cm³', D(292))], [sterline('2,35', 125), v('2,50', '€/kg', D(292))]),
        riga('pbt', 'PBT', [v('1,31', 'g/cm³', D(294))], [sterline('3,20', 115), v('2,50–4,20', '€/kg', D(294))]),
        riga('ptfe', 'PTFE', [v('2,1–2,3', 'g/cm³', D(295))], [sterline('10,25', 131), v('circa 12', '€/kg', D(295))])
      ] },
    { tipo: 'riquadro', titolo: 'La poliammide e l’acqua', paragrafi: [
      'La {{l:pa|poliammide}} assorbe acqua, e questo ne cambia le dimensioni e le proprietà {{c:lefteri:113}}. Quanto ne assorbe dipende dal tipo: in aria al 50% di umidità la PA 6 arriva al 2,7% e la PA 12 allo 0,7%; immerse fino a saturazione, al 9,5% e all’1,5% {{c:delcurto:290}}.'
    ]}
  ],
  dubbi: ['PBT: il costo Del Curto è 2,50–4,20 €/kg a p. 294 e 2,50–4 €/kg nella Tab. 13.6 a p. 297; si usa il valore del testo.']
});

// ===================== MINED =====================
const tab61 = {
  tipo: 'tabellaSemplice', titolo: 'Sei metalli a confronto', fonte: D(121),
  intro: ['Le proprietà fisiche e le caratteristiche meccaniche indicative dei sei metalli principali, nel metallo commercialmente puro o in lega commerciale {{c:delcurto:121}}.'],
  colonne: ['Proprietà', 'Ferro', 'Rame', 'Alluminio', 'Titanio', 'Magnesio', 'Zinco'],
  righe: [
    ['Densità (g/cm³)', '7,9', '8,9', '2,7', '4,5', '1,7', '7,1'],
    ['Temperatura di fusione (°C)', '1536', '1083', '660', '1668', '650', '420'],
    ['Resistività a 20 °C (µΩ·cm)', '10,1', '1,7', '2,7', '54', '160', '6,60'],
    ['Conducibilità termica (W/m K)', '78,2', '397', '238', '21,6', '7,8', '–'],
    ['Dilatazione termica 20–100 °C (10⁻⁶/K)', '12,1', '17,0', '23,5', '8,9', '23', '31'],
    ['Modulo elastico E (GPa)', '200', '125', '74', '105', '45', '–'],
    ['Sforzo di rottura (MPa)', '400', '235', '260', '275', '152', '160'],
    ['Limite elastico (MPa)', '200', '100', '150', '205', '110', '50'],
    ['Sforzo di rottura massimo delle leghe (MPa)', '1800', '550', '550', '1500', '379', '330']
  ]
};

scrivi({
  tipo: 'sottocategoria', slug: 'metal-non-ferrous', titolo: 'Metalli non ferrosi', originale: 'Mined — Metal: Non Ferrous',
  descrizione: 'Diciassette metalli non ferrosi: costo, proprietà fisiche e meccaniche, metalli leggeri.',
  sintesi: 'Dai metalli preziosi al rame e alle sue leghe, fino ai metalli leggeri come alluminio, magnesio e titanio {{c:lefteri:160-193}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Il gruppo è molto vario: comprende metalli preziosi come {{l:oro|oro}}, {{l:argento|argento}} e {{l:platino|platino}}, metalli d’uso comune come {{l:rame|rame}}, {{l:alluminio|alluminio}} e {{l:zinco|zinco}}, e altri come {{l:tungsteno|tungsteno}}, {{l:stagno|stagno}} e {{l:neodimio|neodimio}} {{c:lefteri:160-189}}.',
      'Qui stanno anche {{l:fibra-carbonio|fibra di carbonio}} e {{l:grafite|grafite}} {{c:lefteri:190-193}}. In un altro modo di classificare i materiali la grafite, come il diamante, è un ceramico {{c:delcurto:172}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le diciassette schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:160-193}}.'] },
    { tipo: 'barre', titolo: 'Quanto costano', unita: '€/kg', scalaLog: true,
      didascalia: 'Prezzo al kg; dove la fonte dà un intervallo la barra arriva al valore più alto. La scala è logaritmica: tra il cromo e l’oro c’è un fattore di circa centomila {{c:lefteri:160-193}}.',
      voci: [
        barra('Oro', sterline('33245', 161)), barra('Argento', sterline('620', 163)), barra('Platino', sterline('30047', 165)),
        barra('Ottone e bronzo', sterline('2,50', 167)), barra('Rame', sterline('4,50', 169)), barra('Cromo', sterline('0,36', 171)),
        barra('Peltro', sterline('30', 173, { daVerificare: true })), barra('Alluminio', sterline('1,28', 175)), barra('Magnesio', sterline('2,55', 177)),
        barra('Tungsteno', sterline('70', 179)), barra('Stagno', sterline('13,80', 181)), barra('Titanio', sterline('13,40–17,90', 183)),
        barra('Neodimio', sterline('51', 185)), barra('Nichel', sterline('22', 187, { daVerificare: true })), barra('Zinco', sterline('1,15', 189)),
        barra('Fibra di carbonio', sterline('22,60', 191)), barra('Grafite', sterline('0,32–2,60', 193))
      ] },
    tab61,
    { tipo: 'testo', titolo: 'Rame e metalli leggeri', paragrafi: [
      'Il rame ha densità 8,96 g/cm³ e fonde a 1083 °C; se ne producono circa 10 milioni di tonnellate l’anno, contro 700 milioni di tonnellate di {{l:acciaio|acciaio}} {{c:delcurto:130}}. Ha resistenza modesta, circa 235 MPa, che la deformazione a freddo porta fino a 395 MPa {{c:delcurto:130}}.',
      'L’alluminio pesa circa un terzo dell’acciaio: per questo si stima che le strutture di aerei ed elicotteri siano fatte per il 90% di leghe di alluminio. Resiste alla corrosione atmosferica e al contatto con gli alimenti, da cui i serramenti e le lattine {{c:delcurto:134}}.',
      'Il {{l:titanio|titanio}} (4,51 g/cm³) pesa circa il 60% dell’acciaio, con proprietà meccaniche paragonabili a quelle dell’{{l:acciaio-inox|acciaio inossidabile}}; è amagnetico e biocompatibile {{c:delcurto:136}}. Il {{l:magnesio|magnesio}} (1,74 g/cm³) è il più leggero tra i metalli, circa due terzi dell’alluminio, ma ha un modulo elastico di 45 GPa contro i 2–4 GPa dei polimeri: per questo si usa in computer portatili, telefoni e cerchioni {{c:delcurto:139}}.',
      'Lo zinco (7,13 g/cm³, fusione a 419,5 °C) entra nell’ottone insieme al rame, ma si usa soprattutto per rivestire l’acciaio e proteggerlo dalla corrosione {{c:delcurto:140}}.'
    ]}
  ],
  dubbi: [
    'Peltro (p. 173) e nichel (p. 187): il prezzo in dollari indicato accanto (20 e 14 $) è più basso di quello in sterline (30 e 22 £), il che è incoerente; si riporta il valore in sterline, segnato «da verificare».',
    'Titanio: modulo elastico 105 GPa nella Tab. 6.1 (p. 121) e 110 GPa nel testo di p. 137; in questa pagina si usa solo la tabella.',
    'Del Curto p. 120: il testo cita «30 GPa del rame» e una densità del magnesio di 1,8, mentre la Tab. 6.1 dà 125 GPa e 1,7 g/cm³; si usa la tabella.'
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'metal-ferrous', titolo: 'Metalli ferrosi', originale: 'Mined — Metal: Ferrous',
  descrizione: 'Ferro, acciaio, acciaio inossidabile e molibdeno: costo e caratteristiche.',
  sintesi: 'Il ferro e le sue leghe, insieme al molibdeno. Dell’acciaio si producono circa 700 milioni di tonnellate l’anno, settanta volte il rame {{c:lefteri:194-201}} {{c:delcurto:130}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Il ferro non si usa quasi mai puro ma in lega con il carbonio e altri elementi. Sotto il 2,06% di carbonio la lega è un {{l:acciaio|acciaio}}, sopra è una ghisa {{c:delcurto:121}}. La densità degli acciai è vicina a quella del ferro, 7,87 g/cm³ {{c:delcurto:121}}.',
      'L’acciaio è tenace, economico, pesante, si corrode e si ricicla {{c:lefteri:201}}. L’{{l:acciaio-inox|acciaio inossidabile}} non si corrode, si lucida a specchio, resiste alle alte temperature ma costa di più {{c:lefteri:199}}. Il ferro è il meno costoso dei metalli {{c:lefteri:195}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le quattro schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:194-201}}.'] },
    { tipo: 'barre', titolo: 'Quanto costano', unita: '€/kg', scalaLog: true,
      didascalia: 'Prezzo al kg; dove la fonte dà un intervallo la barra arriva al valore più alto. Per il ferro non c’è un prezzo numerico {{c:lefteri:194-201}}.',
      voci: [
        barra('Ferro', nd), barra('Molibdeno', sterline('57–76', 197)),
        barra('Acciaio inossidabile', sterline('3,20', 199)), barra('Acciaio', sterline('0,40–0,60', 201))
      ] },
    { tipo: 'testo', titolo: 'Acciai e ghise', paragrafi: [
      'Gli acciai da costruzione sono circa l’80% di tutto l’acciaio prodotto {{c:delcurto:123}}. Per gli acciai di qualità più resistenti, come il Cor-Ten che resiste alla corrosione atmosferica, il limite elastico tipico è di 450 MPa {{c:delcurto:124}}.',
      'Gli acciai inossidabili sono solo il 2% della produzione di acciaio, ma tra i più importanti: con almeno il 12% di {{l:cromo|cromo}} resistono alla corrosione e si usano nell’industria chimica, alimentare e farmaceutica, nell’arredamento e nei casalinghi {{c:delcurto:124}}. Gli austenitici sono oltre il 60% degli inossidabili; il più tipico è l’AISI 304, detto 18/8 o 18/10, e l’aggiunta del 2–3% di {{l:molibdeno|molibdeno}} dà l’AISI 316, più resistente alla corrosione localizzata {{c:delcurto:126}}.',
      'Le ghise sono fragili ma resistono molto a compressione, a volte più degli acciai: si usano per alberi di trasmissione e ingranaggi {{c:delcurto:130}}.'
    ]},
    Object.assign({}, tab61, { titolo: 'Il ferro a confronto con gli altri metalli' })
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'traditional-ceramics', titolo: 'Ceramici tradizionali', originale: 'Mined — Traditional Ceramics',
  descrizione: 'Porcellana, bone china, terraglia, gres, terracotta, cemento, pietre e vetroceramica.',
  sintesi: 'Nove materiali: le ceramiche da tavola e da costruzione, il cemento, due pietre naturali e la vetroceramica {{c:lefteri:202-219}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'I ceramici hanno una densità compresa tra 2 e 2,5 g/cm³ e un modulo elastico alto, 100–400 GPa. Resistono bene a compressione ma poco a trazione: sono fragili {{c:delcurto:180}}. Isolano dal calore e dall’elettricità, non sono magnetici, sopportano alte temperature e non si degradano a contatto con acqua o solventi {{c:delcurto:180}}.',
      'I ceramici tradizionali sono in genere opachi, ma le porcellane più fini, se sottili, diventano traslucide {{c:delcurto:180}}. {{l:porcellana|Porcellana}} e {{l:bone-china|bone china}} sono vitree e resistono all’acqua; la bone china è più bianca e meno fragile della porcellana {{c:lefteri:203}} {{c:lefteri:205}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le nove schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:202-219}}.'] },
    { tipo: 'tabella', titolo: 'Costo a confronto', colonne: ['Materiale', 'Costo'],
      intro: ['Anche per i ceramici la fonte dà confronti e non prezzi al kg: la porcellana costa circa la metà della bone china, ma più di {{l:terraglia|terraglia}}, {{l:gres|gres}} e {{l:terracotta|terracotta}} {{c:lefteri:204}}.'],
      righe: [
        riga('bone-china', 'Bone china', t('cara rispetto agli altri ceramici: materie prime, cottura precisa, produzione accurata', 203)),
        riga('porcellana', 'Porcellana', t('circa la metà della bone china, più di terraglia, gres e terracotta', 204)),
        riga('terraglia', 'Terraglia', t('molto economica', 207)),
        riga('gres', 'Gres', t('varia con la qualità, in genere economico', 209)),
        riga('terracotta', 'Terracotta', t('relativamente economica', 211)),
        riga('cemento', 'Cemento', t('materiale economico, ma costi di produzione alti', 213)),
        riga('granito', 'Granito', t('caro da estrarre e lavorare: duro, con molti scarti', 214)),
        riga('marmo', 'Marmo', t('caro da estrarre: duro, con molti scarti', 217)),
        riga('vetroceramica', 'Vetroceramica', t('relativamente cara', 219))
      ] },
    { tipo: 'testo', titolo: 'Mattoni, terraglia e terracotta', paragrafi: [
      'Mattoni, tegole e tubi di scarico sono prodotti strutturali a base di argilla e coprono almeno il 50% del mercato dei ceramici. Si cuociono a 1050–1100 °C, meno dei ceramici bianchi, e il loro colore, dal marrone chiaro al rosso e al nero, viene dagli ossidi di ferro presenti nelle materie prime {{c:delcurto:182}}.',
      'Un ceramico cotto sotto i 1200 °C si classifica come terraglia; la terracotta è porosa, leggera e cuoce a bassa temperatura {{c:lefteri:207}} {{c:lefteri:211}}.'
    ]}
  ]
});

scrivi({
  tipo: 'sottocategoria', slug: 'advanced-ceramics', titolo: 'Ceramici avanzati', originale: 'Mined — Advanced Ceramics',
  descrizione: 'Allumina, carburi, silice, nitruro di silicio e zirconia: durezza e tenacità.',
  sintesi: 'Sei ceramici progettati per condizioni estreme: durissimi, resistenti all’usura e alle alte temperature {{c:lefteri:220-231}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Sono materiali di durezza eccellente e resistenti all’usura; diversi resistono anche agli sbalzi di temperatura, come il carburo e il {{l:nitruro-silicio|nitruro di silicio}} {{c:lefteri:221}} {{c:lefteri:223}} {{c:lefteri:229}}. {{l:allumina|Allumina}} e {{l:zirconia|zirconia}} sono ottimi isolanti elettrici {{c:lefteri:221}} {{c:lefteri:231}}.',
      'I ceramici avanzati sono circa il 5% di tutti i ceramici prodotti {{c:delcurto:175}}. Quelli strutturali lavorano in ambienti erosivi, corrosivi o molto caldi, e sono promettenti per motori di auto, veicoli aerospaziali e generatori {{c:delcurto:186}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le sei schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:220-231}}.'] },
    { tipo: 'barre', titolo: 'Quanto resistono alle cricche', unita: 'MPa·m½', scalaLog: true,
      didascalia: 'Tenacità a frattura KIC di vetro, ceramici convenzionali, ceramici rinforzati (con particelle, fibre o whisker, oppure per trasformazione di fase) e metalli; dove la fonte dà un intervallo la barra arriva al valore più alto. I ceramici rinforzati restano molto meno tenaci dei metalli, ma migliorano molto rispetto a quelli convenzionali {{c:delcurto:186}}.',
      voci: [
        barra('Vetro', v('1', 'MPa·m½', D(186))),
        barra('Ceramici convenzionali', v('3–4', 'MPa·m½', D(186)), 4),
        barra('Compositi con particelle', v('4–6', 'MPa·m½', D(186)), 6),
        barra('Con trasformazione di fase', v('6–15', 'MPa·m½', D(186)), 15),
        barra('Compositi con fibre', v('8–10', 'MPa·m½', D(186)), 10),
        barra('Compositi con whisker', v('10–25', 'MPa·m½', D(186)), 25),
        barra('Leghe di alluminio', v('30–45', 'MPa·m½', D(186)), 45),
        barra('Acciai', v('60–150', 'MPa·m½', D(186)), 150)
      ] },
    { tipo: 'tabella', titolo: 'Costo', colonne: ['Materiale', 'Costo'],
      intro: ['La fonte dà un prezzo al kg solo per due dei sei materiali {{c:lefteri:221}} {{c:lefteri:225}}.'],
      righe: [
        riga('allumina', 'Allumina', sterline('3,20', 221)),
        riga('carburo-silicio', 'Carburo di silicio', nd),
        riga('carburo-boro', 'Carburo di boro', sterline('50', 225)),
        riga('silice', 'Silice', nd),
        riga('nitruro-silicio', 'Nitruro di silicio', nd),
        riga('zirconia', 'Zirconia', nd)
      ] },
    { tipo: 'riquadro', titolo: 'Dove si trovano', paragrafi: [
      'I ceramici avanzati si trovano nelle valvole dei rubinetti e nelle penne a sfera; i ceramici piezoelettrici generano la scintilla degli accendini {{c:delcurto:187}}. Lo zaffiro, allumina cristallina, protegge le finestre dei lettori di codici a barre {{c:delcurto:189}}.'
    ]}
  ],
  dubbi: ['Del Curto p. 186: la tenacità è scritta in MPa × m^−1/2; l’unità corretta è MPa·m^1/2 e si mostra così.']
});

scrivi({
  tipo: 'sottocategoria', slug: 'glass', titolo: 'Vetri', originale: 'Mined — Glass',
  descrizione: 'Vetro sodico-calcico, borosilicato, al piombo, alluminosilicato e quarzo: composizione, shock termico, proprietà ottiche.',
  sintesi: 'Quattro vetri e un cristallo: dal vetro comune delle finestre a quello sottile e antigraffio degli schermi, fino al quarzo piezoelettrico {{c:lefteri:232-241}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Il vetro è un materiale {{t:amorfo|con atomi o catene disposti senza un ordine regolare}} {{c:delcurto:192}}. È fatto soprattutto di {{l:silice|silice}}, circa il 75% nei vetri comuni, a cui si aggiungono ossidi che ne cambiano le proprietà {{c:delcurto:194}}.',
      'Ha un modulo elastico di 60–90 GPa e una resistenza a trazione molto variabile, da 14 a 175 MPa {{c:delcurto:201}}. Nei vetri comuni l’indice di rifrazione è circa 1,51 e aumenta con gli ioni di metalli pesanti, come nei vetri al piombo {{c:delcurto:205}}.',
      'Il {{l:quarzo-piezo|quarzo piezoelettrico}} è un cristallo naturale: genera una carica elettrica quando viene deformato e cambia forma quando è attraversato da una corrente {{c:lefteri:240-241}}. Lo stesso effetto, nei ceramici piezoelettrici, accende gli accendini {{c:delcurto:187}}.'
    ]},
    { tipo: 'elencoSchede', titolo: 'Le cinque schede', intro: ['Ogni materiale ha la sua scheda {{c:lefteri:232-241}}.'] },
    { tipo: 'barre', titolo: 'Quanto resistono agli sbalzi di temperatura', unita: '°C',
      didascalia: 'Resistenza agli shock termici di tre tipi di vetro {{c:delcurto:203}}. Il vetro sodico-calcico resiste poco agli sbalzi; il borosilicato molto di più {{c:lefteri:233}} {{c:lefteri:235}}.',
      voci: [
        barra('Sodico-calcico', v('50', '°C', D(203))),
        barra('Borosilicato', v('150', '°C', D(203))),
        barra('Di silice', v('1000', '°C', D(203)))
      ] },
    { tipo: 'tabellaSemplice', titolo: 'Tipi di vetro e loro usi', fonte: D(195),
      colonne: ['Vetro', 'Caratteristica', 'Applicazioni'],
      righe: [
        ['Sodico-calcico', 'basso costo, lavorabilità', 'finestre, contenitori, lampadine'],
        ['Di silice', 'dilatazione termica bassissima', 'vetrerie tecniche (Vycor)'],
        ['Al borosilicato', 'dilatazione termica bassa', 'Pyrex'],
        ['Al piombo', 'alto indice di rifrazione', 'cristalleria, schermi per radiazioni'],
        ['Allumino-boro-silicato', 'elevata resistenza chimica', 'contenitori per farmaci e profumi']
      ],
      note: ['Il vetro sodico-calcico ammorbidisce a temperature basse e in pratica non si usa sopra i 300 °C; il vetro di silice arriva fino a 1000 °C ma è difficile e costoso da lavorare {{c:delcurto:195}}.'] },
    { tipo: 'riquadro', titolo: 'Vetro sottile e vetri di sicurezza', paragrafi: [
      'Il {{l:alluminosilicato|vetro alluminosilicato}} resiste molto ai graffi, è robusto e si può fare più sottile; si trova solo in lastre {{c:lefteri:238}}. Il {{l:vetro-piombo|vetro al piombo}} è tra i più pesanti, ha un alto indice di rifrazione ed è abbastanza tenero da incidere {{c:lefteri:237}}.',
      'Contro la fragilità si usano i vetri di sicurezza – armati, temprati o stratificati – che resistono meglio e si rompono in modo meno pericoloso {{c:delcurto:202}}.'
    ]}
  ],
  dubbi: ['Del Curto p. 194: i vetri comuni hanno «circa il 75%» di silice, mentre la Tab. 9.1 (p. 195) dà 65–73% per i sodico-calcici; nel sito resta il «circa 75%» del testo.', 'Del Curto Tab. 9.3 (p. 203): dilatazione del vetro di silice 5,5·10⁻⁶ contro 3,3 del borosilicato, mentre il testo (p. 195) dice che la silice ha il coefficiente più basso: valore non usato.']
});

console.log('ok');
