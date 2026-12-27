// «Tre modi di lavorare con Ovia» + «Trova la tua strada»: la mappa del sito, subito sotto l'apertura della home.
// Testi e regole in data/modi.mjs, stile in assets/ovia-pages.css (sezione TRE MODI), gesti in assets/ovia-home.js.
import { MODI, STRUMENTI } from '../../data/modi.mjs';
import { esc, calBtn } from './layout.mjs';

export const PALLINO = '<span class="ov-pt">.<i aria-hidden="true"></i></span>';
export const conPallino = t => esc(t).replace(/\.$/, PALLINO);

// Un segno per ogni modo, sempre con il pallino: la salita (impari), l'interruttore (accendi), il pezzo che manca (costruiamo).
const SEGNO = {
  impara: '<path d="M4 42h14V31h14V20h14V9h14"/><circle class="md-dot" cx="53" cy="4.5" r="4.5"/>',
  usa: '<rect x="4" y="13" width="56" height="28" rx="14"/><circle class="md-dot" cx="46" cy="27" r="9"/>',
  costruire: '<path d="M4 5h24v18H4zM36 5h24v18H36zM4 31h24v14H4z"/><path class="md-vuoto" d="M36 31h24v14H36z"/><circle class="md-dot" cx="48" cy="38" r="4.5"/>',
};

export function modiHome(lang) {
  const t = MODI[lang], S = t.strada, attr = x => x.it && lang === 'en' ? ' hreflang="it"' : '';
  const card = m => `<li class="md md-${m.id}" data-modo="${m.id}">
        <svg class="md-g" viewBox="0 0 64 48" aria-hidden="true">${SEGNO[m.id]}</svg>
        <p class="md-tua" hidden>${esc(S.tua)}</p>
        <h3><span class="md-n">${esc(m.nome)}</span> ${esc(m.h)}</h3>
        <p>${esc(m.p)}</p>
        ${m.punti ? `<ul class="md-li">${m.punti.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${m.id === 'usa' ? `<ul class="md-str">${STRUMENTI[lang].map(x => `<li><a href="${x.href}"${attr(x)}><strong>${esc(x.nome)}</strong><span>${esc(x.frase)}</span></a></li>`).join('')}</ul>` : ''}
        ${m.passi ? `<ol class="md-pa">${m.passi.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
        <div class="md-f"><span>${esc(m.nota)}</span>${m.cal ? calBtn(m.cta, 'ov-btn-ghost') : `<a class="ov-btn ov-btn-ghost" href="${m.href}"${attr(m)}>${esc(m.cta)}</a>`}</div>
      </li>`;
  return `<section class="ov-section md-sec" id="tre-modi" aria-labelledby="md-h"><div class="ov-wrap">
    <h2 class="ov-h2" id="md-h">${conPallino(t.h)}</h2>
    <p class="ov-lead">${esc(t.p)}</p>
    <ul class="md-grid">
      ${t.lista.map(card).join('\n      ')}
    </ul>
    <div class="tv" id="trova-la-tua-strada" data-strada>
      <div class="tv-l">
        <h3 id="tv-h">${conPallino(S.h)}</h3>
        <p>${esc(S.p)}</p>
        <ol class="tv-st" aria-hidden="true">${S.q.map(() => '<li></li>').join('')}</ol>
      </div>
      <div class="tv-r" data-strada-box role="group" aria-labelledby="tv-h">
        <p class="tv-n">${esc(S.n.replace('{n}', 1))}</p>
        <h4 tabindex="-1">${esc(S.q[0].h)}</h4>
        <div class="tv-a">${S.q[0].a.map(([v, a, b]) => `<button type="button" data-v="${v}"><strong>${esc(a)}</strong>${b ? `<span>${esc(b)}</span>` : ''}</button>`).join('')}</div>
      </div>
    </div>
    <p class="md-filo">${esc(t.filo)}</p>
  </div></section>`;
}

// Etichetta che dice a quale dei tre modi appartiene una sezione della home.
export const modoTag = (lang, id) => `<p class="md-tag"><i aria-hidden="true"></i>${esc(MODI[lang].menu[['impara', 'usa', 'costruire'].indexOf(id)])}</p>`;
