// Genera i JSON del gruppo 2: 7 approfondimenti + 3 pagine di servizio.
// Uso: node genera-gruppo2.js dati
'use strict';
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const scrivi = d => fs.writeFileSync(path.join(OUT, d.slug + '.json'), JSON.stringify(d, null, 1) + '\n');
const D = p => ({ libro: 'delcurto', pagina: p });
const v = (val, u, fonte, extra = {}) => Object.assign({ v: val }, u ? { u } : {}, fonte ? { fonte } : {}, extra);
const barra = (nome, valore, numero) => Object.assign({ nome, valore }, numero !== undefined ? { numero } : {});
const voce = (nome, paragrafi, progetto) => Object.assign({ nome, paragrafi }, progetto ? { progetto } : {});

// ===================== SELEZIONE =====================
scrivi({
  tipo: 'approfondimento', slug: 'selezione', titolo: 'La selezione dei materiali',
  descrizione: 'Come si sceglie un materiale: famiglie, fasi del progetto, vincoli e obiettivi.',
  sintesi: 'Scegliere un materiale vuol dire cercare il profilo di proprietà che risponde ai requisiti del progetto, tenendo conto della forma e del processo che lo rendono realizzabile {{c:delcurto:2-4}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Perché la scelta conta', paragrafi: [
      'Il materiale decide se un prodotto svolge la sua funzione, quali forme si possono ottenere e quali sensazioni suscita in chi lo usa. Per questo la scelta non può essere casuale: deve essere consapevole e motivata {{c:delcurto:2}}.',
      'Ai materiali si chiede di reggere carichi, di isolare o di condurre calore ed elettricità, di trasmettere o riflettere la luce, di resistere ad ambienti aggressivi, contenendo allo stesso tempo costi e impatto ambientale {{c:delcurto:2}}.',
      'Durante il progetto non si cerca direttamente un materiale, ma un insieme di valori di proprietà: il {{t:profilo di proprietà|l’insieme degli attributi di un materiale: proprietà, modi di trasformarlo, conseguenze ambientali dell’uso, applicazioni tipiche}} che risponde meglio alle esigenze {{c:delcurto:3-4}}. Le proprietà sono spiegate nella pagina {{l:proprieta|Le proprietà dei materiali}} {{c:delcurto:3}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Le famiglie di materiali',
      intro: ['Per orientarsi, i materiali si raggruppano in famiglie: i membri di una famiglia hanno proprietà, lavorazioni e talvolta applicazioni simili. Le famiglie si dividono poi in classi, sottoclassi e singoli materiali {{c:delcurto:3-4}}.'],
      voci: [
        voce('Metalli', ['Atomi di uno o più elementi metallici, come ferro, rame e alluminio, a volte con piccole quantità di elementi non metallici come carbonio o azoto {{c:delcurto:19}}.']),
        voce('Polimeri', ['Comprendono gli elastomeri. Sono materiali organici fatti di lunghe catene a base di carbonio {{c:delcurto:3-4}} {{c:delcurto:19-20}}.']),
        voce('Ceramici', ['Comprendono i vetri. Ne fanno parte anche i ceramici tradizionali come argille e porcellane, i ceramici avanzati come allumina e zirconia, e i cementi {{c:delcurto:4}} {{c:delcurto:20}}.']),
        voce('Compositi', ['Uniscono due o più materiali della stessa famiglia o di famiglie diverse, e si considerano di solito una famiglia a sé {{c:delcurto:4}}.'])
      ] },
    { tipo: 'testo', titolo: 'Materiale, forma e processo', paragrafi: [
      'La scelta del materiale e quella della tecnologia sono legate: un materiale si lavora con alcuni processi e non con altri, e il processo può a sua volta modificarne le proprietà {{c:delcurto:3}}.',
      'Anche la forma conta: forme allungate e forme cave richiedono processi diversi, e la scelta del processo dipende molto dalla forma del prodotto {{c:delcurto:4}}. Le influenze vanno nei due sensi e diventano più strette quanto più il progetto è sofisticato {{c:delcurto:7}}. I processi sono trattati nel sito gemello «Processi per il design» {{c:delcurto:7}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Le fasi del progetto',
      intro: ['Il percorso parte dal bisogno, descritto nel brief come elenco di requisiti, e arriva alle specifiche finali: la {{t:distinta base|elenco dei componenti e dei materiali di un prodotto; in inglese BOM, Bill Of Materials}}. Spesso si parte da un prodotto esistente da migliorare o da rendere meno costoso {{c:delcurto:4-5}}.'],
      voci: [
        voce('Concept', ['Si confrontano soluzioni alternative. Bastano valori indicativi delle proprietà, ma per il maggior numero possibile di materiali: tutte le opzioni sono aperte {{c:delcurto:5}}.']),
        voce('Progetto preliminare', ['Si fanno un primo dimensionamento e una prima scelta di materiali e processi. La rosa si restringe e servono dati più precisi, presi da manuali e software dedicati a una famiglia. Il rischio è perdere di vista le alternative {{c:delcurto:5-6}}.']),
        voce('Progetto esecutivo', ['Restano pochi materiali, a volte uno solo, e i dati vengono dalle schede tecniche dei produttori. Le proprietà variano con la produzione: per i componenti critici si fanno prove su un campione del materiale che si userà davvero {{c:delcurto:6}}.'])
      ] },
    { tipo: 'definizioni', titolo: 'Vincoli e obiettivi',
      intro: ['Prima di cercare i candidati bisogna distinguere due tipi di requisiti. Nell’esempio di una sedia: che non si rompa e non si deformi troppo sono vincoli; essere più leggera e meno costosa possibile sono obiettivi {{c:delcurto:7}}.'],
      voci: [
        voce('Vincolo', ['Condizione che va rispettata per forza, di solito una soglia su una proprietà del materiale o su una caratteristica del processo {{c:delcurto:7}}.'],
          'I materiali fuori dai limiti, anche per una sola proprietà, si scartano subito {{c:delcurto:7}}.'),
        voce('Obiettivo', ['Grandezza da portare al valore più alto o più basso possibile: spesso costo, massa o volume, ma possono essercene altre {{c:delcurto:7}}.'],
          'I materiali rimasti si mettono in classifica secondo l’obiettivo {{c:delcurto:7-8}}.')
      ] },
    { tipo: 'testo', titolo: 'Il percorso in quattro passi', paragrafi: [
      'Prima si traducono le funzioni del componente in proprietà e vincoli. Poi si scartano i materiali che non li rispettano. Si ordinano i rimasti secondo l’obiettivo. Infine ci si documenta sui primi della classifica: non basta prendere il primo, bisogna capire come si usa e come si progetta con esso {{c:delcurto:7-8}}.',
      'Le informazioni si trovano in manuali, schede tecniche dei fornitori, banche dati e siti qualificati {{c:delcurto:8}}. La scelta del processo segue una strada parallela: vincoli di dimensione, forma, precisione e compatibilità con il materiale escludono i processi inadatti {{c:delcurto:8}}.'
    ]}
  ]
});

// ===================== STRUTTURA E LEGAMI =====================
scrivi({
  tipo: 'approfondimento', slug: 'struttura-legami', titolo: 'Struttura e legami',
  descrizione: 'Dai legami tra gli atomi alla struttura cristallina, amorfa o semicristallina: perché metalli, polimeri e ceramici si comportano in modo diverso.',
  sintesi: 'Le proprietà di un materiale dipendono dai legami tra i suoi atomi e da come atomi e molecole sono disposti nello spazio {{c:delcurto:11-18}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Sei domande per cominciare', paragrafi: [
      'Perché la fune di una seggiovia è d’{{l:acciaio|acciaio}} e non di plastica? Perché una lastra di vetro ben appoggiata regge un’automobile, ma si spezza al passaggio di un triciclo se un lato poggia su un gradino? Perché le pentole sono d’{{l:acciaio-inox|acciaio inossidabile}} o d’{{l:alluminio|alluminio}} e gli scolapasta di plastica? Perché alcuni sottopentola sono in ceramica? Perché il {{l:rame|rame}} conduce la corrente e il nylon no? Perché i metalli brillano e non sono trasparenti? {{c:delcurto:10}}',
      'Per rispondere non basta sapere di che cosa è fatto un materiale: bisogna guardare come i suoi atomi o le sue molecole sono legati tra loro {{c:delcurto:10-11}}. Le risposte sono in fondo alla pagina.'
    ]},
    { tipo: 'testo', titolo: 'Una palla d’argilla', paragrafi: [
      'Granelli d’argilla asciutti non stanno insieme. Impastati con l’acqua si tengono grazie a legami deboli e si possono modellare. Cotti in forno, l’acqua evapora ma si formano legami forti: la palla diventa ceramica, molto più resistente. Stessi granelli, legami diversi, materiali diversi {{c:delcurto:11-12}}.',
      'Gli atomi sono più stabili quando hanno otto elettroni nel livello più esterno, come i gas nobili. Per arrivarci si legano ad altri atomi, e il tipo di legame che formano dipende proprio da questi elettroni esterni {{c:delcurto:13}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Quattro tipi di legame', voci: [
      voce('Legame ionico', ['Un atomo cede elettroni a un altro: si formano due ioni di carica opposta che si attraggono, come nel sale da cucina. L’attrazione è uguale in tutte le direzioni, quindi anche le proprietà lo sono {{c:delcurto:14-15}}.']),
      voce('Legame covalente', ['Due atomi mettono in comune uno, due o tre elettroni. Il carbonio ne forma fino a quattro e costruisce le lunghe catene dei polimeri. Il legame ha una direzione, e le proprietà possono cambiare con la direzione {{c:delcurto:15}}.']),
      voce('Legame metallico', ['I metalli, circa i 3/4 degli elementi, hanno pochi elettroni esterni, debolmente legati: si muovono liberi tra gli atomi come una nuvola. Il legame è forte e uguale in tutte le direzioni {{c:delcurto:15-16}}.']),
      voce('Legami deboli', ['Attrazioni tra molecole con cariche parziali: legame idrogeno, legame dipolo-dipolo, forze di Van der Waals. Da soli danno sostanze poco resistenti, come l’acqua. In una {{t:macromolecola|molecola lunghissima, fatta di moltissimi atomi uniti da legami covalenti, simile a una catena}} però sono così numerosi da dare resistenza, come nei polimeri: un piatto di riso si separa facilmente, uno di spaghetti no {{c:delcurto:16}}.'])
    ] },
    { tipo: 'definizioni', titolo: 'Tre modi di disporsi', voci: [
      voce('Struttura cristallina', ['Atomi in un ordine regolare che si ripete: gran parte dei metalli e i ceramici. I legami sono forti e la resistenza alta {{c:delcurto:17}}.',
        'Nei metalli le {{t:dislocazioni|difetti del reticolo cristallino che permettono a una parte del cristallo di scorrere sull’altra rompendo pochi legami per volta}} rendono possibile la deformazione plastica, da cui si ottengono lamiere, barre, fili e pezzi stampati. Il reticolo dei ceramici invece non si deforma: dopo la cottura la forma non cambia più {{c:delcurto:17-18}}.']),
      voce('Struttura amorfa', ['Gruppi di atomi o molecole disposti senza ordine e tenuti insieme da legami deboli, per cui le proprietà meccaniche sono più basse. È il caso dei vetri e di alcuni polimeri {{c:delcurto:18}}.']),
      voce('Struttura semicristallina', ['Zone ordinate e zone disordinate convivono, come in molti polimeri. Nessun polimero è del tutto cristallino, ma la cristallinità può superare il 90% {{c:delcurto:18}}.',
        'Le zone cristalline fondono a una temperatura più alta di quella a cui rammolliscono le amorfe: questi polimeri si usano in un campo di temperature più ampio e sono meno fragili degli amorfi {{c:delcurto:18}}.'])
    ] },
    { tipo: 'definizioni', titolo: 'Le tre classi principali', voci: [
      voce('Metalli', ['Reticoli cristallini con legame metallico ed elettroni liberi di muoversi {{c:delcurto:19}}.', 'Ne derivano alte proprietà meccaniche, grande deformabilità plastica, rottura di solito tenace, facilità di formare leghe, alta conducibilità elettrica e termica e la tipica lucentezza {{c:delcurto:19}}.']),
      voce('Polimeri', ['Lunghe catene di carbonio legate al loro interno da legami covalenti e tra loro solo da legami deboli {{c:delcurto:19-20}}.', 'Ne derivano inerzia chimica, leggerezza, isolamento termico ed elettrico, proprietà meccaniche modeste e rammollimento a temperature non alte; si stampano facilmente in forme complesse dopo un riscaldamento moderato {{c:delcurto:20}}.']),
      voce('Ceramici', ['Elementi metallici e non metallici legati in rapporti fissi da legami ionici o covalenti, in reticoli ordinati; il vetro fa eccezione perché è amorfo {{c:delcurto:20-21}}.', 'Ne derivano alta resistenza a compressione ma bassa a trazione, isolamento termico ed elettrico, inerzia chimica, resistenza alle alte temperature e rottura fragile. Non si deformano plasticamente: la forma si dà prima della cottura, mentre i vetri si formano ad alta temperatura {{c:delcurto:21}}.'])
    ] },
    { tipo: 'tabellaSemplice', titolo: 'Metalli, polimeri e ceramici a confronto', fonte: D(21),
      intro: ['Il confronto è qualitativo: i valori numerici sono nella pagina {{l:proprieta|Le proprietà dei materiali}} {{c:delcurto:21}}.'],
      colonne: ['Proprietà', 'Metalli', 'Polimeri', 'Ceramici'],
      righe: [
        ['Resistenza meccanica', 'Alta', 'Bassa', 'Media'],
        ['Tenacità', 'Alta', 'Media', 'Bassa'],
        ['Conducibilità termica', 'Media', 'Bassa', 'Bassa/media'],
        ['Conducibilità elettrica', 'Alta', 'Bassa', 'Bassa'],
        ['Resistenza ambientale', 'Bassa/media', 'Media', 'Alta']
      ] },
    { tipo: 'definizioni', titolo: 'Le risposte', voci: [
      voce('La fune della seggiovia', ['Deve reggere forze molto alte senza rompersi: serve un metallo, che ha solo legami forti. In un polimero le catene si allineerebbero nella direzione del carico e la fune si allungherebbe molto; quella d’acciaio si allunga circa un decimo {{c:delcurto:22}}.']),
      voce('La lastra di vetro', ['I ceramici resistono bene a compressione ma poco a trazione e quindi a flessione. Appoggiata su un gradino, la lastra si flette; non potendo deformarsi plasticamente, l’energia fa propagare le cricche e il vetro si rompe {{c:delcurto:22}}.']),
      voce('Pentole e scolapasta', ['Un polimero non regge la fiamma, che arriva a diverse centinaia di gradi; l’acqua bollente invece non supera i 100 °C, una temperatura che la plastica di uno scolapasta sopporta, e costa meno {{c:delcurto:22-23}}.']),
      voce('Il sottopentola', ['I ceramici isolano il calore perché i loro elettroni sono impegnati nei legami tra gli atomi {{c:delcurto:23}}.']),
      voce('Rame e nylon', ['La corrente è un movimento di elettroni. Nei metalli gli elettroni esterni sono liberi, nei polimeri sono impegnati nei legami covalenti delle catene: salvo casi molto particolari, i polimeri sono isolanti {{c:delcurto:23}}.']),
      voce('Metalli lucenti', ['I metalli assorbono la luce visibile, per questo non sono trasparenti, e la riemettono. Rame e oro assorbono di più il blu e il verde e appaiono rossi, gialli o arancio; argento e alluminio riemettono tutti i colori e appaiono bianco-argento {{c:delcurto:23}}.'])
    ] }
  ]
});

// ===================== SOLLECITAZIONI =====================
scrivi({
  tipo: 'approfondimento', slug: 'sollecitazioni', titolo: 'Le sollecitazioni su un oggetto',
  descrizione: 'Forze, momenti, equilibrio, vincoli e azioni interne: come si capisce dove un oggetto rischia di rompersi.',
  sintesi: 'Prima di scegliere materiale e spessori bisogna capire quali forze agiscono su un oggetto e come si trasmettono al suo interno {{c:delcurto:52-53}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Il caso della sedia', paragrafi: [
      'Quando ci si siede, il peso del corpo comprime le gambe della sedia: su ciascuna agisce circa un quarto del peso. Appoggiando la schiena, lo schienale tende a ruotare e sollecita il collegamento con la seduta, che è il punto critico {{c:delcurto:52}}.',
      'Le sedie in metallo hanno gambe sottili e di piccola sezione, quelle in plastica sezioni ampie e nervature, quelle in legno o in vetro stanno in mezzo. Non è un caso: forme e spessori dipendono dalle forze in gioco e dalla rigidità e resistenza del materiale {{c:delcurto:52}}.',
      'Per arrivare al dimensionamento servono cinque concetti: forza, momento, equazioni della statica, reazioni vincolari e azioni interne. Il passo successivo è nella pagina {{l:dimensionamento|Il dimensionamento}} {{c:delcurto:53}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Forza e peso', voci: [
      voce('Forza', ['È il prodotto di una massa per un’accelerazione, F = m · a. È un vettore: ha un’intensità, una direzione e un verso, e si disegna con una freccia lunga in proporzione al suo valore {{c:delcurto:53-55}}.']),
      voce('Newton e kg forza', ['L’unità di misura della forza è il newton (N). Il vecchio kg forza è il peso di 1 kg sulla Terra, dove l’accelerazione di gravità è 9,81 m/s²: per passare da kg forza a newton si moltiplica per 9,81, che nei conti approssimati diventa 10 {{c:delcurto:53-54}}.', 'Per ricordarlo: una persona di circa 70 kg pesa circa 700 N {{c:delcurto:55}}.']),
      voce('Multipli', ['Il newton è piccolo, quindi si usano spesso i multipli: 1 kN = 1000 N, 1 MN = un milione di newton, 1 GN = un miliardo {{c:delcurto:55}}.'])
    ] },
    { tipo: 'schema', id: 'momentoBraccio', titolo: 'Il momento di una forza',
      intro: ['Per svitare un bullone con una chiave inglese si può spingere più forte oppure spostare la mano verso la fine del manico: l’effetto di rotazione cresce con la forza e con il braccio {{c:delcurto:58}}.',
        'Il {{t:momento|effetto di rotazione di una forza rispetto a un punto: forza per braccio, M = F × L}} vale M = F × L, dove L è la distanza tra il punto e la retta della forza, misurata in perpendicolare. Si misura in N · m oppure, nei conti, in N · mm: 1 N · m = 1000 N · mm {{c:delcurto:59}}.'],
      didascalia: 'Schema del momento applicato da una chiave inglese {{c:delcurto:58-59}}.',
      dopo: ['Se la forza passa per il centro del bullone il braccio è nullo, e anche il momento: si spinge o si tira, ma non si svita {{c:delcurto:58-59}}.'] },
    { tipo: 'testo', titolo: 'Le equazioni della statica', paragrafi: [
      'Un oggetto fermo non trasla e non ruota. Valgono quindi tre uguaglianze: forze verso destra uguali a quelle verso sinistra, forze verso l’alto uguali a quelle verso il basso, momenti orari uguali a quelli antiorari rispetto a un punto qualsiasi {{c:delcurto:62-63}}.',
      'Con la terza si verifica il ribaltamento. Un tavolo con piano rotondo di 120 cm, alto 80 cm, pesa 200 N e porta un carico di 300 N sul bordo: scrivendo l’equilibrio dei momenti attorno al bordo della base, risulta che la base deve avere un diametro di almeno 72 cm {{c:delcurto:63}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Vincoli e reazioni',
      intro: ['Gli oggetti sono sempre collegati a terra o ad altri oggetti. Un vincolo impedisce un movimento rispondendo con una forza uguale e contraria, detta reazione vincolare; senza carico la reazione è nulla {{c:delcurto:64}}.'],
      voci: [
        voce('Appoggio', ['Dà solo una forza perpendicolare al piano, diretta verso l’alto {{c:delcurto:64}}.', 'Una trave lunga 2 m su due appoggi porta 200 N a tre quarti della lunghezza dall’appoggio di sinistra: le reazioni valgono 150 N a destra e 50 N a sinistra. L’appoggio più vicino al carico ne porta di più {{c:delcurto:66}}.']),
        voce('Incastro', ['Un {{t:incastro|vincolo che blocca ogni movimento: reagisce con una forza verticale, una orizzontale e un momento}} impedisce di traslare e di ruotare {{c:delcurto:64}} {{c:delcurto:66}}.', 'Sono incastri una barra cementata in un muro, un palo della luce, lo schienale di una sedia rispetto alla seduta, la gamba centrale di un tavolo con una base larga {{c:delcurto:67}}.'])
      ] },
    { tipo: 'definizioni', titolo: 'Le azioni interne',
      intro: ['Le forze applicate si trasmettono dentro l’oggetto e possono romperlo. In ogni sezione agiscono tre azioni interne {{c:delcurto:67}}.'],
      voci: [
        voce('Azione normale N', ['È diretta lungo l’asse dell’oggetto: tira o comprime. Nel tiro alla fune, se le due squadre tirano con 1000 N ciascuna, la fune è sollecitata da 1000 N, non da zero né da 2000 {{c:delcurto:67-68}}.'], 'È facile da calcolare e di rado è la più critica {{c:delcurto:67}}.'),
        voce('Taglio T', ['È perpendicolare all’asse. È la meno intuitiva e nei calcoli semplici si trascura {{c:delcurto:67}}.']),
        voce('Momento flettente M', ['Fa ruotare le sezioni e inflette l’oggetto. È l’azione che più spesso decide il progetto {{c:delcurto:67}}.',
          'Trave su due appoggi caricata al centro: il momento è nullo agli appoggi e massimo al centro, dove vale F × L/4 e dove la trave si spezza. Asta incastrata caricata all’estremo: il momento massimo è nell’incastro e vale F × L {{c:delcurto:69}}.'])
      ] }
  ]
});

// ===================== DIMENSIONAMENTO =====================
scrivi({
  tipo: 'approfondimento', slug: 'dimensionamento', titolo: 'Il dimensionamento',
  dubbi: [
    'Del Curto Tab. 5.1 (p. 86): l’asterisco di calcestruzzo (2*) e vetro (30*) non ha legenda; la spiegazione «a compressione» è sotto la Tab. 3.4 (p. 36), che riporta gli stessi valori.',
    'Del Curto p. 86: il rapporto «legno circa 10 volte» è calcolato con E ≈ 20 GPa, mentre la tabella dà 15 GPa. Detto esplicitamente nel testo.',
    'Del Curto p. 91: la freccia cresce «con il quadrato» della lunghezza a parità di momento; con forza fissa le formule di pp. 92–94 hanno L³. Nel sito si dice solo che cresce con la lunghezza.'
  ],
  descrizione: 'Sforzo, deformazione, modulo di elasticità e flessione: come si verifica che un oggetto non si rompa e non si deformi troppo.',
  sintesi: 'Note le forze e la forma, si calcola se un materiale è abbastanza resistente per non rompersi e abbastanza rigido per non deformarsi più del voluto {{c:delcurto:78-79}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa si vuole sapere', paragrafi: [
      'Con quale materiale fare un cavo di 10 mm² che regga 300 kg? Quanto spessa deve essere una panchina di {{l:marmo|marmo}} su cui salgono dieci persone? Perché le travi dei ponti d’{{l:acciaio|acciaio}} hanno la sezione a doppia T? Sono le domande a cui risponde il dimensionamento {{c:delcurto:78}}.',
      'Qualsiasi oggetto caricato cambia dimensioni: tanto un elastico da portapacchi, in modo evidente, quanto un blocco di marmo, in modo quasi impercettibile. Prevedere di quanto si deforma è importante quanto sapere se si romperà: una mensola che si flette troppo è già un difetto {{c:delcurto:79}}.'
    ]},
    { tipo: 'testo', titolo: 'Sforzo, deformazione e rigidità', paragrafi: [
      'Lo sforzo è la forza divisa per la sezione resistente, σ = F/A₀, e si misura in MPa, cioè N/mm². La deformazione è l’allungamento diviso per la lunghezza iniziale: due barre che si allungano di 5 cm, una lunga 10 cm e l’altra 100 cm, sono deformate in modo molto diverso. Entrambe le grandezze sono spiegate nella pagina {{l:proprieta|Le proprietà dei materiali}} {{c:delcurto:80-83}}.',
      'Nel tratto elastico vale la legge di Hooke, σ = E · ε: a parità di sforzo, più alto è il modulo di elasticità E, meno il materiale si deforma {{c:delcurto:84-85}}.',
      'Il modulo dell’acciaio vale 200 000 MPa, che nelle tabelle si scrive 200 GPa. Conviene convertire subito tutti i dati in N, mm e MPa: così anche i risultati escono in queste unità e si evitano errori {{c:delcurto:85}}.'
    ]},
    { tipo: 'tabellaSemplice', titolo: 'Modulo di elasticità e sforzo critico', fonte: D(86),
      intro: ['Valori tipici per le principali classi di materiali. Lo sforzo critico è lo sforzo di snervamento o, per i materiali che si rompono senza deformarsi plasticamente, lo sforzo di rottura {{c:delcurto:37}} {{c:delcurto:86}}.'],
      colonne: ['Materiale', 'Modulo di elasticità E (GPa)', 'Sforzo critico (MPa)'],
      righe: [
        ['Acciaio', '200', '300'], ['Acciaio inossidabile', '200', '550'], ['Alluminio', '74', '260'], ['Rame', '125', '50'],
        ['Polietilene', '0,8', '30'], ['Policarbonato', '2,2', '65'], ['Calcestruzzo', '20', '2*'], ['Vetro', '70', '30*'],
        ['Composito fibre di vetro', '22', '150'], ['Composito fibre di carbonio', '110', '800'], ['Legno massello', '15', '50'], ['Gomma naturale', '0,002', '25']
      ],
      note: ['I valori con l’asterisco sono resistenze a compressione. Gli stessi dati compaiono nel confronto dei dodici materiali della pagina {{l:proprieta|Le proprietà dei materiali}} {{c:delcurto:36}}.',
        'A parità di forma e di sforzo, un polimero di largo uso, con E intorno a 2 GPa, si deforma circa 100 volte più dell’acciaio; un elastomero circa 100 000 volte; il legno circa 10 volte, un rapporto calcolato con E ≈ 20 GPa per renderlo facile da ricordare, anche se la tabella riporta 15 {{c:delcurto:86}}.'] },
    { tipo: 'testo', titolo: 'Le due verifiche', paragrafi: [
      'Per un oggetto tirato o compresso si controllano due cose. La resistenza: lo sforzo critico del materiale deve superare lo sforzo che agisce, F/A₀. La rigidità: il modulo E deve essere abbastanza alto da tenere l’allungamento sotto il massimo ammesso dal progetto {{c:delcurto:86-87}}.',
      'Le stesse formule, girate, danno la sezione necessaria o la forza massima applicabile quando il materiale è già scelto: si risolve ogni volta un’equazione con una sola incognita {{c:delcurto:87}}.'
    ]},
    { tipo: 'riquadro', titolo: 'Il carico di punta', paragrafi: [
      'Una barra lunga e sottile compressa sembra reggere molto, se si guarda solo lo sforzo. In realtà si piega di lato e cede per flessione: è il {{t:carico di punta|inflessione laterale di una barra snella compressa, che cede per flessione molto prima di quanto direbbe il solo sforzo di compressione; in inglese buckling}} {{c:delcurto:87-88}}.',
      'Per evitarlo la barra non deve essere troppo snella. Il calcolo esatto dipende dai vincoli; come indicazione, per una barra ben vincolata il rapporto tra lunghezza e dimensione trasversale non dovrebbe superare 100, cioè circa 1 cm² di sezione per 1 m di lunghezza {{c:delcurto:88}}.'
    ]},
    { tipo: 'schema', id: 'traveFlessa', titolo: 'La flessione',
      intro: ['Quando una trave si inflette, le fibre da un lato si allungano e sono tese, quelle dall’altro si accorciano e sono compresse. In mezzo c’è l’{{t:asse neutro|linea della sezione in cui le fibre di un elemento inflesso non sono né tese né compresse}}; se la sezione è simmetrica, è a metà altezza {{c:delcurto:88-89}}.'],
      didascalia: 'Schema qualitativo di una trave su due appoggi caricata al centro {{c:delcurto:88-89}} {{c:delcurto:92}}.',
      dopo: ['Lo sforzo è nullo sull’asse neutro e massimo nelle fibre più lontane. Oltre alla deformazione locale c’è lo spostamento d’insieme della trave, la freccia, che aumenta con il momento applicato e con la lunghezza, e diminuisce con il momento di inerzia e con il modulo E: una mensola d’acciaio (E = 200 GPa) si flette molto meno di una di polimero (E = 2 GPa) {{c:delcurto:91}}.'] },
    { tipo: 'definizioni', titolo: 'Il momento di inerzia',
      intro: ['Una tavola si flette meno se è messa di taglio che se è messa di piatto: conta come è disposta la sezione. Lo misura il {{t:momento di inerzia|grandezza geometrica della sezione che misura quanto si oppone alla flessione; si esprime in mm⁴}} {{c:delcurto:89}}.'],
      voci: [
        voce('Altezza e larghezza', ['Il momento di inerzia cresce con il cubo dell’altezza e solo in proporzione alla larghezza. Per una sezione rettangolare larga w e alta h vale I = w · h³/12 {{c:delcurto:90}} {{c:delcurto:92}}.'],
          'Per questo le travi in legno di un tetto si mettono con il lato lungo in verticale {{c:delcurto:90}}.'),
        voce('Sezione a doppia T', ['A parità di area, e quindi di materiale, è la sezione con il momento di inerzia più alto {{c:delcurto:90}}.'],
          'Quasi tutte le travi d’acciaio di solai e ponti hanno questa sezione {{c:delcurto:90}}.'),
        voce('Sezioni cave', ['A parità di area hanno un momento di inerzia più alto delle sezioni piene {{c:delcurto:90}}.'],
          'Pali della luce, lampioni e strutture dei gazebo sono cavi: più rigidi a parità di peso {{c:delcurto:90}}.')
      ] },
    { tipo: 'tabellaSemplice', titolo: 'Formule per la sezione rettangolare', fonte: D('92-94'),
      intro: ['Due casi semplici ma frequenti. L è la distanza tra gli appoggi o la lunghezza dell’asta, w la larghezza, h lo spessore, E il modulo di elasticità; forze in N, lunghezze in mm, sforzi e moduli in MPa {{c:delcurto:92}} {{c:delcurto:94}}.'],
      colonne: ['Caso', 'Momento massimo', 'Sforzo massimo σ', 'Freccia massima δ'],
      righe: [
        ['Trave su due appoggi, forza F al centro', 'F · L/4, al centro', '3 · F · L/(2 · w · h²)', 'F · L³/(4 · E · w · h³)'],
        ['Asta incastrata, forza F all’estremo libero', 'F · L, nell’incastro', '6 · F · L/(w · h²)', '4 · F · L³/(E · w · h³)']
      ],
      note: ['Girando le formule si ottengono lo sforzo critico e il modulo minimi che il materiale deve avere, oppure lo spessore h necessario o la forza massima ammessa {{c:delcurto:93-94}}.'] }
  ]
});

// ===================== CORROSIONE =====================
scrivi({
  tipo: 'approfondimento', slug: 'corrosione', titolo: 'Corrosione e durabilità',
  descrizione: 'Come materiale, ambiente, forma e tempo decidono quanto dura un oggetto, e come si previene la corrosione dei metalli.',
  sintesi: 'La durabilità è la capacità di un oggetto di conservare le sue funzioni nel tempo, in un certo ambiente; per i metalli il nemico principale è la corrosione {{c:delcurto:157}} {{c:delcurto:159}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Materiale, ambiente, geometria, tempo', paragrafi: [
      'Un oggetto si può descrivere con quattro gruppi di attributi: il materiale, l’ambiente, la geometria e il tempo. Le resistenze del materiale e le sollecitazioni dell’ambiente non dipendono dalla forma, ma i loro effetti sì: una colonna può essere d’{{l:acciaio|acciaio}}, di legno o di plastica, purché la sezione cresca per reggere lo stesso carico {{c:delcurto:156}}.',
      'Un esempio antico: i Romani rivestivano con lamierini di piombo i chiodi di ferro delle navi. Il piombo resiste bene al mare ed è così deformabile da poter essere applicato martellandolo a freddo {{c:delcurto:156}}.',
      'La durabilità dipende quindi dal materiale, dall’ambiente e dalla geometria. Nel design conta anche l’aspetto: un inestetismo richiede la trasformazione di pochissimo materiale e arriva molto prima di un guasto {{c:delcurto:157}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Tre tipi di sollecitazione', voci: [
      voce('Fisiche', ['Il sole che scalda un oggetto, le dilatazioni con il caldo e il freddo, la corrente che scalda un filamento di tungsteno fino a fargli emettere luce, una calamita che attira l’acciaio {{c:delcurto:157}}.']),
      voce('Meccaniche', ['Un peso o il vento che piegano o rompono un pezzo, lo sfregamento con particelle dure che consuma una superficie {{c:delcurto:158}}.']),
      voce('Chimiche', ['Un solvente che scioglie un materiale, l’ossidazione, la corrosione dei metalli {{c:delcurto:158}}.',
        'Attenzione alle combinazioni: calore e chimica, luce e chimica, carico e ambiente. Nella {{t:tensocorrosione|rottura provocata dall’azione contemporanea di un carico e di un ambiente aggressivo, ciascuno dei quali da solo sarebbe poco critico}} cedono anche cavi d’acciaio che avevano superato le prove meccaniche {{c:delcurto:158}}.'])
    ] },
    { tipo: 'definizioni', titolo: 'Il punto debole di ogni classe', voci: [
      voce('Ceramici e vetri', ['Stabili chimicamente, perché i loro elementi sono già combinati con l’ossigeno; resistono a compressione anche ad alta temperatura. Soffrono gli urti e gli sbalzi termici {{c:delcurto:158}}.']),
      voce('Polimeri', ['Inerti a temperatura ambiente, ma luce e calore li ossidano: possono ingiallire e diventare fragili. Alcuni bruciano facilmente producendo fumi {{c:delcurto:158-159}}.']),
      voce('Metalli', ['Resistenti meccanicamente, ma in presenza di ossigeno e acqua si corrodono {{c:delcurto:159}}.']),
      voce('Compositi', ['Dipendono dalla matrice, dal rinforzo, dalle loro quantità e da come aderiscono: l’interfaccia tra i due è spesso il punto debole. Alcuni hanno proprietà diverse a seconda della direzione {{c:delcurto:159}}.'])
    ] },
    { tipo: 'testo', titolo: 'Come si corrode un metallo', paragrafi: [
      'La corrosione dei metalli in atmosfera richiede metallo, ossigeno e acqua allo stato liquido. L’ossigeno è circa il 20% dell’aria; ciò che fa la differenza è quanto a lungo la superficie resta bagnata, il {{t:tempo di bagnamento|tempo in cui una superficie resta a contatto con l’acqua; dipende dal clima e dalla forma e dalla massa dell’oggetto}} {{c:delcurto:159}}.',
      'La corrosione aumenta con l’umidità e con l’escursione tra notte e giorno. Conta anche la massa: dopo una notte fredda una lamiera sottile resta bagnata di rugiada per poche ore, mentre una trave massiccia è ancora umida a mezzogiorno. Le superfici piane e concave trattengono l’acqua, come una vasca; quelle inclinate e convesse la lasciano scorrere, come un ombrello {{c:delcurto:160}}.',
      'I prodotti di corrosione possono proteggere oppure no. La ruggine non protegge l’acciaio; lo strato opaco dello {{l:zinco|zinco}} e la pellicola sottile e trasparente dell’{{l:acciaio-inox|acciaio inossidabile}} invece rallentano o bloccano il degrado: è la {{t:passivazione|formazione sul metallo di uno strato di prodotti di corrosione che lo protegge e ne rallenta o blocca il degrado}} {{c:delcurto:160}}.',
      'A volte la patina è voluta: quella verde del {{l:rame|rame}} sui tetti è apprezzata, l’{{l:alluminio|alluminio}} anodizzato ha uno strato protettivo creato apposta, il {{l:titanio|titanio}} anodizzato si colora a scopo decorativo {{c:delcurto:160-161}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Forme di corrosione',
      intro: ['La corrosione si legge sulla superficie, guardando quanto è estesa, e nella sezione, guardando quanto è profonda. Le forme piccole e penetranti sono le più insidiose, perché si vedono poco e vanno in profondità {{c:delcurto:161}}.'],
      voci: [
        voce('Generalizzata', ['Il metallo si consuma in modo uniforme su tutta la superficie, senza prodotti protettivi. È tipica dell’acciaio al carbonio in acqua dolce o di mare: una rondella zincata, dopo 10 anni in atmosfera marina, aveva perso lo zinco ed era coperta di ruggine {{c:delcurto:161-162}}.']),
        voce('Localizzata', ['Colpisce i metalli che si passivano, quando ambienti con cloruri, come l’acqua salata, rompono la pellicola protettiva in alcuni punti {{c:delcurto:162}}.',
          'L’acciaio inossidabile 18/8 di pentole e posate (18% di cromo, 8% di nichel) può mostrare minuscoli punti neri sul fondo della pentola della pasta {{c:delcurto:162}}.'])
      ] },
    { tipo: 'definizioni', titolo: 'Scegliere il metallo',
      intro: ['Il primo modo di prevenire la corrosione è usare un metallo adatto all’ambiente. Lo stesso sistema di protezione può funzionare in un caso e fallire in un altro apparentemente simile {{c:delcurto:162-163}}.'],
      voci: [
        voce('Oro', ['L’unico metallo che non si ossida negli ambienti naturali; per questo si usa anche nei contatti elettrici delle apparecchiature elettroniche più delicate. Platino, rodio e argento resistono molto bene, ma l’argento annerisce all’aria {{c:delcurto:163}}.']),
        voce('Rame e leghe', ['Formano prodotti protettivi e resistono anche in atmosfera marina. La patina verde può richiedere anni; l’aspetto metallico originale degli ottoni si mantiene solo lucidando spesso {{c:delcurto:163}}.']),
        voce('Titanio', ['Si copre da solo di una pellicola di pochi nanometri, trasparente e incolore, che lo protegge molto bene {{c:delcurto:163}}.']),
        voce('Acciai inossidabili', ['Gli austenitici (AISI 304 e 316) resistono bene grazie alla passivazione, i ferritici meno; con i cloruri possono corrodersi in punti localizzati {{c:delcurto:164}}.'],
          'Nell’oggettistica si usano anche perché mantengono il loro aspetto e riducono la manutenzione {{c:delcurto:164}}.'),
        voce('Alluminio', ['Si passiva e resiste bene in atmosfera, ma con i cloruri può corrodersi localmente e macchiarsi: per questo si vernicia o si anodizza {{c:delcurto:164}}.']),
        voce('Zinco', ['Resiste meno dei precedenti ma più dell’acciaio al carbonio. Ha scarse proprietà meccaniche e si usa come rivestimento dell’acciaio, che protegge {{c:delcurto:164}}.'])
      ] },
    { tipo: 'tabellaSemplice', titolo: 'Quanto dura uno strato di zinco', fonte: D(165),
      intro: ['Gli inquinanti accelerano molto la corrosione dello zinco. Durata indicativa di un rivestimento spesso 25–30 µm in atmosfera {{c:delcurto:165}}.'],
      colonne: ['Ambiente', 'Durata del rivestimento'],
      righe: [
        ['Rurale, non inquinato e secco', 'oltre 100 anni'],
        ['Rurale ma umido', 'oltre 20 anni'],
        ['Marino o industriale, molto umido', 'anche meno di 5 anni']
      ] },
    { tipo: 'definizioni', titolo: 'Progettare la forma', voci: [
      voce('Niente metalli diversi a contatto', ['Due metalli diversi collegati elettricamente formano un {{t:accoppiamento galvanico|contatto tra due metalli diversi che fa corrodere più in fretta uno dei due}}. In atmosfera l’effetto riguarda pochi millimetri attorno al contatto, ma in altri ambienti può mettere fuori uso il pezzo: un chiodo d’acciaio in una lastra di rame si corrode, uno in lega di rame no {{c:delcurto:165}}.']),
      voce('Far scorrere l’acqua', ['Fori di drenaggio dove l’acqua può ristagnare e superfici inclinate {{c:delcurto:165}}.']),
      voce('Saldature di testa', ['Ben eseguite non lasciano fessure. Le saldature a punti o discontinue vanno evitate: nelle fessure l’acqua condensa {{c:delcurto:165-166}}.']),
      voce('Forme semplici e accessibili', ['Superfici lisce, senza spigoli vivi, fessure sigillate e parti raggiungibili per pulizia e manutenzione, che servono anche a controllare lo stato dell’oggetto {{c:delcurto:166-167}}.'],
        'Anche i detergenti contano: quelli con ammoniaca possono corrodere le cerniere in ottone {{c:delcurto:167}}.')
    ] },
    { tipo: 'riquadro', titolo: 'Caso: l’acciaio zincato', paragrafi: [
      'È l’acciaio al carbonio rivestito di zinco dei pali della segnaletica, dei guard-rail e delle cancellate: si riconosce dalla superficie a macchie di diverse tonalità di grigio. Senza rivestimento l’acciaio farebbe ruggine porosa, bruno-rossastra, che trattiene l’umidità {{c:delcurto:169}}.',
      'Lo zinco fa da barriera, si corrode più lentamente dell’acciaio e soprattutto lo protegge chimicamente nei piccoli difetti del rivestimento. Sopra i 2–3 mm questa protezione sparisce e l’acciaio arrugginisce, sporcando l’oggetto {{c:delcurto:169}}.',
      'Si usa come rivestimento e non come materiale pieno perché, rispetto all’acciaio, ha scarse proprietà meccaniche e costa di più {{c:delcurto:169}}.'
    ]}
  ]
});

// ===================== SOSTENIBILITÀ =====================
scrivi({
  tipo: 'approfondimento', slug: 'sostenibilita', titolo: 'Materiali e sostenibilità',
  dubbi: [
    'Del Curto Fig. 19.4 (p. 396): le percentuali della figura sono illeggibili nell’OCR; uso solo le quattro quote del testo (20, 15, 45, 20%).',
    'Del Curto p. 388: il primo paragrafo è illeggibile nell’OCR e non è stato usato. Overshoot Day e proposte UE sono presentati come fatti del 2014.'
  ],
  descrizione: 'Debito ecologico, valutazione del ciclo di vita, disponibilità delle risorse, costo energetico dei materiali e fine vita.',
  sintesi: 'Produrre e usare materiali pesa sulle risorse del pianeta: la valutazione del ciclo di vita e alcuni indicatori semplificati aiutano a confrontare le scelte {{c:delcurto:390}} {{c:delcurto:393}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Un debito ecologico', paragrafi: [
      'Dalla metà degli anni Settanta l’umanità consuma più di quanto il pianeta riesca a rigenerare. Il cambiamento climatico è la conseguenza più evidente; altre sono la riduzione delle foreste, la perdita di specie, il collasso della pesca, l’aumento dei prezzi delle materie prime {{c:delcurto:388}}.',
      'Nel 2014 il giorno in cui la domanda dell’anno ha superato la capacità di rigenerazione della Terra, l’Earth Overshoot Day, è stato stimato al 19 agosto: è come se, quell’anno, fosse servito quasi un pianeta e mezzo. Dal 2001 quella data si è anticipata di circa tre giorni l’anno {{c:delcurto:388}}.',
      'Nel 1987 il rapporto *Our Common Future* ha definito lo sviluppo sostenibile: rispondere ai bisogni di oggi senza togliere alle generazioni future la possibilità di rispondere ai propri {{c:delcurto:389}}.'
    ]},
    { tipo: 'definizioni', titolo: 'La valutazione del ciclo di vita',
      intro: ['La {{t:valutazione del ciclo di vita (LCA)|metodo che segue un prodotto, un processo o un servizio in tutte le fasi della sua esistenza per stimarne gli effetti sull’ambiente; in inglese Life Cycle Assessment}} considera estrazione delle materie prime, lavorazione, fabbricazione, assemblaggio, uso e fine vita, con i trasporti tra una fase e l’altra {{c:delcurto:390}}.',
        'Si parla di analisi «dalla culla alla tomba», o «dalla culla alla culla» quando il ciclo comprende riciclo e riuso. Se lo studio completo è troppo oneroso si può limitarlo ad alcune fasi, dichiarando i confini del sistema, che cosa si è escluso e perché. Lo scopo è confrontare le alternative e individuare quelle che riducono di più il carico ambientale {{c:delcurto:391-392}}.',
        'La procedura è regolata dalle norme ISO 14040 e 14044 e si svolge in quattro fasi: definizione dell’obiettivo e del campo di applicazione, analisi dell’inventario, valutazione dell’impatto, interpretazione {{c:delcurto:392}}.'],
      voci: [
        voce('Analisi dell’inventario', ['Si contano tutti i flussi in entrata e in uscita: spesso centinaia di sostanze. È la fase più onerosa e delicata {{c:delcurto:392}}.']),
        voce('Valutazione dell’impatto', ['Non meno impegnativa: ogni sostanza dell’inventario viene tradotta nel suo contributo agli impatti scelti come rilevanti, globali come il consumo di risorse e il riscaldamento globale, oppure regionali e locali come l’acidificazione e l’eutrofizzazione {{c:delcurto:392}}.'])
      ] },
    { tipo: 'testo', titolo: 'Una valutazione semplificata', paragrafi: [
      'Un’analisi completa, soprattutto dalla culla alla culla, è complessa e costosa. Una prima stima si può fare con tre indicatori che coprono l’intero ciclo: la disponibilità delle risorse, l’impatto ambientale della trasformazione e il valore della dismissione {{c:delcurto:393}}.',
      'Le risorse possono essere primarie, cioè vergini, o secondarie, cioè riciclate. Le primarie si dividono in rinnovabili e non rinnovabili {{c:delcurto:393}}. Ma rinnovabile non vuol dire disponibile: conta il {{t:tempo di rinnovo|tempo che serve a una risorsa rinnovabile per tornare disponibile dopo il prelievo}} {{c:delcurto:394}}.'
    ]},
    { tipo: 'tabellaSemplice', titolo: 'Quanto ci mette un legno a tornare disponibile', fonte: D(394),
      intro: ['Gli scarti vegetali usati per produrre energia si rinnovano in pochi anni; le essenze pregiate tropicali, come palissandro e wengé, richiedono secoli {{c:delcurto:394}}.'],
      colonne: ['Impiego del legno', 'Tempo di rinnovo (anni)'],
      righe: [
        ['Scarti vegetali per produrre energia', 'meno di 5'],
        ['Polpa per la carta (pioppo)', '10–20'],
        ['Arredo: legni duri (ciliegio)', '20–30'],
        ['Arredo: conifere (abete)', '30–50'],
        ['Arredo: essenze pregiate', 'oltre 100']
      ] },
    { tipo: 'definizioni', titolo: 'Tre livelli di sostenibilità delle risorse',
      intro: ['Per le risorse non rinnovabili la disponibilità si stima come rapporto tra riserve e consumi: molte centinaia di anni per le leghe ferrose e non ferrose, da decine a poche centinaia di anni, secondo gli scenari, per il petrolio e quindi per le plastiche {{c:delcurto:395}}.'],
      voci: [
        voce('Elevata', ['Risorse non rinnovabili disponibili per centinaia di anni; rinnovabili con tempi di rinnovo sotto i 5 anni {{c:delcurto:395}}.']),
        voce('Intermedia', ['Non rinnovabili disponibili per circa un secolo; rinnovabili con tempi di rinnovo tra 5 e 30 anni {{c:delcurto:395}}.']),
        voce('Critica', ['Non rinnovabili disponibili per decine di anni; rinnovabili con tempi di rinnovo da 30 anni a oltre un secolo {{c:delcurto:395}}.'])
      ] },
    { tipo: 'testo', titolo: 'Il costo energetico', paragrafi: [
      'L’impatto della trasformazione si misura con il {{t:costo energetico|somma dell’energia usata in tutte le fasi necessarie a rendere disponibile una risorsa; si misura in MJ/kg}}. Comprende i costi diretti, come combustibili ed elettricità, e quelli indiretti, spesi altrove per procurare ciò che serve {{c:delcurto:395}}.',
      'Un esempio classico è un filone di pane: circa il 20% dell’energia si spende nella fattoria, circa il 15% nel mulino, il 45% nella panetteria e l’ultimo 20% per portarlo al consumatore {{c:delcurto:395-396}}.'
    ]},
    { tipo: 'barre', titolo: 'Costo energetico dei materiali', unita: 'MJ/kg', scalaLog: true,
      didascalia: 'Energia per estrarre le materie prime e trasformarle in semilavorati. Sono prime approssimazioni, ottenute facendo la media tra fonti diverse; per gli intervalli la barra arriva al valore più alto. Scala logaritmica {{c:delcurto:396-397}}.',
      voci: [
        barra('Acciaio da minerale', v('25', 'MJ/kg', D(397))),
        barra('Acciaio da rottame', v('10', 'MJ/kg', D(397))),
        barra('Alluminio da minerale', v('200', 'MJ/kg', D(397))),
        barra('Alluminio da rottame', v('12', 'MJ/kg', D(397))),
        barra('Plastiche di largo consumo', v('100–120', 'MJ/kg', D(397)), 120),
        barra('Tecnopolimeri', v('120–180', 'MJ/kg', D(397)), 180),
        barra('Plastiche da riciclo', v('15–20', 'MJ/kg', D(397)), 20),
        barra('Gomme sintetiche', v('120–140', 'MJ/kg', D(397)), 140),
        barra('Gomma naturale', v('5', 'MJ/kg', D(397))),
        barra('Vetri', v('15–25', 'MJ/kg', D(397)), 25),
        barra('Vetro da riciclo', v('5–10', 'MJ/kg', D(397)), 10),
        barra('Ceramiche', v('10–15', 'MJ/kg', D(397)), 15),
        barra('Laterizi', v('3–5', 'MJ/kg', D(397)), 5),
        barra('Legni duri e dolci', v('2–4', 'MJ/kg', D(397)), 4)
      ] },
    { tipo: 'testo', titolo: 'Il fine vita', paragrafi: [
      'Il riciclo abbassa molto il costo energetico: per l’{{l:alluminio|alluminio}} si passa da 200 a 12 MJ/kg, per l’{{l:acciaio|acciaio}} da 25 a 10 {{c:delcurto:397}}. Altri indicatori legati alla trasformazione sono l’impronta di carbonio e l’impronta idrica, riassunte nell’impronta ecologica globale {{c:delcurto:396}}.',
      'Riciclo, recupero e riuso sono i pilastri dell’economia circolare, opposta al modello lineare che va dalla materia al rifiuto. Nel luglio 2014 la Commissione europea ha proposto misure in questa direzione, tra cui il riciclo del 70% dei rifiuti urbani e dell’80% degli imballaggi entro il 2030 e, dal 2025, il divieto di mandare in discarica i rifiuti riciclabili e biodegradabili {{c:delcurto:397}}.'
    ]}
  ]
});

// ===================== UNITÀ DI MISURA =====================
scrivi({
  tipo: 'approfondimento', slug: 'unita-misura', titolo: 'Unità di misura e ordini di grandezza',
  descrizione: 'Cifre significative, arrotondamenti, notazione scientifica, prefissi e unità del Sistema Internazionale.',
  sintesi: 'Numeri e unità di misura vanno scritti con cura: le cifre dicono quanto è preciso un dato, e il Sistema Internazionale evita ambiguità {{c:delcurto:400}} {{c:delcurto:411}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Perché le convenzioni', paragrafi: [
      'Conviene usare poche grandezze, ben conosciute, con numeri semplici e unità standard. Il riferimento è il Sistema Internazionale delle unità di misura (SI), valido in tutto il mondo e in Italia anche per legge {{c:delcurto:400}}.',
      'Nell’Unione Europea il SI è il linguaggio ufficiale per le relazioni tecniche e scientifiche, le comunicazioni commerciali e gli atti legali {{c:delcurto:410}}.'
    ]},
    { tipo: 'testo', titolo: 'Quante cifre servono', paragrafi: [
      'Si misurano una lastra di vetro temprato e un lenzuolo di lino delle stesse dimensioni. Con un metro da sarta, diviso in centimetri, si legge 215 × 173 cm, cioè 3,7625 m². Con un metro da muratore, diviso in millimetri, 2153 × 1728 mm, cioè 3,720384 m². I due risultati sono diversi perché lo strumento è diverso {{c:delcurto:400-401}}.',
      'Con due cifre le superfici diventano 3,8 e 3,7 m²; a occhio, con una cifra, sono entrambe 4 m². La precisione giusta dipende dall’uso: la lastra si ordina con le misure al millimetro, perché togliere vetro è difficile, e con il peso al kilogrammo; il lenzuolo si ordina abbondante e se ne indica il peso in grammi, per sottolinearne la leggerezza {{c:delcurto:401}}.'
    ]},
    { tipo: 'definizioni', titolo: 'Regole per scrivere e usare i numeri', voci: [
      voce('Il peso degli zeri', ['1 000 000 m indica solo l’ordine di grandezza: gli zeri non sono stati misurati. 0,0200 m indica invece una misura precisa al decimo di millimetro: gli zeri finali sono significativi {{c:delcurto:402}}.']),
      voce('Arrotondare', ['Si guarda solo la cifra subito dopo quella da arrotondare: da 0 a 4 si lascia, da 5 a 9 si aumenta di uno. Arrotondare a cascata aumenta l’errore: 14,6 va portato direttamente a 10, non prima a 15 e poi a 20 {{c:delcurto:402-403}}.']),
      voce('Il dato più grossolano comanda', ['Un risultato non può essere più preciso del dato meno preciso. Sommando la superficie dell’Europa, quella di Manhattan e quella di un tavolo si ottiene la superficie dell’Europa; dividendo 242 per 121 si scrive 2,00 e non 2 {{c:delcurto:403-404}}.'],
        'Il computer e la calcolatrice danno molte più cifre di quante abbiano senso: il risultato va ragionato {{c:delcurto:403}}.'),
      voce('Arrotondare alla fine', ['I dati si elaborano tutti insieme così come sono, e si arrotonda solo il risultato. In un esempio, arrotondare i dati prima del calcolo dà 9,0 invece di 7,3: un errore del 23% {{c:delcurto:404-405}}.'])
    ] },
    { tipo: 'testo', titolo: 'Notazione scientifica e prefissi', paragrafi: [
      'Nella notazione scientifica si scrivono solo le cifre significative, seguite da una potenza di 10 che dice l’ordine di grandezza: 2 340 000 diventa 2,340 × 10⁶, 0,0000234 diventa 2,34 × 10⁻⁵. Così si confrontano subito valori molto diversi {{c:delcurto:405-406}}.',
      'In alternativa si mette davanti all’unità, senza spazio, un prefisso che vale una potenza di 10: 2 340 000 m sono 2,340 Mm, 0,0000234 m sono 23,4 µm, 0,234 m sono 234 mm {{c:delcurto:406-407}}.'
    ]},
    { tipo: 'tabellaSemplice', titolo: 'I prefissi più usati', fonte: D(406),
      intro: ['Tra due prefissi vicini c’è un salto di tre ordini di grandezza {{c:delcurto:406}}.'],
      colonne: ['Fattore', 'Prefisso', 'Simbolo'],
      righe: [['× 10⁹', 'giga', 'G'], ['× 10⁶', 'mega', 'M'], ['× 10³', 'kilo', 'k (minuscola)'], ['× 10⁻³', 'milli', 'm'], ['× 10⁻⁶', 'micro', 'µ'], ['× 10⁻⁹', 'nano', 'n']],
      note: ['Il SI accetta anche etto (10², h), deca (10¹, da), deci (10⁻¹, d) e centi (10⁻², c). I prefissi composti sono vietati {{c:delcurto:406}}.'] },
    { tipo: 'tabellaSemplice', titolo: 'Le grandezze fondamentali', fonte: D(407),
      intro: ['Con queste grandezze si può esprimere qualsiasi altra grandezza. L’unità della massa è il kilogrammo, un multiplo del grammo; le ultime due grandezze si usano in illuminotecnica {{c:delcurto:407}}.'],
      colonne: ['Grandezza', 'Unità', 'Simbolo'],
      righe: [['lunghezza', 'metro', 'm'], ['massa', 'kilogrammo', 'kg'], ['tempo', 'secondo', 's'], ['intensità di corrente elettrica', 'ampere', 'A'], ['temperatura', 'kelvin', 'K (maiuscola)'], ['quantità di sostanza', 'mole', 'mol'], ['intensità luminosa', 'candela', 'cd'], ['angolo piano', 'radiante', 'rad'], ['angolo solido', 'steradiante', 'sr']] },
    { tipo: 'tabellaSemplice', titolo: 'Sei grandezze derivate', fonte: D(408),
      colonne: ['Grandezza', 'Unità e simbolo', 'Altre unità SI equivalenti', 'In unità fondamentali'],
      righe: [
        ['frequenza', 'hertz, Hz', '–', 's⁻¹'],
        ['forza', 'newton, N', '–', 'kg m s⁻²'],
        ['pressione, tensione', 'pascal, Pa', 'N m⁻²', 'kg m⁻¹ s⁻²'],
        ['energia, lavoro, calore', 'joule, J', 'N m', 'kg m² s⁻²'],
        ['potenza', 'watt, W', 'J s⁻¹', 'kg m² s⁻³'],
        ['resistenza elettrica', 'ohm, Ω', 'V A⁻¹', 'kg m² s⁻³ A⁻²']
      ] },
    { tipo: 'definizioni', titolo: 'Ordini di grandezza da ricordare', voci: [
      voce('Volumi', ['10 litri sono 10 dm³, cioè 0,01 m³: un volume che si tiene tra le braccia. 1 m³ sono 1000 litri e, se è acqua, pesa una tonnellata. 1 km³ sono 10⁹ m³, una collina larga e lunga qualche kilometro {{c:delcurto:408}}.']),
      voce('Lavoro e potenza', ['Sollevare 100 libri da 1 kg su uno scaffale alto 1 m richiede circa 1 kJ di lavoro. Se si spostano uno alla volta in 200 s la potenza è 5 W, alla portata di un bambino; se si sollevano tutti insieme in 4 s è 250 W, roba da pesista {{c:delcurto:408-409}}.'])
    ] },
    { tipo: 'definizioni', titolo: 'Scrivere bene i simboli', voci: [
      voce('Spazi e punti', ['I simboli si separano con uno spazio e non hanno il punto finale: s è il secondo, mentre «sec.» è un’abbreviazione qualsiasi. Per il calore specifico J kg⁻¹ K⁻¹ è più chiaro di J/kg K, dove non si capisce se il kelvin sta sopra o sotto la frazione {{c:delcurto:409}}.']),
      voce('Maiuscole e minuscole', ['k minuscola è il prefisso kilo, K maiuscola senza il simbolo di grado è il kelvin: si scrive kg, non Kg {{c:delcurto:410}}.']),
      voce('Attenzione agli accostamenti', ['m N è metro per newton, il momento di una forza (meglio N m); mN, tutto attaccato, è il millinewton. Il litro si scrive l, ma spesso si preferisce L per non confonderlo con il numero 1 {{c:delcurto:410}}.'])
    ] }
  ]
});

// ===================== SERVIZIO =====================
scrivi({
  tipo: 'servizio', slug: 'materiali', titolo: 'Indice dei materiali',
  descrizione: 'Tutti i materiali del sito in ordine alfabetico, con la sezione e la sottocategoria a cui appartengono.',
  sintesi: 'I 112 materiali del sito in ordine alfabetico, con il nome inglese e la famiglia a cui appartengono {{c:lefteri:14-241}}.',
  intro: ['Ogni voce porta alla scheda del materiale. Si può cercare per nome italiano o inglese, per sezione o per sottocategoria; l’elenco segue la classificazione per origine: materiali coltivati, da petrolio ed estratti {{c:lefteri:11}}.']
});
scrivi({
  tipo: 'servizio', slug: 'glossario', titolo: 'Glossario',
  descrizione: 'I termini tecnici spiegati nelle pagine del sito, in ordine alfabetico.',
  sintesi: 'I termini tecnici spiegati nelle pagine del sito, raccolti in ordine alfabetico.',
  intro: ['Ogni termine rimanda alla pagina in cui è spiegato, dove si trova il contesto. Se un termine è spiegato in più pagine con parole diverse, compaiono tutte le spiegazioni.']
});
scrivi({
  tipo: 'servizio', slug: 'bibliografia', titolo: 'Bibliografia',
  descrizione: 'I due libri da cui vengono i contenuti del sito.',
  sintesi: 'Tutti i contenuti del sito vengono da due libri; ogni pagina li riporta nel piede {{c:lefteri:11}} {{c:delcurto:2}}.',
  voci: [
    { libro: 'lefteri', paragrafi: [
      'Dà la struttura del sito: le tre sezioni per origine dei materiali, le sottocategorie e le schede, con le informazioni chiave su ciascuno degli oltre cento materiali {{c:lefteri:11}}.',
      'Chi vuole andare oltre trova alla fine del libro un elenco di letture consigliate e di siti web {{c:lefteri:246-248}}.'
    ]},
    { libro: 'delcurto', paragrafi: [
      'Integra le schede con le proprietà misurate, le tabelle di confronto e i capitoli di base: struttura, proprietà, sollecitazioni, dimensionamento, durabilità, sostenibilità e unità di misura {{c:delcurto:2}}.',
      'La bibliografia completa del libro è alle pagine 416–418 {{c:delcurto:416-418}}.'
    ]}
  ]
});
console.log('gruppo 2 scritto');
