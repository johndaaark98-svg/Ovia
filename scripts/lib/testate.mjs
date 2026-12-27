// Testata e piè di pagina delle pagine scritte a mano (landing, suite, legali): sono gli stessi del resto del
// sito, li mette il build. Ogni pagina dichiara qui la sua voce di menu e il suo unico invito.
import { header, piede } from './layout.mjs';
import { pathFor } from './i18n.mjs';

const ATTIVA = { it: { href: '#contatti', label: 'Richiedi l’attivazione' } };
export const A_MANO = {
  'sonar.html': { qui: 'sonar', cta: { it: { href: '#lista', label: 'Entra in lista d’attesa' } } },
  'sovraindebitamento.html': { qui: 'suite', cta: { it: { href: '#contatti', label: 'Chiedi una demo' } } },
  'pacchetti.html': { qui: 'suite', cta: ATTIVA },
  'circolarizzazione.html': { qui: 'suite', cta: ATTIVA },
  'piano.html': { qui: 'suite', cta: ATTIVA },
  'esecuzione.html': { qui: 'suite', cta: ATTIVA },
  'siti-studi-professionali.html': { en: true, cta: { it: { href: '#contatti', label: 'Richiedi la demo' }, en: { href: '#contatti', label: 'Request the demo' } } },
  'siti-attivita-locali.html': { en: true, cta: { it: { href: '#contatti', label: 'Richiedi la demo' }, en: { href: '#contatti', label: 'Request the demo' } } },
  'privacy.html': { en: true }, 'cookie.html': { en: true }, 'termini.html': { en: true },
};

const fra = (nome, x) => `<!-- ${nome}:INIZIO -->${x}<!-- ${nome}:FINE -->`;
const metti = (html, nome, vecchio, x) => {
  const segnato = new RegExp(`<!-- ${nome}:INIZIO -->[\\s\\S]*?<!-- ${nome}:FINE -->`);
  return html.replace(segnato.test(html) ? segnato : vecchio, () => fra(nome, x));
};

export function conTestata(html, file, lang = 'it') {
  const c = A_MANO[file]; if (!c) return html;
  const itP = '/' + file, alt = { it: itP, en: c.en ? pathFor('en', itP) : null };
  html = metti(html, 'TESTATA', /<header class="lp-header">[\s\S]*?<\/header>/, header(c.qui || '', lang, alt, { cta: c.cta?.[lang] }));
  html = metti(html, 'PIEDE', /<footer class="lp-footer">[\s\S]*?<\/footer>/, piede(lang));
  // menu, prenotazione e avviso sui cookie: lo stesso script delle altre pagine
  if (!/src="\/assets\/ovia-pages\.js/.test(html)) html = html.replace(/<\/body>/, () => '<script src="/assets/ovia-pages.js" defer></script>\n</body>');
  return html;
}
