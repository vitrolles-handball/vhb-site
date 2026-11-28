/* Formulaires : envoi direct au club en un clic (via FormSubmit) */
(function () {
  var CLUB = 'club@vitrolleshandball.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + CLUB;

  function note(form, text, ok) {
    var n = form.querySelector('.vhb-sent');
    if (!n) {
      n = document.createElement('p');
      n.className = 'vhb-sent';
      n.style.cssText = 'margin:0;font-weight:600';
      form.appendChild(n);
    }
    n.style.color = ok ? '#1C7C3A' : '#C8102E';
    n.textContent = text;
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest && ev.target.closest('form button');
    if (!btn) return;
    ev.preventDefault();
    if (btn.disabled) return;
    var form = btn.closest('form');
    var data = {};
    var objet = '';
    var email = '';
    var missing = false;
    form.querySelectorAll('label').forEach(function (lab) {
      var field = lab.querySelector('input, select, textarea');
      if (!field) return;
      var name = (lab.firstChild && lab.firstChild.nodeType === 3 ? lab.firstChild.textContent : lab.textContent).trim();
      var val = (field.value || '').trim();
      if (/^(Nom|E-mail)$/.test(name) && !val) { missing = true; field.style.borderColor = '#C8102E'; }
      else field.style.borderColor = '';
      if (name === 'Objet') objet = val;
      if (name === 'E-mail') email = val;
      if (val) data[name] = val;
    });
    if (missing) { note(form, 'Merci d’indiquer au moins votre nom et votre e-mail.', false); return; }
    var page = location.pathname.indexOf('partenaires') >= 0 ? 'Demande de partenariat' : (objet || 'Contact');
    data._subject = 'Site VHB – ' + page;
    data._template = 'table';
    data._captcha = 'false';
    data['Page'] = location.href;
    if (email) data._replyto = email;

    var label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Envoi en cours…';
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || String(res.j.success) === 'false') throw new Error('fail');
        form.querySelectorAll('input, textarea').forEach(function (f) { f.value = ''; });
        btn.textContent = 'Envoyé ✓';
        note(form, 'Merci ! Votre message a bien été envoyé au club. Nous vous répondons rapidement.', true);
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = label;
        note(form, 'L’envoi n’a pas fonctionné. Écrivez-nous à ' + CLUB + ' ou appelez le 07 81 74 51 53.', false);
      });
  });
})();
