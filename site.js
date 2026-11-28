/* Navigation : retour en haut et à l'accueil quand on revient sur le site */
(function () {
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var home = location.pathname === '/' || location.pathname === '/index' || location.pathname === '/index.html';
  var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  if (nav.type === 'reload' && !home) { location.replace('/'); return; }
  window.scrollTo(0, 0);
  window.addEventListener('load', function () { if (!location.hash) window.scrollTo(0, 0); });
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 10 * 60 * 1000) location.replace('/');
  });
})();
/* Petit moteur qui fait tourner la logique des pages de la maquette avec Vue 3 */
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(patch) { Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch); }
  forceUpdate() {}
}

function wireLogic(LogicClass, props) {
  const logic = new LogicClass(props || {});
  const st = Vue.reactive(Object.assign({}, logic.state || {}));
  Object.defineProperty(logic, 'state', { get: () => st, set: (v) => Object.assign(st, v) });
  if (props) Object.defineProperty(logic, 'props', { get: () => props });
  const V = Vue.computed(() => logic.renderVals());
  return { V };
}

function makeComp(LogicClass, propNames, template) {
  return {
    props: propNames,
    template: template,
    setup(props) { return wireLogic(LogicClass, props); }
  };
}

function mountPage(PageLogic) {
  const app = Vue.createApp({
    template: '#tpl',
    setup() { return wireLogic(PageLogic, {}); },
    mounted() {
      if (location.hash) {
        const el = document.querySelector(location.hash);
        if (el) el.scrollIntoView();
      }
    }
  });
  window.VHB_REGISTER(app);
  app.mount('#app');
}

const HeaderLogic = (function(){

class Component extends DCLogic {
renderVals() {
const a = this.props.active ?? 'accueil';
const L = [['club','Le club','/club'],['equipes','Équipes','/equipes'],['matchs','Matchs','/matchs'],['actus','Actus','/actus'],['staff','Staff','/staff'],['partenaires','Partenaires','/partenaires'],['contact','Contact','/contact']];
const o = !!(this.state && this.state.open);
return { hdCls: o ? 'hd-open' : '', exp: String(o), burgerLabel: o ? 'Fermer le menu' : 'Ouvrir le menu', burgerPath: o ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16', toggle: () => this.setState({ open: !o }), links: L.map(([id,label,href]) => ({ label, href, color: id === a ? '#E2B33A' : '#fff', line: id === a ? '#E2B33A' : 'transparent' })) };
}
}

return Component;
})();

const FooterLogic = (function(){

class Component extends DCLogic {
renderVals() { return {}; }
}

return Component;
})();

window.VHB_REGISTER = function(app){
app.component("vhb-header", makeComp(HeaderLogic, ["active"], "<header :class=\"V.hdCls\" style=\"background: #0B0A0C; color: #fff; border-bottom: 4px solid #E2B33A; font-family: Inter, sans-serif; position: sticky; top: 0; z-index: 10\">\n<div class=\"hd-wrap\" style=\"max-width: 1240px; margin: 0 auto; padding: 12px 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px\">\n<a href=\"/\" class=\"logo hd-logo\" style=\"display: flex; align-items: center; gap: 14px; color: #fff; text-decoration: none\">\n<img src=\"/img/aaac56eb54b329d6da2da2156a085599.png\" alt=\"Logo Vitrolles Handball\" style=\"width: 60px; height: 60px\">\n<div style=\"font-family: 'Barlow Condensed', sans-serif; font-weight: 800; font-size: 24px; text-transform: uppercase; line-height: 1\">Vitrolles<br><span style=\"color: #E2B33A\">Handball</span></div>\n</a>\n<button type=\"button\" class=\"hd-burger\" @click=\"V.toggle\" :aria-expanded=\"V.exp\" :aria-label=\"V.burgerLabel\" style=\"display: none; align-items: center; justify-content: center; width: 48px; height: 48px; background: transparent; border: 2px solid #E2B33A; border-radius: 12px; color: #fff; cursor: pointer\"><svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path :d=\"V.burgerPath\"></path></svg></button>\n<nav class=\"hd-nav\" aria-label=\"Navigation principale\" style=\"display: flex; flex-wrap: wrap; gap: 2px\">\n<template v-for=\"(l, $index) in V.links\">\n<a :href=\"l.href\" class=\"nav\" :style=\"'color: '+(l.color)+'; text-decoration: none; padding: 12px 14px; font-weight: 600; border-bottom: 3px solid '+(l.line)\">{{ l.label }}</a>\n</template>\n</nav>\n<a href=\"/contact\" class=\"btn hd-cta\" style=\"background: #C8102E; color: #fff; text-decoration: none; padding: 12px 22px; border-radius: 999px; font-weight: 700\">S'inscrire</a>\n</div>\n</header>"));
app.component("vhb-footer", makeComp(FooterLogic, [], "<footer style=\"background: #0B0A0C; color: #C9CED6; border-top: 4px solid #E2B33A; font-family: Inter, sans-serif\">\n<div style=\"max-width: 1240px; margin: 0 auto; padding: 48px 24px 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 32px; font-size: 15px\">\n<div>\n<img src=\"/img/aaac56eb54b329d6da2da2156a085599.png\" alt=\"Logo Vitrolles Handball\" style=\"width: 80px; height: 80px\">\n<p style=\"margin: 12px 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 22px; font-weight: 700; text-transform: uppercase; color: #E2B33A\">Vivre Hand'Semble !</p>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 8px\">\n<div style=\"color: #fff; font-weight: 700; margin-bottom: 4px\">Le site</div>\n<a href=\"/club\" style=\"color: #C9CED6\">Le club</a><a href=\"/equipes\" style=\"color: #C9CED6\">\u00c9quipes</a><a href=\"/matchs\" style=\"color: #C9CED6\">Matchs</a><a href=\"/actus\" style=\"color: #C9CED6\">Actualit\u00e9s</a><a href=\"/staff\" style=\"color: #C9CED6\">Staff</a><a href=\"/partenaires\" style=\"color: #C9CED6\">Partenaires</a>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 8px\">\n<div style=\"color: #fff; font-weight: 700; margin-bottom: 4px\">Contact</div>\n<a href=\"https://share.google/Ff8A8F1Y7yV0y3AJE\" style=\"color: #C9CED6; display: inline-flex; align-items: flex-start; gap: 10px\"><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#E2B33A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"flex-shrink: 0\"><path d=\"M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z\"></path><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"></circle></svg><span>Gymnase Maurice Piot<br>344 Av. Rhin Danube, 13127 Vitrolles</span></a>\n<a href=\"tel:+33781745153\" style=\"color: #C9CED6; display: inline-flex; align-items: center; gap: 10px\"><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#E2B33A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"flex-shrink: 0\"><path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z\"></path></svg>07 81 74 51 53</a>\n<a href=\"mailto:club@vitrolleshandball.com\" style=\"color: #C9CED6; display: inline-flex; align-items: center; gap: 10px; overflow-wrap: anywhere\"><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#E2B33A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"flex-shrink: 0\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path></svg>club@vitrolleshandball.com</a>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 8px\">\n<div style=\"color: #fff; font-weight: 700; margin-bottom: 4px\">Suivez-nous</div>\n<a href=\"https://www.instagram.com/vitrolleshandball/\" style=\"color: #C9CED6; display: inline-flex; align-items: center; gap: 10px\"><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#E2B33A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"0.6\" fill=\"#E2B33A\"></circle></svg>Instagram</a><a href=\"https://www.facebook.com/VitrollesHandball/\" style=\"color: #C9CED6; display: inline-flex; align-items: center; gap: 10px\"><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#E2B33A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><path d=\"M15 8h-1.5A2.5 2.5 0 0 0 11 10.5V21\"></path><path d=\"M8.5 13h6\"></path></svg>Facebook</a>\n</div>\n</div>\n<div style=\"max-width: 1240px; margin: 0 auto; padding: 20px 24px 32px; border-top: 1px solid #2A292D; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 13px\">\n<span>\u00a9 2026 Vitrolles Handball Jeunes</span>\n<a href=\"#\" style=\"color: #C9CED6\">Mentions l\u00e9gales</a>\n</div>\n</footer>"));
};
