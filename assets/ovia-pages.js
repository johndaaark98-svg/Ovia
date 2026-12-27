/* OVIA — interazioni condivise per pagine servizio e blog. Nessuna dipendenza. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu mobile + dropdown ---------- */
  var burger = document.querySelector('.ov-burger'), nav = document.querySelector('.ov-nav');
  if (burger && nav) burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  var tendine = [].slice.call(document.querySelectorAll('.ov-dd'));
  tendine.forEach(function (dd) {
    var b = dd.querySelector('button');
    b.addEventListener('click', function () {
      var o = dd.classList.toggle('open'); b.setAttribute('aria-expanded', o);
      tendine.forEach(function (x) { if (x !== dd) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', false); } });
    });
  });
  var chiudiMenu = function () {
    tendine.forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', false); });
    if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var dentro = nav && nav.contains(document.activeElement); chiudiMenu(); if (dentro && burger && burger.offsetWidth) burger.focus(); else if (dentro) document.activeElement.blur(); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.ov-header')) chiudiMenu(); });
  if (nav) nav.addEventListener('click', function (e) { if (e.target.closest('a')) chiudiMenu(); });

  /* ---------- Reveal on scroll ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-weight]').forEach(function (w) { w.style.width = w.getAttribute('data-weight') + '%'; });
      io.unobserve(e.target);
    });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  if (!io) document.querySelectorAll('[data-weight]').forEach(function (w) { w.style.width = w.getAttribute('data-weight') + '%'; });

  /* ---------- Flow a step ---------- */
  document.querySelectorAll('[data-flow]').forEach(function (root) {
    var steps = [].slice.call(root.querySelectorAll('.sv-flow-step')), panels = [].slice.call(root.querySelectorAll('[data-flow-panel]'));
    var bar = root.querySelector('.sv-flow-progress i'), cur = 0, timer = null, touched = false;
    var show = function (i) {
      cur = i;
      steps.forEach(function (s, k) { s.setAttribute('aria-selected', k === i ? 'true' : 'false'); s.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; if (k === i) { p.classList.remove('fade'); void p.offsetWidth; p.classList.add('fade'); } });
      if (bar) bar.style.width = ((i + 1) / steps.length * 100) + '%';
    };
    steps.forEach(function (s, i) {
      s.addEventListener('click', function () { touched = true; clearInterval(timer); show(i); });
      s.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); touched = true; clearInterval(timer); show((cur + 1) % steps.length); steps[cur].focus(); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); touched = true; clearInterval(timer); show((cur - 1 + steps.length) % steps.length); steps[cur].focus(); }
      });
    });
    show(0);
    if (!reduce && io) {
      var o2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          clearInterval(timer);
          if (e.isIntersecting && !touched) timer = setInterval(function () { show((cur + 1) % steps.length); }, 4200);
        });
      }, { threshold: .4 });
      o2.observe(root);
    }
  });

  /* ---------- Prima / Dopo ---------- */
  document.querySelectorAll('.sv-ba').forEach(function (root) {
    var btns = root.querySelectorAll('.sv-toggle button'), items = root.querySelectorAll('.sv-ba-list li');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var st = b.getAttribute('data-state'); root.setAttribute('data-state', st);
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (li) { li.textContent = li.getAttribute('data-' + st); });
      });
    });
  });

  /* ---------- Tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = root.querySelectorAll('[role=tab]'), panels = root.querySelectorAll('[role=tabpanel]');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x, k) { x.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        panels.forEach(function (p, k) { p.hidden = k !== i; });
      });
    });
  });

  /* ---------- Calcolatori (IT/EN) ---------- */
  var EN = (document.documentElement.lang || 'it').slice(0, 2) === 'en';
  var LOC = EN ? 'en-GB' : 'it-IT';
  var eur = function (n) { return new Intl.NumberFormat(LOC, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(Math.round(n)); };
  var num = function (n, d) { return new Intl.NumberFormat(LOC, { maximumFractionDigits: d || 0, useGrouping: 'always' }).format(n); };
  var L = function (it, en) { return EN ? en : it; };
  var GIORNI = 220; // giorni lavorativi/anno
  var CALCS = {
    'second-brain': function (v) {
      var ore = v.persone * v.minuti / 60 * GIORNI, costo = ore * v.costo;
      return [[L('Ore/anno spese a cercare e ricostruire informazioni', 'Hours/year spent searching for and reconstructing information'), num(ore) + ' h'], [L('Costo annuo di quelle ore', 'Annual cost of those hours'), eur(costo)], [L('Recuperabile (stima prudente 40%)', 'Recoverable (conservative estimate 40%)'), eur(costo * .4), 1]];
    },
    'inbox': function (v) {
      var ore = v.persone * v.email * v.minuti / 60 * GIORNI, costo = ore * v.costo;
      return [[L('Ore/anno dedicate a leggere, smistare e rispondere', 'Hours/year spent reading, sorting and replying'), num(ore) + ' h'], [L('Costo annuo della casella', 'Annual cost of your inbox'), eur(costo)], [L('Recuperabile (stima prudente 35%)', 'Recoverable (conservative estimate 35%)'), eur(costo * .35), 1]];
    },
    'lead-generation': function (v) {
      var lead = v.lead * 12, oggi = lead * v.conv / 100, uplift = v.ore > 1 ? .3 : (v.ore > .25 ? .12 : .05);
      var extra = oggi * uplift;
      return [[L('Clienti acquisiti oggi in un anno', 'Clients won per year today'), num(oggi, 1)], [L('Clienti in più con risposta in minuti (stima prudente +', 'Extra clients with replies in minutes (conservative estimate +') + Math.round(uplift * 100) + '%)', '+' + num(extra, 1)], [L('Fatturato aggiuntivo stimato/anno', 'Estimated extra revenue/year'), eur(extra * v.valore), 1]];
    },
    'chiamate': function (v) {
      var ore = v.persone * v.chiamate * v.minuti / 60 * GIORNI, costo = ore * v.costo;
      return [[L('Ore/anno di note, riepiloghi e aggiornamenti post-chiamata', 'Hours/year of notes, summaries and post-call updates'), num(ore) + ' h'], [L('Costo annuo del lavoro post-chiamata', 'Annual cost of post-call work'), eur(costo)], [L('Recuperabile (stima prudente 60%)', 'Recoverable (conservative estimate 60%)'), eur(costo * .6), 1]];
    },
    'documenti': function (v) {
      var ore = v.clienti * v.solleciti * v.minuti / 60, costo = ore * v.costo;
      return [[L('Ore/anno spese a sollecitare e controllare documenti', 'Hours/year spent chasing and checking documents'), num(ore) + ' h'], [L('Costo annuo dei solleciti manuali', 'Annual cost of manual reminders'), eur(costo)], [L('Recuperabile (stima prudente 65%)', 'Recoverable (conservative estimate 65%)'), eur(costo * .65), 1]];
    },
    'siti-web-ai': function (v) {
      var persi = v.visite * v.quota / 100 * .58, contatti = persi * v.conv / 100 * 12;
      return [[L('Visite/mese a rischio per le risposte AI (−58% CTR, Ahrefs)', 'Visits/month at risk from AI answers (−58% CTR, Ahrefs)'), num(persi)], [L('Contatti/anno che rischi di non vedere', 'Contacts/year you risk never seeing'), num(contatti, 1)], [L('Valore potenziale in gioco/anno', 'Potential value at stake/year'), eur(contatti * v.chiusura / 100 * v.valore), 1]];
    },
    'crm': function (v) {
      var ore = v.persone * v.ore * 46, costo = ore * v.costo, persi = v.opp * 12 * v.valore * .1;
      return [[L('Ore/anno tra inserimento dati, fogli e aggiornamenti', 'Hours/year on data entry, spreadsheets and updates'), num(ore) + ' h'], [L('Costo annuo di quelle ore', 'Annual cost of those hours'), eur(costo)], [L('+ valore opportunità dimenticate (10%)', '+ value of forgotten opportunities (10%)'), eur(persi)], [L('Totale in gioco/anno', 'Total at stake/year'), eur(costo * .4 + persi), 1]];
    }
  };
  document.querySelectorAll('[data-calc]').forEach(function (root) {
    var id = root.getAttribute('data-calc'), fn = CALCS[id], out = root.querySelector('[data-calc-out]');
    if (!fn || !out) return;
    var inputs = root.querySelectorAll('input[type=range]');
    var run = function () {
      var v = {};
      inputs.forEach(function (i) {
        v[i.name] = parseFloat(i.value);
        i.style.setProperty('--v', ((i.value - i.min) / (i.max - i.min) * 100) + '%');
        var o = root.querySelector('output[for="' + i.id + '"]'), t = (i.getAttribute('data-prefix') || '') + num(parseFloat(i.value), 2) + (i.getAttribute('data-suffix') || '');
        if (o) o.textContent = t;
        i.setAttribute('aria-valuetext', t);
      });
      var rows = fn(v), html = '';
      rows.forEach(function (r) { html += '<div class="row' + (r[2] ? ' hero' : '') + '"><span>' + r[0] + '</span><strong>' + r[1] + '</strong></div>'; });
      out.innerHTML = html;
    };
    inputs.forEach(function (i) { i.addEventListener('input', run); });
    run();
  });

  /* ---------- Blog: filtri e ricerca ---------- */
  var list = document.querySelector('[data-blog-list]');
  if (list) {
    var cards = [].slice.call(list.querySelectorAll('[data-cat]')), fBtns = document.querySelectorAll('.bl-filters button'), q = document.querySelector('.bl-search'), empty = document.querySelector('.bl-empty');
    var cat = 'tutti';
    // all'inizio i primi 13 (uno grande e quattro righe da tre): gli altri con un tocco, oppure cercando e filtrando
    var primi = 13, tutti = cards.length <= primi, altri = null;
    if (!tutti) {
      altri = document.createElement('button'); altri.type = 'button'; altri.className = 'ov-btn-ghost bl-altri';
      altri.textContent = (document.documentElement.lang || 'it').slice(0, 2) === 'en' ? 'Show all ' + cards.length + ' articles' : 'Mostra tutti i ' + cards.length + ' articoli';
      list.parentNode.insertBefore(altri, list.nextSibling);
      altri.addEventListener('click', function () { tutti = true; apply(); cards[primi].focus({ preventScroll: true }); });
    }
    var apply = function () {
      var term = (q && q.value || '').trim().toLowerCase(), shown = 0, corto = !tutti && cat === 'tutti' && !term;
      cards.forEach(function (c, i) {
        var ok = (cat === 'tutti' || c.getAttribute('data-cat') === cat) && (!term || c.getAttribute('data-search').indexOf(term) > -1);
        c.style.display = ok && !(corto && i >= primi) ? '' : 'none'; if (ok) shown++;
      });
      if (altri) altri.style.display = corto ? '' : 'none';
      if (empty) empty.style.display = shown ? 'none' : 'block';
    };
    apply();
    fBtns.forEach(function (b) { b.addEventListener('click', function () { cat = b.getAttribute('data-f'); fBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); apply(); }); });
    if (q) q.addEventListener('input', apply);
    var pre = new URLSearchParams(location.search).get('c');
    if (pre) { var pb = document.querySelector('.bl-filters [data-f="' + pre + '"]'); if (pb) pb.click(); }
  }


  /* ---------- FAQ: ricerca e filtri ---------- */
  document.querySelectorAll('[data-faq]').forEach(function (root) {
    var qi = root.querySelector('.fq-search'), btns = root.querySelectorAll('.fq-filters button'), groups = root.querySelectorAll('.fq-group'), empty = root.querySelector('.bl-empty'), cat = 'tutti';
    var apply = function () {
      var term = (qi && qi.value || '').trim().toLowerCase(), shown = 0;
      groups.forEach(function (g) {
        var inCat = cat === 'tutti' || g.getAttribute('data-cat') === cat, n = 0;
        g.querySelectorAll('details').forEach(function (d) {
          var ok = inCat && (!term || d.getAttribute('data-search').indexOf(term) > -1);
          d.style.display = ok ? '' : 'none'; if (ok) n++;
          if (term && ok) d.open = true;
        });
        g.style.display = n ? '' : 'none'; shown += n;
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { cat = b.getAttribute('data-f'); btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); apply(); }); });
    if (qi) qi.addEventListener('input', apply);
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t && t.tagName === 'DETAILS') t.open = true; }
  });

  /* ---------- Articolo: barra di lettura + copia link ---------- */
  var prog = document.querySelector('.ar-progress');
  if (prog) {
    var art = document.querySelector('.ar-body');
    var upd = function () {
      var r = art.getBoundingClientRect(), total = r.height - window.innerHeight;
      prog.style.width = Math.max(0, Math.min(100, (-r.top) / Math.max(total, 1) * 100)) + '%';
    };
    window.addEventListener('scroll', upd, { passive: true }); upd();
  }
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { b.textContent = EN ? 'Link copied ✓' : 'Link copiato ✓'; });
    });
  });
})();

/* ---------- Il pallino che chiude un titolo ----------
   Quando il titolo entra nello schermo il pallino cade e si schiaccia appena: è lo stesso gesto dell'ingresso
   (assets/ovia-ingresso.js), con le stesse curve. Quello dell'h1 lo muove l'ingresso. */
(function () {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var p = e.target, h = parseFloat(getComputedStyle(p.parentNode).fontSize) * 1.15;
      p.animate([{ opacity: 0, transform: 'translateY(' + -h + 'px)', easing: 'cubic-bezier(.33,0,.67,.33)' }, { opacity: 1, transform: 'translateY(' + -h + 'px)', offset: .01, easing: 'cubic-bezier(.33,0,.67,.33)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 180, fill: 'backwards' })
        .finished.then(function () { p.animate([{ transform: 'scale(1.3,.7)' }, { transform: 'scale(1)' }], { duration: 240, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }, function () {});
    });
  }, { rootMargin: '0px 0px -18% 0px' });
  document.querySelectorAll('h2 .ov-pt i, h3 .ov-pt i').forEach(function (p) { io.observe(p); });
})();

/* ---------- Elenchi che si piegano sul telefono ----------
   [data-piega]: sotto i 760 px ogni voce mostra il titolo e si apre al tocco; sul computer si legge tutta.
   Senza JavaScript resta tutto aperto. */
document.querySelectorAll('[data-piega]').forEach(function (ul) {
  var mq = window.matchMedia('(max-width: 760px)'), voci = [].slice.call(ul.children);
  var piega = function () {
    ul.classList.toggle('is-piega', mq.matches);
    voci.forEach(function (li, i) {
      var h = li.querySelector('h3, h4'), b = h.querySelector('button');
      if (mq.matches && !b) {
        b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent; h.textContent = ''; h.appendChild(b);
        b.setAttribute('aria-expanded', i === 0); li.classList.toggle('is-aperta', i === 0);
        b.addEventListener('click', function () { b.setAttribute('aria-expanded', li.classList.toggle('is-aperta')); });
      } else if (!mq.matches && b) { h.textContent = b.textContent; }
    });
  };
  piega(); mq.addEventListener('change', piega);
});

/* ---------- Elenchi lunghi: prima le voci principali, le altre con un tocco ----------
   [data-corta="4"]: senza JavaScript si legge tutto. */
document.querySelectorAll('[data-corta]').forEach(function (ul) {
  var n = +ul.getAttribute('data-corta'), voci = [].slice.call(ul.children), resto = voci.slice(n);
  if (!resto.length) return;
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'ov-altro'; if (ul.id) b.setAttribute('aria-controls', ul.id);
  var stato = function (aperto) {
    resto.forEach(function (li, i) { li.hidden = !aperto; li.style.setProperty('--r', i); });
    ul.classList.toggle('is-tutte', aperto);
    b.setAttribute('aria-expanded', aperto); b.textContent = ul.getAttribute(aperto ? 'data-meno' : 'data-altro');
  };
  b.addEventListener('click', function () {
    var apre = b.getAttribute('aria-expanded') !== 'true';
    stato(apre);
    if (apre) { var f = resto[0].querySelector('h4 button') || resto[0]; if (f === resto[0]) f.tabIndex = -1; f.focus({ preventScroll: true }); }
    else { var y = ul.getBoundingClientRect().top; if (y < 80) window.scrollBy({ top: y - 160, behavior: 'smooth' }); }
  });
  stato(false); ul.after(b);
  // chi arriva dalla ricerca nella pagina o da un collegamento trova comunque tutto
  window.addEventListener('beforeprint', function () { stato(true); });
});

/* ---------- Landing: l'invito in fondo allo schermo (telefono) ----------
   Un invito alla volta: si vede solo quando quelli della pagina sono fuori dallo schermo. */
(function () {
  var barra = document.querySelector('.lp-sticky-cta');
  if (!barra || !('IntersectionObserver' in window)) return;
  var visti = new Set(), io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) visti.add(e.target); else visti.delete(e.target); });
    barra.classList.toggle('is-via', visti.size > 0);
  });
  barra.classList.add('is-via');
  document.querySelectorAll('.lp-hero .lp-cta-row, .lp-final-cta, .ov-footer').forEach(function (e) { io.observe(e); });
})();

/* =====================================================================
   Il pallino "in attesa" — interazioni condivise da tutte le pagine.
   Il pallino blu segna il punto in cui decide una persona.
   - window.ovHold(btn, {ms, onProgress, onDone}): tieni premuto per approvare
     (mouse, touch, tastiera; clic diretto per i lettori di schermo)
   - [data-hx-cta]: pallino di chiusura, tienilo premuto per prenotare
   - [data-mf]: manifesto che si accende con lo scroll
   - [data-pipe]: flusso di un servizio che si ferma sul pallino e aspetta
   ===================================================================== */
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, RM ? Math.min(ms, 40) : ms); }); };

  function hold(btn, o) {
    var ms = o.ms || 850, p = 0, dir = 0, raf = 0, last = 0, active = false, kb = false;
    var blocked = function () { return btn.getAttribute('aria-disabled') === 'true' || btn.hidden; };
    var finish = function () { active = false; btn.classList.remove('is-holding'); p = 0; o.onDone(); };
    var tick = function (now) {
      var dt = now - last; last = now;
      p = Math.min(1, Math.max(0, p + dir * dt / (dir > 0 ? ms : ms / 2)));
      o.onProgress(p);
      if (dir > 0 && p >= 1) { raf = 0; finish(); return; }
      if (dir < 0 && p <= 0) { raf = 0; return; }
      raf = requestAnimationFrame(tick);
    };
    var go = function (d) { dir = d; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    var start = function () { if (blocked() || active) return; active = true; btn.classList.add('is-holding'); go(1); };
    var stop = function () { if (!active) return; active = false; btn.classList.remove('is-holding'); if (p < 1) go(-1); };
    btn.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch (x) {}
      start();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { btn.addEventListener(t, stop); });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); kb = true;
      if (!e.repeat) start();
    });
    btn.addEventListener('keyup', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); stop();
      setTimeout(function () { kb = false; }, 0);
    });
    btn.addEventListener('click', function (e) { if (e.detail === 0 && !kb && !active && !blocked()) finish(); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  window.ovHold = hold;

  /* Chiusura: tieni premuto il pallino per prenotare */
  document.querySelectorAll('[data-hx-cta]').forEach(function (dot) {
    var band = dot.closest('.hx-cta'), book = band && band.querySelector('[data-cal-link]');
    hold(dot, {
      onProgress: function (p) { dot.style.setProperty('--p', p); },
      onDone: function () { dot.style.setProperty('--p', 0); if (book) book.click(); }
    });
  });

  /* Manifesto */
  var mfs = document.querySelectorAll('[data-mf]');
  if (mfs.length && !RM) {
    var items = [].map.call(mfs, function (mf) { mf.classList.add('is-live'); return { text: mf.querySelector('.mf-text'), ws: [].slice.call(mf.querySelectorAll('.mf-w')) }; });
    var ticking = false;
    var upd = function () {
      ticking = false;
      var vh = window.innerHeight;
      items.forEach(function (it) {
        var r = it.text.getBoundingClientRect();
        var p = (vh * .85 - r.top) / (r.height + vh * .35);
        var n = Math.round(Math.max(0, Math.min(1, p)) * it.ws.length);
        it.ws.forEach(function (w, i) { w.classList.toggle('on', i < n); });
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  /* Pipeline di un servizio: scorre, si ferma sul pallino, aspetta l'approvazione */
  document.querySelectorAll('[data-pipe]').forEach(function (root) {
    var st = root.querySelector('[data-pipe-st]'), btn = root.querySelector('[data-pipe-hold]');
    var lis = [].slice.call(root.querySelectorAll('.pp-list li'));
    var approved = null, started = false;
    root.classList.add('is-live');
    hold(btn, {
      ms: 800,
      onProgress: function (p) { btn.style.setProperty('--p', p); },
      onDone: function () { btn.style.setProperty('--p', 0); if (approved) { var f = approved; approved = null; f(); } }
    });
    var set = function (k) {
      lis.forEach(function (li, i) { li.classList.toggle('on', i < k); li.classList.toggle('cur', i === k); });
    };
    var status = function (key) { st.textContent = st.getAttribute('data-' + key); root.setAttribute('data-state', key); };
    var loop = async function () {
      for (;;) {
        status('run'); set(-1);
        await wait(500);
        for (var i = 0; i < lis.length; i++) {
          set(i);
          if (lis[i].classList.contains('me')) {
            status('wait');
            btn.hidden = false;
            await new Promise(function (r) { approved = r; });
            var hadFocus = document.activeElement === btn;
            btn.hidden = true;
            if (hadFocus) root.focus({ preventScroll: true });
            status('run');
            await wait(350);
          } else await wait(950);
        }
        set(lis.length); status('done');
        await wait(4200);
      }
    };
    root.tabIndex = -1;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!started && es.some(function (e) { return e.isIntersecting; })) { started = true; io.disconnect(); loop(); }
      }, { threshold: .4 });
      io.observe(root);
    } else loop();
  });
})();

/* ---------- Cal.com: popup "Prenota il tuo Process Check" ----------
   Lo script di Cal.com (pesante) non si carica all'apertura della pagina:
   parte quando il browser è libero, oppure appena il visitatore si avvicina
   a un pulsante di prenotazione. Un clic arrivato prima viene ripetuto. */
(function (C) {
  var A = 'https://app.cal.com/embed/embed.js', NS = 'ovia-check-process', started = false, ready = false, pending = null;
  function load() {
    if (started) return; started = true;
    (function (L) {
      var p = function (a, ar) { a.q.push(ar); }; var d = C.document;
      C.Cal = C.Cal || function () {
        var cal = C.Cal; var ar = arguments;
        if (!cal.loaded) {
          cal.ns = {}; cal.q = cal.q || [];
          var sc = d.createElement('script'); sc.src = A; sc.async = true;
          sc.onload = function () {
            setTimeout(function () {
              ready = true;
              if (!pending) return;
              var el = pending; pending = null; el.click();
              // se il popup non si è aperto (embed non ancora pronto), un secondo tentativo
              setTimeout(function () { if (!d.querySelector('cal-modal-box')) el.click(); }, 1500);
            }, 400);
          };
          d.head.appendChild(sc); cal.loaded = true;
        }
        if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || [];
          if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); } else p(cal, ar); return; }
        p(cal, ar);
      };
    })('init');
    C.Cal('init', NS, { origin: 'https://cal.com' });
    C.Cal.ns[NS]('ui', { theme: 'light', cssVarsPerTheme: { light: { 'cal-brand': '#0b0c10' } }, hideEventTypeDetails: false, layout: 'month_view' });
  }
  var near = function (e) { if (e.target.closest && e.target.closest('[data-cal-link], [data-hx-cta]')) load(); };
  document.addEventListener('pointerover', near, { passive: true });
  document.addEventListener('touchstart', near, { passive: true });
  document.addEventListener('focusin', near);
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cal-link]');
    if (!el || ready) return;
    e.preventDefault(); e.stopPropagation();
    pending = el; load();
  }, true);
  var idle = function () { (C.requestIdleCallback || function (f) { setTimeout(f, 2500); })(load, { timeout: 6000 }); };
  if (document.readyState === 'complete') idle(); else C.addEventListener('load', idle);
})(window);

/* ---------- Banner cookie (solo cookie tecnici; scelta ricordata nel browser) ---------- */
(function () {
  var KEY = 'ovia_cookie_consent';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  var EN = (document.documentElement.lang || 'it').slice(0, 2) === 'en';
  var P = EN ? '/en/' : '/';
  var box = document.createElement('div');
  box.className = 'ov-cookie'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', EN ? 'Cookie preferences' : 'Preferenze cookie');
  box.innerHTML = '<p>' + (EN
    ? 'We only use technical cookies, needed for the site to work. <span>If we ever use statistical cookies, it will be with your consent. </span><a href="' + P + 'cookie.html">Cookie Policy</a> · <a href="' + P + 'privacy.html">Privacy Policy</a>'
    : 'Usiamo solo cookie tecnici, necessari al funzionamento del sito. <span>Se un giorno useremo cookie statistici, sarà con il tuo consenso. </span><a href="/cookie.html">Cookie Policy</a> · <a href="/privacy.html">Privacy Policy</a>') +
    '</p><div><button type="button" data-v="accepted">' + (EN ? 'Accept' : 'Accetta') + '</button><button type="button" data-v="rejected">' + (EN ? 'Reject non-essential' : 'Rifiuta non necessari') + '</button></div>';
  box.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { try { localStorage.setItem(KEY, b.getAttribute('data-v')); } catch (e) {} box.remove(); });
  });
  // Compare al primo scorrimento, o dopo qualche secondo: prima si vede la pagina.
  var fatto = false, mostra = function () { if (fatto) return; fatto = true; window.removeEventListener('scroll', giu); document.body.appendChild(box); };
  var giu = function () { if (window.scrollY > 80) mostra(); };
  window.addEventListener('scroll', giu, { passive: true });
  setTimeout(mostra, 7000);
})();
