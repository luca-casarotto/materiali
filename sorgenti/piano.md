# Materiali per il design – piano del sito (Fase 1, versione 2)

Stato: **approvato il 6/12/2026** con le risposte riportate al §8. Fase 2 (tre pagine pilota) in corso.

**Cambio di impostazione (tua richiesta del 6/12/2026):** il sito segue la struttura del **Lefteri, *Materials for design*** (sezioni GROWN / OIL-BASED / MINED, sottocategorie, 112 voci). Il **Del Curto, *Materiali per il design*** diventa la fonte di integrazione: dati citati a parte nelle schede, sintesi di famiglia nelle pagine di sottocategoria e una sezione di approfondimenti per i concetti di base. La versione precedente del piano è nella cronologia della conversazione.

## 0. Verifiche sulle fonti (fatte)

| Verifica | Esito | Prova |
|---|---|---|
| OCR Del Curto | 429/429 pagine in `fonti/delcurto/pNNN.txt` (NNN = pagina PDF) | `ls fonti/delcurto/p*.txt \| wc -l` → 429 |
| Mappa pagine Del Curto | `fonti/delcurto/mappa-pagine.csv`: 391 numeri letti in intestazione, 11 aperture di capitolo dal Sommario, 11 inferite, 11 romane, 5 fuori numerazione; nessun duplicato | `node strumenti/mappa-pagine.js` |
| Pagine del libro mancanti | 24, 154, 170, 190, 206, 224, 238, 316, 326, 340 (tutte prima di un'apertura di capitolo) | `fonti/delcurto/pagine-mancanti.md` |
| Controllo dato dall'utente | p. 1 = PDF 16 ✔; p. 420 = PDF 425 ✔ | CSV |
| Sommario Del Curto | trascritto a vista dalle immagini di PDF 1–11 | `fonti/delcurto/sommario.tsv` |
| Offset Lefteri | pagina libro = PDF − 1, verificato su **tutte** le 112 voci: numero stampato e titolo in testa alla pagina PDF n+1 | 0 anomalie; campioni: PDF 15→14 (Red Cedar), 151→150 (PP), 233→232 (Soda-lime), 243→242 (Glossary) |
| Indice Lefteri | **112 voci** (non ~115): 41 GROWN, 30 OIL-BASED, 41 MINED; sottocategoria letta dall'intestazione di ogni voce | `fonti/lefteri/indice-intestazioni.txt` |
| Colophon Del Curto (PDF 429) | "© 2015, 2008 C.E.A. Casa Editrice Ambrosiana"; 1ª ed. giugno 2008, 2ª ed. settembre 2015 ✔ | `p429.txt` |
| Curatori Del Curto | non verificabili sulla scansione (manca il frontespizio); **tenuti come indicati dall'utente** (Del Curto, Marano, Pedeferri, a cura di) | risposta 1 |
| ISBN Del Curto | 978-88-08-18750-5 nell'intestazione di ogni pagina ✔ | OCR |
| Lefteri | colophon: "Published in 2014", © 2013 testo e grafica, ISBN 978 1 78067 344 8 ✔ | PDF 3 |

Strumenti: `strumenti/ocr.swift` (OCR), `strumenti/run_ocr.sh`, `strumenti/mappa-pagine.js`, `strumenti/cerca.js` (cerca un termine nel testo OCR e restituisce le pagine del libro).

**Nota sull'OCR:** tesseract non è installato. Invece di installarlo ho usato il motore OCR nativo di macOS (framework Vision, già presente: nessuna installazione). Qualità alta sul testo; i numeri vanno comunque controllati sull'immagine, come da regola. Esempio già trovato: a p. 227 l'OCR legge "3000-1000" specie, un valore quasi certamente sbagliato e da verificare.

---


---

## 1. Navigazione principale (dal Lefteri)

### 1a. Home e sezioni (4 pagine)

| Slug | Pagina | Fonte Lefteri (pagine libro) | Integrazione Del Curto |
|---|---|---|---|
| `index` | Home: che cosa offre il libro, le tre sezioni, come leggere una scheda | Introduzione, pp. 9–11 | come si sceglie un materiale (cap. 1, pp. 1–8), in breve, con link all'approfondimento |
| `grown` | Materiali coltivati (GROWN) | apertura di sezione, p. 13 | legni (cap. 11), sostenibilità (cap. 19) |
| `oil-based` | Materiali da petrolio (OIL-BASED) | apertura di sezione, p. 97 | polimeri (capp. 12–14) |
| `mined` | Materiali estratti (MINED) | apertura di sezione, p. 159 | metalli, ceramici, vetri, leganti (capp. 6, 8–10) |

Nota: il Lefteri non ha pagine introduttive per le sottocategorie, ma solo per le tre sezioni.

### 1b. Sottocategorie (12 pagine)

Ogni pagina contiene: elenco delle schede, un grafico 2D di confronto costruito con i valori delle "Key features" del Lefteri (per esempio la densità in kg/m³, dove c'è), una sintesi della famiglia dal Del Curto con citazioni e il link all'approfondimento.

| Slug | Sottocategoria (Lefteri) | Voci | Pagine Lefteri | Sintesi Del Curto (pagine libro) |
|---|---|---|---|---|
| `softwood` | Legni di conifera (Softwood) | 5 | 14–23 | cap. 11: struttura, umidità, difetti, pp. 226–229; legni dolci e duri, p. 227 |
| `hardwood` | Legni di latifoglia (Hardwood) | 13 | 24–49 | cap. 11: proprietà, pp. 230–233; derivati, pp. 234–237 |
| `fibre` | Fibre (Fibre) | 6 | 50–61 | cellulosa nel legno, pp. 226–228 (solo per la voce Cellulosa) |
| `animal` | Di origine animale (Animal) | 4 | 62–67, 70–71 | — (nessuna trattazione Del Curto) |
| `plant` | Di origine vegetale (Plant) | 13 | 68–69, 72–95 | sughero, p. 237; gomma naturale, §13.3, pp. 275–278 |
| `engineering-polymers` | Polimeri tecnici (Engineering Polymers) | 21 | 98–139 | capp. 12–13: struttura, amorfi e semicristallini, miscele |
| `commodity-polymers` | Polimeri di largo consumo (Commodity Polymers) | 9 | 140–157 | capp. 12–14: struttura, amorfi e semicristallini, espansi |
| `metal-non-ferrous` | Metalli non ferrosi (Metal: Non Ferrous) | 17 | 160–193 | cap. 6, §§6.9–6.13, pp. 130–140; corrosione, cap. 7 |
| `metal-ferrous` | Metalli ferrosi (Metal: Ferrous) | 4 | 194–201 | cap. 6, §§6.1–6.8, pp. 110–130 |
| `traditional-ceramics` | Ceramici tradizionali (Traditional Ceramics) | 9 | 202–219 | cap. 8, §8.4, pp. 175–183; cemento, cap. 10 |
| `advanced-ceramics` | Ceramici avanzati (Advanced Ceramics) | 6 | 220–231 | cap. 8, §8.5, pp. 184–189 |
| `glass` | Vetri (Glass) | 5 | 232–241 | cap. 9, pp. 191–205 |

Note sulla classificazione, che rispetto senza correggerla:
- Il Lefteri mette Fibra di carbonio e Grafite tra i metalli non ferrosi, Cemento, Granito e Marmo tra i ceramici tradizionali, Quarzo piezoelettrico tra i vetri.
- Nelle schede di queste voci aggiungo una riga di contesto solo se il Del Curto le classifica diversamente: per esempio la fibra di carbonio è trattata tra i compositi (§15.2) e il cemento tra i leganti (cap. 10).
- Le voci Algae (p. 68) e Protein (p. 70) sono numerate tra quelle di altre sottocategorie: la sottocategoria la prendo dall'intestazione della voce, quindi Algae → Plant e Protein → Animal.

## 2. SCHEDE MATERIALE (112 pagine, dal Lefteri, il cuore del sito)

Modello a 8 sezioni come da istruzioni. **Fonte principale: il Lefteri**, cioè il testo introduttivo e il caso d'uso, pro e contro, Key features, Sources, Cost, Typical applications. La voce "Production" diventa solo la riga "Si lavora con…".

Il Del Curto entra così:
- nella tabella delle proprietà, come riga o colonna citata a parte, senza medie;
- in un riquadro "Il Del Curto aggiunge" (struttura, comportamento, durabilità), riformulato e citato;
- con il link all'approfondimento.

Livelli di integrazione (verificati sul testo OCR):
- **A** = il Del Curto ha una sezione dedicata a quel materiale.
- **B** = il Del Curto lo tratta solo in tabelle comparative o in un paragrafo breve.
- **C** = solo il Lefteri.

Tabelle trasversali del Del Curto con i "dodici materiali rappresentativi" (acciaio, acciaio inossidabile, alluminio, rame, polietilene, policarbonato, calcestruzzo, vetro, composito con fibre di vetro, composito con fibre di carbonio, legno massello, gomma naturale): Tab. 3.2 densità (p. 30), Tab. 3.3 costo (p. 32), Tab. 3.4 proprietà meccaniche (p. 36), Tab. 3.5 conduttori e magnetismo (p. 44), Tab. 3.6 proprietà fisiche e ottiche (p. 46), Tab. 5.1 modulo e sforzo critico (p. 86). Le voci generiche ("vetro", "legno massello") vanno nelle pagine di sottocategoria e di approfondimento, non attribuite a una singola specie o a un singolo tipo.

Nome italiano = **mia proposta di traduzione**, da confermare.

### GROWN (41)

| Slug | Lefteri (pp.) | Nome italiano proposto | Sottocategoria | Approfondimento Del Curto | Liv. | Del Curto (pp.) |
|---|---|---|---|---|---|---|
| cedro-rosso | Red Cedar (14–15) | Cedro rosso | Softwood | legni | C | — |
| pino | Pine (16–17) | Pino silvestre | Softwood | legni | C | p. 227 (citato come legno dolce) |
| douglas | Douglas Fir (18–19) | Douglasia | Softwood | legni | C | — |
| pioppo | Poplar (20–21) | Pioppo | Softwood | legni | C | — |
| tasso | Yew (22–23) | Tasso | Softwood | legni | C | p. 227 (citato) |
| tiglio | European Lime (24–25) | Tiglio europeo | Hardwood | legni | C | — |
| quercia | Oak (26–27) | Quercia | Hardwood | legni | C | p. 227 (citata come legno duro) |
| faggio | European Beech (28–29) | Faggio europeo | Hardwood | legni | C | p. 227 (citato) |
| acero | Rock Maple (30–31) | Acero zuccherino | Hardwood | legni | C | — |
| teak | Teak (32–33) | Teak | Hardwood | legni | C | p. 227 (citato) |
| noce | European Walnut (34–35) | Noce europeo | Hardwood | legni | C | — |
| betulla | European Birch (36–37) | Betulla europea | Hardwood | legni | C | — |
| frassino | European Ash (38–39) | Frassino europeo | Hardwood | legni | C | — |
| pioppo-tremolo | Aspen (40–41) | Pioppo tremolo | Hardwood | legni | C | — |
| salice | Willow (42–43) | Salice | Hardwood | legni | C | — |
| bosso | Boxwood (44–45) | Bosso | Hardwood | legni | C | — |
| balsa | Balsa (46–47) | Balsa | Hardwood | legni | C/B | p. 227 (citata); anima dei sandwich pp. 331–336 da verificare |
| hickory | Hickory (48–49) | Hickory | Hardwood | legni | C | — |
| fibra-cocco | Coconut Fibres (50–51) | Fibra di cocco | Fibre | — | C | — |
| corteccia | Tree Bark (52–53) | Corteccia | Fibre | — | C | — |
| crine | Horsehair (54–55) | Crine di cavallo | Fibre | — | C | — |
| cellulosa | Cellulose (56–57) | Cellulosa | Fibre | legni | B | §11.2, pp. 226–228 (componente del legno) |
| seta | Silk (58–59) | Seta | Fibre | — | C | — |
| cellulosa-batterica | Bacterial Cellulose (60–61) | Cellulosa batterica | Fibre | — | C | — |
| cuoio | Bovine Leather (62–63) | Cuoio bovino | Animal | — | C | — |
| pelle-pesce | Fish Leather (64–65) | Pelle di pesce | Animal | — | C | — |
| squame | Fish Scales (66–67) | Squame di pesce | Animal | — | C | — |
| alghe | Algae (68–69) | Alghe | Plant | — | C | — |
| proteine | Protein (70–71) | Proteine | Animal | — | C | — |
| sughero | Cork (72–73) | Sughero | Plant | legni (+ espansi) | **A** | §11.7.1, p. 237; solido cellulare, p. 306 |
| bambu | Bamboo (74–75) | Bambù | Plant | — | C | — |
| rattan | Rattan (76–77) | Rattan | Plant | — | C | — |
| canapa | Hemp (78–79) | Canapa | Plant | — | C | — |
| paglia | Wheat Straw (80–81) | Paglia di grano | Plant | — | C | — |
| fibre-carota | Carrot Fibres (82–83) | Fibre di carota | Plant | — | C | — |
| micelio | Mycelium (84–85) | Micelio | Plant | — | C | — |
| canna-zucchero | Sugarcane (86–87) | Canna da zucchero | Plant | — | C | — |
| buccia-arancia | Orange Peel (88–89) | Buccia d'arancia | Plant | — | C | — |
| pla | PLA (90–91) | Acido polilattico (PLA) | Plant | polimeri (P0) | C | solo nel cap. 17 (escluso) |
| olio-ricino | Castor Oil (92–93) | Olio di ricino | Plant | polimeri (P0) | C | — |
| lattice | Latex (94–95) | Lattice (gomma naturale) | Plant | elastomeri | **A** | §13.3, pp. 275–278 (vulcanizzazione, p. 277); Tabb. 3.2–3.6 e 5.1 |

### OIL-BASED (30)

| Slug | Lefteri (pp.) | Nome italiano proposto | Sottocategoria | Approfondimento Del Curto | Liv. | Del Curto (pp.) |
|---|---|---|---|---|---|---|
| abs | ABS (98–99) | Acrilonitrile-butadiene-stirene | Engineering | miscele-copolimeri | **A** | §13.6.2, pp. 302–304 |
| asa | ASA (100–101) | Acrilonitrile-stirene-acrilato | Engineering | polimeri (P0) | C | — |
| acetato-cellulosa | CA (102–103) | Acetato di cellulosa | Engineering | polimeri (P0) | C | — |
| eva | EVA (104–105) | Etilene-vinilacetato | Engineering | polimeri (P0) | C | p. 270 (citato) |
| ionomeri | Ionomer Resins (106–107) | Resine ionomeriche | Engineering | polimeri (P0) | C | — |
| lcp | Liquid Crystal Polymers (108–109) | Polimeri a cristalli liquidi | Engineering | polimeri (P0) | C | — |
| melammina | Melamine Formaldehyde (110–111) | Melammina-formaldeide | Engineering | polimeri (P0) | B | laminati, pp. 332–333 |
| pa | PA (112–113) | Poliammide | Engineering | polimeri-semicristallini | **A** | §13.5.3, pp. 290–292 |
| pbt | PBT (114–115) | Polibutilentereftalato | Engineering | polimeri-semicristallini | **A** | §13.5.5, pp. 294–295 |
| pc | PC (116–117) | Policarbonato | Engineering | polimeri-amorfi | **A** | §13.2.4, pp. 273–274; Tabb. 3.2–3.6, 5.1 |
| peek | PEEK (118–119) | Polietereterchetone | Engineering | polimeri (P0) | B | Tab. 15.3, p. 321 (temperatura massima) |
| fenolica | PF (120–121) | Fenolo-formaldeide | Engineering | polimeri (P0) | B | p. 241 (storia), Tab. 15.3 p. 321, laminati p. 333 |
| pcl | PCL (122–123) | Policaprolattone | Engineering | polimeri (P0) | C | — |
| pom | POM (124–125) | Poliossimetilene | Engineering | polimeri-semicristallini | **A** | §13.5.4, pp. 292–293 |
| ppsu | PPSU (126–127) | Polifenilsolfone | Engineering | polimeri (P0) | C | — |
| ps | PS (128–129) | Polistirene | Engineering | polimeri-amorfi | **A** | §13.2.2, pp. 271–272 |
| ptfe | PTFE (130–131) | Politetrafluoroetilene | Engineering | polimeri-semicristallini | **A** | §13.5.6, pp. 295–296 |
| silicone | Silicone (132–133) | Silicone | Engineering | elastomeri | B | tabella elastomeri, p. 278 |
| smma | SMMA (134–135) | Stirene-metilmetacrilato | Engineering | polimeri (P0) | C | — |
| tpe | TPE (136–137) | Elastomeri termoplastici | Engineering | elastomeri | B | gomma termoplastica SBS, p. 302 |
| urea-formaldeide | UF (138–139) | Urea-formaldeide | Engineering | polimeri (P0) | C | — |
| epp | EPP (140–141) | Polipropilene espanso | Commodity | espansi | C | — |
| eps | EPS (142–143) | Polistirene espanso | Commodity | espansi | **A** | cap. 14, pp. 309–313 |
| pe | PE (144–145) | Polietilene | Commodity | polimeri-semicristallini | **A** | §13.5.1, pp. 285–287; Tabb. 3.2–3.6, 5.1 |
| pet | PET (146–147) | Polietilentereftalato | Commodity | polimeri-semicristallini | **A** | §13.5.5, pp. 294–295 |
| pmma | PMMA (148–149) | Polimetilmetacrilato | Commodity | polimeri-amorfi | **A** | §13.2.3, pp. 272–273 |
| pp | PP (150–151) | **Polipropilene** *(pilota)* | Commodity | polimeri-semicristallini | **A** | §13.5.2, pp. 287–289 |
| pur | PUR (152–153) | Poliuretani | Commodity | espansi (+ elastomeri) | B | espansi pp. 308–314; tabella elastomeri p. 278 |
| pva | PVA (154–155) | Alcol polivinilico | Commodity | polimeri (P0) | C | — |
| pvc | PVC (156–157) | Polivinilcloruro | Commodity | polimeri-amorfi | **A** | §13.2.1, pp. 269–270 |

### MINED (41)

| Slug | Lefteri (pp.) | Nome italiano proposto | Sottocategoria | Approfondimento Del Curto | Liv. | Del Curto (pp.) |
|---|---|---|---|---|---|---|
| oro | Gold (160–161) | Oro | Metal non-ferrous | metalli | C | pp. 151, 163 (rivestimenti, nobiltà) |
| argento | Silver (162–163) | Argento | Metal non-ferrous | metalli | C | pp. 151, 163 |
| platino | Platinum (164–165) | Platino | Metal non-ferrous | metalli | C | pp. 151, 163 |
| ottone-bronzo | Brass & Bronze (166–167) | Ottone e bronzo | Metal non-ferrous | metalli | **A** | §§6.9.3–6.9.4, pp. 131–133 |
| rame | Copper (168–169) | Rame | Metal non-ferrous | metalli | **A** | §§6.9–6.9.1, pp. 130–131; Tabb. 3.2–3.6, 5.1 |
| cromo | Chromium (170–171) | Cromo | Metal non-ferrous | metalli | B | elemento di lega negli inox, pp. 124–127 |
| peltro | Pewter (172–173) | Peltro | Metal non-ferrous | metalli | C | — |
| alluminio | Aluminium (174–175) | Alluminio | Metal non-ferrous | metalli | **A** | §6.10, pp. 133–136; Tabb. 3.2–3.6, 5.1 |
| magnesio | Magnesium Alloys (176–177) | Leghe di magnesio | Metal non-ferrous | metalli | **A** | §6.12, p. 139 |
| tungsteno | Tungsten (178–179) | Tungsteno | Metal non-ferrous | metalli | C | — |
| stagno | Tin (180–181) | Stagno | Metal non-ferrous | metalli | B | nei bronzi, pp. 132–133 |
| titanio | Titanium (182–183) | Titanio | Metal non-ferrous | metalli | **A** | §6.11, pp. 136–139 |
| neodimio | Neodymium (184–185) | Neodimio | Metal non-ferrous | metalli | C | — |
| nichel | Nickel (186–187) | Nichel | Metal non-ferrous | metalli (+ funzionali) | B | metalli bianchi p. 133; Nitinol §18.1, p. 375 |
| zinco | Zinc (188–189) | Zinco | Metal non-ferrous | metalli | **A** | §6.13, p. 140; lamiera zincata p. 169 |
| fibra-carbonio | Carbon Fibre (190–191) | Fibra di carbonio | Metal non-ferrous (sic, nel Lefteri) | compositi | **A** | §15.2, pp. 320–321 (Tab. 15.2); Tabb. 3.x (composito) |
| grafite | Graphite (192–193) | Grafite | Metal non-ferrous (sic) | — | C | solo nelle ghise, pp. 128–129 |
| ferro | Iron (194–195) | Ferro e ghisa | Metal ferrous | metalli | **A** (ghise) | §6.8, pp. 128–130 |
| molibdeno | Molybdenum (196–197) | Molibdeno | Metal ferrous | metalli | B | elemento di lega, pp. 122, 124–127 |
| acciaio-inox | Stainless Steel (198–199) | Acciaio inossidabile | Metal ferrous | metalli | **A** | §6.7.5, pp. 124–127; Tabb. 3.2–3.6, 5.1 |
| acciaio | Steel (200–201) | Acciaio | Metal ferrous | metalli | **A** | §§6.7–6.7.4, pp. 121–124; Tabb. 3.2–3.6, 5.1 |
| bone-china | Bone China (202–203) | Porcellana bone china | Traditional ceramics | ceramici | C | — |
| porcellana | Porcelain (204–205) | Porcellana | Traditional ceramics | ceramici | **A** | §8.4.4 Ceramiche bianche, p. 181 |
| terraglia | Earthenware (206–207) | Terraglia | Traditional ceramics | ceramici | C | — |
| gres | Stoneware (208–209) | Gres | Traditional ceramics | ceramici | C | — |
| terracotta | Terracotta (210–211) | Terracotta | Traditional ceramics | ceramici | C | p. 30? da verificare |
| cemento | Cement (212–213) | Cemento | Traditional ceramics | leganti | **A** | §10.1.2, pp. 214–216; calcestruzzo pp. 217–223; Tabb. 3.x |
| granito | Granite (214–215) | Granito | Traditional ceramics | — | C | — |
| marmo | Marble (216–217) | Marmo | Traditional ceramics | — | C | — |
| vetroceramica | Glass Ceramics (218–219) | Vetroceramica | Traditional ceramics | ceramici | C | — |
| allumina | Aluminium Oxide (220–221) | Ossido di alluminio (allumina) | Advanced ceramics | ceramici | B | §8.5, pp. 184, 189 |
| carburo-silicio | Silicon Carbide (222–223) | Carburo di silicio | Advanced ceramics | ceramici | B | §8.5, p. 184 |
| carburo-boro | Boron Carbide (224–225) | Carburo di boro | Advanced ceramics | ceramici | C | — |
| silice | Silicon Dioxide (226–227) | Biossido di silicio (silice) | Advanced ceramics | ceramici (+ vetri) | B | materia prima, pp. 175–176; struttura del vetro, p. 194 |
| nitruro-silicio | Silicon Nitride (228–229) | Nitruro di silicio | Advanced ceramics | ceramici | C | p. 20 (citato) |
| zirconia | Zirconium Oxide (230–231) | Ossido di zirconio (zirconia) | Advanced ceramics | ceramici | B | pp. 20, 189 |
| vetro-sodocalcico | Soda-lime Glass (232–233) | Vetro sodico-calcico | Glass | vetri | **A** | §9.4, pp. 194–195 (Tabb. 9.1–9.2) |
| borosilicato | Borosilicate (234–235) | Vetro borosilicato | Glass | vetri | **A** | §9.4, pp. 194–195 |
| vetro-piombo | Lead Glass (236–237) | Vetro al piombo | Glass | vetri | **A** | §9.4, pp. 194–195 |
| alluminosilicato | Aluminosilicate Glass (238–239) | Vetro alluminosilicato | Glass | vetri | C | — |
| quarzo-piezo | Quartz Piezoelectrics (240–241) | Quarzo piezoelettrico | Glass | vetri (+ ceramici) | B | elettroceramici piezoelettrici, §8.5.3, p. 187 |


**Riepilogo:** 112 schede; **30 a livello A**, 16 B, 65 C, 1 C/B (balsa). Tutte le voci hanno una sottocategoria Lefteri, quindi nessuna resta senza collocazione. I livelli B e C saranno ricontrollati pagina per pagina quando scrivo ogni scheda.

## 3. APPROFONDIMENTI (dal Del Curto, sezione secondaria)

Le pagine di concetto e di famiglia del Del Curto restano, ma passano in secondo piano: sono collegate dalle schede e dalle sottocategorie, non dalla navigazione principale. Ognuna ha almeno uno schema 2D e un caso studio del libro, riformulato.

### 3a. Concetti (8)

| Slug | Titolo | Fonte (pagine libro) | Schema 2D | Caso studio |
|---|---|---|---|---|
| `selezione` | La selezione dei materiali | cap. 1, pp. 1–8 | mappa densità/rigidità per famiglie; vincoli → obiettivi | percorso operativo (§1.4, p. 7) |
| `struttura-legami` | Struttura e legami | cap. 2, pp. 9–23 | 4 legami; reticoli cristallino, amorfo, semicristallino | domande e risposte (§§2.2, 2.7) |
| `proprieta` | Le proprietà dei materiali | cap. 3, pp. 25–49 | curva sforzo-deformazione interattiva; barre dei 12 materiali | la padella (pp. 26–28); i nastri (pp. 42–43) |
| `sollecitazioni` | Le sollecitazioni su un oggetto | cap. 4, pp. 51–75 | forze, momenti, vincoli | la sedia (p. 52) |
| `dimensionamento` | Il dimensionamento | cap. 5, pp. 77–107 | trazione, flessione, momento d'inerzia | mensola e sedia |
| `corrosione` | Corrosione e durabilità | cap. 7, pp. 155–169 | pila galvanica; forme di corrosione | la lamiera zincata (p. 169) |
| `sostenibilita` | Materiali e sostenibilità | cap. 19, pp. 387–397 | fasi dell'LCA; anni di rinnovo dei legni (Tab. 19.1) | valutazione semplificata (§19.3) |
| `unita-misura` | Unità di misura e ordini di grandezza | Appendice, pp. 399–415 | scala logaritmica; prefissi SI | zeri significativi (A.3) |

### 3b. Famiglie: nessuna pagina propria

Per tua scelta (risposta 5) restano solo gli 8 concetti. La sintesi di famiglia del Del Curto va dentro le pagine di sottocategoria (§1b), con le stesse esclusioni dei processi.

**Esclusioni (processi, risposta 3):** §§6.14–6.18 (pp. 140–153), §8.3 (p. 174), §8.4.2 (pp. 176–180), §8.5.1 (p. 185), §9.5 (pp. 196–200), §11.5 (p. 230), §14.3 (p. 313), cap. 17 per intero; dal Lefteri la voce "Production".

Cap. 17 escluso per intero.

## 4. Pagine di servizio (3)

| Slug | Contenuto |
|---|---|
| `materiali` | Indice alfabetico delle 112 schede con filtro per sezione e sottocategoria Lefteri e per famiglia Del Curto (JS senza dipendenze) |
| `glossario` | Glossario costruito dai termini spiegati nelle pagine, con il link alla pagina di origine. Il glossario del Lefteri (pp. 242–245) viene usato come elenco dei termini da spiegare, riformulati in italiano, ciascuno con la sua fonte |
| `bibliografia` | Le due voci APA complete; letture consigliate: "Further Reading" del Lefteri (p. 246) e bibliografia del Del Curto (p. 416) |

**Totale: 4 + 12 + 112 + 8 + 3 = 139 pagine.**

## 5. Architettura tecnica

- `dati/<slug>.json`: ogni valore ha `fonte: {libro, pagina}`. `build.js` genera citazioni e "Riferimenti" e fallisce se manca una fonte, se uno slug è orfano, se un link interno è rotto, se una pagina Del Curto non esiste in `mappa-pagine.csv` o se una pagina Lefteri esce dall'intervallo 9–248.
- `modelli/`: home e sezione, sottocategoria, scheda, approfondimento-concetto, approfondimento-famiglia, servizio.
- Il sito si genera in locale nella cartella `materiali-design/` (risposta 2). La riga "Si lavora con…" resta senza link finché non c'è un indirizzo del sito "Processi per il design".
- Dal sito "Processi per il design" riuso **solo** `stile.css`, copiato in `modelli/stile-base.css` senza il blocco della vista 3D. Quel sito include three.js e scene 3D: non li copio, perché qui la grafica 3D è vietata. Non modifico nessun suo file. Il colore distintivo va a ciascuna sottocategoria Lefteri, con toni coerenti all'interno di ogni sezione.
- Unità solo SI; i valori in lbs/ft³ e in $ restano esclusi. Il costo in £ del Lefteri si riporta com'è, con l'anno del libro.
- Animazioni solo CSS/JS 2D, con pulsante "pausa" e `prefers-reduced-motion`.

## 6. Pilota proposte (Fase 2)

Adattate alla nuova impostazione, sempre tre pagine, una per modello principale:
1. **PP – Polipropilene** (scheda): Lefteri pp. 150–151 + Del Curto §13.5.2, pp. 287–289.
2. **Polimeri di largo consumo** (sottocategoria, al posto di "Polimeri semicristallini"): Lefteri pp. 140–157 + sintesi dal Del Curto, capp. 12–14.
3. **Le proprietà dei materiali** (approfondimento-concetto): Del Curto cap. 3.

## 7. Ordine di lavoro (dopo le pilota)

1. Home, 3 sezioni e 11 sottocategorie restanti → gruppo 1 (~15)
2. Schede OIL-BASED (29 restanti) → gruppi 2–3
3. Schede MINED (41) → gruppi 4–6
4. Schede GROWN (41) → gruppi 6–8
5. Approfondimenti (7 restanti) → gruppo 9
6. Pagine di servizio e controlli finali

## 8. Risposte dell'utente (6/12/2026)

1. Curatori del Del Curto: si tengono come indicati.
2. Il sito resta in locale, nella cartella `materiali-design/`.
3. Le sezioni sui processi si escludono (§6.14, §8.3, §8.5.1, §14.3 comprese).
4. Nomi italiani delle schede: approvati.
5. Approfondimenti: solo gli 8 concetti di base.

## 9. Fase 2: com'è costruito il sito (6/12/2026)

- `dati/manifest.json`: le 139 pagine previste, generato da questo piano e dall'indice Lefteri con `strumenti/genera-manifest.js`. Un collegamento a una pagina prevista ma non ancora scritta diventa testo «in preparazione»; uno slug sconosciuto fa fallire la build.
- `dati/config.json`: colori per sottocategoria, righe obbligatorie della tabella proprietà (10 di base + 5 per i polimeri), `urlSitoProcessi` (vuoto: la riga «Si lavora con…» resta senza link).
- `dati/<slug>.json`: una pagina per file. Testi con marcatori `{{c:libro:pagine}}` (citazione), `{{l:slug|testo}}` (collegamento), `{{t:termine|definizione}}` (termine spiegato). Ogni paragrafo deve avere almeno una citazione; ogni valore `{v,u,fonte:{libro,pagina}}` deve avere la fonte, tranne `{v:"n.d."}`.
- `modelli/`: `comuni.js`, `scheda.js` (8 sezioni fisse), `blocchi.js` (sottocategorie e approfondimenti), `svg.js` (schemi 2D generati dai dati), `app.js` (animazioni con pausa e prefers-reduced-motion, grafico a selettore), `stile-base.css` e `stile-materiali.css`.
- `node build.js` scrive `materiali-design/` e `rapporto-build.json` (valori, n.d., conflitti, dubbi, termini). Fallisce con codice 1 per: valore senza fonte, paragrafo senza fonte, pagina Del Curto assente dalla mappa, pagina Lefteri fuori da 9–248, slug orfano o sconosciuto, collegamento o ancora rotti, Riferimenti vuoti, sezioni della scheda fuori ordine, righe della tabella proprietà diverse da quelle previste, media o termini vietati (video, iframe, WebGL, canvas, img, gif, mp4, webm), unità non SI o dollari, animazione senza pausa.
