// Modello della scheda materiale: 7 sezioni, sempre in questo ordine.
'use strict';
const { esc, testo, paragrafi, celleValori, collegamento, pagina } = require('./comuni');
const svg = require('./svg');

const SEZIONI = ['nomi', 'in-breve', 'schema', 'proprieta', 'pro-contro', 'applicazioni', 'provenienza'];

const celle = celleValori;

module.exports = function scheda(ctx, d, amb) {
  const m = amb.manifest.get(d.slug);
  const sc = amb.manifest.get(m.sottocategoria);
  const sez = amb.manifest.get(sc.sezione);
  const colore = amb.config.colori[m.sottocategoria];
  const dove = d.slug;

  // righe obbligatorie della tabella proprietà
  const righeAttese = [...amb.config.righe.base, ...(amb.config.righe[d.gruppoRighe] || [])];
  const righeDate = d.proprieta.map(r => r.id);
  if (JSON.stringify(righeAttese) !== JSON.stringify(righeDate)) ctx.errori.push(`${dove}: righe proprietà attese ${righeAttese.join(',')} ma trovate ${righeDate.join(',')}`);

  const nomi = `<section class="sezione" id="nomi" aria-labelledby="t-nomi"><h2 id="t-nomi"><span class="num">1</span> Nomi, sigla e famiglia</h2>
<dl class="nomi">
<dt>Nome italiano</dt><dd>${esc(d.nome)}</dd>
<dt>Sigla</dt><dd>${d.sigla ? esc(d.sigla) : '<span class="nd">n.d.</span>'}</dd>
<dt>Nome inglese</dt><dd><span lang="en">${esc(d.nomeOriginale)}</span>${testo(ctx, `{{c:lefteri:${m.lefteri.join('-')}}}`, dove + '.nomi')}</dd>
<dt>Sottocategoria</dt><dd>${collegamento(ctx, sez.slug, sez.titolo, dove)} › ${collegamento(ctx, sc.slug, sc.titolo, dove)} <span lang="en" class="originale-inline">(${esc(sc.originale)})</span></dd>
<dt>Famiglia</dt><dd>${testo(ctx, d.famiglia, dove + '.famiglia')}</dd>
</dl></section>`;

  const inBreve = `<section class="sezione" id="in-breve" aria-labelledby="t-breve"><h2 id="t-breve"><span class="num">2</span> In breve</h2>
${paragrafi(ctx, d.inBreve, dove + '.inBreve')}
${d.struttura ? `<aside class="aggiunge" aria-labelledby="t-struttura"><h3 id="t-struttura">${esc(d.struttura.titolo)}</h3>${paragrafi(ctx, d.struttura.paragrafi, dove + '.struttura')}</aside>` : ''}
</section>`;

  const schemi = d.schemi.map((s, i) => {
    const disegno = svg[s.id];
    if (!disegno) { ctx.errori.push(`${dove}: schema sconosciuto ${s.id}`); return ''; }
    return `<figure class="figura-schema">
${disegno(ctx, d, s)}
<figcaption><b>${esc(s.titolo)}.</b> ${testo(ctx, s.didascalia, `${dove}.schemi[${i}]`)}</figcaption>
</figure>`;
  }).join('\n');
  const schema = `<section class="sezione" id="schema" aria-labelledby="t-schema"><h2 id="t-schema"><span class="num">3</span> Schema</h2>${schemi}</section>`;

  const righe = d.proprieta.map((r, i) => {
    const def = amb.config.definizioniRighe[r.id];
    return `<tr><th scope="row">${esc(def.nome)}${def.unita ? `<span class="unita">${esc(def.unita)}</span>` : ''}</th>
<td>${celle(ctx, r.lefteri, `${dove}.proprieta.${r.id}.lefteri`)}</td>
<td>${celle(ctx, r.delcurto, `${dove}.proprieta.${r.id}.delcurto`)}</td>
<td class="significa">${r.perIlProgetto ? testo(ctx, r.perIlProgetto, `${dove}.proprieta.${r.id}.perIlProgetto`) : ''}</td></tr>`;
  }).join('\n');
  const proprieta = `<section class="sezione" id="proprieta" aria-labelledby="t-prop"><h2 id="t-prop"><span class="num">4</span> Proprietà</h2>
<p class="avvertenza">I valori sono riportati come nelle fonti, senza medie né conversioni; quando una fonte dà due valori diversi compaiono entrambi, con la pagina. <span class="nd">n.d.</span> = dato non disponibile.</p>
<div class="tabella-scorri"><table class="tabella-proprieta">
<thead><tr><th scope="col">Proprietà</th><th scope="col">Lefteri (2014)</th><th scope="col">Del Curto et al. (2015)</th><th scope="col">Che cosa significa per il progetto</th></tr></thead>
<tbody>${righe}</tbody></table></div>
${d.noteProprieta ? paragrafi(ctx, d.noteProprieta, dove + '.noteProprieta') : ''}
</section>`;

  const lista = (arr, k) => `<ul>${arr.map((p, i) => `<li>${testo(ctx, p, `${dove}.${k}[${i}]`)}</li>`).join('')}</ul>`;
  const proContro = `<section class="sezione" id="pro-contro" aria-labelledby="t-pc"><h2 id="t-pc"><span class="num">5</span> Pro e contro</h2>
<div class="pro-contro"><div class="pro"><h3>Punti di forza</h3>${lista(d.pro, 'pro')}</div><div class="contro"><h3>Limiti</h3>${lista(d.contro, 'contro')}</div></div></section>`;

  const lavora = d.siLavoraCon && d.siLavoraCon.processi.length ? (() => {
    const base = amb.config.urlSitoProcessi;
    const voci = d.siLavoraCon.processi.map(p => {
      if (p.gemello && !amb.processiGemello.has(p.gemello)) ctx.errori.push(`${dove}: processo gemello inesistente ${p.gemello}`);
      return base && p.gemello ? `<a href="${esc(base)}/${p.gemello}.html">${esc(p.nome)}</a>` : esc(p.nome);
    });
    return `<p class="si-lavora"><b>Si lavora con…</b> ${voci.join(', ')}. ${testo(ctx, d.siLavoraCon.fonte, dove + '.siLavoraCon')}${base ? '' : ` <span class="nota-gemello"><a href="${esc(amb.config.linkApprofondimentoProcessi)}">Per approfondire i processi</a></span>`}</p>`;
  })() : '';
  const applicazioni = `<section class="sezione" id="applicazioni" aria-labelledby="t-app"><h2 id="t-app"><span class="num">6</span> Applicazioni e prodotti</h2>
${paragrafi(ctx, d.applicazioni, dove + '.applicazioni')}${lavora}</section>`;

  const provenienza = d.provenienza && d.provenienza.length ? `<section class="sezione" id="provenienza" aria-labelledby="t-prov"><h2 id="t-prov"><span class="num">7</span> Provenienza, costo e sostenibilità</h2>
${paragrafi(ctx, d.provenienza, dove + '.provenienza')}</section>` : `<section class="sezione" id="provenienza" aria-labelledby="t-prov"><h2 id="t-prov"><span class="num">7</span> Provenienza, costo e sostenibilità</h2><p><span class="nd">n.d.</span> nelle due fonti.</p></section>`;

  const corpo = `<p class="categoria" style="background:color-mix(in srgb, var(--famiglia) 16%, white)">${esc(sc.titolo)}</p>
<h1>${esc(d.nome)}${d.sigla ? ` <span class="sigla">${esc(d.sigla)}</span>` : ''}</h1>
<p class="originale" lang="en">${esc(d.nomeOriginale)}</p>
<p class="sintesi">${testo(ctx, d.sintesi, dove + '.sintesi')}</p>
<nav class="indice-scheda" aria-label="Sezioni della scheda"><ol>${['Nomi', 'In breve', 'Schema', 'Proprietà', 'Pro e contro', 'Applicazioni', 'Provenienza'].map((t, i) => `<li><a href="#${SEZIONI[i]}">${t}</a></li>`).join('')}</ol></nav>
${nomi}${inBreve}${schema}${proprieta}${proContro}${applicazioni}${provenienza}`;

  return pagina(ctx, {
    titolo: `${d.nome}${d.sigla ? ' (' + d.sigla + ')' : ''}`,
    descrizione: `Scheda del materiale ${d.nome}: proprietà, pro e contro, applicazioni, con le fonti.`,
    briciole: [[sez.slug, sez.titolo], [sc.slug, sc.titolo], [null, d.sigla || d.nome]],
    colore, corpo, script: true
  });
};
module.exports.SEZIONI = SEZIONI;
