// Gruppo 6d: latifoglie, terza parte (Lefteri pp. 42–49).
// Uso: node strumenti/genera-gruppo6d.js dati [slug…]
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, densLatifoglie } = require('./gruppo6-comuni');

const famLatifoglie = 'Legni di latifoglia, detti legni duri: vengono dalle angiosperme e sono il 60% della produzione mondiale di legno {{c:delcurto:227}}.';

// ---------- SALICE ----------
scrivi(scheda({
  slug: 'salice', nome: 'Salice', sigla: '', nomeOriginale: 'Willow (Salix spp.)',
  sintesi: 'Leggero, flessibile e resistente agli urti: il legno delle mazze da cricket e, in rami, il vimini intrecciato {{c:lefteri:42}} {{c:lefteri:43}}.',
  inBreve: [
    'Il salice sta all’Inghilterra come il {{l:teak|teak}} all’Asia: evoca i prati da cricket e il suono del cuoio sul legno color crema. È un albero adattabile, usato dalle difese contro le piene all’intreccio dei cesti; il suo legno si intaglia facilmente ed è famoso per le mazze da cricket {{c:lefteri:42}}.',
    'Nei cesti il designer non solo trasforma il materiale, ma lo coltiva e lo raccoglie. Il cestaio inglese Lee Dalby spiega che d’inverno la linfa sta nel terreno e non nelle fibre; i rami si legano in fasci ad asciugare e, prima dell’intreccio, si mettono a bagno per renderli morbidi {{c:lefteri:42}}.',
    'Il vimini vero è salice intrecciato. Le costruzioni tradizionali sono due: il cesto su telaio, costruito attorno a un’ossatura di vari materiali, e il cesto a montanti e trame, che parte da una base e sale verso l’alto. I polloni e i rami crescono lunghi e senza interruzioni, ideali per l’intreccio {{c:lefteri:42}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È relativamente leggero, 450 kg/m³, a grana diritta, fine e regolare; si lavora facilmente, non si crepa, resiste agli urti ed è flessibile {{c:lefteri:43}}.',
    'Come vimini si intreccia a mano, dalle strutture architettoniche ai cesti; sorprendentemente, però, si curva male a vapore {{c:lefteri:42}}.'
  ] },
  schemi: [ densLatifoglie('salice') ],
  proprieta: [
    riga('densita', v('450', 'kg/m³', L(43)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('buona flessibilità', '', L(43)), ND),
    riga('tenacita', v('resiste agli urti e alle crepe', '', L(43)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', v('color crema; grana diritta, fine e regolare', '', L('42-43')), ND),
    riga('costo', v('massello a prezzo moderato; vimini economico', '', L(43)), ND)
  ],
  pro: [
    'Si lavora facilmente {{c:lefteri:42}}.',
    'Resiste agli urti {{c:lefteri:42}}.',
    'È leggero {{c:lefteri:42}}.',
    'È flessibile {{c:lefteri:42}}.',
    'È sostenibile {{c:lefteri:42}}.'
  ],
  contro: [
    'Si curva male a vapore {{c:lefteri:42}}.'
  ],
  applicazioni: [
    'Oltre alle lame delle mazze da cricket e al vimini, serve per casse, giocattoli, zoccoli e pavimenti; tagliato in fogli dà impiallacciature decorative marezzate. Si pianta anche lungo i fiumi, dove le radici rinforzano gli argini {{c:lefteri:43}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'intreccio del vimini', gemello: 'tessitura' },
    { nome: 'intaglio' },
    { nome: 'impiallacciatura', gemello: 'laminazione-legno' }
  ], fonte: '{{c:lefteri:42}} {{c:lefteri:43}}' },
  provenienza: [
    '**Provenienza.** Soprattutto Europa, Asia occidentale, Nord Africa e Stati Uniti; il salice per le mazze da cricket è coltivato quasi tutto da produttori specializzati inglesi {{c:lefteri:43}}.',
    '**Costo.** La fonte non dà un prezzo al kg: il salice massello ha un prezzo moderato, i giunchi di salice sono economici {{c:lefteri:43}}.',
    '**Sostenibilità.** Cresce in fretta e, piantato lungo i fiumi, con le radici rinforza gli argini: aiuta la tutela della natura e contro l’erosione. Nei Paesi Bassi si usano grandi stuoie di salice intrecciato, affondate in acqua, per stabilizzare le difese dal mare {{c:lefteri:42}}.'
  ],
  dubbi: ['Il Del Curto non nomina il salice: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- BOSSO ----------
scrivi(scheda({
  slug: 'bosso', nome: 'Bosso', sigla: '', nomeOriginale: 'Boxwood (Buxus sempervirens)',
  sintesi: 'Pesante, a grana fine color arancio bruciato, ottimo da intagliare e tornire: il legno del pettine, ma solo per piccoli oggetti {{c:lefteri:44}} {{c:lefteri:45}}.',
  inBreve: [
    'Alcuni materiali entrano in un libro perché affascinano, altri perché sono nella tavolozza standard del designer, altri perché indicano scenari futuri, altri per un matrimonio riuscito tra materiale e prodotto. Il bosso è qui per un prodotto: il pettine {{c:lefteri:44}}.',
    'I pettini sono stati fatti in materiali simbolici di ogni epoca: metalli preziosi come l’{{l:argento|argento}}, poi l’{{l:alluminio|alluminio}} quando arrivò sul mercato a fine Ottocento, la tartaruga e l’{{l:acetato-cellulosa|acetato di cellulosa}} che la imita, fino ai semplici pettini di bosso della cultura giapponese {{c:lefteri:44}}.',
    'Un buon pettine chiede morbidezza e calore in mano e flessibilità, per non rompersi sciogliendo i nodi; i dettagli sono così fini che ogni errore di materiale o di produzione si vede. Il bosso, con la sua grana fine color arancio bruciato, è il legno perfetto per un pettine {{c:lefteri:44}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'È relativamente pesante, 885 kg/m³, con grana chiara e regolare; è ideale da intagliare, si tornisce bene, dà una finitura fine ed è flessibile {{c:lefteri:45}}.',
    'Non supera mai le dimensioni di un piccolo albero o di un cespuglio: le tavole sono piccole e non adatte ai mobili grandi, ma perfette per oggetti piccoli come il pettine {{c:lefteri:44}}.'
  ] },
  schemi: [ densLatifoglie('bosso') ],
  proprieta: [
    riga('densita', v('885', 'kg/m³', L(45)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', v('buona flessibilità', '', L(45)), ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', v('grana fine, arancio bruciato; finitura fine', '', L('44-45')), ND),
    riga('costo', v('caro tra i legni, per scarsità e crescita lenta', '', L(45)), ND)
  ],
  pro: [
    'È ideale per intaglio e tornitura {{c:lefteri:44}}.',
    'Si rifinisce bene {{c:lefteri:44}}.',
    'È flessibile {{c:lefteri:44}}.'
  ],
  contro: [
    'Va bene solo per piccoli oggetti {{c:lefteri:44}}.',
    'Cresce lentamente {{c:lefteri:44}}.'
  ],
  applicazioni: [
    'Peso, densità della grana e facilità d’intaglio lo portano verso piccoli prodotti: righe e strumenti di misura, scatoline, pezzi degli scacchi e strumenti musicali {{c:lefteri:45}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'intaglio' },
    { nome: 'tornitura' }
  ], fonte: '{{c:lefteri:44}} {{c:lefteri:45}}' },
  provenienza: [
    '**Provenienza.** Ha diverse origini, che ne cambiano il nome: iraniano, persiano, turco {{c:lefteri:45}}.',
    '**Costo.** La fonte non dà un prezzo al kg. I pettini costano per l’intaglio delicato e la bellezza storica; il materiale costa meno di tartaruga o avorio, usati per lo stesso scopo, ma tra i legni è caro, perché è sempre più scarso e cresce lentamente {{c:lefteri:45}}.',
    '**Sostenibilità.** Cresce lentamente, ma non compare nella lista CITES delle specie minacciate {{c:lefteri:44}}.'
  ],
  dubbi: ['Il Del Curto non nomina il bosso: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));

// ---------- BALSA ----------
scrivi(scheda({
  slug: 'balsa', nome: 'Balsa', sigla: '', nomeOriginale: 'Balsa (Ochroma pyramidale)',
  sintesi: 'Una latifoglia che si taglia col taglierino: leggerissima, galleggia, e ha il miglior rapporto resistenza-peso tra i legni {{c:lefteri:46}}.',
  inBreve: [
    'Una latifoglia che si taglia con un taglierino: per questo la balsa è il legno che dà più potere a chi la lavora ed è al centro dei giochi di milioni di bambini. La sua superficie bianca, polverosa, leggera e calda si incide con un’unghia; è il materiale migliore da lavorare con utensili semplici, più informale e accessibile di legni nobili come la {{l:quercia|quercia}} {{c:lefteri:46}}.',
    'Le proprietà del legno dipendono dal clima in cui cresce, un po’ come il vino. {{l:bambu|Bambù}} e balsa vengono da climi caldi, piovosi e ben drenati, dove gli alberi crescono in fretta: questa crescita rapida dà un legno leggerissimo, con il miglior rapporto resistenza-peso tra i legni, anche se due o tre altre piante classificate come legno, non usabili allo stesso modo, sono più leggere {{c:lefteri:46}}.',
    'Oggi quasi tutta la balsa commerciale viene dall’Ecuador. Il nome viene dallo spagnolo “zattera”, per il suo galleggiamento; in Ecuador si chiama anche Boya, cioè boa {{c:lefteri:46}}.'
  ],
  struttura: { titolo: 'Com’è fatta', paragrafi: [
    'È tenerissima e si taglia con semplici utensili da modellismo. La struttura aperta assorbe molto bene i mordenti, ma ne assorbe anche molti {{c:lefteri:46}}. Assorbe bene urti e vibrazioni, si incolla e si taglia facilmente e si curva male a vapore {{c:lefteri:47}}.',
    'Il nome “legno duro” indica la botanica, non la durezza: la balsa è una latifoglia, eppure è più tenera di alcune conifere come il {{l:tasso|tasso}} {{c:delcurto:227}}. La densità dei legni va dagli 0,2 g/cm³ della balsa a 1,3 g/cm³ del guaiaco, e più un legno è denso più è resistente e rigido {{c:delcurto:231}} {{c:delcurto:232}}.',
    'Si usa come anima leggera nei pannelli sandwich con pelli di compensato: furono impiegati per la prima volta in modo importante nel bombardiere leggero Mosquito della de Havilland, durante la seconda guerra mondiale {{c:delcurto:331}} {{c:delcurto:332}}.'
  ] },
  schemi: [ densLatifoglie('balsa') ],
  proprieta: [
    riga('densita', v('40', 'kg/m³', L(47)), v('0,2', 'g/cm³', D(231), 'circa')),
    riga('modulo', ND, ND),
    riga('resistenza', v('il miglior rapporto resistenza-peso tra i legni', '', L(46)), v('più tenera di alcuni legni dolci, come il tasso', '', D(227))),
    riga('allungamento', ND, ND),
    riga('tenacita', v('buon assorbimento di urti e vibrazioni', '', L(47)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('isolante termico, acustico e dalle vibrazioni', '', L(47)), ND),
    riga('durabilita', ND, ND),
    riga('ottiche', v('bianca e polverosa; molto porosa, assorbe i mordenti', '', L(46)), ND),
    riga('costo', v('relativamente economica', '', L(47)), ND)
  ],
  pro: [
    'Ha un ottimo rapporto resistenza-peso {{c:lefteri:46}}.',
    'Galleggia benissimo {{c:lefteri:46}}.',
    'Si lavora facilmente {{c:lefteri:46}}.',
    'Assorbe bene gli urti {{c:lefteri:46}}.',
    'È sostenibile {{c:lefteri:46}}.'
  ],
  contro: [
    'Si curva male a vapore {{c:lefteri:46}}.',
    'È molto porosa e assorbe molto mordente {{c:lefteri:46}}.'
  ],
  applicazioni: [
    'Oltre agli aeromodelli serve per motoscafi, isolamento da calore, suono e vibrazioni, galleggiamento di salvagenti e attrezzi per gli sport d’acqua, scenografie, tavole da surf e perfino come ossatura degli aerei nella seconda guerra mondiale {{c:lefteri:47}}.',
    'È tra gli esempi di solidi cellulari naturali, con {{l:sughero|sughero}}, spugne, corallo e pomice {{c:delcurto:306}}. Come anima dei pannelli sandwich ha densità molto inferiori a quelle delle pelli compatte {{c:delcurto:336}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'taglio con utensili semplici' },
    { nome: 'incollaggio', gemello: 'giunzioni-legno' },
    { nome: 'anima di pannelli sandwich', gemello: 'laminazione-compositi' }
  ], fonte: '{{c:lefteri:46}} {{c:lefteri:47}} {{c:delcurto:331}}' },
  provenienza: [
    '**Provenienza.** America centrale e meridionale, soprattutto Ecuador {{c:lefteri:47}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente economica {{c:lefteri:47}}.',
    '**Sostenibilità.** La leggerezza deriva dalla crescita veloce: arriva a 30 m in 10–15 anni ed è facile da raccogliere e trasportare. La balsa selvatica sta scomparendo, ma si coltiva con successo in piantagione {{c:lefteri:46}}.'
  ],
  conflitti: ['Balsa, densità: 40 kg/m³ (lefteri p. 47) | circa 0,2 g/cm³ (delcurto p. 231)'],
  dubbi: ['I due valori di densità differiscono di cinque volte: 40 kg/m³ (Lefteri) contro circa 200 kg/m³ (Del Curto). Sono riportati entrambi, senza farne la media.'],
  famiglia: famLatifoglie
}));

// ---------- HICKORY ----------
scrivi(scheda({
  slug: 'hickory', nome: 'Hickory', sigla: '', nomeOriginale: 'Hickory (Carya spp)',
  sintesi: 'Il legno “ad alte prestazioni”: assorbe gli urti senza rompersi né scheggiarsi, rigidissimo e resistente a flessione, per manici e bacchette {{c:lefteri:48}} {{c:lefteri:49}}.',
  inBreve: [
    'I materiali che promettono di migliorare le prestazioni moltiplicano i prodotti. Di solito non si pensa che il legno partecipi a queste storie come la {{l:fibra-carbonio|fibra di carbonio}} o l’{{l:allumina|allumina}}, ma tra i materiali naturali l’hickory è “il” legno delle prestazioni {{c:lefteri:48}}.',
    'Non è forte e affidabile come la {{l:quercia|quercia}}, ma “performante” come in una prestazione sportiva: assorbe gli urti senza rompersi e migliora il gesto di chi lo usa. Come molti materiali moderni, a distinguerlo è la combinazione di proprietà più che la venatura o il colore: la grana diritta gli fa assorbire urti ed energia, non si scheggia quando si flette ed è rigidissimo, qualità apprezzate nei manici dei martelli {{c:lefteri:48}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Ha densità piuttosto alta, 835 kg/m³, grana diritta e tessitura grossa; è difficile da lavorare, si curva molto bene a vapore, ha alta resistenza a flessione, alta rigidità e resistenza agli urti molto alta {{c:lefteri:49}}.',
    'Consuma in fretta gli utensili da taglio, che vanno tenuti affilati. Si curva facilmente a vapore, è difficile da incollare, ma si rifinisce e si tinge bene {{c:lefteri:48}}.'
  ] },
  schemi: [ densLatifoglie('hickory') ],
  proprieta: [
    riga('densita', v('835', 'kg/m³', L(49)), ND),
    riga('modulo', v('alta rigidità, tra le più alte dei legni', '', L(49)), ND),
    riga('resistenza', v('alta a flessione, tra le più alte dei legni', '', L(49)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('resistenza agli urti molto alta; non si scheggia', '', L('48-49')), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', v('chiaro; grana diritta, tessitura grossa', '', L('48-49')), ND),
    riga('costo', v('fascia media, simile all’acero tenero', '', L(49)), ND)
  ],
  pro: [
    'Resiste moltissimo agli urti {{c:lefteri:48}}.',
    'È forte e rigido {{c:lefteri:48}}.',
    'Non si scheggia {{c:lefteri:48}}.',
    'Si curva bene a vapore {{c:lefteri:48}}.',
    'È sostenibile {{c:lefteri:48}}.'
  ],
  contro: [
    'È difficile da lavorare con gli utensili {{c:lefteri:48}}.'
  ],
  applicazioni: [
    'Come il {{l:frassino|frassino}} si usa spesso per i manici, ma lo supera: ha una delle resistenze a flessione e delle rigidità più alte tra i legni. Serve per mazze da baseball, bastoni da hockey e da lacrosse, manici di martelli e asce, pioli delle scale e bacchette per batteria {{c:lefteri:49}}.',
    'Negli archi composti si mette talvolta sul dorso, che lavora a trazione, con il carpino sul ventre {{c:lefteri:22}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'curvatura a vapore', gemello: 'curvatura-vapore' },
    { nome: 'tornitura' },
    { nome: 'verniciatura e finitura', gemello: 'verniciatura-spruzzo' }
  ], fonte: '{{c:lefteri:48}}' },
  provenienza: [
    '**Provenienza.** La maggior parte dell’hickory commerciale viene dagli Stati Uniti orientali e dal Canada sud-orientale {{c:lefteri:49}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è di fascia media, paragonabile all’acero tenero {{c:lefteri:49}}.',
    '**Sostenibilità.** Non compare negli allegati CITES delle specie minacciate {{c:lefteri:48}}.'
  ],
  dubbi: ['Il Del Curto non nomina l’hickory: la sua colonna è n.d.'],
  famiglia: famLatifoglie
}));
