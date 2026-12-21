/* Générateur de la maquette Swiss Cloisons Solutions.
   - écrit les pages décrites dans outils/pages/*.mjs (métiers, réalisations, entreprise) ;
   - remet le même en-tête, le même menu et le même pied de page dans les pages écrites à la main ;
   - reporte le numéro de version (?v=) partout ;
   - écrit assets/js/i18n-pages.js (version anglaise des textes passés par i()).
   Lancer : node outils/build.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const V = '20261221-1';
const SITE = 'https://swiss-cloisons-solutions-maquette.vercel.app';
const IMAGES = JSON.parse(fs.readFileSync(path.join(ROOT, 'outils/images.json'), 'utf8'));
const dict = {};

/* ---------- Textes : français dans la page, anglais dans le dictionnaire */
const fix = (s) => s
  .replace(/ ([:;?!»])/g, '&nbsp;$1')
  .replace(/« /g, '«&nbsp;')
  .replace(/(\d) (m²|%|ans|personnes|étapes|métiers)/g, '$1&nbsp;$2');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const key = (fr) => 'g' + crypto.createHash('sha1').update(fr).digest('hex').slice(0, 7);
/** à placer en fin de balise ouvrante : <p class="lead" ${i('Bonjour', 'Hello')}</p> */
export const i = (fr, en) => { const k = key(fr); dict[k] = en; return `data-i18n="${k}">${fix(fr)}`; };
/** texte seul dans un span */
export const s = (fr, en) => `<span ${i(fr, en)}</span>`;
export const alt = (fr, en) => { const k = key(fr); dict[k] = en; return `alt="${esc(fr)}" data-i18n-attr="alt:${k}"`; };
export const aria = (fr, en) => { const k = key(fr); dict[k] = en; return `aria-label="${esc(fr)}" data-i18n-attr="aria-label:${k}"`; };
export const setTitle = (page, en) => { dict['title.' + page] = en; };

/* ---------- Images */
export function img(slot, altFr, altEn, o = {}) {
  const v = IMAGES[slot];
  if (!v) throw new Error('Image inconnue : ' + slot);
  const [w, h] = v[v.length - 1];
  const src = `assets/img/${slot}-${v[0][0]}.webp`;
  const srcset = v.map(([W]) => `assets/img/${slot}-${W}.webp ${W}w`).join(', ');
  const a = altFr ? alt(altFr, altEn) : 'alt=""';
  return `<img src="${src}" srcset="${srcset}" sizes="${o.sizes || '(max-width: 860px) 100vw, 50vw'}" width="${w}" height="${h}" ${a}${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'}${o.cls ? ` class="${o.cls}"` : ''}>`;
}
/** photo en noir et blanc dont la couleur revient sous le curseur */
export function chroma(slot, altFr, altEn, o = {}) {
  const cap = o.cap ? `<figcaption ${i(o.cap[0], o.cap[1])}</figcaption>` : '';
  return `<figure class="media chroma ${o.cls || ''}" data-chroma data-lens${o.reveal === false ? '' : ' data-reveal'}${o.ratio ? ` style="aspect-ratio:${o.ratio}"` : ''}>${img(slot, altFr, altEn, o)}${cap}</figure>`;
}
export const arrow = '<svg class="arr" viewBox="0 0 18 10" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

/* ---------- Données communes */
export const TEL = '+41 22 559 44 22';
export const TEL_HREF = 'tel:+41225594422';
export const MAIL = 'kr@swiss-cloisons-solutions.com';
export const METIERS = [
  { id: 'cloisons', href: 'cloisons.html', fr: 'Cloisons', en: 'Partitions' },
  { id: 'plafonds', href: 'plafonds.html', fr: 'Faux plafonds', en: 'Suspended ceilings' },
  { id: 'planchers', href: 'planchers-sols.html', fr: 'Planchers et sols', en: 'Raised floors and flooring' },
  { id: 'platrerie', href: 'platrerie-peinture.html', fr: 'Plâtrerie et peinture', en: 'Plastering and painting' },
];
const MARK = '<svg class="mark" viewBox="-40 -40 1250 1530" aria-hidden="true"><path d="M135 1430H10V600L585 95l575 505v840L487 840V0"/></svg>';
const SOUND = '<button class="tool" type="button" data-sound aria-pressed="false"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span data-i18n="tool.son">Son</span></button>';
const LANG = '<button class="tool" type="button" data-lang aria-label="EN, English version">EN</button>';

/* ---------- En-tête, menu, pied de page */
export function header(page) {
  const home = page === 'accueil' ? '' : 'index.html';
  const isMetier = METIERS.some((m) => m.id === page);
  const cur = (p) => (p === page ? ' aria-current="page"' : '');
  return `<header class="hd" data-hd>
  <div class="hd__in">
    <a class="hd__logo" href="index.html" aria-label="Swiss Cloisons Solutions, accueil">
      ${MARK}
      <span class="hd__name"><b>Swiss Cloisons</b> <b>Solutions</b></span>
    </a>
    <nav class="hd__nav" aria-label="Navigation principale">
      <div class="hd__drop" data-drop>
        <button class="hd__dropbtn link-trace${isMetier ? ' is-active' : ''}" type="button" aria-expanded="false" aria-controls="sous-menu-metiers"><span data-i18n="nav.metiers">Métiers</span><svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
        <div class="hd__sub" id="sous-menu-metiers">
${METIERS.map((m, n) => `          <a href="${m.href}"${cur(m.id)}><span class="hd__subn">0${n + 1}</span><span ${i(m.fr, m.en)}</span></a>`).join('\n')}
          <a class="hd__suball" href="${home}#metiers"><span ${i('Vue d’ensemble des métiers', 'Overview of our trades')}</span></a>
        </div>
      </div>
      <a class="link-trace" href="realisations.html"${cur('realisations')} data-i18n="nav.reals">Réalisations</a>
      <a class="link-trace" href="entreprise.html"${cur('entreprise')} ${i('Entreprise', 'Company')}</a>
      <a class="link-trace" href="${home}#contact" data-i18n="nav.contact">Contact</a>
    </nav>
    <div class="hd__tools">
      <a class="hd__tel tnum tel-link" href="${TEL_HREF}">${TEL}</a>
      ${SOUND}
      ${LANG}
      ${page === 'devis' ? '' : '<a class="btn btn--sm" href="devis.html" data-magnetic><span data-i18n="cta.devis">Demander un devis</span></a>\n      '}<button class="tool hd__burger" type="button" aria-expanded="false" aria-controls="menu" data-burger><span data-i18n="tool.menu">Menu</span></button>
    </div>
  </div>
</header>`;
}

export function menu(page) {
  const home = page === 'accueil' ? '' : 'index.html';
  const cur = (p) => (p === page ? ' aria-current="page"' : '');
  return `<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <nav aria-label="Menu mobile">
    ${page === 'accueil' ? '' : `<a href="index.html" data-i18n="ft.accueil">Accueil</a>\n    `}<p class="menu__lab" data-i18n="nav.metiers">Métiers</p>
    <div class="menu__sub">
${METIERS.map((m) => `      <a href="${m.href}"${cur(m.id)} ${i(m.fr, m.en)}</a>`).join('\n')}
    </div>
    <a href="realisations.html"${cur('realisations')} data-i18n="nav.reals">Réalisations</a>
    <a href="entreprise.html"${cur('entreprise')} ${i('Entreprise', 'Company')}</a>
    <a href="${home}#contact" data-i18n="nav.contact">Contact</a>
    ${page === 'devis' ? '' : '<a href="devis.html" data-i18n="cta.devis">Demander un devis</a>'}
  </nav>
  <div class="menu__tools">
    ${SOUND}
    ${LANG}
    <button class="tool" type="button" data-calm aria-pressed="false" data-i18n="tool.calm">Réduire les animations</button>
  </div>
  <div class="menu__info"><a class="tnum tel-link" href="${TEL_HREF}">${TEL}</a><a class="tel-link" href="mailto:${MAIL}">${MAIL}</a></div>
</div>

`;
}

export function footer(page) {
  const home = page === 'accueil' ? '' : 'index.html';
  return `<footer class="ft on-dark" data-hd-theme="dark">
  <div class="wrap">
    <div class="ft__grid">
      <div>
        <img class="ft__logo" src="assets/img/logos/scs-logo-480.png" alt="Swiss Cloisons Solutions, aménagement intérieur" width="480" height="418" loading="lazy">
        <p class="ft__base" ${i('Cloisons, faux plafonds, planchers techniques, plâtrerie et peinture. Fourniture et pose par nos propres équipes, en Suisse romande.', 'Partitions, suspended ceilings, raised floors, plastering and painting. Supplied and installed by our own teams across French-speaking Switzerland.')}</p>
      </div>
      <div>
        <h2 data-i18n="nav.metiers">Métiers</h2>
        <ul>${METIERS.map((m) => `<li><a class="link-trace" href="${m.href}" ${i(m.fr, m.en)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h2 ${i('Entreprise', 'Company')}</h2>
        <ul><li><a class="link-trace" href="realisations.html" data-i18n="nav.reals">Réalisations</a></li><li><a class="link-trace" href="entreprise.html" ${i('Histoire et équipe', 'History and team')}</a></li><li><a class="link-trace" href="entreprise.html#engagements" ${i('Engagements', 'Commitments')}</a></li><li><a class="link-trace" href="entreprise.html#actualites" ${i('Actualités et recrutement', 'News and careers')}</a></li><li><a class="link-trace" href="${home}#methode" data-i18n="nav.methode">Méthode</a></li><li><a class="link-trace" href="devis.html" data-i18n="cta.devis">Demander un devis</a></li></ul>
      </div>
      <div>
        <h2 data-i18n="ft.contact">Contact</h2>
        <address>Route des Jeunes 25<br>1227 Carouge, Genève</address>
        <ul style="margin-top:12px"><li class="ft__sel tnum"><a class="tel-link" href="${TEL_HREF}">${TEL}</a></li><li class="ft__sel"><a class="tel-link" href="mailto:${MAIL}">${MAIL}</a></li><li><a class="link-trace" href="https://www.linkedin.com/company/swiss-cloisons-solutions/" rel="noopener" target="_blank">LinkedIn</a></li><li><a class="link-trace" href="mentions-legales.html" data-i18n="ft.legal">Mentions légales et confidentialité</a></li></ul>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:18px"><button class="tool" type="button" data-calm aria-pressed="false" data-i18n="tool.calm">Réduire les animations</button>${LANG}</div>
      </div>
    </div>
    <div class="ft__bas"><span>© 2026 Swiss Cloisons Solutions</span><span data-i18n="ft.demo">Maquette de démonstration · contenus à valider par le client</span></div>
  </div>
</footer>`;
}

export const dock = () => `<div class="dock" data-dock>
  <a class="btn btn--ghost dock__tel" href="${TEL_HREF}"><span><span data-i18n="dock.appeler">Appeler</span><small class="tnum">${TEL}</small></span></a>
  <a class="btn" href="devis.html"><span data-i18n="cta.devis">Demander un devis</span></a>
</div>`;

/** bandeau d'appel en fin de page */
export const appel = (titreFr, titreEn, lien = 'devis.html') => `<section class="appel on-dark" id="contact" data-hd-theme="dark" aria-labelledby="appel-titre">
  <div class="appel__bois" aria-hidden="true"></div>
  <div class="wrap appel__in">
    <p class="eyebrow" data-i18n="cta.eyebrow">Contact</p>
    <h2 class="appel__titre" id="appel-titre" data-split ${i(titreFr, titreEn)}</h2>
    <div class="appel__row">
      <p class="lead" ${i('Décrivez votre projet en cinq étapes, ou appelez-nous : nous revenons vers vous dans les plus brefs délais.', 'Describe your project in five steps, or call us: we will get back to you as soon as possible.')}</p>
      <a class="btn btn--clair" href="${lien}" data-magnetic><span data-i18n="cta.devis">Demander un devis</span>${arrow}</a>
    </div>
    <div class="cta__contact"><a class="tnum tel-link" href="${TEL_HREF}">${TEL}</a><a class="tel-link" href="mailto:${MAIL}">${MAIL}</a></div>
  </div>
</section>`;

/* ---------- Page complète */
export function page({ id, file, title, titleEn, desc, body, share = 'assets/img/partage.jpg', preload = '' }) {
  setTitle(id, titleEn);
  const url = file === 'index.html' ? '/' : '/' + file.replace('.html', '');
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F5F0E7">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/instrument-sans-var.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="assets/css/site.css?v=${V}">
<script>(function(){var d=document.documentElement;d.classList.add('js');var c=false,l='fr';try{c=localStorage.getItem('scs-calm')==='1';l=localStorage.getItem('scs-lang')||'fr'}catch(e){}if(c||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('calm');if(l==='en'){d.lang='en';d.classList.add('lang-en')}})();</script>
</head>
<body data-page="${id}">
<a class="skip" href="#contenu" data-i18n="skip">Aller au contenu</a>
<div class="sweep" aria-hidden="true"></div>
<div class="cursor" aria-hidden="true"><span data-i18n="cursor">Voir</span></div>

${header(id)}

${menu(id)}<main id="contenu">
${body}
</main>

${footer(id)}

${dock()}

<script src="assets/js/vendor/gsap.min.js"></script>
<script src="assets/js/vendor/ScrollTrigger.min.js"></script>
<script src="assets/js/vendor/SplitText.min.js"></script>
<script src="assets/js/vendor/lenis.js"></script>
<script src="assets/js/i18n.js?v=${V}"></script>
<script src="assets/js/i18n-pages.js?v=${V}"></script>
<script src="assets/js/sound.js?v=${V}"></script>
<script src="assets/js/core.js?v=${V}"></script>
<script src="assets/js/fx.js?v=${V}"></script>
</body>
</html>
`;
}

/* ---------- Exécution */
async function main() {
  const dir = path.join(ROOT, 'outils/pages');
  const mods = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
  let n = 0;
  for (const f of mods) {
    const m = await import(path.join(dir, f));
    for (const p of m.default()) { fs.writeFileSync(path.join(ROOT, p.file), page(p)); n++; }
  }
  /* pages écrites à la main : parties communes et version */
  const hand = { 'index.html': 'accueil', 'devis.html': 'devis', 'realisation-axa.html': 'axa', 'mentions-legales.html': 'mentions' };
  for (const [file, id] of Object.entries(hand)) {
    let h = fs.readFileSync(path.join(ROOT, file), 'utf8');
    h = h.replace(/<header class="hd"[\s\S]*?<\/header>/, () => header(id));
    h = h.replace(/<div class="menu" id="menu"[\s\S]*?(?=<main)/, () => menu(id));
    h = h.replace(/<footer class="ft[\s\S]*?<\/footer>/, () => footer(id));
    h = h.replace(/\n<script src="assets\/js\/(i18n-pages|fx)\.js[^>]*><\/script>/g, '');
    h = h.replace(/(<script src="assets\/js\/i18n\.js[^>]*><\/script>)/, `$1\n<script src="assets/js/i18n-pages.js?v=${V}"></script>`);
    h = h.replace(/(<script src="assets\/js\/core\.js[^>]*><\/script>)/, `$1\n<script src="assets/js/fx.js?v=${V}"></script>`);
    h = h.replace(/\?v=[0-9]{8}-[0-9]+/g, '?v=' + V);
    fs.writeFileSync(path.join(ROOT, file), h);
  }
  const f404 = path.join(ROOT, '404.html');
  fs.writeFileSync(f404, fs.readFileSync(f404, 'utf8').replace(/\?v=[0-9]{8}-[0-9]+/g, '?v=' + V));
  const out = '/* Fichier généré par outils/build.mjs : version anglaise des pages générées et des parties communes. Ne pas modifier à la main. */\n'
    + 'window.SCS_I18N = window.SCS_I18N || { en: {} };\nObject.assign(window.SCS_I18N.en, ' + JSON.stringify(dict, null, 1) + ');\n';
  fs.writeFileSync(path.join(ROOT, 'assets/js/i18n-pages.js'), out);
  console.log(`${n} pages générées, ${Object.keys(hand).length} pages mises à jour, ${Object.keys(dict).length} textes anglais.`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main();
