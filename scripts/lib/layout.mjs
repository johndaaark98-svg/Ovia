// Layout condiviso (head, header, footer) per pagine servizio, FAQ e blog — IT e EN.
// Tutte le funzioni ricevono il percorso ITALIANO della pagina (itP) e la lingua:
// il percorso inglese e i link hreflang vengono calcolati da scripts/lib/i18n.mjs.
import { SITE, prodottiIn, urlOf } from '../../data/prodotti.mjs';
import { UI, pathFor, enPath } from './i18n.mjs';
import { LOGO_SVG } from './logo.mjs';
import { MODI, STRUMENTI, SUITE, ACADEMY } from '../../data/modi.mjs';
import { CORSO } from '../../data/academy.mjs';

export const esc = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export const svgGlyph = (glyph, cls = '') => `<svg viewBox="0 0 88 88" aria-hidden="true" class="${cls}">${glyph}</svg>`;

export const urlIn = (lang, id) => pathFor(lang, urlOf(id));

export const calBtn = (label = SITE.cta, extra = '', sm = false) =>
  `<button type="button" class="ov-btn${sm ? ' sm' : ''}${extra ? ' ' + extra : ''}" data-cal-link="${SITE.calLink}" data-cal-namespace="${SITE.calNamespace}" data-cal-config='{"layout":"month_view","theme":"light"}'>${esc(label)}</button>`;
export const ctaIn = lang => UI[lang].cta;

// altIt / altEn: percorsi delle due versioni (null = versione non disponibile)
export function head({ title, description, path, lang = 'it', type = 'website', jsonld = [], extra = '', alt }) {
  const u = UI[lang];
  const itP = alt ? alt.it : path;
  const enP = alt ? alt.en : enPath(path);
  const self = lang === 'en' ? enP : itP;
  const alts = [itP && `<link rel="alternate" hreflang="it" href="${SITE.url}${itP}">`, enP && `<link rel="alternate" hreflang="en" href="${SITE.url}${enP}">`, itP && `<link rel="alternate" hreflang="x-default" href="${SITE.url}${itP}">`].filter(Boolean).join('\n');
  return `<!doctype html>
<html lang="${u.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(SITE.url + self)}">
${itP && enP ? alts : ''}
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/brand/ovia-app-icon-512.png">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${esc(SITE.url + self)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:locale" content="${u.locale}">
<meta property="og:site_name" content="Ovia">
<meta property="og:image" content="${SITE.url}/assets/og/ovia${lang === 'en' ? '-en' : ''}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${lang === 'en' ? 'Ovia. AI prepares the work. You decide.' : 'Ovia. L’AI prepara il lavoro. Tu decidi.'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" title="Blog Ovia" href="${lang === 'en' ? '/en/blog/feed.xml' : '/blog/feed.xml'}">
<script>/Mac|iP(hone|ad|od)/.test(navigator.platform||"")||(function(l){l.rel="preload";l.href="/assets/fonts/inter-latin.woff2";l.as="font";l.type="font/woff2";l.crossOrigin="";document.head.appendChild(l)})(document.createElement("link"))</script>
<link rel="stylesheet" href="/assets/ovia-pages.css">
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
${extra}
</head>
<body>
<div class="ov-page">`;
}

// Selettore lingua: link alla stessa pagina nell'altra lingua (o alla home se non esiste)
export function langSwitch(lang, alt) {
  const itHref = alt?.it || '/', enHref = alt?.en || '/en/';
  return `<div class="ov-lang" role="group" aria-label="${UI[lang].switchLabel}"><a href="${itHref}" hreflang="it" lang="it"${lang === 'it' ? ' aria-current="true"' : ''}>IT</a><a href="${enHref}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a></div>`;
}

// Menu: i tre modi di lavorare con Ovia (Impara, Usa, Fai costruire), poi chi siamo. cta: l'invito della pagina,
// { label, href } quando non è il Process Check (per esempio la lista d'attesa di Ovia Sonar).
export function header(current = '', lang = 'it', alt, { cta } = {}) {
  const u = UI[lang], P = p => pathFor(lang, p), [impara, usa, costruire] = MODI[lang].menu;
  const qui = id => current === id ? ' aria-current="page"' : '';
  const voce = (href, nome, frase, id) => `<a href="${href}"${qui(id)}>${esc(nome)}<small>${esc(frase)}</small></a>`;
  const usaV = STRUMENTI[lang].map(x => voce(x.href, x.nome, x.frase, x.id)).join('');
  const costruireV = prodottiIn(lang).filter(p => p.id !== 'inbox').map(p => voce(urlIn(lang, p.id), p.name, p.tagline, p.id)).join('');
  const tendina = (nome, voci, on) => `<div class="ov-dd${on ? ' is-qui' : ''}"><button type="button" aria-expanded="false" aria-haspopup="true">${esc(nome)}<i aria-hidden="true"></i></button><div class="ov-dd-menu">${voci}</div></div>`;
  const home = P('/'), inUsa = ['inbox', 'sonar', 'suite', 'pacchetti'].includes(current), inCostruire = prodottiIn(lang).some(p => p.id === current && p.id !== 'inbox');
  return `<header class="ov-header">
  <div class="ov-brand"><a href="${home}" class="ov-logo" aria-label="Ovia, ${u.home}">${LOGO_SVG}</a><span class="ov-sign">${esc(u.sign)}</span></div>
  <div class="ov-header-right">
  ${langSwitch(lang, alt)}
  <button type="button" class="ov-burger" aria-label="${u.nav.menu}" aria-expanded="false">Menu</button>
  </div>
  <nav class="ov-nav" aria-label="${u.nav.main}">
    <a href="${ACADEMY}"${qui('academy')}>Academy</a>
    ${tendina(usa, usaV, inUsa)}
    ${tendina(costruire, `${costruireV}<a class="tutti" href="${P('/servizi/')}">${u.nav.allServices}</a>`, inCostruire)}
    <a href="${P('/chi-siamo.html')}"${qui('chi-siamo')}>${u.nav.about}</a>
    <a href="${P('/blog/')}"${qui('blog')}>${u.nav.blog}</a>
    <a href="${P('/faq.html')}"${qui('faq')}>${u.nav.faq}</a>
    ${cta ? `<a class="ov-btn sm" href="${cta.href}">${esc(cta.label)}</a>` : calBtn(u.cta, '', true)}
  </nav>
</header>`;
}

// Piè di pagina: la stessa mappa del menu, per esteso.
export function piede(lang = 'it') {
  const u = UI[lang], f = u.footer, P = p => pathFor(lang, p), home = P('/'), [impara, usa, costruire] = MODI[lang].menu;
  const a = (href, t) => `<a href="${href}">${esc(t)}</a>`;
  return `<footer class="ov-footer">
  <div class="ov-wrap">
    <div class="cols">
      <div>
        <a href="${home}" class="ov-logo" aria-label="Ovia">${LOGO_SVG}</a>
        <p class="sign">${esc(u.sign)}</p>
        <p style="margin-top:12px">${esc(u.positioning)} ${esc(f.about)}</p>
        <p style="margin-top:14px"><a href="mailto:${SITE.email}">${SITE.email}</a><a href="https://www.linkedin.com/company/oviaitalia" target="_blank" rel="noopener">LinkedIn</a></p>
      </div>
      <div><p class="ft-h">${esc(impara)}</p>${a(ACADEMY, 'Ovia Academy')}${a(CORSO.path, CORSO.titolo)}${a(CORSO.prova, f.freeWorld)}<p class="ft-h ft-2">${esc(usa)}</p>${STRUMENTI[lang].map(x => a(x.href, x.nome)).join('')}${SUITE.map(([n, h]) => a(h, n)).join('')}</div>
      <div><p class="ft-h">${esc(costruire)}</p>${a(P('/servizi/'), f.all)}${prodottiIn(lang).filter(p => p.id !== 'inbox').map(p => a(urlIn(lang, p.id), p.name)).join('')}${a(P('/siti-studi-professionali.html'), f.sitiStudi)}${a(P('/siti-attivita-locali.html'), f.sitiLocali)}</div>
      <div><p class="ft-h">${f.ovia}</p>${a(P('/chi-siamo.html'), f.aboutUs)}${a(home + '#metodo', f.method)}${a(home + '#sicurezza', f.security)}${a(P('/blog/'), f.blog)}${a(P('/faq.html'), f.faq)}${a(P('/blog/feed.xml'), f.rss)}<p class="ft-h ft-2">${f.legal}</p>${a(P('/privacy.html'), f.privacy)}${a(P('/cookie.html'), f.cookie)}${a(P('/termini.html'), f.terms)}${a(ACADEMY + 'condizioni.html', f.courseTerms)}</div>
    </div>
    <p class="legal">${esc(SITE.legal)} · © Ovia ${new Date().getFullYear()}</p>
  </div>
</footer>`;
}

export function footer(lang = 'it') {
  return `${piede(lang)}
</div>
<script src="/assets/ovia-pages.js" defer></script>
<script src="/assets/ovia-agent.js" defer></script>
</body>
</html>`;
}

// Testo con **grassetto** e [[fonte]] → <sup> numerato (refs = array ordinato di chiavi)
export function rich(text, refs = [], lang = 'it') {
  let s = esc(text);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[\[([a-z0-9-]+)\]\]/g, (_, k) => {
    let i = refs.indexOf(k);
    if (i < 0) { refs.push(k); i = refs.length - 1; }
    return `<sup class="ov-ref"><a href="#fonte-${i + 1}" aria-label="${lang === 'en' ? 'Source' : 'Fonte'} ${i + 1}">[${i + 1}]</a></sup>`;
  });
  return s;
}
