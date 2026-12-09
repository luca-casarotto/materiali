// Gruppo 7b: fibre, seconda parte (Lefteri pp. 56–61).
// Uso: node strumenti/genera-gruppo7b.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda } = require('./gruppo6-comuni');

const famFibre = 'Fibre di origine vegetale o animale, rinnovabili e spesso compostabili {{c:lefteri:50-61}}.';

// ---------- CELLULOSA ----------
scrivi(scheda({
  slug: 'cellulosa', nome: 'Cellulosa', sigla: '', nomeOriginale: 'Cellulose',
  sintesi: 'Il polimero naturale delle pareti vegetali: dalla carta al cellofan, dalla celluloide al rayon, con usi troppo numerosi per elencarli {{c:lefteri:56}} {{c:delcurto:227}}.',
  inBreve: [
    'La cellulosa è uno degli ingredienti della natura che abbiamo sfruttato di più: l’abbiamo identificata, estratta e applicata in usi diversissimi. Non è possibile riassumerne le applicazioni in poche righe: vanno dalle carte artigianali coreane all’architettura di Shigeru Ban {{c:lefteri:56}}.',
    'Componente strutturale delle piante, è servita per plastiche di palline da ping-pong, occhiali da sole e manici di cacciavite, per le prime pellicole, per fibre e tessuti e naturalmente per la carta. Reagisce facilmente con acidi come l’acetico e il nitrico, dando acetati e nitrati come l’acetato e il nitrato di cellulosa {{c:lefteri:56}}.',
    'In Sri Lanka la si ricava perfino dallo sterco degli elefanti: la digestione dell’animale scompone e ammorbidisce le fibre, svolgendo la prima fase della fabbricazione della carta. La lampada a LED dell’immagine è fatta di fogli di carta DuraPulp sovrapposti {{c:lefteri:56}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Con emicellulosa e lignina è uno dei tre polimeri naturali che formano le cellule del legno {{c:delcurto:227}}; il legno è la materia prima della pasta di cellulosa e della carta {{c:delcurto:226}}.',
    'Per le parti in cartoncino si pressano insieme fogli di carta impregnati di {{l:pla|PLA}}, un materiale biodegradabile ricavato da amido di mais o {{l:canna-zucchero|canna da zucchero}}: calore e pressione fondono il PLA e legano gli strati in pezzi molto resistenti, che durano 3–4 anni di uso intenso e poi si biodegradano {{c:lefteri:56}}. La pasta di carta Södra è molto rigida, un’alternativa al compensato, e si produce senza sostanze tossiche {{c:lefteri:57}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dalla cellulosa al cellofan',
    didascalia: 'Come una soluzione di cellulosa diventa una pellicola trasparente {{c:lefteri:56}}.',
    passi: [
      { titolo: 'Viscosa', testo: 'fibre di legno o cotone in base alcalina' },
      { titolo: 'Estrusione', testo: 'attraverso una fessura stretta' },
      { titolo: 'Bagno acido', testo: 'la cellulosa si rigenera in un film' },
      { titolo: 'Lavaggio e sbiancatura' },
      { titolo: 'Cellofan' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('pasta Södra molto rigida, alternativa al compensato', '', L(57)), ND),
    riga('resistenza', v('fogli con PLA pressati: pezzi molto resistenti', '', L(56)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('carta con PLA: 3–4 anni di uso intenso, poi biodegradabile', '', L(56)), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('relativamente economica', '', L(57)), ND)
  ],
  pro: [
    'Ha un’enorme varietà di usi {{c:lefteri:56}}.',
    'È molto diffusa {{c:lefteri:56}}.'
  ],
  contro: [
    'La produzione può richiedere molta energia e sostanze nocive, anche se aziende come Södra non usano sostanze tossiche {{c:lefteri:56}}.'
  ],
  applicazioni: [
    'Carta, polpa pressata e circuiti stampati per l’elettronica. Oltre a carta, tessuti come il cotone e varie plastiche, è un riempitivo per plastiche dalla finitura fine, si usa negli alimenti e addensa pitture al lattice, inchiostri e cosmetici. Le palline da ping-pong in celluloide sono una miscela di nitrocellulosa e canfora {{c:lefteri:57}}.',
    'Dalla cellulosa sono nati i primi materiali plastici. Nel 1845 si sintetizzò il nitrato di cellulosa, da cui Alexander Parkes ricavò la Parkesine, primo polimero sintetico, prodotta industrialmente dal 1862 {{c:delcurto:240}}. Sciogliendo la cellulosa parzialmente nitrata e aggiungendo canfora si ottenne nel 1869 la celluloide; nel 1884 si brevettò il rayon, fibra lucente come la {{l:seta|seta}}, e la celluloide permise la pellicola fotografica al posto della lastra di vetro {{c:delcurto:241}}.',
    'Con paglia, trucioli e altre fibre entra nei pannelli di gesso per l’isolamento termico e acustico {{c:delcurto:212}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'polpa di carta', gemello: 'polpa-carta' },
    { nome: 'pressatura a caldo di fogli impregnati', gemello: 'stampaggio-compressione' },
    { nome: 'estrusione in bagno acido (cellofan)' }
  ], fonte: '{{c:lefteri:56}}' },
  provenienza: [
    '**Provenienza.** La cellulosa è molto diffusa {{c:lefteri:57}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economica {{c:lefteri:57}}.',
    '**Sostenibilità.** Per la pasta di carta il legno sminuzzato si cuoce per ore a 130–180 °C con un agente chimico: sono soprattutto i trattamenti chimici a preoccupare. La carta ha uno dei flussi di riciclo più grandi, ma molta carta raccolta in Europa viaggia fino in Cina; la carta riciclata, brunastra, si sbianca con ossido di magnesio, acqua ossigenata e cloro, e sia la carta vergine sia quella riciclata consumano molta acqua {{c:lefteri:56}}.'
  ],
  dubbi: [
    'Il Lefteri (p. 57) scrive che il cellofan e derivati come Tencel® e Rayon® furono sviluppati da DuPont e sono ora un marchio di Innovia Films: la frase mescola prodotti diversi e non è riportata.',
    'Il Lefteri descrive soprattutto prodotti a base di cellulosa (carta, DuraPulp, cellofan), non la cellulosa come materiale: per questo quasi tutte le celle numeriche sono n.d.'
  ],
  famiglia: famFibre
}));

// ---------- SETA ----------
scrivi(scheda({
  slug: 'seta', nome: 'Seta', sigla: '', nomeOriginale: 'Silk (from silk worms)',
  sintesi: 'La fibra naturale più resistente, lucente per la sezione prismatica, biocompatibile e biodegradabile: un “materiale nuovo e antico” {{c:lefteri:58}}.',
  inBreve: [
    'La seta fu coltivata per la prima volta in Estremo Oriente più di 5000 anni fa e diede vita a una delle prime industrie globali. Dalla via della seta è riemersa di recente come materiale rinnovabile con molte possibilità fuori dall’abbigliamento {{c:lefteri:58}}.',
    'Nasce come una proteina tutt’altro che affascinante, secreta da una ghiandola del baco che si nutre di foglie di gelso. È la fibra naturale più resistente e riflette la luce grazie alla sua sezione triangolare e prismatica {{c:lefteri:58}}.',
    'Il professor Fiorenzo Omenetto della Tufts University la chiama “un materiale nuovo e antico” e studia come riportarla allo stato liquido che ha nella ghiandola del baco. Anche la seta di ragno, che si è scoperta essere un ottimo conduttore di calore, e quella delle api sono allo studio {{c:lefteri:58}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Ha un alto rapporto resistenza-peso, qualità ottiche, bassa conducibilità termica; è sostenibile, biodegradabile, biocompatibile e commestibile {{c:lefteri:59}}.',
    'Un solo bozzolo dà fino a 1000 m di filo. Oltre alla tessitura si studiano altre lavorazioni, che dipendono dalla forma che prende la seta {{c:lefteri:58}}.',
    'La resistenza del sottilissimo filo di una ragnatela è oggi irraggiungibile per i materiali prodotti dall’uomo {{c:delcurto:12}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'La seta oltre il tessuto',
    didascalia: 'Il primo riquadro elenca le forme in cui si studia la seta, il secondo le tecniche proposte per lavorarla {{c:lefteri:58}}.',
    gruppi: [
      { titolo: 'Forme allo studio', voci: ['nanoparticelle', 'spugne', 'film', 'fibre', 'blocchi solidi'] },
      { titolo: 'Tecniche proposte', voci: ['stampa a getto d’inchiostro 2D e 3D', 'elettrofilatura', 'litografia ottica', 'stampaggio', 'microlavorazione laser', 'rivestimento per rotazione'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('la fibra naturale più resistente; alto rapporto resistenza-peso', '', L('58-59')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('bassa', '', L(59)), ND),
    riga('durabilita', v('biodegradabile', '', L(59)), ND),
    riga('ottiche', v('riflette la luce per la sezione triangolare e prismatica', '', L(58)), ND),
    riga('costo', v('i nuovi usi sono ancora in ricerca', '', L(59)), ND)
  ],
  pro: [
    'È molto resistente {{c:lefteri:58}}.',
    'Ha qualità ottiche eccellenti {{c:lefteri:58}}.',
    'È biocompatibile {{c:lefteri:58}}.',
    'È sostenibile {{c:lefteri:58}}.'
  ],
  contro: [
    'Gran parte delle ricerche sui nuovi usi è ancora in fase di sviluppo {{c:lefteri:58}}.'
  ],
  applicazioni: [
    'Oltre alla seta tessuta, Omenetto propone impianti nel corpo al posto di vene e arterie, fibre ottiche impiantabili che conservano dati grazie alle proprietà ottiche, prodotti compostabili e plastiche sostenibili {{c:lefteri:59}}.',
    'I Mongoli costruivano archi potentissimi incollando tendini, {{l:bambu|bambù}}, corno e seta {{c:delcurto:328}}. Il rayon, brevettato nel 1884, nacque per imitare la lucentezza della seta {{c:delcurto:241}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'tessitura', gemello: 'tessitura' },
    { nome: 'stampa a getto d’inchiostro 2D e 3D', gemello: 'prototipazione-rapida' },
    { nome: 'microlavorazione laser', gemello: 'taglio-laser' }
  ], fonte: '{{c:lefteri:58}}' },
  provenienza: [
    '**Provenienza.** La Cina era il cuore della via della seta ed è ancora il primo produttore mondiale, seguita dall’India {{c:lefteri:59}}.',
    '**Costo.** La fonte non dà un prezzo: le ricerche di Omenetto sono ancora in fase di sviluppo {{c:lefteri:59}}.',
    '**Sostenibilità.** È il materiale più “verde” che si possa avere: biodegradabile, biocompatibile e con una resa altissima, perché il baco si protegge avvolgendosi in un bozzolo fatto di un’unica fibra lunga un chilometro {{c:lefteri:58}}.'
  ],
  dubbi: ['Il Lefteri dà fino a 1000 m di filo per bozzolo nel riquadro sulla produzione e una fibra di un chilometro in quello sulla sostenibilità (p. 58): i due dati coincidono. Il Del Curto nomina la seta solo per gli archi mongoli e per il rayon; la frase sulla ragnatela (p. 12) riguarda la seta di ragno.'],
  famiglia: famFibre
}));

// ---------- CELLULOSA BATTERICA ----------
scrivi(scheda({
  slug: 'cellulosa-batterica', nome: 'Cellulosa batterica', sigla: '', nomeOriginale: 'Bacterial Cellulose',
  sintesi: 'Cellulosa pura filata da batteri nel tè kombucha: un tessuto che cresce e prende forma nello stesso passaggio {{c:lefteri:60}}.',
  inBreve: [
    'È una voce insolita, visto che la {{l:cellulosa|cellulosa}} compare già più volte, ma ci sono buoni motivi. Mostra un modo nuovo in cui i designer guardano alla formazione dei materiali; il progetto nasce da una stilista, Suzanne Lee, pioniera della cellulosa batterica come base per far crescere tessuti; ed è una scoperta che ha meritato molta attenzione {{c:lefteri:60}}.',
    'La giacca dell’immagine è di fibre di cellulosa pura, ma prodotte da batteri cresciuti in vasche di tè kombucha. Digerendo lo zucchero del tè, i batteri filano uno strato di cellulosa pura che dopo due o tre settimane diventa una pelle traslucida, da sollevare, raccogliere e formare {{c:lefteri:60}}.',
    'Colpisce anche che l’idea venga da una stilista e non da un chimico o un ingegnere: Suzanne Lee e i suoi collaboratori sono “nuovi materialogi”, creativi che sviluppano nuovi materiali {{c:lefteri:60}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Non è tossica, è compostabile e antimicrobica; lo spessore si controlla, frutta e verdura danno il colore; la produzione è in un solo passaggio e non lascia scarti. Per ora non è impermeabile {{c:lefteri:61}}.',
    'Di solito un materiale si estrae, si trasforma in fibre, granuli o fogli e poi si forma con un processo separato; qui invece cresce e prende forma nello stesso momento. Il tempo nella vasca decide lo spessore {{c:lefteri:60}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Un tessuto che cresce',
    didascalia: 'Come si ottiene il tessuto di cellulosa batterica: crescita e formatura avvengono nello stesso passaggio {{c:lefteri:60}}.',
    passi: [
      { titolo: 'Vasca di tè kombucha', testo: 'i batteri digeriscono lo zucchero' },
      { titolo: 'Filatura', testo: 'si forma uno strato di cellulosa pura' },
      { titolo: 'Due o tre settimane', testo: 'più tempo, più spessore' },
      { titolo: 'Raccolta', testo: 'la pelle traslucida si solleva' },
      { titolo: 'Formatura', testo: 'si modella nella forma voluta' }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('compostabile, antimicrobica; per ora non impermeabile', '', L(61)), ND),
    riga('ottiche', v('pelle traslucida; colorata con frutta e verdura', '', L('60-61')), ND),
    riga('costo', v('in sviluppo, non ancora in commercio', '', L(61)), ND)
  ],
  pro: [
    'Cresce e prende forma nello stesso momento {{c:lefteri:60}}.',
    'È del tutto sostenibile e non tossica {{c:lefteri:60}}.'
  ],
  contro: [
    'È ancora in sviluppo, quindi non è in commercio {{c:lefteri:60}}.',
    'Per ora non è impermeabile {{c:lefteri:60}}.'
  ],
  applicazioni: [
    'Secondo Suzanne Lee, un giorno si potrà produrre cellulosa batterica con forme, mani e colori diversissimi, fino a trovarla nei vestiti, nei libri e nelle riviste, nelle auto e negli edifici {{c:lefteri:61}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'crescita in vasca e formatura in un solo passaggio' }
  ], fonte: '{{c:lefteri:60}}' },
  provenienza: [
    '**Provenienza e costo.** BioCouture è ancora in fase di sviluppo e non è in commercio {{c:lefteri:61}}.',
    '**Sostenibilità.** La sostenibilità è nell’anima del progetto: è un’alternativa a piante che consumano molta acqua come il cotone, è compostabile e si può far crescere perfino da scarti {{c:lefteri:60}}.'
  ],
  dubbi: ['Il Del Curto non parla di cellulosa batterica: la sua colonna è n.d.'],
  famiglia: famFibre
}));
