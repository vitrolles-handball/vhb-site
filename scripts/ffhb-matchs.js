// Lit les matchs du Vitrolles Handball sur ffhandball.fr (site de la Fédération).
// À exécuter avec javascript_tool dans un onglet ouvert sur https://www.ffhandball.fr/competitions/
// Le travail prend 1 à 3 minutes : le script lance la lecture en arrière-plan et range le résultat
// dans window.VHB_FFHB (null pendant la lecture). Relance ensuite javascript_tool avec
// « JSON.stringify(window.VHB_FFHB) » toutes les 20 secondes jusqu'à obtenir un résultat.
// Renvoie { saison, recherches, matchs: [{ date, competition, poule, dom, ext, scoreDom, scoreExt, vitrollesDom, equipeVitrolles }] }
// couvrant JOURS jours avant et après aujourd'hui.
window.VHB_FFHB = null;
(async () => {
  const JOURS = 16;
  const RECHERCHES = ['pre nationale masculin', 'excellence territorial masculin', 'coupe de france regionale masculine',
    'U18 masculins', 'U17 masculins', 'U15 masculins', 'U15 feminins', 'U13 masculins', 'U11 masculins', 'U11 mixtes'];
  const STRUCTURES = /BOUCHES DU RHONE|LIGUE REGION SUD|PROVENCE/i;
  // La Coupe de France est gérée par la Fédération, pas par la Ligue : on ne garde que la régionale masculine.
  const estCoupe = (c) => c.type === 'COUPE_DE_FRANCE' && /REGIONALE MASCULINE/i.test(c.libelle || '');
  const dec = (h) => h.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&');
  const get = async (u) => { const r = await fetch(u); return r.ok ? dec(await r.text()) : ''; };
  const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const accueil = await get('/competitions/');
  const saison = (accueil.match(/saison-\d{4}-\d{4}-\d+/) || [])[0];
  const now = new Date(), min = new Date(now - JOURS * 864e5), max = new Date(+now + JOURS * 864e5);
  const comps = new Map();
  for (const q of RECHERCHES) {
    const h = await get(`/competitions/${saison}/recherche/?type=competition&q=${encodeURIComponent(q)}`);
    const m = h.match(/"results":(\[.*?\])\s*,\s*"/s);
    let res = []; try { res = JSON.parse(m[1]); } catch (e) {}
    for (const c of res) if (STRUCTURES.test(c.structure_libelle || '') || estCoupe(c)) comps.set(c.id, c);
  }
  const matchs = [], vus = new Set();
  for (const c of comps.values()) {
    const type = c.type === 'COUPE_DE_FRANCE' ? 'coupe-de-france' : c.type === 'REGIONAL' ? 'regional' : c.type === 'DEPARTEMENTAL' ? 'departemental' : 'national';
    const types = [type, 'coupe-de-france', 'regional', 'departemental', 'national'];
    let base = '', h = '';
    for (const t of [...new Set(types)]) { base = `/competitions/${saison}/${t}/${slug(c.libelle)}-${c.id}/`; h = await get(base); if (h) break; }
    if (!h) continue;
    const poules = [...new Set((h.match(/"ext_pouleId":"?(\d+)/g) || []).map(x => x.match(/\d+/)[0]))];
    for (const p of poules) {
      const ph = await get(`${base}poule-${p}/`);
      if (!/VITROLLES/i.test(ph)) continue;
      const jm = ph.match(/"journees":"(.*?)","/);
      let journees = []; try { journees = JSON.parse(JSON.parse('"' + jm[1] + '"')); } catch (e) {}
      const utiles = journees.filter(j => new Date(j.date_fin + 'T23:59') >= min && new Date(j.date_debut) <= max);
      for (const j of utiles) {
        const jh = await get(`${base}poule-${p}/journee-${j.journee_numero}/`);
        const rm = jh.match(/"rencontres":(\[.*?\])\}/s);
        let rs = []; try { rs = JSON.parse(rm[1]); } catch (e) {}
        for (const r of rs) {
          const a = r.equipe1Libelle || '', b = r.equipe2Libelle || '';
          if (!/VITROLLES/i.test(a + b) || vus.has(r.id)) continue;
          vus.add(r.id);
          const vd = /VITROLLES/i.test(a);
          matchs.push({ date: r.date, competition: c.libelle, structure: c.structure_libelle, poule: p,
            dom: a, ext: b, scoreDom: r.equipe1Score, scoreExt: r.equipe2Score,
            vitrollesDom: vd, equipeVitrolles: vd ? a : b });
        }
      }
    }
  }
  matchs.sort((x, y) => (x.date || '').localeCompare(y.date || ''));
  window.VHB_FFHB = { saison, competitions: [...comps.values()].map(c => c.libelle + ' (' + c.structure_libelle + ')'), matchs };
})().catch(e => { window.VHB_FFHB = { erreur: String(e) }; });
'lecture lancée'
