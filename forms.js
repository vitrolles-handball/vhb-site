/* Formulaires : ouvre la messagerie du visiteur avec un e-mail pré-rempli pour le club */
(function () {
  var CLUB = 'club@vitrolleshandball.com';
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest && ev.target.closest('form button');
    if (!btn) return;
    ev.preventDefault();
    var form = btn.closest('form');
    var lines = [];
    var objet = '';
    var missing = false;
    form.querySelectorAll('label').forEach(function (lab) {
      var field = lab.querySelector('input, select, textarea');
      if (!field) return;
      var name = (lab.firstChild && lab.firstChild.nodeType === 3 ? lab.firstChild.textContent : lab.textContent).trim();
      var val = (field.value || '').trim();
      if (/^(Nom|E-mail)$/.test(name) && !val) { missing = true; field.style.borderColor = '#C8102E'; }
      else field.style.borderColor = '';
      if (name === 'Objet') objet = val;
      if (val) lines.push(name + ' : ' + val);
    });
    if (missing) { alert('Merci d’indiquer au moins votre nom et votre e-mail.'); return; }
    var page = location.pathname.indexOf('partenaires') >= 0 ? 'Demande de partenariat' : (objet || 'Contact');
    var subject = 'Site VHB – ' + page;
    var body = lines.join('\n') + '\n\n(Message envoyé depuis le site vitrolleshandball.com)';
    window.location.href = 'mailto:' + CLUB + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var note = form.querySelector('.vhb-sent');
    if (!note) {
      note = document.createElement('p');
      note.className = 'vhb-sent';
      note.style.cssText = 'margin:0;font-weight:600;color:#1C7C3A';
      form.appendChild(note);
    }
    note.textContent = 'Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne s’ouvre, écrivez-nous à ' + CLUB + ' ou appelez le 07 81 74 51 53.';
  });
})();
