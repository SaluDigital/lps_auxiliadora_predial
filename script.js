/* ============================================================
   Auxiliadora Predial Champagnat - interactions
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

      items.forEach(function (it) {
        it.classList.remove('open');
        it.querySelector('.faq-a').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  if (items.length) {
    items[0].classList.add('open');
    var firstAns = items[0].querySelector('.faq-a');
    firstAns.style.maxHeight = firstAns.scrollHeight + 'px';
  }

  /* ---------- Select: color state when filled ---------- */
  var tipo = document.getElementById('property-type');
  if (tipo) {
    var sync = function () {
      tipo.classList.toggle('filled', !!tipo.value);
    };
    tipo.addEventListener('change', sync);
    sync();
  }

  /* ---------- Phone mask (BR) ---------- */
  var phone = document.getElementById('phone');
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

  /* ---------- Form submit ---------- */
  var form = document.getElementById('heroLeadForm');
  if (form) {
    var endpoint = 'https://automato.saludigital.com.br/webhook/auxiliadora-champagnat';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      var original = btn.innerHTML;
      var data = Object.fromEntries(new FormData(form).entries());
      data.pagina = window.location.href;
      data.enviado_em = new Date().toISOString();

      btn.disabled = true;
      btn.style.opacity = '0.85';
      btn.innerHTML = 'Enviando...';

      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Erro ao enviar formulario');
          }

          btn.innerHTML = 'Contato recebido!';
          btn.style.background = '#159447';
          btn.style.boxShadow = '0 14px 28px -12px rgba(21,148,71,.6)';
          form.reset();
          if (tipo) tipo.classList.remove('filled');
          window.location.href = 'obrigado.html';
        })
        .catch(function () {
          btn.innerHTML = 'Tentar novamente';
          alert('Nao foi possivel enviar seus dados. Tente novamente em instantes.');
        })
        .finally(function () {
          setTimeout(function () {
            btn.disabled = false;
            btn.style.opacity = '';
            btn.style.background = '';
            btn.style.boxShadow = '';
            btn.innerHTML = original;
          }, 2600);
        });
    });
  }
})();
