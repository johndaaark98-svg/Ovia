// Blocco «Ovia Academy» della homepage (solo italiano: il corso è in italiano).
// Testi in data/academy.mjs (T_HOME), stile in assets/ovia-academy.css.
import { CORSO, T_HOME } from '../../data/academy.mjs';
import { esc } from './layout.mjs';
import { modoTag } from './modi-blocco.mjs';

export const academyCss = lang => (lang === 'it' ? '\n<link rel="stylesheet" href="/assets/ovia-academy.css">' : '');

export function academyHome(lang) {
  if (lang !== 'it') return '';
  const t = T_HOME;
  return `<section class="ov-section ac" id="academy" aria-labelledby="academy-h"><div class="ov-wrap">${modoTag(lang, 'impara')}<div class="ac-home ac-blu">
    <div class="ac-home-t"><p class="ac-et">${esc(t.et)}</p><h2 id="academy-h">${esc(t.h)}</h2><p>${esc(t.p)}</p><div class="ac-ctas"><a class="ac-btn ac-btn-w" href="${CORSO.path}">${esc(t.cta)}</a><a class="ac-btn ac-btn-g" href="${CORSO.prova}">${esc(t.prova)}</a></div></div>
    <img src="/assets/academy/testata.webp" srcset="/assets/academy/testata-900.webp 900w, /assets/academy/testata.webp 1600w" sizes="(max-width: 960px) 104vw, 720px" alt="Il mondo 3D del corso: due isole collegate da un ponte" width="1600" height="1045" loading="lazy" decoding="async">
  </div></div></section>`;
}
