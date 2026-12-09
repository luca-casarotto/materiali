// Gruppo 8d: polimeri tecnici (Lefteri pp. 106–111).
// Uso: node strumenti/genera-gruppo8d.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, voce } = require('./gruppo6-comuni');

// ---------- IONOMERI ----------
scrivi(scheda({
  slug: 'ionomeri', nome: 'Resine ionomeriche', sigla: '', nomeOriginale: 'Ionomer Resins', gruppoRighe: 'polimeri',
  sintesi: 'Polimeri poco noti ma tenacissimi anche al freddo, resistenti a graffi e abrasione e limpidissimi: dalle palline da golf ai flaconi di profumo {{c:lefteri:106}}.',
  inBreve: [
    'Le famiglie meno comuni di polimeri tecnici, come gli ionomeri, raramente sono le prime a cui pensa un designer, forse perché le loro prestazioni servono a esigenze molto specifiche. Alcune plastiche, però, hanno usi e formulazioni così diversi che è difficile descriverle in modo semplice, e gli ionomeri sono tra queste. Uno dei marchi più noti è Surlyn® di DuPont {{c:lefteri:106}}.',
    'In sintesi: resistenza all’urto eccezionale anche a bassa temperatura, resistenza a graffi, abrasione e agenti chimici e una limpidezza altissima. Insieme alla facilità di stampaggio, questo li rende più versatili del vetro per i prodotti trasparenti {{c:lefteri:106}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si presenta in forme molto diverse: pareti limpidissime stampate a iniezione nei flaconi di profumo, tubetti estrusi morbidi e spremibili per lo shampoo, il materiale tenace e resiliente degli ossi da masticare per cani {{c:lefteri:106}}.',
    'Si stampa a iniezione, si estrude, si espande e si termoforma; si usa anche come verniciatura a polvere o come modificante che rende più resistenti altri polimeri. Laminato a caldo aderisce direttamente a metallo, vetro e fibre naturali {{c:lefteri:106}}. Ha un’alta resistenza allo stato fuso {{c:lefteri:107}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'Due facce dello stesso materiale',
    didascalia: 'Gli usi degli ionomeri vanno dagli ambienti più duri agli oggetti trasparenti e delicati {{c:lefteri:106}}.',
    gruppi: [
      { titolo: 'Per gli urti', evidenzia: true, voci: ['palline da golf', 'birilli da bowling', 'testa dei manici di utensili', 'ossi da masticare per cani', 'caschi da hockey'] },
      { titolo: 'Per la limpidezza', voci: ['flaconi e tappi di profumo', 'al posto di vetro e cristallo', 'tubetti morbidi per shampoo', 'film per carne e pesce'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('resistente ad abrasione e graffi', '', L('106-107')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenacità all’urto eccezionale, anche a bassa temperatura', '', L('106-107')), ND,
      'Adatto a pezzi che vengono colpiti di continuo, come la testa di un manico battuto col martello {{c:lefteri:106}}.'),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('molto tenace e resiliente', '', L(106)), ND),
    riga('ottiche', v('altissima limpidezza', '', L('106-107')), ND),
    riga('costo', v('2', '£/kg', L(107)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('buona', '', L('106-107')), ND),
    riga('resistenza-uv', ND, ND)
  ],
  pro: [
    'È estremamente tenace e resiliente {{c:lefteri:106}}.',
    'Resiste bene agli agenti chimici {{c:lefteri:106}}.',
    'È versatile {{c:lefteri:106}}.',
    'È disponibile ovunque e riciclabile {{c:lefteri:106}}.'
  ],
  contro: [
    'Deriva dal petrolio, quindi non è la scelta più sostenibile {{c:lefteri:106}}.'
  ],
  applicazioni: [
    'Per la forte resistenza all’urto si usa in ambienti molto duri: la testa di un manico battuto col martello, i birilli del bowling, gli ossi da masticare per cani, le palline da golf. Ha anche un lato più delicato: limpido e resistente agli agenti chimici, sostituisce vetro e cristallo nei flaconi di profumo. In film serve per imballare cibi come carne e pesce freschi. Altri usi: caschi da hockey, calzature, tavole da bodyboard, manici di utensili, rivestimenti per vetro, scarponi da sci, frontali delle auto, tappi di profumo e maniglie di porte di bagno e cucina {{c:lefteri:106}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'espansione' },
    { nome: 'termoformatura', gemello: 'termoformatura' },
    { nome: 'verniciatura a polvere', gemello: 'verniciatura-polvere' },
    { nome: 'laminazione a caldo su metallo, vetro e fibre' }
  ], fonte: '{{c:lefteri:106}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori {{c:lefteri:107}}.',
    '**Costo.** 2,61 €/kg {{c:lefteri:107}}.',
    '**Sostenibilità.** Deriva dal petrolio, quindi a lungo termine non è sostenibile, ma si ricicla; si usa anche per imballaggi più leggeri {{c:lefteri:107}}.'
  ],
  dubbi: ['Il Del Curto non tratta gli ionomeri: la sua colonna è n.d.'],
  famiglia: 'Polimeri tecnici poco comuni, con formulazioni e usi molto diversi tra loro {{c:lefteri:106}}.'
}));

// ---------- LCP ----------
scrivi(scheda({
  slug: 'lcp', nome: 'Polimeri a cristalli liquidi', sigla: 'LCP', nomeOriginale: 'Liquid Crystal Polymers (aka Liquid Crystals)', gruppoRighe: 'polimeri',
  sintesi: 'Materiali né solidi né liquidi: allo stato liquido fanno funzionare gli schermi, allo stato solido diventano superfibre fortissime come Vectran® e Kevlar® {{c:lefteri:108}}.',
  inBreve: [
    'L’industria sportiva ha sete di materiali nuovi, che usa sia per costruire la storia di un marchio sia per migliorare le prestazioni. Nella tecnologia Nike Flywire® della scarpa Lunar Racer, l’eroe è Vectran®, una fibra con un quarto del diametro di un capello e, a parità di peso, cinque volte più resistente dell’{{l:acciaio|acciaio}}. Le fibre stanno tra due reti di poliuretano termoplastico e formano una tomaia sottile e traslucida come una seconda pelle {{c:lefteri:108}}.',
    'Vectran® è un polimero a cristalli liquidi (LCP). Descriverli in breve è difficile, anche perché non sono né solidi né liquidi {{c:lefteri:108}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La doppia natura, fluida e solida, dipende in parte dalla struttura cristallina del solido: i cristalli hanno proprietà diverse lungo assi diversi, cioè sono {{t:anisotropo|che si comporta in modo diverso a seconda della direzione in cui viene sollecitato}}. Le due nature danno materiali molto diversi: allo stato liquido servono negli schermi, allo stato solido diventano superfibre come Vectran® e Kevlar®, note per la resistenza a trazione altissima {{c:lefteri:108}}.',
    'Si formano con le normali tecniche dei termoplastici e si prestano a forme intricate e sottili: stampati a iniezione scorrono benissimo e riempiono anche sezioni molto sottili {{c:lefteri:108}}.',
    'I cristalli liquidi cambiano struttura e proprietà ottiche con la temperatura: a una temperatura precisa cambiano colore, dal marrone, il più freddo, al rosso, al verde e al blu, e tornano indietro raffreddandosi. Funzionano tra −20 e +100 °C, non sono tossici, ma richiedono tecniche di produzione particolari, hanno colori poco intensi che chiedono uno sfondo nero e costano abbastanza {{c:delcurto:381}}.'
  ] },
  schemi: [ { id: 'confronto', titolo: 'Quanto resiste una fibra aramidica', unita: 'GPa', scalaLog: true,
    didascalia: 'Resistenza a trazione della fibra aramidica (Kevlar®), che appartiene ai polimeri a cristalli liquidi solidi {{c:lefteri:108}}, a confronto con altre fibre di rinforzo, l’acciaio e un tipico polimero {{c:delcurto:320}}. Per i polimeri la barra arriva al valore più alto dell’intervallo. La scala è logaritmica.',
    voci: [
      voce('Fibra aramidica (Kevlar®)', v('circa 3,5', 'GPa', D(320)), { numero: 3.5, evidenzia: true }),
      voce('Fibra di vetro S', v('circa 3,5', 'GPa', D(320)), { numero: 3.5 }),
      voce('Carbonio (alta resistenza)', v('circa 3,0', 'GPa', D(320)), { numero: 3 }),
      voce('Fibra di vetro E', v('circa 2,0', 'GPa', D(320)), { numero: 2 }),
      voce('Acciaio', v('0,4', 'GPa', D(320))),
      voce('Polimeri', v('0,04–0,08', 'GPa', D(320)), { numero: 0.08 })
    ] } ],
  proprieta: [
    riga('densita', ND, v('1,45', 'kg/dm³', D(320), { nota: 'fibra aramidica (Kevlar®)' })),
    riga('modulo', ND, v('60–125', 'GPa', D(320), { nota: 'fibra aramidica (Kevlar®)' })),
    riga('resistenza', v('altissima: a parità di peso cinque volte l’acciaio, per Vectran®', '', L(108)), v('circa 3,5', 'GPa', D(320), { nota: 'fibra aramidica (Kevlar®)' })),
    riga('allungamento', ND, ND),
    riga('tenacita', v('fragile in una direzione', '', L(108)), ND),
    riga('tmax', v('conserva le proprietà alle alte temperature', '', L(108)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente resistenza ad abrasione e taglio; ottima stabilità dimensionale', '', L(108)), ND),
    riga('ottiche', ND, v('i cristalli liquidi cambiano colore con la temperatura', '', D(381))),
    riga('costo', v('materia prima cara, compensata da costi di produzione più bassi', '', L(109)), v('i cristalli liquidi termocromici sono relativamente costosi', '', D(381))),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('buona', '', L(108)), ND),
    riga('resistenza-uv', ND, ND)
  ],
  noteProprieta: ['Densità, modulo e resistenza della terza colonna sono quelli della fibra aramidica (Kevlar®), che appartiene ai polimeri a cristalli liquidi solidi {{c:lefteri:108}} {{c:delcurto:320}}.'],
  pro: [
    'È estremamente resistente e leggero {{c:lefteri:108}}.',
    'Resiste bene agli agenti chimici {{c:lefteri:108}}.',
    'Si stampa facilmente {{c:lefteri:108}}.',
    'È riciclabile e adatto al contatto con gli alimenti {{c:lefteri:108}}.'
  ],
  contro: [
    'Forma linee di saldatura deboli {{c:lefteri:108}}.',
    'Costa relativamente tanto {{c:lefteri:108}}.',
    'Si trova solo da fornitori specializzati {{c:lefteri:108}}.'
  ],
  applicazioni: [
    'Oltre alle fibre, un uso importante sono gli schermi LCD, dove i cristalli liquidi stanno tra due vetri e una tensione elettrica ne cambia la disposizione; sullo stesso principio funzionano i vetri che diventano opachi a comando. Gli LCP solidi hanno sostituito l’{{l:acciaio-inox|acciaio inossidabile}} in alcuni prodotti medicali, perché reggono la sterilizzazione ad alta temperatura. Servono anche per gli effetti termocromici, superfici che cambiano colore con la temperatura {{c:lefteri:109}}.',
    'Nei vetri “intelligenti” le particelle di cristalli liquidi sono disperse in una matrice polimerica tra due elettrodi trasparenti: senza corrente diffondono la luce e il vetro è lattiginoso, con la corrente si orientano e il vetro diventa trasparente, senza gradi intermedi. Servono a dividere uffici e case senza togliere luce, e per vetrine, sportelli bancari, uffici postali e gioiellerie {{c:delcurto:383}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione in sezioni sottili', gemello: 'stampaggio-iniezione' },
    { nome: 'filatura di fibre' }
  ], fonte: '{{c:lefteri:108}}' },
  provenienza: [
    '**Provenienza.** Si trova da fornitori specializzati; tra i nomi commerciali, Xydar® e Vectra® {{c:lefteri:109}}.',
    '**Costo.** La fonte non dà un prezzo al kg: la materia prima costa relativamente tanto, ma i costi di produzione sono più bassi {{c:lefteri:109}}.',
    '**Sostenibilità.** Deriva dal petrolio, quindi a lungo termine non è sostenibile, ma si ricicla {{c:lefteri:109}}.'
  ],
  dubbi: [
    'Il piano non prevedeva dati del Del Curto per gli LCP. Densità, modulo e resistenza vengono dalla riga «Arammide (kevlar)» della Tab. 15.2 (p. 320, controllata sull’immagine): il Kevlar è un LCP solido secondo il Lefteri (p. 108), ma il Del Curto non lo chiama così.',
    'Le pagine del Del Curto sui cristalli liquidi termocromici (p. 381) e sui vetri PDLC (p. 383) riguardano i cristalli liquidi in genere, non solo gli LCP.'
  ],
  famiglia: 'Polimeri a cristalli liquidi: né solidi né liquidi, con proprietà diverse lungo assi diversi {{c:lefteri:108}}.'
}));

// ---------- MELAMMINA ----------
scrivi(scheda({
  slug: 'melammina', nome: 'Melammina-formaldeide', sigla: '', nomeOriginale: 'Melamine Formaldehyde (aka Melamine)', gruppoRighe: 'polimeri',
  sintesi: 'Una delle plastiche commerciali più antiche: un termoindurente duro, rigido e colorato che ricorda la ceramica, ancora senza rivali per le stoviglie in plastica e usato come strato protettivo dei laminati {{c:lefteri:110}} {{c:delcurto:332}}.',
  inBreve: [
    'Usata dagli anni Trenta, è una delle plastiche commerciali più antiche e non ha ancora un vero sostituto nelle stoviglie in plastica: colori vivaci, il suono duro delle ciotole che si urtano, rigidità e durezza simili a quelle della ceramica {{c:lefteri:110}}.',
    'Negli anni Trenta i composti melamminici sostituirono presto la bachelite, perché assorbono e trattengono molti colori. Gli anni Cinquanta furono l’epoca d’oro delle stoviglie stampate in melammina, vivaci e multicolori {{c:lefteri:110}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Appartiene ai {{t:termoindurenti|plastiche che, una volta formate, non si possono più fondere}}, la stessa famiglia di {{l:urea-formaldeide|urea-formaldeide}} e fenolo-formaldeide. Rispetto a queste ha una finitura migliore e prende meglio il colore, ma in genere costa di più. Non dà odore né sapore ai cibi ed è dura, densa, rigida e infrangibile: la superficie dura, lucida e non porosa spiega perché sia da tempo un’alternativa alla ceramica per piatti e ciotole {{c:lefteri:110}}.',
    'Si trova come compound e come resina, quindi si stampa a iniezione, a compressione e si estrude; a differenza di molti termoplastici si può stampare con spessori variabili {{c:lefteri:110}}.',
    'Nei laminati per pavimenti è lo strato di finitura superiore, trasparente e protettivo, perché resiste all’abrasione. Altri laminati si ottengono impregnando strati di carta kraft con adesivi fenolici o melamminici, poi assemblati a caldo; il primo fu la “formica”, nata all’inizio del Novecento per sostituire la mica nelle parti elettriche e poi usata per pannelli da interni {{c:delcurto:332-333}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Un laminato per pavimenti, strato per strato',
    didascalia: 'I quattro strati di un laminato per pavimenti, dal basso verso l’alto; la melammina è lo strato superiore {{c:delcurto:332}}.',
    evidenzia: 3,
    passi: [
      { titolo: 'Supporto inferiore', testo: 'contro umidità e rumore da calpestio' },
      { titolo: 'Anima', testo: 'truciolare o materiale espanso' },
      { titolo: 'Carta stampata', testo: 'il disegno a vista' },
      { titolo: 'Finitura in melammina', testo: 'trasparente, resiste all’abrasione' }
    ] } ],
  proprieta: [
    riga('densita', v('densa', '', L(110)), ND),
    riga('modulo', v('rigidità eccellente', '', L(110)), ND),
    riga('resistenza', v('durezza eccellente; resiste ai graffi', '', L('110-111')), v('resistente all’abrasione', '', D(332))),
    riga('allungamento', ND, ND),
    riga('tenacita', v('alta resistenza all’urto', '', L(110)), ND),
    riga('tmax', v('buona resistenza al calore', '', L('110-111')), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente stabilità dimensionale; non si macchia', '', L('110-111')), v('elevata, nei laminati', '', D(333))),
    riga('ottiche', v('superficie dura, lucida e non porosa; si colora facilmente', '', L(110)), v('trasparente come strato di finitura', '', D(332))),
    riga('costo', v('1,20', '£/kg', L(111)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L('110-111')), ND),
    riga('resistenza-uv', ND, ND)
  ],
  pro: [
    'Resiste bene agli agenti chimici, agli urti e al calore {{c:lefteri:110}}.',
    'Non è tossica ed è adatta al contatto con gli alimenti {{c:lefteri:110}}.',
    'Ha una finitura superficiale eccellente {{c:lefteri:110}}.',
    'Si colora bene {{c:lefteri:110}}.'
  ],
  contro: [
    'Costa relativamente tanto {{c:lefteri:110}}.',
    'Non si ricicla {{c:lefteri:110}}.'
  ],
  applicazioni: [
    'La resistenza al calore la rende perfetta per posaceneri, manici di pentole, carcasse di ventilatori, interruttori automatici, bottoni di cappotti, stoviglie e laminati plastici. Durezza e resistenza agli agenti chimici la rendono antigraffio e antimacchia, ideale per piani di lavoro e utensili da cucina stampati {{c:lefteri:111}}.',
    'Come strato superiore dei laminati per pavimenti, un tipo inventato in Svezia nel 1977 e venduto come Pergo, si usa in tutto il mondo. I laminati di carta impregnata si producono a pressioni elevate, di solito tra 70 e 100 bar, e per questo si chiamano HPL (High Pressure Laminates); quelli a circa 30 bar, prodotti in continuo per calandratura, si chiamano LPL o CPL {{c:delcurto:332-333}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'estrusione' },
    { nome: 'laminati ad alta pressione' }
  ], fonte: '{{c:lefteri:110}} {{c:delcurto:333}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque da molti fornitori {{c:lefteri:111}}.',
    '**Costo.** Cara rispetto agli altri termoindurenti: 1,57 €/kg {{c:lefteri:111}}.',
    '**Sostenibilità.** Come tutti i termoindurenti non si può rifondere né riformare {{c:lefteri:110}}.'
  ],
  dubbi: [
    'Il Lefteri (p. 110) dice che nessun altro «termoplastico» offre la stessa combinazione di qualità, ma subito dopo la classifica tra i termoindurenti: qui è trattata come termoindurente.'
  ],
  famiglia: 'Polimeri termoindurenti, la stessa famiglia di urea-formaldeide e fenolo-formaldeide {{c:lefteri:110}}.'
}));
