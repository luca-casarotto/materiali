// Gruppo 9c: polimeri tecnici (Lefteri pp. 132–139).
// Uso: node strumenti/genera-gruppo9c.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda } = require('./gruppo6-comuni');

// ---------- SILICONE ----------
scrivi(scheda({
  slug: 'silicone', nome: 'Silicone', sigla: '', nomeOriginale: 'Silicone', gruppoRighe: 'polimeri',
  sintesi: 'Più che un materiale, un ingrediente che migliora gli altri: la gomma siliconica è morbida, calda al tatto, inerte e regge da −100 °C a temperature altissime {{c:lefteri:132}} {{c:delcurto:278}}.',
  inBreve: [
    'Parlare di siliconi significa parlare di qualcosa che potenzia e rende possibili altri materiali, più che di un materiale preciso. Nascono dal silicio, uno degli elementi più abbondanti sulla Terra, e danno valore a molti prodotti grazie alla resistenza alla temperatura e a un tatto caldo, morbido e gommoso {{c:lefteri:132}}.',
    'Un prodotto innovativo che ne sfrutta le qualità è Sugru: una pasta modellabile che indurisce da sola e permette di adattare oggetti esistenti, per esempio dando al manico di un utensile una presa comoda e antiscivolo {{c:lefteri:132}}.',
    'Così versatili, i siliconi migliorano inchiostri, vernici, tessuti, rivestimenti e naturalmente la gomma siliconica, e si abbinano ad altri materiali. Nel 1943 Corning Glass e Dow Chemical iniziarono a produrre gomma siliconica di carbonio, idrogeno, ossigeno e silicio {{c:lefteri:132}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La gomma siliconica, o polidimetilsilossano, è uno degli {{t:elastomeri|polimeri con Tg sotto la temperatura ambiente e modulo elastico dell’ordine del MPa, che recuperano in modo totale e immediato la deformazione}} reticolati chimicamente; non si reticola con lo zolfo ma con altri agenti. Ha la Tg più bassa della tabella degli elastomeri, −100 °C, e la massima temperatura d’impiego più alta, 300 °C {{c:delcurto:275}} {{c:delcurto:278}}.',
    'È flessibilissimo e piacevole al tatto, dall’aspetto traslucido come l’acqua fino a colori del tutto opachi; il campo di temperature d’impiego va da −100 a +250 °C. È chimicamente inerte e, con la flessibilità, adatto a usi medici come protesi e cuscini ortopedici {{c:lefteri:132}}.',
    'Si stampa a iniezione, si estrude, si calandra, si soffia, si stampa per rotazione e si stampa come inchiostro {{c:lefteri:132}}.'
  ] },
  schemi: [ { id: 'scalaTemperature', titolo: 'Il silicone sulla scala delle temperature',
    didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg e massima temperatura d’impiego della gomma siliconica {{c:delcurto:278}}. Un’altra fonte dà un campo d’impiego da −100 a +250 °C {{c:lefteri:132}}.' } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('flessibilità eccellente', '', L(132)), v('dell’ordine del MPa, come tutti gli elastomeri', '', D(275))),
    riga('resistenza', ND, v('resistenza all’abrasione e alla lacerazione scarse', '', D(278))),
    riga('allungamento', v('flessibilissimo', '', L(132)), ND),
    riga('tenacita', v('assorbe gli urti', '', L(132)), ND),
    riga('tmax', v('250', '°C', L(132), { nota: 'campo d’impiego da −100 a +250 °C' }), v('300', '°C', D(278))),
    riga('conducibilita-termica', v('caldo al tatto', '', L(132)), ND),
    riga('durabilita', v('chimicamente inerte', '', L(132)), v('ottima resistenza a ossigeno e ozono', '', D(278))),
    riga('ottiche', v('da traslucido come l’acqua a colori opachi; si colora facilmente', '', L(132)), ND),
    riga('costo', v('5–12', '£/kg', L(133), { nota: 'secondo il grado' }), ND),
    riga('tg', ND, v('−100', '°C', D(278))),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L(132)), v('ottima ai solventi, discreta agli idrocarburi', '', D(278))),
    riga('resistenza-uv', ND, v('ottima', '', D(278)))
  ],
  pro: [
    'È estremamente versatile {{c:lefteri:132}}.',
    'Resiste molto bene al calore e agli agenti chimici {{c:lefteri:132}} {{c:delcurto:278}}.',
    'Si produce con molte tecniche {{c:lefteri:132}}.',
    'È disponibile ovunque {{c:lefteri:132}}.'
  ],
  contro: [
    'Costa relativamente tanto {{c:lefteri:132}}.',
    'Può essere difficile da stampare {{c:lefteri:132}}.',
    'Non si ricicla {{c:lefteri:132}}.',
    'Resiste poco all’abrasione e alla lacerazione {{c:delcurto:278}}.'
  ],
  applicazioni: [
    'Gli usi sono moltissimi, secondo la forma: sigillante negli imballaggi e in bagno, base di inchiostri per tessuti che non si crepano quando si tendono, oggetti per alte temperature come le teglie da forno {{c:lefteri:133}}. In medicina, protesi e cuscini ortopedici {{c:lefteri:132}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione e calandratura' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'stampaggio rotazionale', gemello: 'stampaggio-rotazionale' },
    { nome: 'stampa di inchiostri', gemello: 'serigrafia' }
  ], fonte: '{{c:lefteri:132}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori {{c:lefteri:133}}.',
    '**Costo.** Da 6,53 a 15,67 €/kg, secondo il grado {{c:lefteri:133}}.',
    '**Sostenibilità.** Non è riciclabile né biodegradabile, ma negli impianti di depurazione viene assorbito dai solidi delle acque di scarico {{c:lefteri:132}}.'
  ],
  conflitti: [
    'Silicone, massima temperatura d’impiego: 250 °C (lefteri p. 132) | 300 °C (delcurto p. 278)'
  ],
  dubbi: [
    'Il Lefteri converte −100 °C in «212 ºF» (p. 132): la conversione è sbagliata; è riportato solo il valore in °C.',
    'La Tab. 13.3 del Del Curto (p. 278) non dà il prezzo del silicone: la cella è n.d.'
  ],
  famiglia: 'Elastomeri reticolati chimicamente {{c:delcurto:278}}.'
}));

// ---------- SMMA ----------
scrivi(scheda({
  slug: 'smma', nome: 'Stirene-metilmetacrilato', sigla: 'SMMA', nomeOriginale: 'SMMA (Styrene Methyl Methacrylate)', gruppoRighe: 'polimeri',
  sintesi: 'Una plastica trasparente della famiglia degli stireni, più facile ed economica da stampare dell’acrilico: limpida, tenace e adatta a forme complesse {{c:lefteri:134}} {{c:lefteri:135}}.',
  inBreve: [
    'La trasparenza seduce: chi ha visto lavorare il vetro ricorda le masse limpide e pesanti che si fondono, si piegano e si attorcigliano. Ma la trasparenza può anche essere onesta, perché dietro un materiale trasparente tutto è in vista. Apple usò un {{l:pc|policarbonato}} traslucido nei primi iMac per mostrare la tecnologia interna, con colori vivaci che attenuavano il disordine dei componenti; il contenitore trasparente dell’aspirapolvere Dyson rassicura che lo sporco è chiuso dentro {{c:lefteri:134}}.',
    'Lo SMMA fa parte della famiglia degli stireni, con {{l:ps|polistirene}}, {{l:abs|ABS}} e SAN, ed è visto spesso come alternativa ad altre plastiche trasparenti come {{l:pmma|PMMA}}, PC, {{l:pet|PET}} e SAN. Il suo vantaggio è la facilità di lavorazione, che lo rende più economico del suo concorrente più vicino, l’acrilico ultralimpido {{c:lefteri:134}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si lavora a temperature di fusione e di stampo più basse di materiali tenaci come il PC e l’ABS trasparente. Con la bassa densità si ottengono più pezzi per chilo di resina, e il minore ritiro dopo lo stampaggio riduce le correzioni degli stampi {{c:lefteri:134}}.',
    'Si stampa a iniezione, si estrude e si soffia come gli altri termoplastici; rispetto alle altre plastiche trasparenti costi di energia e manodopera sono più bassi e i tempi di ciclo cambiano di circa il 50%. Si salda a piastra calda, ad alta frequenza o a ultrasuoni {{c:lefteri:134}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'Tra le plastiche trasparenti',
    didascalia: 'Che cosa offre lo SMMA rispetto alle altre plastiche trasparenti di cui è un’alternativa {{c:lefteri:134}}.',
    gruppi: [
      { titolo: 'SMMA', evidenzia: true, voci: ['fuso e stampo più freddi', 'più pezzi per chilo', 'meno ritiro dopo lo stampaggio', 'più economico dell’acrilico'] },
      { titolo: 'Le alternative', voci: ['PMMA, il concorrente più vicino', 'PC', 'PET', 'SAN'] }
    ] } ],
  proprieta: [
    riga('densita', v('bassa', '', L(134)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenacità eccellente', '', L(134)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('poco ritiro dopo lo stampaggio', '', L(134)), ND),
    riga('ottiche', v('limpidezza eccellente; si colora e si decora facilmente', '', L(134)), ND),
    riga('costo', v('economico rispetto all’acrilico, che spesso sostituisce', '', L(135)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('buona', '', L(134)), ND),
    riga('resistenza-uv', v('scarsa', '', L(134)), ND)
  ],
  pro: [
    'È limpidissimo {{c:lefteri:134}}.',
    'Va bene per forme complesse {{c:lefteri:134}}.',
    'Prende bene il colore {{c:lefteri:134}}.',
    'Resiste bene agli agenti chimici {{c:lefteri:134}}.',
    'È approvato per il contatto con gli alimenti ed è riciclabile {{c:lefteri:134}}.'
  ],
  contro: [
    'Resiste poco ai raggi UV {{c:lefteri:134}}.'
  ],
  applicazioni: [
    'I mercati principali uniscono limpidezza, tenacità e forme complesse che chiedono una plastica che scorra bene: bicchieri a parete sottile, tappi di profumo dalle forme intricate, manopole di rubinetti, caraffe filtranti, grucce trasparenti e vari prodotti medici, come le cannule di aspirazione chirurgiche {{c:lefteri:135}}. L’immagine della fonte mostra una caraffa filtrante Brita {{c:lefteri:134}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'saldatura a piastra calda', gemello: 'saldatura-piastra-calda' },
    { nome: 'saldatura a ultrasuoni', gemello: 'saldatura-ultrasuoni' }
  ], fonte: '{{c:lefteri:134}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque; tra i nomi commerciali, Acrystex® e Zylar® {{c:lefteri:135}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economico e spesso sostituisce l’acrilico perché costa meno {{c:lefteri:135}}.',
    '**Sostenibilità.** Cicli più veloci, densità più bassa e temperatura di fusione più bassa riducono molto l’energia incorporata {{c:lefteri:134}}.'
  ],
  dubbi: [
    'Il Lefteri lo dice «comparatively expensive» tra i difetti (p. 134) e «comparatively inexpensive» alla voce costo (p. 135): è riportata la seconda, coerente con il testo che lo presenta come più economico dell’acrilico.',
    'Il Lefteri scrive che i tempi di ciclo «can be increased» di circa il 50% (p. 134), ma il contesto parla di un vantaggio: probabilmente intende cicli più rapidi. Il testo dice solo che cambiano di circa il 50%.',
    'Il Del Curto non tratta lo SMMA: la sua colonna è n.d. Le voci «SMA» del Del Curto (pp. 374–379) sono le leghe a memoria di forma.'
  ],
  famiglia: 'Polimeri tecnici della famiglia degli stireni {{c:lefteri:134}}.'
}));

// ---------- TPE ----------
scrivi(scheda({
  slug: 'tpe', nome: 'Elastomeri termoplastici', sigla: 'TPE', nomeOriginale: 'TPE (Thermoplastic Elastomers)', gruppoRighe: 'polimeri',
  sintesi: 'Gomme che si stampano come le plastiche: morbide, con un’ottima presa, ammortizzanti e riciclabili; il segreto è una reticolazione fisica che regge finché la fase rigida resta vetrosa {{c:lefteri:136}} {{c:delcurto:302}}.',
  inBreve: [
    'Quanti designer sanno che sensazione dà una superficie di durezza Shore 55A? Un grande ostacolo nel capire le differenze tra le plastiche è il linguaggio astratto: i nomi li danno i chimici per classificare una struttura molecolare, non per descrivere funzioni o usi. “Elastomeri termoplastici”, o TPE, non dice che si tratta di un materiale molto versatile e ricco di possibilità {{c:lefteri:136}}.',
    'I TPE sono piacevoli al tatto, con un’ottima presa gommosa; resistono alla temperatura, e quindi vanno bene per gli utensili da cucina; ammortizzano gli urti, e danno robustezza ai prodotti {{c:lefteri:136}}.',
    'Entrano anche nel discorso sui materiali come fonte di nuove esperienze. Il design industriale vuole dare ai prodotti esperienze che creino nuovi rapporti con chi li usa: la linea OXO fa dei TPE il protagonista dei suoi prodotti, costruiti sulla buona presa. Esperienze di questo tipo rafforzano un marchio stimolando i sensi o raccontando storie {{c:lefteri:136}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Un esempio è la gomma termoplastica SBS, un copolimero a blocchi di stirene e butadiene in rapporto 30/70. La matrice di polibutadiene, con Tg di −80 °C, a temperatura ambiente è gommosa; la fase dispersa di {{l:ps|polistirene}}, con Tg di 100 °C, forma domini rigidi e vetrosi che fanno da nodi di {{t:reticolazione fisica|legame tra le catene fatto da piccole zone rigide invece che da legami chimici: vale finché quelle zone restano vetrose}} {{c:delcurto:302}}.',
    'Il materiale si comporta come una gomma reticolata, con modulo dell’ordine del MPa, finché i nodi resistono, cioè fino alla Tg del polistirene; sopra, anche la fase dispersa diventa gommosa. Il campo d’uso va da 20 °C sopra la Tg del polibutadiene a 20 °C sotto quella del polistirene {{c:delcurto:302}}.',
    'Si estrude, si soffia, si termoforma e si stampa a iniezione, dove contano molto lo stampaggio a due componenti e il sovrastampaggio su inserti. La durezza si regola, da Shore 55A, quella del palmo di una mano, a gradi molto più duri; i TPE servono anche a rendere più resistenti agli urti i termoplastici tradizionali {{c:lefteri:136}}.'
  ] },
  schemi: [
    { id: 'dueGruppi', titolo: 'Due fasi nella gomma SBS',
      didascalia: 'Nella gomma termoplastica SBS la fase rigida, dispersa nella matrice gommosa, fa da reticolazione {{c:delcurto:302}}.',
      gruppi: [
        { titolo: 'Matrice: polibutadiene', evidenzia: true, voci: ['70% della composizione', 'gommosa a temperatura ambiente', 'Tg −80 °C', 'dà l’elasticità'] },
        { titolo: 'Fase dispersa: polistirene', voci: ['30% della composizione', 'domini rigidi e vetrosi', 'Tg 100 °C', 'fa da nodi di reticolazione'] }
      ] },
    { id: 'scalaTemperature', titolo: 'La gomma SBS sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà, per la gomma termoplastica SBS: la Tg della matrice di polibutadiene e la massima temperatura d’impiego, pari alla Tg del polistirene meno 20 °C {{c:delcurto:302}}.' }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('flessibilità eccellente; da Shore 55A a gradi più duri', '', L(136)), v('dell’ordine del MPa', '', D(302), { nota: 'gomma SBS' })),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('flessibile e tenace; ammortizza gli urti', '', L(136)), ND,
      'Ideale per impugnature e parti che devono attutire urti {{c:lefteri:136-137}}.'),
    riga('tmax', v('resiste alla temperatura', '', L(136)), v('80', '°C', D(302), { nota: 'gomma SBS; calcolata con la regola Tg del PS − 20 °C; la minima è Tg del PB + 20 °C, cioè −60 °C' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('meno durevole degli elastomeri concorrenti', '', L(136)), ND),
    riga('ottiche', v('colori facili da riprodurre', '', L(136)), ND),
    riga('costo', v('13', '£/kg', L(137)), ND),
    riga('tg', ND, v('−80', '°C', D(302), { nota: 'matrice di polibutadiene della gomma SBS; la fase di polistirene ha 100 °C' })),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, ND),
    riga('resistenza-uv', v('resiste ai raggi UV', '', L(136)), ND)
  ],
  noteProprieta: ['I valori della terza colonna sono quelli della gomma termoplastica SBS, l’esempio di elastomero termoplastico trattato nella fonte {{c:delcurto:302}}.'],
  pro: [
    'È versatile {{c:lefteri:136}}.',
    'È piacevole al tatto e ha un’ottima presa {{c:lefteri:136}}.',
    'È flessibile e tenace e ammortizza gli urti {{c:lefteri:136}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:136}}.'
  ],
  contro: [
    'La materia prima costa relativamente tanto {{c:lefteri:136}}.',
    'È meno durevole degli elastomeri concorrenti {{c:lefteri:136}}.'
  ],
  applicazioni: [
    'Ha usi molto pratici: dalle guarnizioni dentro i tappi delle bottiglie e dei finestrini delle auto agli imballaggi, fino alle impugnature di elettroutensili e spazzolini {{c:lefteri:137}}. L’immagine della fonte mostra il pelapatate OXO GoodGrips® {{c:lefteri:136}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione a due componenti', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'termoformatura', gemello: 'termoformatura' }
  ], fonte: '{{c:lefteri:136}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori; tra i nomi commerciali, Monprene®, Telcar® ed Elexar® {{c:lefteri:137}}.',
    '**Costo.** Relativamente caro: 16,97 €/kg, ma il costo della materia prima si compensa con costi di produzione più bassi {{c:lefteri:137}}.',
    '**Sostenibilità.** La produzione molto efficiente dà cicli più brevi, meno energia e pochissimi scarti; è riciclabile {{c:lefteri:136}}.'
  ],
  dubbi: [
    'La massima temperatura d’impiego della gomma SBS (80 °C) non è scritta come numero: è ricavata con la regola Tmax = Tg del PS − 20 °C (p. 302), come per l’ABS.',
    'La conducibilità termica di 0,18 W/mK citata dal Lefteri (p. 136) è un esempio di linguaggio tecnico astratto, non un valore dei TPE: non è riportata.'
  ],
  famiglia: 'Elastomeri termoplastici, o gomme termoplastiche: gomme a reticolazione fisica {{c:delcurto:302}}.'
}));

// ---------- UREA-FORMALDEIDE ----------
scrivi(scheda({
  slug: 'urea-formaldeide', nome: 'Urea-formaldeide', sigla: 'UF', nomeOriginale: 'UF (Urea Formaldehyde)', gruppoRighe: 'polimeri',
  sintesi: 'Un termoindurente pesante, solido e caldo al tatto, più colorabile della bachelite: dagli interruttori ai sedili del WC, fino alle colle dell’MDF {{c:lefteri:138}} {{c:lefteri:139}}.',
  inBreve: [
    'Solidità, calore al tatto e alta densità riassumono l’urea-formaldeide. L’urea, una sostanza ricca d’azoto presente nell’urina, si condensa con la formaldeide per ottenere un composto plastico {{c:lefteri:138}}.',
    'Come termoindurente fu uno dei primi materiali a fare concorrenza alla bachelite, perché a differenza di questa si poteva stampare in molti più colori. Pesante, con una sensazione solida, dà un’impressione di valore {{c:lefteri:138}}.',
    'Il sedile WC dell’immagine, di Celmac, la usa per la durata e la resistenza e perché ha qualità igieniche naturali {{c:lefteri:138}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Una parte del processo dà un liquido solubile in acqua, usato in adesivi e rivestimenti, soprattutto per i pannelli di legno pressato come l’MDF; l’ultima parte dà una resina da stampaggio resistente all’acqua e agli agenti chimici {{c:lefteri:138}}.',
    'Tra le sue doti ci sono un’alta resistenza a trazione, una buona resistenza alla deformazione col calore, un basso assorbimento d’acqua e un’alta durezza superficiale {{c:lefteri:138}}.',
    'Come composto da stampaggio si stampa di solito a compressione; a iniezione solo in parte, di solito con cariche {{c:lefteri:138}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dall’urea alla resina',
    didascalia: 'Le fasi del processo e i due prodotti che ne escono {{c:lefteri:138}}.',
    evidenzia: 3,
    passi: [
      { titolo: 'Urea e formaldeide', testo: 'si condensano insieme' },
      { titolo: 'Liquido idrosolubile', testo: 'adesivi e rivestimenti, come per l’MDF' },
      { titolo: 'Resina da stampaggio', testo: 'resiste all’acqua e agli agenti chimici' },
      { titolo: 'Stampaggio a compressione', testo: 'a iniezione solo in parte, con cariche' }
    ] } ],
  proprieta: [
    riga('densita', v('alta', '', L(138)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('alta resistenza a trazione; durezza eccellente', '', L('138-139')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', v('resistenza al calore eccellente', '', L(139)), ND),
    riga('conducibilita-termica', v('calda al tatto', '', L('138-139')), ND),
    riga('durabilita', v('non si macchia; assorbe poca acqua', '', L('138-139')), ND),
    riga('ottiche', v('si colora facilmente', '', L(139)), ND),
    riga('costo', v('0,64', '£/kg', L(139)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L(139)), ND),
    riga('resistenza-uv', ND, ND)
  ],
  noteProprieta: ['È un ottimo isolante elettrico {{c:lefteri:139}}.'],
  pro: [
    'Resiste bene agli agenti chimici, alle macchie e al calore {{c:lefteri:138}}.',
    'È dura e resistente {{c:lefteri:138}}.',
    'Prende bene il colore {{c:lefteri:138}}.',
    'È conveniente {{c:lefteri:138}}.'
  ],
  contro: [
    'Non si ricicla {{c:lefteri:138}}.',
    'In alcuni usi può liberare formaldeide nell’aria e causare problemi di salute {{c:lefteri:138}}.'
  ],
  applicazioni: [
    'Placche di interruttori, scatole di derivazione, sedili WC, tappi e chiusure dei flaconi di profumo, bottoni, adesivi e pomoli. Espansa isola le intercapedini degli edifici; si usa molto nei laminati decorativi {{c:lefteri:139}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'stampaggio a iniezione con cariche', gemello: 'stampaggio-iniezione' },
    { nome: 'espansione' }
  ], fonte: '{{c:lefteri:138}} {{c:lefteri:139}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori {{c:lefteri:139}}.',
    '**Costo.** Bassa rispetto a termoindurenti simili come la melammina: 0,84 €/kg {{c:lefteri:139}}.',
    '**Sostenibilità.** Come tutti i termoindurenti non si può rifondere né riformare, quindi non si ricicla in modo convenzionale. In passato gli isolamenti a schiuma di urea-formaldeide nelle intercapedini liberavano formaldeide nell’aria e causavano problemi di salute; oggi si usano al loro posto la {{l:melammina|melammina-formaldeide}} e altri isolanti di urea-formaldeide a basse emissioni {{c:lefteri:138}}.'
  ],
  dubbi: [
    'Il Lefteri elenca tra le doti anche «flexibility», «elongation at break» e «volume resistance» (p. 138), senza valori e in contrasto con la durezza descritta: non sono riportate.',
    'Il Del Curto non tratta l’urea-formaldeide: la sua colonna è n.d.'
  ],
  famiglia: 'Polimeri termoindurenti {{c:lefteri:138}}.'
}));
