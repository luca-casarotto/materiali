// Modello a blocchi per le pagine di sottocategoria e di approfondimento.
'use strict';
const { esc, testo, paragrafi, valore, celleValori, collegamento, pagina, citazione, registraFonte } = require('./comuni');
const svg = require('./svg');

const etichettaValore = v => v.v === 'n.d.' ? 'n.d.' : `${v.v}${v.u ? ' ' + v.u : ''}${v.daVerificare ? ' (da verificare)' : ''}`;

function blocco(ctx, b, i, d, amb) {
  const dove = `${d.slug}.blocchi[${i}]`;
  const h = b.titolo ? `<h2 id="b${i}">${esc(b.titolo)}</h2>` : '';
  switch (b.tipo) {
    case 'testo':
      return `<section class="sezione" aria-labelledby="b${i}">${h}${paragrafi(ctx, b.paragrafi, dove)}</section>`;
    case 'riquadro':
      return `<aside class="aggiunge sezione" aria-labelledby="b${i}">${b.titolo ? `<h2 id="b${i}">${esc(b.titolo)}</h2>` : ''}${paragrafi(ctx, b.paragrafi, dove)}</aside>`;
    case 'definizioni':
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}<div class="griglia-card">${b.voci.map((v, k) => `<div class="card"><h3>${esc(v.nome)}</h3>${paragrafi(ctx, v.paragrafi, `${dove}.voci[${k}]`)}${v.progetto ? `<p class="per-progetto"><b>Per il progetto:</b> ${testo(ctx, v.progetto, `${dove}.voci[${k}].progetto`)}</p>` : ''}</div>`).join('')}</div></section>`;
    case 'elencoSchede': {
      const schede = [...amb.manifest.values()].filter(p => p.tipo === 'scheda' && p.sottocategoria === d.slug);
      const voci = schede.map(p => `<li${amb.costruite.has(p.slug) ? '' : ' class="non-pronta"'}>${collegamento(ctx, p.slug, esc(p.titolo), dove)}<span lang="en">${esc(p.originale)}</span>${testo(ctx, `{{c:lefteri:${p.lefteri.join('-')}}}`, dove)}</li>`).join('');
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}<ul class="indice-cat">${voci}</ul>${schede.some(p => !amb.costruite.has(p.slug)) ? '<p class="pag">Le voci tratteggiate sono previste ma non ancora scritte.</p>' : ''}</section>`;
    }
    case 'collegamenti': {
      // schede-collegamento a sezioni, sottocategorie o approfondimenti, ciascuna con un testo citato
      const voci = b.voci.map((v, k) => {
        const m = amb.manifest.get(v.slug);
        if (!m) { ctx.errori.push(`${dove}.voci[${k}]: slug sconosciuto ${v.slug}`); return ''; }
        const n = m.tipo === 'sottocategoria' ? [...amb.manifest.values()].filter(p => p.sottocategoria === v.slug).length
          : m.tipo === 'sezione' ? [...amb.manifest.values()].filter(p => p.tipo === 'scheda' && amb.manifest.get(p.sottocategoria).sezione === v.slug).length : 0;
        const colore = amb.config.colori[v.slug];
        return `<li${amb.costruite.has(v.slug) ? '' : ' class="non-pronta"'}${colore ? ` style="border-left:6px solid ${colore}"` : ''}>${collegamento(ctx, v.slug, esc(m.titolo), dove)}${m.originale ? `<span lang="en">${esc(m.originale)}${n ? ` · ${n} schede` : ''}</span>` : (n ? `<span>${n} schede</span>` : '')}<p>${testo(ctx, v.testo, `${dove}.voci[${k}]`)}</p></li>`;
      }).join('');
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}<ul class="indice-cat indice-link">${voci}</ul>${b.note ? paragrafi(ctx, b.note, dove + '.note') : ''}</section>`;
    }
    case 'barre': {
      const { pronte: voci, tab } = svg.preparaBarre(ctx, b.voci, dove);
      return `<section class="sezione" aria-labelledby="b${i}">${h}<figure class="figura-schema">${svg.barre(ctx, { titolo: b.titolo, descrizione: voci.map(v => `${v.nome}: ${v.etichetta}`).join('; '), voci, unita: b.unita, scalaLog: b.scalaLog })}<figcaption>${testo(ctx, b.didascalia, dove + '.didascalia')}</figcaption></figure>${tab}</section>`;
    }
    case 'finestre': {
      const voci = b.voci.map((v, k) => {
        valore(ctx, v.tg, `${dove}.voci[${k}].tg`);
        if (v.tm.v !== 'n.d.') valore(ctx, v.tm, `${dove}.voci[${k}].tm`);
        return { nome: v.nome, tg: svg.numero(v.tg.v), tm: v.tm.v === 'n.d.' ? null : (v.tmNumero !== undefined ? v.tmNumero : svg.numero(v.tm.v)), tgTesto: etichettaValore(v.tg), tmTesto: etichettaValore(v.tm) };
      });
      return `<section class="sezione" aria-labelledby="b${i}">${h}<figure class="figura-schema">${svg.finestreTemperatura(ctx, { titolo: b.titolo, descrizione: voci.map(v => `${v.nome}: Tg ${v.tgTesto}, Tm ${v.tmTesto}`).join('; '), voci })}<figcaption>${testo(ctx, b.didascalia, dove + '.didascalia')}</figcaption></figure></section>`;
    }
    case 'tabella': {
      const righe = b.righe.map((r, k) => `<tr><th scope="row">${r.slug ? collegamento(ctx, r.slug, esc(r.nome), dove) : esc(r.nome)}</th>${r.celle.map((c, j) => `<td>${celleValori(ctx, c, `${dove}.righe[${k}][${j}]`)}</td>`).join('')}</tr>`).join('');
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}<div class="tabella-scorri"><table class="tabella-proprieta"><thead><tr>${b.colonne.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${righe}</tbody></table></div>${b.note ? paragrafi(ctx, b.note, dove + '.note') : ''}</section>`;
    }
    case 'tabellaSemplice': {
      // tabella di testo trascritta da UNA tabella del libro: una sola citazione nell'intestazione
      if (!b.fonte) ctx.errori.push(`${dove}: tabella senza fonte`);
      const c = citazione(ctx, b.fonte.libro, b.fonte.pagina, dove);
      ctx.valori += b.righe.length * b.colonne.length;
      const righe = b.righe.map(r => `<tr>${r.map((x, j) => j === 0 ? `<th scope="row">${esc(x)}</th>` : `<td>${esc(x)}</td>`).join('')}</tr>`).join('');
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}<div class="tabella-scorri"><table class="tabella-proprieta" aria-labelledby="b${i}">${c}<thead><tr>${b.colonne.map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${righe}</tbody></table></div>${b.note ? paragrafi(ctx, b.note, dove + '.note') : ''}</section>`;
    }
    case 'schema': {
      const f = svg[b.id];
      if (!f) { ctx.errori.push(`${dove}: schema sconosciuto ${b.id}`); return ''; }
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}<figure class="figura-schema">${f(ctx, d, b)}<figcaption>${testo(ctx, b.didascalia, dove + '.didascalia')}</figcaption></figure>${b.dopo ? paragrafi(ctx, b.dopo, dove + '.dopo') : ''}</section>`;
    }
    case 'dodici': {
      // tabella completa dei 12 materiali (accessibile e senza JS) + grafico a selettore
      const t = d.tabelle.dodici;
      for (const [k, p] of t.proprieta.entries()) {
        if (!p.fonte) ctx.errori.push(`${dove}.proprieta[${k}]: colonna senza fonte`);
        else { registraFonte(ctx, p.fonte.libro, p.fonte.pagina, `${dove}.proprieta[${k}]`); p.fonteTesto = `${p.fonte.tabella}, ${String(p.fonte.pagina).includes('-') ? 'pp.' : 'p.'} ${p.fonte.pagina}`; }
        if (p.valori.length !== t.materiali.length) ctx.errori.push(`${dove}.proprieta[${k}]: ${p.valori.length} valori per ${t.materiali.length} materiali`);
        ctx.valori += p.valori.length;
      }
      const intest = t.proprieta.map(p => `<th scope="col">${esc(p.nome)}<span class="unita">${esc(p.unita)}</span>${citazione(ctx, p.fonte.libro, p.fonte.pagina, dove)}</th>`).join('');
      const righe = t.materiali.map((m, r) => `<tr><th scope="row">${esc(m)}</th>${t.proprieta.map(p => `<td>${esc(p.valori[r])}</td>`).join('')}</tr>`).join('');
      return `<section class="sezione" aria-labelledby="b${i}">${h}${b.intro ? paragrafi(ctx, b.intro, dove + '.intro') : ''}
<figure class="figura-schema">${svg.dodiciMateriali(ctx, d, b)}<figcaption>${testo(ctx, b.didascalia, dove + '.didascalia')}</figcaption></figure>
<details class="dati-grafico" open><summary>Tabella completa dei dodici materiali</summary><div class="tabella-scorri"><table class="tabella-dodici"><thead><tr><th scope="col">Materiale</th>${intest}</tr></thead><tbody>${righe}</tbody></table></div>${b.note ? paragrafi(ctx, b.note, dove + '.note') : ''}</details></section>`;
    }
    default:
      ctx.errori.push(`${dove}: tipo di blocco sconosciuto ${b.tipo}`);
      return '';
  }
}

module.exports = function paginaBlocchi(ctx, d, amb) {
  const m = amb.manifest.get(d.slug);
  let briciole = [], colore = amb.config.colori[d.slug], etichetta = '';
  if (m.tipo === 'sottocategoria') {
    const sez = amb.manifest.get(m.sezione);
    briciole = [[sez.slug, sez.titolo], [null, m.titolo]];
    etichetta = `${sez.titolo} · sottocategoria`;
  } else if (m.tipo === 'sezione') {
    briciole = [[null, m.titolo]];
    etichetta = 'Sezione';
  } else if (m.tipo === 'home') {
    briciole = null;
    colore = 'var(--accento)';
  } else if (m.tipo === 'approfondimento') {
    briciole = [[null, 'Approfondimenti'], [null, m.titolo]];
    colore = 'var(--testo-2)';
    etichetta = 'Approfondimento';
  }
  const corpo = `${etichetta ? `<p class="categoria" style="background:color-mix(in srgb, var(--famiglia) 16%, white)">${esc(etichetta)}</p>` : ''}
<h1>${esc(d.titolo)}</h1>
${d.originale ? `<p class="originale" lang="en">${esc(d.originale)}</p>` : ''}
<p class="sintesi">${testo(ctx, d.sintesi, d.slug + '.sintesi')}</p>
${d.blocchi.map((b, i) => blocco(ctx, b, i, d, amb)).join('\n')}`;
  return pagina(ctx, { titolo: d.titolo, descrizione: d.descrizione, briciole, colore, corpo, script: true });
};
