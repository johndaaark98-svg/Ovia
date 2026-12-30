// Il certificato di Ovia Academy mostrato nel sito: si compone con il nome di chi legge.
// Il disegno è lo stesso della piattaforma: assets/certificato.js è la copia di src/lib/certificato.js (archivio ovia-academy).
import { esc } from './layout.mjs';
import { CORSO, CERTIFICATO } from '../../data/academy.mjs';

// il QR dell'esempio porta alla pagina di verifica: una riga per numero, in base 36
const QR = '29:8tplkv.4imgxt.6ghu8t.6ggu3h.6grzod.4jd0ld.8tz2pr.fvgg.589rxc.7s3a2x.6x0qda.5uy2h2.1nl8zv.3x0mio.4fnxlr.78tyuy.3gjkaq.416wa1.6c7adf.1ayr7n.5hwtf8.18e8n.8tdbo2.4iyrdr.6ghhbl.6hggv2.6gr8rh.4ivi36.8u7foq';
const FOTO = '/assets/academy/certificato.webp', POST = '/assets/academy/certificato-post.webp';
const dati = () => esc(JSON.stringify({ titolo: CORSO.titolo, sottotitolo: CORSO.sottotitolo, argomenti: CERTIFICATO.argomenti, numeri: CERTIFICATO.numeri, prova: { punti: 11, su: 12 }, qr: QR }));

export const certificatoTesta = '<link rel="preload" as="style" href="/assets/ovia-academy.css">';
export const certificatoScript = '\n<script type="module" src="/assets/ovia-certificato.js"></script>';

// id: ancora della sezione · onesto: aggiunge che cosa il certificato è e che cosa non è
export function certificatoBlocco({ id = 'certificato', h, p, onesto = null }) {
  const c = CERTIFICATO;
  return `<section class="ov-section" id="${id}"><div class="ov-wrap">
    <div class="ac-certo-t"><h2 class="ov-h2">${esc(h)}</h2><p class="ov-lead">${esc(p)}</p></div>
    <div class="ac-certo" data-certificato="${dati()}">
      <div class="ac-foglio" data-foglio><img src="${FOTO}" alt="Esempio di certificato di completamento di Ovia Academy: nome, corso, data, codice, sigillo e QR di verifica" width="1600" height="1131" loading="lazy" decoding="async"></div>
      <div class="ac-certo-l">
        <div class="ac-nome" data-nome hidden><label for="${id}-nome">${esc(c.campo)}</label><input id="${id}-nome" type="text" maxlength="60" autocomplete="off" spellcheck="false" placeholder="Nome e cognome"><p>${esc(c.nota)}</p></div>
        <ul>${c.punti.map(([a, b]) => `<li><strong>${esc(a)}</strong>${esc(b)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="ac-inmostra">
      <div class="ac-mostra-t"><h3>${esc(c.linkedin.h)}</h3><p>${esc(c.linkedin.p)}</p></div>
      <figure class="ac-voce"><figcaption>${esc(c.linkedin.profilo)}</figcaption><div><i aria-hidden="true"></i><p><strong>${esc(CORSO.titolo)}</strong><span>Ovia</span><span>Rilasciato: dicembre 2026</span><span>ID: OVIA-7K3M-9TQR</span></p></div></figure>
      <figure class="ac-voce post"><figcaption>${esc(c.linkedin.post)}</figcaption><img src="${POST}" alt="Anteprima di un certificato condiviso in un post, con il nome di chi l’ha ottenuto" width="1200" height="627" loading="lazy" decoding="async"></figure>
    </div>
    ${onesto ? `<div class="ac-onesto"><div><h3>${esc(onesto.siH)}</h3><ul>${onesto.si.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>${esc(onesto.noH)}</h3><ul>${onesto.no.map(x => `<li class="no">${esc(x)}</li>`).join('')}</ul></div></div>` : ''}
  </div></section>`;
}
