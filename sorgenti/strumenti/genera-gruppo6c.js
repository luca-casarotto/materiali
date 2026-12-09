// Gruppo 6c: latifoglie, seconda parte (Lefteri pp. 32–41).
// Uso: node strumenti/genera-gruppo6c.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, densLatifoglie } = require('./gruppo6-comuni');

const famLatifoglie = 'Legni di latifoglia, detti legni duri: vengono dalle angiosperme e sono il 60% della produzione mondiale di legno {{c:delcurto:227}}.';

// ---------- TEAK ----------
scrivi(scheda({
  slug: 'teak', nome: 'Teak', sigla: '', nomeOriginale: 'Teak (Tectona grandis)',
  sintesi: 'Un legno oleoso per natura: resiste alle intemperie e agli acidi senza preservanti, ma costa circa cinque volte la quercia {{c:lefteri:32}} {{c:lefteri:33}}.',
  inBreve: [
    'Il teak unisce in modo raro proprietà fisiche e meccaniche. Ha densità e durezza medie, ma a distinguerlo è l’oleosità naturale, che si sente al tatto: gli dà resistenza alle intemperie, lo rende indipendente dai preservanti e privo di manutenzione. Ha una venatura bruna, tigrata e sciropposa e un odore caratteristico, soprattutto appena tagliato: appartiene alla famiglia aromatica delle Lamiacee, la stessa di salvia, origano, basilico e rosmarino {{c:lefteri:32}}.',
    'È tra i legni più solidi e durevoli: si racconta che lo si indurisse seppellendolo per anni nella terra umida, per costruire le giunche cinesi. Come sa chi ha mobili da giardino in teak, senza oliatura regolare il caldo colore bruno diventa grigio argento. C’è anche un lato più serio: con l’aumento dei consumi soffrono le foreste native del Myanmar, mentre l’Indonesia gestisce piantagioni di Stato {{c:lefteri:32}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha densità media, 630–720 kg/m³, buona durezza, una stabilità dimensionale eccellente in un ampio intervallo di temperature e buona resistenza agli agenti chimici; è relativamente fragile e moderatamente facile da lavorare {{c:lefteri:33}}.',
    'Si curva a vapore con raggi moderati. Gli oli naturali che chiudono i pori, motivo della sua resistenza alle intemperie, gli impediscono di accettare bene lacche, vernici e mordenti. Essendo fragile, non va bene per manici di utensili o articoli sportivi che chiedono resistenza agli urti o alla flessione {{c:lefteri:32}}.',
    'È uno dei tipici legni duri tropicali {{c:delcurto:227}}.'
  ] },
  schemi: [ densLatifoglie('teak') ],
  proprieta: [
    riga('densita', v('630–720', 'kg/m³', L(33)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('buona durezza', '', L(33)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('relativamente fragile', '', L(33)), ND),
    riga('tmax', v('stabile in un ampio intervallo di temperature', '', L(33)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste alle intemperie, all’acqua salata e agli acidi senza preservanti', '', L('32-33')), ND),
    riga('ottiche', v('bruno dorato e tigrato; all’aperto diventa grigio argento', '', L('32-33')), ND),
    riga('costo', v('circa 5 volte la quercia', '', L(33)), ND)
  ],
  pro: [
    'Ha una buona durezza {{c:lefteri:32}}.',
    'Si curva bene a vapore {{c:lefteri:32}}.',
    'Resiste bene agli agenti chimici {{c:lefteri:32}}.'
  ],
  contro: [
    'È relativamente fragile {{c:lefteri:32}}.',
    'Ha problemi di sostenibilità in India e Indonesia {{c:lefteri:32}}.',
    'Non accetta bene le finiture {{c:lefteri:32}}.'
  ],
  applicazioni: [
    'Resistentissimo, è adatto all’esterno e alle zone abrasive, come vicino all’acqua salata: ponti delle barche, costruzioni, banchine e ponti. È molto usato per mobili da giardino e da parco: il colore passa nel tempo dal bruno dorato al grigio argento, ma non servono preservanti, che anzi non accetta. Si usa anche dove serve resistenza agli acidi, come condotti e vasche chimiche e banconi da laboratorio; nel Sud-est asiatico ha anche usi medicinali {{c:lefteri:33}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'lavorazione meccanica', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:32}} {{c:lefteri:33}}' },
  provenienza: [
    '**Provenienza.** È originario dell’India e del Sud-est asiatico; la maggior parte del teak mondiale viene dal Myanmar, ma anche le foreste gestite dell’Indonesia ne producono {{c:lefteri:33}}.',
    '**Costo.** La fonte non dà un prezzo al kg: costa circa cinque volte la {{l:quercia|quercia}} ed è detto il “platino dei legni” {{c:lefteri:33}}.',
    '**Sostenibilità.** Servono circa 100 anni perché il teak maturi. Gli alberi sono comuni, ma le foreste native di India e Myanmar sono minacciate dallo sfruttamento eccessivo; il Myanmar ha vietato l’export di tronchi grezzi, ma il contrabbando è diffuso. Per l’IUCN il teak è comunque “a rischio minimo”. Nel Sud-est asiatico c’è un mercato di teak recuperato da vecchi magazzini e trasformato in mobili {{c:lefteri:32}}.'
  ],
  dubbi: [
    'Il Lefteri (p. 32) scrive che il Myanmar ha le foreste native più estese «in Indonesia»: la frase sembra corrotta. Qui si riporta solo che l’Indonesia gestisce piantagioni di Stato, come conferma la p. 33.',
    'Il Del Curto nomina il teak solo come esempio di legno duro (p. 227): la sua colonna è n.d.'
  ],
  famiglia: famLatifoglie
}));

// ---------- NOCE ----------
scrivi(scheda({
  slug: 'noce', nome: 'Noce', sigla: '', nomeOriginale: 'European Walnut (Juglans regia)',
  sintesi: 'Il legno come status symbol: decorativo, caldo e ondulato, dalla radica dei cruscotti Jaguar ai mobili dell’“età del noce” {{c:lefteri:34}}.',
  inBreve: [
    'Per molti il legno è uno status symbol: come i metalli porta con sé una ricca storia di associazioni. Insieme al profumo della pelle, l’abitacolo di un’auto è il luogo dove queste qualità sono più apprezzate; anche accanto a tecnologie d’avanguardia, il legno resta forte nel raccontare il prodotto {{c:lefteri:34}}.',
    'Il noce è famoso per le qualità decorative quanto per il frutto. Dal 1620 al 1720 circa, l’“età del noce” dei mobili inglesi di pregio, fino agli interni Jaguar, le associazioni sono forti. Ci sono tre gruppi principali: il noce europeo, rispetto all’americano e al sudamericano, ha un disegno più ondulato e un bruno più caldo, ma tutti si lavorano in modo simile {{c:lefteri:34}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha densità media, 610 kg/m³; è duro e resiliente, di colore variabile, con venatura naturalmente ondulata; si curva bene a vapore, si lavora facilmente e si rifinisce bene {{c:lefteri:35}}. Resiste a flessione in modo medio, come il {{l:faggio|faggio}}, e molto a compressione; è rigido {{c:lefteri:34}}.',
    'Tagliato in fogli d’impiallacciatura dà talvolta la radica, in cui la fibra corre in tutte le direzioni: nelle auto Jaguar è coperta da un rivestimento poliestere resistente e senza cera che ne aumenta la tenacità. Si tinge e si rifinisce molto bene {{c:lefteri:34}}.'
  ] },
  schemi: [ densLatifoglie('noce') ],
  proprieta: [
    riga('densita', v('610', 'kg/m³', L(35)), ND),
    riga('modulo', v('rigido', '', L(34)), ND),
    riga('resistenza', v('a flessione media, come il faggio; alta a compressione', '', L(34)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('duro e resiliente', '', L(35)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('moderata; meglio altri legni all’esterno', '', L(35)), ND),
    riga('ottiche', v('bruno caldo, venatura ondulata; radica', '', L(34)), ND),
    riga('costo', v('relativamente alto', '', L(35)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:34}}.',
    'Si curva molto bene a vapore {{c:lefteri:34}}.',
    'Ha una finitura molto decorativa {{c:lefteri:34}}.'
  ],
  contro: [
    'Sta diventando poco sostenibile, quindi è poco disponibile {{c:lefteri:34}}.',
    'Costa relativamente caro {{c:lefteri:34}}.'
  ],
  applicazioni: [
    'Nella storia europea è servito per l’ebanisteria fine e per usi di pregio come i calci di fucili e carabine, arredi di negozi, mobili e serramenti interni. È un’impiallacciatura decorativa molto ricercata per mobili, interni e cruscotti delle auto. Ha una durabilità moderata, ma per l’esterno ci sono legni molto più adatti {{c:lefteri:35}}.',
    'Oltre al tronco, anche le radici danno buon legname, ed è per questo che a volte si scava attorno all’albero. Dalle foglie si distilla il tannino per un antidoto ai veleni, e le noci sono note per il loro olio {{c:lefteri:34}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'impiallacciatura', gemello: 'laminazione-legno' },
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'verniciatura e finitura', gemello: 'verniciatura-spruzzo' }
  ], fonte: '{{c:lefteri:34}}' },
  provenienza: [
    '**Provenienza.** Il noce europeo cresce in Regno Unito, Francia, Italia, Spagna, Asia Minore e Asia sud-occidentale {{c:lefteri:35}}.',
    '**Costo.** La fonte non dà un prezzo al kg: il costo è relativamente alto {{c:lefteri:35}}.',
    '**Sostenibilità.** Secondo una ricerca della Purdue University, estati più calde e secche ed eventi estremi dovuti al cambiamento climatico potrebbero essere fatali per il noce. Nel Regno Unito Jaguar ha finanziato un bosco comunitario di 72 ettari piantato a noce {{c:lefteri:34}}.'
  ],
  dubbi: ['Il Lefteri dà 610 kg/m³ ma, tra parentesi, 40 lbs/ft³ (p. 35): 610 kg/m³ corrispondono a circa 38 lbs/ft³. Si riporta solo il valore in kg/m³. Il Del Curto non nomina il noce: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- BETULLA ----------
scrivi(scheda({
  slug: 'betulla', nome: 'Betulla', sigla: '', nomeOriginale: 'European Birch (Betula pendula)',
  sintesi: 'Il legno del compensato: si sfoglia bene, è forte e relativamente leggero, e il suo colore neutro si tinge per imitare legni più pregiati {{c:lefteri:36}}.',
  inBreve: [
    'La betulla si sfoglia bene, ed è per questo che è tra i legni più noti per il compensato. È densa, forte e diritta, di un bruno chiaro e fine che si tinge e si rifinisce facilmente: proprio il suo aspetto anonimo le permette di imitare legni più pesanti come acero o ciliegio, dove serve un legno chiaro {{c:lefteri:36}}.',
    'Fu tra i primi alberi a ricolonizzare i terreni rocciosi lasciati dai ghiacciai dell’ultima glaciazione: per questo si dice specie pioniera. La betulla bianca cresce in quasi tutta Europa e in Asia Minore; la betulla pubescente, uno dei pochi alberi nativi dell’Islanda, cresce in buona parte d’Europa e dell’Asia settentrionale {{c:lefteri:36}}.',
    'Le specie variano: betulla gialla e betulla dolce sono pesanti, dure e forti, difficili da lavorare a mano e da incollare ma facili a macchina; la betulla da carta è più leggera, meno dura, forte e rigida, e si lavora bene a mano. Tutte hanno tessitura fine e uniforme {{c:lefteri:36}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'Pesa 580 kg/m³, ha grana diritta, fitta e a tessitura fine, buona resistenza, si curva bene a vapore, si lavora facilmente e si tinge e lucida bene; resiste poco all’esterno {{c:lefteri:37}}.',
    'Oltre a sfogliarsi bene in fogli d’impiallacciatura e ad accettare bene i mordenti colorati, si lavora facilmente a mano e con utensili elettrici {{c:lefteri:36}}.'
  ] },
  schemi: [ densLatifoglie('betulla') ],
  proprieta: [
    riga('densita', v('580', 'kg/m³', L(37)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('buona', '', L(37)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste poco all’esterno', '', L(37)), ND),
    riga('ottiche', v('bruno chiaro, neutro; si tinge bene', '', L(36)), ND),
    riga('costo', v('prezzo moderato, simile a quercia e acero', '', L(37)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:36}}.',
    'Si curva bene a vapore {{c:lefteri:36}}.',
    'È forte e relativamente leggera {{c:lefteri:36}}.',
    'È sostenibile {{c:lefteri:36}}.'
  ],
  contro: [
    'Non è adatta all’esterno {{c:lefteri:36}}.',
    'Senza tinta ha un aspetto anonimo {{c:lefteri:36}}.'
  ],
  applicazioni: [
    'È il materiale principale del compensato di betulla e si usa per mobili e oggetti torniti come manici di spazzole e scope, rocchetti e tasselli. Gli scarti finiscono nella polpa per la carta, dalla linfa si fa la birra e dalla {{l:corteccia|corteccia}} il salicilato di metile, componente principale dell’aspirina. Probabilmente anche le posate usa e getta sono di betulla {{c:lefteri:37}}.',
    'Tra gli esempi di prodotti in legno compare un multistrato di betulla {{c:delcurto:10}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'sfogliatura e compensato', gemello: 'laminazione-legno' },
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'tornitura' }
  ], fonte: '{{c:lefteri:36}} {{c:lefteri:37}}' },
  provenienza: [
    '**Provenienza.** La betulla europea, o bianca, cresce in tutta Europa e Scandinavia; la famiglia (Betula spp.) conta da 30 a 50 specie in Asia, Nord America ed Europa {{c:lefteri:37}}.',
    '**Costo.** La fonte non dà un prezzo al kg: rispetto ad altri legnami ha un prezzo moderato, paragonabile a {{l:quercia|quercia}} e acero {{c:lefteri:37}}.',
    '**Sostenibilità.** Non compare in nessuno dei tre allegati principali della lista CITES delle specie minacciate {{c:lefteri:36}}.'
  ],
  dubbi: ['Il Lefteri dà 580 kg/m³ ma, tra parentesi, 40 lbs/ft³ (p. 37): 580 kg/m³ corrispondono a circa 36 lbs/ft³. Si riporta solo il valore in kg/m³. Il Del Curto nomina la betulla solo nella didascalia di una figura (p. 10): la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- FRASSINO ----------
scrivi(scheda({
  slug: 'frassino', nome: 'Frassino', sigla: '', nomeOriginale: 'European Ash (Fraxinus excelsior)',
  sintesi: 'Uno dei legni europei più tenaci: flessibile, assorbe gli urti, si curva bene a vapore, per mazze, stecche e manici {{c:lefteri:38}} {{c:lefteri:39}}.',
  inBreve: [
    'Molte storie popolari parlano di alberi: alcuni danno l’immortalità, mentre il fruscio delle foglie del frassino, si diceva, faceva venire la paura dei serpenti. Al di là delle leggende, il frassino è servito nei trasporti e nelle armi ed è noto come latifoglia tenace e flessibile, una delle più tenaci d’Europa {{c:lefteri:38}}.',
    'Flessibilità e assorbimento degli urti, sia al naturale sia dopo la vaporizzazione, lo distinguono dagli altri legni. Nascono dall’alternanza degli anelli estivi, densi e duri, e della crescita primaverile più leggera: una specie di laminazione naturale {{c:lefteri:38}}.',
    'Il designer Joseph Walsh usa il frassino oliva, cioè il durame scuro del frassino e non una specie a sé, nella serie “Enignum”: forme che si curvano, si torcono e si piegano mostrando resistenza e flessibilità del legno, ottenute con un processo sperimentale non divulgato {{c:lefteri:38}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha densità alta, 680 kg/m³, colore dal bianco puro e lucente al crema chiaro, flessibilità e tenacità eccezionali, grana diritta, tessitura grossa; si curva bene a vapore {{c:lefteri:39}}.',
    'Si lavora bene a macchina consumando poco gli utensili e si pialla fino a una finitura molto liscia. Con {{l:betulla|betulla}}, {{l:faggio|faggio}}, {{l:quercia|quercia}}, {{l:noce|noce}} e {{l:tasso|tasso}} è ideale per la curvatura a vapore {{c:lefteri:38}}.'
  ] },
  schemi: [ densLatifoglie('frassino') ],
  proprieta: [
    riga('densita', v('680', 'kg/m³', L(39)), ND),
    riga('modulo', v('bassa rigidità', '', L(38)), ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('flessibilità eccezionale', '', L(39)), ND),
    riga('tenacita', v('tenacità eccezionale; ottimo assorbimento degli urti', '', L('38-39')), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('deperibile; soggetto agli insetti', '', L(38)), ND),
    riga('ottiche', v('dal bianco lucente al crema chiaro', '', L(39)), ND),
    riga('costo', v('prezzo moderato, simile alla quercia', '', L(39)), ND)
  ],
  pro: [
    'È molto tenace e flessibile {{c:lefteri:38}}.',
    'Si lavora facilmente {{c:lefteri:38}}.',
    'Si curva bene a vapore {{c:lefteri:38}}.',
    'Assorbe molto bene gli urti {{c:lefteri:38}}.',
    'È sostenibile {{c:lefteri:38}}.'
  ],
  contro: [
    'È deperibile e soggetto agli insetti {{c:lefteri:38}}.',
    'Ha poca rigidità {{c:lefteri:38}}.'
  ],
  applicazioni: [
    'Assorbe bene gli urti, quindi serve per carrozze ferroviarie, mazze da hockey e da baseball, stecche da biliardo, paletti da cricket, attrezzi da palestra e manici di martelli e pale. Si usa per i remi e lo si è usato per le prime auto e i primi aerei. Poiché si curva bene, serve per manici di bastoni e sedie; come il {{l:pioppo-tremolo|pioppo tremolo}}, entra negli imballaggi per alimenti perché ha poco odore e non cede sapore {{c:lefteri:39}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'lavorazione meccanica e piallatura', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:38}}' },
  provenienza: [
    '**Provenienza.** Europa settentrionale e centrale, Nord Africa e Asia occidentale {{c:lefteri:39}}.',
    '**Costo.** La fonte non dà un prezzo al kg: rispetto ad altri legnami ha un prezzo moderato, paragonabile alla quercia {{c:lefteri:39}}.',
    '**Sostenibilità.** Non compare in nessuno dei tre allegati principali della lista CITES, ma negli ultimi anni in molti alberi dell’Europa orientale e settentrionale si è osservato il deperimento del frassino {{c:lefteri:38}}.'
  ],
  dubbi: ['Il Lefteri dà 680 kg/m³ ma, tra parentesi, 40 lbs/ft³ (p. 39): 680 kg/m³ corrispondono a circa 42 lbs/ft³. Si riporta solo il valore in kg/m³. Il Del Curto non nomina il frassino: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- PIOPPO TREMOLO ----------
scrivi(scheda({
  slug: 'pioppo-tremolo', nome: 'Pioppo tremolo', sigla: '', nomeOriginale: 'Aspen (Populus tremuloides)',
  sintesi: 'Pallido e leggero, conduce pochissimo il calore: il legno delle panche da sauna, che non scotta la pelle {{c:lefteri:40}} {{c:lefteri:41}}.',
  inBreve: [
    'È una latifoglia pulita e pallidissima che cresce soprattutto nel Nord Europa, negli Stati Uniti e in Canada. Conduce pochissimo il calore, per questo è ideale per panche e pareti delle saune: è il motivo per cui la pelle nuda non si scotta. Brucia anche molto lentamente, uno dei motivi per cui si usa per i fiammiferi {{c:lefteri:40}}.',
    'Textile Wood, del finlandese Tero Pelto-Uotila, nasce da un progetto universitario sui rivestimenti delle saune e sugli ambienti silenziosi: il pioppo tremolo massiccio è trattato con un getto d’acqua ad alta pressione che solleva la fibra in una superficie “densa e pelosa”. La tessitura morbida e fibrosa migliora anche l’assorbimento acustico. Dare un nome evocativo a un materiale accende l’immaginazione, e il campione in mano non delude {{c:lefteri:40}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha densità bassa, 417 kg/m³, tessitura fine e colore pallido, grana diritta, sottile e regolare; si lavora facilmente a macchina, conduce poco il calore, resiste poco a flessione e tende a deformarsi e torcersi {{c:lefteri:41}}.',
    'La tessitura di Textile Wood si ottiene con un getto d’acqua che solleva la fibra; poi il materiale si taglia come il pioppo tremolo normale {{c:lefteri:40}}.'
  ] },
  schemi: [ densLatifoglie('pioppo-tremolo') ],
  proprieta: [
    riga('densita', v('417', 'kg/m³', L(41)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('bassa a flessione', '', L(41)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('bassa', '', L(41)), ND),
    riga('durabilita', v('regge l’umidità e invecchia lentamente senza trattamenti; tende a deformarsi', '', L(41)), ND),
    riga('ottiche', v('pallidissimo; grana sottile e regolare', '', L('40-41')), ND),
    riga('costo', v('latifoglia relativamente economica', '', L(41)), ND)
  ],
  pro: [
    'Conduce poco il calore {{c:lefteri:40}}.',
    'È leggero {{c:lefteri:40}}.',
    'Si lavora bene a macchina {{c:lefteri:40}}.',
    'È adatto all’esterno {{c:lefteri:40}}.',
    'È sostenibile {{c:lefteri:40}}.'
  ],
  contro: [
    'Si curva male a vapore {{c:lefteri:40}}.',
    'Tende a deformarsi e torcersi {{c:lefteri:40}}.'
  ],
  applicazioni: [
    'È il materiale tradizionale di zoccoli, forme per cappelli, porte, dorsi di spazzole, modanature, rulli tessili, giocattoli, utensili da cucina, parti interne dei mobili, cesti, bacchette, fiammiferi, cestini e cassette per la frutta. Usi specializzati sono i rivestimenti delle saune e le bacchette; la leggerezza lo porta nelle attrezzature sportive come le mazze da hockey, e l’assenza di odore negli imballaggi e contenitori per alimenti {{c:lefteri:40}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'getto d’acqua ad alta pressione (Textile Wood)', gemello: 'taglio-getto-acqua' },
    { nome: 'lavorazione meccanica', gemello: 'lavorazione-cnc' }
  ], fonte: '{{c:lefteri:40}}' },
  provenienza: [
    '**Provenienza.** Nord Europa, Canada e Stati Uniti nord-orientali e centro-settentrionali {{c:lefteri:41}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è una latifoglia relativamente economica, anche se, curiosamente, è più tenera di alcuni legni dolci come il pino {{c:lefteri:41}}.',
    '**Sostenibilità.** Attecchisce e prospera dove ci sono stati incendi. Regge bene l’umidità e invecchia molto lentamente senza trattamenti chimici, per questo si usa nei mobili da esterno al posto dei legni impregnati a pressione, come alternativa ecologica {{c:lefteri:41}}.'
  ],
  dubbi: [
    'Il Lefteri cita il getto d’acqua solo per sollevare la fibra, non per tagliare: il collegamento al processo «taglio a getto d’acqua» del sito gemello indica la stessa tecnologia, non lo stesso uso.',
    'Tra le caratteristiche il Lefteri scrive «Natural stain residence» (p. 41): probabilmente un refuso per «resistance»; non è riportato. Il Del Curto non nomina il pioppo tremolo: la sua colonna è n.d.'
  ],
  famiglia: famLatifoglie
}));
