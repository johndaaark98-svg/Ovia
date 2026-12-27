/* =====================================================================
   OVIA — L'INGRESSO. La stessa animazione dei tuoi strumenti (Ovia Sonar,
   progetto «DS15»): tempi, curve e proporzioni sono quelli originali.

   Cosa succede, in 1,4 secondi:
     0 ms     il logo «ovia•» è fermo al centro, su un telo del colore della pagina
     100–260  prende la rincorsa: si abbassa di 8 px (12 da 1024 px in su)
     260      dal pallino ne salta fuori un altro; il logo vola al suo posto in testata
     500–1020 il telo scende e scopre la pagina dall'alto (sotto è già pronta)
     860      il pallino cade in fondo al titolo e lo chiude, come un punto
     860–1340 da lì parte l'onda: apre la pagina e accende ciò che incontra

   USO DA CODICE (sito, piattaforma, corso):

     OviaIngresso.gioca({
       logo:    elemento,   // il logo di destinazione: un <svg> del marchio, o chi lo contiene
       arrivo:  elemento,   // il punto su cui cade il pallino: un elemento tondo con il suo colore di
                            //   sfondo, o un <circle>. Senza, resta il volo del logo con un'onda
                            //   leggera dalla testata
       fondo:   '#ffffff',  // colore del telo (se manca, quello della pagina)
       accendi: [elementi], // facoltativo: si accendono quando ci passa sopra l'onda
       raggio:  264,        // facoltativo: quanto si allarga l'onda, in px (264; 152 sotto i 1024)
       versione:'intera',   // 'intera' (1,4 s) oppure 'breve' (0,5 s, per le aperture successive)
       ritmo:   1           // facoltativo: 0.25 = al rallentatore, per guardarla
     }).then(function () { ... });   // si risolve alla fine, anche se viene saltata

     OviaIngresso.salta()   // la chiude subito, con una dissolvenza di 160 ms

   Un tocco, un tasto o uno scorrimento la chiudono. Con «riduci movimento» non parte
   (resta una dissolvenza se la si chiama da codice). Se qualcosa va storto la pagina
   si vede comunque. Sull'evento `ovia:onda` (document) chi vuole può reagire: detail = {x, y}.

   SUL SITO parte da sola alla prima pagina della sessione, se nell'<head> c'è lo
   spezzone di scripts/lib/ingresso.mjs (classe `oi-attesa` su <html>): è quello che mostra
   telo e logo dal primissimo istante, prima ancora che arrivi questo file. Altrove (piattaforma,
   corso) basta chiamare gioca() appena la pagina è pronta; per non far intravedere la pagina
   prima, si mette lo stesso spezzone. Il punto di arrivo del sito è `h1 .ov-pt i` (ovia-pages.css).
   Nessuna dipendenza. Regola del marchio: mai nero sul blu.
   ===================================================================== */
(function (w, d) {
  'use strict';
  if (w.OviaIngresso) return;

  /* Numeri e curve del progetto originale: non si toccano. */
  var C = {
    rincorsa: 'cubic-bezier(.3,0,.2,1)', casa: 'cubic-bezier(.6,0,.1,1)', esce: 'cubic-bezier(.2,.7,.2,1)',
    telo: 'cubic-bezier(.4,0,.4,1)', onda: 'cubic-bezier(.215,.61,.355,1)', su: 'cubic-bezier(.33,.67,.67,1)',
    giu: 'cubic-bezier(.33,0,.67,.33)', molla: 'cubic-bezier(.34,1.56,.64,1)'
  };
  var TEMPI = {
    intera: { fermo: 100, casa: 260, casaDura: 560, scambio: 820, telo: 500, teloDura: 520, salto: 260, tocco: 860, schiaccia: 240, onda: 480, segno: 240, libera: 860, fine: 1400 },
    breve: { fermo: 0, casa: 0, casaDura: 320, scambio: 320, telo: 120, teloDura: 340, salto: 0, tocco: 360, schiaccia: 120, onda: 0, segno: 0, libera: 360, fine: 500 }
  };

  var CSS = '#ovia-ingresso{position:fixed;inset:0;z-index:2147483000;overflow:hidden;contain:strict;margin:0}' +
    '#ovia-ingresso .oi-telo{position:absolute;left:0;right:0;top:-240px;height:calc(100% + 480px);will-change:transform}' +
    '#ovia-ingresso .oi-logo{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}' +
    '#ovia-ingresso .oi-logo svg{display:block;width:100%;height:100%;overflow:visible;max-width:none}' +
    '#ovia-ingresso .oi-goccia,#ovia-ingresso .oi-goccia b,#ovia-ingresso .oi-goccia i{position:absolute;left:0;top:0;will-change:transform}' +
    '#ovia-ingresso .oi-goccia i{border-radius:50%}' +
    '.oi-onda{position:fixed;z-index:2147482999;pointer-events:none;overflow:visible;max-width:none}' +
    '@media print{#ovia-ingresso,.oi-onda{display:none}}';

  var radice = d.documentElement, stato = null;
  var ridotto = function () { return !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var eventi = ['pointerdown', 'keydown', 'wheel', 'touchmove'];

  function mettiStile() {
    if (d.getElementById('oi-stile')) return;
    var s = d.createElement('style'); s.id = 'oi-stile'; s.textContent = CSS; d.head.appendChild(s);
  }
  function rgb(colore) {
    var p = d.createElement('i'); p.style.cssText = 'display:none;color:' + colore; d.body.appendChild(p);
    var m = (getComputedStyle(p).color.match(/[\d.]+/g) || [255, 255, 255]).slice(0, 3); p.remove();
    return m.join(',');
  }
  function coloreFondo() {
    for (var e = d.body; e; e = e.parentElement) {
      var c = getComputedStyle(e).backgroundColor;
      if (c && !/^(transparent|rgba\(\d+, \d+, \d+, 0\))$/.test(c)) return c;
    }
    return '#ffffff';
  }
  function svgDi(e) {
    if (!e) return null;
    return e.nodeName.toLowerCase() === 'svg' ? e : e.querySelector('svg');
  }
  /* il pallino del marchio: il cerchio pieno, non l'anello che pulsa */
  function cerchioDi(svg) {
    return svg.querySelector('.ov-mark-dot') || [].filter.call(svg.querySelectorAll('circle'), function (c) { return !/ring/.test(c.getAttribute('class') || ''); }).pop();
  }
  /* a che punto del suo tempo la curva del telo ha percorso la frazione p */
  function quando(p) {
    for (var i = 0; i <= 80; i++) { var t = i / 80, u = 1 - t; if (3 * u * t * t + t * t * t >= p) return 1.2 * u * u * t + 1.2 * u * t * t + t * t * t; }
    return 1;
  }
  function visibile(r) { return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }

  function togliAttesa() {
    radice.classList.remove('oi-attesa', 'oi-via');
    if (w.__oi && w.__oi.t) { clearTimeout(w.__oi.t); w.__oi.t = 0; }
  }

  function pulisci(s) {
    if (!s) return;
    s.vive.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    clearTimeout(s.sicura);
    eventi.forEach(function (t) { w.removeEventListener(t, salta, true); });
    w.removeEventListener('resize', s.misura);
    w.removeEventListener('pagehide', s.esci);
    if (s.box) s.box.remove();
    if (s.anello) s.anello.remove();
  }
  function finito(s) {
    if (!s || s.finito) return;
    s.finito = true; pulisci(s); if (stato === s) stato = null; s.risolvi();
  }
  /* un tocco: ciò che vola svanisce dov'è, la pagina sotto è già completa */
  function salta() {
    var s = stato; if (!s || s.finito || s.chiude) return;
    s.chiude = true;
    s.vive.forEach(function (a) {
      try { if (s.box.contains(a.effect.target)) a.pause(); else a.finish(); } catch (e) {}
    });
    s.box.style.pointerEvents = 'none';
    try {
      s.box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: C.esce, fill: 'both' }).finished.then(function () { finito(s); }, function () { finito(s); });
    } catch (e) { finito(s); }
    setTimeout(function () { finito(s); }, 260);
  }

  function gioca(o) {
    o = o || {};
    return new Promise(function (risolvi) {
      try { avvia(o, risolvi); }
      catch (e) { togliAttesa(); pulisci(stato); stato = null; risolvi(); }
    });
  }

  function avvia(o, risolvi) {
    if (stato) finito(stato);
    var svg = svgDi(o.logo);
    if (!svg || !d.body || !Element.prototype.animate) { togliAttesa(); risolvi(); return; }
    mettiStile();

    var T = TEMPI[o.versione === 'breve' ? 'breve' : 'intera'], ritmo = o.ritmo || 1;
    var largo = innerWidth >= 1024, em = largo ? 96 : 64, u = em / 1000;
    var vb = (svg.getAttribute('viewBox') || '25 -520 2210 530').trim().split(/[\s,]+/).map(Number);
    var W = vb[2] * u, H = vb[3] * u, cerchio = cerchioDi(svg);
    var casa = svg.getBoundingClientRect();
    var P = cerchio ? { cx: +cerchio.getAttribute('cx'), cy: +cerchio.getAttribute('cy'), r: +cerchio.getAttribute('r') } : { cx: vb[0] + vb[2] * .93, cy: vb[1] + vb[3] / 2, r: 140 };
    var tintaPunto = cerchio ? getComputedStyle(cerchio).fill : '#0033ff', tintaLettere = getComputedStyle(svg).color;
    var bersaglio = o.arrivo && o.arrivo.getBoundingClientRect(), cade = !!(bersaglio && visibile(bersaglio));
    var tintaArrivo = tintaPunto;
    if (cade) { var st = getComputedStyle(o.arrivo), tb = st.backgroundColor; tintaArrivo = tb && !/transparent|, 0\)$/.test(tb) ? tb : o.arrivo.ownerSVGElement ? st.fill : tintaPunto; }
    var fondo = rgb(o.fondo || coloreFondo());

    /* misure, tutte prima di animare (il riquadro è quello vero, senza la barra di scorrimento) */
    var box = d.createElement('div'); box.id = 'ovia-ingresso'; box.setAttribute('aria-hidden', 'true'); d.body.appendChild(box);
    var R = box.getBoundingClientRect(), da = { x: R.width / 2 - W / 2, y: R.height / 2 - H / 2 };
    var a = { x: casa.left, y: casa.top, s: casa.height / H };
    var d0 = { x: da.x + (P.cx - vb[0]) * u, y: da.y + (P.cy - vb[1]) * u, r: P.r * u };
    var d1 = cade ? { x: bersaglio.left + bersaglio.width / 2, y: bersaglio.top + bersaglio.height / 2, r: bersaglio.width / 2 }
      : { x: casa.left + (P.cx - vb[0]) * casa.width / vb[2], y: casa.top + (P.cy - vb[1]) * casa.height / vb[3], r: P.r * casa.height / vb[3] };
    var salita = largo ? 56 : 32, giu = T.fermo ? (largo ? 12 : 8) : 0;

    /* il telo, il logo, la goccia */
    var telo = d.createElement('div'); telo.className = 'oi-telo';
    telo.style.background = 'linear-gradient(to bottom,rgba(' + fondo + ',0) 0,rgba(' + fondo + ',.08) 40px,rgba(' + fondo + ',.32) 88px,rgba(' + fondo + ',.68) 144px,rgba(' + fondo + ',.92) 200px,rgb(' + fondo + ') 240px)';
    var logo = d.createElement('div'); logo.className = 'oi-logo'; logo.style.cssText = 'width:' + W + 'px;height:' + H + 'px;color:' + tintaLettere;
    var copia = svg.cloneNode(true); copia.removeAttribute('class'); copia.removeAttribute('style'); copia.removeAttribute('width'); copia.removeAttribute('height');
    [].forEach.call(copia.querySelectorAll('circle'), function (c) { if (/ring/.test(c.getAttribute('class') || '')) c.remove(); });
    var cp = cerchioDi(copia); if (cp) { cp.removeAttribute('class'); cp.style.fill = tintaPunto; }
    logo.appendChild(copia);
    var gx = d.createElement('div'), gy = d.createElement('b'), gs = d.createElement('i'); gx.className = 'oi-goccia'; gy.appendChild(gs); gx.appendChild(gy);
    var D = d0.r * 2; gs.style.cssText = 'width:' + D + 'px;height:' + D + 'px;margin:' + (-D / 2) + 'px 0 0 ' + (-D / 2) + 'px;background:' + tintaPunto;
    box.appendChild(telo); box.appendChild(logo); if (cade) box.appendChild(gx);

    var s = stato = { vive: [], box: box, risolvi: risolvi, anello: null, finito: false };
    var anima = function (el, k, opz) { opz.fill = opz.fill || 'both'; var x = el.animate(k, opz); x.playbackRate = ritmo; s.vive.push(x); return x; };

    if (ridotto() || !visibile(casa)) { /* meno movimento, o logo fuori dallo schermo: solo una dissolvenza */
      logo.style.transform = 'translate(' + da.x + 'px,' + da.y + 'px)'; if (gx.parentNode) gx.remove(); telo.style.transform = 'none'; togliAttesa();
      anima(box, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: C.esce }).finished.then(function () { finito(s); }, function () {});
      s.sicura = setTimeout(function () { finito(s); }, 900);
      return;
    }

    /* 1. il marchio, intero, prende la rincorsa e va al suo posto; quello vero lo sostituisce nello stesso punto */
    var tot = T.casa + T.casaDura, t0 = function (p, k) { return 'translate(' + p.x + 'px,' + p.y + 'px) scale(' + k + ')'; };
    var K = [{ transform: t0(da, 1), easing: giu ? 'linear' : C.casa }];
    if (giu) K.push({ transform: t0(da, 1), offset: T.fermo / tot, easing: C.rincorsa }, { transform: t0({ x: da.x, y: da.y + giu }, 1), offset: T.casa / tot, easing: C.casa });
    K.push({ transform: t0(a, a.s) });
    anima(logo, K, { duration: tot });
    anima(logo, [{ opacity: 1 }, { opacity: 0 }], { delay: T.scambio + 20, duration: 1 });
    anima(svg, [{ opacity: 0 }, { opacity: 1 }], { delay: T.scambio, duration: 1 });

    /* 2. il telo scende e scopre la pagina dall'alto (240 px di sfumatura) */
    anima(telo, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (R.height + 240) + 'px)' }], { delay: T.telo, duration: T.teloDura, easing: C.telo });

    /* 3. dal pallino ne salta fuori un altro: sale, resta un attimo in cima e cade in fondo al titolo */
    var tocco = cade ? T.tocco : T.scambio;
    if (cade) {
      /* la cima sta 56 px (32) sopra l'arrivo; se si arriva più in basso della partenza, il salto si vede lo stesso */
      var y0 = d0.y + giu, dur = T.tocco - T.salto, cima = Math.min(d1.y - salita, y0 - salita * .6);
      var k = Math.sqrt(y0 - cima) / (Math.sqrt(y0 - cima) + Math.sqrt(d1.y - cima)), punto = o.arrivo;
      anima(gx, [{ transform: 'translateX(' + d0.x + 'px)' }, { transform: 'translateX(' + d1.x + 'px)' }], { delay: T.salto, duration: dur, easing: 'linear' });
      anima(gy, [{ transform: 'translateY(' + y0 + 'px)', easing: C.su }, { transform: 'translateY(' + cima + 'px)', offset: k, easing: C.giu }, { transform: 'translateY(' + d1.y + 'px)' }], { delay: T.salto, duration: dur });
      anima(gs, [{ transform: 'scale(1)' }, { transform: 'scale(' + d1.r / d0.r + ')' }], { delay: T.salto, duration: dur, easing: 'linear' });
      if (tintaArrivo !== tintaPunto) { /* su uno sfondo colorato cambia tinta nell'istante in cui il bordo del telo gli passa sotto */
        var kt = (T.telo + T.teloDura * quando((d1.y + 124) / (R.height + 240)) - T.salto) / dur, k0 = Math.min(.94, Math.max(.02, kt - .06)), k1 = Math.min(.98, k0 + .12);
        anima(gs, [{ backgroundColor: tintaPunto }, { backgroundColor: tintaPunto, offset: k0 }, { backgroundColor: tintaArrivo, offset: k1 }, { backgroundColor: tintaArrivo }], { delay: T.salto, duration: dur });
      }
      anima(gs, [{ opacity: 0 }, { opacity: 1 }], { delay: T.salto, duration: 1 });
      anima(gx, [{ opacity: 1 }, { opacity: 0 }], { delay: T.tocco + 20, duration: 1 });
      anima(punto, [{ opacity: 0 }, { opacity: 1 }], { delay: T.tocco, duration: 1 });
      anima(punto, [{ transform: 'scale(1.3,.7)' }, { transform: 'scale(1)' }], { delay: T.tocco + 20, duration: T.schiaccia, easing: C.molla, fill: 'forwards' });
    }

    /* 4. dove tocca nasce l'onda: si allarga e accende ciò che incontra, quando ci passa sopra */
    if (T.onda) {
      var rm = cade ? (o.raggio || (largo ? 264 : 152)) : (largo ? 132 : 96), rp = Math.max(d1.r, 3), NS = 'http://www.w3.org/2000/svg';
      var an = s.anello = d.createElementNS(NS, 'svg'), ce = d.createElementNS(NS, 'circle');
      an.setAttribute('class', 'oi-onda'); an.setAttribute('aria-hidden', 'true'); an.setAttribute('viewBox', '0 0 ' + rm * 2 + ' ' + rm * 2); an.setAttribute('width', rm * 2); an.setAttribute('height', rm * 2);
      an.style.left = (d1.x - rm) + 'px'; an.style.top = (d1.y - rm) + 'px';
      ce.setAttribute('cx', rm); ce.setAttribute('cy', rm); ce.setAttribute('r', rm - 1); ce.setAttribute('fill', 'none'); ce.setAttribute('stroke', cade ? tintaArrivo : tintaPunto); ce.setAttribute('stroke-width', '1.5'); ce.setAttribute('vector-effect', 'non-scaling-stroke');
      ce.style.transformOrigin = rm + 'px ' + rm + 'px'; an.appendChild(ce); d.body.appendChild(an);
      anima(ce, [{ transform: 'scale(' + rp / rm + ')', opacity: 0 }, { transform: 'scale(' + rp / rm + ')', opacity: 1, offset: .001 }, { opacity: .8, offset: .85 }, { transform: 'scale(1)', opacity: 0 }], { delay: tocco, duration: T.onda, easing: C.onda });
      var passa = function (r) { return T.onda * (1 - Math.cbrt(1 - Math.min(Math.max(0, r - rp) / (rm - rp), .97))); };
      if (cade) [].forEach.call(o.accendi || [], function (e) {
        var r = e.getBoundingClientRect(); if (!visibile(r)) return;
        var dx = Math.max(r.left - d1.x, 0, d1.x - r.right), dy = Math.max(r.top - d1.y, 0, d1.y - r.bottom);
        anima(e, [{ transform: 'scale(.94)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { delay: tocco + passa(Math.hypot(dx, dy)), duration: T.segno, easing: C.esce });
      });
      setTimeout(function () { if (stato === s && !s.chiude) d.dispatchEvent(new CustomEvent('ovia:onda', { detail: { x: d1.x, y: d1.y } })); }, tocco / ritmo);
    }

    /* finché la pagina è coperta un tocco chiude soltanto; dopo passa alla pagina */
    setTimeout(function () { if (stato === s) box.style.pointerEvents = 'none'; }, T.libera / ritmo);
    anima(box, [{ outlineOffset: '0px' }, { outlineOffset: '0px' }], { duration: T.fine }).finished.then(function () { finito(s); }, function () {});
    s.sicura = setTimeout(function () { finito(s); }, T.fine / ritmo + 700); /* qualunque cosa accada, il telo non resta */
    eventi.forEach(function (t) { w.addEventListener(t, salta, { capture: true, passive: true }); });
    var largoOra = innerWidth;
    s.misura = function () { if (innerWidth !== largoOra) salta(); }; s.esci = function () { finito(s); };
    w.addEventListener('resize', s.misura); w.addEventListener('pagehide', s.esci);
    togliAttesa(); /* il primo fotogramma del telo vero è identico a quello d'attesa: lo scambio non si vede */
  }

  w.OviaIngresso = { gioca: gioca, salta: salta, tempi: TEMPI, curve: C };

  /* ---------- Avvio automatico sul sito ---------- */
  function sulSito() {
    var primo = function (sel) { return [].filter.call(d.querySelectorAll(sel), function (e) { return e.getBoundingClientRect().width > 0; })[0] || null; };
    return gioca({
      logo: primo('.ov-header .ov-mark, .lp-header .ov-mark, [data-ovia-logo] svg, svg[data-ovia-logo]'),
      arrivo: d.querySelector('h1 .ov-pt i'),
      accendi: d.querySelectorAll('[data-oi-onda]')
    });
  }
  if (radice.classList.contains('oi-attesa')) {
    var pronta = function () {
      /* il titolo deve avere già il suo carattere, altrimenti il pallino cadrebbe nel posto sbagliato */
      /* su Mac, iPhone e iPad è il font di sistema: c'è già */
      var mela = /Mac|iP(hone|ad|od)/.test(navigator.platform || '');
      var carattere = !mela && d.fonts && d.fonts.load ? Promise.race([d.fonts.load('600 40px Inter'), new Promise(function (r) { setTimeout(r, 500); })]) : Promise.resolve();
      carattere.then(function () { requestAnimationFrame(function () { if (radice.classList.contains('oi-attesa') && !radice.classList.contains('oi-via')) sulSito(); }); }, sulSito);
    };
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', pronta); else pronta();
  }
})(window, document);
