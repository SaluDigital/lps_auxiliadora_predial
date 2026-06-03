/* ============================================================
   Auxiliadora Predial Champagnat — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- FAQ accordion ---------- */
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var ans = item.querySelector('.faq-a');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // close all
      items.forEach(function (it) {
        it.classList.remove('open');
        it.querySelector('.faq-a').style.maxHeight = null;
      });
      // open this one (unless it was already open)
      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // open the first FAQ by default to match the reference feel
  if (items.length) {
    items[0].classList.add('open');
    var firstAns = items[0].querySelector('.faq-a');
    firstAns.style.maxHeight = firstAns.scrollHeight + 'px';
  }

  /* ---------- Select: color state when filled ---------- */
  var tipo = document.getElementById('tipo');
  if (tipo) {
    var sync = function () {
      tipo.classList.toggle('filled', !!tipo.value);
    };
    tipo.addEventListener('change', sync);
    sync();
  }

  /* ---------- Phone mask (BR) ---------- */
  var phone = document.getElementById('telefone');
  if (phone) {
    phone.addEventListener('input', function () {
      var v = phone.value.replace(/\D/g, '').slice(0, 11);
      var out = v;
      if (v.length > 10) {
        out = '(' + v.slice(0, 2) + ') ' + v.slice(2, 7) + '-' + v.slice(7);
      } else if (v.length > 6) {
        out = '(' + v.slice(0, 2) + ') ' + v.slice(2, 6) + '-' + v.slice(6);
      } else if (v.length > 2) {
        out = '(' + v.slice(0, 2) + ') ' + v.slice(2);
      } else if (v.length > 0) {
        out = '(' + v;
      }
      phone.value = out;
    });
  }

  /* ---------- Form submit (visual only) ---------- */
  var form = document.getElementById('leadForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      var original = btn.innerHTML;
      btn.disabled = true;
      btn.style.opacity = '0.85';
      btn.innerHTML = 'Enviando…';
      setTimeout(function () {
        btn.innerHTML = '✓ Recebemos seu contato!';
        btn.style.background = '#159447';
        btn.style.boxShadow = '0 14px 28px -12px rgba(21,148,71,.6)';
        setTimeout(function () {
          form.reset();
          if (tipo) tipo.classList.remove('filled');
          btn.disabled = false;
          btn.style.opacity = '';
          btn.style.background = '';
          btn.style.boxShadow = '';
          btn.innerHTML = original;
        }, 2600);
      }, 900);
    });
  }
})();
