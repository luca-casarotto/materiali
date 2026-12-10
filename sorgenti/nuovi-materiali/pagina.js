// Pagina «Nuovi materiali»: porta d'ingresso al database di Material ConneXion.
// Solo categorie, sezioni del sito e nomi delle novità con il link alle pagine ufficiali:
// nessuna descrizione, nessuna proprietà, nessun dato tecnico (restano sul sito ufficiale).
'use strict';
const fs = require('fs');
const path = require('path');
const { esc, pagina } = require('../modelli/comuni');

const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'materialconnexion.json'), 'utf8'));
const URL_PROCESSI = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'relazioni', 'config.json'), 'utf8')).gemello.url;
const numero = n => n.toLocaleString('it-IT');
const esterno = (url, testo, en = true) => `<a href="${esc(url)}"${en ? ' hreflang="en"' : ''}>${testo}<span class="sr-only"> (sito esterno${en ? ', in inglese' : ''})</span> ↗</a>`;

function genera(ctx) {
  const errori = [];
  const nomiCat = new Set(D.categorie.map(c => c.nome));
  for (const n of D.novita) if (n.classificazione && !nomiCat.has(n.classificazione[0])) errori.push(`nuovi-materiali: «${n.nome}» ha la categoria sconosciuta ${n.classificazione[0]}`);

  const novitaDi = c => D.novita.filter(n => n.classificazione && n.classificazione[0] === c.nome);
  const voceNovita = n => `<li>${esterno(n.url, `<span lang="en">${esc(n.nome)}</span>`)} <span class="nm-produttore">· <span lang="en">${esc(n.produttore)}</span></span>${n.classificazione && n.classificazione.length > 1 ? ` <span class="conf-classe" lang="en">${esc(n.classificazione.slice(1).join(' · '))}</span>` : ''}</li>`;

  const schede = D.categorie.map(c => {
    const nov = novitaDi(c);
    const qui = c.gemello
      ? `Le basi dei processi produttivi sono nel sito ${esterno(URL_PROCESSI, 'Processi produttivi per il design', false)}.`
      : `Le basi in questo sito: ${c.qui.map(([s, t]) => `<a href="${s}.html">${esc(t)}</a>`).join(', ')}.`;
    return `<div class="card nm-categoria" id="cat-${c.id}">
<h3>${esc(c.it)} <span class="nm-originale" lang="en">${esc(c.nome)}</span></h3>
<p class="nm-voci">${numero(c.voci)} voci nel database</p>
${nov.length ? `<p class="nm-titoletto">Novità del momento</p><ul class="nm-novita">${nov.map(voceNovita).join('')}</ul>` : '<p class="nm-vuoto">Nessuna novità segnalata in questa categoria al momento della consultazione.</p>'}
<p class="nm-qui">${qui}</p>
</div>`;
  }).join('\n');

  const riservate = D.novita.filter(n => !n.classificazione);
  const corpo = `<h1>Nuovi materiali</h1>
<p class="sintesi">Una porta d’ingresso ai materiali innovativi raccolti da <span lang="en">Material ConneXion</span>, materioteca e società di consulenza sui materiali per il design. Qui trovi solo le categorie e l’elenco di che cosa si può cercare: descrizioni, proprietà e produttori sono sulle pagine ufficiali, raggiungibili dai collegamenti.</p>

<section class="sezione" aria-labelledby="nm-come">
<h2 id="nm-come">Come usare il sito ufficiale</h2>
<p>Il sito è in inglese. La ricerca, l’elenco dei produttori e una parte delle schede si consultano liberamente; i filtri per categoria, le sottocategorie e alcune schede richiedono un account (il servizio completo è in abbonamento). Le informazioni sono fornite dai produttori e da <span lang="en">Material ConneXion</span>: non sono verificate da questo sito.</p>
<ul class="nm-sezioni">${D.sezioni.map(s => `<li>${esterno(s.url, `<b lang="en">${esc(s.nome)}</b>`)}: ${esc(s.testo)}</li>`).join('')}</ul>
</section>

<section class="sezione" aria-labelledby="nm-categorie">
<h2 id="nm-categorie">Le 8 categorie del database</h2>
<p>Il database conta ${esc(D.totale)} voci, divise in 8 categorie. Il numero accanto a ogni categoria è quello mostrato dal database il ${esc(D.consultato)} e cambia nel tempo. Per ogni categoria sono indicate le novità del momento (le voci segnate «<span lang="en">New</span>») e le pagine di questo sito da cui partire per le basi.</p>
<p>${esterno(D.sezioni[0].url, 'Apri il database di Material ConneXion')}</p>
<nav aria-label="Categorie"><ul class="nm-indice">${D.categorie.map(c => `<li><a href="#cat-${c.id}">${esc(c.it)}</a></li>`).join('')}</ul></nav>
<div class="griglia-card">
${schede}
</div>
${riservate.length ? `<p class="nm-titoletto">Altre novità con la scheda riservata agli abbonati</p><ul class="nm-novita">${riservate.map(voceNovita).join('')}</ul>` : ''}
</section>

<section class="sezione" aria-labelledby="nm-fonte">
<h2 id="nm-fonte">Fonte di questa pagina</h2>
<p><span lang="en">Material ConneXion</span>, ${esterno(D.sito, 'materialconnexion.com')}, pagine pubbliche consultate il ${esc(D.consultato)}. Le categorie sono quelle del database; i nomi delle categorie in italiano sono una traduzione di questo sito. L’elenco delle novità cambia spesso: il riferimento aggiornato è il database.</p>
</section>`;

  const html = pagina(ctx, {
    titolo: 'Nuovi materiali',
    descrizione: 'Le 8 categorie del database di Material ConneXion e le novità del momento, con il collegamento alle pagine ufficiali.',
    briciole: [[null, 'Nuovi materiali']], senzaFonti: true, corpo,
  });
  return { html, errori };
}

module.exports = { genera };
