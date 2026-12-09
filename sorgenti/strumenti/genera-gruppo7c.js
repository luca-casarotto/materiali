// Gruppo 7c: materiali animali (Lefteri pp. 62–67, 70–71).
// Uso: node strumenti/genera-gruppo7c.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda } = require('./gruppo6-comuni');

const famAnimali = 'Materiali di origine animale: il cuoio, tradizionale, e materiali nati da scarti o da ricerche recenti {{c:lefteri:62-67}} {{c:lefteri:70-71}}.';

// ---------- CUOIO ----------
scrivi(scheda({
  slug: 'cuoio', nome: 'Cuoio bovino', sigla: '', nomeOriginale: 'Bovine Leather',
  sintesi: 'Il materiale sensoriale per eccellenza: odore caldo, grana unica, perfino un suono; tenace, idrorepellente, migliora con l’età, ma pesa molto sull’ambiente {{c:lefteri:62}} {{c:lefteri:63}}.',
  inBreve: [
    'Il cuoio è “il” materiale dei sensi: ha un odore ricco e caldo, una grana naturale diversa in ogni pezzo e perfino un suono, lo scricchiolio quando lo si rompe all’uso. Per sceglierlo contano allevamento, età e cura dell’animale: i vitelli giovani hanno meno morsi e graffi, per questo grandi pezzi di qualità sono difficili da trovare. Contano anche l’abilità di chi scuoia, la parte della mucca, il metodo di conservazione e il lavoro del conciatore {{c:lefteri:62}}.',
    'Bisogna conoscere qualità, tagli e tipi. Il fiore è lo strato esterno e il migliore; sotto c’è la prima crosta, di qualità minore, poi la seconda crosta, considerata in genere uno scarto. Il capretto, dalla pelle di capre giovani, è morbidissimo e a grana fine {{c:lefteri:62}}.',
    'Gli sgabelli di Willem de Ridder nascono da un sacco di cuoio fissato attorno a uno stampo e bollito: il cuoio si stringe e, raffreddandosi, indurisce; tolto lo stampo, resta una struttura abbastanza robusta da sedercisi {{c:lefteri:62}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È tenace e idrorepellente, dà una buona presa e le sue qualità migliorano con l’età {{c:lefteri:62}} {{c:lefteri:63}}.',
    'La produzione ha tre fasi: scuoiatura e preparazione, {{t:concia|trattamento con sostanze chimiche, come i tannini, che conserva la pelle animale e la rende resistente al degrado}} e rifinitura, detta anche crusting. Varie finiture migliorano superficie e uniformità; nel fiore corretto si imprime una grana artificiale per ottenere una texture costante, cosa molto comune nell’auto {{c:lefteri:62}}.',
    'Nel design contemporaneo c’è anche un approccio più brutale: il cuoio si bolle e si tende per ottenere forme e rigidità, e cuciture a mano e decorazioni traforate si uniscono a finiture verniciate industriali {{c:lefteri:62}}.',
    'Tra i materiali naturali, il cuoio unisce resistenza e flessibilità in un modo che l’industria fatica a ottenere {{c:delcurto:12}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalla pelle al cuoio',
    didascalia: 'Le tre fasi della produzione del cuoio, seguite dalle finiture di superficie {{c:lefteri:62}}.',
    passi: [
      { titolo: 'Scuoiatura e preparazione' },
      { titolo: 'Concia', testo: 'la pelle si conserva e resiste al degrado' },
      { titolo: 'Rifinitura (crusting)' },
      { titolo: 'Finiture di superficie', testo: 'per esempio la grana artificiale' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, v('resistente e flessibile', '', D(12))),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenace', '', L(62)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('idrorepellente; migliora con l’età', '', L(63)), ND),
    riga('ottiche', v('grana naturale, diversa in ogni pezzo', '', L(62)), ND),
    riga('costo', v('molto variabile: manodopera, qualità, dimensione della pelle', '', L(63)), ND)
  ],
  pro: [
    'È tenace e idrorepellente {{c:lefteri:62}}.',
    'Ha un’enorme gamma di usi {{c:lefteri:62}}.',
    'Ammette una grandissima varietà di finiture {{c:lefteri:62}}.'
  ],
  contro: [
    'Può avere un impatto ambientale molto pesante {{c:lefteri:62}}.'
  ],
  applicazioni: [
    'Più facile dire dove il cuoio non si usa: va dalle borse allo stampaggio insieme alla plastica nei telefoni cellulari di lusso {{c:lefteri:63}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'concia' },
    { nome: 'bollitura su stampo' },
    { nome: 'cucitura e imbottitura', gemello: 'imbottitura' },
    { nome: 'co-iniezione con la plastica', gemello: 'stampaggio-iniezione' }
  ], fonte: '{{c:lefteri:62}} {{c:lefteri:63}}' },
  provenienza: [
    '**Provenienza.** È largamente disponibile {{c:lefteri:63}}.',
    '**Costo.** La fonte non dà un prezzo al kg. Il costo varia moltissimo con la manodopera, il tipo e la qualità del cuoio e la dimensione della pelle rispetto ai difetti; la forma irregolare della mucca lascia anche molti piccoli ritagli inutilizzabili {{c:lefteri:63}}.',
    '**Sostenibilità.** L’impatto ambientale è enorme: la concia usa sostanze pericolose come il {{l:cromo|cromo}}, la depilazione usa calce caustica, e pesano l’allevamento e gli scarichi della produzione. La convenzione CITES regola il commercio del cuoio di animali esotici perché non metta a rischio le specie {{c:lefteri:63}}.'
  ],
  dubbi: ['Il Del Curto nomina il cuoio solo come esempio di materiale naturale resistente e flessibile (p. 12): è l’unico dato della sua colonna.'],
  famiglia: famAnimali
}));

// ---------- PELLE DI PESCE ----------
scrivi(scheda({
  slug: 'pelle-pesce', nome: 'Pelle di pesce', sigla: '', nomeOriginale: 'Fish Leather',
  sintesi: 'Un cuoio dalle fibre incrociate, più resistente degli altri a parità di spessore, ricavato da uno scarto della pesca; e non sa di pesce {{c:lefteri:64}}.',
  inBreve: [
    'Prima cosa da chiarire: la pelle di pesce non sa di pesce. L’innovazione dei materiali è spinta anche dalla ricerca di alternative sostenibili a materiali che si esauriscono. I materiali ecologici non sono più solo sacchetti degradabili o cancelleria in carta riciclata: il nuovo “eco chic” chiede che anche i prodotti di fascia alta, dai mobili alle auto, usino materiali di provenienza etica e rapidamente rinnovabili {{c:lefteri:64}}.',
    'Si distingue per la resistenza, dovuta alle fibre incrociate: nel {{l:cuoio|cuoio bovino}} le fibre corrono in una sola direzione. A parità di spessore è quindi più resistente degli altri cuoi; secondo un fornitore, tre strisce di 1,75 cm intrecciate possono trainare un’automobile {{c:lefteri:64}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Ha resistenza a trazione e allo strappo relativamente alte; è idrorepellente, traspirante, dà una buona presa e le sue qualità migliorano con l’età {{c:lefteri:65}}.',
    'Rispetto alla semplice pelle, il cuoio di pesce è conciato con tannini, che lo conservano e lo fanno resistere al degrado. La concia ha più fasi: la prima toglie gli oli di pesce, quindi l’odore, e rinforza la pelle. Per il resto si produce e si lavora come il cuoio bovino: scuoiatura e preparazione, concia e rifinitura {{c:lefteri:64}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalla pelle di pesce al cuoio',
    didascalia: 'Le fasi della produzione: come per il cuoio bovino, con in più l’eliminazione degli oli di pesce {{c:lefteri:64}}.',
    passi: [
      { titolo: 'Scuoiatura e preparazione' },
      { titolo: 'Via gli oli di pesce', testo: 'sparisce l’odore, la pelle si rinforza' },
      { titolo: 'Concia con tannini', testo: 'si conserva e resiste al degrado' },
      { titolo: 'Rifinitura' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('a trazione relativamente alta; più dei cuoi di pari spessore', '', L('64-65')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('resistenza allo strappo relativamente alta', '', L(65)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('idrorepellente; resiste al degrado grazie alla concia', '', L('64-65')), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('prezzo moderato', '', L(64)), ND)
  ],
  pro: [
    'È idrorepellente {{c:lefteri:64}}.',
    'È resistente, anche allo strappo {{c:lefteri:64}}.',
    'Si lavora facilmente {{c:lefteri:64}}.',
    'Sfrutta un sottoprodotto della pesca {{c:lefteri:64}}.'
  ],
  contro: [
    'Come per il cuoio bovino, la concia può usare sostanze nocive {{c:lefteri:64}}.'
  ],
  applicazioni: [
    'Gli usi sono simili a quelli del cuoio bovino, dalle scarpe ai mobili {{c:lefteri:65}}; l’immagine della fonte mostra una cover per telefono {{c:lefteri:64}}. Ne deriva anche una plastica di pesce {{c:lefteri:65}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'concia' },
    { nome: 'lavorazioni del cuoio bovino' }
  ], fonte: '{{c:lefteri:64}}' },
  provenienza: [
    '**Provenienza.** Pesci di mare e d’acqua dolce da ogni parte del pianeta {{c:lefteri:65}}.',
    '**Costo.** La fonte non dà un prezzo al kg: ha un prezzo moderato {{c:lefteri:64}}.',
    '**Sostenibilità.** La CITES regola anche questi cuoi. Il pesce deve venire da fonti certificate e non da specie minacciate: secondo i fornitori, nessuna specie usata è nella lista e si tratta di prodotti della pesca commerciale {{c:lefteri:64}}.'
  ],
  dubbi: ['Il Lefteri dà strisce di «1.75cm (1/2 in)» (p. 64): 1,75 cm corrispondono a circa 0,7 pollici. Si riporta solo il valore in centimetri. Il Del Curto non nomina la pelle di pesce: la sua colonna è n.d.'],
  famiglia: famAnimali
}));

// ---------- SQUAME ----------
scrivi(scheda({
  slug: 'squame', nome: 'Squame di pesce', sigla: '', nomeOriginale: 'Fish Scales',
  sintesi: 'Un materiale stampabile fatto al 100% di squame, scarto di uno scarto: resistente, sembra plastica, si colora facilmente e si scioglie in acqua {{c:lefteri:66}} {{c:lefteri:67}}.',
  inBreve: [
    'Erik de Laurens è uno dei “nuovi materialogi”: come la stilista Suzanne Lee con BioCouture, viene dal design e contesta l’idea che l’innovazione dei materiali debba venire solo dalla scienza. Non contento di oli, lische, carne e pelle, ricava altro valore dal pesce trasformandone le squame in un materiale stampabile {{c:lefteri:66}}.',
    '“Fish Feast” è nato al Royal College of Art per esplorare alternative alla globalizzazione e alla dipendenza dal petrolio e quindi dalla plastica. In Normandia, sua regione d’origine, de Laurens trovò un’azienda che produceva cuoio dalla {{l:pelle-pesce|pelle di pesce}} scartata dalla pesca locale: per lavorarla, il pesce va squamato, e da qui l’idea di usare il sottoprodotto di un sottoprodotto {{c:lefteri:66}}.',
    'Per un bicchiere servono due salmoni di taglia media, cioè 60 g di squame secche. La struttura naturale lo rende sorprendentemente resistente e facile da tingere; il prossimo obiettivo è sviluppare prodotti che sostengano le comunità di pescatori {{c:lefteri:66}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È resistente, al tatto sembra plastica e non ha né odore né consistenza di pesce; si scioglie in acqua, si colora facilmente, ha un effetto marmorizzato unico ed è compostabile {{c:lefteri:67}}.',
    'Si forma per stampaggio a compressione. Le squame variano molto per dimensione, forma e colore, ma va bene qualunque pesce, purché le squame superino circa 5 mm di diametro {{c:lefteri:66}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dal pesce al bicchiere',
    didascalia: 'Il percorso delle squame, scarto della produzione di cuoio di pesce, fino a un bicchiere {{c:lefteri:66}}.',
    passi: [
      { titolo: 'Squamatura', testo: 'prima di conciare la pelle di pesce' },
      { titolo: 'Squame oltre i 5 mm', testo: 'di qualunque pesce' },
      { titolo: 'Stampaggio a compressione' },
      { titolo: 'Un bicchiere', testo: '60 g di squame secche, due salmoni' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('buona', '', L(67)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('si scioglie in acqua; compostabile', '', L(67)), ND),
    riga('ottiche', v('effetto marmorizzato; si colora facilmente', '', L(67)), ND),
    riga('costo', v('non ancora in commercio', '', L(67)), ND)
  ],
  pro: [
    'È resistente {{c:lefteri:66}}.',
    'Si tinge facilmente {{c:lefteri:66}}.',
    'Ha una bella finitura {{c:lefteri:66}}.',
    'È sostenibile {{c:lefteri:66}}.'
  ],
  contro: [
    'Non è ancora in commercio {{c:lefteri:66}}.'
  ],
  applicazioni: [
    'Oltre al bicchiere, de Laurens ha provato i calici e propone altri oggetti usa e getta, come quelli da picnic, che si possono lasciare a terra a decomporsi dopo l’uso {{c:lefteri:67}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' }
  ], fonte: '{{c:lefteri:66}}' },
  provenienza: [
    '**Provenienza e costo.** Il materiale non si può ancora comprare {{c:lefteri:67}}.',
    '**Sostenibilità.** Va oltre le credenziali di molti materiali simili: è fatto al 100% di squame, sottoprodotto di un flusso di scarti di seconda generazione {{c:lefteri:66}}.'
  ],
  dubbi: ['Il Lefteri dà 5 mm come «1/5 in» (p. 66): la conversione è corretta. Il Del Curto non parla di squame: la sua colonna è n.d.'],
  famiglia: famAnimali
}));

// ---------- PROTEINE ----------
scrivi(scheda({
  slug: 'proteine', nome: 'Plastica da proteine', sigla: '', nomeOriginale: 'Protein',
  sintesi: 'Una plastica ricavata dalla cheratina delle piume di pollo, scarto dell’industria alimentare: trasparente, fragile e biodegradabile, ancora in sviluppo {{c:lefteri:70}} {{c:lefteri:71}}.',
  inBreve: [
    'Si stima che una sola azienda nordamericana macelli sei milioni di polli al giorno per l’industria alimentare: un esempio della scala dei consumi e degli scarti. Cercando alternative alla petrolchimica per fare plastica, bisogna guardare anche agli scarti dell’industria {{c:lefteri:70}}.',
    'Le bioplastiche oggi si dividono in quattro gruppi: da amido, da oli vegetali, da fermentazione di monomeri e da proteine. In Australia il CSIRO studia come trasformare in plastica le piume di questi scarti, estraendone la proteina. L’idea non è nuova: alcune delle prime plastiche venivano dalla caseina del latte, e un’altra dal sangue bovino {{c:lefteri:70}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'La proteina delle piume è la {{t:cheratina|proteina che dà resistenza a capelli e unghie, presente anche nelle piume}}. Le piume si riducono in piccoli pezzi; il calore scompone le proteine, che poi si legano in una polimerizzazione formando catene più lunghe e una struttura rigida {{c:lefteri:70}}.',
    'È un’alternativa alle plastiche da petrolio, trasparente, fragile e biodegradabile {{c:lefteri:71}}. I primi test indicano che si può formare per termoformatura, estrusione, stampaggio a compressione, a iniezione e per soffiaggio {{c:lefteri:70}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalle piume alla plastica',
    didascalia: 'Come le piume di pollo diventano una plastica, e come la si potrebbe formare secondo i primi test {{c:lefteri:70}}.',
    passi: [
      { titolo: 'Piume di pollo', testo: 'scarto dell’industria alimentare' },
      { titolo: 'Frammentazione', testo: 'le piume si riducono in piccoli pezzi' },
      { titolo: 'Calore', testo: 'le proteine si scompongono' },
      { titolo: 'Polimerizzazione', testo: 'catene più lunghe, struttura rigida' },
      { titolo: 'Formatura', testo: 'termoformatura, estrusione, stampaggio…' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('struttura rigida', '', L(70)), ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('fragile', '', L(71)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('molto biodegradabile', '', L(71)), ND),
    riga('ottiche', v('trasparente', '', L(71)), ND),
    riga('costo', v('in sviluppo, non ancora in commercio', '', L(71)), ND)
  ],
  pro: [
    'Può sostituire le plastiche da petrolio {{c:lefteri:70}}.',
    'È biodegradabile {{c:lefteri:70}}.',
    'Sfrutta gli scarti dell’industria alimentare {{c:lefteri:70}}.'
  ],
  contro: [
    'È fragile {{c:lefteri:70}}.',
    'Non è ancora in commercio {{c:lefteri:70}}.'
  ],
  applicazioni: [
    'La plastica da piume potrebbe servire per ogni tipo di prodotto, da bicchieri e piatti ai mobili; usa piume che altrimenti finirebbero in discarica ed è molto biodegradabile {{c:lefteri:71}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'termoformatura', gemello: 'termoformatura' },
    { nome: 'estrusione' },
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' }
  ], fonte: '{{c:lefteri:70}}' },
  provenienza: [
    '**Provenienza e costo.** Il materiale non è ancora in commercio: è in sviluppo {{c:lefteri:71}}.',
    '**Sostenibilità.** Le proteine animali sono soggette a regole severe. Dopo i casi di BSE (la “mucca pazza”) in Canada, sangue e ossa sono stati esclusi dalla lavorazione degli scarti per paura dei prioni, proteine infettive che causano la malattia, con un danno economico per i produttori di carne {{c:lefteri:70}}.'
  ],
  dubbi: ['Il Lefteri indica la termoformatura come «vacuum forming» (p. 70): è la termoformatura sotto vuoto. Il Del Curto non parla di plastiche da proteine: la sua colonna è n.d.'],
  famiglia: famAnimali
}));
