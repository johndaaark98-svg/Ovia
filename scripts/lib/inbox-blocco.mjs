// Blocco "Ovia Inbox in evidenza": homepage (completo) e pagina servizio (solo funzioni e regole).
// Testi in data/inbox.mjs, stile in assets/ovia-pages.css (sezione OVIA INBOX).
// Sul blu: testo bianco, card blu scuro #001a8c, mai nero (regola del design system Ovia).
import { INBOX, INBOX_ICONE } from '../../data/inbox.mjs';
import { esc, calBtn, urlIn } from './layout.mjs';

const icona = k => `<svg class="ib-ic" viewBox="0 0 24 24" aria-hidden="true">${INBOX_ICONE[k]}</svg>`;

function anteprima(t) {
  const v = t.pv;
  return `<figure class="ib-pv" aria-label="${esc(v.bar)}">
      <div class="ib-pv-bar"><i></i><i></i><i></i><span>${esc(v.bar)}</span></div>
      <p class="ib-pv-line"><span class="ib-dot" aria-hidden="true"></span>${esc(v.line)}</p>
      <ul class="ib-pv-rows">${v.rows.map(([k, tipo, da, ogg, esito]) => `
        <li class="is-${k}"><span class="ib-chip">${esc(tipo)}</span><div class="ib-pv-txt"><strong>${esc(da)}</strong><span>${esc(ogg)}</span></div><em>${esc(esito)}</em></li>`).join('')}
      </ul>
      <div class="ib-pv-send"><span>${esc(v.draft)}</span><b>${esc(v.send)}</b><small>${esc(v.undo)}</small></div>
      <figcaption>${esc(v.note)}</figcaption>
    </figure>`;
}

function funzioni(t, hTag = 'h3', corta = 0) {
  return `<div class="ib-feat-head"><${hTag} class="ib-feat-h">${esc(t.featH)}</${hTag}><p>${esc(t.featP)}</p></div>
    <ul class="ib-feat" id="ib-funzioni" data-piega${corta ? ` data-corta="${corta}" data-altro="${esc(t.altro)}" data-meno="${esc(t.meno)}"` : ''}>${t.features.map(([k, h, p]) => `<li>${icona(k)}<h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join('')}</ul>
    <div class="ib-rules"><p class="ib-rules-h">${esc(t.secH)}</p><ul>${t.security.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <p class="ib-fits">${esc(t.fits)}</p>`;
}

// Homepage: sezione intera, a tutta larghezza.
export function inboxHome(lang) {
  const t = INBOX[lang];
  return `<section class="ib-sec" id="ovia-inbox" aria-labelledby="ib-h"><div class="ov-wrap">
    <div class="ib-top">
      <div class="ib-copy">
        <p class="ib-eyebrow"><span class="ib-dot" aria-hidden="true"></span>${esc(t.eyebrow)}</p>
        <h2 class="ib-h" id="ib-h">${esc(t.h)}</h2>
        <p class="ib-lead">${esc(t.lead)}</p>
        <ul class="ib-quick">${t.quick.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="ib-ctas"><a class="ov-btn ib-btn" href="${urlIn(lang, 'inbox')}">${esc(t.btn)}</a>${calBtn(t.btn2, 'ib-btn-ghost')}</div>
      </div>
      ${anteprima(t)}
    </div>
    ${funzioni(t, 'h3', 4)}
  </div></section>`;
}

// Pagina servizio: pannello con tutte le funzioni e le regole.
export function inboxFunzioni(lang) {
  const t = INBOX[lang];
  return `<section class="ov-section" id="funzioni"><div class="ov-wrap"><div class="ib-sec ib-panel">${funzioni(t, 'h2')}</div></div></section>`;
}
