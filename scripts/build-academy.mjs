// Genera le pagine di Ovia Academy (solo italiano):
//   /academy/index.html                        hub
//   /academy/project-management-sistemi-ai.html   pagina del corso (gli indirizzi di prima rimandano qui)
//   /academy/condizioni.html                   condizioni di vendita
// Testi, prezzi, programma e indirizzo della piattaforma stanno in data/academy.mjs.
// La prova giocabile (/academy/prova/) è un'applicazione a parte e non passa da qui.
import { writeFileSync, mkdirSync } from 'node:fs';
import { SITE } from '../data/prodotti.mjs';
import {
  CORSO, CERTIFICATO, LINK, HUB, CONDIZIONI, PREZZI, prezzoPosto, MONDI, T, T_HUB, FAQ_CORSO, VENDITORE,
} from '../data/academy.mjs';
import { head, header, footer, esc } from './lib/layout.mjs';
import { LOGO_SVG } from './lib/logo.mjs';
import { faqInline } from './build-faq.mjs';
import { condizioni } from './lib/academy-condizioni.mjs';
import { certificatoBlocco, certificatoScript } from './lib/certificato-blocco.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const IMG = '/assets/academy/';
const ALT = path => ({ it: path, en: null });
const nn = i => String(i + 1).padStart(2, '0');
const euro = n => `${n} €`;
// nei titoli grandi il nome va a capo in un punto solo: «Project Management / dei Sistemi AI»
const NOME = esc(CORSO.titolo).replace('Project Management', 'Project&nbsp;Management').replace('Sistemi AI', 'Sistemi&nbsp;AI');
const UNO = PREZZI.fasce[0].euro;
// la foto della classe: il server che la conserva la prepara nella misura che serve
const FOTO = '037e147dd5d38f8d74511b6d00b2f6c3_generated_ccc09edc.jpg';
const foto = w => `https://media.base44.com/images/public/6b322e7b0ba6e858b856d31a/${FOTO}/v1/fill/w_${w},h_${Math.round(w * 9 / 16)},al_c,q_84,usm_0.66_1.00_0.01,enc_auto,quality_auto/${FOTO}`;
const plain = t => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

// percorsi, immagine di condivisione, foglio di stile della sezione
const extra = (og, alt) => `<meta property="og:image" content="${SITE.url}/assets/og/${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:image" content="${SITE.url}/assets/og/${og}">
<link rel="stylesheet" href="/assets/ovia-academy.css">`;
const briciole = voci => `<nav class="ov-breadcrumb" aria-label="Percorso">${voci.map(([n, h], i) => (h ? `<a href="${h}">${esc(n)}</a>` : `<span aria-current="page" class="qui">${esc(n)}</span>`) + (i < voci.length - 1 ? '<span aria-hidden="true">/</span>' : '')).join('')}</nav>`.replace(/<span aria-current="page" class="qui">([^<]*)<\/span>/, '$1');
const ldBriciole = voci => ({ '@type': 'BreadcrumbList', itemListElement: voci.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.url + h })) });
// l'assistente del sito parla dei servizi su misura e non conosce i corsi: qui non c'è, ci sono le domande frequenti e l'email
const chiudi = (js = true) => (js ? '\n<script src="/assets/ovia-academy.js" defer></script>' : '') + footer('it').replace('<script src="/assets/ovia-agent.js" defer></script>\n', '');

const ORG = { '@type': 'Organization', '@id': SITE.url + '/#organization', name: 'Ovia', legalName: VENDITORE.nome, url: SITE.url, email: VENDITORE.email, vatID: 'IT' + VENDITORE.piva, address: { '@type': 'PostalAddress', streetAddress: 'Via Bonn 22', postalCode: '07026', addressLocality: 'Olbia', addressCountry: 'IT' } };
const LUCA = { '@type': 'Person', '@id': SITE.url + '/chi-siamo.html#luca-lorenzo', name: 'Luca Lorenzo', jobTitle: 'Fondatore e CEO', url: 'https://lucalorenzo.it/' };

function ldCorso() {
  const url = SITE.url + CORSO.path, f = PREZZI.fasce;
  const offerta = (o) => ({ '@type': 'Offer', category: 'Paid', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', seller: { '@id': SITE.url + '/#organization' }, ...o });
  return {
    '@type': 'Course', '@id': url + '#corso', name: CORSO.titolo, description: T.seo.desc, url, inLanguage: 'it',
    image: `${SITE.url}/assets/og/academy-corso.jpg`, provider: { '@id': SITE.url + '/#organization' },
    teaches: T.saprai.voci.map(([a, b]) => `${a} ${b}`), timeRequired: `PT${CORSO.numeri.ore}H`, isAccessibleForFree: false,
    educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Certificato di completamento', credentialCategory: 'Certificato di completamento' },
    hasCourseInstance: [{ '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${CORSO.numeri.ore}H`, inLanguage: 'it', instructor: LUCA }],
    syllabusSections: MONDI.map((m, i) => ({ '@type': 'Syllabus', name: `Mondo ${i + 1}: ${m.nome}`, description: `${m.sotto}. ${m.impari.join('. ')}.` })),
    offers: [
      offerta({ name: 'Un posto', price: f[0].euro.toFixed(2), url: url + '#prezzo' }),
      offerta({ name: `Da ${f[1].da} posti, prezzo a persona`, price: f[1].euro.toFixed(2), url: url + '#gruppi', eligibleQuantity: { '@type': 'QuantitativeValue', minValue: f[1].da, maxValue: f[2].da - 1 } }),
      offerta({ name: `Da ${f[2].da} posti, prezzo a persona`, price: f[2].euro.toFixed(2), url: url + '#gruppi', eligibleQuantity: { '@type': 'QuantitativeValue', minValue: f[2].da, maxValue: PREZZI.max } }),
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Pagina del corso                                                    */
/* ------------------------------------------------------------------ */
function vetrine() {
  return [
    `<div class="ac-vetro v-gioca"><img src="${IMG}scena-gioca.webp" alt="" width="900" height="675" loading="lazy" decoding="async"><div class="v-inv"><kbd><span class="tasto">Invio</span><span class="dito">Siediti</span></kbd><span><b>${esc(T.scene.invito[0])}</b><small>${esc(T.scene.invito[1])}</small></span></div></div>`,
    `<div class="ac-vetro v-prog"><div class="v-foglio"><em>Il tuo progetto · domanda ${T.scene.domanda.n} di ${CORSO.numeri.progetto}</em><b>${esc(T.scene.domanda.q)}</b><div class="r">${esc(T.scene.domanda.r)}</div><div class="p" aria-hidden="true">${Array.from({ length: CORSO.numeri.progetto }, (_, i) => `<i${i < T.scene.domanda.n ? ' class="on"' : ''}></i>`).join('')}</div></div></div>`,
    `<div class="ac-vetro v-guard"><img src="${IMG}sfida.webp" alt="" width="900" height="720" loading="lazy" decoding="async"><div class="v-dom"><em>${esc(T.scene.guardiano.chi)} · ${T.scene.guardiano.n} di 5 <span aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i${i < T.scene.guardiano.n ? ' class="on"' : ''}></i>`).join('')}</span></em><b>${esc(T.scene.guardiano.q)}</b></div></div>`,
    `<div class="ac-vetro v-fine"><div class="v-carte" aria-hidden="true"><div><b>Piano di progetto</b><i></i><i></i><i></i></div><div><b>Certificato</b><i></i><i></i></div></div><img src="${IMG}pallino-tocco.webp" alt="" width="520" height="520" loading="lazy" decoding="async"></div>`,
  ];
}

function mondo(m, i) {
  const n = m.lezioni.length;
  return `<li data-mondo="${i}" id="mondo-${i + 1}"${i === 0 ? ' class="qui"' : ''}><details${i === 0 ? ' open' : ''}>
        <summary><span class="n" aria-hidden="true">${nn(i)}</span><img class="mini" src="${IMG}mondo-${nn(i)}-s.webp" alt="" width="276" height="207" loading="lazy" decoding="async"><span class="t"><strong><span class="ac-sr">Mondo ${i + 1}: </span>${esc(m.nome)}</strong><span>${esc(m.sotto)}</span></span><span class="q">${m.gratis ? '<span class="g">Gratis</span>' : `${n} lezioni`}</span><span class="x" aria-hidden="true"></span></summary>
        <div class="ac-dentro">
          <div><h3>Alla fine sai</h3><ul>${m.impari.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div><h3>Le ${n} lezioni</h3><ol>${m.lezioni.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
          <div class="ac-prove"><p><em>Laboratorio</em><strong>${esc(m.lab[0])}</strong>${esc(m.lab[1])}</p><div class="ac-guardiano"><img src="${IMG}guardiano-${nn(i)}.webp" alt="" width="300" height="326" loading="lazy" decoding="async"><p><em>Il guardiano</em><strong>${esc(m.guardiano[0])}</strong>«${esc(m.guardiano[1])}»</p></div></div>
        </div>
      </details></li>`;
}

function paginaCorso() {
  const voci = [['Home', '/'], ['Ovia Academy', HUB], [CORSO.titolo, CORSO.path]], url = SITE.url + CORSO.path;
  const jsonld = [{ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: T.seo.title, description: T.seo.desc, inLanguage: 'it-IT', isPartOf: { '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url + '/', name: 'Ovia' }, mainEntity: { '@id': url + '#corso' } },
    ORG, ldCorso(), ldBriciole(voci),
    { '@type': 'FAQPage', '@id': url + '#domande', mainEntity: FAQ_CORSO.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
  ] }];
  const h = T.hero, f = PREZZI.fasce, pr = T.prezzo;
  const visual = vetrine();
  const pre = `<link rel="preload" as="image" href="${IMG}testata.webp" type="image/webp" media="(min-width: 761px)" fetchpriority="high">\n<link rel="preload" as="image" href="${IMG}testata-900.webp" type="image/webp" media="(max-width: 760px)" fetchpriority="high">`;

  return head({ title: T.seo.title, description: T.seo.desc, path: CORSO.path, alt: ALT(CORSO.path), jsonld, extra: extra('academy-corso.jpg', `Il mondo 3D del corso «${CORSO.titolo}» di Ovia Academy`) + '\n' + pre }).replace('<div class="ov-page">', '<div class="ov-page ac-corso-pagina">') + header('academy', 'it', ALT(CORSO.path)) + `
<main class="ac">
  <section class="ac-hero" data-hero aria-labelledby="ac-h1">
    <div class="ov-wrap ac-hero-in">
      ${briciole([['Home', '/'], ['Ovia Academy', HUB], ['Il corso']]).replace('class="ov-breadcrumb"', 'class="ov-breadcrumb ac-crumb"')}
      <div class="ac-copy">
        <p class="ac-et">${esc(h.et)}</p>
        <h1 id="ac-h1">${NOME} <span>${esc(h.h1)}</span></h1>
        <p class="ac-lead">${esc(h.lead)}</p>
        <div class="ac-ctas"><a class="ac-btn ac-btn-w" href="${LINK.acquista()}">Iscriviti · ${euro(UNO)}</a><a class="ac-btn ac-btn-g" href="${CORSO.prova}" data-prova>${esc(h.gioca)}</a></div>
        <p class="ac-nota">${esc(h.nota)}<br>Hai già il corso? <a href="${LINK.accedi}">Accedi</a></p>
      </div>
    </div>
    <a class="ac-scena" href="${CORSO.prova}" data-prova aria-label="${esc(h.qui)}: ${esc(h.quiNota)}">
      <picture><source media="(max-width: 760px)" srcset="${IMG}testata-900.webp" width="900" height="588"><img src="${IMG}testata.webp" alt="Il mondo 3D del corso: Pallino, una pallina blu, cammina lungo le tappe del Campo Base; un ponte porta alla Città dei Dati" width="1600" height="1045" fetchpriority="high" decoding="async"></picture>
      <span class="ac-pal" data-pallino aria-hidden="true"><i></i></span>
      <span class="ac-play" aria-hidden="true"><i></i>${esc(h.qui)}</span>
    </a>
    <div class="ac-gioco" data-gioco hidden></div>
  </section>

  <div class="ov-wrap"><dl class="ac-fatti">${T.fatti.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div>

  <div class="ac-barra" data-barra><nav class="ov-wrap ac-barra-in" aria-label="In questa pagina"><strong>${esc(CORSO.titolo)}</strong><a href="#come-funziona">Come funziona</a><a href="#chiara">Chiara</a><a href="#programma">Programma</a><a href="#piano">Il Piano</a><a href="#prezzo">Prezzo</a><a href="#domande">Domande</a><a href="${LINK.accedi}">Accedi</a><a class="ac-btn" href="${LINK.acquista()}">Iscriviti · ${euro(UNO)}</a></nav></div>

  <section class="ov-section" id="per-chi"><div class="ov-wrap ac-due">
    <div><h2 class="ov-h2">${esc(T.perChi.h)}</h2><p class="ov-lead">${esc(T.perChi.p)}</p></div>
    <div>
      <div class="ac-si">${T.perChi.si.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
      <div class="ac-no"><h3>${esc(T.perChi.noH)}</h3><ul>${T.perChi.no.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>
  </div></section>

  <section class="ov-section" id="saprai-fare"><div class="ov-wrap">
    <h2 class="ov-h2">${esc(T.saprai.h)}</h2><p class="ov-lead">${esc(T.saprai.p)}</p>
    <ul class="ac-saprai">${T.saprai.voci.map(([a, b]) => `<li><strong>${esc(a)}</strong>${esc(b)}</li>`).join('')}</ul>
  </div></section>

  <section class="ov-section" id="come-funziona"><div class="ov-wrap">
    <h2 class="ov-h2">${esc(T.come.h)}</h2><p class="ov-lead">${esc(T.come.p)}</p>
    <ol class="ac-passi">${T.come.passi.map(([a, b], i) => `<li>${visual[i]}<h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
  </div></section>

  <section class="ov-section" id="chiara"><div class="ov-wrap">
    <div class="ac-chiara-h"><h2 class="ov-h2">${esc(T.chiara.h)}</h2><p class="ov-lead">${esc(T.chiara.p)}</p></div>
    <a class="ac-aula" href="${CORSO.prova}?lavagna" data-prova aria-label="${esc(T.chiara.invito)}: ${esc(T.chiara.durata)}">
      <img class="foto" src="${foto(1440)}" srcset="${foto(720)} 720w, ${foto(1080)} 1080w, ${foto(1440)} 1440w, ${foto(2160)} 2160w" sizes="(max-width: 960px) 100vw, 1200px" alt="${esc(T.chiara.alt)}" width="1440" height="810" loading="lazy" decoding="async">
      <span class="lav" aria-hidden="true"><img src="${IMG}lavagna.webp" alt="" width="900" height="658" loading="lazy" decoding="async"></span>
      <span class="banco" aria-hidden="true"><img src="${IMG}banco.webp" alt="" width="2000" height="417" loading="lazy" decoding="async"><img class="pal" src="${IMG}pallino-dietro.webp" alt="" width="600" height="375" loading="lazy" decoding="async"></span>
      <span class="guarda" aria-hidden="true"><i></i><b>${esc(T.chiara.invito)}</b><small>${esc(T.chiara.durata)}</small></span>
      <span class="eti">${esc(T.chiara.eti)}</span>
    </a>
    <div class="ac-tre">${T.chiara.voci.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
  </div></section>

  <section class="ac-banda ac-blu" id="guardiani" aria-labelledby="ac-g-h" data-guardiani>
    <div class="ov-wrap"><h2 id="ac-g-h">${esc(T.guardiani.h)}</h2></div>
    <div class="ac-scena-g">
      <p class="ac-fumetto" data-fumetto aria-live="polite"><span>«${esc(MONDI[0].guardiano[1])}»</span></p>
      <ul class="ac-fila">${MONDI.map((m, i) => `<li><button type="button" aria-pressed="${i === 0}" data-frase="${esc(m.guardiano[1])}"><img src="${IMG}guardiano-${nn(i)}.webp" alt="" width="300" height="326" loading="lazy" decoding="async"><strong>${esc(m.guardiano[0])}</strong><span>${esc(m.nome)}</span></button></li>`).join('')}</ul>
    </div>
  </section>

  <section class="ov-section" id="programma"><div class="ov-wrap">
    <h2 class="ov-h2">${esc(T.programma.h)}</h2><p class="ov-lead">${esc(T.programma.p)}</p>
    <div class="ac-mondi" data-mondi>
      <div class="ac-teatro ac-blu" aria-hidden="true" data-teatro data-img="${IMG}mondo-">
        <p class="ac-teatro-t"><b>${esc(MONDI[0].nome)}</b><span>${esc(MONDI[0].sotto)}</span></p>
        <img class="on" src="${IMG}mondo-01.webp" alt="" width="1040" height="780" loading="lazy" decoding="async">
        <ol class="ac-teatro-p">${MONDI.map((_, i) => `<li${i === 0 ? ' class="qui"' : ''}></li>`).join('')}</ol>
      </div>
      <ol class="ac-lista">${MONDI.map(mondo).join('')}</ol>
    </div>
  </div></section>

  <section class="ov-section ac-notte" id="piano"><div class="ov-wrap ac-piano">
    <div class="ac-piano-t"><h2 class="ov-h2">${esc(T.piano.h)}</h2>${T.piano.p.map(x => `<p>${esc(x)}</p>`).join('')}<p class="nota">${esc(T.piano.nota)}</p></div>
    <div class="ac-doc"><article class="ac-doc-in" aria-label="Esempio di Piano di progetto, caso inventato">
      <div class="ac-doc-h"><div><p>${esc(T.piano.doc.et)}</p><h3>${esc(T.piano.doc.nome)}</h3><span>${esc(T.piano.doc.sotto)}</span></div><b class="tag">${esc(T.piano.doc.tag)}</b></div>
      <dl>${T.piano.doc.righe.map(([a, b, c]) => `<div${c === 'me' ? ' class="me"' : ''}><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
      <p class="ac-doc-f"><span>Creato con Ovia Academy</span><span>Il tuo sarà completo, con tutte e ${CORSO.numeri.progetto} le risposte</span></p>
    </article></div>
  </div></section>

  <section class="ov-section" id="compreso"><div class="ov-wrap ac-due">
    <div><h2 class="ov-h2">${esc(T.compreso.h)}</h2><p class="ov-lead">Tutto, per ${euro(UNO)}. Non ci sono livelli a pagamento né pezzi venduti a parte.</p></div>
    <ul class="ac-compreso">${T.compreso.voci.map(([a, b]) => `<li><strong>${esc(a)}</strong>${esc(b)}</li>`).join('')}</ul>
  </div></section>

  <section class="ov-section" id="chi-lo-insegna"><div class="ov-wrap ac-doc-luca">
    <img src="/assets/luca-lorenzo-480.webp" srcset="/assets/luca-lorenzo-240.webp 240w, /assets/luca-lorenzo-480.webp 480w, /assets/luca-lorenzo-680.webp 680w" sizes="(max-width: 960px) 260px, 340px" alt="Luca Lorenzo, fondatore e CEO di Ovia" width="900" height="1206" loading="lazy" decoding="async">
    <div><h2 class="ov-h2">${esc(T.docente.h)}</h2><h3>${esc(T.docente.nome)}</h3><p class="ruolo">${esc(T.docente.ruolo)}</p>${T.docente.p.map(x => `<p class="bio">${esc(x)}</p>`).join('')}<blockquote>${esc(T.docente.cit)}</blockquote><a class="ac-link" href="/chi-siamo.html">${esc(T.docente.link)}</a></div>
  </div></section>

  <section class="ov-section" id="prezzo"><div class="ov-wrap">
    <h2 class="ov-h2">${esc(pr.h)}</h2><p class="ov-lead">${esc(pr.p)}</p>
    <div class="ac-prezzi">
      <div class="ac-carta">
        <h3>${esc(pr.uno.h)}</h3><p class="ac-euro">${UNO}<small>€</small></p><p class="sotto">${esc(pr.uno.sotto)}</p>
        <ul>${pr.uno.voci.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <a class="ac-btn ac-btn-w" href="${LINK.acquista()}">${esc(pr.uno.cta)} · ${euro(UNO)}</a>
        <p class="piu">È per un’altra persona? <a href="${LINK.regalo}">Compralo come regalo</a></p>
      </div>
      <div class="ac-carta notte" id="gruppi" data-calcolo='${JSON.stringify({ fasce: PREZZI.fasce, max: PREZZI.max, link: LINK.acquista() })}'>
        <h3>${esc(pr.team.h)}</h3><p class="sotto">${esc(pr.team.sotto)}</p>
        <p class="desc">${esc(pr.team.p)}</p>
        <table class="ac-fasce"><caption class="ac-sr">Prezzo per persona secondo il numero di posti, IVA inclusa</caption><thead><tr><th scope="col">Posti</th><th scope="col" style="text-align:right">A persona</th></tr></thead><tbody>${f.map((x, i) => `<tr data-da="${x.da}"><th scope="row">${f[i + 1] ? `da ${x.da} a ${f[i + 1].da - 1}` : `da ${x.da} a ${PREZZI.max}`}</th><td>${euro(x.euro)}</td></tr>`).join('')}</tbody></table>
        <div class="ac-calc" data-calc-ui hidden>
          <label for="ac-posti">${esc(pr.team.etichetta)} <output for="ac-posti">5</output></label>
          <input type="range" id="ac-posti" min="2" max="${PREZZI.max}" value="5" step="1">
          <div class="ac-tot"><span data-tot-l>5 × ${euro(prezzoPosto(5))}, IVA inclusa</span><strong data-tot>${euro(5 * prezzoPosto(5))}</strong></div>
          <p class="ac-dritta" data-dritta aria-live="polite"></p>
        </div>
        <a class="ac-btn ac-btn-w" data-compra-posti href="${LINK.acquista(5)}">${esc(pr.team.cta)}</a>
        <p class="piu"><a href="mailto:${VENDITORE.email}?subject=${encodeURIComponent('Ovia Academy per più di 50 persone')}">${esc(pr.team.oltre)}</a></p>
      </div>
    </div>
    <div class="ac-ripensaci" id="recesso"><h3>${esc(T.recesso.h)}</h3><p>${esc(T.recesso.p)}</p><div><a class="ac-btn ac-btn-l" href="${LINK.recesso}">${esc(T.recesso.btn)}</a><a class="ac-link" href="${CONDIZIONI}">Condizioni di vendita</a></div></div>
  </div></section>

  ${certificatoBlocco({ h: T.certificato.h, p: T.certificato.p, onesto: T.certificato })}

  <section class="ov-section" id="domande"><div class="ov-wrap ac-due">
    <div><h2 class="ov-h2">Domande che ci fareste a voce</h2><p class="ov-lead">Manca la tua? Scrivici a <a class="ac-link" href="mailto:${VENDITORE.email}">${VENDITORE.email}</a>.</p></div>
    <div class="ov-faq" style="margin-top:0">${FAQ_CORSO.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${faqInline(a)}</p></div></details>`).join('')}</div>
  </div></section>

  <section class="ov-wrap" id="inizia"><div class="ac-fine ac-blu">
    <div><h2>${esc(T.fine.h)}</h2><p>${esc(T.fine.p)}</p><div class="ac-ctas"><a class="ac-btn ac-btn-w" href="${CORSO.prova}" data-prova>${esc(h.gioca)}</a><a class="ac-btn ac-btn-g" href="${LINK.acquista()}">Iscriviti · ${euro(UNO)}</a></div></div>
    <img src="${IMG}mondo-12.webp" alt="" width="1040" height="780" loading="lazy" decoding="async">
  </div></section>

  <div class="ac-compra" data-compra><p><strong>${euro(UNO)}</strong>una volta sola</p><a class="ac-btn" href="${LINK.acquista()}">Iscriviti</a></div>
</main>` + certificatoScript + chiudi();
}

/* ------------------------------------------------------------------ */
/* Hub                                                                  */
/* ------------------------------------------------------------------ */
function paginaHub() {
  const voci = [['Home', '/'], ['Ovia Academy', HUB]], url = SITE.url + HUB, N = CORSO.numeri, t = T_HUB;
  const jsonld = [{ '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url + '#webpage', url, name: t.seo.title, description: t.seo.desc, inLanguage: 'it-IT', about: { '@id': SITE.url + '/#organization' }, mainEntity: { '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', position: 1, url: SITE.url + CORSO.path, name: CORSO.titolo }] } },
    ORG, ldBriciole(voci),
  ] }];
  return head({ title: t.seo.title, description: t.seo.desc, path: HUB, alt: ALT(HUB), jsonld, extra: extra('og-academy.jpg', 'Ovia Academy: i corsi per chi dirige l’AI') }) + header('academy', 'it', ALT(HUB)) + `
<main class="ac">
  <div class="ov-wrap">
    ${briciole([['Home', '/'], ['Ovia Academy']])}
    <section class="ac-hub-h"><h1>${t.hero.h1.map(x => `<span>${esc(x)}</span>`).join(' ')}</h1><div><p class="ov-lead">${esc(t.hero.lead)}</p><p>Hai già un corso? <a class="ac-link" href="${LINK.accedi}">Accedi</a></p></div></section>
    <section class="ac-primo ac-blu" aria-labelledby="ac-primo-h">
      <div class="ac-primo-t"><p class="ac-et">${esc(t.corso.et)}</p><h2 id="ac-primo-h">${NOME}</h2><p>${esc(t.corso.p)}</p>
        <dl><div><dt>${N.mondi}</dt><dd>mondi</dd></div><div><dt>${N.lezioni}</dt><dd>lezioni</dd></div><div><dt>${N.ore}</dt><dd>ore circa</dd></div><div><dt>${euro(UNO)}</dt><dd>una volta sola</dd></div></dl>
        <div class="ac-ctas"><a class="ac-btn ac-btn-w" href="${CORSO.path}">${esc(t.corso.cta)}</a><a class="ac-btn ac-btn-g" href="${CORSO.prova}">Gioca gratis</a></div></div>
      <img src="${IMG}testata.webp" srcset="${IMG}testata-900.webp 900w, ${IMG}testata.webp 1600w" sizes="(max-width: 960px) 104vw, 860px" alt="Due isole del mondo 3D del corso, collegate da un ponte" width="1600" height="1045" fetchpriority="high" decoding="async">
    </section>
  </div>

  <section class="ov-section"><div class="ov-wrap"><h2 class="ov-h2">${esc(t.come.h)}</h2><div class="ac-quattro">${t.come.voci.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></div></section>

  ${certificatoBlocco({ h: t.certificato.h, p: t.certificato.p })}

  <section class="ov-section"><div class="ov-wrap ac-coppia" aria-label="Gruppi e prossimi corsi">
    <div class="ac-carta"><h2>${esc(t.team.h)}</h2><p>${esc(t.team.p)} Da ${PREZZI.fasce[1].da} posti ${euro(PREZZI.fasce[1].euro)} a persona, da ${PREZZI.fasce[2].da} posti ${euro(PREZZI.fasce[2].euro)}.</p><a class="ac-btn ac-btn-w" href="${CORSO.path}#gruppi">${esc(t.team.cta)}</a></div>
    <div class="ac-carta notte"><h2>${esc(t.prossimi.h)}</h2><p>${esc(t.prossimi.p)}</p><a class="ac-btn ac-btn-w" href="mailto:${VENDITORE.email}?subject=${encodeURIComponent('Ovia Academy: il corso che vorrei')}">${esc(t.prossimi.cta)}</a></div>
  </div></section>

  <section class="ov-section"><div class="ov-wrap"><h2 class="ov-h2">${esc(t.dopo.h)}</h2><p class="ov-lead">${esc(t.dopo.p)}</p>
    <div class="ac-strade">${t.dopo.voci.map(([a, b, c, d]) => `<a href="${c}"><strong>${esc(a)}</strong><span>${esc(b)}</span><em>${esc(d)}</em></a>`).join('')}</div>
    <p style="margin-top:28px;font-size:15.5px"><a class="ac-link" href="${CONDIZIONI}">Condizioni di vendita</a> · <a class="ac-link" href="${LINK.recesso}">Recedi dal contratto qui</a></p>
  </div></section>
</main>` + certificatoScript + chiudi(false);
}

/* ------------------------------------------------------------------ */
/* Condizioni di vendita                                                */
/* ------------------------------------------------------------------ */
function paginaCondizioni() {
  const c = condizioni(), voci = [['Home', '/'], ['Ovia Academy', HUB], ['Condizioni di vendita', CONDIZIONI]], url = SITE.url + CONDIZIONI;
  const jsonld = [{ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': url + '#webpage', url, name: c.titolo, description: c.desc, inLanguage: 'it-IT' }, ldBriciole(voci)] }];
  return head({ title: c.titolo + ' | Ovia Academy', description: c.desc, path: CONDIZIONI, alt: ALT(CONDIZIONI), jsonld, extra: extra('og-academy.jpg', 'Ovia Academy') }) + header('academy', 'it', ALT(CONDIZIONI)) + `
<main class="ac"><div class="ov-wrap">
  ${briciole([['Home', '/'], ['Ovia Academy', HUB], ['Condizioni di vendita']])}
  <div class="ac-cond-h"><h1>${esc(c.titolo)}</h1><p class="ov-lead">${esc(c.lead)}</p><p style="margin-top:12px;font-size:15px;color:var(--muted)">${esc(c.versione)}</p></div>
  <div class="ac-cond">
    <nav class="ac-indice" aria-label="Indice delle condizioni"><ol>${c.sezioni.map((s, i) => `<li><a href="#c${i + 1}">${i + 1}. ${esc(s.h)}</a></li>`).join('')}</ol></nav>
    <div class="ac-legge"><div class="ac-breve ac-blu"><h2>In breve</h2>${c.breve}</div>${c.sezioni.map((s, i) => `<h2 id="c${i + 1}">${i + 1}. ${esc(s.h)}</h2>${s.html}`).join('\n')}</div>
  </div>
</div></main>` + chiudi(false);
}

/* ------------------------------------------------------------------ */
/* Verifica di un certificato: indirizzo stabile stampato su ogni foglio */
/* ------------------------------------------------------------------ */
function paginaVerifica() {
  const via = CERTIFICATO.verifica, url = SITE.url + via, voci = [['Home', '/'], ['Ovia Academy', HUB], ['Verifica un certificato', via]];
  const titolo = 'Verifica un certificato', desc = 'Scrivi il codice di un certificato di Ovia Academy e controlla a nome di chi è, per quale corso e quando è stato rilasciato.';
  const jsonld = [{ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': url + '#webpage', url, name: titolo, description: desc, inLanguage: 'it-IT' }, ldBriciole(voci)] }];
  // chi arriva dal QR ha già il codice nell'indirizzo: passa subito alla pagina del certificato
  const passa = `<script>(function(){var c=(new URLSearchParams(location.search).get('c')||'').toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,20);if(/^OVIA-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c))location.replace('${LINK.certificato}'+c)})();</script>`;
  return head({ title: titolo + ' | Ovia Academy', description: desc, path: via, alt: ALT(via), jsonld, extra: extra('og-academy.jpg', 'Ovia Academy') }).replace('</head>', passa + '\n</head>') + header('academy', 'it', ALT(via)) + `
<main class="ac">
  <div class="ov-wrap">
    ${briciole(voci.map(([n, h], i) => (i < 2 ? [n, h] : [n])))}
    <section class="ac-verifica">
      <div><h1>Verifica un certificato.</h1><p class="ov-lead">Ogni certificato di Ovia Academy ha un codice. Scrivilo qui e vedi a nome di chi è, per quale corso e quando è stato rilasciato.</p>
        <form data-verifica="${LINK.certificato}" novalidate><label for="codice">Codice del certificato</label><div><input id="codice" name="c" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="OVIA-XXXX-XXXX" aria-describedby="codice-nota" required><button class="ac-btn" type="submit">Verifica</button></div><p id="codice-nota" aria-live="polite">Lo trovi in basso sul foglio e lungo il bordo del sigillo.</p></form>
      </div>
      <img src="/assets/academy/certificato.webp" alt="Dove si trova il codice: in basso al centro e nel sigillo" width="1600" height="1131" fetchpriority="high" decoding="async">
    </section>
  </div>
  <section class="ov-section"><div class="ov-wrap"><div class="ac-quattro tre">
    <div><h3>Se il codice esiste</h3><p>Si apre il certificato vero, con il nome, il corso e la data. Confrontalo con quello che hai in mano.</p></div>
    <div><h3>Guarda il sigillo</h3><p>Il disegno nasce dal codice. Se sul foglio il disegno è diverso, qualcuno ha cambiato qualcosa.</p></div>
    <div><h3>Se il codice non esiste</h3><p>Controlla di averlo scritto per intero. Per un dubbio scrivici a <a class="ac-link" href="mailto:${VENDITORE.email}">${VENDITORE.email}</a>.</p></div>
  </div></div></section>
</main>
<script src="/assets/ovia-verifica.js" defer></script>` + chiudi(false);
}

// Una pagina che ha cambiato indirizzo: chi ha il collegamento di prima arriva a quella di oggi, con il resto dell'indirizzo.
const rimando = (a) => `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>${esc(CORSO.titolo)} | Ovia Academy</title>
<link rel="canonical" href="${SITE.url}${a}"><meta http-equiv="refresh" content="0; url=${a}">
<script>location.replace('${a}' + location.search + location.hash)</script></head>
<body><p>La pagina ha cambiato indirizzo: <a href="${a}">${esc(CORSO.titolo)}</a>.</p></body></html>
`;

export function buildAcademy({ log = console.log } = {}) {
  mkdirSync(ROOT + 'academy', { recursive: true });
  writeFileSync(ROOT + 'academy/index.html', paginaHub());
  writeFileSync(ROOT + CORSO.path.slice(1), paginaCorso());
  for (const vecchio of CORSO.prima) writeFileSync(ROOT + vecchio.slice(1), rimando(CORSO.path));
  writeFileSync(ROOT + CONDIZIONI.slice(1), paginaCondizioni());
  mkdirSync(ROOT + CERTIFICATO.verifica.slice(1), { recursive: true });
  writeFileSync(ROOT + CERTIFICATO.verifica.slice(1) + 'index.html', paginaVerifica());
  log('✓ Ovia Academy: hub, corso, condizioni e verifica dei certificati');
}

// Percorsi per la sitemap e testo per llms.txt (usati da build.mjs)
export const ACADEMY_PAGINE = [HUB, CORSO.path, CORSO.prova, CONDIZIONI, CERTIFICATO.verifica];
export const academyLlms = () => `## Ovia Academy (corsi online)
- [Ovia Academy](${SITE.url}${HUB}): i corsi di Ovia per chi deve decidere che cosa far fare all'AI e risponderne, senza programmare.
- [${CORSO.titolo}](${SITE.url}${CORSO.path}): corso online in italiano per dirigere e governare l'AI, per chi non programma. ${CORSO.numeri.mondi} mondi in 3D, ${CORSO.numeri.lezioni} lezioni da 3-5 minuti, ${CORSO.numeri.laboratori} laboratori, un’insegnante virtuale alla lavagna in ogni mondo (creata con l'AI e dichiarata come tale), circa ${CORSO.numeri.ore} ore. Si esce con il Piano di progetto in PDF e un certificato di completamento verificabile con un codice (attesta che il corso è stato completato: non è un titolo di studio né una certificazione professionale, e non è rilasciato da un ente accreditato). Prezzo ${UNO} € IVA inclusa, una volta sola; da ${PREZZI.fasce[1].da} posti ${PREZZI.fasce[1].euro} € a persona, da ${PREZZI.fasce[2].da} posti ${PREZZI.fasce[2].euro} €. Recesso entro 14 giorni con rimborso completo. Primo mondo gratis e senza registrazione: ${SITE.url}${CORSO.prova}
- [Verifica un certificato](${SITE.url}${CERTIFICATO.verifica}): chi riceve un certificato di Ovia Academy controlla qui il codice.
- [Condizioni di vendita dei corsi](${SITE.url}${CONDIZIONI})`;
