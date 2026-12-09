// Gruppo 6a: legni di conifera (Lefteri pp. 14–23).
// Uso: node strumenti/genera-gruppo6a.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, densConifere } = require('./gruppo6-comuni');

const famConifere = 'Legni di conifera, detti legni dolci: vengono dalle gimnosperme e sono il 40% della produzione mondiale di legno {{c:delcurto:227}}.';

// ---------- CEDRO ROSSO ----------
scrivi(scheda({
  slug: 'cedro-rosso', nome: 'Cedro rosso', sigla: '', nomeOriginale: 'Red Cedar (Juniperus spp.)',
  sintesi: 'Il legno profumato delle matite: rossiccio, a grana fine e regolare, facile da lavorare e tra gli alberi meno minacciati {{c:lefteri:14}}.',
  inBreve: [
    'Temperare una matita ha qualcosa di terapeutico: il profumo pepato del legno appena tagliato è inconfondibile. La matita è un oggetto di legno con un rapporto immediato con chi la usa: la si tiene, la si intacca con l’unghia, la si annusa, la si appuntisce e la si mordicchia, finché da oggetto ben proporzionato diventa un mozzicone {{c:lefteri:14}}.',
    'Quel profumo viene dal cedro rosso, un legno dal durame bruno-rossiccio e dalla grana liscia e fine. Le prime matite prodotte in serie nacquero in Germania nel Seicento; negli Stati Uniti il 75% delle matite vendute è giallo, per uno standard ottocentesco in cui il giallo era segno di prestigio {{c:lefteri:14}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha una densità media, 380 kg/m³, una grana diritta, fine e regolare, e poca rigidità; non si presta alla curvatura a vapore {{c:lefteri:15}}.',
    'Si lavora bene a mano e a macchina e consuma poco le lame, ma inchiodato tende a spaccarsi {{c:lefteri:14}}.'
  ] },
  schemi: [ densConifere('cedro-rosso') ],
  proprieta: [
    riga('densita', v('380', 'kg/m³', L(15)), ND),
    riga('modulo', v('bassa rigidità', '', L(15)), ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tende a spaccarsi', '', L(14)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('il profumo tiene lontane le tarme', '', L(15)), ND),
    riga('ottiche', v('durame bruno-rossiccio; grana diritta, fine e regolare', '', L('14-15')), ND),
    riga('costo', v('prezzo moderato, facile da trovare', '', L(15)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:14}}.',
    'Ha un profumo aromatico {{c:lefteri:14}}.',
    'Ha una grana diritta e regolare {{c:lefteri:14}}.',
    'È sostenibile {{c:lefteri:14}}.'
  ],
  contro: [
    'Tende a spaccarsi {{c:lefteri:14}}.',
    'Si curva male a vapore {{c:lefteri:14}}.'
  ],
  applicazioni: [
    'Il profumo lo fa usare per scatole da sigari, armadi e cassapanche, dove tiene lontane le tarme, bare e impiallacciature per mobili. I trucioli di scarto si distillano per ricavarne oli essenziali {{c:lefteri:15}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione con utensili a mano e a macchina', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:14}}' },
  provenienza: [
    '**Provenienza.** Soprattutto dagli Stati Uniti orientali e dal Canada; anche da Uganda, Kenya e Tanzania {{c:lefteri:15}}.',
    '**Costo.** La fonte non dà un prezzo al kg. Il tipo più comune è il cedro rosso occidentale, a prezzo moderato e facile da trovare {{c:lefteri:15}}.',
    '**Sostenibilità.** Secondo l’Unione internazionale per la conservazione della natura (IUCN), il cedro rosso è tra gli alberi meno minacciati {{c:lefteri:14}}.'
  ],
  dubbi: ['Il Del Curto non nomina il cedro: la sua colonna è n.d.'],
  famiglia: famConifere
}));

// ---------- PINO ----------
scrivi(scheda({
  slug: 'pino', nome: 'Pino silvestre', sigla: '', nomeOriginale: 'Pine (Pinus sylvestris)',
  sintesi: 'Più che un legno, una famiglia: stabile, facile da lavorare e da finire, è il legno da lavoro della falegnameria e della cucina “di campagna” {{c:lefteri:16}}.',
  inBreve: [
    'Il nome evoca foreste profumate, ma non indica un legno preciso: è una famiglia che comprende il pino zuccherino, il pino della Table Mountain e il più noto pino silvestre. Va da un legno gommoso e resinoso a un biondo caldo e tostato, con alburno bianco e durame dal giallo-bruno chiaro al bruno-rossiccio, spesso con un lieve odore di resina {{c:lefteri:16}}.',
    'È tra i legnami più conosciuti e usati, scelto per le sue proprietà strutturali: resistenza, rigidità, lavorabilità, ottima stabilità e poco ritiro. Poiché cresce dai climi caldi a quelli freddi, il suo peso varia molto {{c:lefteri:16}}.',
    'L’altra associazione, oltre alle foreste, è l’estetica della cucina “di campagna”, che ha dominato le cucine europee per buona parte del tardo Novecento. All’opposto, la poltrona Favela di Fernando e Humberto Campana, costruita con pezzi accostati in modo improvvisato, si addice a un legno dagli usi così vari {{c:lefteri:16}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Pesa da 390 a 690 kg/m³, ha grana diritta e regolare, si ritira poco ed è poco resistente {{c:lefteri:17}}.',
    'In genere si lavora bene, ma la resina appiccicosa di alcuni pini dà problemi e i nodi morti possono staccarsi. Si incolla bene, se il pezzo non è troppo resinoso, e accetta bene mordenti, vernici, oli e lacche {{c:lefteri:16}}.',
    'Con l’abete è un tipico legno dolce, prodotto dalle gimnosperme {{c:delcurto:227}}.'
  ] },
  schemi: [ densConifere('pino') ],
  proprieta: [
    riga('densita', v('390–690', 'kg/m³', L(17)), ND),
    riga('modulo', v('rigido', '', L(16)), ND),
    riga('resistenza', v('bassa', '', L(17)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('ottima stabilità, poco ritiro; i nodi morti possono staccarsi', '', L('16-17')), ND),
    riga('ottiche', v('dal biondo al bruno-rossiccio; alburno bianco', '', L(16)), ND),
    riga('costo', v('in genere prezzo moderato', '', L(17)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:16}}.',
    'È dimensionalmente stabile {{c:lefteri:16}}.',
    'Accetta bene le finiture {{c:lefteri:16}}.',
    'È sostenibile {{c:lefteri:16}}.'
  ],
  contro: [
    'Non è particolarmente resistente {{c:lefteri:16}}.',
    'I nodi morti possono staccarsi {{c:lefteri:16}}.'
  ],
  applicazioni: [
    'La stabilità lo rende adatto ai modelli per fonderia, alle porte e ai tavoli da disegno. Si usa per costruzioni leggere e medie, barche, serramenti, mobili e pali del telegrafo. Come l’acero è apprezzato anche per i sottoprodotti: dalla sua resina si ricavano resine, catrame e trementina {{c:lefteri:17}}.',
    'I Mongoli costruivano archi potentissimi incollando tendini, {{l:bambu|bambù}}, corno e {{l:seta|seta}} con resina di pino {{c:delcurto:328}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione meccanica', gemello: 'lavorazione-cnc' },
    { nome: 'incollaggio', gemello: 'giunzioni-legno' },
    { nome: 'verniciatura e finitura', gemello: 'verniciatura-spruzzo' }
  ], fonte: '{{c:lefteri:16}}' },
  provenienza: [
    '**Provenienza.** Soprattutto Canada, Stati Uniti, Regno Unito, Europa continentale e Scandinavia, ma cresce dal Portogallo fino alla Siberia. Più il clima è freddo, più la crescita è lenta e migliore la qualità {{c:lefteri:17}}.',
    '**Costo.** La fonte non dà un prezzo al kg: la maggior parte dei pini ha un prezzo moderato {{c:lefteri:17}}.',
    '**Sostenibilità.** Cresce in fretta, quindi con una corretta gestione forestale si può considerare rinnovabile. Spesso si pianta accanto a querce “nutrici”, che riparano dal vento i giovani pini lasciando passare la luce {{c:lefteri:16}}.'
  ],
  dubbi: ['Il Del Curto nomina il pino solo come esempio di legno dolce (p. 227) e per la resina degli archi mongoli (p. 328): nessun valore, quindi la sua colonna è n.d.'],
  famiglia: famConifere
}));

// ---------- DOUGLAS ----------
scrivi(scheda({
  slug: 'douglas', nome: 'Douglasia', sigla: '', nomeOriginale: 'Douglas Fir (Pseudotsuga menziesii)',
  sintesi: 'Una conifera color miele dalle venature tigrate: rigida, resistente a compressione e flessione, quasi priva di nodi; non è un pino {{c:lefteri:18}} {{c:lefteri:19}}.',
  inBreve: [
    'La plastica resta sempre plastica: un tipo di {{l:pp|polipropilene}} sarà sempre lo stesso, in qualunque prodotto. La biografia dei materiali coltivati è invece una cronaca di clima e geografia: come nel vino la storia dell’uva si sente nel sapore, la storia del legno decide come funziona e che aspetto ha, e la venatura conserva la memoria del tempo e del luogo {{c:lefteri:18}}.',
    'La douglasia è meno nota del pino o del cedro, ma ha colori e venature splendidi: un caldo color miele con larghe fasce di durame bruno-rossiccio, segni ondulati quasi tigrati e un profumo ricco, dolce e speziato. Ha molti nomi, tra cui pino dell’Oregon, ma è una specie a sé e non un pino {{c:lefteri:18}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Pesa 530 kg/m³; è molto rigida, resiste molto a compressione e a flessione, contiene molta resina ed è quasi priva di nodi {{c:lefteri:19}}.',
    'Si trova in lunghezze notevoli e in qualità senza nodi; si lavora bene ma consuma le seghe, che vanno tenute affilate. Il legno cresciuto in fretta può spaccarsi se tagliato di traverso; la venatura tende a sollevarsi dopo la lucidatura e chiede più lavoro di finitura. Si incolla bene {{c:lefteri:18}}.'
  ] },
  schemi: [ densConifere('douglas') ],
  proprieta: [
    riga('densita', v('530', 'kg/m³', L(19)), ND),
    riga('modulo', v('alta rigidità', '', L(19)), ND),
    riga('resistenza', v('alta a compressione e a flessione', '', L(19)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('si spacca se tagliata di traverso', '', L(18)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('adatta ai serramenti esterni, senza alburno', '', L(19)), ND),
    riga('ottiche', v('color miele con fasce bruno-rossicce e segni tigrati', '', L(18)), ND),
    riga('costo', v('prezzo moderato rispetto ad altri legnami', '', L(19)), ND)
  ],
  pro: [
    'Ha pochi nodi {{c:lefteri:18}}.',
    'Si lavora facilmente {{c:lefteri:18}}.',
    'È molto rigida e resistente a flessione {{c:lefteri:18}}.',
    'È rinnovabile {{c:lefteri:18}}.'
  ],
  contro: [
    'Tagliata di traverso tende a spaccarsi {{c:lefteri:18}}.',
    'Richiede più lavoro di finitura di altri legni {{c:lefteri:18}}.'
  ],
  applicazioni: [
    'Si usa per serramenti esterni senza alburno, dove il trattamento preservante non è necessario ma può aiutare, serramenti interni, arredi e mobili, di solito non verniciati per mostrarne la venatura, e pavimenti. Nell’industria pesante serve per costruzioni e traversine ferroviarie; è anche una delle maggiori fonti di compensato al mondo {{c:lefteri:19}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione meccanica', gemello: 'lavorazione-cnc' },
    { nome: 'incollaggio', gemello: 'giunzioni-legno' },
    { nome: 'compensato', gemello: 'laminazione-legno' }
  ], fonte: '{{c:lefteri:18}} {{c:lefteri:19}}' },
  provenienza: [
    '**Provenienza.** Cresce in tutto il mondo, ma viene soprattutto da Stati Uniti e Canada; anche da Regno Unito, Francia, Australia e Nuova Zelanda {{c:lefteri:19}}.',
    '**Costo.** La fonte non dà un prezzo al kg: rispetto ad altri legnami ha un prezzo moderato {{c:lefteri:19}}.',
    '**Sostenibilità.** Non compare in nessuno dei tre allegati principali della lista CITES delle specie minacciate; cresce in fretta, quindi con una corretta gestione forestale si può considerare rinnovabile {{c:lefteri:18}}.'
  ],
  dubbi: ['Il Del Curto non nomina la douglasia: la sua colonna è n.d.'],
  famiglia: famConifere
}));

// ---------- PIOPPO ----------
scrivi(scheda({
  slug: 'pioppo', nome: 'Pioppo', sigla: '', nomeOriginale: 'Poplar (Populus spp.)',
  sintesi: 'Il legno dei fiammiferi: chiaro, leggero, tenace per il suo peso, brucia senza produrre sostanze tossiche e cresce in fretta anche su terreni poveri {{c:lefteri:20}} {{c:lefteri:21}}.',
  inBreve: [
    'Il legno non si pensa come materiale da produzione di massa: entra in prodotti di grande serie, ma non come la plastica o il metallo stampati, che escono a milioni tutti uguali. Anche i mobili di legno di Ikea si montano a mano. Il fiammifero, invece, è prodotto in serie come una lampadina e abbonda come una penna a sfera {{c:lefteri:20}}.',
    'Sfrutta la capacità del pioppo di bruciare facilmente senza produrre sostanze tossiche. Il legno si sfoglia in fogli, tagliati in bastoncini quadrati e infilati in piastre metalliche forate, a circa 40.000 al minuto, senza contatto umano: il bordo arrotondato alla base di ogni fiammifero ne è il segno. Un bagno chimico evita che la brace resti accesa e un passaggio nella paraffina lo fa bruciare meglio; una macchina ne produce circa 55 milioni al giorno {{c:lefteri:20}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Pesa 448 kg/m³, è chiaro, tenace per il suo peso, con grana diritta ma lanosa. Resiste bene alle schegge, poco agli urti, ha poca rigidità ed è soggetto agli insetti {{c:lefteri:21}}.',
    'La grana diritta lo rende facile da lavorare, ma si curva male a vapore e i mordenti danno risultati a chiazze {{c:lefteri:20}}.'
  ] },
  schemi: [ densConifere('pioppo') ],
  proprieta: [
    riga('densita', v('448', 'kg/m³', L(21)), ND),
    riga('modulo', v('bassa rigidità', '', L(21)), ND),
    riga('resistenza', v('tenace per il suo peso', '', L(21)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('resiste alle schegge, poco agli urti', '', L(21)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('deperibile; soggetto agli insetti', '', L('20-21')), ND),
    riga('ottiche', v('chiaro; i mordenti fanno chiazze', '', L('20-21')), ND),
    riga('costo', v('relativamente economico', '', L(21)), ND)
  ],
  pro: [
    'È tenace {{c:lefteri:20}}.',
    'Resiste bene alle schegge {{c:lefteri:20}}.',
    'Si lavora facilmente {{c:lefteri:20}}.',
    'È sostenibile {{c:lefteri:20}}.'
  ],
  contro: [
    'Si curva male a vapore {{c:lefteri:20}}.',
    'È deperibile {{c:lefteri:20}}.',
    'Resiste poco agli urti {{c:lefteri:20}}.',
    'Si rifinisce male {{c:lefteri:20}}.'
  ],
  applicazioni: [
    'Non bisogna sottovalutarlo per via dei fiammiferi: è stato usato per usi molto più gravosi, come i ceppi dei freni dei vagoni ferroviari, e poi per scatole e casse, serramenti interni e oggetti torniti come i giocattoli. È un’impiallacciatura comune nel compensato {{c:lefteri:21}}.',
    'Il pioppo è il legno della polpa per la carta: il suo tempo di rinnovo è di 10–20 anni, contro i 20–30 di un legno duro da arredo come il ciliegio e gli oltre 100 delle essenze pregiate {{c:delcurto:394}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'sfogliatura in fogli', gemello: 'laminazione-legno' },
    { nome: 'tornitura' },
    { nome: 'polpa per la carta', gemello: 'polpa-carta' }
  ], fonte: '{{c:lefteri:20}} {{c:lefteri:21}} {{c:delcurto:394}}' },
  provenienza: [
    '**Provenienza.** Europa, Stati Uniti e Canada {{c:lefteri:21}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economico {{c:lefteri:21}}.',
    '**Sostenibilità.** Cresce in fretta, quindi con una corretta gestione forestale si può considerare rinnovabile; cresce anche su terreni poveri e, da adulto, assorbe molta anidride carbonica {{c:lefteri:20}}. Come legno per la carta si rinnova in 10–20 anni {{c:delcurto:394}}.'
  ],
  dubbi: ['Il Lefteri mette il pioppo tra i legni di conifera (Softwood, p. 20); qui si rispetta la sua classificazione. Il Del Curto lo nomina solo nella Tab. 19.1 (p. 394), per la polpa della carta: la sua colonna è n.d.'],
  famiglia: 'Qui sta tra i legni di conifera, come nella classificazione per provenienza {{c:lefteri:20}}.'
}));

// ---------- TASSO ----------
scrivi(scheda({
  slug: 'tasso', nome: 'Tasso', sigla: '', nomeOriginale: 'Yew (Taxus baccata)',
  sintesi: 'La conifera dura: pesante, elastica e decorativa, il legno dell’arco lungo e delle sedie Windsor {{c:lefteri:22}} {{c:lefteri:23}}.',
  inBreve: [
    'Un libro sui materiali dovrebbe mostrare i prodotti che li sfruttano meglio. Per un legno resistente a trazione, pochi esempi battono l’arco, che riunisce in un solo pezzo proprietà meccaniche opposte {{c:lefteri:22}}.',
    'Nell’arco il dorso, all’esterno, lavora a trazione e il ventre, all’interno, a compressione. Il legno tradizionale per l’arco lungo è il tasso europeo: una laminazione naturale accosta il durame, interno al tronco, che resiste bene a compressione, e l’alburno, verso l’esterno, elastico a trazione. Con altri legni si usano composizioni, come {{l:hickory|hickory}} sul dorso e carpino sul ventre; oggi nelle gare si usano compositi di carbonio e vetro {{c:lefteri:22}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Pesa 670 kg/m³, relativamente molto; è durissimo, molto elastico e stabile, si colora discretamente, si rifinisce bene e si curva bene a vapore. È moderatamente difficile da lavorare per la crescita e la forma irregolari {{c:lefteri:23}}.',
    'Se {{l:balsa|balsa}} e {{l:tiglio|tiglio}} sono i legni duri teneri, il tasso è il legno dolce duro {{c:lefteri:22}}. Il nome “legno dolce” indica la botanica e non la durezza: alcuni legni duri, come la balsa, sono più teneri di alcuni legni dolci, come il tasso {{c:delcurto:227}}.'
  ] },
  schemi: [ densConifere('tasso') ],
  proprieta: [
    riga('densita', v('670', 'kg/m³', L(23)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('eccellente; durissimo', '', L('22-23')), v('più duro di alcuni legni duri, come la balsa', '', D(227))),
    riga('allungamento', v('eccellente elasticità', '', L(23)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona stabilità', '', L(23)), ND),
    riga('ottiche', v('molto decorativo; si rifinisce bene', '', L('22-23')), ND),
    riga('costo', v('prezzo ragionevole; i pezzi grandi sono rari e cari', '', L(23)), ND)
  ],
  pro: [
    'È molto resistente ed elastico {{c:lefteri:22}}.',
    'È stabile {{c:lefteri:22}}.',
    'Si curva molto bene a vapore {{c:lefteri:22}}.',
    'È molto decorativo {{c:lefteri:22}}.'
  ],
  contro: [
    'È difficile da lavorare {{c:lefteri:22}}.'
  ],
  applicazioni: [
    'Dagli antichi Egizi è simbolo di vita eterna, ed è per questo che si trova spesso nei cimiteri e nei sagrati; compare in letteratura, dagli archi di Tolkien alle bacchette di Harry Potter. È ottimo per la tornitura e i mobili, dà un’impiallacciatura molto decorativa ed è il legno tradizionale delle sedie Windsor {{c:lefteri:23}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'tornitura' },
    { nome: 'impiallacciatura', gemello: 'laminazione-legno' }
  ], fonte: '{{c:lefteri:22}} {{c:lefteri:23}}' },
  provenienza: [
    '**Provenienza.** Europa, Scandinavia, Algeria, Asia Minore, Iran settentrionale, Himalaya e Birmania {{c:lefteri:23}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è abbastanza comune e ha un prezzo ragionevole, ma gli alberi sono piccoli e irregolari, quindi i pezzi grandi sono rari e possono costare cari {{c:lefteri:23}}.',
    '**Sostenibilità.** Gli alberi di tasso sono meno di un tempo e molti usi per cui era perfetto sono passati al ferro. La specie è minacciata anche dagli abbattimenti, in parte per la domanda delle aziende farmaceutiche che estraggono un antitumorale, il taxolo, dalle foglie delle specie coltivate {{c:lefteri:22}}.'
  ],
  dubbi: ['Il Del Curto nomina il tasso solo come esempio di legno dolce più duro della balsa (p. 227): è l’unico dato della sua colonna.'],
  famiglia: famConifere
}));
