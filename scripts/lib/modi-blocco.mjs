// «Tre modi di lavorare con Ovia» + «Trova la tua strada»: la mappa del sito, subito sotto l'apertura della home.
// Testi e regole in data/modi.mjs, stile in assets/ovia-pages.css (sezione TRE MODI), gesti in assets/ovia-home.js.
import { MODI, STRUMENTI } from '../../data/modi.mjs';
import { esc, calBtn } from './layout.mjs';
import { PUNTO } from './ingresso.mjs';

export const conPallino = t => esc(t).replace(/\.$/, PUNTO);

// Un segno per ogni modo, sempre con il pallino: la salita (impari), l'interruttore (accendi), il pezzo che manca (costruiamo).
const SEGNO = {
  impara: '<path d="M4 42h14V31h14V20h14V9h14"/><circle class="md-dot" cx="53" cy="4.5" r="4.5"/>',
  usa: '<rect x="4" y="13" width="56" height="28" rx="14"/><circle class="md-dot" cx="46" cy="27" r="9"/>',
  costruire: '<path d="M4 5h24v18H4zM36 5h24v18H36zM4 31h24v14H4z"/><path class="md-vuoto" d="M36 31h24v14H36z"/><circle class="md-dot" cx="48" cy="38" r="4.5"/>',
};

// La mappa della strada: tre domande, tre arrivi. Il pallino avanza a ogni risposta e si ferma sull'arrivo giusto.
const RAMI = [['impara', 'M10 78H150C196 78 188 20 236 20H252', 20], ['usa', 'M10 78H252', 78], ['costruire', 'M10 78H150C196 78 188 136 236 136H252', 136]];
const mappa = nomi => `<svg class="tv-map" viewBox="0 0 384 156" aria-hidden="true" data-strada-mappa>
          ${RAMI.map(([, d]) => `<path class="tv-via" d="${d}"/>`).join('')}
          ${RAMI.map(([id, d]) => `<path class="tv-fatta" data-ramo="${id}" d="${d}"/>`).join('')}
          ${[10, 60, 110].map(x => `<circle class="tv-nodo" cx="${x}" cy="78" r="5"/>`).join('')}
          ${RAMI.map(([id, , y], i) => `<g class="tv-arrivo" data-arrivo="${id}"><circle cx="258" cy="${y}" r="6"/><text x="275" y="${y + 5.5}">${esc(nomi[i])}</text></g>`).join('')}
          <g class="tv-qui" transform="translate(10 78)"><circle class="tv-eco" r="9"/><circle class="tv-pallino" r="9"/></g>
        </svg>`;

export function modiHome(lang) {
  const t = MODI[lang], S = t.strada, attr = x => x.it && lang === 'en' ? ' hreflang="it"' : '';
  const card = m => `<li class="md md-${m.id}" data-modo="${m.id}">
        <svg class="md-g" viewBox="0 0 64 48" aria-hidden="true">${SEGNO[m.id]}</svg>
        <p class="md-tua" hidden>${esc(S.tua)}</p>
        <h3><span class="md-n">${esc(m.nome)}<span class="ov-sr">:</span></span> ${esc(m.h)}</h3>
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
        ${mappa(t.menu)}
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
