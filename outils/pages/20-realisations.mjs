/* Portfolio : les huit projets du site actuel, les références et les avis de la brochure 2025. */
import { i, s, chroma, img, arrow, appel } from '../build.mjs';

const TODO_LIEU = `<span class="todo" data-i18n="todo.lieu">lieu · année à compléter</span>`;
const PROJETS = [
  { id: 'axa', nom: 'AXA', lieu: 'Genève · 2024', mandat: 'crea', fiche: 'realisation-axa.html', img: 'projets/axa',
    alt: ['Couloir bordé de cloisons vitrées, plateau AXA', 'Corridor lined with glazed partitions, AXA floor'],
    txt: ['Rénovation d’un plateau : salles de réunion, bureaux individuels et espaces de confidentialité (meeting box).', 'Refurbishment of a floor: meeting rooms, individual offices and privacy spaces (meeting boxes).'],
    tags: [['Cloisons vitrées', 'Glazed partitions'], ['Cloisons mobiles', 'Movable walls'], ['Plancher technique', 'Raised floor']] },
  { id: 'tech-building', nom: 'Tech Building', lieu: 'Genève · 2024', mandat: 'crea', img: 'projets/tech-building',
    alt: ['Salle de réunion avec mur acoustique vert, Tech Building', 'Meeting room with a green acoustic wall, Tech Building'],
    txt: ['Rénovation de bureaux : un WC et deux salles de réunion, plafond technique acoustique à profil noir, panneaux acoustiques verts en PET recyclé à 60 %.', 'Office refurbishment: a WC and two meeting rooms, acoustic service ceiling with black profiles, green acoustic panels in 60% recycled PET.'],
    tags: [['Plafond acoustique', 'Acoustic ceiling'], ['Panneaux acoustiques', 'Acoustic panels']] },
  { id: 'eig', nom: 'EIG', lieu: 'Genève · 2024', mandat: 'lead', img: 'projets/eig',
    alt: ['Bibliothèque sous charpente en bois avec mur végétal, EIG', 'Library under a timber roof structure with a green wall, EIG'],
    txt: ['Rénovation d’une bibliothèque : fourniture et pose de cloisons vitrées, plâtrerie et portes vitrées.', 'Refurbishment of a library: supply and installation of glazed partitions, plastering and glazed doors.'],
    tags: [['Cloisons vitrées', 'Glazed partitions'], ['Plâtrerie', 'Plastering']] },
  { id: 'ibo', nom: 'IBO', lieu: null, mandat: 'lead', img: 'projets/ibo',
    alt: ['Portes et cloisons vitrées à cadres noirs en fin de chantier, IBO', 'Black-framed glazed doors and partitions at the end of the works, IBO'],
    txt: ['Participation à la rénovation de 400 m² de bureaux.', 'Contribution to the refurbishment of 400 m² of offices.'],
    tags: [['400 m²', '400 m²'], ['Cloisons vitrées', 'Glazed partitions']] },
  { id: 'wellzia', nom: 'Wellzia', lieu: null, mandat: 'crea', img: 'projets/wellzia',
    alt: ['Salle de réunion vitrée devant un mur de briques vertes, Wellzia', 'Glazed meeting room in front of a green brick wall, Wellzia'],
    txt: ['Aménagement d’une surface administrative de 85 m², avec salle de réunion et bureaux individuels.', 'Fit-out of an 85 m² administrative area, with a meeting room and individual offices.'],
    tags: [['85 m²', '85 m²'], ['Cloisons vitrées', 'Glazed partitions']] },
  { id: 'proximo', nom: 'Proximo', lieu: null, mandat: 'crea', img: 'projets/proximo',
    alt: ['Salle de réunion vitrée à cadres noirs, Proximo', 'Black-framed glazed meeting room, Proximo'],
    txt: ['Création de bureaux individuels, d’une cuisine, d’une salle de réunion et d’un espace technique.', 'Creation of individual offices, a kitchen, a meeting room and a plant area.'],
    tags: [['Cloisons vitrées', 'Glazed partitions']] },
  { id: 'puregym', nom: 'PureGym', lieu: null, mandat: 'lead', img: 'projets/puregym',
    alt: ['Salle de sport aménagée, PureGym', 'Fitted-out gym, PureGym'],
    txt: ['Projet réalisé sur mandat de Lead Constructions.', 'Project carried out on behalf of Lead Constructions.'], todo: true, tags: [] },
  { id: 'memorist', nom: 'Memorist', lieu: null, mandat: null, img: 'projets/memorist',
    alt: ['Bureau vitré avec kakémono Memorist', 'Glazed office with a Memorist banner'],
    txt: ['Création de deux espaces individuels pour des bureaux commerciaux.', 'Creation of two individual spaces for sales offices.'],
    tags: [['Cloisons vitrées', 'Glazed partitions']] },
];
const MANDAT = { crea: `<span data-i18n="mandat.crea">pour Créa’Projets</span>`, lead: `<span data-i18n="mandat.lead">pour Lead Constructions</span>` };

const REFS = [['laboratoire-mgd', 'Laboratoire MGD'], ['lead-constructions', 'Lead Constructions'], ['pelichet', 'Pelichet'], ['crea-projets', 'Créa’Projets'], ['memorist', 'Memorist'], ['axa', 'AXA'], ['cebig', 'Cebig'], ['honda', 'Honda'], ['evolution-plus', 'Evolution+, quartier de l’Étang'], ['niru', 'Niru'], ['la-poste', 'La Poste'], ['implenia', 'Implenia'], ['vischer', 'Vischer'], ['hospice-general', 'Hospice général'], ['losinger-marazzi', 'Losinger Marazzi'], ['marriott', 'Marriott'], ['bosredon', 'Bosredon'], ['banque-du-leman', 'Banque du Léman'], ['edifea', 'Edifea'], ['richemont', 'Richemont'], ['actual', 'Actual'], ['pemsa', 'Pemsa'], ['wincasa', 'Wincasa'], ['beau-rivage', 'Beau-Rivage Genève'], ['alto-pont-rouge', 'Alto Pont-Rouge'], ['spark', 'Spark'], ['panerai', 'Panerai'], ['valfleurier', 'Valfleurier'], ['webcor', 'Webcor Group'], ['bernard-nicod', 'Bernard Nicod'], ['rts', 'RTS'], ['uefa', 'UEFA'], ['cern', 'CERN'], ['rolex', 'Rolex']];
export { REFS };

const AVIS = [
  { logo: 'laboratoire-mgd', qui: ['Responsable infrastructures, Laboratoire MGD', 'Infrastructure manager, Laboratoire MGD'],
    q: ['J’ai fait appel aux services de Swiss Cloisons Solutions pour aménager un département spécifique au laboratoire. Les normes et contraintes sanitaires ont été respectées avec la pose de cloisons vitrées. Un travail professionnel en zone occupée, je recommande vivement Kevin et ses équipes.', 'I used Swiss Cloisons Solutions to fit out a dedicated department in the laboratory. Health standards and constraints were met with the installation of glazed partitions. Professional work in an occupied area; I warmly recommend Kevin and his teams.'] },
  { logo: 'crea-projets', qui: ['Stéphane Esposito, fondateur de Créa’Projets', 'Stéphane Esposito, founder of Créa’Projets'],
    q: ['J’ai fait appel à la société Swiss Cloisons Solutions dans le cadre de projets clients et je ne suis jamais déçu. Rapidité d’exécution, disponibilité, professionnalisme, une équipe qui connaît son métier et qui a le souci du détail.', 'I have called on Swiss Cloisons Solutions for client projects and I am never disappointed. Fast delivery, availability, professionalism: a team that knows its trade and cares about detail.'] },
  { logo: 'memorist', qui: ['Dirigeant, Memorist', 'Managing director, Memorist'],
    q: ['Nous avons fait appel aux équipes de SCS pour un projet de rénovation de nos bureaux. Une équipe au top et très sérieuse dans la mise en œuvre du chantier. Travail et finitions de grande qualité, chantier géré avec succès et dans les délais. Je recommande leurs services.', 'We called on the SCS teams to refurbish our offices. A great team, very rigorous on site. High-quality work and finishes, a project managed successfully and on time. I recommend their services.'] },
  { logo: 'pelichet', qui: ['Stéphane Disant, CEO de Pelichet NLC SA', 'Stéphane Disant, CEO of Pelichet NLC SA'],
    q: ['Intervention rapide et efficace de la part de Kevin et ses équipes. Je n’hésiterais pas pour d’autres demandes.', 'A fast and efficient job by Kevin and his teams. I would not hesitate to call on them again.'] },
  { logo: 'lead-constructions', qui: ['Stève Guepratte, fondateur de Lead Constructions', 'Stève Guepratte, founder of Lead Constructions'],
    q: ['Swiss Cloisons Solutions est intervenue dans le cadre de l’aménagement de nos bureaux. Les équipes ont su répondre à nos attentes en termes de luminosité et de besoins acoustiques avec la pose de cloisons vitrées. Merci pour votre efficacité et votre rapidité d’intervention.', 'Swiss Cloisons Solutions worked on the fit-out of our offices. The teams met our expectations for daylight and acoustics with the installation of glazed partitions. Thank you for your efficiency and fast response.'] },
];
export { AVIS };

const projet = (p, n) => {
  const num = String(n + 1).padStart(2, '0');
  const figure = chroma(p.img, p.alt[0], p.alt[1], { reveal: false, sizes: '(max-width: 860px) 100vw, 42vw', cls: 'pf__img' });
  return `
      <article class="pf__item" id="projet-${p.id}" data-pf>
        <div class="pf__txt">
          <p class="pf__n mono" aria-hidden="true">${num} / 08</p>
          <h2 class="pf__nom" data-split>${p.nom}</h2>
          <p class="pf__meta mono">${p.lieu || TODO_LIEU}${p.mandat ? ' · ' + MANDAT[p.mandat] : ''}</p>
          <p class="pf__p" data-reveal><span ${i(p.txt[0], p.txt[1])}</span>${p.todo ? ' <span class="todo" data-i18n="todo.travaux">travaux à compléter</span>' : ''}</p>
          ${p.tags.length ? `<div class="chips" data-reveal>${p.tags.map((t) => `<span class="chip chip--static" ${i(t[0], t[1])}</span>`).join('')}</div>` : ''}
          ${p.fiche ? `<a class="btn btn--ghost pf__lien" href="${p.fiche}" data-reveal><span ${i('Voir la fiche du projet', 'See the project page')}</span>${arrow}</a>` : `<p class="pf__soon mono" data-reveal ${i('Fiche détaillée à venir', 'Detailed page to come')}</p>`}
        </div>
        ${p.fiche ? `<a class="pf__visuel" href="${p.fiche}" tabindex="-1" aria-hidden="true">${figure}</a>` : `<div class="pf__visuel">${figure}</div>`}
      </article>`;
};

export default () => [{
  id: 'realisations', file: 'realisations.html',
  title: 'Réalisations · Swiss Cloisons Solutions', titleEn: 'Projects · Swiss Cloisons Solutions',
  desc: 'Portfolio de Swiss Cloisons Solutions : AXA, Tech Building, EIG, IBO, Wellzia, Proximo, PureGym, Memorist. Cloisons, plafonds et planchers posés en Suisse romande.',
  body: `
<section class="ph ph--pf" data-hd-theme="light" aria-labelledby="ph-titre">
  <div class="wrap">
    <p class="eyebrow" ${i('Portfolio', 'Portfolio')}</p>
    <h1 class="ph__geant" id="ph-titre" data-split ${i('Réalisations', 'Projects')}</h1>
    <div class="ph__sous">
      <p class="lead" ${i('Horlogerie, banque, assurance, laboratoires, commerces : huit projets présentés, souvent menés aux côtés des architectes et des entreprises générales qui nous mandatent.', 'Watchmaking, banking, insurance, laboratories, retail: eight projects shown, often delivered alongside the architects and general contractors who appoint us.')}</p>
      <div class="ph__actions"><a class="btn" href="#projets" data-action-principale><span ${i('Parcourir les projets', 'Browse the projects')}</span>${arrow}</a><a class="btn btn--ghost" href="#references"><span ${i('Voir les références', 'See our references')}</span></a></div>
    </div>
  </div>
  <div class="ph__bande" aria-hidden="true" data-marquee>
    ${['axa', 'eig', 'tech-building', 'wellzia', 'ibo', 'proximo', 'memorist', 'puregym'].map((k) => `<div class="media ph__vign">${img('projets/' + k, '', '', { sizes: '260px', eager: true })}</div>`).join('')}
  </div>
</section>

<section class="sec pf" id="projets" data-hd-theme="light" aria-label="Projets">
  <div class="wrap pf__grid">
    <nav class="pf__rail" aria-label="Liste des projets">
      <p class="mono pf__railt" ${i('Projets', 'Projects')}</p>
      <ol>${PROJETS.map((p, n) => `<li><a href="#projet-${p.id}" data-pf-lien="projet-${p.id}"><span class="tnum">${String(n + 1).padStart(2, '0')}</span>${p.nom}</a></li>`).join('')}</ol>
      <p class="chroma-aide" aria-hidden="true"><span class="chroma-aide__souris" ${i('Passez le curseur sur les photos : la couleur revient.', 'Move the cursor over the photos: the colour comes back.')}</span></p>
    </nav>
    <div class="pf__list">${PROJETS.map(projet).join('')}
    </div>
  </div>
</section>

<section class="sec sec--bois" data-hd-theme="light" aria-labelledby="chiffres-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('En chiffres', 'In figures')}</p>
        <h2 class="h2" id="chiffres-titre" data-split ${i('Des surfaces, <span class="serif">mesurées.</span>', 'Floor space, <span class="serif">measured.</span>')}</h2>
      </div>
      <p class="lead"><span ${i('Chiffres déjà publiés sur le site actuel.', 'Figures already published on the current website.')}</span> <span class="todo" ${i('nombre de projets et surfaces aménagées : à fournir par SCS', 'number of projects and floor area fitted out: to be provided by SCS')}</span></p>
    </div>
    <div class="chiffres chiffres--bois">
      <div class="chiffre"><b data-count="8">8</b><span ${i('projets présentés', 'projects shown')}</span></div>
      <div class="chiffre"><b><span data-count="400">400</span> m²</b><span data-i18n="ch.2">de bureaux rénovés pour IBO</span></div>
      <div class="chiffre"><b><span data-count="85">85</span> m²</b><span data-i18n="ch.3">de surface administrative pour Wellzia</span></div>
      <div class="chiffre"><b data-count="34">34</b><span ${i('références citées par SCS', 'references named by SCS')}</span></div>
    </div>
  </div>
</section>

<section class="sec refs" id="references" data-hd-theme="light" aria-labelledby="refs-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" data-i18n="conf.eyebrow">Ils nous font confiance</p>
        <h2 class="h2" id="refs-titre" data-split ${i('Trente-quatre <span class="serif">références.</span>', 'Thirty-four <span class="serif">references.</span>')}</h2>
      </div>
      <p class="lead" ${i('Institutions, banques, horlogers, groupes de construction : des clients directs et des entreprises pour lesquelles nous intervenons en Suisse romande.', 'Institutions, banks, watchmakers, construction groups: direct clients and companies we work for across French-speaking Switzerland.')}</p>
    </div>
    <ul class="refs__mur" data-stagger>
      ${REFS.map(([f, nom]) => `<li class="logo-tile"><img src="assets/img/logos/refs/${f}.webp" alt="${nom}" loading="lazy"></li>`).join('\n      ')}
    </ul>
    <p class="mono refs__note" ${i('Liste transmise par SCS · accord de chaque société pour l’usage de son logo à confirmer avant la mise en ligne.', 'List supplied by SCS · each company’s consent to the use of its logo to be confirmed before going live.')}</p>
  </div>
</section>

<section class="sec sec--dark on-dark avis" data-hd-theme="dark" aria-labelledby="avis-titre">
  <div class="trame" aria-hidden="true"></div>
  <div class="wrap">
    <div class="sec__head">
      <p class="eyebrow" ${i('Avis de clients', 'Client reviews')}</p>
      <h2 class="h2" id="avis-titre" data-split ${i('Ce qu’ils <span class="serif">en disent.</span>', 'What they <span class="serif">say.</span>')}</h2>
    </div>
    <div class="avis__grid">
      ${AVIS.map((a, n) => `<figure class="avis__carte${n === 0 ? ' avis__carte--grand' : ''}" data-reveal><blockquote ${i(a.q[0], a.q[1])}</blockquote><figcaption><span class="quote__logo"><img src="assets/img/logos/refs/${a.logo}.webp" alt="" loading="lazy"></span><span ${i(a.qui[0], a.qui[1])}</span></figcaption></figure>`).join('\n      ')}
    </div>
    <p class="mono avis__note" ${i('Avis publiés dans la brochure 2025 de Swiss Cloisons Solutions.', 'Reviews published in the Swiss Cloisons Solutions 2025 brochure, translated from French.')}</p>
  </div>
</section>

${appel('Votre projet, <span class="serif">le prochain ?</span>', 'Your project, <span class="serif">next?</span>')}`,
}];
