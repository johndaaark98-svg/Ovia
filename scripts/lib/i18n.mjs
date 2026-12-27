// =====================================================================
// OVIA — lingue del sito. Italiano = lingua principale (radice del sito),
// inglese = /en/. Qui ci sono le etichette dell'interfaccia e la mappa dei percorsi.
// =====================================================================

export const LANGS = ['it', 'en'];

// Percorso italiano → percorso inglese (il resto segue la regola "/en" + percorso)
const MAP = [
  [/^\/servizi\//, '/en/services/'],
  [/^\/siti-studi-professionali\.html$/, '/en/websites-professional-firms.html'],
  [/^\/siti-attivita-locali\.html$/, '/en/websites-local-businesses.html'],
  [/^\/chi-siamo\.html$/, '/en/about.html'],
];
export function enPath(itPath) {
  for (const [re, rep] of MAP) if (re.test(itPath)) return itPath.replace(re, rep);
  return '/en' + (itPath === '/' ? '/' : itPath);
}
export function itPath(enP) {
  if (enP.startsWith('/en/services/')) return enP.replace('/en/services/', '/servizi/');
  if (enP === '/en/websites-professional-firms.html') return '/siti-studi-professionali.html';
  if (enP === '/en/websites-local-businesses.html') return '/siti-attivita-locali.html';
  if (enP === '/en/about.html') return '/chi-siamo.html';
  return enP.replace(/^\/en/, '') || '/';
}
export const pathFor = (lang, itP) => (lang === 'en' ? enPath(itP) : itP);

export const UI = {
  it: {
    htmlLang: 'it', locale: 'it_IT', dateLocale: 'it-IT',
    cta: 'Prenota il Process Check',
    ctaTag: 'In attesa di te', ctaHold: 'Tieni premuto per prenotare', talk: 'Parla con l’assistente',
    approve: 'Tieni premuto per approvare', pipeRun: 'in corso', pipeWait: 'in attesa di te', pipeDone: 'completato · 1 decisione tua',
    sign: 'Marketing & automation systems for business',
    positioning: 'La strategia e la sicurezza fanno guadagnare. L’AI è lo strumento.',
    nav: { method: 'Metodo', about: 'Chi siamo', blog: 'Blog', faq: 'FAQ', allServices: 'Tutti i sistemi su misura', menu: 'Apri il menu', main: 'Principale' },
    footer: { sitiStudi: 'Siti per studi professionali', sitiLocali: 'Siti per attività locali', ovia: 'Ovia', legal: 'Note legali', aboutUs: 'Chi siamo', method: 'Il metodo', security: 'Sicurezza', blog: 'Blog', faq: 'Domande frequenti', all: 'Tutti i sistemi su misura', rss: 'Feed RSS', privacy: 'Privacy Policy', cookie: 'Cookie Policy', terms: 'Termini di servizio', courseTerms: 'Condizioni dei corsi', freeWorld: 'Primo mondo gratis', about: 'Sistemi su misura per imprese e studi professionali, progettati partendo da strategia e sicurezza.' },
    home: 'Home', breadcrumb: 'Percorso', switchLabel: 'Lingua',
  },
  en: {
    htmlLang: 'en', locale: 'en_GB', dateLocale: 'en-GB',
    cta: 'Book the Process Check',
    ctaTag: 'Waiting for you', ctaHold: 'Press and hold to book', talk: 'Talk to the assistant',
    approve: 'Press and hold to approve', pipeRun: 'running', pipeWait: 'waiting for you', pipeDone: 'done · 1 decision by you',
    sign: 'Marketing & automation systems for business',
    positioning: 'Strategy and security make the money. AI is the tool.',
    nav: { method: 'Method', about: 'About us', blog: 'Blog', faq: 'FAQ', allServices: 'All tailor-made systems', menu: 'Open menu', main: 'Main' },
    footer: { sitiStudi: 'Websites for professional firms', sitiLocali: 'Websites for local businesses', ovia: 'Ovia', legal: 'Legal', aboutUs: 'About us', method: 'Our method', security: 'Security', blog: 'Blog', faq: 'FAQ', all: 'All tailor-made systems', rss: 'RSS feed', privacy: 'Privacy Policy', cookie: 'Cookie Policy', terms: 'Terms of service', courseTerms: 'Course terms (in Italian)', freeWorld: 'Free first world (in Italian)', about: 'Tailor-made systems for businesses and professional firms, designed around strategy and security.' },
    home: 'Home', breadcrumb: 'Breadcrumb', switchLabel: 'Language',
  },
};
