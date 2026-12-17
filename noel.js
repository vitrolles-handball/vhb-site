/* Mode Noël du site VHB : actif automatiquement du 1er décembre au 6 janvier.
   Tout est ici : retirer ce fichier (ou la balise <script>) suffit à revenir au site normal. */
(function () {
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  var force = /[?&]noel=1/.test(location.search);
  if (!force && !(m === 11 || (m === 0 && j <= 6))) return;
  window.VHB_NOEL = true;
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = [
    '.noel-bandeau{position:relative;z-index:9;background:linear-gradient(90deg,#9E0B23,#C8102E 50%,#9E0B23);color:#fff;font-family:Inter,sans-serif;font-weight:600;font-size:14px;text-align:center;padding:9px 44px;letter-spacing:.2px;overflow:hidden}',
    '.noel-bandeau b{color:#F4D27A;font-family:"Barlow Condensed",sans-serif;font-size:19px;letter-spacing:1px;text-transform:uppercase;font-weight:800;margin-left:4px}',
    '.noel-bandeau .fl{position:absolute;top:50%;transform:translateY(-50%);font-size:18px;color:#F4D27A;opacity:.9}',
    '.noel-bandeau .fl.g{left:16px}.noel-bandeau .fl.d{right:16px}',
    '#app header{border-bottom-color:transparent !important}',
    '.noel-guirlande{position:absolute;left:0;right:0;bottom:-28px;height:34px;pointer-events:none;overflow:hidden}',
    '.noel-guirlande svg{display:block;width:100%;height:34px}',
    '@keyframes noelBrille{0%,100%{opacity:1}50%{opacity:.78}}',
    '@keyframes noelHalo{0%,100%{opacity:.7}50%{opacity:.3}}',
    '.noel-ampoule .v{animation:noelBrille ease-in-out infinite;animation-duration:inherit;animation-delay:inherit}',
    '.noel-ampoule .h{filter:blur(5px);animation:noelHalo ease-in-out infinite;animation-duration:inherit;animation-delay:inherit}',
    '.hd-logo{position:relative}',
    '.noel-bonnet{position:absolute;left:33px;top:-18px;width:38px;height:33px;transform:rotate(30deg);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}',
    '.noel-neige{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10000}',
    
    '@media (max-width:760px){.hd-logo{gap:22px !important}.noel-bonnet{width:32px;height:28px;left:34px;top:-14px}}',
    '@media (max-width:600px){.noel-bandeau{font-size:12.5px;padding:8px 36px}.noel-bandeau b{display:block;margin:2px 0 0}}',
    '@media (prefers-reduced-motion:reduce){.noel-ampoule .v,.noel-ampoule .h{animation:none}}'
  ].join('\n');

  function guirlande() {
    var cols = ['#FFC93C', '#FF3B52', '#F4F7FF', '#34D873', '#4DB2FF'];
    var sp = 64, n = 40, s = '<svg width="100%" height="34" aria-hidden="true"><defs><pattern id="noelFil" width="' + sp + '" height="34" patternUnits="userSpaceOnUse">';
    s += '<path d="M0 2 Q ' + sp / 2 + ' 22 ' + sp + ' 2" fill="none" stroke="#1d3a26" stroke-width="2.2"/></pattern></defs><rect width="100%" height="34" fill="url(#noelFil)"/>';
    for (var i = 0; i < n; i++) {
      var x = sp / 2 + i * sp, c = cols[i % 5], rot = (i % 2 ? 6 : -6);
      var dur = (1.8 + ((i * 7) % 10) / 6).toFixed(2), del = (-((i * 13) % 17) / 7).toFixed(2);
      s += '<g class="noel-ampoule" transform="rotate(' + rot + ' ' + x + ' 12)" style="animation-duration:' + dur + 's;animation-delay:' + del + 's">'
        + '<circle class="h" cx="' + x + '" cy="20" r="12" fill="' + c + '"/>'
        + '<rect x="' + (x - 3) + '" y="10" width="6" height="5" rx="1.2" fill="#2b4a33"/>'
        + '<path class="v" d="M' + (x - 4.6) + ' 16 C' + (x - 6.5) + ' 21 ' + (x - 3.5) + ' 28 ' + x + ' 28.5 C' + (x + 3.5) + ' 28 ' + (x + 6.5) + ' 21 ' + (x + 4.6) + ' 16 Z" fill="' + c + '"/>'
        + '<ellipse cx="' + (x - 1.8) + '" cy="19.5" rx="1.2" ry="2.6" fill="#fff" opacity=".75"/></g>';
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
        ctx.globalAlpha = f.a; ctx.fillStyle = '#fff';
        ctx.fill();
      }
      requestAnimationFrame(boucle);
    })();
  }

  /* Animation d'entrée de Noël (page d'accueil) : traîneau, cadeau lancé, poussière dorée */
  function intro() {
(function(){var nx=document.querySelector('.nx');if(!nx)return;var cv=nx.querySelector('.dust'),c=cv.getContext('2d'),sl=nx.querySelector('.sl'),gf=nx.querySelector('.gf'),lg=nx.querySelector('.lgw'),r=Math.min(devicePixelRatio||1,2),W,H,P=[],t0=performance.now(),boom=false,MAX=220;
function sz(){W=nx.clientWidth;H=nx.clientHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0)}sz();addEventListener('resize',sz);
function spr(rgb){var s=document.createElement('canvas');s.width=s.height=32;var x=s.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba('+rgb+',.9)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(0,0,32,32);return s}
var S=[spr('255,214,110'),spr('255,240,200'),spr('255,190,80')];
function add(x,y,vx,vy,n,s){for(var i=0;i<n&&P.length<MAX;i++)P.push({x:x,y:y,vx:vx+(Math.random()-.5)*1.6,vy:vy+(Math.random()-.5)*1.6,l:1,d:.018+Math.random()*.025,s:(s||9)*(.5+Math.random()),k:S[i%3]})}
var last=t0,thrown=false,hg=nx.querySelector('.hg');
function toss(){var b=nx.getBoundingClientRect(),h=hg.getBoundingClientRect(),L=nx.querySelector('.lgw>.lg').getBoundingClientRect(),w=gf.offsetWidth,hh=gf.offsetHeight;
var sx=h.left-b.left+h.width/2,sy=h.top-b.top+h.height/2,tx=L.left-b.left+L.width/2,ty=L.top-b.top+L.height/2-12*(L.height/150),arc=Math.max(50,(ty-sy)*.35),k=[],s0=h.width/w;
hg.style.visibility='hidden';
for(var i=0;i<=16;i++){var u=i/16,x=sx+(tx-sx)*(1-Math.pow(1-u,1.4)),y=sy+(ty-sy)*u*u-arc*4*u*(1-u)*(1-u*.4),s=s0+(1-s0)*Math.min(1,u*1.3),r=-560*(1-u);k.push({transform:'translate('+(x-w/2)+'px,'+(y-hh/2)+'px) rotate('+r+'deg) scale('+s+')',opacity:1})}
var e='translate('+(tx-w/2)+'px,'+(ty-hh/2)+'px) ';
gf.animate(k,{duration:780,easing:'linear',fill:'forwards'}).onfinish=function(){gf.animate([{transform:e+'scale(1.22,.78)',opacity:1},{transform:e+'scale(.92,1.08)',opacity:1,offset:.5},{transform:e+'scale(1)',opacity:1}],{duration:260,easing:'ease-out',fill:'forwards'})}}
(function f(now){var t=(now-t0)/1000;if(t>6.17){cv.remove();return}var dt=Math.min((now-last)/16.7,3);last=now;var b=nx.getBoundingClientRect();
if(t<3.38){var q=sl.getBoundingClientRect();add(q.left-b.left+q.width*.05,q.top-b.top+q.height*.86,-1.4,.4,Math.round(3*dt))}
if(t>=1.625&&!thrown){thrown=true;toss()}
if(t>1.66&&t<2.41){var g=gf.getBoundingClientRect();add(g.left-b.left+g.width/2,g.top-b.top+g.height*.3,0,-.8,2,7)}
if(t>2.70&&!boom){boom=true;var L=lg.getBoundingClientRect(),x=L.left-b.left+L.width/2,y=L.top-b.top+L.height/2;P.length=Math.min(P.length,120);for(var i=0;i<80;i++){var a=Math.random()*6.283,v=2+Math.random()*5;add(x,y,Math.cos(a)*v,Math.sin(a)*v,1,14)}}
c.clearRect(0,0,W,H);
for(var i=P.length-1;i>=0;i--){var p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy=p.vy*.97+.03*dt;p.l-=p.d*dt;if(p.l<=0){P.splice(i,1);continue}
var z=p.s*p.l+2;c.globalAlpha=p.l;c.drawImage(p.k,p.x-z/2,p.y-z/2,z,z)}
c.globalAlpha=1;requestAnimationFrame(f)})(t0);})();

  }

  function go() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var essais = 0;
    (function attendre() { if (!habiller() && essais++ < 50) setTimeout(attendre, 100); else if (!calme) intro(); })();
    neige();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
