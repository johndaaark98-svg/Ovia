/* OVIA ACADEMY — pagina del corso. Nessuna dipendenza.
   Senza JavaScript la pagina resta completa: programma e domande sono <details>,
   la prova è un normale collegamento, i prezzi per gruppi sono in tabella. */
(function () {
  'use strict';
  var d = document, w = window;
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var IO = 'IntersectionObserver' in w;

  /* ---------- Pallino cammina lungo le tappe (sprite, niente video) ---------- */
  (function () {
    var pal = $('[data-pallino]');
    if (!pal || reduce || !IO) return;
    var sp = pal.firstElementChild;
    // posizioni (in % dell'immagine) lungo il sentiero, dalla tappa 1 alla 5
    var P = [[22.69, 89.27], [25.09, 89.91], [27.58, 90.4], [30.15, 90.72], [32.77, 90.88], [35.41, 90.87], [38.06, 90.7], [40.67, 90.35], [43.26, 89.86], [45.77, 89.2], [48.19, 88.4], [50.5, 87.46], [52.69, 86.39], [54.73, 85.22], [56.62, 83.94], [58.34, 82.56], [59.88, 81.12], [61.25, 79.61], [62.43, 78.06], [63.42, 76.46], [64.22, 74.85], [64.83, 73.22], [65.26, 71.59], [65.5, 69.98], [65.57, 68.38]];
    var k = 0, dir = 1, fase = 'fermo', t0 = 0, sosta = 1300, passo = 1750, raf = 0, vis = false, riga = -1, col = -1, salto = 0;
    var disegna = function (r, c) { if (r === riga && c === col) return; riga = r; col = c; sp.style.backgroundPosition = (c * 20) + '% ' + (r * 10) + '%'; };
    var metti = function (u, su) {
      var x = Math.max(0, Math.min(1, u)) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)), f = x - i;
      pal.style.left = (P[i][0] + (P[i + 1][0] - P[i][0]) * f) + '%';
      pal.style.top = (P[i][1] + (P[i + 1][1] - P[i][1]) * f) + '%';
      pal.style.transform = 'translate(-50%, -90%) scale(' + (1 - 0.115 * Math.pow(u, 2)).toFixed(3) + ')';
      sp.style.transform = su ? 'translateY(' + (-su * 46).toFixed(1) + '%)' : '';
    };
    var ciclo = function (t) {
      raf = 0;
      if (!vis || d.hidden) return;
      if (!t0) t0 = t;
      var e = t - t0, su = 0;
      if (salto) { var s = (t - salto) / 520; if (s >= 1) salto = 0; else su = 4 * s * (1 - s); }
      if (fase === 'fermo') {
        disegna(10, e > 700 && e < 830 ? 3 : 0); metti(k / 4, su);
        if (e > sosta) { if (k + dir > 4 || k + dir < 0) dir = -dir; fase = 'va'; t0 = t; }
      } else {
        var q = Math.min(1, e / passo), u = (k + dir * q) / 4;
        disegna((dir > 0 ? 0 : 5) + Math.min(4, Math.floor(Math.max(0, Math.min(.999, u)) * 5)), Math.floor(t / 92) % 6); metti(u, su);
        if (q >= 1) { k += dir; fase = 'fermo'; t0 = t; sosta = 1200 + Math.random() * 1500; }
      }
      raf = requestAnimationFrame(ciclo);
    };
    var via = function () { if (!raf && vis && !d.hidden) { t0 = 0; raf = requestAnimationFrame(ciclo); } };
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; via(); }, { threshold: .05 }).observe(pal.parentNode);
    d.addEventListener('visibilitychange', via);
    pal.parentNode.addEventListener('pointerenter', function () { if (!salto) salto = performance.now(); });
  })();

  /* ---------- La prova giocabile si apre dentro la testata ---------- */
  (function () {
    var hero = $('[data-hero]'), box = $('[data-gioco]'), da = null;
    if (!hero || !box) return;
    var chiudi = function () { box.innerHTML = ''; box.hidden = true; box.classList.remove('pronto'); hero.classList.remove('in-gioco'); d.documentElement.classList.remove('ac-gioca'); if (da) da.focus({ preventScroll: true }); };
    var apri = function (url) {
      hero.classList.add('in-gioco'); d.documentElement.classList.add('ac-gioca'); box.hidden = false; box.classList.remove('pronto');
      box.innerHTML = '<div class="ac-attesa" role="status"><img src="/assets/academy/pallino.webp" alt="" width="440" height="440">Sto montando il primo mondo…</div>';
      var f = d.createElement('iframe');
      f.title = 'Prova gratuita del corso: il primo mondo, Il Campo Base'; f.allow = 'fullscreen; autoplay'; f.src = url + (url.indexOf('?') < 0 ? '?' : '&') + 'incorporato=1';
      f.addEventListener('load', function () { box.classList.add('pronto'); try { f.contentWindow.focus(); } catch (e) { f.focus(); } });
      box.appendChild(f);
      var bar = d.createElement('div'); bar.className = 'ac-gioco-bar'; bar.innerHTML = '<p>Stai giocando il primo mondo, gratis</p>';
      var pieno = d.createElement('button'); pieno.type = 'button'; pieno.textContent = 'Schermo intero';
      pieno.addEventListener('click', function () { if (d.fullscreenElement) d.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen().then(function () { f.contentWindow.focus(); }, function () { location.href = url; }); else location.href = url; });
      var x = d.createElement('button'); x.type = 'button'; x.textContent = 'Torna alla pagina';
      x.addEventListener('click', function () { if (d.fullscreenElement) d.exitFullscreen(); chiudi(); });
      bar.appendChild(pieno); bar.appendChild(x); box.appendChild(bar);
      hero.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    };
    $$('[data-prova]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
        // su telefono e tablet il gioco ha bisogno di tutto lo schermo: si apre la sua pagina
        if (w.innerWidth < 961 || (w.matchMedia && w.matchMedia('(pointer: coarse)').matches)) return;
        e.preventDefault(); da = a; if (box.hidden) apri(a.getAttribute('href')); else hero.scrollIntoView({ block: 'start' });
      });
    });
  })();

  /* ---------- La fila dei guardiani: uno alla volta dice la sua ---------- */
  (function () {
    var root = $('[data-guardiani]');
    if (!root) return;
    var box = $('.ac-scena-g', root), fum = $('[data-fumetto]', root), testo = fum.firstElementChild, fila = $('.ac-fila', root), b = $$('button', fila), cur = 0, timer = 0, mano = false;
    var posto = function () {
      if (fila.scrollWidth > fila.clientWidth + 2) return;
      var o = box.getBoundingClientRect(), r = b[cur].getBoundingClientRect(), pad = parseFloat(getComputedStyle(box).paddingLeft), x = r.left + r.width / 2 - o.left - pad, w2 = o.width - pad * 2, f = Math.min(420, w2 * .88);
      fum.style.setProperty('--x', x + 'px'); fum.style.setProperty('--l', Math.max(0, Math.min(w2 - f, x - f / 2)) + 'px');
    };
    var di = function (i) {
      cur = i; b.forEach(function (e, j) { e.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      testo.textContent = '«' + b[i].getAttribute('data-frase') + '»'; posto();
    };
    b.forEach(function (e, i) {
      e.addEventListener('click', function () { mano = true; clearInterval(timer); di(i); if (fila.scrollWidth > fila.clientWidth + 2) fila.scrollTo({ left: e.parentNode.offsetLeft - (fila.clientWidth - e.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }); });
      e.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') { mano = true; clearInterval(timer); di(i); } });
    });
    posto(); w.addEventListener('resize', posto);
    // finché nessuno tocca, si presentano da soli (e il lettore di schermo non viene interrotto)
    if (!reduce && IO) { fum.setAttribute('aria-live', 'off'); new IntersectionObserver(function (es) { clearInterval(timer); if (es[0].isIntersecting && !mano) timer = setInterval(function () { if (mano) { clearInterval(timer); return; } if (fila.scrollWidth <= fila.clientWidth + 2) di((cur + 1) % b.length); }, 3600); }, { threshold: .5 }).observe(box); }
    fila.addEventListener('focusin', function () { mano = true; clearInterval(timer); fum.setAttribute('aria-live', 'polite'); });
  })();

  /* ---------- Programma: il teatro mostra il mondo che stai leggendo ---------- */
  (function () {
    var root = $('[data-mondi]'), teatro = root && $('[data-teatro]', root);
    if (!teatro) return;
    var li = $$('.ac-lista > li', root), nome = $('.ac-teatro-t b', teatro), sotto = $('.ac-teatro-t span', teatro), punti = $$('.ac-teatro-p li', teatro);
    var base = teatro.getAttribute('data-img'), img = { 0: $('img', teatro) }, cur = 0, blocco = 0;
    var due = function (i) { return ('0' + (i + 1)).slice(-2); };
    var carica = function (i) {
      if (i < 0 || i >= li.length || img[i]) return img[i];
      var e = new Image(); e.alt = ''; e.width = 1040; e.height = 780; e.decoding = 'async'; e.src = base + due(i) + '.webp';
      teatro.insertBefore(e, teatro.lastElementChild); img[i] = e; return e;
    };
    var mostra = function (i) {
      if (i === cur) return;
      cur = i; carica(i);
      li.forEach(function (x, j) { x.classList.toggle('qui', j === i); });
      punti.forEach(function (x, j) { x.className = j === i ? 'qui' : j < i ? 'fatto' : ''; });
      nome.textContent = $('strong', li[i]).lastChild.textContent; sotto.textContent = $('.t > span', li[i]).textContent;
      var attiva = function () { Object.keys(img).forEach(function (j) { img[j].classList.toggle('on', +j === cur); }); };
      if (img[i].complete) requestAnimationFrame(attiva); else img[i].addEventListener('load', attiva, { once: true });
      carica(i + 1);
    };
    li.forEach(function (x, i) {
      $('details', x).addEventListener('toggle', function (e) { if (e.target.open) { blocco = Date.now(); mostra(i); } });
      $('summary', x).addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && Date.now() - blocco > 300) { blocco = Date.now(); mostra(i); } });
    });
    var segui = function () {
      if (Date.now() - blocco < 700 || !teatro.offsetHeight) return;
      var m = w.innerHeight * .42, best = cur, bd = 1e9;
      li.forEach(function (x, i) { var r = x.getBoundingClientRect(), z = r.top > m ? r.top - m : r.bottom < m ? m - r.bottom : 0; if (z < bd) { bd = z; best = i; } });
      mostra(best);
    };
    var raf = 0;
    w.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; segui(); }); }, { passive: true });
    carica(1);
    var apriDaIndirizzo = function () { var t = /^#mondo-\d+$/.test(location.hash) && $(location.hash); if (t) { $('details', t).open = true; } };
    apriDaIndirizzo(); w.addEventListener('hashchange', apriDaIndirizzo);
  })();

  /* ---------- Barra della pagina: dove sei ---------- */
  (function () {
    var barra = $('[data-barra]');
    if (!barra || !IO) return;
    var link = $$('a[href^="#"]', barra), per = {};
    link.forEach(function (a) { per[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) link.forEach(function (a) { if (a === per[e.target.id]) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    $$('main > section[id]').forEach(function (s) { io.observe(s); });
  })();

  /* ---------- Posti per gruppi ---------- */
  (function () {
    var c = $('[data-calcolo]');
    if (!c) return;
    var o = JSON.parse(c.getAttribute('data-calcolo')), ui = $('[data-calc-ui]', c), r = $('input[type=range]', c), out = $('output', c);
    var tot = $('[data-tot]', c), lab = $('[data-tot-l]', c), dritta = $('[data-dritta]', c), a = $('[data-compra-posti]', c), righe = $$('tr[data-da]', c);
    var fascia = function (n) { return o.fasce.filter(function (f) { return n >= f.da; }).pop(); };
    var nf = function (n) { return n.toLocaleString('it-IT') + ' €'; };
    var agg = function () {
      var n = +r.value, f = fascia(n), t = n * f.euro;
      out.textContent = n; lab.textContent = n + ' × ' + f.euro + ' €, IVA inclusa'; tot.textContent = nf(t);
      r.style.setProperty('--pc', ((n - r.min) / (r.max - r.min) * 100) + '%');
      righe.forEach(function (x) { x.classList.toggle('on', +x.getAttribute('data-da') === f.da); });
      a.href = o.link + (n > 1 ? '?posti=' + n : ''); a.textContent = 'Acquista ' + n + ' posti · ' + nf(t);
      // onestà: se con qualche posto in più si spende meno, lo diciamo
      var meglio = o.fasce.filter(function (x) { return x.da > n && x.da * x.euro < t; })[0];
      dritta.innerHTML = '';
      if (meglio) {
        dritta.appendChild(d.createTextNode('Con ' + meglio.da + ' posti spendi meno: ' + nf(meglio.da * meglio.euro) + '. '));
        var b = d.createElement('button'); b.type = 'button'; b.textContent = 'Passa a ' + meglio.da; b.addEventListener('click', function () { r.value = meglio.da; agg(); r.focus(); }); dritta.appendChild(b);
      }
    };
    ui.hidden = false; r.addEventListener('input', agg); agg();
  })();

  /* ---------- Barra d'acquisto sul telefono ---------- */
  (function () {
    var b = $('[data-compra]');
    if (!b || !IO) return;
    var vedo = new Set(), fuori = false, ctas = $('.ac-copy .ac-ctas');
    var agg = function () { b.classList.toggle('su', fuori && !vedo.size); };
    new IntersectionObserver(function (es) { fuori = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; agg(); }).observe(ctas);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) vedo.add(e.target); else vedo.delete(e.target); }); agg(); }, { rootMargin: '0px 0px -15% 0px' });
    $$('.ac-prezzi .ac-btn, .ac-fine .ac-ctas').forEach(function (x) { io.observe(x); });
  })();
})();
