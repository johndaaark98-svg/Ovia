// /404.html: la mostra GitHub Pages quando un indirizzo non esiste. Rimanda ai tre modi, in italiano e in inglese.
import { writeFileSync } from 'node:fs';
import { head, header, footer, esc } from './lib/layout.mjs';
import { MODI, ACADEMY } from '../data/modi.mjs';

const ROOT = new URL('..', import.meta.url).pathname;

export function build404() {
  const [impara, usa, costruire] = MODI.it.lista;
  const vie = [[impara, ACADEMY], [usa, '/#usa'], [costruire, '/servizi/']];
  const html = head({ title: 'Pagina non trovata | Ovia', description: 'Questa pagina non esiste o ha cambiato indirizzo. Da qui si riparte: impara, usa, fai costruire.', path: '/404.html', alt: { it: '/404.html', en: null }, extra: '<meta name="robots" content="noindex">' })
    + header('', 'it', { it: '/', en: '/en/' }) + `
<main><div class="ov-wrap">
  <section class="bl-hero">
    <p class="ov-eyebrow">Pagina non trovata</p>
    <h1>Qui non c’è niente. Decidi tu dove andare.</h1>
    <p class="ov-lead">L’indirizzo è cambiato, oppure c’è un errore di battitura. <span lang="en">This page doesn’t exist: <a href="/en/" style="text-decoration:underline;text-underline-offset:3px">go to the English home</a>.</span></p>
    <div class="hm-ctas" style="margin-top:28px"><a class="ov-btn" href="/">Torna alla home</a></div>
  </section>
  <ul class="hm-svc" style="max-width:760px;border-top:1px solid var(--ink)">${vie.map(([m, h]) => `<li><a href="${h}"><strong>${esc(m.nome)}</strong><span>${esc(m.h)}</span><em>Vai</em></a></li>`).join('')}</ul>
</div></main>` + footer('it');
  writeFileSync(ROOT + '404.html', html);
}
