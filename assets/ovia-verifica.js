// Pagina «Verifica un certificato»: mette in ordine il codice mentre si scrive e apre il certificato.
(function () {
  var f = document.querySelector('[data-verifica]'); if (!f) return;
  var i = f.querySelector('input'), nota = f.querySelector('#codice-nota'), testo = nota.textContent;
  var pulito = function (v) {
    var s = v.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^OVIA/, '').slice(0, 8);
    return s ? 'OVIA-' + s.slice(0, 4) + (s.length > 4 ? '-' + s.slice(4) : '') : '';
  };
  if (/[?&]c=OVIA-ESEMPIO\b/i.test(location.search)) nota.textContent = 'Hai inquadrato l’esempio. Con un certificato vero si apre subito la sua pagina.';
  i.addEventListener('input', function () { if (i.selectionStart === i.value.length && i.value.length > 4) i.value = pulito(i.value); nota.textContent = testo; i.removeAttribute('aria-invalid'); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var c = pulito(i.value);
    if (!/^OVIA-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c)) { nota.textContent = 'Il codice ha la forma OVIA-XXXX-XXXX: controlla di averlo scritto per intero.'; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
    location.href = f.getAttribute('data-verifica') + c;
  });
})();
