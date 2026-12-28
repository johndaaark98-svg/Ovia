// Il certificato che si compone con il nome di chi legge. Tutto resta nella pagina: non si salva e non si manda niente.
import { certificato, inSvg } from './certificato.js';

const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const attesa = ms => new Promise(ok => setTimeout(ok, ms));

for (const blocco of document.querySelectorAll('[data-certificato]')) {
  const { qr, prova, ...dati } = JSON.parse(blocco.dataset.certificato), foglio = blocco.querySelector('[data-foglio]'), campo = blocco.querySelector('[data-nome]'), casella = campo.querySelector('input');
  const [lato, righe] = qr.split(':'), quadratino = righe.split('.').map(r => [...parseInt(r, 36).toString(2).padStart(+lato, '0')].map(b => b === '1'));
  const oggi = new Date().toISOString();
  let toccato = false;
  const disegna = nome => { foglio.innerHTML = inSvg(certificato({ ...dati, nome, quadratino, codice: 'OVIA-ESEMPIO', semeSigillo: nome.trim().toLowerCase() || 'ovia', emesso_il: oggi, prova: prova && { ...prova, il: oggi } }), { titolo: 'Esempio di certificato' + (nome ? ' di ' + nome : '') }); };
  campo.hidden = false;
  casella.addEventListener('input', () => { toccato = true; disegna(casella.value); });

  // la prima volta che compare: il sigillo si incide e un nome si scrive da solo
  const guarda = new IntersectionObserver(async voci => {
    if (!voci.some(v => v.isIntersecting)) return;
    guarda.disconnect();
    await Promise.race([Promise.all(['400', '600', '700'].map(p => document.fonts.load(p + ' 20px "Instrument Sans"', 'Aà'))), attesa(1500)]).catch(() => {});
    if (toccato) return;
    if (fermo) { disegna('Giulia Ferrari'); return; }
    foglio.classList.add('si-incide');
    disegna('Giulia Ferrari');
    setTimeout(() => foglio.classList.remove('si-incide'), 2600);
  }, { rootMargin: '0px 0px -18% 0px' });
  guarda.observe(foglio);
}
