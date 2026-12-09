// Genera i JSON di home e sezioni (gruppo 1). Uso: node genera-gruppo1a.js dati
'use strict';
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const scrivi = d => fs.writeFileSync(path.join(OUT, d.slug + '.json'), JSON.stringify(d, null, 1) + '\n');

scrivi({
  tipo: 'home', slug: 'index', titolo: 'Materiali per il design',
  descrizione: 'Un atlante di oltre cento materiali per chi progetta: che cosa sono, come si comportano, quanto costano, dove si usano.',
  sintesi: 'Oltre cento materiali grezzi raccontati a chi progetta: per ciascuno le informazioni chiave che servono quando si sceglie un materiale per un oggetto {{c:lefteri:11}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'A che cosa serve', paragrafi: [
      'Questo sito non è un trattato scientifico né una storia dei materiali. Serve a orientarsi tra i materiali di oggi: quelli più usati e quelli che potrebbero diventare i materiali di domani, per oggetti prodotti in un solo esemplare come per quelli fatti in milioni di pezzi l’anno {{c:lefteri:9}}.',
      'Le famiglie tradizionali – plastiche, metalli, legni – hanno confini sempre meno netti: esistono bioplastiche fatte di fibre di cellulosa e plastiche che prendono il posto dei metalli dove servono leggerezza e resistenza alla corrosione {{c:lefteri:10}}. A cambiare il modo di guardare ai materiali sono soprattutto due spinte: le «storie» che i materiali raccontano ai consumatori e la ricerca di soluzioni sostenibili {{c:lefteri:10-11}}.'
    ]},
    { tipo: 'collegamenti', titolo: 'Le tre sezioni', intro: [
      'Le sezioni non seguono le famiglie tradizionali ma la provenienza dei materiali: coltivati, estratti dalla terra o derivati dal petrolio. Più cresce l’attenzione al consumo di risorse, più conta sapere da dove viene un materiale {{c:lefteri:11}}.'
    ], voci: [
      { slug: 'grown', testo: 'Legni, fibre, materiali di origine animale e vegetale: la famiglia in cui si concentrano molte delle innovazioni più sostenibili {{c:lefteri:13}}.' },
      { slug: 'oil-based', testo: 'Le plastiche da petrolio usate nel design, dai polimeri di largo consumo a quelli tecnici {{c:lefteri:97}}.' },
      { slug: 'mined', testo: 'Metalli, ceramici e vetri: i materiali estratti dalla terra, con usi che risalgono all’età del ferro e del bronzo {{c:lefteri:159}}.' }
    ]},
    { tipo: 'testo', titolo: 'Come si sceglie un materiale', paragrafi: [
      'Ogni materiale ha un suo profilo di proprietà. Scegliere significa confrontarlo con le richieste del prodotto, distinguendo i {{t:vincoli|condizioni che devono essere rispettate per forza}} dagli {{t:obiettivi|grandezze da rendere più alte o più basse possibile, come il peso o il costo}} {{c:delcurto:3-4}} {{c:delcurto:7}}.',
      'La scelta del materiale condiziona anche quella del processo: alcune lavorazioni, come la termoformatura, sono tipiche delle plastiche, altre dei metalli {{c:delcurto:4}}. Le grandi famiglie sono quattro: metalli, polimeri (con gli elastomeri), ceramici (con i vetri) e compositi, che combinano due o più materiali {{c:delcurto:3-4}}.'
    ]},
    { tipo: 'testo', titolo: 'Come leggere una scheda', paragrafi: [
      'La raccolta non è completa: comprende i materiali più usati, più utili o semplicemente più stimolanti per chi progetta. Si parla di materiali grezzi – acciaio, quercia, polistirene, vetro sodico-calcico – e non di semilavorati di marca {{c:lefteri:11}}.',
      'Le informazioni sono organizzate allo stesso modo per tutti i materiali, così si possono confrontare tra loro {{c:lefteri:11}}. Ogni scheda ha sette parti: i nomi, il materiale in breve, uno schema, le proprietà, pro e contro, le applicazioni e la provenienza.',
      'I prezzi cambiano nel tempo: sono stime da usare solo per confrontare i materiali tra loro {{c:lefteri:11}}.'
    ]},
    { tipo: 'collegamenti', titolo: 'Approfondimenti', voci: [
      { slug: 'selezione', testo: 'Profilo di proprietà, vincoli e obiettivi: il percorso per scegliere un materiale {{c:delcurto:2-8}}.' },
      { slug: 'struttura-legami', testo: 'Legami chimici e strutture cristallina, amorfa e semicristallina: perché i materiali si comportano in modo diverso {{c:delcurto:13-18}}.' },
      { slug: 'proprieta', testo: 'La dozzina di proprietà con cui si confrontano i materiali, dalla densità alla trasparenza {{c:delcurto:25-29}}.' },
      { slug: 'sollecitazioni', testo: 'Forze, momenti e reazioni vincolari, a partire da un caso studio: la sedia {{c:delcurto:52-67}}.' },
      { slug: 'dimensionamento', testo: 'Trazione, compressione e flessione: come si dimensiona un oggetto perché si fletta senza rompersi {{c:delcurto:78-89}}.' },
      { slug: 'corrosione', testo: 'La durabilità dei materiali e la corrosione dei metalli {{c:delcurto:156}}.' },
      { slug: 'sostenibilita', testo: 'Sviluppo sostenibile, Life Cycle Assessment e valutazione semplificata dell’impatto ambientale {{c:delcurto:388-393}}.' },
      { slug: 'unita-misura', testo: 'Le unità di misura del Sistema Internazionale e gli ordini di grandezza {{c:delcurto:407}}.' }
    ]}
  ]
});

scrivi({
  tipo: 'sezione', slug: 'grown', titolo: 'Materiali coltivati', originale: 'Grown',
  descrizione: 'Legni, fibre e materiali di origine animale e vegetale: i materiali che crescono.',
  sintesi: 'Dal legno e dalle fibre vegetali fino alla pelle di pesce, ai tessuti ottenuti da batteri e al crine di cavallo: i materiali che si coltivano o si allevano {{c:lefteri:13}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Una famiglia in crescita', paragrafi: [
      'È una delle famiglie di materiali più in evoluzione. Ci lavorano sia le grandi industrie chimiche, che cercano di ricavare nuove plastiche dalle proteine dell’amido, sia singoli ricercatori, come chi studia nuovi usi della {{l:seta|seta}} {{c:lefteri:13}}.',
      'Molti progetti partono dagli scarti naturali, scomposti per ottenere nuovi materiali: un composito fatto di {{l:squame|squame di pesce}}, oppure il {{t:micelio|l’apparato che fa da radice ai funghi}}, che cresce in pochi giorni, è biodegradabile e viene usato al posto del {{l:eps|polistirene espanso}} {{c:lefteri:13}}.',
      'Se uno dei motori dell’innovazione è la ricerca di materiali più sostenibili, gran parte delle novità si trova qui: dopo un secolo dominato dalle plastiche da petrolio, il prossimo potrebbe vedere oggetti che non escono dalle macchine ma vengono fatti crescere {{c:lefteri:13}}.'
    ]},
    { tipo: 'collegamenti', titolo: 'Le cinque sottocategorie', voci: [
      { slug: 'softwood', testo: 'Cedro, pino, douglas, {{l:pioppo|pioppo}} e {{l:tasso|tasso}}: legni da densità bassa a media, in genere a prezzo moderato {{c:lefteri:14-23}}.' },
      { slug: 'hardwood', testo: 'Dalla {{l:balsa|balsa}}, leggerissima, al {{l:bosso|bosso}}, pesante e adatto all’intaglio: tredici legni con usi molto diversi {{c:lefteri:24-49}}.' },
      { slug: 'fibre', testo: '{{l:fibra-cocco|Fibra di cocco}}, {{l:corteccia|corteccia}}, {{l:crine|crine}}, {{l:cellulosa|cellulosa}}, seta e {{l:cellulosa-batterica|cellulosa batterica}} {{c:lefteri:50-61}}.' },
      { slug: 'animal', testo: 'Cuoio, {{l:pelle-pesce|pelle di pesce}}, squame e proteine: dagli usi tradizionali ai materiali ancora sperimentali {{c:lefteri:62-67}} {{c:lefteri:70-71}}.' },
      { slug: 'plant', testo: '{{l:sughero|Sughero}}, {{l:bambu|bambù}}, {{l:canapa|canapa}}, {{l:micelio|micelio}}, {{l:pla|PLA}}, {{l:lattice|lattice}} e altri materiali di origine vegetale {{c:lefteri:68-69}} {{c:lefteri:72-95}}.' }
    ]},
    { tipo: 'riquadro', titolo: 'Il legno in breve', paragrafi: [
      'Il legno si divide in legni dolci, che vengono dalle conifere, e legni duri, che vengono dalle latifoglie: i primi sono il 40% della produzione mondiale, i secondi il 60% {{c:delcurto:227}}.',
      'È una distinzione botanica, non di durezza: alcuni legni duri, come la balsa, sono più teneri di alcuni legni dolci, come il tasso {{c:delcurto:227}}.',
      'Il legno scambia acqua con l’ambiente. Le proprietà si riferiscono di solito a un’umidità del 12%, mentre il legno appena tagliato può contenere dal 60 al 200% di acqua rispetto al suo peso secco {{c:delcurto:228}}.'
    ]}
  ]
});

scrivi({
  tipo: 'sezione', slug: 'oil-based', titolo: 'Materiali da petrolio', originale: 'Oil-based',
  descrizione: 'Le plastiche da petrolio usate nel design: polimeri di largo consumo e polimeri tecnici.',
  sintesi: 'Nell’ultimo secolo le plastiche hanno cambiato il mondo più di ogni altro materiale: si possono produrre in miliardi di pezzi identici, quasi sempre iniettando un fuso caldo in stampi di acciaio {{c:lefteri:97}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa sono', paragrafi: [
      'Le plastiche hanno funzioni pratiche ed essenziali: organi artificiali in medicina, parti leggere per i trasporti, l’ammortizzazione sotto una scarpa da corsa, la trasparenza di una sedia {{c:lefteri:97}}.',
      'Sono anche associate a discariche piene di rifiuti e a impianti inquinanti; man mano che si conoscono meglio, però, nascono nuove versioni e nuovi modi di riciclarle {{c:lefteri:97}}.',
      'Di solito le plastiche si definiscono come derivate dal petrolio, ma la definizione è sempre meno precisa: esistono plastiche da fonti nuove, come l’{{l:olio-ricino|olio di ricino}}, che si trova tra i {{l:plant|materiali di origine vegetale}} {{c:lefteri:97}}. Questa sezione raccoglie le plastiche da petrolio usate oggi nel design {{c:lefteri:97}}.'
    ]},
    { tipo: 'riquadro', titolo: 'Termoplastici e termoindurenti', paragrafi: [
      'I {{t:termoplastici|plastiche che si possono fondere di nuovo}} si possono rifondere; i {{t:termoindurenti|plastiche che, una volta formate, non si possono più fondere}} no, e per questo non si possono riciclare {{c:lefteri:97}}.',
      'La differenza sta nella struttura. Nei polimeri termoplastici ogni catena è separabile dalle altre; nei polimeri reticolati le catene sono unite da legami chimici forti, che fanno da ponte tra l’una e l’altra {{c:delcurto:247}}.'
    ]},
    { tipo: 'collegamenti', titolo: 'Le due sottocategorie', voci: [
      { slug: 'commodity-polymers', testo: 'Le plastiche più diffuse negli oggetti di tutti i giorni, insieme alle schiume da imballaggio {{c:lefteri:140-157}}.' },
      { slug: 'engineering-polymers', testo: 'Ventuno polimeri, dall’{{l:abs|ABS}} al {{l:peek|PEEK}}, apprezzati per qualità come tenacità, resistenza al calore, trasparenza o basso attrito {{c:lefteri:98-139}}.' }
    ]}
  ]
});

scrivi({
  tipo: 'sezione', slug: 'mined', titolo: 'Materiali estratti', originale: 'Mined',
  descrizione: 'Metalli, ceramici e vetri: i materiali estratti dalla terra.',
  sintesi: 'Dalle leghe a memoria di forma al marmo, fino ai vetri sottili e flessibili e ai ceramici avanzati: la sezione più varia, divisa in metalli, ceramici e vetri {{c:lefteri:159}}.',
  blocchi: [
    { tipo: 'testo', titolo: 'Che cosa li accomuna', paragrafi: [
      'Se c’è un tratto comune, sono le associazioni che questi materiali portano con sé, legate a usi antichissimi che risalgono all’età del ferro e del bronzo {{c:lefteri:159}}.',
      'I ceramici vanno dai mattoni alle tazze da tè, dai giubbotti antiproiettile ai coltelli da cucina: si plasmano con facilità e diventano materiali durissimi, usati anche in ambienti estremi come le piastrelle dello Space Shuttle {{c:lefteri:159}}.',
      'Circa tre quarti degli elementi della tavola periodica sono metalli, e circa la metà di questi ha un’importanza commerciale; da loro si ricavano almeno 10.000 leghe diverse, come l’{{l:acciaio-inox|acciaio inossidabile}}, in cui ferro, {{l:cromo|cromo}} e {{l:nichel|nichel}} portano ciascuno le proprie qualità {{c:lefteri:159}}.'
    ]},
    { tipo: 'collegamenti', titolo: 'Le cinque sottocategorie', voci: [
      { slug: 'metal-non-ferrous', testo: 'Metalli preziosi, {{l:rame|rame}} e sue leghe, metalli leggeri come {{l:alluminio|alluminio}}, {{l:magnesio|magnesio}} e {{l:titanio|titanio}}; qui stanno anche {{l:fibra-carbonio|fibra di carbonio}} e {{l:grafite|grafite}} {{c:lefteri:160-193}}.' },
      { slug: 'metal-ferrous', testo: 'Ferro, {{l:molibdeno|molibdeno}}, {{l:acciaio|acciaio}} e acciaio inossidabile {{c:lefteri:194-201}}.' },
      { slug: 'traditional-ceramics', testo: '{{l:porcellana|Porcellana}}, {{l:bone-china|bone china}}, {{l:terraglia|terraglia}}, {{l:gres|gres}}, {{l:terracotta|terracotta}}, ma anche {{l:cemento|cemento}}, {{l:granito|granito}}, {{l:marmo|marmo}} e {{l:vetroceramica|vetroceramica}} {{c:lefteri:202-219}}.' },
      { slug: 'advanced-ceramics', testo: '{{l:allumina|Allumina}}, carburi, {{l:nitruro-silicio|nitruro di silicio}}, {{l:silice|silice}} e {{l:zirconia|zirconia}}: durezza estrema e resistenza all’usura {{c:lefteri:220-231}}.' },
      { slug: 'glass', testo: '{{l:vetro-sodocalcico|Vetro sodico-calcico}}, {{l:borosilicato|borosilicato}}, {{l:vetro-piombo|vetro al piombo}}, {{l:alluminosilicato|vetro alluminosilicato}} e {{l:quarzo-piezo|quarzo piezoelettrico}} {{c:lefteri:232-241}}.' }
    ]},
    { tipo: 'riquadro', titolo: 'Tre famiglie a confronto', paragrafi: [
      'I ceramici sono duri, resistono alle alte temperature e sono fragili; nella stessa famiglia rientrano anche il diamante e la grafite {{c:delcurto:172}}.',
      'Il vetro è un ceramico {{t:amorfo|con atomi o catene disposti senza un ordine regolare}}: la sua struttura non ha l’ordine dei cristalli {{c:delcurto:192}}.',
      'Nei metalli le proprietà fisiche delle leghe sono spesso simili a quelle dei metalli puri, mentre quelle meccaniche sono sempre più alte, anche di molto {{c:delcurto:121}}.'
    ]}
  ]
});
console.log('ok');
