// Genera i JSON del gruppo 3: 17 schede (8 polimeri di largo consumo, 4 metalli ferrosi, 5 vetri).
// Uso: node strumenti/genera-gruppo3.js dati [slug…]
'use strict';
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const SOLO = process.argv.slice(3);
const scrivi = d => { if (!SOLO.length || SOLO.includes(d.slug)) fs.writeFileSync(path.join(OUT, d.slug + '.json'), JSON.stringify(d, null, 1) + '\n'); };
const L = p => ({ libro: 'lefteri', pagina: p });
const D = p => ({ libro: 'delcurto', pagina: p });
const v = (val, u, fonte, extra = {}) => Object.assign({ v: val }, u ? { u } : {}, fonte ? { fonte } : {}, extra);
const ND = { v: 'n.d.' };
const riga = (id, lefteri, delcurto, perIlProgetto) => Object.assign({ id, lefteri, delcurto }, perIlProgetto ? { perIlProgetto } : {});
const voce = (nome, valore, extra = {}) => Object.assign({ nome, valore }, extra);
const scheda = d => Object.assign({ tipo: 'scheda' }, d);

// ======================================================================
// POLIMERI DI LARGO CONSUMO
// ======================================================================

// ---------- PE ----------
scrivi(scheda({
  slug: 'pe', nome: 'Polietilene', sigla: 'PE', nomeOriginale: 'PE (Polyethylene)', gruppoRighe: 'polimeri',
  sintesi: 'La famiglia di plastiche più usata al mondo: economica, tenace, resistente agli agenti chimici e facile da lavorare {{c:lefteri:144}}.',
  inBreve: [
    'Sotto il nome polietilene stanno molte varietà: alcune morbide e cerose, altre rigide; alcune molto resistenti agli urti, altre che si rompono facilmente. Per il progetto contano soprattutto la buona resistenza agli agenti chimici, la tenacità, il basso attrito, il poco assorbimento d’acqua, il prezzo basso e la facilità di lavorazione {{c:lefteri:144}}.',
    'Sono queste qualità ad averne fatto il materiale di oggetti diventati icone, dai contenitori per alimenti con coperchio a tenuta d’aria al cerchio da far ruotare in vita e al disco da lanciare {{c:lefteri:144}}.',
    'È un polimero semicristallino dal costo basso, uno dei polimeri di massa insieme a {{l:pvc|PVC}}, {{l:ps|PS}} e {{l:pp|PP}}. Si distingue per l’ottima resistenza agli agenti chimici e per il comportamento tenace, ma si degrada se esposto a lungo ai raggi ultravioletti {{c:delcurto:285}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'I tipi di polietilene si differenziano per quanto è lineare la catena e per la sua lunghezza. Una catena lineare cristallizza di più, e più il polimero è cristallino più è denso; una catena più lunga rende il fuso più viscoso {{c:delcurto:285}}.',
    'Per questo i tipi si distinguono soprattutto per la densità. L’HDPE, ad alta densità, ha catene molto lineari, è cristallino fino all’80% e fonde a 135 °C; l’LDPE, a bassa densità, ha catene ramificate, non supera il 40% di cristallinità e fonde a 110 °C {{c:delcurto:285-286}}. In mezzo stanno l’MDPE, a media densità, e l’LLDPE, lineare a bassa densità con molte ramificazioni corte; l’UHMWPE, con catene lunghissime, resiste molto all’abrasione ma si lavora solo per sinterizzazione {{c:delcurto:286}}.',
    'Densità e {{t:indice di fluidità (MFI)|quantità di polimero fuso che esce da un capillare in 10 minuti, a temperatura e pressione stabilite: più è alto, più il fuso è fluido}} servono a scegliere il tipo giusto {{c:delcurto:285}}. Il comportamento meccanico dipende dalla densità; la tecnologia dipende dall’indice di fluidità: lo stampaggio a iniezione vuole un fuso fluido, cioè un MFI alto, l’estrusione un fuso più viscoso, cioè un MFI basso {{c:delcurto:286-287}}.'
  ] },
  schemi: [
    { id: 'scalaTemperature', titolo: 'Il PE sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg e Tm {{c:delcurto:285}}, massima temperatura d’impiego {{c:delcurto:297}}, temperatura di rammollimento {{c:lefteri:150}}. Dove la fonte dà un intervallo il punto è sul valore più basso. La Tm va da 110 °C per l’LDPE a 135 °C per l’HDPE {{c:delcurto:285-286}}.' }
  ],
  proprieta: [
    riga('densita', v('maggiore di quella del PP', '', L(150)),
      [v('0,915–0,960', 'g/cm³', D(285), { nota: 'cresce con la cristallinità' }), v('0,9', 'kg/dm³', D(30))],
      'Sempre sotto 1 g/cm³: pesa meno di un pari volume d’acqua {{c:delcurto:285}} {{c:delcurto:30}}.'),
    riga('modulo', ND, v('0,2–1,4', 'GPa', D(297)),
      'L’intervallo è ampio perché la rigidità a temperatura ambiente dipende dal grado di cristallinità {{c:delcurto:287}}.'),
    riga('resistenza', ND, v('8–25', 'MPa', D(297)),
      'Più il PE è cristallino, più è resistente ma meno si allunga prima di rompersi {{c:delcurto:287}}.'),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenace ed elastico', '', L('144-145')), v('comportamento tenace', '', D(285)),
      'Per questo si usa per giocattoli e oggetti che devono sopportare urti {{c:lefteri:144}}.'),
    riga('tmax', ND, v('90–115', '°C', D(297))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('non biodegradabile', '', L(144)), ND),
    riga('ottiche', v('superficie cerosa', '', L(145)), v('in genere opaco o traslucido, perché semicristallino', '', D(48))),
    riga('costo', v('l’HDPE per stampaggio rotazionale costa poco più del PET per bottiglie', '', L(145)),
      [v('1,30', '€/kg', D('285,297')), v('1,10', '€/kg', D(32))],
      'È tra le plastiche più economiche {{c:lefteri:144}} {{c:delcurto:285}}.'),
    riga('tg', ND, v('circa −100', '°C', D(285)),
      'La Tg è molto sotto la temperatura ambiente: a temperatura ambiente la parte amorfa è gommosa e la rigidità dipende dai cristalli {{c:delcurto:279-280}} {{c:delcurto:287}}.'),
    riga('tm', ND, v('110–135', '°C', D(285), { nota: '110 °C l’LDPE, 135 °C l’HDPE' })),
    riga('rammollimento', v('100', '°C', L(150), { nota: 'contro 160 °C del PP' }), ND),
    riga('resistenza-chimica', v('ottima', '', L(145)), v('ottima', '', D('285,297')),
      'È il materiale dei flaconi per l’olio motore e dei fusti per prodotti chimici {{c:lefteri:144-145}}.'),
    riga('resistenza-uv', ND, v('scarsa', '', D(297), { nota: 'si degrada con l’esposizione prolungata' })),
  ],
  pro: [
    'Costa poco ed è facile da lavorare {{c:lefteri:144}}.',
    'È versatile e tenace {{c:lefteri:144}}.',
    'Resiste molto bene agli agenti chimici {{c:lefteri:145}} {{c:delcurto:285}}.',
    'Ha basso attrito e assorbe poca acqua {{c:lefteri:144}}.',
    'È tra le plastiche più riciclate {{c:lefteri:144}}.'
  ],
  contro: [
    'Non è biodegradabile {{c:lefteri:144}}.',
    'Si degrada con l’esposizione prolungata ai raggi UV {{c:delcurto:285}}.'
  ],
  applicazioni: [
    'In HDPE si fanno grandi giocattoli, fusti per prodotti chimici, casalinghi, serbatoi per il carburante delle auto, arredi e contenitori per alimenti; il PE è anche l’isolante dei cavi e il materiale dei sacchetti {{c:lefteri:145}}.',
    'Ogni tipo ha i suoi impieghi, legati a densità e indice di fluidità: film, tubi e lastre, corpi cavi soffiati, pezzi stampati a iniezione o per stampaggio rotazionale {{c:delcurto:286}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio rotazionale', gemello: 'stampaggio-rotazionale' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' }
  ], fonte: '{{c:lefteri:144}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque, da molti produttori in tutto il mondo {{c:lefteri:145}}.',
    '**Costo.** Circa 1,30 €/kg {{c:delcurto:285}}; in un altro punto della stessa fonte 1,10 €/kg {{c:delcurto:32}}. L’HDPE per stampaggio rotazionale costa poco più del {{l:pet|PET}} per bottiglie {{c:lefteri:145}}.',
    '**Sostenibilità.** È una delle plastiche più riciclate. Come tutti i termoplastici si può rifondere, ma bisogna poter separare i materiali: nel simbolo di riciclo l’HDPE porta il numero 2 e l’LDPE il 4 {{c:lefteri:144}}.'
  ],
  dubbi: [],
  famiglia: 'Polimeri semicristallini, uno dei polimeri «di massa» {{c:delcurto:285}}.'
}));

// ======================================================================
// METALLI FERROSI
// ======================================================================

// ---------- ACCIAIO ----------
scrivi(scheda({
  slug: 'acciaio', nome: 'Acciaio', sigla: '', nomeOriginale: 'Steel',
  sintesi: 'Forse il materiale più importante al mondo: un buon compromesso tra resistenza, facilità di formatura e prezzo molto basso {{c:lefteri:200}}.',
  inBreve: [
    'L’acciaio si ottiene legando il ferro con piccole quantità di carbonio. Più che un materiale unico conviene pensarlo come una materia prima da cui nasce una lunga serie di varianti, ciascuna con le sue sfumature {{c:lefteri:200}}.',
    'Si divide in due grandi gruppi, gli acciai al carbonio e gli acciai legati. Meno carbonio c’è, più l’acciaio è dolce e tenace; più carbonio c’è, più è duro {{c:lefteri:200}}.',
    'Se ne producono circa 700 milioni di tonnellate l’anno e si usa in tutti i campi, dalle costruzioni civili alla meccanica, dall’industria chimica a quella alimentare: per questo esiste un grandissimo numero di tipi diversi {{c:delcurto:122}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Gli acciai sono leghe di ferro e carbonio. Il limite con le ghise non è lo stesso nelle due fonti: sotto il 2,06% di carbonio la lega è un acciaio {{cv:delcurto:121}}, mentre secondo l’altra fonte il metallo diventa ghisa intorno al 4% di carbonio {{cv:lefteri:200}}. Nella pratica il carbonio non supera quasi mai l’1,2% e di solito sta tra lo 0,06 e lo 0,4% {{c:delcurto:122}}.',
    'Oltre al carbonio un acciaio contiene sempre altri elementi: alcuni aggiunti per il processo produttivo, come manganese e silicio; altri presenti come impurezze, come zolfo e fosforo; altri aggiunti per migliorare proprietà precise, come {{l:cromo|cromo}}, {{l:nichel|nichel}} e {{l:molibdeno|molibdeno}} {{c:delcurto:122}}. Il nichel aumenta la tenacità, il cobalto la durezza alle alte temperature, il piombo la lavorabilità alle macchine utensili {{c:lefteri:200}} {{c:delcurto:124}}.',
    'Gli acciai si identificano con un codice di quattro cifre {{c:lefteri:200}}. Nel sistema SAE-AISI le prime due cifre indicano i principali elementi di lega, le ultime due il contenuto di carbonio in centesimi di punto percentuale {{c:delcurto:122}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Limite elastico tipico di alcune classi di acciaio', unita: 'MPa',
      didascalia: 'In evidenza gli acciai da costruzione di uso generale, circa l’80% dell’acciaio prodotto {{c:delcurto:123-124}}; per confronto alcuni acciai inossidabili {{c:delcurto:127}}. Dove la fonte dà un intervallo o un valore massimo la barra arriva al valore più alto.',
      voci: [
        voce('Acciai di base', v('300', 'MPa', D(123)), { evidenzia: true }),
        voce('Acciai di qualità', v('450', 'MPa', D(124)), { evidenzia: true }),
        voce('Inox austenitici', v('circa 200', 'MPa', D(127))),
        voce('Austenitici incruditi', v('fino a 800–1000', 'MPa', D(127)), { numero: 1000 }),
        voce('Inox ferritico AISI 430', v('300', 'MPa', D(127))),
        voce('Inox martensitico AISI 410', v('fino a 1000', 'MPa', D(127)), { numero: 1000 })
      ] }
  ],
  proprieta: [
    riga('densita', v('elevata: è un materiale pesante', '', L(201)), v('7,87', 'g/cm³', D(121), { nota: 'vicina a quella del ferro' })),
    riga('modulo', ND, v('200', 'GPa', D(121), { nota: 'valore indicativo per il ferro commercialmente puro o in lega commerciale' })),
    riga('resistenza', v('molto resistente', '', L(200)), v('300–450', 'MPa', D('123-124'), { nota: 'limite elastico tipico: 300 negli acciai di base, 450 in quelli di qualità' }),
      'Aggiungere carbonio aumenta soprattutto la resistenza {{c:delcurto:124}}; anche la deformazione a freddo la aumenta, ma riduce la duttilità {{c:lefteri:200}}.'),
    riga('allungamento', v('diminuisce con la lavorazione a freddo', '', L(200)), ND),
    riga('tenacita', v('tenace, tanto più quanto meno carbonio contiene', '', L('200-201')), v('migliorata dal nichel', '', D(124)),
      'Negli acciai speciali da costruzione, tempra e rinvenimento danno il miglior compromesso tra resistenza e tenacità {{c:delcurto:124}}.'),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('scarsa resistenza alla corrosione', '', L('200-201')), v('gli acciai Cor-Ten resistono alla corrosione atmosferica', '', D(124)),
      'Un acciaio comune va protetto: vedi la pagina {{l:corrosione|La corrosione}} {{c:lefteri:200}}.'),
    riga('ottiche', ND, ND),
    riga('costo', v('0,40–0,60', '£/kg', L(201)), ND, 'È tra i metalli meno costosi {{c:lefteri:200-201}}.'),
  ],
  pro: [
    'È molto resistente e tenace {{c:lefteri:200}}.',
    'Si lavora in molti modi {{c:lefteri:200}}.',
    'Costa poco {{c:lefteri:200-201}}.',
    'Si ricicla con un consumo di energia relativamente basso {{c:lefteri:200-201}}.'
  ],
  contro: [
    'Resiste poco alla corrosione {{c:lefteri:200}}.',
    'È pesante {{c:lefteri:201}}.',
    'Per formarlo serve più energia termica che per le plastiche {{c:lefteri:200}}.'
  ],
  applicazioni: [
    'L’acciaio dolce si usa negli elementi strutturali degli edifici, come le travi a doppio T, e per le armature; l’acciaio a medio carbonio nell’industria pesante, per esempio per i binari; quelli ad alto carbonio negli utensili da taglio, come scalpelli e punte da trapano, ma anche nelle corde per violino e per pianoforte {{c:lefteri:201}}.',
    'Gli acciai da costruzione sono ottimizzati per l’uso a cui sono destinati: costruzioni meccaniche, tondino per il {{l:cemento|cemento}} armato, lamiere da imbutire e stampare {{c:delcurto:123}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'ricottura' },
    { nome: 'fusione' },
    { nome: 'lavorazione alle macchine utensili', gemello: 'lavorazione-cnc' },
    { nome: 'laminazione' },
    { nome: 'estrusione' },
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' }
  ], fonte: '{{c:lefteri:200}}' },
  provenienza: [
    '**Provenienza.** Le quantità non coincidono nelle due fonti. Secondo lo US Geological Survey, nel 2011 il consumo mondiale di acciaio era previsto in 1398 milioni di tonnellate, e la Cina produceva quasi metà del ferro del mondo {{cv:lefteri:201}}. Per l’altra fonte la produzione annua di acciaio è stimata in circa 700 milioni di tonnellate {{cv:delcurto:122}}.',
    '**Costo.** 0,52–0,78 €/kg {{c:lefteri:201}}.',
    '**Sostenibilità.** Per formarlo serve più energia termica che per le plastiche, ma è disponibile ovunque e si ricicla con un consumo di energia relativamente basso {{c:lefteri:200}}.'
  ],
  conflitti: ['quantità di acciaio: consumo mondiale previsto nel 2011 1398 milioni di t (lefteri p. 201) | produzione annua circa 700 milioni di t (delcurto p. 122)', 'limite di carbonio tra acciaio e ghisa: 2,06% (delcurto p. 121) | circa 4% (lefteri p. 200); per la stessa fonte p. 128 le ghise hanno tra il 2,06 e il 4% di carbonio'],
  dubbi: [],
  famiglia: 'Metalli ferrosi: leghe di ferro e carbonio {{c:delcurto:121}}.'
}));

// ======================================================================
// VETRI
// ======================================================================

// ---------- VETRO SODICO-CALCICO ----------
scrivi(scheda({
  slug: 'vetro-sodocalcico', nome: 'Vetro sodico-calcico', sigla: '', nomeOriginale: 'Soda-lime Glass',
  sintesi: 'Il vetro di tutti i giorni: duro, trasparente, chimicamente inerte e molto economico, ma fragile e poco resistente agli sbalzi di temperatura {{c:lefteri:232-233}}.',
  inBreve: [
    'È uno dei vetri più usati, il «cavallo da tiro» della famiglia, scelto per durezza, trasparenza e inerzia chimica {{c:lefteri:232}}. Si trova ovunque, dai vetri delle finestre alle bottiglie del latte {{c:lefteri:233}}.',
    'Il vetro è anche la base di molte tecnologie: gli schermi dei telefoni e dei computer, le fibre ottiche che trasportano dati, i vetri autopulenti. Unito ad altri materiali, come le plastiche, può bloccare i raggi UV, diventare antiproiettile o infrangibile, o rinforzare le plastiche sotto forma di fibre {{c:lefteri:232}}.',
    'I vetri sodico-calcici contengono molti modificatori, che li rendono facili da lavorare. I loro limiti sono la temperatura di rammollimento bassa, che ne impedisce in pratica l’uso sopra i 300 °C, e l’alta dilatazione termica, che li rende poco resistenti agli sbalzi di temperatura {{c:delcurto:195}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il vetro è un materiale {{l:struttura-legami|amorfo}}, ottenuto raffreddando una massa fusa abbastanza in fretta da non lasciare agli atomi il tempo di ordinarsi in un reticolo cristallino {{c:delcurto:192}}. Alla {{l:silice|silice}}, che forma il vetro, si aggiungono {{t:modificatori|ossidi, detti anche fondenti, aggiunti alla silice per abbassare la temperatura di rammollimento}} come gli ossidi di sodio e di calcio {{c:delcurto:194}}.',
    'La composizione non è la stessa nelle due fonti. Per una la silice, sotto forma di sabbia, è la parte maggiore, con ossido di sodio al 12–16%, ossido di calcio al 5–11%, ossido di magnesio all’1–3% e ossido di alluminio all’1–3% {{cv:lefteri:232}}. Per l’altra la silice è al 65–73%, l’ossido di sodio all’8–16%, l’ossido di calcio al 5–18% e l’ossido di alluminio all’1–8% {{cv:delcurto:195}}.',
    'La soda abbassa la temperatura di fusione; la tinta verdina di molti vetri comuni viene da impurezze di ferro, mentre una piccola aggiunta di bario rende il vetro più brillante {{c:lefteri:232}}. Fonde a 1500 °C {{c:lefteri:233}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Resistenza agli shock termici di tre vetri', unita: '°C',
      didascalia: 'Sbalzo di temperatura che i tre vetri sopportano {{c:delcurto:203}}: il sodico-calcico è il meno resistente, per via dell’alta dilatazione termica {{c:delcurto:195}}.',
      voci: [
        voce('Sodico-calcico', v('50', '°C', D(203)), { evidenzia: true }),
        voce('Borosilicato', v('150', '°C', D(203))),
        voce('Di silice', v('1000', '°C', D(203)))
      ] }
  ],
  proprieta: [
    riga('densita', ND, v('maggiore di quella del vetro di silice', '', D(201), { nota: 'gli ossidi di sodio e calcio riempiono i vuoti tra gli atomi' })),
    riga('modulo', ND, v('60–90', 'GPa', D(201), { nota: 'per i vetri in genere: dipende poco dalla composizione' })),
    riga('resistenza', ND, v('14–175', 'MPa', D(201), { nota: 'a trazione, per la maggior parte dei prodotti commerciali in vetro' }),
      'Pesano i piccoli difetti della superficie: vicino a questi microintagli lo sforzo può essere da 100 a 1000 volte quello applicato {{c:delcurto:201}}.'),
    riga('allungamento', ND, v('solido quasi perfettamente elastico', '', D(201))),
    riga('tenacita', v('fragile', '', L('232-233')), v('fragile', '', D(192)),
      'Per ridurre il rischio si usano i vetri di sicurezza, armati, temprati o stratificati, che si rompono in modo meno pericoloso {{c:delcurto:202}}.'),
    riga('tmax', ND, v('in pratica non oltre 300', '°C', D(195))),
    riga('conducibilita-termica', ND, v('1', 'W/m °C', D(203), { nota: 'a 0 °C' })),
    riga('durabilita', v('buona resistenza agli agenti atmosferici e chimici', '', L(233)), v('ottima resistenza agli acidi, tranne l’acido fluoridrico; alcuni vetri sono attaccati dalle soluzioni alcaline', '', D(203), { nota: 'per i vetri in genere' })),
    riga('ottiche', v('trasparente, spesso con una tinta verdina', '', L(232)), v('indice di rifrazione circa 1,51', '', D(205), { nota: 'per i vetri comuni' })),
    riga('costo', v('molto economico', '', L(232)), v('basso costo', '', D(195))),
  ],
  pro: [
    'Si lavora in moltissimi modi {{c:lefteri:232}} {{c:delcurto:195}}.',
    'Costa poco ed è disponibile ovunque {{c:lefteri:232-233}}.',
    'Resiste bene agli agenti chimici e atmosferici {{c:lefteri:232-233}}.',
    'Si ricicla {{c:lefteri:232-233}}.'
  ],
  contro: [
    'È fragile {{c:lefteri:232}}.',
    'Resiste poco agli sbalzi di temperatura {{c:lefteri:232-233}} {{c:delcurto:195}}.',
    'In pratica non si usa sopra i 300 °C {{c:delcurto:195}}.'
  ],
  applicazioni: [
    'È difficile fare un elenco: si usa in tutto, dalle lastre per finestre alle bottiglie del latte {{c:lefteri:233}}. Ne derivano il vetro float in lastre e il vetro di Boemia, ricco di calce e silice, limpido e brillante quasi come il {{l:vetro-piombo|vetro al piombo}} {{c:lefteri:233}}.',
    'Le applicazioni principali sono l’edilizia, con le finestre, i trasporti, le bottiglie e i bulbi delle lampadine {{c:delcurto:195}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'soffiatura a mano libera o in stampo', gemello: 'soffiatura-vetro' },
    { nome: 'estrusione' },
    { nome: 'colata' },
    { nome: 'taglio e incisione a freddo', gemello: 'taglio-vetro' },
    { nome: 'filatura in fibre' },
    { nome: 'vetro float' }
  ], fonte: '{{c:lefteri:232}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque {{c:lefteri:233}}.',
    '**Costo.** È molto economico {{c:lefteri:232}}; basso costo {{c:delcurto:195}}.',
    '**Sostenibilità.** Si ricicla. Secondo l’associazione dei produttori britannici di vetro, l’energia risparmiata riciclando una sola bottiglia basta a tenere accesa una lampadina da 100 watt per quasi un’ora {{c:lefteri:232}}.'
  ],
  conflitti: ['composizione: Na2O 12–16%, CaO 5–11%, MgO 1–3%, Al2O3 1–3% (lefteri p. 232) | SiO2 65–73%, Na2O 8–16%, CaO 5–18%, Al2O3 1–8% (delcurto p. 195, Tab. 9.1)'],
  dubbi: ['Il Lefteri (p. 233) scrive «Melts at 1500ºC (273ºF)»: la conversione in °F è sbagliata; nella scheda si riporta solo il valore in °C.'],
  famiglia: 'Ceramici, famiglia dei vetri: materiali amorfi a base di silice {{c:delcurto:4}} {{c:delcurto:192}} {{c:delcurto:194}}.'
}));

// ======================================================================
// POLIMERI (seconda parte)
// ======================================================================
const ND5 = ['tg', 'tm', 'rammollimento', 'resistenza-chimica', 'resistenza-uv'];
const costoLefteri = (nome, val, pag, evid) => voce(nome, v(val, '£/kg', L(pag)), evid ? { evidenzia: true } : {});
const vociCosti = ev => [
  costoLefteri('EPS', '1,30', 143, ev === 'eps'),
  costoLefteri('PET', '1,30', 147, ev === 'pet'),
  costoLefteri('PMMA', '2,55', 149, ev === 'pmma'),
  costoLefteri('PP', '1,55', 151, ev === 'pp'),
  costoLefteri('PUR (TPU)', '2,55', 153, ev === 'pur'),
  costoLefteri('PVA', '0,75', 155, ev === 'pva'),
  costoLefteri('PVC', '0,65', 157, ev === 'pvc')
];

// ---------- EPP ----------
scrivi(scheda({
  slug: 'epp', nome: 'Polipropilene espanso', sigla: 'EPP', nomeOriginale: 'EPP (Expanded Polypropylene Foam)', gruppoRighe: 'polimeri',
  sintesi: 'Una schiuma leggera ma compatta, nota soprattutto come imballaggio, che ha usi molto più duraturi: caschi, protezioni per l’auto, tavole da surf {{c:lefteri:140-141}}.',
  inBreve: [
    'L’EPP è un {{l:pp|polipropilene}} pieno d’aria. La sua qualità più particolare è proprio questa struttura alveolare, che si può regolare su diverse densità per ottenere blocchi spessi, pieni e leggeri {{c:lefteri:140}}.',
    'Il suo limite d’immagine è lo stesso del {{l:eps|polistirene espanso}}: l’uso più visibile è l’imballaggio economico e di breve durata. Come l’EPS si può formare in pezzi con pareti molto spesse; in più si può colorare, stampare in superficie, ricevere grafiche in rilievo dallo stampo, anche con più colori nello stesso pezzo per un effetto screziato {{c:lefteri:140}}.',
    'Si può anche stampare direttamente dentro l’involucro di altri componenti, riducendo tempi e costi di montaggio {{c:lefteri:140}}. Assorbe molto bene gli urti e isola dal calore {{c:lefteri:141}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Gli espansi sono {{t:solidi cellulari|materiali fatti di celle piene di gas, delimitate da pareti e spigoli di materiale solido}} tridimensionali. Rispetto al polimero compatto possono avere densità e modulo elastico fino a mille volte più bassi e una conducibilità termica almeno dieci volte più bassa {{c:delcurto:306-307}}.',
    'Negli espansi a base di {{l:ps|PS}}, {{l:pe|PE}} e PP gli spigoli delle celle, quando l’espanso viene schiacciato, si deformano in modo permanente o si rompono: si parla di collasso plastico {{c:delcurto:310}}. L’energia dell’urto viene così quasi tutta dissipata e il pezzo non rimbalza; per questo questi espansi si usano per imballaggi, protezioni sportive e imbottiture dei caschi {{c:delcurto:310-311}}.'
  ] },
  schemi: [
    { id: 'celleEspanso', titolo: 'Celle chiuse e celle aperte',
      didascalia: 'Le due strutture di base degli espansi: nelle celle chiuse il materiale solido forma spigoli e pareti, nelle celle aperte solo gli spigoli; esistono anche celle parzialmente aperte {{c:delcurto:308}}. Le fonti non dicono quale struttura abbia l’EPP.' }
  ],
  proprieta: [
    riga('densita', v('bassa, regolabile in produzione', '', L('140-141')), v('fino a mille volte inferiore a quella del polimero compatto', '', D(307), { nota: 'per gli espansi polimerici in genere' })),
    riga('modulo', ND, v('fino a mille volte inferiore a quello del polimero compatto', '', D(307), { nota: 'per gli espansi polimerici in genere' })),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('durevole, ottimo assorbimento degli urti', '', L('140-141')), v('collasso plastico: dissipa l’energia dell’urto', '', D(310), { nota: 'come gli altri espansi a base di PS, PE e PP' }),
      'Un espanso che dissipa l’energia protegge senza far rimbalzare l’oggetto o la persona {{c:delcurto:311}}.'),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('buon isolante termico', '', L(141)), v('almeno dieci volte inferiore a quella del polimero compatto', '', D(307), { nota: 'per gli espansi polimerici in genere' })),
    riga('durabilita', v('durevole', '', L(140)), ND),
    riga('ottiche', v('si colora e si stampa, anche in più colori nello stesso pezzo', '', L(140)), ND),
    riga('costo', v('relativamente basso', '', L(140)), ND),
    ...ND5.map(id => riga(id, ND, ND))
  ],
  pro: [
    'Costa poco ed è leggero {{c:lefteri:140}}.',
    'È durevole e assorbe molto bene gli urti {{c:lefteri:140-141}}.',
    'La densità si regola in produzione {{c:lefteri:140-141}}.',
    'Isola dal calore e si può colorare {{c:lefteri:141}}.',
    'È riciclabile {{c:lefteri:140}}.'
  ],
  contro: [
    'Genera molti rifiuti, voluminosi e difficili da smaltire {{c:lefteri:140}}.'
  ],
  applicazioni: [
    'Le sue proprietà lo rendono utile per tavole da surf e caschi da bicicletta, cassette per frutta e verdura, blocchi isolanti, protezioni contro gli urti della testa nei poggiatesta delle auto, anime dei paraurti, riempimenti del piantone dello sterzo e smorzamento acustico. Negli imballaggi può includere molle per una protezione in più {{c:lefteri:141}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio con vapore in stampi di alluminio maschio e femmina' }
  ], fonte: '{{c:lefteri:140}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori {{c:lefteri:141}}.',
    '**Costo.** Relativamente basso {{c:lefteri:140}}.',
    '**Sostenibilità.** Come per gli altri espansi, il vantaggio di usare poco materiale va confrontato con i rifiuti che produce e con la difficoltà di smaltire oggetti così voluminosi {{c:lefteri:140}}.'
  ],
  dubbi: ['Il Lefteri (p. 140), nella pagina dell’EPP, scrive «EPS is much less brittle, offering a higher degree of flexibility»: dal contesto e dal confronto con p. 142 (l’EPS è meno flessibile e meno resistente dell’EPP) sembra riferito all’EPP. La frase non è stata usata.'],
  famiglia: 'Polimeri espansi, cioè solidi cellulari, a base di polipropilene {{c:delcurto:307}} {{c:lefteri:140}}.'
}));

// ---------- EPS ----------
scrivi(scheda({
  slug: 'eps', nome: 'Polistirene espanso', sigla: 'EPS', nomeOriginale: 'EPS (Expanded Polystyrene)', gruppoRighe: 'polimeri',
  sintesi: 'Una schiuma fatta per circa il 98% d’aria: leggerissima, isolante e ammortizzante, ma associata agli imballaggi voluminosi che si buttano subito {{c:lefteri:142-143}}.',
  inBreve: [
    'Molti materiali usano bolle d’aria per ridurre la quantità di materia e quindi il peso. Il problema dell’EPS, come dell’{{l:epp|EPP}}, è l’uso come imballaggio voluminoso per prodotti di breve vita, molto difficile da smaltire {{c:lefteri:142}}.',
    'Ci vogliono milioni di anni per formare il petrolio da cui nascono le plastiche e centinaia di anni perché si degradino, mentre il loro uso dura pochissimo: materie preziose e limitate finiscono in oggetti che si buttano subito {{c:lefteri:142}}.',
    'Eppure queste schiume hanno usi più ricchi di quanto si pensi: per prodotti di lunga durata contano la leggerezza e la poca materia prima rispetto a un pezzo pieno {{c:lefteri:142}}. Il {{l:ps|polistirene}} appartiene alla famiglia degli stireni, da cui derivano anche {{l:abs|ABS}}, SAN, {{l:asa|ASA}} e HIPS {{c:lefteri:142}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il polistirene compatto è un polimero amorfo, vetroso a temperatura ambiente, con densità di 1,04 g/cm³ {{c:delcurto:271}}; si usa anche in forma espansa {{c:delcurto:272}}. Un campione di PS espanso a celle chiuse descritto dalla fonte ha una densità di 10,7·10⁻³ g/cm³, circa cento volte più bassa {{c:delcurto:309}}.',
    'La {{t:densità relativa|rapporto tra la densità dell’espanso e quella del materiale solido di cui è fatto}} misura quanto solido c’è nell’espanso {{c:delcurto:309}}. In trazione quel campione si rompe in modo fragile a sforzi e deformazioni piccoli; in compressione, invece, dopo un primo tratto elastico la struttura delle celle collassa e il materiale continua a schiacciarsi: nella prova descritta si arriva a circa il 90% di deformazione {{c:delcurto:309-310}}.',
    'Schiacciandosi, l’espanso dissipa energia: con sforzi anche inferiori a 1 MPa arriva a deformazioni di circa l’80%. Un decimetro cubo assorbe un’energia dello stesso ordine di quella di un oggetto di 10 kg che cade da un metro; il PS compatto assorbirebbe la stessa energia solo in modo elastico, senza dissiparla, con sforzi più di 20 volte superiori {{c:delcurto:311-312}}. La conducibilità termica varia con la densità e ha un minimo; per densità relative tra 0,03 e 0,07 dipende soprattutto dal gas chiuso nelle celle {{c:delcurto:313}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Densità del polistirene compatto e di un PS espanso', unita: 'g/cm³', scalaLog: true,
      didascalia: 'Il campione di PS espanso a celle chiuse descritto dalla fonte {{c:delcurto:309}} confrontato con il PS compatto {{c:delcurto:271}}. Scala logaritmica: le due barre differiscono di circa cento volte.',
      voci: [
        voce('PS compatto', v('1,04', 'g/cm³', D(271))),
        voce('PS espanso (campione)', v('10,7·10⁻³', 'g/cm³', D(309)), { numero: 0.0107, evidenzia: true })
      ] },
    { id: 'celleEspanso', titolo: 'Celle chiuse e celle aperte',
      didascalia: 'Il campione di PS espanso descritto dalla fonte è a celle chiuse: il solido forma sia gli spigoli sia le pareti, e ogni cella è sigillata {{c:delcurto:308-309}}.' }
  ],
  proprieta: [
    riga('densita', v('circa il 98% del volume è aria', '', L(142)), v('10,7·10⁻³', 'g/cm³', D(309), { nota: 'un campione a celle chiuse; il PS compatto ha 1,04 g/cm³ {{c:delcurto:271}}' })),
    riga('modulo', ND, ND),
    riga('resistenza', v('non particolarmente resistente', '', L(142)), v('0,15', 'MPa', D(309), { nota: 'in trazione, stesso campione: rottura fragile' })),
    riga('allungamento', ND, v('ε = 0,07', '', D(309), { nota: 'deformazione a rottura in trazione dello stesso campione, espressa come frazione e non in percentuale' })),
    riga('tenacita', v('assorbe gli urti', '', L(142)), v('fragile in trazione; in compressione dissipa energia schiacciandosi', '', D('309-311')),
      'Lavora bene se è poco sollecitato o se è caricato soprattutto in compressione {{c:delcurto:309}}.'),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', v('buon isolante termico', '', L(143)), v('ha un minimo al variare della densità', '', D(313), { nota: 'per densità relative tra 0,03 e 0,07 conta soprattutto il gas nelle celle' })),
    riga('durabilita', ND, ND),
    riga('ottiche', ND, ND),
    riga('costo', v('1,30', '£/kg', L(143)), ND),
    riga('tg', ND, v('100', '°C', D(271), { nota: 'del PS compatto' })),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', ND, v('scarsa', '', D(271), { nota: 'del PS compatto' })),
    riga('resistenza-uv', ND, v('media', '', D(275), { nota: 'del PS compatto' })),
  ],
  pro: [
    'Costa poco ed è leggerissimo {{c:lefteri:142-143}}.',
    'Ammortizza gli urti {{c:lefteri:142}}.',
    'Isola bene dal calore {{c:lefteri:142-143}}.',
    'È riciclabile {{c:lefteri:142}}.'
  ],
  contro: [
    'È percepito come poco rispettoso dell’ambiente {{c:lefteri:142}}.',
    'Non è particolarmente resistente né flessibile {{c:lefteri:142}}.'
  ],
  applicazioni: [
    'In passato era il materiale dei bicchieri usa e getta e delle vaschette per alimenti, oggi spesso sostituiti dalla carta accoppiata, e degli imballaggi. È stato usato anche in edilizia: nei Paesi Bassi come piattaforma galleggiante, nel Regno Unito per una casa fatta interamente di EPS. In orticoltura serve a controllare la temperatura intorno alle radici {{c:lefteri:143}}.',
    'In generale gli espansi polimerici servono dove i materiali compatti non vanno bene: isolamento termico e acustico, imballaggi antiurto, sistemi di galleggiamento {{c:delcurto:307}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'espansione di perle con vapore e pentano, poi stampaggio con vapore' },
    { nome: 'estrusione e termoformatura in vaschette', gemello: 'termoformatura' }
  ], fonte: '{{c:lefteri:142}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori {{c:lefteri:143}}.',
    '**Costo.** 1,70 €/kg {{c:lefteri:143}}.',
    '**Sostenibilità.** Pur essendo per il 98% aria, è visto come poco ecologico, anche se nella sua produzione non si sono mai usati CFC o HCFC. Negli ultimi anni sono nati servizi di raccolta: gli scarti si compattano e si stampano di nuovo, oppure si macinano per nuovi prodotti {{c:lefteri:142}}.'
  ],
  dubbi: [],
  famiglia: 'Polimeri espansi, cioè solidi cellulari, a base di polistirene, un polimero amorfo {{c:delcurto:271}} {{c:delcurto:307}}.'
}));

// ---------- PET ----------
scrivi(scheda({
  slug: 'pet', nome: 'Polietilentereftalato', sigla: 'PET', nomeOriginale: 'PET (Polyethylene Terephthalate)', gruppoRighe: 'polimeri',
  sintesi: 'Limpido e tenace, impermeabile all’acqua e all’anidride carbonica: è il materiale delle bottiglie per bibite gassate e una delle plastiche più riciclate {{c:lefteri:146}}.',
  inBreve: [
    'Dai tappeti ai cosmetici, il PET è ovunque. Fa parte della famiglia dei poliesteri, con {{l:pbt|PBT}} e PETG; è limpidissimo e non lascia passare acqua e anidride carbonica, per questo è ideale per le bibite gassate {{c:lefteri:146}}.',
    'Spesso viene estruso insieme ad altri materiali per migliorarne le prestazioni: nelle bottiglie per la birra, strati che catturano l’ossigeno impediscono che entri o esca. Una colorazione verde ispirata alla clorofilla fa da schermo ai raggi UV e conserva meglio il contenuto, senza nasconderlo come il marrone tradizionale {{c:lefteri:146}}.',
    'Cristallizza con difficoltà, soprattutto se raffreddato in fretta. Si usa soprattutto per fibre, film e bottiglie, perché le tecnologie che orientano le molecole favoriscono la cristallizzazione e migliorano le proprietà meccaniche {{c:delcurto:294}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il PET è un {{t:poliestere|polimero con il gruppo estere (–CO–O–) nella catena}}, come il PBT {{c:delcurto:294}}. È semicristallino, con Tg intorno a 80 °C e Tm di circa 265 °C {{c:delcurto:294}} {{c:delcurto:297}}.',
    'Fuori da fibre, film e bottiglie si usa per altri oggetti solo se caricato con minerali o rinforzato con fibre di vetro {{c:delcurto:294}}. Durante la trasformazione può degradarsi per il calore {{c:delcurto:297}}.'
  ] },
  schemi: [
    { id: 'scalaTemperature', titolo: 'Il PET sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg e Tm {{c:delcurto:294}}, massima temperatura d’impiego {{c:delcurto:297}}.' }
  ],
  proprieta: [
    riga('densita', ND, v('1,38', 'g/cm³', D(294))),
    riga('modulo', ND, v('2,8', 'GPa', D(297))),
    riga('resistenza', ND, v('55', 'MPa', D(297))),
    riga('allungamento', ND, ND),
    riga('tenacita', v('tenace, buona resistenza agli urti', '', L('146-147')), ND),
    riga('tmax', ND, v('245', '°C', D(297))),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('durevole, ottima stabilità dimensionale; non biodegradabile', '', L('146-147')), v('può degradarsi per il calore durante la trasformazione', '', D(297))),
    riga('ottiche', v('limpidissimo', '', L('146-147')), ND),
    riga('costo', v('1,30', '£/kg', L(147)), v('circa 1,60', '€/kg', D('294,297'))),
    riga('tg', ND, v('circa 80', '°C', D(294))),
    riga('tm', ND, v('circa 265', '°C', D(294))),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('ottima', '', L(147)), v('buona', '', D(297))),
    riga('resistenza-uv', ND, v('buona', '', D(297)), 'Il PET colorato di verde fa da schermo ai raggi UV per il contenuto {{c:lefteri:146}}.'),
  ],
  pro: [
    'Costa poco ed è versatile {{c:lefteri:146}}.',
    'È tenace, durevole e dimensionalmente stabile {{c:lefteri:146-147}}.',
    'È limpidissimo e non lascia passare acqua e anidride carbonica {{c:lefteri:146}}.',
    'Resiste agli agenti chimici {{c:lefteri:146-147}} {{c:delcurto:297}}.',
    'È tra le plastiche più riciclate {{c:lefteri:146}}.'
  ],
  contro: [
    'Può essere associato all’idea di prodotto economico {{c:lefteri:146}}.',
    'Non è biodegradabile {{c:lefteri:146}}.',
    'Durante la trasformazione può degradarsi per il calore {{c:delcurto:297}}.'
  ],
  applicazioni: [
    'Oltre agli imballaggi per alimenti, bevande, detersivi e cosmetici, il PET si usa per film decorativi e da esposizione, carte di credito, abbigliamento, perfino pannelli di carrozzeria e palle da bowling {{c:lefteri:147}}. La sedia 111 Navy, nata dalla collaborazione tra Coca-Cola ed Emeco, è fatta con 111 bottiglie di PET riciclate {{c:lefteri:146}}.',
    'Tra le innovazioni più recenti c’è una bottiglia da mezzo litro che pesa dal 25 al 40% in meno di una convenzionale; film in PET sono venduti con i nomi Mylar® e Melinex® {{c:lefteri:147}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'calandratura in lastre' }
  ], fonte: '{{c:lefteri:146}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori in tutto il mondo, sia vergine sia riciclato {{c:lefteri:147}}.',
    '**Costo.** 1,70 €/kg {{c:lefteri:147}}; circa 1,60 €/kg {{c:delcurto:294}}.',
    '**Sostenibilità.** È uno dei settori più grandi del riciclo: le bottiglie si rifondono per fare tappeti, fibre e imbottiture per cuscini e abiti; cinque bottiglie da due litri bastano per l’imbottitura di una giacca da sci. Nel simbolo di riciclo porta il numero 1 {{c:lefteri:146}}.'
  ],
  dubbi: ['Il Lefteri (p. 146) intitola la scheda «PET (Polyethylene Terephthalate, aka Polythene)»: «polythene» è il nome comune del polietilene, non del PET. Il nome alternativo non è stato riportato.'],
  famiglia: 'Polimeri semicristallini, famiglia dei poliesteri {{c:delcurto:294}} {{c:delcurto:297}}.'
}));

// ---------- PMMA ----------
scrivi(scheda({
  slug: 'pmma', nome: 'Polimetilmetacrilato', sigla: 'PMMA', nomeOriginale: 'PMMA (Polymethyl Methacrylate, aka acrylic)', gruppoRighe: 'polimeri',
  sintesi: 'Il «vetro acrilico»: uno dei materiali trasparenti più limpidi e diffusi, duro e rigido, che resiste bene all’esterno ma è fragile e sensibile ai solventi {{c:lefteri:148-149}} {{c:delcurto:272}}.',
  inBreve: [
    'Quando le plastiche arrivarono nella produzione di massa, una delle loro sorprese fu poter sembrare vetro. La trasparenza suggerisce ancora oggi valore, e il PMMA è uno dei materiali trasparenti più limpidi e diffusi {{c:lefteri:148}}.',
    'A vista è difficile distinguerlo dal {{l:pc|policarbonato}}, che è un po’ meno limpido ma più tenace; resiste meno al calore del PC ma ha un prezzo simile. Se non è miscelato con altre plastiche, come il {{l:pvc|PVC}} che ne migliora la resistenza all’urto, condivide un po’ la fragilità del vetro. Per costo sta tra il {{l:ps|polistirene}} e il policarbonato {{c:lefteri:148}}.',
    'È un polimero amorfo, vetroso a temperatura ambiente, con ottima trasparenza e ottima resistenza ai raggi UV: per questo va bene all’esterno {{c:delcurto:272}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il PMMA è amorfo, con Tg di 105 °C: a temperatura ambiente è vetroso {{c:delcurto:272}}. Cede per {{t:crazing|formazione di microfessure (in inglese crazes) con cui alcuni polimeri cedono, con una rottura di tipo fragile}} e quindi si rompe in modo fragile, anche se si deforma più del polistirene {{c:delcurto:272-273}}.',
    'A 60 °C non è più fragile, ma questa temperatura è vicina alla Tg e l’affidabilità per usi strutturali è compromessa. Alcune sostanze, come l’alcol o l’olio di silicone, fanno comparire microfessure anche con carichi molto più bassi di quelli che lo romperebbero in aria {{c:delcurto:272-273}}.'
  ] },
  schemi: [
    { id: 'scalaTemperature', titolo: 'Il PMMA sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg {{c:delcurto:272}} e massima temperatura d’impiego, pari a Tg − 20 °C {{c:delcurto:275}}. Il PMMA è amorfo e non ha una temperatura di fusione dei cristalli.' }
  ],
  proprieta: [
    riga('densita', ND, v('1,18', 'g/cm³', D(272))),
    riga('modulo', v('rigido', '', L('148-149')), v('3,1', 'GPa', D(275))),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, v('maggiore di quella del polistirene', '', D(272))),
    riga('tenacita', v('condivide un po’ la fragilità del vetro, se non è miscelato con il PVC', '', L(148)), v('fragile a temperatura ambiente', '', D('272,275')),
      'Per pezzi che devono reggere urti conviene un grado miscelato o un materiale più tenace come il policarbonato {{c:lefteri:148}}.'),
    riga('tmax', v('inferiore a quella del policarbonato', '', L(148)), v('85', '°C', D(275), { nota: 'pari a Tg − 20 °C' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resiste agli agenti atmosferici; resiste poco a usura e fatica', '', L('148-149')), v('bassa sensibilità all’invecchiamento', '', D(275))),
    riga('ottiche', v('trasparenza eccellente', '', L('148-149')), v('trasmittanza 92%, torbidità < 2%, indice di rifrazione 1,5', '', D(275))),
    riga('costo', v('2,55', '£/kg', L(149)), v('circa 2,00', '€/kg', D('272,275'))),
    riga('tg', ND, v('105', '°C', D(272))),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('scarsa resistenza ai solventi', '', L('148-149')), v('sensibile agli alcoli', '', D(275)),
      'Attenzione a detergenti e sostanze a contatto: alcol e olio di silicone causano microfessure {{c:delcurto:272-273}}.'),
    riga('resistenza-uv', ND, v('ottima', '', D('272,275')), 'Adatto a lampioni, lucernari e insegne da esterno {{c:delcurto:272}}.'),
  ],
  pro: [
    'È trasparentissimo {{c:lefteri:148-149}} {{c:delcurto:272}}.',
    'È duro e rigido {{c:lefteri:148-149}}.',
    'Resiste agli agenti atmosferici e ai raggi UV {{c:lefteri:149}} {{c:delcurto:272}}.',
    'Si colora facilmente e si stampa bene in superficie {{c:lefteri:149}}.',
    'È versatile, diffuso e riciclabile {{c:lefteri:148}}.'
  ],
  contro: [
    'Resiste poco ai solventi {{c:lefteri:148-149}} {{c:delcurto:272-273}}.',
    'È fragile e resiste poco all’usura e alla fatica {{c:lefteri:148-149}} {{c:delcurto:272}}.'
  ],
  applicazioni: [
    'Uno dei primi usi commerciali fu la calotta della cabina degli aerei da caccia nella Seconda guerra mondiale. Oggi, oltre che in vernici e tessuti, si trova in barre, tubi e lastre colate o estruse per arredi, vetrate e schermi da interno; stampato, in lenti, insegne, fanali posteriori delle auto, arredi e strumenti da disegno {{c:lefteri:148}}.',
    'Le applicazioni tipiche sono lampioni, lucernari, fanalini posteriori delle auto, vasche, lavabi e insegne luminose {{c:delcurto:272}}. Le lastre sono vendute con nomi come Perspex®, Plexiglas®, Lucite® e Acrylite®; l’acrilico è anche il componente principale del Corian® {{c:lefteri:149}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'estrusione' },
    { nome: 'semilavorati in barre, tubi e lastre' }
  ], fonte: '{{c:lefteri:148}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori in tutto il mondo {{c:lefteri:149}}.',
    '**Costo.** 3,33 €/kg {{c:lefteri:149}}; circa 2,00 €/kg {{c:delcurto:272}}.',
    '**Sostenibilità.** Deriva dal petrolio e non è la scelta più sostenibile, ma si può macinare, rifondere ed estrudere in nuovi prodotti {{c:lefteri:148}}.'
  ],
  dubbi: [],
  famiglia: 'Polimeri amorfi {{c:delcurto:272}}.'
}));

// ---------- PUR ----------
scrivi(scheda({
  slug: 'pur', nome: 'Poliuretani', sigla: 'PUR', nomeOriginale: 'PUR (Polyurethanes, aka Urethanes, Polyurethane Rubber)', gruppoRighe: 'polimeri',
  sintesi: 'Una famiglia enorme, dalle schiume per materassi alle vernici fino alle gomme: per il progetto contano soprattutto le gomme, molto resistenti all’abrasione e tenaci {{c:lefteri:152}}.',
  inBreve: [
    'Gli uretani sono uno dei cinque grandi gruppi di polimeri, insieme a etileni, stireni, cloruri di vinile ed esteri. Come il {{l:pvc|PVC}} esistono come termoindurenti, termoplastici e gomme, e si dividono in tre grandi aree: rivestimenti, schiume rigide e flessibili, gomme {{c:lefteri:152}}.',
    'Per il design la forma più utile sono le gomme, per l’alta resistenza all’abrasione e la tenacità. Per resistenza all’abrasione si confrontano con nylon e acetalici: alcuni poliuretani elastomerici resistono ai graffi venti volte più dei metalli {{c:lefteri:152}}.',
    'Per flessibilità somigliano agli {{l:tpe|elastomeri termoplastici}}, senza però la stessa varietà di tecniche di stampaggio; costano molto meno dei siliconi e dell’{{l:eva|EVA}} {{c:lefteri:152}}. Il rovescio della medaglia è che orientarsi tra tanti gradi diversi può essere un campo minato {{c:lefteri:152}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Le gomme sono {{t:elastomeri|polimeri con Tg sotto la temperatura ambiente e modulo elastico dell’ordine del MPa, che recuperano in modo totale e immediato la deformazione}} {{c:delcurto:275}}. Il poliuretano elastomerico reticolato ha una Tg di −30 °C e una massima temperatura d’impiego di 105 °C {{c:delcurto:278}}.',
    'Nella stessa tabella spicca per resistenza: ottima all’abrasione, alla lacerazione, ai raggi UV e all’ozono, buona agli idrocarburi {{c:delcurto:278}}.',
    'Anche gli espansi di poliuretano sono molto diffusi. Possono avere celle parzialmente aperte {{c:delcurto:308}}; quando la matrice è un elastomero, come in alcuni poliuretani espansi, le celle cedono in modo elastico e l’espanso recupera quasi del tutto la deformazione quando il carico si toglie {{c:delcurto:310}}.'
  ] },
  schemi: [
    { id: 'scalaTemperature', titolo: 'Il poliuretano elastomerico sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà, che si riferiscono al poliuretano elastomerico reticolato: Tg e massima temperatura d’impiego {{c:delcurto:278}}.' },
    { id: 'celleEspanso', titolo: 'Celle chiuse e celle aperte',
      didascalia: 'Le due strutture di base degli espansi. Gli espansi di poliuretano possono avere celle parzialmente aperte, una via di mezzo tra i due casi {{c:delcurto:308}}.' }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, v('dell’ordine del MPa', '', D(275), { nota: 'per gli elastomeri in genere' })),
    riga('resistenza', v('eccellente resistenza a trazione', '', L(153)), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', v('eccellente; buona resistenza all’urto', '', L(153)), v('ottima resistenza alla lacerazione', '', D(278), { nota: 'poliuretano elastomerico reticolato' })),
    riga('tmax', ND, v('105', '°C', D(278), { nota: 'poliuretano elastomerico reticolato' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('eccellente resistenza all’abrasione e al taglio; lunga vita a flessione', '', L(153)), v('ottima resistenza all’abrasione e all’ossigeno/ozono', '', D(278)),
      'Per pezzi che strisciano o si consumano, come ruote, rulli e suole, è una delle scelte più resistenti {{c:lefteri:152-153}}.'),
    riga('ottiche', ND, ND),
    riga('costo', v('2,55', '£/kg', L(153), { nota: 'prezzo del TPU, la versione termoplastica' }), ND),
    riga('tg', ND, v('−30', '°C', D(278), { nota: 'poliuretano elastomerico reticolato' })),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('eccellente', '', L(153)), v('buona agli idrocarburi, discreta ai solventi', '', D(278))),
    riga('resistenza-uv', v('buona resistenza agli agenti atmosferici', '', L(153)), v('ottima', '', D(278))),
  ],
  pro: [
    'È diffuso e ha moltissime applicazioni {{c:lefteri:152}}.',
    'È resistente, tenace e resiste all’usura {{c:lefteri:152-153}} {{c:delcurto:278}}.',
    'Costa molto meno dei siliconi e dell’EVA {{c:lefteri:152}}.'
  ],
  contro: [
    'Orientarsi tra i tanti gradi è difficile {{c:lefteri:152}}.',
    'In genere non si ricicla {{c:lefteri:152-153}}.'
  ],
  applicazioni: [
    'Le schiume di poliuretano isolano gli edifici e, in altre forme, imbottiscono arredi e materassi. Come gomma si usa per spatole tergivetro, dissuasori stradali antivandalo, rulli per rotelle, molle e ammortizzatori; nei prodotti di consumo per suole di scarpe da corsa e tacchi, rivestimenti di tessuti e arredi {{c:lefteri:153}}.',
    'Ne derivano gli espansi di poliuretano, i memory foam e le fibre elastiche come Spandex® e Lycra® {{c:lefteri:153}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampaggio a iniezione con reazione (schiume termoindurenti)', gemello: 'rim' },
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'stampaggio a compressione', gemello: 'stampaggio-compressione' },
    { nome: 'colata' },
    { nome: 'estrusione' },
    { nome: 'spruzzatura' }
  ], fonte: '{{c:lefteri:152}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori in tutto il mondo {{c:lefteri:153}}.',
    '**Costo.** Il TPU costa 3,33 €/kg {{c:lefteri:153}}.',
    '**Sostenibilità.** In genere non si ricicla. Il riuso più comune è lo stampaggio a bassa temperatura: gli scarti si macinano e si legano di nuovo, con poca energia {{c:lefteri:152-153}}.'
  ],
  dubbi: ['I valori del Del Curto (Tab. 13.3, p. 278) si riferiscono al poliuretano elastomerico reticolato, mentre il prezzo del Lefteri (p. 153) è quello del TPU termoplastico: le due colonne descrivono forme diverse della stessa famiglia. Nella tabella del Del Curto il prezzo del PU non è indicato.'],
  famiglia: 'Una famiglia di polimeri che comprende termoindurenti, termoplastici ed elastomeri {{c:lefteri:152}} {{c:delcurto:278}}.'
}));

// ---------- PVA ----------
scrivi(scheda({
  slug: 'pva', nome: 'Alcol polivinilico', sigla: 'PVA', nomeOriginale: 'PVA (Polyvinyl Alcohol)', gruppoRighe: 'polimeri',
  sintesi: 'La plastica della colla vinilica bianca: solubile in acqua e biodegradabile, si usa per adesivi, rivestimenti, film e filati che si sciolgono {{c:lefteri:154-155}}.',
  inBreve: [
    'Quasi tutti l’abbiamo incontrato come colla vinilica bianca per il legno. Oltre che come adesivo si usa ancora in forma liquida per rivestire carte e tessuti e per rifinire il cuoio; per oggetti tridimensionali l’uso è limitato, proprio perché si scioglie in acqua {{c:lefteri:154}}.',
    'Uno degli usi più interessanti è il filato solubile in acqua. Lo scioglimento si può impostare a una temperatura qualsiasi tra 30 e 95 °C; prima di sciogliersi le fibre si accorciano del 50% {{c:lefteri:154}}.',
    'Questa proprietà serve nel tessile, dove la fibra si aggiunge ai tessuti quando serve una forza di trazione, per esempio in filtri e bende mediche; si usa anche come materiale «a perdere» nella produzione di capi d’abbigliamento {{c:lefteri:154}}.'
  ],
  schemi: [
    { id: 'fibraPVA', titolo: 'Una fibra di PVA in acqua',
      didascalia: 'Nell’acqua alla temperatura scelta, tra 30 e 95 °C, la fibra si accorcia del 50% e poi si scioglie {{c:lefteri:154}}.' },
    { id: 'confronto', titolo: 'Il PVA tra le plastiche di largo consumo: costo', unita: '€/kg',
      didascalia: 'Prezzi al kg delle plastiche di largo consumo per cui la fonte dà un numero {{c:lefteri:143-157}}. Per i poliuretani il prezzo è quello del TPU {{c:lefteri:153}}.',
      voci: vociCosti('pva') }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('elevata resistenza a trazione', '', L('154-155')), ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('biodegradabile e solubile in acqua', '', L(154)), ND,
      'Si scioglie: va escluso per oggetti a contatto con l’acqua, ma è perfetto per capsule e film che devono sparire {{c:lefteri:154-155}}.'),
    riga('ottiche', v('polarizza la luce', '', L('154-155')), ND),
    riga('costo', v('0,75', '£/kg', L(155)), ND),
    riga('tg', ND, ND),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('si scioglie in acqua', '', L(154)), ND),
    riga('resistenza-uv', ND, ND),
  ],
  pro: [
    'È biodegradabile e solubile in acqua {{c:lefteri:154}}.',
    'Ha un’elevata resistenza a trazione {{c:lefteri:154-155}}.',
    'Polarizza la luce {{c:lefteri:154-155}}.',
    'Lascia poche ceneri {{c:lefteri:155}}.'
  ],
  contro: [
    'In forma stampabile è poco disponibile rispetto ad altre plastiche {{c:lefteri:154-155}}.'
  ],
  applicazioni: [
    'Oltre ad adesivi e filati, dalla solubilità in acqua nascono film per imballaggio. Nella pesca l’esca si mette in sacchetti di PVA che si sciolgono in acqua; lo stesso principio vale per le capsule di detersivo liquido per lavatrice {{c:lefteri:155}}.',
    'La struttura cristallina del PVA polarizza la luce: per questo si usa nei filtri di luce, come i polarizzatori dicroici {{c:lefteri:155}}. Tra i nomi commerciali ci sono Solvron®, Mowiol®, Poval® e Mowiflex® {{c:lefteri:155}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione di film in bolla e in piano' },
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' }
  ], fonte: '{{c:lefteri:154}}' },
  provenienza: [
    '**Provenienza.** In forma stampabile è poco disponibile rispetto a molte altre plastiche {{c:lefteri:155}}.',
    '**Costo.** 0,98 €/kg {{c:lefteri:155}}.',
    '**Sostenibilità.** I vantaggi ambientali sono chiari: è biodegradabile e solubile in acqua {{c:lefteri:154}}.'
  ],
  dubbi: [],
  famiglia: 'Polimeri di largo consumo {{c:lefteri:154}}.'
}));

// ---------- PVC ----------
scrivi(scheda({
  slug: 'pvc', nome: 'Polivinilcloruro', sigla: 'PVC', nomeOriginale: 'PVC (Polyvinyl Chloride)', gruppoRighe: 'polimeri',
  sintesi: 'Economico e versatilissimo, rigido o morbido a seconda dei plastificanti: è una delle plastiche più usate al mondo, ma anche una delle più discusse per salute e ambiente {{c:lefteri:156}}.',
  inBreve: [
    'Il PVC costa poco ed è spesso usato come sostituto economico di materiali naturali, per esempio nella similpelle. Si trova ovunque, dalle carte di credito alle membrane per tetti, ed è diventato sinonimo di economicità; negli ultimi anni è stato considerato una plastica poco salutare {{c:lefteri:156}}.',
    'Come i {{l:pur|poliuretani}} può essere termoindurente, termoplastico o elastomerico: si va da un PVC asciutto e quasi polveroso fino a quello gommoso e appiccicoso dei gonfiabili per bambini. Anche il prezzo è stabile, perché circa metà della sua composizione non viene dal petrolio {{c:lefteri:156}}.',
    'È uno dei polimeri di massa e costa particolarmente poco. Resiste bene agli agenti chimici e alla fiamma, perché è ignifugo di natura, ma resiste poco al calore, il che ne complica la lavorazione, e ai raggi UV: al sole tende a ingiallire, a meno di aggiungere stabilizzanti {{c:delcurto:269}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Esistono due tipi principali: il PVC non plastificato, detto u-PVC, e il PVC plastificato {{c:delcurto:269}}. Il primo è amorfo, con una piccola parte cristallina, e vetroso a temperatura ambiente, perché la sua Tg è di 80 °C. A temperatura ambiente cede per scorrimento ed è tenace; al freddo o in presenza di intagli cede per crazing e diventa fragile {{c:delcurto:269}}.',
    'Il PVC plastificato si ottiene aggiungendo liquidi a bassa massa molecolare e alta temperatura di ebollizione, che non evaporano in lavorazione. Più plastificante si aggiunge, più la Tg scende: con circa il 50% di plastificante il modulo passa da circa 1 GPa a circa 1 MPa e il materiale diventa gommoso {{c:delcurto:269-270}}.',
    'La rigidità del PVC non plastificato compare con due valori nella stessa fonte: 2,7 GPa nella tabella dei polimeri amorfi {{cv:delcurto:275}} e circa 1 GPa nell’esempio sul plastificante {{cv:delcurto:270}}.'
  ] },
  schemi: [
    { id: 'scalaTemperature', titolo: 'Il PVC rigido sulla scala delle temperature',
      didascalia: 'Schema costruito solo con i valori della tabella delle proprietà: Tg del PVC non plastificato {{c:delcurto:269}} e massima temperatura d’impiego, pari a Tg − 20 °C {{c:delcurto:275}}. Il PVC è amorfo e non ha una temperatura di fusione dei cristalli.' },
    { id: 'confronto', titolo: 'Rigidità del PVC con e senza plastificante', unita: 'MPa', scalaLog: true,
      didascalia: 'Modulo elastico a temperatura ambiente senza plastificante e con circa il 50% di plastificante {{c:delcurto:270}}. Scala logaritmica in MPa (1 GPa = 1000 MPa): la rigidità cala di circa mille volte.',
      voci: [
        voce('Senza plastificante', v('circa 1', 'GPa', D(270)), { numero: 1000, evidenzia: true }),
        voce('Con 50% di plastificante', v('circa 1', 'MPa', D(270)), { numero: 1, evidenzia: true })
      ] }
  ],
  proprieta: [
    riga('densita', ND, v('1,4', 'g/cm³', D(269))),
    riga('modulo', ND, [v('2,7', 'GPa', D(275)), v('circa 1', 'GPa', D(270), { nota: 'senza plastificante; con circa il 50% di plastificante scende a circa 1 MPa' })]),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, v('tenace a temperatura ambiente; fragile al freddo o con intagli', '', D('269,275')),
      'Evitare intagli e spigoli vivi nei pezzi in PVC rigido, soprattutto se usati al freddo {{c:delcurto:269}}.'),
    riga('tmax', ND, v('60', '°C', D(275), { nota: 'pari a Tg − 20 °C' })),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resistente all’usura', '', L(156)), v('sensibilità all’invecchiamento moderata', '', D(275))),
    riga('ottiche', ND, v('trasmittanza 80%, torbidità < 5%, indice di rifrazione 1,53', '', D(275))),
    riga('costo', v('0,65', '£/kg', L(157)), v('1,00', '€/kg', D('269,275'), { nota: 'valore indicativo' })),
    riga('tg', ND, v('80', '°C', D(269), { nota: 'PVC non plastificato; scende aggiungendo plastificante' })),
    riga('tm', ND, ND),
    riga('rammollimento', ND, ND),
    riga('resistenza-chimica', v('buona', '', L('156-157')), v('buona', '', D(269))),
    riga('resistenza-uv', v('scarsa', '', L('156-157')), v('scarsa: al sole tende a ingiallire', '', D('269,275')),
      'All’esterno servono stabilizzanti {{c:delcurto:269}}.'),
  ],
  pro: [
    'È estremamente versatile e si lavora in moltissimi modi {{c:lefteri:156}}.',
    'Resiste bene agli agenti chimici {{c:lefteri:156}} {{c:delcurto:269}}.',
    'È ignifugo di natura {{c:delcurto:269}}.',
    'Costa poco, ha un prezzo stabile ed è disponibile ovunque {{c:lefteri:156-157}}.',
    'Resiste all’usura ed è riciclabile {{c:lefteri:156}}.'
  ],
  contro: [
    'Produzione e smaltimento destano preoccupazioni per la salute {{c:lefteri:156}}.',
    'È associato all’idea di prodotto economico {{c:lefteri:156}}.',
    'Resiste poco ai raggi UV e al calore {{c:lefteri:156}} {{c:delcurto:269}}.'
  ],
  applicazioni: [
    'È difficile riassumerne gli usi: manopole per biciclette stampate per immersione, similpelle, tubi da giardino e di scarico, pavimenti, cavi elettrici, «pelle artificiale» per la cura delle ustioni, visiere, impermeabili, carte di credito e giocattoli gonfiabili. Il PVC rigido, PVC-U, si usa molto in edilizia, per esempio nei telai delle finestre {{c:lefteri:157}}.',
    'Da anni si usa anche in ambito medico, per le sacche del sangue: secondo l’industria i plastificanti ne allungano perfino la conservazione {{c:lefteri:156}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'estrusione' },
    { nome: 'stampaggio rotazionale', gemello: 'stampaggio-rotazionale' },
    { nome: 'stampaggio a iniezione', gemello: 'stampaggio-iniezione' },
    { nome: 'soffiaggio', gemello: 'soffiaggio' },
    { nome: 'calandratura' },
    { nome: 'stampaggio per immersione', gemello: 'stampaggio-immersione' },
    { nome: 'saldatura a ultrasuoni', gemello: 'saldatura-ultrasuoni' },
    { nome: 'saldatura ad alta frequenza' }
  ], fonte: '{{c:lefteri:156}}' },
  provenienza: [
    '**Provenienza.** È disponibile da molti fornitori in tutto il mondo {{c:lefteri:157}}.',
    '**Costo.** 0,85 €/kg {{c:lefteri:157}}; 1,00 €/kg, valore indicativo {{c:delcurto:269}} {{c:delcurto:275}}.',
    '**Sostenibilità.** Quando il PVC si produce, si rifonde per il riciclo o si incenerisce emette diossine, soprattutto per il composto di cloro che ne è parte importante. Sono discussi anche gli additivi: gli stabilizzanti contengono metalli pesanti come piombo e bario, i plastificanti sostanze che alterano il sistema ormonale. I produttori lavorano per ridurre le diossine e usare stabilizzanti organici. Nel simbolo di riciclo porta il numero 3 {{c:lefteri:156}}.'
  ],
  dubbi: [],
  famiglia: 'Polimeri amorfi, uno dei polimeri «di massa» {{c:delcurto:269}}.'
}));

// ======================================================================
// METALLI FERROSI (seconda parte)
// ======================================================================

// ---------- FERRO E GHISA ----------
scrivi(scheda({
  slug: 'ferro', nome: 'Ferro e ghisa', sigla: 'Fe', nomeOriginale: 'Iron (Fe)',
  sintesi: 'Uno degli elementi più abbondanti e uno dei materiali più antichi: oggi si usa soprattutto come base dell’acciaio, e da solo quasi solo in getti di ghisa o come ferro battuto {{c:lefteri:194}}.',
  inBreve: [
    'Il ferro ha segnato un momento della storia umana: lavorandolo si sono potuti fare nuovi utensili per trasformare il mondo. Oltre che come base dell’{{l:acciaio|acciaio}}, però, oggi un progettista lo sceglie di rado allo stato grezzo {{c:lefteri:194}}.',
    'Allo stato grezzo si lavora in getti o come ferro battuto, termine che indica il metallo «lavorato», cioè formato: il ferro battuto è in genere più tenace e meno fragile della ghisa. Il carbonio è l’aggiunta che più ne cambia le proprietà: in generale più carbonio c’è, più il materiale è fragile {{c:lefteri:194}}.',
    'Culturalmente è visto come un materiale rozzo, non raffinato, scelto non per la bellezza ma per le prestazioni e per il suo peso; la superficie grigia e ruvida lo lega all’industria {{c:lefteri:194}}. Puro è molto duttile, si corrode facilmente ed è magnetico {{c:lefteri:195}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Il ferro puro cambia struttura cristallina con la temperatura: a temperatura ambiente è ferrite, con reticolo cubico a corpo centrato; a 911 °C diventa austenite, cubica a facce centrate; a 1392 °C torna cubica a corpo centrato fino alla fusione {{c:delcurto:121}}. La temperatura di fusione è 1536 °C per una fonte {{cv:delcurto:121}} e 1538 °C per l’altra {{cv:lefteri:195}}.',
    'Non si usa mai puro, ma sempre in lega con il carbonio e altri elementi: sotto il 2,06% di carbonio si ha un acciaio, sopra una ghisa {{c:delcurto:121}}. La {{t:ghisa|lega di ferro e carbonio con un tenore di carbonio tra il 2,06 e il 4%, che contiene in genere anche silicio}} fonde più facilmente dell’acciaio e si cola anche in forme complesse, resiste bene alla corrosione atmosferica e costa poco; però è fragile, ha basse caratteristiche meccaniche e non si deforma plasticamente, né a caldo né a freddo {{c:delcurto:128}}.',
    'Le ghise si classificano secondo la forma del carbonio: bianche, con carbonio legato al ferro come cementite; grigie, con lamelle di {{l:grafite|grafite}}; malleabili, con noduli; sferoidali, con sferoidi regolari; conchigliate, grigie dentro e bianche in superficie; legate, con aggiunte di altri elementi {{c:delcurto:128-129}}. Le grigie sono le più diffuse {{c:delcurto:129}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Densità del ferro e degli altri metalli principali', unita: 'g/cm³',
      didascalia: 'Densità dei sei metalli principali {{c:delcurto:121}}. Il ferro è tra i più pesanti, poco sotto il rame.',
      voci: [
        voce('Ferro', v('7,9', 'g/cm³', D(121)), { evidenzia: true }),
        voce('Rame', v('8,9', 'g/cm³', D(121))),
        voce('Alluminio', v('2,7', 'g/cm³', D(121))),
        voce('Titanio', v('4,5', 'g/cm³', D(121))),
        voce('Magnesio', v('1,7', 'g/cm³', D(121))),
        voce('Zinco', v('7,1', 'g/cm³', D(121)))
      ] }
  ],
  proprieta: [
    riga('densita', v('pesante', '', L(194)), [v('7,9', 'g/cm³', D(121), { nota: 'tabella dei metalli' }), v('7,87', 'g/cm³', D(121), { nota: 'nel testo' })]),
    riga('modulo', v('elevata rigidità', '', L(195)), v('200', 'GPa', D(121), { nota: 'valore indicativo per il metallo commercialmente puro o in lega commerciale' })),
    riga('resistenza', v('molto resistente; buona resistenza a compressione', '', L('194-195')), v('400', 'MPa', D(121), { nota: 'sforzo di rottura indicativo; nelle ghise grigie 100–350 MPa {{c:delcurto:129}}' }),
      'Le ghise resistono molto a compressione, a volte più degli acciai {{c:delcurto:130}}.'),
    riga('allungamento', v('puro è molto duttile', '', L(195)), ND),
    riga('tenacita', v('la ghisa è relativamente fragile; il ferro battuto è più tenace', '', L(194)), v('le ghise sono fragili', '', D('128,130'))),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, v('78,2', 'W/m K', D(121))),
    riga('durabilita', v('scarsa resistenza alla corrosione: puro si corrode facilmente', '', L('194-195')), v('le ghise resistono bene alla corrosione atmosferica', '', D(128)),
      'Vedi la pagina {{l:corrosione|La corrosione}} {{c:lefteri:194}}.'),
    riga('ottiche', v('grigio lucente, superficie ruvida', '', L(194)), ND),
    riga('costo', v('il metallo meno costoso', '', L(195)), v('le ghise costano relativamente poco', '', D(128)),
      'I getti in ghisa grigia sono i meno costosi: per pezzi di forma complessa conviene considerarli per primi {{c:delcurto:129}}.'),
  ],
  pro: [
    'Si lavora in molti modi {{c:lefteri:194}}.',
    'Costa poco {{c:lefteri:194-195}} {{c:delcurto:128}}.',
    'È molto resistente, soprattutto a compressione {{c:lefteri:194-195}} {{c:delcurto:130}}.',
    'Le ghise grigie smorzano le vibrazioni {{c:delcurto:129}}.',
    'È riciclabile {{c:lefteri:194}}.'
  ],
  contro: [
    'L’estrazione ha un forte impatto ambientale {{c:lefteri:194}}.',
    'La ghisa è fragile {{c:lefteri:194}} {{c:delcurto:128}}.',
    'Il ferro resiste poco alla corrosione {{c:lefteri:194}}.',
    'La ghisa non si deforma plasticamente, né a caldo né a freddo {{c:delcurto:128}}.'
  ],
  applicazioni: [
    'La ghisa è stata il materiale della rivoluzione industriale: ponti, edifici, macchine, trasporti; la torre Eiffel è in ferro battuto. Oggi si usa per pentole, tombini e limatura di ferro magnetica {{c:lefteri:195}}.',
    'Le ghise grigie servono dove contano peso e basso costo, come nei contrappesi degli ascensori; per tombini e griglie stradali, corpi di pompe e turbine, tubi per acqua dolce; per i basamenti dei motori, grazie allo smorzamento delle vibrazioni {{c:delcurto:129}}; per alberi di trasmissione e ingranaggi, grazie alla resistenza a compressione {{c:delcurto:130}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione del ferro battuto' },
    { nome: 'colata in getti' }
  ], fonte: '{{c:lefteri:194}}' },
  provenienza: [
    '**Provenienza.** È uno degli elementi più abbondanti della Terra. Secondo lo US Geological Survey la Cina produce quasi metà del ferro del mondo, che nel 2011 era di 700 milioni di tonnellate {{c:lefteri:194-195}}.',
    '**Costo.** Il prezzo varia con il tipo, ma in genere è il metallo meno costoso {{c:lefteri:195}}.',
    '**Sostenibilità.** L’impatto ambientale viene soprattutto dall’estrazione del minerale e dal calore necessario per trasformarlo {{c:lefteri:194}}.'
  ],
  conflitti: ['temperatura di fusione del ferro: 1536 °C (delcurto p. 121) | 1538 °C (lefteri p. 195)'],
  dubbi: [],
  famiglia: 'Metalli ferrosi {{c:delcurto:121}}.'
}));

// ---------- MOLIBDENO ----------
scrivi(scheda({
  slug: 'molibdeno', nome: 'Molibdeno', sigla: 'Mo', nomeOriginale: 'Molybdenum (Mo)',
  sintesi: 'Un metallo che si usa quasi sempre in lega: ha una delle temperature di fusione più alte e rende gli acciai più duri, resistenti e protetti dalla corrosione {{c:lefteri:196}}.',
  inBreve: [
    'Il molibdeno è quasi sempre parte di una lega, e interessa per la funzione più che per l’aspetto. Ha una delle temperature di fusione più alte tra i metalli e, con il carbonio, è uno degli elementi più efficaci per indurire gli acciai: come il {{l:tungsteno|tungsteno}}, che spesso sostituisce, ne aumenta la durezza, ma ne serve meno {{c:lefteri:196}}.',
    'In piccole quantità, con il vanadio, aumenta la resistenza a trazione e la tenacità dell’{{l:acciaio|acciaio}} e la sua resistenza a fatica: per esempio nelle lame di alcuni coltelli da cucina in {{l:acciaio-inox|acciaio inossidabile}}, temprati per avere un filo duro e tagliente che non si macchia {{c:lefteri:196}}.',
    'Negli acciai inossidabili la resistenza alla corrosione viene dal {{l:cromo|cromo}}, che forma un sottile film protettivo; il molibdeno rende questo film più forte, lo aiuta a riformarsi in fretta se si danneggia e aumenta la resistenza alla corrosione per vaiolatura e in fessura {{c:lefteri:196}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Negli acciai il molibdeno è uno degli elementi aggiunti apposta per migliorare proprietà specifiche, insieme a cromo e {{l:nichel|nichel}} {{c:delcurto:122}}. Negli acciai speciali da costruzione migliora la temprabilità e la resistenza alla fragilità da rinvenimento {{c:delcurto:124}}.',
    'Negli inossidabili austenitici, il 2–3% di molibdeno migliora la resistenza alla corrosione localizzata, per vaiolatura o in fessura: è l’acciaio AISI 316 {{c:delcurto:126}}. Gli inossidabili duplex ne contengono fino al 4% {{c:delcurto:127}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Temperatura di fusione del molibdeno e di altri metalli', unita: '°C',
      didascalia: 'Il molibdeno fonde a 2610 °C e il ferro a 1538 °C {{c:lefteri:195}} {{c:lefteri:197}}; per gli altri metalli i valori vengono dalla tabella dei metalli principali {{c:delcurto:121}}.',
      voci: [
        voce('Molibdeno', v('2610', '°C', L(197)), { evidenzia: true }),
        voce('Ferro', v('1538', '°C', L(195))),
        voce('Titanio', v('1668', '°C', D(121))),
        voce('Rame', v('1083', '°C', D(121))),
        voce('Alluminio', v('660', '°C', D(121)))
      ] },
    { id: 'confronto', titolo: 'Costo dei metalli ferrosi', unita: '€/kg', scalaLog: true,
      didascalia: 'Prezzo al kg; dove la fonte dà un intervallo la barra arriva al valore più alto. Per il ferro non c’è un prezzo numerico {{c:lefteri:195-201}}. Scala logaritmica.',
      voci: [
        voce('Molibdeno', v('57–76', '£/kg', L(197)), { evidenzia: true }),
        voce('Acciaio inossidabile', v('3,20', '£/kg', L(199))),
        voce('Acciaio', v('0,40–0,60', '£/kg', L(201)))
      ] }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', v('elevata rigidità', '', L(197)), ND),
    riga('resistenza', v('elevata resistenza a trazione, anche ad alte temperature', '', L('196-197')), ND),
    riga('allungamento', v('duttile', '', L(197)), ND),
    riga('tenacita', v('in piccole quantità aumenta la tenacità dell’acciaio', '', L(196)), v('negli acciai speciali riduce la fragilità da rinvenimento', '', D(124))),
    riga('tmax', v('resiste a temperature molto alte', '', L(196)), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('buona resistenza alla corrosione', '', L('196-197')), v('il 2–3% negli inox migliora la resistenza alla corrosione localizzata', '', D(126)),
      'Dove si teme la corrosione localizzata si sceglie un inox al molibdeno, come l’AISI 316 {{c:delcurto:126}}.'),
    riga('ottiche', ND, ND),
    riga('costo', v('57–76', '£/kg', L(197)), ND, 'È di gran lunga il più costoso dei metalli ferrosi {{c:lefteri:197}} {{c:lefteri:199}} {{c:lefteri:201}}.'),
  ],
  pro: [
    'Ha un’elevata resistenza a trazione {{c:lefteri:196}}.',
    'Resiste a temperature molto alte {{c:lefteri:196}}.',
    'È rigido {{c:lefteri:196}}.',
    'È adatto al contatto con gli alimenti e resiste alla corrosione {{c:lefteri:196}}.'
  ],
  contro: [
    'Non si indurisce con i trattamenti termici {{c:lefteri:196}}.',
    'È relativamente costoso {{c:lefteri:196}}.'
  ],
  applicazioni: [
    'Uno degli usi più curiosi è nelle piastre delle corazze dei carri armati; uno dei principali è sostituire il tungsteno negli acciai rapidi. In lega aumenta la durezza dell’acciaio ad alta temperatura, per esempio negli utensili da taglio. L’uso di gran lunga più importante è negli acciai strutturali, anche per i rivestimenti dei grattacieli {{c:lefteri:197}}.',
    'Tra i derivati ci sono acciai al nichel-cromo-molibdeno e gli acciai inossidabili duplex {{c:lefteri:197}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'trafilatura in lamine e fili' },
    { nome: 'piegatura', gemello: 'piegatura-pressa' },
    { nome: 'punzonatura', gemello: 'punzonatura-tranciatura' },
    { nome: 'stampaggio della lamiera', gemello: 'stampaggio-lamiera' },
    { nome: 'imbutitura', gemello: 'imbutitura-profonda' },
    { nome: 'tornitura in lastra', gemello: 'tornitura-lastra' },
    { nome: 'spruzzatura termica' },
    { nome: 'stampaggio a iniezione di metalli', gemello: 'mim' },
    { nome: 'brasatura', gemello: 'brasatura' }
  ], fonte: '{{c:lefteri:196}}' },
  provenienza: [
    '**Provenienza.** Si produce soprattutto negli Stati Uniti; altri produttori sono Norvegia, Cina, Cile, Messico e Perù. Si estrae come minerale principale ma si recupera anche come sottoprodotto delle miniere di {{l:rame|rame}} e tungsteno {{c:lefteri:197}}.',
    '**Costo.** 74,41–99,22 €/kg {{c:lefteri:197}}.',
    '**Sostenibilità.** Lo US Geological Survey stimava nel 2012 riserve note di circa 20 milioni di tonnellate. Il molibdeno non si recupera dai rottami di acciaio, ma riciclando gli acciai legati una parte viene riutilizzata: fino al 30% dell’offerta. Rispetto ad altri metalli pesanti è poco tossico, per questo si usa negli impianti per alimenti {{c:lefteri:197}}.'
  ],
  dubbi: [],
  famiglia: 'Metalli: si usa quasi sempre in lega, soprattutto negli acciai; per questo la classificazione per provenienza lo mette tra i ferrosi {{c:lefteri:196}} {{c:delcurto:122}}.'
}));

// ---------- ACCIAIO INOSSIDABILE ----------
scrivi(scheda({
  slug: 'acciaio-inox', nome: 'Acciaio inossidabile', sigla: 'inox', nomeOriginale: 'Stainless Steel',
  sintesi: 'Un acciaio al cromo, spesso con nichel, che non arrugginisce: tenace, lucidabile a specchio e resistente al calore, ma più costoso e difficile da lavorare a freddo {{c:lefteri:198-199}}.',
  inBreve: [
    'Usare l’acciaio inossidabile per il retro di un lettore musicale fu una scelta audace: è bello, ma si ammacca e si graffia facilmente. Quel materiale «vero» al posto della plastica ha cambiato le attese sui materiali dell’elettronica di consumo {{c:lefteri:198}}.',
    'Brevettato nel 1914, ha aperto un nuovo linguaggio per i prodotti. Deve il suo nome al {{l:cromo|cromo}}, che forma sulla superficie un film di ossido invisibile, tenace e capace di riformarsi, rafforzato dal {{l:molibdeno|molibdeno}} {{c:lefteri:198}}.',
    'Pur essendo solo il 2% della produzione di {{l:acciaio|acciaio}}, gli inossidabili sono una delle classi di maggiore interesse: con almeno il 12% di cromo il materiale si passiva, cioè si copre di un film di ossido sottilissimo che lo protegge dalla corrosione {{c:delcurto:124-125}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'Si indica spesso con le percentuali di cromo e {{l:nichel|nichel}}: 18/10 vuol dire 18% di cromo e 10% di nichel, l’elemento che dà la lucentezza argentea. Il 18/0 costa molto meno ed è il materiale della maggior parte delle posate; il 18/10 protegge meglio dalla corrosione e ha una lucentezza più morbida. Entrambi vanno in lavastoviglie {{c:lefteri:198}}.',
    'Si distinguono quattro famiglie. Gli {{t:austenitici|acciai inossidabili con struttura cristallina cubica a facce centrate, in genere al cromo e nichel: i più resistenti alla corrosione}} sono oltre il 60% della produzione; il più tipico è l’AISI 304, cioè il 18/8 o 18/10, e con il 2–3% di molibdeno si ha l’AISI 316 {{c:delcurto:125-126}}. Non si temprano: diventano più resistenti solo se deformati a freddo {{c:delcurto:126-127}}.',
    'I ferritici, come l’AISI 430 con il 17% di cromo, non contengono nichel e costano meno, ma resistono meno alla corrosione. I martensitici, con l’11,5–13% di cromo, sono i più resistenti meccanicamente. I duplex sono per metà austenitici e per metà ferritici {{c:delcurto:127}}. In generale gli austenitici resistono meglio alla corrosione e costano di più; i martensitici hanno le caratteristiche meccaniche migliori {{c:delcurto:126}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Limite elastico degli acciai inossidabili', unita: 'MPa',
      didascalia: 'Limite elastico tipico delle famiglie di acciaio inossidabile {{c:delcurto:127}}, confrontato con gli acciai da costruzione {{c:delcurto:123-124}}. Dove la fonte dà un intervallo o un valore massimo la barra arriva al valore più alto.',
      voci: [
        voce('Inox austenitici', v('circa 200', 'MPa', D(127)), { evidenzia: true }),
        voce('Austenitici incruditi', v('fino a 800–1000', 'MPa', D(127)), { numero: 1000, evidenzia: true }),
        voce('Inox ferritico AISI 430', v('300', 'MPa', D(127)), { evidenzia: true }),
        voce('Inox martensitico AISI 410', v('fino a 1000', 'MPa', D(127)), { numero: 1000, evidenzia: true }),
        voce('Acciai di base', v('300', 'MPa', D(123))),
        voce('Acciai di qualità', v('450', 'MPa', D(124)))
      ] }
  ],
  proprieta: [
    riga('densita', v('elevata: è pesante', '', L(199)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('molto resistente', '', L(198)), v('200–1000', 'MPa', D(127), { nota: 'limite elastico: circa 200 negli austenitici, fino a 1000 nei martensitici' }),
      'Negli austenitici la resistenza si alza solo deformandoli a freddo: fino a 800–1000 MPa in barre e lamiere {{c:delcurto:127}}.'),
    riga('allungamento', ND, v('gli austenitici sono i più deformabili', '', D(126))),
    riga('tenacita', v('eccellente', '', L('198-199')), ND),
    riga('tmax', v('resiste alle alte temperature', '', L('198-199')), ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('non si corrode', '', L(199)), v('ottima resistenza alla corrosione, con almeno il 12% di cromo', '', D(124)),
      'Per ambienti aggressivi meglio un austenitico; il 316 al molibdeno resiste anche alla corrosione localizzata {{c:delcurto:126}}.'),
    riga('ottiche', v('si lucida a specchio; lucentezza argentea', '', L('198-199')), v('scelto anche per particolari qualità estetiche', '', D(124))),
    riga('costo', v('3,20', '£/kg', L(199)), v('gli austenitici sono i più costosi, per il nichel', '', D(126))),
  ],
  pro: [
    'Non si corrode {{c:lefteri:199}} {{c:delcurto:124}}.',
    'È tenacissimo {{c:lefteri:198-199}}.',
    'Si lucida a specchio e si finisce bene {{c:lefteri:198-199}}.',
    'Resiste alle alte temperature {{c:lefteri:198-199}}.',
    'Si lavora in molti modi ed è riciclabile {{c:lefteri:198-199}}.'
  ],
  contro: [
    'Costa più degli altri acciai {{c:lefteri:198-199}}.',
    'È difficile da lavorare a freddo perché è duro {{c:lefteri:198-199}}.',
    'È pesante {{c:lefteri:199}}.',
    'Si ammacca e si graffia {{c:lefteri:198}}.'
  ],
  applicazioni: [
    'Si usa dove c’è rischio di corrosione e serve resistenza al calore: attrezzature da cucina, stoviglie, architettura, componenti di motori, elementi di fissaggio, utensili e stampi. Uno degli usi più scenografici sono i pannelli scintillanti in cima al Chrysler Building a Manhattan; ha anche la proprietà di togliere gli odori dalla pelle, per cui se ne fanno «saponette» per pulire le mani {{c:lefteri:199}}.',
    'Le applicazioni principali sono nell’industria chimica, alimentare e farmaceutica, nell’arredamento e nei casalinghi {{c:delcurto:124}}. I martensitici servono per coltelli ad alta capacità di taglio, palette di turbine, parti di valvole e cuscinetti {{c:delcurto:127}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'piegatura', gemello: 'piegatura-pressa' },
    { nome: 'forgiatura', gemello: 'forgiatura' },
    { nome: 'imbutitura profonda', gemello: 'imbutitura-profonda' },
    { nome: 'laminazione' }
  ], fonte: '{{c:lefteri:199}}' },
  provenienza: [
    '**Provenienza.** Secondo lo US Geological Survey, nel 2011 il consumo mondiale di acciaio era previsto in 1398 milioni di tonnellate {{c:lefteri:199}}. Gli inossidabili sono il 2% della produzione di acciaio {{c:delcurto:124}}.',
    '**Costo.** 4,18 €/kg {{c:lefteri:199}}.',
    '**Sostenibilità.** È riciclabile {{c:lefteri:198}}.'
  ],
  dubbi: [],
  famiglia: 'Metalli ferrosi: acciai inossidabili, leghe di ferro, carbonio e cromo, spesso con nichel {{c:delcurto:124}}.'
}));

// ======================================================================
// VETRI (seconda parte)
// ======================================================================
const vociShock = ev => [
  voce('Sodico-calcico', v('50', '°C', D(203)), ev === 'sodico' ? { evidenzia: true } : {}),
  voce('Borosilicato', v('150', '°C', D(203)), ev === 'boro' ? { evidenzia: true } : {}),
  voce('Di silice', v('1000', '°C', D(203)))
];

// ---------- BOROSILICATO ----------
scrivi(scheda({
  slug: 'borosilicato', nome: 'Vetro borosilicato', sigla: '', nomeOriginale: 'Borosilicate (aka Pyrex®)',
  sintesi: 'Un vetro tecnico più che di lusso: resiste agli agenti chimici e soprattutto agli sbalzi di temperatura, per questo è il vetro da laboratorio e da forno {{c:lefteri:234}}.',
  inBreve: [
    'Non ha la brillantezza del {{l:vetro-sodocalcico|vetro sodico-calcico}} o del cristallo, ma negli ultimi cento anni ha dato un contributo enorme alla tecnologia. Le sue due qualità principali sono l’alta resistenza chimica e la capacità di sopportare forti sbalzi di temperatura {{c:lefteri:234}}.',
    'Fu inventato da Otto Schott ed è il materiale del marchio Pyrex®, sviluppato da Corning nel 1915. Senza un vetro capace di reggere la differenza di temperatura tra l’interno della lampadina e l’esterno, la lampadina a incandescenza non si sarebbe potuta produrre in serie {{c:lefteri:234}}.',
    'La resistenza agli shock termici è ottima soprattutto grazie al basso coefficiente di dilatazione termica; anche la resistenza chimica è buona {{c:delcurto:196}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La composizione non è la stessa nelle due fonti. Per una è fatto soprattutto di {{l:silice|silice}} (70–80%) e anidride borica (7–13%), con piccole quantità di ossidi di sodio e potassio e di ossido di alluminio {{cv:lefteri:234}}. Per l’altra contiene l’80,5% di silice, il 13% di anidride borica, il 4% di ossido di sodio e il 2% di ossido di alluminio {{cv:delcurto:195}}.',
    'In acqua e negli acidi perde solo pochissimi ioni: sulla superficie si forma uno strato sottile di silice, con pochi pori, che impedisce ulteriori attacchi {{c:lefteri:234}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Resistenza agli shock termici di tre vetri', unita: '°C',
      didascalia: 'Sbalzo di temperatura che i tre vetri sopportano {{c:delcurto:203}}: il borosilicato resiste tre volte più del sodico-calcico, grazie alla bassa dilatazione termica {{c:delcurto:196}}.',
      voci: vociShock('boro') }
  ],
  proprieta: [
    riga('densita', v('meno denso del vetro sodico-calcico', '', L(235)), ND),
    riga('modulo', ND, v('60–90', 'GPa', D(201), { nota: 'per i vetri in genere: dipende poco dalla composizione' })),
    riga('resistenza', v('più resistente del vetro sodico-calcico', '', L(235)), v('14–175', 'MPa', D(201), { nota: 'a trazione, per la maggior parte dei prodotti commerciali in vetro' })),
    riga('allungamento', ND, v('solido quasi perfettamente elastico', '', D(201))),
    riga('tenacita', ND, v('fragile', '', D(192))),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, v('1,17', 'W/m °C', D(203), { nota: 'a 0 °C' })),
    riga('durabilita', v('resiste agli agenti chimici meglio della maggior parte dei metalli, anche a lungo a 100 °C', '', L(235)), v('buona resistenza chimica', '', D(196))),
    riga('ottiche', v('meno brillante del sodico-calcico e del cristallo', '', L(234)), ND),
    riga('costo', v('più caro del vetro sodico-calcico', '', L(235)), ND),
  ],
  pro: [
    'Resiste molto bene agli sbalzi di temperatura {{c:lefteri:234-235}} {{c:delcurto:196}}.',
    'Resiste agli agenti chimici {{c:lefteri:234}} {{c:delcurto:196}}.',
    'È più resistente del vetro sodico-calcico {{c:lefteri:234-235}}.',
    'Ha bassi costi di produzione {{c:lefteri:234}}.'
  ],
  contro: [
    'Non ha la brillantezza di altri vetri {{c:lefteri:234}}.',
    'Costa di più del vetro sodico-calcico {{c:lefteri:234-235}}.'
  ],
  applicazioni: [
    'Si usa molto nell’industria chimica per le attrezzature di laboratorio, per contenitori farmaceutici, per l’illuminazione ad alta intensità e, come fibra di vetro, per rinforzare tessuti e plastiche. In casa è il vetro delle pirofile e delle stoviglie da forno {{c:lefteri:235}}.',
    'È il materiale della stoviglieria resistente al calore {{c:delcurto:196}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'lavorazione al tornio da tubo di vetro', gemello: 'lavorazione-lume' },
    { nome: 'produzione in grande serie' }
  ], fonte: '{{c:lefteri:234}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque in varie forme, anche lastre e tubi semilavorati per la lavorazione a lume {{c:lefteri:235}}.',
    '**Costo.** Più caro del vetro sodico-calcico {{c:lefteri:235}}.',
    '**Sostenibilità.** Acqua e acidi ne estraggono solo pochissimi ioni, e lo strato di silice che si forma in superficie lo protegge da ulteriori attacchi {{c:lefteri:234}}.'
  ],
  conflitti: ['composizione: SiO2 70–80%, B2O3 7–13% (lefteri p. 234) | SiO2 80,5%, B2O3 13%, Na2O 4%, Al2O3 2% (delcurto p. 195, Tab. 9.1)'],
  dubbi: [],
  famiglia: 'Ceramici, famiglia dei vetri: il terzo grande gruppo di vetri {{c:lefteri:234}} {{c:delcurto:194}}.'
}));

// ---------- VETRO AL PIOMBO ----------
scrivi(scheda({
  slug: 'vetro-piombo', nome: 'Vetro al piombo', sigla: '', nomeOriginale: 'Lead Glass (aka Crystal or Lead Crystal)',
  sintesi: 'Il cristallo: un vetro pesante, brillante e tenero, che si taglia e si incide bene e si riconosce dal suono limpido quando lo si colpisce {{c:lefteri:236-237}}.',
  inBreve: [
    'Il vetro al piombo, o cristallo, è un materiale che si definisce con il suono: il «ping» limpido è il modo in cui molti ne giudicano la qualità. È associato al lusso, a diamanti e perle, all’ostentazione {{c:lefteri:236}}.',
    'Si ottiene aggiungendo ossido di piombo, che prende il posto della calce del {{l:vetro-sodocalcico|vetro sodico-calcico}}. Il piombo dà un indice di rifrazione più alto, cioè più brillantezza, e una superficie più tenera; la limpidezza e la morbidezza, insieme a molatura, taglio e incisione, danno l’effetto del cristallo {{c:lefteri:236}}.',
    'Sostituendo il piombo ai metalli alcalini o alcalino-terrosi si ottengono vetri che rammolliscono a temperature più basse, con peso specifico e indice di rifrazione più alti: costano di più, ma sono più facili da lavorare e da formare {{c:delcurto:196}}.'
  ],
  struttura: { titolo: 'Com’è fatto', paragrafi: [
    'La qualità del cristallo si classifica in base alla percentuale di ossido di piombo, con nomi come vetro cristallo, cristallo al piombo pressato, cristallo al piombo e pieno cristallo al piombo {{c:lefteri:236}}. Il pieno cristallo inglese ne contiene il 30%; per essere chiamato cristallo al piombo un vetro ne deve avere almeno il 24% {{c:lefteri:236}}.',
    'Secondo l’altra fonte i vetri al piombo contengono il 51–56% di {{l:silice|silice}} e il 30–34% di ossido di piombo {{c:delcurto:195}}. I vetri al piombo per la schermatura delle radiazioni arrivano al 65% di ossido di piombo {{c:lefteri:237}}.'
  ] },
  schemi: [
    { id: 'confronto', titolo: 'Ossido di piombo nei vetri al piombo', unita: '%',
      didascalia: 'Percentuale di ossido di piombo: minimo per chiamare un vetro «cristallo al piombo», pieno cristallo inglese {{c:lefteri:236}}, composizione tipica dei vetri al piombo {{c:delcurto:195}}, vetro per schermare le radiazioni {{c:lefteri:237}}. Dove la fonte dà un intervallo la barra arriva al valore più alto.',
      voci: [
        voce('Minimo per il cristallo', v('24', '%', L(236)), { evidenzia: true }),
        voce('Pieno cristallo inglese', v('30', '%', L(236)), { evidenzia: true }),
        voce('Vetri al piombo', v('30–34', '%', D(195)), { numero: 34, evidenzia: true }),
        voce('Schermatura radiazioni', v('65', '%', L(237)), { evidenzia: true })
      ] }
  ],
  proprieta: [
    riga('densita', v('uno dei vetri più pesanti', '', L(237)), v('peso specifico più alto', '', D(196))),
    riga('modulo', v('bassa rigidità rispetto agli altri vetri', '', L(237)), v('60–90', 'GPa', D(201), { nota: 'per i vetri in genere: dipende poco dalla composizione' })),
    riga('resistenza', ND, v('14–175', 'MPa', D(201), { nota: 'a trazione, per la maggior parte dei prodotti commerciali in vetro' })),
    riga('allungamento', ND, v('solido quasi perfettamente elastico', '', D(201))),
    riga('tenacita', ND, v('fragile', '', D(192))),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('tenero: si incide facilmente', '', L(237)), v('suscettibile agli shock termici', '', D(203)),
      'Resiste agli sbalzi di temperatura meno del borosilicato e della vetroceramica {{c:lefteri:237}}.'),
    riga('ottiche', v('alto indice di rifrazione, quindi molto limpido e brillante', '', L(237)), v('alto indice di rifrazione', '', D('195-196,205'))),
    riga('costo', v('relativamente costoso, più del vetro sodico-calcico', '', L(237)), v('più costoso', '', D(196))),
  ],
  pro: [
    'È molto limpido e brillante {{c:lefteri:236-237}} {{c:delcurto:196}}.',
    'Si incide e si lavora facilmente {{c:lefteri:236}} {{c:delcurto:196}}.',
    'Per formarlo serve meno energia che per altri vetri {{c:lefteri:236}}.'
  ],
  contro: [
    'È relativamente poco rigido {{c:lefteri:236-237}}.',
    'Costa relativamente molto {{c:lefteri:236-237}}.',
    'Resiste poco agli shock termici {{c:lefteri:236}} {{c:delcurto:203}}.'
  ],
  applicazioni: [
    'Per la sua limpidezza è spesso scelto per bicchieri, vasi, vasellame decorativo in vetro tagliato e posacenere. Si usa anche in componenti ottici e nei tubi al neon {{c:lefteri:237}}.',
    'Le applicazioni tipiche sono la cristalleria e gli schermi contro le radiazioni, come i raggi X {{c:delcurto:195-196}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'soffiatura a mano', gemello: 'soffiatura-vetro' },
    { nome: 'pressatura' },
    { nome: 'estrusione' },
    { nome: 'taglio e incisione', gemello: 'taglio-vetro' }
  ], fonte: '{{c:lefteri:236}}' },
  provenienza: [
    '**Provenienza.** È disponibile ovunque {{c:lefteri:237}}.',
    '**Costo.** Relativamente costoso {{c:lefteri:237}}.',
    '**Sostenibilità.** Si forma a temperature più basse e richiede meno energia. Il piombo è un rischio noto per la salute, ma nel cristallo è legato nella struttura chimica e non è pericoloso {{c:lefteri:236}}.'
  ],
  dubbi: ['Nella Tab. 9.1 del Del Curto (p. 195) la colonna dei vetri al piombo riporta «12–16» sia per K₂O sia per «FeO₃»: la seconda riga sembra un refuso. Non è stata usata.'],
  famiglia: 'Ceramici, famiglia dei vetri {{c:delcurto:194}}.'
}));

// ---------- ALLUMINOSILICATO ----------
scrivi(scheda({
  slug: 'alluminosilicato', nome: 'Vetro alluminosilicato', sigla: '', nomeOriginale: 'Aluminosilicate Glass',
  sintesi: 'Il vetro degli schermi tattili: rinforzato chimicamente, è sottile, leggero, molto resistente e difficile da graffiare {{c:lefteri:238}}.',
  inBreve: [
    'Le nostre interazioni con il mondo passano sempre più attraverso una lastra di vetro: telefoni, tablet, computer, televisori. Il vetro alluminosilicato è più duro e più resistente ai graffi del {{l:pc|policarbonato}} e si usa sempre di più per gli schermi tattili {{c:lefteri:238}}.',
    'Il rinforzo chimico per scambio ionico, insieme al 20% di ossido di alluminio, trasforma un normale {{l:vetro-sodocalcico|vetro sodico-calcico}} in un vetro molto resistente, che si può fare più sottile {{c:lefteri:238}}.',
    'È sei volte più resistente del vetro sodico-calcico non trattato, si flette come una plastica, resiste ai graffi e, poiché ne serve meno, è molto più leggero del vetro convenzionale {{c:lefteri:238}}.'
  ],
  schemi: [
    { id: 'confronto', titolo: 'Ossido di alluminio in alcuni vetri', unita: '%',
      didascalia: 'Percentuale di ossido di alluminio: nel vetro alluminosilicato {{c:lefteri:238}}, nel vetro sodico-calcico secondo le due fonti, che non coincidono {{cv:lefteri:232}} {{cv:delcurto:195}} e nel borosilicato {{c:delcurto:195}}. Dove la fonte dà un intervallo la barra arriva al valore più alto.',
      voci: [
        voce('Alluminosilicato', v('20', '%', L(238)), { evidenzia: true }),
        voce('Sodico-calcico (2014)', v('1–3', '%', L(232)), { numero: 3 }),
        voce('Sodico-calcico (2015)', v('1–8', '%', D(195)), { numero: 8 }),
        voce('Borosilicato', v('2', '%', D(195)))
      ] }
  ],
  proprieta: [
    riga('densita', v('più leggero del vetro convenzionale, perché se ne usa meno', '', L(238)), ND),
    riga('modulo', ND, ND),
    riga('resistenza', v('sei volte più resistente del vetro sodico-calcico non trattato', '', L(238)), ND,
      'La resistenza permette lastre più sottili e quindi più leggere {{c:lefteri:238}}.'),
    riga('allungamento', v('si flette come una plastica', '', L(238)), ND),
    riga('tenacita', v('buona resistenza a flessione', '', L(238)), ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', v('resistenza ai graffi superiore; ottima resistenza chimica', '', L(238)), ND),
    riga('ottiche', ND, ND),
    riga('costo', v('più caro del vetro normale', '', L('238-239')), ND),
  ],
  pro: [
    'È leggero e sottile {{c:lefteri:238}}.',
    'Resiste bene ai graffi {{c:lefteri:238}}.',
    'È molto resistente {{c:lefteri:238}}.',
    'Resiste molto bene agli agenti chimici {{c:lefteri:238}}.'
  ],
  contro: [
    'Esiste solo in lastre {{c:lefteri:238}}.',
    'È relativamente costoso {{c:lefteri:238}}.'
  ],
  applicazioni: [
    'Oltre agli schermi di telefoni, tablet e portatili, le lastre rinforzate si usano nelle auto per tetti apribili, schermi e vetrature, dove il vantaggio principale è il peso. Si applica anche agli elettrodomestici, per esempio sui frontali dei frigoriferi, e negli interni, come schermi e cabine degli ascensori, per ridurre il peso {{c:lefteri:238}}.',
    'Il nome commerciale più noto è Gorilla® Glass, prodotto da Corning {{c:lefteri:238-239}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'stampa grafica sulle lastre' },
    { nome: 'taglio laser', gemello: 'taglio-laser' },
    { nome: 'piegatura' },
    { nome: 'curvature composte, entro certi limiti' },
    { nome: 'laminazione con altri vetri e con plastiche' }
  ], fonte: '{{c:lefteri:239}}' },
  provenienza: [
    '**Provenienza.** È disponibile, ma da un numero limitato di fornitori {{c:lefteri:239}}.',
    '**Costo.** Più caro del vetro standard {{c:lefteri:239}}.',
    '**Sostenibilità.** Essendo più leggero, nelle auto può contribuire a ridurre i consumi di carburante {{c:lefteri:239}}.'
  ],
  dubbi: ['Il Del Curto non tratta il vetro alluminosilicato: la Tab. 9.2 (p. 195) cita gli «allumino-boro-silicati» per contenitori di farmaci e profumi, che non sono lo stesso materiale. La colonna del Del Curto è quindi quasi tutta n.d.'],
  famiglia: 'Ceramici, famiglia dei vetri: un vetro sodico-calcico con ossido di alluminio, rinforzato chimicamente {{c:lefteri:238}}.'
}));

// ---------- QUARZO PIEZOELETTRICO ----------
scrivi(scheda({
  slug: 'quarzo-piezo', nome: 'Quarzo piezoelettrico', sigla: '', nomeOriginale: 'Quartz Piezoelectrics',
  sintesi: 'Un cristallo che genera elettricità quando viene deformato e cambia forma quando è attraversato da una corrente: è già negli accendini e negli orologi, e promette di raccogliere energia dal movimento {{c:lefteri:240}}.',
  inBreve: [
    'I materiali piezoelettrici generano una carica elettrica quando vengono deformati, colpiti o piegati, oppure cambiano forma quando ricevono una carica elettrica. Sono una delle tecnologie più diffuse tra i materiali intelligenti, soprattutto per raccogliere energia {{c:lefteri:240}}.',
    'Per capire il principio basta un righello appoggiato al bordo di un tavolo e fatto vibrare: se fosse di materiale piezoelettrico, la vibrazione produrrebbe elettricità capace di accendere una luce {{c:lefteri:240}}.',
    'L’idea non è nuova: questi cristalli, estratti dal quarzo, furono scoperti negli anni Ottanta dell’Ottocento da Pierre Curie. Difficile, fino a poco tempo fa, era ottenere abbastanza elettricità da renderli utili {{c:lefteri:240}}.'
  ],
  struttura: { titolo: 'Un effetto che si trova anche nei ceramici', paragrafi: [
    'Lo stesso effetto si ritrova in alcuni ceramici elettrici: sviluppano uno sforzo sotto un campo elettrico, o viceversa, e servono per esempio nei trasduttori dei microfoni e negli accendini del gas di casa {{c:delcurto:187}}.'
  ] },
  schemi: [
    { id: 'effettoPiezo', titolo: 'L’effetto piezoelettrico nei due sensi',
      didascalia: 'A sinistra la deformazione genera una carica elettrica; a destra una carica elettrica cambia la forma del cristallo {{c:lefteri:240-241}}.' }
  ],
  proprieta: [
    riga('densita', ND, ND),
    riga('modulo', ND, ND),
    riga('resistenza', ND, ND),
    riga('allungamento', ND, ND),
    riga('tenacita', ND, ND),
    riga('tmax', ND, ND),
    riga('conducibilita-termica', ND, ND),
    riga('durabilita', ND, ND),
    riga('ottiche', ND, ND),
    riga('costo', v('relativamente economico', '', L(241)), ND),
  ],
  noteProprieta: [
    'Le due fonti non danno proprietà meccaniche o termiche del quarzo piezoelettrico: la sua caratteristica è il comportamento elettrico, generare elettricità vibrando e cambiare forma con la corrente {{c:lefteri:241}}.'
  ],
  pro: [
    'È versatile {{c:lefteri:240}}.',
    'È un materiale intelligente {{c:lefteri:240}}.',
    'Permette di ricavare energia rinnovabile dal movimento {{c:lefteri:240}}.',
    'È diffuso {{c:lefteri:240}}.'
  ],
  contro: [
    'Secondo la fonte non ha svantaggi di rilievo {{c:lefteri:240}}.'
  ],
  applicazioni: [
    'I cristalli piezoelettrici sono già molto usati in accendini per sigarette e per il gas, microfoni, dispositivi che generano suoni per sonar e ultrasuoni, tweeter degli altoparlanti e orologi al quarzo {{c:lefteri:240}}.',
    'Si possono sfruttare ovunque c’è energia meccanica sprecata, come le vibrazioni: si immaginano luci di cabina degli aerei alimentate dalle vibrazioni dei motori, pavimenti da ballo o strade che producono energia. Fibre piezoelettriche sono già state messe negli scarponi per ricaricare il GPS e negli stivali di gomma per ricaricare i telefoni a un festival musicale {{c:lefteri:240}}.'
  ],
  siLavoraCon: { processi: [
    { nome: 'cristalli naturali o sintetici' },
    { nome: 'fibre composite piezoelettriche ceramiche' }
  ], fonte: '{{c:lefteri:240-241}}' },
  provenienza: [
    '**Provenienza.** I cristalli di quarzo non sono gli unici piezoelettrici, ma i più usati. Le aziende produttrici sono poche ma in rapida crescita; il quarzo piezoelettrico si produce anche come cristallo sintetico {{c:lefteri:241}}.',
    '**Costo.** Relativamente economico {{c:lefteri:241}}.',
    '**Sostenibilità.** Produrre elettricità con i combustibili fossili ha un costo ambientale alto: convertire il movimento in energia è uno dei campi più innovativi per la sostenibilità {{c:lefteri:240-241}}.'
  ],
  dubbi: ['Il Del Curto (p. 187) parla di ceramici piezoelettrici, non del quarzo: per questo la sua colonna nella tabella è tutta n.d. e il riferimento compare solo nel riquadro.'],
  famiglia: 'Un cristallo, considerato un materiale intelligente; nella classificazione per provenienza sta tra i vetri {{c:lefteri:240}}.'
}));
