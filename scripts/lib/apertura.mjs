// Apertura della home: tre righe che si leggono dall'alto in basso — è arrivato, Ovia ha preparato, decidi tu.
// Testi in scripts/build-home.mjs (campo `ap`), stile in scripts/lib/apertura.css (finisce dentro la pagina),
// gesti e tempi in assets/ovia-home.js. Senza JavaScript si vede il primo esempio, completo e fermo.
import { readFileSync } from 'node:fs';
import { esc } from './layout.mjs';

export const aperturaCss = () => `\n<style>${readFileSync(new URL('./apertura.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '')}</style>`;

// Solo la prima volta nella sessione le righe partono vuote: il racconto le riempie una alla volta.
const PRIMA = `<script>try{if(!sessionStorage.getItem('ovia-apertura')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.currentScript.parentNode.classList.add('ap-prima')}catch(e){}</script>`;
const SPUNTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

// I tre casi stanno uno sopra l'altro nella stessa cella: il riquadro non cambia mai altezza.
export function apertura(a, strada) {
  const v = (cls, dentro) => a.casi.map((c, i) => `<div class="${cls}${i === 0 && (cls === 'ap-v' || cls === 'ap-boz') ? ' is-on' : ''}">${dentro(c)}</div>`).join('');
  return `<div class="hx-lato">${PRIMA}
        <div class="ap" data-hx-stage data-oi-onda data-fase="decidi">
          <div class="ap-tabs" role="group" aria-label="${esc(a.scegli)}">${a.casi.map((c, i) => `<button type="button" data-caso aria-pressed="${i === 0}">${esc(c.nome)}</button>`).join('')}</div>
          <ol>
            <li class="ap-r ap-r1"><p class="ap-et"><i></i>${esc(a.arriva)}</p>
              <div class="ap-c">${v('ap-v', c => `<p class="ap-da">${esc(c.da)}<span>${esc(c.ora)}</span></p><p>${esc(c.arrivo)}</p>`)}</div></li>
            <li class="ap-r ap-r2"><p class="ap-et"><i></i><span data-ap-et>${esc(a.pronto)}</span></p>
              <div class="ap-c">${v('ap-boz', c => `<p>${esc(c.bozza)}</p><p>${esc(c.fonte)}</p>`)}${v('ap-legge', c => `${esc(c.legge)}<i></i><i></i>`)}${v('ap-esito', c => SPUNTA + esc(c.esito))}<div class="ap-esito ap-ind">${esc(a.indietro)}</div></div></li>
            <li class="ap-r ap-r3"><p class="ap-et"><i></i>${esc(a.decidi)}</p>
              <div class="ap-press" data-hx-press><button type="button" class="ap-dot" data-hx-dot aria-describedby="hx-hint"><svg class="ap-giro" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="57"/></svg><svg class="ap-si" viewBox="0 0 48 48" aria-hidden="true"><path d="M16 24.8l5.6 5.6L32.4 19"/></svg><span class="ov-sr" data-ap-azione>${esc(a.casi[0].azione)}</span></button></div>
              <p class="ap-hint" id="hx-hint"><b data-ap-hint>${esc(a.tocca)}</b> <span>${esc(a.tasto)}</span></p>
              <button type="button" class="ap-no" data-hx-no>${esc(a.no)}</button></li>
          </ol>
        </div>
        <div class="ap-poi" data-ap-poi>
          <p class="ap-nota">${esc(a.nota)}</p>
          <div class="ap-dopo"><p>${esc(a.poi)}</p><a class="ov-btn" href="#trova-la-tua-strada">${esc(strada)}</a></div>
        </div>
        <p class="ov-sr" data-ap-voce aria-live="polite"></p>
      </div>`;
}

// Quello che serve al codice: niente testi scritti nel JavaScript.
export const aperturaDati = a => ({ prepara: a.prepara, pronto: a.pronto, tocca: a.tocca, fatto: a.fatto, indietro: a.indietro, voce: a.voce, casi: a.casi.map(({ nome, da, esito, azione }) => ({ nome, da, esito, azione })) });
