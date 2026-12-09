// Gruppo 6b: latifoglie, prima parte (Lefteri pp. 24–31).
// Uso: node strumenti/genera-gruppo6b.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, densLatifoglie } = require('./gruppo6-comuni');

const famLatifoglie = 'Legni di latifoglia, detti legni duri: vengono dalle angiosperme e sono il 60% della produzione mondiale di legno {{c:delcurto:227}}.';

// ---------- TIGLIO ----------
scrivi(scheda({
  slug: 'tiglio', nome: 'Tiglio', sigla: '', nomeOriginale: 'European Lime (Tilia x europaea)',
  sintesi: 'Il legno dell’intagliatore: tenero, chiaro, a grana fitta, non si spacca e non ha odore {{c:lefteri:24}} {{c:lefteri:25}}.',
  inBreve: [
    'Chiedendo a molti adulti qual è il materiale che ricordano di più dell’infanzia, tanti risponderanno il legno: non per forza un giocattolo, ma un pezzo di legno tenero da intagliare in aeroplani o bambole. Per un legno morbido e facile da tagliare, nessuno è meglio del tiglio {{c:lefteri:24}}.',
    'Giallo crema, non pallido come l’acero giapponese, è il legno dell’intagliatore e, come {{l:balsa|balsa}} e {{l:bosso|bosso}}, uno di quei legni contraddittori che sono latifoglie tenere. Bastano una sega, martello e chiodi, carta vetrata e colla per trasformare un blocchetto in un animale giocattolo: per migliaia di anni è stato il materiale ideale per l’intaglio {{c:lefteri:24}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È leggero, 535 kg/m³, tenero e facile da intagliare, resiste molto bene alla spaccatura, ha poca rigidità, nessun odore e una grana diritta, uniforme e fine {{c:lefteri:25}}.',
    'La grana fitta spiega la resistenza alla spaccatura e la facilità d’intaglio, ma la tenerezza può lasciare una superficie lanuginosa. Non si curva bene a vapore, ma si rifinisce bene con mordenti e vernici {{c:lefteri:24}}.'
  ] },
  schemi: [ densLatifoglie('tiglio') ],
  proprieta: [
    riga('densita', v('535', 'kg/m³', L(25)), ND),
    riga('modulo', v('bassa rigidità', '', L(25)), ND),
    riga('resistenza', v('tenero', '', L(25)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('ottima resistenza alla spaccatura', '', L(25)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', v('giallo crema; grana diritta, uniforme e fine', '', L('24-25')), ND),
    riga('costo', v('relativamente economico', '', L(25)), ND)
  ],
  pro: [
    'Si lavora facilmente ed è ottimo da intagliare {{c:lefteri:24}}.',
    'Si incolla e si rifinisce bene {{c:lefteri:24}}.',
    'Ha una grana diritta e regolare {{c:lefteri:24}}.',
    'È sostenibile {{c:lefteri:24}}.'
  ],
  contro: [
    'Essendo tenero, la superficie può restare lanuginosa {{c:lefteri:24}}.',
    'Si curva male a vapore {{c:lefteri:24}}.'
  ],
  applicazioni: [
    'Poiché non si spacca, il suo uso migliore è l’intaglio; per lo stesso motivo serve come piano di taglio nella lavorazione del cuoio e per i modelli. Si usa per oggetti torniti, forme per cappelli e arti artificiali; poiché non ha un odore forte, anche per contenitori per alimenti. Dai trucioli sottili si ricava la lana di legno, usata per imballaggio {{c:lefteri:25}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'intaglio' },
    { nome: 'tornitura' },
    { nome: 'incollaggio', gemello: 'giunzioni-legno' }
  ], fonte: '{{c:lefteri:24}} {{c:lefteri:25}}' },
  provenienza: [
    '**Provenienza.** Tutta Europa e Regno Unito; negli Stati Uniti si chiama tiglio americano o basswood {{c:lefteri:25}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economico {{c:lefteri:25}}.',
    '**Sostenibilità.** Non compare negli allegati CITES delle specie minacciate {{c:lefteri:24}}.'
  ],
  dubbi: ['Il Del Curto non nomina il tiglio: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- QUERCIA ----------
scrivi(scheda({
  slug: 'quercia', nome: 'Quercia', sigla: '', nomeOriginale: 'Oak (Quercus)',
  sintesi: 'Robusta per antonomasia: dura, tenace, resistente all’acqua, si curva bene a vapore e dà sapore a vino e whisky {{c:lefteri:26}}.',
  inBreve: [
    'Il legno della quercia, a grana grossa e aperta e color cuoio, conta più di 200 specie e ancora più associazioni culturali. Per lo scrittore di arredo Aidan Walker nessun albero è legato alla storia della Gran Bretagna quanto la quercia {{c:lefteri:26}}.',
    'Solo un legno suscita un affetto simile. Le sue qualità risuonano nella lingua: dal latino Quercus robur viene la parola “robusto”, e la quercia è robusta in senso pratico e figurato {{c:lefteri:26}}.',
    'Entra anche nella sfera dei sensi: con la quercia si fanno le botti per vino e whisky, e l’acido tannico delle fibre dà un sapore caratteristico; è anche una prova della sua tenuta all’aria e ai liquidi. Si usa anche per affumicare formaggi e prosciutti {{c:lefteri:26}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Pesa 720 kg/m³, ha tessitura grossa, grana diritta e ricca, si lavora e si rifinisce bene e resiste bene all’acqua {{c:lefteri:27}}. È resistente a compressione, tenace e densa e, come {{l:tasso|tasso}}, {{l:frassino|frassino}}, {{l:betulla|betulla}}, olmo, {{l:noce|noce}} e {{l:hickory|hickory}}, si curva molto bene a vapore {{c:lefteri:26}}.',
    'Il taglio radiale mostra un disegno caratteristico di larghi raggi. Si taglia facilmente in fogli d’impiallacciatura e si intaglia bene, ma consuma presto gli utensili; accetta molto bene cera, tinte e lucidatura {{c:lefteri:26}}.',
    'È uno dei tipici legni duri {{c:delcurto:227}}. I tannini che contiene impediscono lo sviluppo di funghi e insetti, ed è questo il motivo principale della sua resistenza all’attacco biologico {{c:delcurto:233}}.'
  ] },
  schemi: [ densLatifoglie('quercia') ],
  proprieta: [
    riga('densita', v('720', 'kg/m³', L(27)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('resistente a compressione; dura', '', L(26)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenace', '', L(26)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona resistenza all’acqua', '', L(27)), v('i tannini la proteggono da funghi e insetti', '', D(233))),
    riga('ottiche', v('color cuoio; grana grossa; larghi raggi nel taglio radiale', '', L(26)), ND),
    riga('costo', v('a metà della scala dei prezzi dei legni duri', '', L(27)), ND)
  ],
  pro: [
    'È estremamente versatile {{c:lefteri:26}}.',
    'Si lavora facilmente {{c:lefteri:26}}.',
    'È resistente e dura {{c:lefteri:26}}.',
    'Accetta bene le finiture {{c:lefteri:26}}.',
    'Resiste bene all’acqua {{c:lefteri:26}}.',
    'Ha disegni caratteristici {{c:lefteri:26}}.'
  ],
  contro: [
    'Ha una tessitura grossa {{c:lefteri:26}}.',
    'Ha qualche problema di sostenibilità {{c:lefteri:26}}.'
  ],
  applicazioni: [
    'Oltre ad affumicare e a fare botti, serve per le cristalline alla cenere di legno della ceramica e per la concia del cuoio. È tra i legni duri più usati per impieghi generali: mobili, pavimenti, barche, telai degli edifici, porte, rivestimenti, banchi di chiesa, sculture e intagli {{c:lefteri:26}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'impiallacciatura', gemello: 'laminazione-legno' },
    { nome: 'intaglio' }
  ], fonte: '{{c:lefteri:26}}' },
  provenienza: [
    '**Provenienza.** Climi temperati dell’emisfero nord: Europa, Asia Minore, Nord Africa e Stati Uniti orientali {{c:lefteri:27}}.',
    '**Costo.** La fonte non dà un prezzo al kg: si colloca a metà della scala dei prezzi dei legni duri {{c:lefteri:27}}.',
    '**Sostenibilità.** Nel Regno Unito i querceti si sono molto ridotti negli ultimi secoli, ma la Forestry Commission promuove ora l’impianto di specie native. In Europa c’è una malattia fungina, la “morte improvvisa della quercia”, a cui le querce native per ora sembrano resistere, ma che potrebbe minacciarle se il cambiamento climatico le indebolisse; più preoccupante è il “declino acuto della quercia”, che uccide le querce native e le cui cause non sono ancora chiare {{c:lefteri:27}}.'
  ],
  dubbi: ['Il Lefteri dà 720 kg/m³ ma, tra parentesi, 41 lbs/ft³ (p. 27): 720 kg/m³ corrispondono a circa 45 lbs/ft³, come per faggio e acero. Si riporta solo il valore in kg/m³.'],
  famiglia: famLatifoglie
}));

// ---------- FAGGIO ----------
scrivi(scheda({
  slug: 'faggio', nome: 'Faggio', sigla: '', nomeOriginale: 'European Beech (Fagus sylvatica)',
  sintesi: 'Il legno da lavoro dei mobili di tutti i giorni: densità uniforme, forte, facile da curvare a vapore, come nelle sedie Thonet {{c:lefteri:28}}.',
  inBreve: [
    'Il faggio europeo è un legno semplice, bruno crema, con una fine punteggiatura uniforme; quello americano ha un disegno più marcato e un colore più rossiccio. Non è mai stato considerato un legno appariscente: niente superfici ricche come i legni tropicali né segni tigrati come la {{l:douglas|douglasia}} {{c:lefteri:28}}.',
    'L’albero è maestoso, ma il legno è pratico: ha una densità molto uniforme, che lo rende facile da sagomare, ed è diventato il legno da lavoro dei prodotti in legno e dei mobili di tutti i giorni, dai banchi di scuola alle cucine. La grana semplice e il colore uniforme fanno sì che lo si tinga spesso per imitare legni più esotici come mogano e {{l:noce|noce}}; forse è uno dei motivi per cui Thonet lo scelse per le sedie in legno curvato all’inizio dell’Ottocento {{c:lefteri:28}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha densità media, 720 kg/m³, grana fitta, costante e diritta, resistenza eccellente; si lavora e si rifinisce molto bene, ma se essiccato male può deformarsi o spaccarsi {{c:lefteri:29}}.',
    'Come mostrano le sedie Thonet, è ottimo per la curvatura a vapore, insieme a {{l:frassino|frassino}}, {{l:betulla|betulla}}, olmo, {{l:hickory|hickory}}, {{l:quercia|quercia}}, noce e {{l:tasso|tasso}}. Si pialla bene, ma tende a bruciare se gli utensili non sono affilati; si tornisce e si intaglia facilmente; inchiodato tende a spaccarsi {{c:lefteri:28}}.',
    'È uno dei tipici legni duri {{c:delcurto:227}}.'
  ] },
  schemi: [ densLatifoglie('faggio') ],
  proprieta: [
    riga('densita', v('720', 'kg/m³', L(29)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('eccellente', '', L(29)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('inchiodato tende a spaccarsi', '', L(28)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('si deforma o si spacca se essiccato male', '', L(29)), ND),
    riga('ottiche', v('bruno crema con fine punteggiatura; grana semplice', '', L(28)), ND),
    riga('costo', v('economico', '', L(29)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:28}}.',
    'È molto resistente {{c:lefteri:28}}.',
    'È versatile {{c:lefteri:28}}.',
    'Si curva bene a vapore {{c:lefteri:28}}.',
    'È sostenibile {{c:lefteri:28}}.'
  ],
  contro: [
    'Può deformarsi o spaccarsi se essiccato male {{c:lefteri:28}}.',
    'Non è il legno più bello: grana semplice e colore uniforme {{c:lefteri:28}}.'
  ],
  applicazioni: [
    'Economico e facile da lavorare, è uno dei migliori legni per uso generale: forme curve di forme e tendiscarpe, manici ergonomici per utensili, giocattoli, mobili, manici di spazzole, ebanisteria, articoli sportivi, oggetti torniti, utensili da cucina, taglieri, laboratori e parti di strumenti musicali {{c:lefteri:29}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'tornitura' },
    { nome: 'intaglio' }
  ], fonte: '{{c:lefteri:28}}' },
  provenienza: [
    '**Provenienza.** Europa centrale e Asia occidentale {{c:lefteri:29}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è un legno a prezzo economico {{c:lefteri:29}}.',
    '**Sostenibilità.** Il faggio europeo non compare in nessuno dei tre allegati principali della lista CITES delle specie minacciate {{c:lefteri:28}}.'
  ],
  dubbi: ['Il Del Curto nomina il faggio solo come esempio di legno duro (p. 227): la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- ACERO ----------
scrivi(scheda({
  slug: 'acero', nome: 'Acero duro', sigla: '', nomeOriginale: 'Rock Maple (Acer saccharum)',
  sintesi: 'Il legno della durezza e dell’elasticità: bianco crema, resistentissimo all’usura, usato per le piste da bowling e gli skateboard {{c:lefteri:30}}.',
  inBreve: [
    'Dalla durezza dell’acero duro all’acero tenero, più facile da lavorare, fino alla grana quasi traslucida color porcellana dell’acero giapponese; dall’elasticità degli skateboard alla durezza delle piste da bowling: gli aceri sono i legni della durezza e della resilienza. Salvo l’acero tenero, più ondulato e rossiccio, si riconoscono per la tessitura uniforme bianco crema {{c:lefteri:30}}.',
    'In una serie di coltelli la tessitura durissima e uniforme dell’acero prolunga la superficie oltre il manico tradizionale, e a dominare è la venatura più che l’{{l:acciaio|acciaio}}. Si sfruttano resistenza e resistenza all’abrasione, le stesse che lo rendono il materiale delle piste da bowling. Rispetto alla {{l:quercia|quercia}} resiste di più a flessione e in modo simile a compressione. Tagliato dove la crescita è irregolare, dà il disegno detto “occhio d’uccello” {{c:lefteri:30}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Pesa 720 kg/m³, densità media; resiste molto all’abrasione e all’usura, ha tessitura fine e uniforme, grana di solito diritta, si tinge e si rifinisce discretamente e si curva molto bene a vapore {{c:lefteri:31}}.',
    'Salvo l’acero tenero, è più difficile da lavorare e consuma presto gli utensili. Va preforato per chiodi e viti {{c:lefteri:30}}.'
  ] },
  schemi: [ densLatifoglie('acero') ],
  proprieta: [
    riga('densita', v('720', 'kg/m³', L(31)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('a flessione più della quercia, a compressione simile', '', L(30)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('elastico e tenace', '', L(30)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('alta resistenza all’usura; soggetto agli insetti', '', L('30-31')), ND),
    riga('ottiche', v('bianco crema; disegno a occhio d’uccello', '', L(30)), ND),
    riga('costo', v('prezzo moderato', '', L(31)), ND)
  ],
  pro: [
    'È durissimo e resiliente {{c:lefteri:30}}.',
    'Resiste molto all’usura {{c:lefteri:30}}.',
    'Si curva bene a vapore {{c:lefteri:30}}.',
    'È sostenibile {{c:lefteri:30}}.'
  ],
  contro: [
    'Può causare allergie {{c:lefteri:30}}.',
    'È soggetto agli insetti {{c:lefteri:30}}.'
  ],
  applicazioni: [
    'Resistenza e resistenza all’usura ne fanno un ottimo pavimento domestico e industriale, soprattutto per campi da squash, piste da bowling e da pattinaggio. Si usa anche per forme da scarpe, rulli tessili, mobili e oggetti torniti; dall’albero si ricava lo sciroppo d’acero {{c:lefteri:30}}.',
    'L’acero a occhio d’uccello serve per il fondo dei violini; Jaguar lo usa come impiallacciatura negli interni delle berline di rappresentanza, mentre sui modelli di punta usa la radica di {{l:noce|noce}}. L’elasticità tenace dell’acero si sfrutta anche negli skateboard, grazie all’alto rapporto resistenza-peso {{c:lefteri:30}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'tornitura' },
    { nome: 'impiallacciatura', gemello: 'laminazione-legno' }
  ], fonte: '{{c:lefteri:30}}' },
  provenienza: [
    '**Provenienza.** L’acero duro cresce soprattutto in Canada e negli Stati Uniti orientali; molte altre varietà crescono in Europa e Asia Minore {{c:lefteri:31}}.',
    '**Costo.** La fonte non dà un prezzo al kg: ha un prezzo moderato {{c:lefteri:31}}.',
    '**Sostenibilità.** Non compare negli allegati CITES delle specie minacciate {{c:lefteri:31}}.'
  ],
  dubbi: ['Il Del Curto non nomina l’acero: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));
