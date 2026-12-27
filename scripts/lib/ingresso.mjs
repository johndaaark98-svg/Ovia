// =====================================================================
// L'ingresso di Ovia sulle pagine del sito (l'animazione vive in assets/ovia-ingresso.js).
// Il build chiama mettiIngresso() alla fine: su ogni pagina con la testata del sito
//   1. mette nell'<head> lo spezzone che decide se farla partire (prima pagina della sessione);
//   2. trasforma il punto che chiude il titolo nel pallino blu su cui cade l'animazione.
// È idempotente, vale per le pagine generate e per quelle scritte a mano.
// =====================================================================
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { LOGO_SVG } from './logo.mjs';

const SCRIPT = 'assets/ovia-ingresso.js';

// Il logo del sito come immagine, per il primissimo fotogramma (prima che arrivi lo script)
const logoFermo = () => {
  const svg = LOGO_SVG
    .replace(/<circle class="ov-mark-ring"[^>]*>/, '')
    .replace(/<svg [^>]*?viewBox="([^"]+)"[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="$1">')
    .replace(/currentColor/g, '#0b0c10')
    .replace(/<circle class="ov-mark-dot"/, '<circle fill="#0033ff"');
  return 'data:image/svg+xml,' + svg.replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E');
};

// Chi non vede l'animazione: chi arriva da un'altra pagina del sito, chi ha chiesto meno movimento,
// chi risparmia dati, chi non ha JavaScript. Dopo 2,5 secondi il telo se ne va comunque.
const avvio = src => `(function(d,w){var h=d.documentElement,n=navigator.connection;function su(){sessionStorage.setItem("ovia-ingresso","1");h.classList.add("oi-attesa");function via(){h.classList.add("oi-via");setTimeout(function(){h.classList.remove("oi-attesa","oi-via")},280)}w.__oi={t:setTimeout(via,2500)};var s=d.createElement("script");s.src="${src}";s.onerror=via;d.head.appendChild(s)}try{if(w.top!==w||!h.animate||d.referrer&&new URL(d.referrer).host===location.host&&!/\\/(radar|morosita)\\.html/.test(d.referrer)||n&&(n.saveData||/2g/.test(n.effectiveType))||matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("ovia-ingresso"))return;if(d.visibilityState==="visible"&&!d.prerendering)su();else d.addEventListener(d.prerendering?"prerenderingchange":"visibilitychange",su,{once:true})}catch(e){}})(document,window)`;

const stile = () => `.oi-attesa::before,.oi-attesa::after{content:"";position:fixed;z-index:2147483000;transition:opacity .26s}.oi-attesa::before{inset:0;background:#fff}.oi-attesa::after{left:50%;top:50%;width:141.44px;height:33.92px;margin:-16.96px 0 0 -70.72px;background:url("${logoFermo()}") 0 0/100% 100% no-repeat}@media (min-width:1024px){.oi-attesa::after{width:212.16px;height:50.88px;margin:-25.44px 0 0 -106.08px}}.oi-via::before,.oi-via::after{opacity:0;pointer-events:none}`;

const BLOCCO = /[ \t]*<!-- INGRESSO:INIZIO -->[\s\S]*?<!-- INGRESSO:FINE -->\n?/g;
export const PUNTO = '<span class="ov-pt">.<i aria-hidden="true"></i></span>';

/** Toglie quello che mette questo file: serve a chi riparte dalla pagina italiana (versioni inglesi). */
export const togliIngresso = html => html.replace(BLOCCO, '').split(PUNTO).join('.');

const conPunto = html => html.replace(/(<h1\b[^>]*>)([\s\S]*?)(<\/h1>)/, (m, a, t, z) => t.includes('ov-pt') || !/[^.…]\.\s*$/.test(t) ? m : a + t.replace(/\.\s*$/, PUNTO) + z);

export function mettiIngresso(ROOT) {
  if (!existsSync(ROOT + SCRIPT)) return 0;
  const src = `/${SCRIPT}?v=${createHash('sha256').update(readFileSync(ROOT + SCRIPT)).digest('hex').slice(0, 10)}`;
  const blocco = `<!-- INGRESSO:INIZIO --><script>${avvio(src)}</script><style>${stile()}</style><!-- INGRESSO:FINE -->\n`;
  let n = 0;
  const visita = dir => {
    for (const nome of readdirSync(ROOT + dir)) {
      if (nome === 'node_modules' || nome.startsWith('.')) continue;
      const rel = dir + nome;
      if (statSync(ROOT + rel).isDirectory()) { visita(rel + '/'); continue; }
      if (!nome.endsWith('.html')) continue;
      const s = readFileSync(ROOT + rel, 'utf8');
      if (!/class="(?:ov|lp)-header/.test(s) || /data-senza-ingresso/.test(s)) continue;
      const t = conPunto(s.replace(BLOCCO, '')).replace(/(<meta name="viewport"[^>]*>)[ \t]*\n?/, (m, v) => v + '\n' + blocco);
      n++;
      if (t !== s) writeFileSync(ROOT + rel, t);
    }
  };
  visita('');
  return n;
}
