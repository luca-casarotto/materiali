// Gruppo 5c: granito, marmo, vetroceramica (Lefteri pp. 214–219).
'use strict';
const { scrivi, L, D, v, ND, riga, scheda, schemaShore } = require('./gruppo5-comuni');

// ---------- GRANITO ----------
scrivi(scheda({
  slug: 'granito', nome: 'Granito', sigla: '', nomeOriginale: 'Granite',
  sintesi: 'Una pietra robusta e durissima, a grana grossa, che si lucida fino a sembrare vetro e regge bene anche all’esterno {{c:lefteri:214}}.',
  inBreve: [
    'È definito da robustezza e durezza, qualità che merita. Non ha la grana fine del marmo: i grani grossi, a mosaico, mostrano i suoi ingredienti, mica (le parti lucenti), feldspato e quarzo {{c:lefteri:214}}.',
    'È una {{t:roccia ignea|roccia nata dalla solidificazione di magma o lava fusi}}, nata dal magma o dalla lava raffreddati lentamente sotto grande pressione {{c:lefteri:214}}.',
    'Ne esistono molti tipi, che si distinguono per il colore. Rispetto ad altre pietre, come il {{l:marmo|marmo}}, spicca per durezza, durata e resistenza agli agenti atmosferici: lucidato per far risaltare i cristalli, mantiene per anni una superficie simile al vetro anche all’esterno {{c:lefteri:214}}.'
  ],
  struttura: { titolo: 'Quanto è duro', paragrafi: [
    'Ha una densità simile a quella del marmo e del quarzo, ma è molto più duro del marmo: durezza Shore 85–100 contro 45–56. Anche la sua durezza all’abrasione è molto più alta, pur restando ben sotto quella del quarzo, ed è uno dei motivi del suo successo nei piani di cucina {{c:lefteri:214}}.'
  ] },
  schemi: [ schemaShore('granito') ],
  proprieta: [
    riga('densita', v('alta, simile a marmo e quarzo', '', L('214-215')), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('durezza Shore 85–100', '', L(214)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('alta resistenza a usura e abrasione; più durevole del marmo', '', L(215)), ND),
    riga('ottiche', v('si lucida fino a una finitura simile al vetro; ogni pezzo è unico', '', L(215)), ND),
    riga('costo', v('caro da estrarre e lavorare', '', L(214)), ND)
  ],
  pro: [
    'Resiste molto all’usura {{c:lefteri:214}}.',
    'Si lucida fino a una finitura vetrosa {{c:lefteri:214}}.',
    'Dura più del marmo {{c:lefteri:214}}.'
  ],
  contro: [
    'È caro da estrarre e lavorare {{c:lefteri:214}}.',
    'La produzione ha molti scarti {{c:lefteri:214}}.'
  ],
  applicazioni: [
    'Pavimenti, piani di cucina e lapidi; essendo piano e difficile da danneggiare, in meccanica serve come piano di riferimento per le misure. Si usa anche per dissuasori stradali e altri elementi architettonici {{c:lefteri:215}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'taglio a mano' },
    { nome: 'sabbiatura', gemello: 'sabbiatura' },
    { nome: 'taglio CNC', gemello: 'lavorazione-cnc' },
    { nome: 'taglio laser', gemello: 'taglio-laser' },
    { nome: 'taglio a getto d’acqua', gemello: 'taglio-getto-acqua' }
  ], fonte: '{{c:lefteri:214}}' },
  provenienza: [
    '**Provenienza.** Si estrae in vari paesi, tra cui Regno Unito, parte della Scandinavia, Sudafrica e Brasile {{c:lefteri:215}}.',
    '**Costo.** La fonte non dà un prezzo al kg. Essendo così duro, nella produzione si scarta molto e se ne vende solo una piccola parte: estrarlo e lavorarlo costa caro {{c:lefteri:214}}.',
    '**Sostenibilità.** È una risorsa non rinnovabile, e le cave a cielo aperto possono inquinare aria, suolo e acqua. Si cerca di ridurre gli scarti in cava e in lavorazione, e sempre più aziende offrono il riciclo {{c:lefteri:214}}.'
  ],
  dubbi: ['Il Del Curto non tratta il granito: la parola compare solo a p. 189 nel nome di un pigmento («granito di cromo»). La sua colonna è n.d.'],
  famiglia: 'Pietra naturale, che qui sta tra i ceramici tradizionali {{c:lefteri:214}}.'
}));

// ---------- MARMO ----------
scrivi(scheda({
  slug: 'marmo', nome: 'Marmo', sigla: '', nomeOriginale: 'Marble',
  sintesi: 'La pietra del lusso e della scultura: a grana finissima, si scolpisce bene, ma è più tenera e meno resistente del granito {{c:lefteri:216}}.',
  inBreve: [
    'Da millenni è un materiale nobile, diffuso nella scultura e nell’architettura {{c:lefteri:216}}.',
    'Le rocce si dividono in tre grandi famiglie: ignee, nate dal magma o dalla lava; sedimentarie, fatte di frammenti erosi e cementati in migliaia di anni; e {{t:metamorfiche|rocce trasformate in un altro tipo di roccia nel corso di tempi lunghissimi}}, trasformate da un tipo all’altro in tempi lunghissimi. Il marmo è metamorfico: nasce dal calcare, cioè carbonato di calcio {{c:lefteri:216}}.',
    'Può essere riccamente venato o di un bianco freddo e opaco che, in lastre sottili, diventa traslucido. Le venature continuano in tutto lo spessore, e lastre vicine si accostano a specchio per far combaciare il disegno, un effetto molto usato in architettura {{c:lefteri:216}}.'
  ],
  struttura: { titolo: 'Perché si scolpisce bene', paragrafi: [
    'La sua struttura cristallina è fine, molto diversa dai grani grossi del {{l:granito|granito}}: è questo che lo rende adatto all’intaglio e così amato dagli scultori {{c:lefteri:216}}.',
    'È denso e abbastanza duro, ma non resiste all’abrasione quanto il granito e non ne ha la durezza: per una pietra è piuttosto tenero, un’altra ragione per cui si scolpisce così bene {{c:lefteri:216}}. Ha durezza Shore 45–56 {{c:lefteri:214}}.'
  ] },
  schemi: [ schemaShore('marmo') ],
  proprieta: [
    riga('densita', v('alta; poroso', '', L(216)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('durezza Shore 45–56', '', L(214)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('bassa resistenza a usura e agenti chimici; meno durevole del granito; sbiadisce con gli agenti atmosferici', '', L(216)), ND),
    riga('ottiche', v('si lucida fino a una finitura vetrosa; traslucido in lastre sottili', '', L(216)), ND),
    riga('costo', v('caro da estrarre', '', L(217)), ND)
  ],
  pro: [
    'È denso e duro {{c:lefteri:216}}.',
    'Evoca il lusso {{c:lefteri:216}}.',
    'Si scolpisce molto bene {{c:lefteri:216}}.'
  ],
  contro: [
    'È caro da estrarre e lavorare, con molti scarti {{c:lefteri:216}}.',
    'Resiste poco all’usura e agli agenti chimici {{c:lefteri:216}}.'
  ],
  applicazioni: [
    'Il Marble Arch di Londra è in marmo di Carrara, un marmo bianco che prende il nome dalla zona di estrazione. Si usa anche per sculture, lapidi, benché sia meno resistente del granito, ed elementi architettonici {{c:lefteri:217}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'taglio a mano' },
    { nome: 'sabbiatura', gemello: 'sabbiatura' },
    { nome: 'taglio CNC', gemello: 'lavorazione-cnc' },
    { nome: 'taglio laser', gemello: 'taglio-laser' },
    { nome: 'taglio a getto d’acqua', gemello: 'taglio-getto-acqua' }
  ], fonte: '{{c:lefteri:216}}' },
  provenienza: [
    '**Provenienza.** Nel Regno Unito ci sono diverse cave, ma il marmo arriva anche da Italia, Grecia, Portogallo e Scandinavia {{c:lefteri:217}}.',
    '**Costo.** La fonte non dà un prezzo al kg. Come per le altre pietre, la durezza e l’estrazione producono molti scarti e solo una piccola parte si vende: estrarlo costa caro {{c:lefteri:217}}.',
    '**Sostenibilità.** Estrazione e trasporto lasciano una forte impronta di carbonio e danneggiano l’ambiente {{c:lefteri:216}}.'
  ],
  dubbi: ['Il Del Curto nomina il marmo solo come esempio (p. 79, un blocco che si deforma in modo impercettibile; p. 337, una didascalia): la sua colonna è n.d.'],
  famiglia: 'Pietra naturale, roccia metamorfica, che qui sta tra i ceramici tradizionali {{c:lefteri:216}}.'
}));

// ---------- VETROCERAMICA ----------
scrivi(scheda({
  slug: 'vetroceramica', nome: 'Vetroceramica', sigla: '', nomeOriginale: 'Glass Ceramics (aka Vitro Ceramics)',
  sintesi: 'Un “super materiale” che unisce vetro e ceramica: sopporta gli sbalzi di temperatura, gli urti e i graffi, e quasi non si dilata con il calore {{c:lefteri:218}}.',
  inBreve: [
    'Come si trasforma un materiale in un’esperienza per chi lo usa? La vetroceramica è un buon esempio. La prima metà del Novecento è stata una nuova età dei materiali, non solo per i tanti arrivati allora, ma perché il futuro si raccontava attraverso le loro promesse {{c:lefteri:218}}.',
    'Uno dei successi di quel periodo fu proprio la vetroceramica, che univa le proprietà del vetro e della ceramica e soprattutto resisteva agli shock termici. Rispetto al vetro comune resiste anche molto meglio a urti e graffi {{c:lefteri:218}}.',
    'Negli anni Cinquanta voleva dire teglie da passare dal congelatore al forno caldo, una “comodità” perfetta per la pubblicità. Poi è diventata il piano liscio dei fornelli, al posto delle pesanti piastre di ghisa: una superficie facile da pulire {{c:lefteri:218}}.'
  ],
  struttura: { titolo: 'Rispetto al vetro comune', paragrafi: [
    'Quasi non si dilata con il calore e sopporta temperature estreme; può essere traslucida od opaca {{c:lefteri:219}}.',
    'Il {{l:vetro-sodocalcico|vetro sodico-calcico}} comune, invece, rammollisce a bassa temperatura, che ne limita l’uso sopra i 300 °C, e ha un alto coefficiente di dilatazione termica, che lo rende poco resistente agli sbalzi di temperatura {{c:delcurto:195}}.'
  ] },
  schemi: [
    { id: 'dueGruppi', titolo: 'Vetro comune e vetroceramica',
      didascalia: 'Il primo riquadro riassume il vetro sodico-calcico {{c:delcurto:195}}, il secondo la vetroceramica {{c:lefteri:218-219}}.',
      gruppi: [
        { titolo: 'Vetro sodico-calcico', voci: ['costa poco, si lavora bene', 'rammollisce presto: oltre 300 °C no', 'alto coefficiente di dilatazione', 'resiste poco agli sbalzi termici'] },
        { titolo: 'Vetroceramica', evidenzia: true, voci: ['relativamente cara', 'resiste al calore estremo', 'dilatazione termica quasi nulla', 'resiste agli shock termici', 'resiste a urti e graffi'] }
      ] }
  ],
  proprieta: [
    riga('densita', v('non porosa', '', L(219)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('alta resistenza agli urti', '', L(219)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('alta resistenza agli urti', '', L(219)), ND),
    riga('tmax', v('resistenza al calore estrema', '', L(219)), ND),
    riga('conducibilita-termica', v('dilatazione termica quasi nulla; alta resistenza agli shock termici', '', L(219)), ND),
    riga('durabilita', v('resiste ai graffi', '', L(218)), ND),
    riga('ottiche', v('traslucida od opaca', '', L(219)), ND),
    riga('costo', v('relativamente cara', '', L(219)), ND)
  ],
  pro: [
    'Si lavora in molti modi {{c:lefteri:218}}.',
    'Resiste molto agli shock termici {{c:lefteri:218}}.',
    'Resiste molto agli urti {{c:lefteri:218}}.',
    'Resiste ai graffi {{c:lefteri:218}}.'
  ],
  contro: [
    'Costa relativamente molto {{c:lefteri:218}}.',
    'Alcune vetroceramiche si producono con metalli pesanti, con problemi per l’ambiente {{c:lefteri:218}}.'
  ],
  applicazioni: [
    'Secondo Corning nasce dalle ogive dei missili, che dovevano reggere alte temperature: un ricercatore ne portò un campione a casa e la moglie scoprì che andava benissimo anche per cucinare. Oltre a pentole e piani cottura, serve per gli sportelli di stufe a gas e a carbone e come supporto degli specchi dei telescopi, sfruttando la sua bassa dilatazione termica {{c:lefteri:218}}.',
    'Tra i marchi principali c’è Ceran® di Schott, uno dei più diffusi per i piani cottura: la superficie non porosa è proposta anche come barbecue da interno, su cui cuocere direttamente {{c:lefteri:219}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'pressatura' },
    { nome: 'soffiatura', gemello: 'soffiatura-vetro' },
    { nome: 'laminazione' },
    { nome: 'colata' },
    { nome: 'ceramizzazione' }
  ], fonte: '{{c:lefteri:218}}' },
  provenienza: [
    '**Provenienza.** I grandi produttori di vetro, come Corning, Schott e Saint-Gobain, producono varie vetroceramiche {{c:lefteri:219}}.',
    '**Costo.** La fonte non dà un prezzo al kg: è relativamente cara {{c:lefteri:219}}.',
    '**Sostenibilità.** Alcune vetroceramiche si producono usando metalli pesanti {{c:lefteri:219}}.'
  ],
  dubbi: ['Il Del Curto non tratta la vetroceramica: la sua colonna è n.d. Nello schema il confronto con il vetro sodico-calcico usa il Del Curto p. 195 (§9.4), non le pagine escluse del §9.5.'],
  famiglia: 'Tra vetro e ceramica; nella classificazione per provenienza sta tra i ceramici tradizionali {{c:lefteri:218}}.'
}));
