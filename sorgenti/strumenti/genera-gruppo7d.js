// Gruppo 7d: primi materiali vegetali (Lefteri pp. 68–69, 72–79).
// Uso: node strumenti/genera-gruppo7d.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, voce, ev } = require('./gruppo6-comuni');

const famPiante = 'Materiali ricavati dalle piante, tradizionali o nati da scarti agricoli e nuove ricerche; quasi tutti si rinnovano in fretta {{c:lefteri:68-69}} {{c:lefteri:72-95}}.';

// ---------- ALGHE ----------
scrivi(scheda({
  slug: 'alghe', nome: 'Alghe', sigla: '', nomeOriginale: 'Algae',
  sintesi: 'Un organismo semplicissimo e abbondante, che cresce velocissimo: dall’olio delle alghe potrebbe nascere una nuova generazione di plastiche {{c:lefteri:68}}.',
  inBreve: [
    'Negli anni Cinquanta, epoca di ottimismo tecnologico, gli scienziati immaginavano il futuro dei materiali sempre ad alta tecnologia; pochi avrebbero pensato a un organismo semplice come un’alga. Eppure in futuro potremmo vedere allevamenti di alghe al largo, da cui estrarre olio per un nuovo tipo di plastica {{c:lefteri:68}}.',
    'Il designer francese François Azambourg, con il professor Donald Ingber di Harvard, ha sviluppato un imballaggio a base di alghe: sono tra le materie prime più nuove studiate in alternativa alle plastiche da petrolio {{c:lefteri:68}}.',
    'In parole semplici un’alga è un’erba marina, ma questo organismo semplice e abbondante ha centinaia di migliaia di specie. Le alghe producono molto ossigeno e assorbono molta anidride carbonica; versatili e capaci di crescere in molti ambienti, crescono anche velocissime, e questo le rende adatte a sostituire combustibili e plastiche tradizionali {{c:lefteri:68}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'La polimerizzazione delle alghe è ancora in fase esplorativa: non ci sono dati concreti sulle proprietà delle plastiche che se ne ricavano {{c:lefteri:69}}. Anche i dettagli della produzione non sono disponibili {{c:lefteri:68}}.'
  ] },
  schemi: [ { id: 'dueGruppi', titolo: 'Le alghe oggi e domani',
    didascalia: 'Il primo riquadro elenca gli usi attuali delle alghe, il secondo quelli allo studio {{c:lefteri:68}} {{c:lefteri:69}}.',
    gruppi: [
      { titolo: 'Usi attuali', voci: ['alimento (nori, lattuga di mare)', 'pigmento per tinture naturali', 'trattamento dei liquami', 'fertilizzante', 'biocarburante'] },
      { titolo: 'Allo studio', evidenzia: true, voci: ['plastica dall’olio di alghe', 'imballaggio di François Azambourg', 'sostituto dei prodotti da petrolio'] }
    ] } ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('biodegradabile', '', L(68)), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('ancora in sviluppo', '', L(69)), ND)
  ],
  noteProprieta: ['Per le plastiche da alghe la ricerca è ancora esplorativa e non ci sono dati sulle proprietà {{c:lefteri:69}}.'],
  pro: [
    'Può sostituire combustibili e plastiche da petrolio {{c:lefteri:68}}.',
    'È biodegradabile {{c:lefteri:68}}.',
    'È sostenibile {{c:lefteri:68}}.'
  ],
  contro: [
    'È ancora in sviluppo, quindi non è in commercio {{c:lefteri:68}}.'
  ],
  applicazioni: [
    'Oltre ai possibili usi come biocarburante e in sostituzione dei prodotti da petrolio, l’uso più comune è alimentare, in forme diverse a seconda della cultura: il nori in Giappone, la lattuga di mare in parti d’Europa. Le alghe servono anche come pigmento per tinture naturali, per trattare i liquami al posto di sostanze artificiali e potenzialmente nocive, come fertilizzante e come fonte di biocarburante {{c:lefteri:69}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'dettagli della produzione non disponibili' }
  ], fonte: '{{c:lefteri:68}}' },
  provenienza: [
    '**Provenienza.** La disponibilità non è un problema: le alghe si rinnovano in fretta, abbondano sul pianeta e si trovano in acque basse dolci e marine e perfino nelle acque reflue. Il timore è che spariscano, non per una raccolta eccessiva come per molti materiali naturali, ma per un loro naturale declino {{c:lefteri:69}}.',
    '**Costo.** La fonte non dà un prezzo: il materiale è ancora in sviluppo {{c:lefteri:69}}.',
    '**Sostenibilità.** A differenza di molte plastiche vegetali, spesso ricavate dall’amido di mais, la plastica da alghe non toglierebbe spazio alle colture alimentari. Il fitoplancton, una delle basi delle alghe, è molto diminuito negli oceani nell’ultimo secolo {{c:lefteri:68}}.'
  ],
  dubbi: ['Il Del Curto non parla di alghe: la sua colonna è n.d. Anche il Lefteri non dà dati sulle proprietà, quindi la tabella è quasi tutta n.d.'],
  famiglia: famPiante
}));

// ---------- SUGHERO ----------
scrivi(scheda({
  slug: 'sughero', nome: 'Sughero', sigla: '', nomeOriginale: 'Cork',
  sintesi: 'La corteccia della quercia da sughero: leggerissima, elastica, impermeabile a liquidi e gas, ottimo isolante; non si assottiglia quando si allunga {{c:lefteri:72}} {{c:delcurto:237}}.',
  inBreve: [
    'Gli scrittori di fantascienza degli anni Sessanta non avrebbero puntato sul sughero, usato da millenni, che all’inizio del XXI secolo resta un materiale ad alta tecnologia. Questa “buccia d’albero” ha protetto i serbatoi dello space shuttle al rientro nell’atmosfera grazie all’isolamento termico: 1 cm di sughero contiene 40 milioni di celle d’aria {{c:lefteri:72}}.',
    'Il sughero può evocare sottopiatti, bacheche e mercatini natalizi. Guardato senza queste associazioni è un materiale rinnovabile, naturale, molto leggero e impermeabile all’acqua, che al tatto sembra una spugna naturale densa e calda. È uno dei pochi materiali con un {{t:coefficiente di Poisson|rapporto tra l’accorciamento trasversale e l’allungamento di un materiale tirato; se vale zero, il materiale tirato non si assottiglia}} pari a zero: tirato, non si assottiglia come la maggior parte dei materiali elastici {{c:lefteri:72}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È la {{l:corteccia|corteccia}} della quercia da sughero e pesa da 0,10 a 0,22 g/cm³. È impermeabile ai liquidi e ai gas e isola molto bene dal calore, dall’elettricità e dal suono. È molto elastico: si può comprimere e deformare molto e, tolto il carico, torna alle dimensioni iniziali {{c:delcurto:237}}.',
    'È uno dei {{t:solidi cellulari|materiali fatti di celle piene di gas, delimitate da pareti e spigoli di materiale solido}} naturali, con la {{l:balsa|balsa}}, le spugne, il corallo e la pomice {{c:delcurto:306}}.',
    'È rinnovabile, biodegradabile ed elastico; smorza vibrazioni e urti, è impermeabile a liquidi e gas e isola bene dal calore {{c:lefteri:73}}. Si lavora a macchina, si fresa, si tornisce e si taglia come il legno; si forma con un processo simile allo stampaggio a compressione della plastica. Diventa foglio, tessuto e, con scaglie di sugheri diversi, un composito decorativo {{c:lefteri:72}}.'
  ] },
  schemi: [ { id: 'confronto', titolo: 'Quanto pesa rispetto ai legni', unita: 'g/cm³',
    didascalia: 'Densità del sughero, del legno più leggero e di quello più pesante, e di due pannelli derivati dal legno {{c:delcurto:231}} {{c:delcurto:236}} {{c:delcurto:237}}. Per gli intervalli la barra arriva al valore più alto.',
    voci: [
      voce('Guaiaco', v('1,3', 'g/cm³', D(231))),
      voce('MDF', v('0,5–0,9', 'g/cm³', D(236)), { numero: 0.9 }),
      voce('Truciolato', v('0,5–0,8', 'g/cm³', D(236)), { numero: 0.8 }),
      voce('Sughero', v('0,10–0,22', 'g/cm³', D(237)), Object.assign({ numero: 0.22 }, ev(1, 1))),
      voce('Balsa', v('0,2', 'g/cm³', D(231)))
    ] } ],
  proprieta: [
    riga('densita', ND, v('0,10–0,22', 'g/cm³', D(237))),
    riga('modulo', ND, ND),
    riga('resistenza', v('buon rapporto resistenza-peso', '', L(72)), ND),
    riga('allungamento', v('elastico; coefficiente di Poisson pari a zero', '', L('72-73')), v('molto elastico: compresso, torna alle dimensioni iniziali', '', D(237))),
    riga('tenacita', v('smorza vibrazioni e urti', '', L(73)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('buon isolante termico', '', L(73)), v('ottimo isolante di calore, elettricità e suono', '', D(237))),
    riga('durabilita', v('impermeabile a liquidi e gas; biodegradabile', '', L(73)), v('impermeabile a liquidi e gas', '', D(237))),
    riga('ottiche', ND, ND),
    riga('costo', v('relativamente economico', '', L(73)), ND)
  ],
  pro: [
    'È versatile {{c:lefteri:72}}.',
    'Ha un buon rapporto resistenza-peso {{c:lefteri:72}}.',
    'Resiste all’acqua {{c:lefteri:72}}.',
    'È biodegradabile {{c:lefteri:72}}.'
  ],
  contro: [
    'Può soffrire di associazioni datate e da prodotto economico {{c:lefteri:72}}.'
  ],
  applicazioni: [
    'L’industria portoghese del sughero soffre la sostituzione dei tappi con quelli a vite e cerca altri sbocchi: oltre a sottopiatti e oggetti da mercatino, il sughero serve per bersagli delle freccette, solette, supporti antivibranti, impugnature di articoli sportivi come le canne da pesca, galleggianti e mobili contemporanei. Uno dei campi più grandi sono i tessuti di sughero, in moltissimi colori, effetti e finiture, per borse e perfino imbottiti; in Portogallo è diventato persino un francobollo {{c:lefteri:73}}.',
    'Si usa per turaccioli, galleggianti da rete e salvagenti, isolanti e agglomerati come la suberina, per rivestimenti, guarnizioni e linoleum {{c:delcurto:237}}; nei rivestimenti fa da isolante {{c:delcurto:235}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione meccanica e fresatura', gemello: 'lavorazione-cnc' },
    { nome: 'tornitura' },
    { nome: 'formatura simile allo stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'tessitura in tessuto di sughero', gemello: 'tessitura' }
  ], fonte: '{{c:lefteri:72}}' },
  provenienza: [
    '**Provenienza.** Il Portogallo è tra i maggiori esportatori: copre il 60% della produzione mondiale, con oltre 300.000 tonnellate l’anno. Grandi produttori sono anche Spagna, Algeria e Marocco {{c:lefteri:73}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economico {{c:lefteri:73}}.',
    '**Sostenibilità.** Le querce da sughero assorbono fino a cinque volte più CO₂ degli altri alberi e danno un nuovo raccolto di corteccia ogni nove anni: una pianta adulta ne dà abbastanza per 4000 tappi. La raccolta si fa d’estate, quando la corteccia si dilata e si stacca da sola dallo strato interno {{c:lefteri:72}}. Le querce da sughero resistono anche agli incendi, e per questo si piantano come barriere tagliafuoco {{c:lefteri:73}}.'
  ],
  dubbi: ['Il Lefteri non dà la densità del sughero, il Del Curto sì (0,10–0,22 g/cm³, p. 237, controllato sull’immagine della pagina). Le due fonti descrivono le stesse proprietà, senza conflitti.'],
  famiglia: famPiante
}));

// ---------- BAMBÙ ----------
scrivi(scheda({
  slug: 'bambu', nome: 'Bambù', sigla: '', nomeOriginale: 'Bamboo (Bambusoideae)',
  sintesi: 'La pianta che cresce più in fretta al mondo, fino a un metro al giorno: leggera, elasticissima, con un ottimo rapporto resistenza-peso {{c:lefteri:74}} {{c:lefteri:75}}.',
  inBreve: [
    'Negli ultimi anni il bambù ha attirato tanta attenzione da sembrare il materiale del XXI secolo, simbolo di sostenibilità; è stato anche così usato per vendere il “verde” da farci credere che tutto ciò che è di bambù sia per forza ecologico {{c:lefteri:74}}.',
    'È la pianta che cresce più in fretta al mondo: alcune specie di questa erba crescono di un metro al giorno. Nel clima giusto lo si può coltivare quasi sotto casa, con bassi costi di trasporto; cinque anni dopo la semina si può costruirci un edificio, e dopo il taglio continua a crescere. Si spacca in strisce da intrecciare in cesti e mobili e ha usi alimentari, medicinali e strutturali: il materiale ideale per un naufrago {{c:lefteri:74}}.',
    'È usato da secoli nei paesi tropicali e subtropicali, dove le tecniche di raccolta e costruzione si tramandano da centinaia di anni. Se l’avesse inventato l’uomo, sarebbe celebrato come un materiale miracoloso, accanto al Teflon e al Velcro {{c:lefteri:74}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Pesa 300–400 kg/m³ e ha un rapporto resistenza-peso eccellente; si rinnova in fretta, si lavora con poca energia e in molti modi, e si flette bene {{c:lefteri:75}}.',
    'I suoi molti usi nascono dalle fibre, che si spaccano e si sfilacciano: oltre alle strutture a canne, servono per i tessuti. Come per il legno, le proprietà esatte di un pezzo dipendono da dove è preso rispetto agli anelli di crescita {{c:lefteri:74}}.'
  ] },
  schemi: [ { id: 'confronto', titolo: 'Quanto pesa rispetto ad alcuni legni', unita: 'kg/m³',
    didascalia: 'Densità del bambù e di alcuni legni {{c:lefteri:15}} {{c:lefteri:27}} {{c:lefteri:41}} {{c:lefteri:43}} {{c:lefteri:75}}. Per il bambù la barra arriva al valore più alto dell’intervallo.',
    voci: [
      voce('Quercia', v('720', 'kg/m³', L(27))),
      voce('Salice', v('450', 'kg/m³', L(43))),
      voce('Pioppo tremolo', v('417', 'kg/m³', L(41))),
      voce('Bambù', v('300–400', 'kg/m³', L(75)), { numero: 400, evidenzia: true }),
      voce('Cedro rosso', v('380', 'kg/m³', L(15)))
    ] } ],
  proprieta: [
    riga('densita', v('300–400', 'kg/m³', L(75)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('rapporto resistenza-peso eccellente', '', L(75)), ND),
    riga('allungamento', v('estremamente elastico; si flette bene', '', L('74-75')), ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', ND, ND),
    riga('costo', v('relativamente economico', '', L(75)), ND)
  ],
  pro: [
    'Costa poco {{c:lefteri:74}}.',
    'È leggero e resistente {{c:lefteri:74}}.',
    'È estremamente elastico {{c:lefteri:74}}.',
    'Ha moltissimi usi {{c:lefteri:74}}.',
    'Si rinnova in fretta {{c:lefteri:74}}.'
  ],
  contro: [
    'Bisogna verificare che sia raccolto e lavorato in modo responsabile {{c:lefteri:74}}.'
  ],
  applicazioni: [
    'L’uso del bambù cresce quasi in fretta quanto la pianta: strumenti musicali, ripari, architettura, pavimenti, ponteggi, coperture, medicina, {{l:cellulosa|cellulosa}}, carta, ponti, cesti, mobili, compensato di bambù e frangivento in agricoltura. A Hong Kong si usa per ponteggi di edifici fino a 70 piani, perché è più flessibile dell’{{l:acciaio|acciaio}} e si piega con il vento forte: dopo i tifoni, in Asia, ponteggi d’acciaio sono crollati mentre quelli di bambù sono rimasti in piedi. Le fibre si sfilacciano anche per farne tessuti {{c:lefteri:75}}.',
    'I Mongoli lo usavano come anima dei loro potentissimi archi compositi {{c:delcurto:328}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'spacco in strisce e intreccio', gemello: 'tessitura' },
    { nome: 'compensato di bambù', gemello: 'laminazione-legno' },
    { nome: 'strutture a canne', gemello: 'strutture-telaio-legno' }
  ], fonte: '{{c:lefteri:74}} {{c:lefteri:75}}' },
  provenienza: [
    '**Provenienza.** La maggior parte della raccolta avviene nell’Asia meridionale e sud-orientale tropicale {{c:lefteri:75}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economico {{c:lefteri:75}}.',
    '**Sostenibilità.** Si rigenera da solo: a differenza del legno, che chiede rimboschimenti intensivi, ricresce appena tagliato. Trasformarlo in materiale da costruzione costa due volte e mezzo meno che con il legno tradizionale e oltre 50 volte meno che con l’acciaio; secondo l’imprenditore Gunter Pauli, su 500 m² di terreno si raccoglie una casa all’anno {{c:lefteri:74}}.'
  ],
  dubbi: [
    'Il Lefteri chiama il bambù «il materiale più leggero della natura» (p. 74), ma dà per la balsa 40 kg/m³ (p. 47), molto meno dei 300–400 kg/m³ del bambù (p. 75). La frase non è riportata.',
    'Il Del Curto nomina il bambù solo per gli archi mongoli (p. 328): la sua colonna è n.d.'
  ],
  famiglia: famPiante
}));

// ---------- RATTAN ----------
scrivi(scheda({
  slug: 'rattan', nome: 'Rattan', sigla: '', nomeOriginale: 'Rattan (Calamus rotang)',
  sintesi: 'La pianta rampicante con i fusti più lunghi del mondo, fino a 200 m: leggera, tenacissima e flessibile, intrecciata in mobili e cesti {{c:lefteri:76}}.',
  inBreve: [
    'Il rattan evoca i tropici e i mobili da esterno fatti a mano. Ne esistono più di 600 specie: è una pianta rampicante dai fusti sottili, lunghi e flessibili, anzi la pianta con i fusti più lunghi del mondo, fino a 200 m. Lunghezza e resistenza dei fusti si sfruttano intrecciandoli, soprattutto nei mobili per la casa {{c:lefteri:76}}.',
    'Si stima che la sola Indonesia ne esporti circa 600.000 tonnellate l’anno, circa l’80% del mercato mondiale. Per sostenere l’industria locale, all’inizio del 2012 il governo indonesiano ha vietato l’export di rattan grezzo, senza ottenere il risultato sperato {{c:lefteri:76}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È relativamente leggero, si rinnova in fretta, è molto tenace e durevole; si flette bene senza spaccarsi {{c:lefteri:77}}.',
    'La lavorazione più comune è l’intreccio: si intreccia la scorza staccata dal fusto, mentre il “nucleo” che resta serve anch’esso per i mobili. Le canne delle varie specie vanno da 2 a 40 mm di diametro; quelle più grosse si tingono e si rifiniscono bene e spesso si lucidano {{c:lefteri:76}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dal fusto al mobile',
    didascalia: 'Le fasi con cui il rattan passa dalla pianta ai mobili e ai cesti; le fasi intermedie cambiano con la specie e lo spessore {{c:lefteri:76}}.',
    passi: [
      { titolo: 'Fusti fino a 200 m', testo: 'dalla palma rampicante Calamus rotang' },
      { titolo: 'Scortecciatura', testo: 'la scorza serve per l’intreccio' },
      { titolo: 'Stagionatura al sole' },
      { titolo: 'Lavorazione', testo: 'più fasi, secondo specie e spessore' },
      { titolo: 'Mobili e cesti', testo: 'intreccio della scorza, nucleo nei telai' }
    ] } ],
  proprieta: [
    riga('densita', v('relativamente leggero', '', L(77)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('resistente', '', L(76)), ND),
    riga('allungamento', v('estremamente flessibile', '', L(76)), ND),
    riga('tenacita', v('molto tenace; resiste alla spaccatura', '', L(77)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('durevole', '', L(77)), ND),
    riga('ottiche', v('le canne grosse si tingono, si rifiniscono e si lucidano bene', '', L(76)), ND),
    riga('costo', v('il prezzo oscilla con i raccolti', '', L(77)), ND)
  ],
  pro: [
    'È resistente e tenace {{c:lefteri:76}}.',
    'È estremamente flessibile {{c:lefteri:76}}.',
    'Resiste bene alla spaccatura {{c:lefteri:76}}.'
  ],
  contro: [
    'Alcune specie sono minacciate da uno sfruttamento eccessivo {{c:lefteri:76}}.'
  ],
  applicazioni: [
    'Oltre ai mobili si usa per cesti, manici di ombrelli, zerbini e usi strutturali in prodotti da interno e da esterno. Le canne sottili diventano corde e spaghi, anche per ponti di corda; resistenza e flessibilità lo hanno reso un ottimo bastone, anche se in Occidente l’uso è superato. Più insolita è la ricerca di scienziati italiani che, con un processo chimico, lo hanno trasformato in un sostituto dell’osso impiantato nelle pecore {{c:lefteri:77}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'intreccio', gemello: 'tessitura' },
    { nome: 'curvatura delle canne', gemello: 'curvatura-vapore' },
    { nome: 'lucidatura', gemello: 'rettifica-levigatura' }
  ], fonte: '{{c:lefteri:76}}' },
  provenienza: [
    '**Provenienza.** La maggior parte del rattan mondiale viene dall’Indonesia; il resto da Filippine, Sri Lanka, Malesia e Bangladesh. Come per ogni materiale naturale ci sono qualità diverse, secondo il colore e la flessibilità rispetto alla fragilità {{c:lefteri:77}}.',
    '**Costo.** La fonte non dà un prezzo attuale: il prezzo oscilla con i raccolti {{c:lefteri:77}}.',
    '**Sostenibilità.** Il taglio eccessivo rallenta o blocca la rigenerazione: il rattan sembra un materiale “verde”, ma molte specie sono oggi minacciate dallo sfruttamento, con danni per la fauna. Si stanno creando piantagioni per una raccolta più controllata; tra il 2006 e il 2008 il commercio mondiale è calato del 26% per l’esaurirsi delle risorse e la perdita di foreste {{c:lefteri:76}}.'
  ],
  dubbi: [
    'Il Lefteri dà solo un prezzo di metà anni Novanta (circa 2,50 £/kg, p. 77): come nella pagina dei materiali vegetali, non è riportato perché troppo datato.',
    'Il Lefteri non cita la curvatura né la lucidatura come processi a sé: dice che le canne grosse si lucidano (p. 76). I collegamenti al sito gemello indicano processi affini.',
    'Il Del Curto non nomina il rattan: la sua colonna è n.d.'
  ],
  famiglia: famPiante
}));

// ---------- CANAPA ----------
scrivi(scheda({
  slug: 'canapa', nome: 'Canapa', sigla: '', nomeOriginale: 'Hemp',
  sintesi: 'Una fibra lunga, cava e grezza, più resistente e durevole del cotone; la pianta assorbe CO₂ e cresce su molti terreni {{c:lefteri:78}} {{c:lefteri:79}}.',
  inBreve: [
    'Le case automobilistiche affrontano la sostenibilità in modi diversi: in Germania BMW punta sui materiali ad alta tecnologia per alleggerire, Mercedes sulle fibre vegetali, per esempio nei pannelli interni. Quasi sempre queste fibre stanno in compositi nascosti: in una Mercedes non si vedono canapa o cocco nei pannelli delle portiere, perché il lusso è ancora fatto di superfici lucide e cuoio {{c:lefteri:78}}.',
    'Le fibre vegetali nei compositi, come quelle di carota, sono una tendenza forte su cui l’auto continuerà a investire; resta da vedere come il lusso accoglierà il loro aspetto più grezzo. L’idea non è nuova: all’inizio del Novecento Henry Ford sperimentò compositi di canapa per i pannelli della carrozzeria e, in una foto famosa, ne colpì uno con una mazza per dimostrarne la resistenza {{c:lefteri:78}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È relativamente leggera, con un alto rapporto resistenza-peso e fibre lunghe e cave; è più resistente e durevole del cotone, grezza, resiste ai batteri, è antimicrobica e biodegradabile; ha un’alta conducibilità termica {{c:lefteri:79}}.',
    'Le fibre si separano dal fusto interno rigido con la macerazione: le fibre sottili si mettono a bagno per ammorbidirle e si staccano dal nucleo duro. Sono più lunghe e molto più grezze di quelle del lino, e si possono lavorare in moltissimi modi {{c:lefteri:78}}.'
  ] },
  schemi: [ { id: 'passi', titolo: 'Dal fusto alla fibra',
    didascalia: 'Come si ricavano le fibre di canapa con la macerazione, e che cosa diventano {{c:lefteri:78}} {{c:lefteri:79}}.',
    passi: [
      { titolo: 'Fusti di canapa' },
      { titolo: 'Macerazione', testo: 'le fibre si ammorbidiscono in acqua' },
      { titolo: 'Separazione', testo: 'le fibre si staccano dal nucleo rigido' },
      { titolo: 'Fibre lunghe e grezze', testo: 'più lunghe e grezze di quelle del lino' },
      { titolo: 'Usi', testo: 'tessuti, pannelli, corde, compositi' }
    ] } ],
  proprieta: [
    riga('densita', v('relativamente leggera', '', L(79)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('alto rapporto resistenza-peso; più resistente del cotone', '', L(79)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('alta', '', L(79)), ND),
    riga('durabilita', v('più durevole del cotone; resiste ai batteri; biodegradabile', '', L(79)), ND),
    riga('ottiche', v('tessitura molto grezza', '', L('78-79')), ND),
    riga('costo', v('relativamente economica; varia con il settore', '', L(79)), ND)
  ],
  pro: [
    'Ha un buon rapporto resistenza-peso {{c:lefteri:78}}.',
    'È durevole {{c:lefteri:78}}.',
    'Ha un’alta conducibilità termica {{c:lefteri:78}}.',
    'È sostenibile {{c:lefteri:78}}.'
  ],
  contro: [
    'Da sola ha una tessitura molto grezza {{c:lefteri:78}}.'
  ],
  applicazioni: [
    'Si usa per tessuti grezzi o mescolata ad altre fibre, come lino e cotone, per l’abbigliamento; per la conducibilità termica si usa nei vestiti. Lunghezza e resistenza delle fibre la portano nei pannelli di fibre, nelle corde e nei compositi. Un tempo era così strategica che negli Stati Uniti coltivarla era obbligatorio, per corde e vele. Le fibre più corte, unite alla plastica, danno i cosiddetti “legni plastici”; ne deriva anche un pannello truciolare, il Kirei Canamo {{c:lefteri:79}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'macerazione' },
    { nome: 'tessitura', gemello: 'tessitura' },
    { nome: 'compositi a fibre vegetali', gemello: 'laminazione-compositi' }
  ], fonte: '{{c:lefteri:78}} {{c:lefteri:79}}' },
  provenienza: [
    '**Provenienza.** Gran parte della produzione è in Cina, ma la canapa si coltiva in molti altri paesi {{c:lefteri:79}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economica da reperire, ma il prezzo varia con l’uso e il settore {{c:lefteri:79}}.',
    '**Sostenibilità.** Si coltiva su terreni agricoli molto diversi e assorbe CO₂ dall’atmosfera: si stima che ogni tonnellata di steli di canapa industriale contenga 0,445 tonnellate di carbonio sottratto all’aria {{c:lefteri:78}}.'
  ],
  dubbi: [
    'Il Lefteri dice che la canapa ha un’alta conducibilità termica e per questo si usa nei vestiti (p. 79): sembra in contraddizione con l’uso tessile, che di solito chiede isolamento. Si riporta come scritto.',
    'Il Del Curto non nomina la canapa: la sua colonna è n.d.'
  ],
  famiglia: famPiante
}));
