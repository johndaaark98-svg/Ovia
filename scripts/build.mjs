// Build completo: pagine servizio, blog (da content/blog/*.json), feed, sitemap, llms.txt.
// Idempotente: si può rilanciare quando si vuole.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { SITE, PRODOTTI, urlOf } from '../data/prodotti.mjs';
import { renderArticolo, renderIndice, renderFeed, loc } from './blog/render.mjs';
import { pathFor } from './lib/i18n.mjs';
import { buildEnStatic } from './build-en-static.mjs';
import { buildFaq } from './build-faq.mjs';
import { buildChiSiamo } from './build-chi-siamo.mjs';
import { buildHome } from './build-home.mjs';
import { buildAcademy, ACADEMY_PAGINE, academyLlms } from './build-academy.mjs';
import { build404 } from './build-404.mjs';
import { FAQ } from '../data/faq.mjs';
import { A_RATE, PREZZO } from '../data/academy.mjs';
import { ACADEMY, SONAR } from '../data/modi.mjs';
import { A_MANO, conTestata } from './lib/testate.mjs';
import { mettiIngresso } from './lib/ingresso.mjs';

// Le pagine scritte a mano (landing, suite, legali) ricevono la stessa testata e lo stesso piè di pagina
// del resto del sito: menu, logo e invito della pagina stanno in scripts/lib/testate.mjs.
function mettiTestate() {
  for (const f of Object.keys(A_MANO)) {
    const s = readFileSync(ROOT + f, 'utf8'), t = conTestata(s, f);
    if (t !== s) writeFileSync(ROOT + f, t);
  }
}

const ROOT = new URL('..', import.meta.url).pathname;
const DIR = ROOT + 'content/blog/';

export function caricaArticoli() {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(DIR + f, 'utf8')))
    .filter(a => a.stato !== 'bozza')
    .sort((x, y) => y.data.localeCompare(x.data));
}

// Versione dei file di stile e script nei link (?v=impronta): quando un file cambia, cambia
// l'indirizzo e il browser scarica subito quello nuovo invece di tenere la copia vecchia
// (GitHub Pages fa tenere i file in memoria ai browser per 10 minuti). Vale per tutte le pagine,
// generate e scritte a mano.
function versionaRisorse() {
  const imp = {};
  const impronta = rel => (imp[rel] ??= existsSync(ROOT + rel) ? createHash('sha256').update(readFileSync(ROOT + rel)).digest('hex').slice(0, 10) : null);
  const re = /((?:href|src)=")\/((?:assets\/[\w.-]+|landing)\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g;
  const visita = dir => {
    for (const n of readdirSync(ROOT + dir)) {
      if (n === 'node_modules' || n.startsWith('.')) continue;
      const rel = dir + n;
      if (statSync(ROOT + rel).isDirectory()) { visita(rel + '/'); continue; }
      if (!n.endsWith('.html')) continue;
      const s = readFileSync(ROOT + rel, 'utf8');
      const t = s.replace(re, (m, a, file) => { const h = impronta(file); return h ? `${a}/${file}?v=${h}"` : m; });
      if (t !== s) writeFileSync(ROOT + rel, t);
    }
  };
  visita('');
}

export async function buildTutto({ log = console.log } = {}) {
  await import('./build-servizi.mjs?' + Date.now());
  buildFaq();
  buildChiSiamo();
  buildHome();
  buildAcademy({ log });
  build404();
  mettiTestate();
  await buildEnStatic(); // homepage, landing e pagine legali in inglese (da index.html & co.)
  const articoli = caricaArticoli();
  const it = articoli.map(a => loc(a, 'it'));
  const en = articoli.map(a => loc(a, 'en')).filter(Boolean);
  mkdirSync(ROOT + 'blog', { recursive: true });
  mkdirSync(ROOT + 'en/blog', { recursive: true });
  for (const a of it) writeFileSync(`${ROOT}blog/${a._it}.html`, renderArticolo(a, it, 'it'));
  for (const a of en) writeFileSync(`${ROOT}en/blog/${a._en}.html`, renderArticolo(a, en, 'en'));
  writeFileSync(ROOT + 'blog/index.html', renderIndice(it, 'it'));
  writeFileSync(ROOT + 'blog/feed.xml', renderFeed(it, 'it'));
  writeFileSync(ROOT + 'en/blog/index.html', renderIndice(en, 'en'));
  writeFileSync(ROOT + 'en/blog/feed.xml', renderFeed(en, 'en'));

  const SOLO_IT = ['/pacchetti.html', '/sovraindebitamento.html', '/circolarizzazione.html', '/piano.html', '/esecuzione.html', '/sonar.html', ...ACADEMY_PAGINE]; // pagine senza versione inglese
  const LEGALI = ['/privacy.html', '/cookie.html', '/termini.html']; // indicizzate anche loro (scelta di Luca, ott 2026)
  const statiche = ['/', '/servizi/', '/chi-siamo.html', '/faq.html', ...PRODOTTI.map(p => urlOf(p.id)), '/siti-studi-professionali.html', '/siti-attivita-locali.html', '/pacchetti.html', '/sovraindebitamento.html', '/circolarizzazione.html', '/piano.html', '/esecuzione.html', '/sonar.html', ...ACADEMY_PAGINE, '/blog/', ...LEGALI];
  const PROD = ['/sovraindebitamento.html', '/pacchetti.html', '/circolarizzazione.html', '/piano.html', '/esecuzione.html', '/sonar.html'];
  const pr = p => p === '/' ? '1.0' : p.endsWith('/condizioni.html') ? '0.2' : ACADEMY_PAGINE.includes(p) ? '0.9' : PROD.includes(p) ? '0.9' : p.startsWith('/servizi') ? '0.9' : LEGALI.includes(p) ? '0.2' : '0.8';
  const cf = p => p === '/blog/' ? 'daily' : LEGALI.includes(p) ? 'yearly' : 'monthly';
  const urls = [
    ...statiche.flatMap(p => SOLO_IT.includes(p) ? [{ loc: p, pr: pr(p), cf: cf(p), alt: null }] : [
      { loc: p, pr: pr(p), cf: cf(p), alt: { it: p, en: pathFor('en', p) } },
      { loc: pathFor('en', p), pr: pr(p), cf: cf(p), alt: { it: p, en: pathFor('en', p) } },
    ]),
    ...it.map(a => ({ loc: `/blog/${a._it}.html`, pr: '0.6', cf: 'monthly', lm: (a.aggiornato || a.data).slice(0, 10), alt: a._en ? { it: `/blog/${a._it}.html`, en: `/en/blog/${a._en}.html` } : null })),
    ...en.map(a => ({ loc: `/en/blog/${a._en}.html`, pr: '0.6', cf: 'monthly', lm: (a.aggiornato || a.data).slice(0, 10), alt: { it: `/blog/${a._it}.html`, en: `/en/blog/${a._en}.html` } })),
  ];
  const altXml = u => u.alt ? `<xhtml:link rel="alternate" hreflang="it" href="${SITE.url}${u.alt.it}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE.url}${u.alt.en}"/>` : '';
  writeFileSync(ROOT + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `  <url><loc>${SITE.url}${u.loc}</loc>${u.lm ? `<lastmod>${u.lm}</lastmod>` : ''}<changefreq>${u.cf}</changefreq><priority>${u.pr}</priority>${altXml(u)}</url>`).join('\n')}
</urlset>
`);

  // llms.txt: indice leggibile dai motori AI (proposta llmstxt.org)
  writeFileSync(ROOT + 'llms.txt', `# Ovia

> Ovia (L3 Innovation Srl) progetta sistemi con l'intelligenza artificiale che preparano il lavoro ripetitivo (email, documenti, chiamate, scadenze) e si fermano ad aspettare una persona prima di ogni passo che conta: è il significato del pallino blu del logo, «in attesa». Per studi professionali (commercialisti, avvocati, consulenti del lavoro) e imprese italiane. ${SITE.positioning}

## Tre modi di lavorare con Ovia
- Impara: [Ovia Academy](${SITE.url}${ACADEMY}), corso pratico per imparare a dirigere e governare l’AI, anche senza saper programmare. ${PREZZO.euro} €, anche in ${A_RATE} al mese senza interessi.
- Usa: strumenti già pronti, da configurare sullo studio: [Ovia Inbox](${SITE.url}/servizi/inbox.html), [Ovia Sonar](${SITE.url}${SONAR}), [suite per il sovraindebitamento](${SITE.url}/sovraindebitamento.html).
- Fai costruire: un [sistema su misura](${SITE.url}/servizi/). Primo passo: il Process Check, un'analisi di 30 minuti del flusso di lavoro reale, senza impegno.

${academyLlms()}

## Usa: strumenti già pronti
- [Ovia Inbox](${SITE.url}/servizi/inbox.html): ${PRODOTTI.find(p => p.id === 'inbox').pitch}
- [Ovia Sonar](${SITE.url}${SONAR}) (prima si chiamava Ovia Radar): per commercialisti e consulenti del lavoro. Ogni notte legge il Registro Imprese; al mattino mostra le imprese appena iscritte nella zona dello studio, in ordine di punteggio, con il motivo per presentarsi. Prepara anche i post per il profilo LinkedIn del professionista, che escono solo dopo la sua approvazione. Non contatta nessuno da solo. Non ancora aperto al pubblico: lista d'attesa attiva, i primi 30 professionisti lo attivano a 29 €/mese invece di 49.
- [Suite per il sovraindebitamento](${SITE.url}/sovraindebitamento.html): quattro strumenti per OCC, gestori della crisi e consulenti del sovraindebitamento, uno per fase della pratica, con approvazione umana su ogni passaggio.
- [Ovia Pratiche](${SITE.url}/pacchetti.html): dalla chiamata al numero verde alla pratica pronta per il gestore; documenti richiesti, solleciti, relazione iniziale.
- [Ovia Circolarizzazione](${SITE.url}/circolarizzazione.html): circolarizzazione dei creditori (enti fiscali e creditori privati) generata dalle regole del Codice della crisi, lettere in Word, termini di 30 giorni, stato passivo.
- [Ovia Piano](${SITE.url}/piano.html): simulatore del piano di ristrutturazione dei debiti, test di convenienza rispetto alla liquidazione controllata, preventivo compensi OCC ex DM 202/2014.
- [Ovia Esecuzione](${SITE.url}/esecuzione.html): vigilanza sull'esecuzione del piano omologato: rate, riparti, relazioni periodiche al giudice, inadempimenti, pagina riservata del debitore.

## Fai costruire: sistemi su misura
${PRODOTTI.filter(p => p.id !== 'inbox').map(p => `- [${p.name}](${SITE.url}${urlOf(p.id)}): ${p.pitch}`).join('\n')}
- [Siti per studi professionali](${SITE.url}/siti-studi-professionali.html) e [siti per attività locali](${SITE.url}/siti-attivita-locali.html).

## Chi siamo
- [Chi siamo](${SITE.url}/chi-siamo.html): Ovia nasce a Olbia come braccio operativo di L3 Innovation Srl. Dai software per il sovraindebitamento (oltre 15.000 pratiche gestite) ai sistemi automatizzati per studi e imprese. Fondatore e CEO: Luca Lorenzo.

## Domande frequenti
- [Tutte le FAQ](${SITE.url}/faq.html): ${FAQ.length} risposte su metodo, sicurezza, normativa, costi e tempi.
${FAQ.filter(f => f.home).map(f => `- ${f.q}`).join('\n')}

## Blog (ultimi articoli)
${articoli.slice(0, 30).map(a => `- [${a.title}](${SITE.url}/blog/${a.slug}.html): ${a.meta_description}`).join('\n')}

## English version
- [Home (EN)](${SITE.url}/en/): Ovia in English.
- [Services (EN)](${SITE.url}/en/services/)
- [FAQ (EN)](${SITE.url}/en/faq.html)
- [About us (EN)](${SITE.url}/en/about.html)
${en.slice(0, 20).map(a => `- [${a.title}](${SITE.url}/en/blog/${a._en}.html): ${a.meta_description}`).join('\n')}

## Contatti
- Email: ${SITE.email}
- Sito: ${SITE.url}
`);
  mettiIngresso(ROOT); // l'animazione d'ingresso e il pallino che chiude i titoli
  versionaRisorse();
  log(`✓ Blog: ${articoli.length} articoli · sitemap ${urls.length} URL · feed · llms.txt`);
  return articoli;
}

if (import.meta.url === `file://${process.argv[1]}`) await buildTutto();
