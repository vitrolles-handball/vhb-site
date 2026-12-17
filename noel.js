/* Mode Noël du site VHB : actif automatiquement du 1er décembre au 6 janvier.
   Tout est ici : retirer ce fichier (ou la balise <script>) suffit à revenir au site normal. */
(function () {
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  var force = /[?&]noel=1/.test(location.search);
  if (!force && !(m === 11 || (m === 0 && j <= 6))) return;
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = [
    '.noel-bandeau{position:relative;z-index:11;background:linear-gradient(90deg,#9E0B23,#C8102E 50%,#9E0B23);color:#fff;font-family:Inter,sans-serif;font-weight:600;font-size:14px;text-align:center;padding:9px 44px;letter-spacing:.2px;overflow:hidden}',
    '.noel-bandeau b{color:#F4D27A;font-family:"Barlow Condensed",sans-serif;font-size:19px;letter-spacing:1px;text-transform:uppercase;font-weight:800;margin-left:4px}',
    '.noel-bandeau .fl{position:absolute;top:50%;transform:translateY(-50%);font-size:18px;color:#F4D27A;opacity:.9}',
    '.noel-bandeau .fl.g{left:16px}.noel-bandeau .fl.d{right:16px}',
    '#app header{border-bottom-color:transparent !important}',
    '.noel-guirlande{position:absolute;left:0;right:0;bottom:-16px;height:22px;pointer-events:none;overflow:hidden}',
    '.noel-guirlande svg{display:block;width:100%;height:22px}',
    '@keyframes noelBrille{0%,100%{opacity:1;filter:drop-shadow(0 0 4px currentColor)}50%{opacity:.35;filter:none}}',
    '.noel-ampoule{animation:noelBrille 1.6s ease-in-out infinite}',
    '.hd-logo{position:relative}',
    '.noel-bonnet{position:absolute;left:14px;top:-13px;width:42px;height:36px;transform:rotate(16deg);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}',
    '.noel-neige{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10000}',
    
    '@media (max-width:600px){.noel-bandeau{font-size:12.5px;padding:8px 36px}.noel-bandeau b{display:block;margin:2px 0 0}}',
    '@media (prefers-reduced-motion:reduce){.noel-ampoule{animation:none}}'
  ].join('\n');

  function guirlande() {
    var cols = ['#E2B33A', '#C8102E', '#FFFFFF', '#1F8A4C'];
    var s = '<svg width="100%" height="22" aria-hidden="true"><defs><pattern id="noelFil" width="240" height="22" patternUnits="userSpaceOnUse">';
    s += '<path d="M0 3 Q 30 14 60 3 T 120 3 T 180 3 T 240 3" fill="none" stroke="#3A383E" stroke-width="2"/></pattern></defs><rect width="100%" height="22" fill="url(#noelFil)"/>';
    for (var i = 0; i < 48; i++) {
      var x = 30 + i * 60, c = cols[i % 4];
      s += '<g class="noel-ampoule" style="color:' + c + ';animation-delay:' + ((i % 5) * .3) + 's"><rect x="' + (x - 2.5) + '" y="7" width="5" height="4" fill="#666"/><ellipse cx="' + x + '" cy="15" rx="4.5" ry="6" fill="' + c + '"/></g>';
    }
    return s + '</svg>';
  }

  var bonnet = '<svg class="noel-bonnet" viewBox="0 0 46 40" aria-hidden="true"><path d="M4 30 C 10 10, 26 2, 40 8 C 34 12, 32 20, 34 30 Z" fill="#C8102E"/><path d="M40 8 C 44 9, 45 13, 43 16" fill="none" stroke="#C8102E" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="18" r="4.5" fill="#fff"/><rect x="1" y="27" width="37" height="9" rx="4.5" fill="#fff"/></svg>';

  function habiller() {
    var app = document.getElementById('app');
    var hd = app && app.querySelector('header');
    if (!hd) return false;
    if (!document.querySelector('.noel-bandeau')) {
      var b = document.createElement('div');
      b.className = 'noel-bandeau';
      b.innerHTML = '<span class="fl g" aria-hidden="true">❄</span>Le Vitrolles Handball vous souhaite de <b>joyeuses fêtes de fin d\'année</b><span class="fl d" aria-hidden="true">❄</span>';
      hd.parentNode.insertBefore(b, hd);
    }
    if (!hd.querySelector('.noel-guirlande')) {
      var g = document.createElement('div');
      g.className = 'noel-guirlande';
      g.innerHTML = guirlande();
      hd.appendChild(g);
    }
    var k = app.querySelector('.hero-pad .fade');
    if (k && k.textContent.trim() === 'Depuis 1975') k.textContent = '❄ Joyeuses fêtes · Depuis 1975';
    var logo = hd.querySelector('.hd-logo');
    if (logo && !logo.querySelector('.noel-bonnet')) logo.insertAdjacentHTML('beforeend', bonnet);
    return true;
  }

  function neige() {
    if (calme) return;
    var cv = document.createElement('canvas');
    cv.className = 'noel-neige';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W, H, r = Math.min(window.devicePixelRatio || 1, 2), fl = [];
    function taille() { W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
    taille(); addEventListener('resize', taille);
    var n = W < 700 ? 35 : 70;
    for (var i = 0; i < n; i++) fl.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, v: .4 + Math.random() * 1.1, o: Math.random() * 6.28, a: .5 + Math.random() * .5 });
    (function boucle() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < fl.length; i++) {
        var f = fl[i];
        f.y += f.v; f.o += .01; f.x += Math.sin(f.o) * .4;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
        ctx.shadowColor = 'rgba(120,130,150,.6)'; ctx.shadowBlur = 2;
        ctx.fill();
      }
      requestAnimationFrame(boucle);
    })();
  }

  function go() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var essais = 0;
    (function attendre() { if (!habiller() && essais++ < 50) setTimeout(attendre, 100); })();
    neige();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
