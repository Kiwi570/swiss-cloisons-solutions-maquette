/* Page Entreprise : histoire, équipe, poseurs, organisation, partenaires, engagements, actualités et recrutement.
   Sources : brochure 2025, présentation corporate, politique environnementale (projet v1.1, novembre 2026), courriel du 8 décembre 2026. */
import { i, s, chroma, img, arrow, appel, MAIL } from '../build.mjs';

const EQUIPE = [
  { img: 'equipe/kevin', nom: 'Kevin Regodeiro', role: ['Fondateur et directeur', 'Founder and director'], mail: 'kr@swiss-cloisons-solutions.com', tel: '+41 78 222 84 64',
    q: ['Fort de plus de 15 ans d’expérience dans le domaine, j’ai commencé ma carrière en tant que chef de chantier. Au fil des années, je me suis spécialisé dans les cloisons et l’aménagement intérieur.', 'With more than 15 years’ experience in the field, I started my career as a site manager. Over the years I specialised in partitions and interior fit-out.'] },
  { img: 'equipe/sylvain', nom: 'Sylvain Richard', role: ['Directeur commercial', 'Sales director'], todo: true, mail: 'sr@swiss-cloisons-solutions.com', tel: '+41 78 215 14 20',
    q: ['Je mets tout en œuvre pour offrir à nos clients des solutions uniques et personnalisées pour chaque projet, grâce à mes 12 années d’expérience dans les cloisons vitrées, les planchers et les plafonds techniques.', 'I do everything I can to give our clients unique, tailored solutions for each project, drawing on my 12 years’ experience in glazed partitions, raised floors and service ceilings.'] },
  { img: 'equipe/pierre', nom: 'Pierre Gablowski', role: ['Directeur commercial et administratif', 'Sales and administration director'], mail: 'pg@swiss-cloisons-solutions.com', tel: '+41 78 851 49 33',
    q: ['Plus de 15 ans d’expérience dans le domaine des cloisons, dont plusieurs années à la direction de l’activité en Suisse. Imprégné du tissu local, je connais très bien plusieurs cantons, où j’ai piloté de nombreux projets d’envergure.', 'More than 15 years’ experience in partitions, including several years heading the business in Switzerland. Rooted in the local market, I know several cantons very well, having led many large projects there.'] },
];

const FRISE = [
  ['2020', ['Création de la société', 'The company is founded'], ['Kevin Regodeiro, ancien chef de chantier, fonde Swiss Cloisons Solutions à Genève.', 'Kevin Regodeiro, a former site manager, founds Swiss Cloisons Solutions in Geneva.']],
  ['2022', ['Supports techniques et commerciaux', 'Technical and sales support'], ['Création des supports techniques et commerciaux de l’entreprise.', 'The company’s technical and sales materials are created.']],
  ['2023', ['Forte croissance', 'Strong growth'], ['De nombreuses références rejoignent le portfolio, dans la banque, l’horlogerie, la pharma et l’administration.', 'Many references join the portfolio, in banking, watchmaking, pharmaceuticals and public administration.']],
  ['2025', ['Nouveaux locaux', 'New premises'], ['Swiss Cloisons Solutions s’installe dans de nouveaux locaux. Le siège est aujourd’hui à Carouge, route des Jeunes 25.', 'Swiss Cloisons Solutions moves into new premises. The head office is now in Carouge, route des Jeunes 25.']],
];

const QUALITES = [
  [['Expertise approfondie', 'In-depth expertise'], ['Nos poseurs connaissent les matériaux et les techniques de pose. Ils vous conseillent tout au long du projet.', 'Our fitters know the materials and installation techniques. They advise you throughout the project.']],
  [['Qualité du travail', 'Quality of work'], ['Ils veillent à chaque détail, dans le respect des normes de sécurité en vigueur.', 'They pay attention to every detail, in line with current safety standards.']],
  [['Polyvalence', 'Versatility'], ['Du plus petit aménagement aux chantiers d’envergure, commerciaux et industriels.', 'From the smallest fit-out to large commercial and industrial sites.']],
  [['Engagement', 'Commitment'], ['Un service de qualité, dans le respect des délais impartis.', 'Quality service, delivered within the agreed deadlines.']],
];

const SERVICES = [
  [['Service commercial', 'Sales'], ['Un accompagnement dédié pour étudier, analyser et conseiller, avec une expertise technique précise.', 'Dedicated support to study, analyse and advise, with precise technical expertise.']],
  [['Service technique', 'Technical department'], ['Élaboration des plans, résolution des contraintes techniques et planification des ordres d’intervention.', 'Drawings, resolution of technical constraints and scheduling of work orders.']],
  [['Montage et pose', 'Assembly and installation'], ['Des équipes internes de poseurs et de conducteurs de travaux, pour une réalisation dans les délais.', 'In-house teams of fitters and site managers, for delivery on time.']],
  [['Administratif et SAV', 'Administration and after-sales'], ['Suivi financier et juridique, et accompagnement continu pour vos futures réorganisations d’espaces.', 'Financial and legal follow-up, and ongoing support for your future space reorganisations.']],
];

const MARQUES = [
  [['Cloisons', 'Partitions'], [['CERENN (FR)', 'aluminium et acier', 'aluminium and steel'], ['BAMER (PT)', 'bois', 'timber'], ['APTILIA (CH)', 'menuiserie bois et cloisons', 'joinery and partitions'], ['QOVANS (FR)', 'aluminium, sanitaires, sublimation', 'aluminium, washrooms, sublimation printing']]],
  [['Plafonds et revêtements', 'Ceilings and finishes'], [['LA MATERIOTECH (CH)', 'plafonds', 'ceilings'], ['INTERFACE (FR)', 'moquettes et PVC LVT', 'carpet tiles and LVT'], ['ARCHISONIC (CH)', 'acoustique', 'acoustics']]],
  [['Autres produits', 'Other products'], [['RHÔNE ALPES GLASS (FR)', 'verre', 'glass'], ['HGC (PT)', 'plâtrerie et peinture', 'plastering and painting']]],
];

const ENGAGEMENTS = [
  [['Achats et matériaux', 'Purchasing and materials'], ['Tenir compte de la longévité, de la modularité, de la disponibilité des pièces et des possibilités de réemploi. Demander les fiches techniques et les déclarations environnementales aux fabricants lorsqu’elles existent.', 'Take account of durability, modularity, availability of parts and reuse options. Ask manufacturers for data sheets and environmental declarations where they exist.']],
  [['Chantier et déchets', 'Sites and waste'], ['Fiabiliser les relevés et les commandes pour éviter les reprises, étudier le maintien d’éléments existants, limiter les déchets à la source et les trier vers des filières autorisées : verre, métaux, bois, cartons, plastiques.', 'Make surveys and orders more reliable to avoid rework, consider keeping existing elements, limit waste at source and sort it for authorised channels: glass, metals, timber, cardboard, plastics.']],
  [['Transport et sobriété', 'Transport and restraint'], ['Regrouper les livraisons lorsque c’est possible, préparer les interventions à distance, privilégier les échanges numériques pour réduire les impressions.', 'Group deliveries where possible, prepare jobs remotely, favour digital exchanges to reduce printing.']],
  [['Personnes et qualité', 'People and quality'], ['Protéger les équipes, les occupants et les autres intervenants, notamment en site occupé. Une pose soignée prolonge la durée d’utilisation des installations et réduit les reprises.', 'Protect teams, occupants and other trades, especially on occupied sites. Careful installation extends the service life of the works and reduces rework.']],
];

export default () => [{
  id: 'entreprise', file: 'entreprise.html',
  title: 'Entreprise · Swiss Cloisons Solutions', titleEn: 'Company · Swiss Cloisons Solutions',
  desc: 'Swiss Cloisons Solutions, à Carouge : une entreprise fondée en 2020, une équipe commerciale et technique, ses propres poseurs et son propre entrepôt, au service de la Suisse romande.',
  body: `
<section class="ph ph--ent on-dark" data-hd-theme="dark" aria-labelledby="ph-titre">
  <div class="ph__fond" aria-hidden="true"><div class="media__in" data-parallax="0.1">${img('equipe/poseurs-1', '', '', { sizes: '100vw', eager: true })}</div></div>
  <div class="ph__voile" aria-hidden="true"></div>
  <div class="wrap ph__bas">
    <p class="eyebrow" ${i('L’entreprise', 'The company')}</p>
    <h1 class="display" id="ph-titre" data-split ${i('Une équipe. <span class="serif">Ses propres poseurs.</span>', 'One team. <span class="serif">Its own fitters.</span>')}</h1>
    <div class="ph__sous">
      <p class="lead" ${i('Depuis 2020, Swiss Cloisons Solutions fournit et pose cloisons, plafonds et planchers pour les surfaces d’activité de Suisse romande, avec ses propres poseurs et son propre entrepôt.', 'Since 2020, Swiss Cloisons Solutions has supplied and installed partitions, ceilings and floors for business premises across French-speaking Switzerland, with its own fitters and its own warehouse.')}</p>
      <div class="ph__actions"><a class="btn btn--clair" href="#equipe" data-action-principale><span ${i('Rencontrer l’équipe', 'Meet the team')}</span>${arrow}</a><a class="btn btn--bord" href="#engagements"><span ${i('Nos engagements', 'Our commitments')}</span></a></div>
    </div>
    <p class="mono ph__cap" ${i('Photo de la brochure 2025 · pose de cloisons vitrées par nos équipes', 'Photo from the 2025 brochure · our teams installing glazed partitions')}</p>
  </div>
</section>

<section class="sec histoire" id="histoire" data-hd-theme="light" aria-labelledby="hist-titre">
  <div class="trame" aria-hidden="true"></div>
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Notre histoire', 'Our history')}</p>
        <h2 class="h2" id="hist-titre" data-split ${i('Née sur <span class="serif">les chantiers.</span>', 'Born on <span class="serif">site.</span>')}</h2>
      </div>
      <p class="lead" ${i('Notre société est le fruit de plusieurs années d’expérience et de savoir-faire. Nous intervenons en amont de chaque projet, neuf ou en rénovation, pour le rendre réel.', 'Our company is the result of several years of experience and know-how. We get involved early in each project, new build or refurbishment, to make it real.')}</p>
    </div>
    <ol class="frise" data-frise>
      <span class="frise__ligne" aria-hidden="true"><i></i></span>
      ${FRISE.map((f) => `<li class="frise__pas"><span class="frise__an tnum">${f[0]}</span><h3 class="h4" ${i(f[1][0], f[1][1])}</h3><p ${i(f[2][0], f[2][1])}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="sec sec--bois equipe" id="equipe" data-hd-theme="light" aria-labelledby="equipe-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Vos interlocuteurs', 'Your contacts')}</p>
        <h2 class="h2" id="equipe-titre" data-split ${i('Trois interlocuteurs, <span class="serif">une seule équipe.</span>', 'Three contacts, <span class="serif">one team.</span>')}</h2>
      </div>
      <p class="lead" ${i('Notre équipe a mené des projets dans le milieu bancaire, la manufacture horlogère, le secteur pharmaceutique et l’administration. Elle coordonne toutes les étapes, de la planification à la réalisation.', 'Our team has delivered projects in banking, watchmaking, pharmaceuticals and public administration. It coordinates every stage, from planning to delivery.')}</p>
    </div>
    <div class="equipe__grid">
      ${EQUIPE.map((e) => `<article class="membre" data-reveal>
        ${chroma(e.img, 'Portrait de ' + e.nom, 'Portrait of ' + e.nom, { reveal: false, sizes: '(max-width: 860px) 100vw, 30vw', ratio: '4 / 5' })}
        <h3 class="h3">${e.nom}</h3>
        <p class="membre__role mono"><span ${i(e.role[0], e.role[1])}</span>${e.todo ? ` <span class="todo" ${i('fonction à confirmer', 'title to be confirmed')}</span>` : ''}</p>
        <p class="membre__q" ${i(e.q[0], e.q[1])}</p>
        <p class="membre__c mono"><a class="tel-link" href="mailto:${e.mail}">${e.mail}</a><a class="tel-link tnum" href="tel:${e.tel.replace(/ /g, '')}">${e.tel}</a></p>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="sec poseurs" id="poseurs" data-hd-theme="light" aria-labelledby="poseurs-titre">
  <div class="wrap poseurs__grid">
    <div class="poseurs__imgs">
      ${chroma('equipe/poseurs-2', 'Un poseur de Swiss Cloisons Solutions installe les dalles d’un plancher technique', 'A Swiss Cloisons Solutions fitter laying raised-floor panels', { sizes: '(max-width: 860px) 100vw, 36vw', ratio: '3 / 4' })}
      ${chroma('collections/mobiles-03', 'Un poseur de Swiss Cloisons Solutions manœuvre un panneau de cloison mobile', 'A Swiss Cloisons Solutions fitter operating a movable wall panel', { sizes: '(max-width: 860px) 60vw, 22vw', cls: 'poseurs__img2' })}
    </div>
    <div>
      <p class="eyebrow" ${i('Nos poseurs', 'Our fitters')}</p>
      <h2 class="h2" id="poseurs-titre" data-split ${i('La pose, <span class="serif">c’est nous.</span>', 'We do <span class="serif">the installing.</span>')}</h2>
      <p class="lead poseurs__lead" ${i('Nous sommes fiers d’avoir, au sein de notre société, notre propre équipe de poseurs expérimentés, spécialisés dans la pose de tout type de cloisons, de planchers et de plafonds techniques.', 'We are proud to have, within our company, our own team of experienced fitters who specialise in installing every type of partition, raised floor and service ceiling.')}</p>
      <p class="prose" data-reveal ${i('Formés aux techniques de montage et de fixation, ils travaillent efficacement et en sécurité, et s’adaptent aux environnements et aux exigences de chaque site.', 'Trained in assembly and fixing techniques, they work efficiently and safely, and adapt to the environment and requirements of each site.')}</p>
      <ul class="qualites" data-stagger>
        ${QUALITES.map((q, n) => `<li><span class="qualites__n" aria-hidden="true">0${n + 1}</span><div><h3 class="h4" ${i(q[0][0], q[0][1])}</h3><p ${i(q[1][0], q[1][1])}</p></div></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

<section class="sec sec--dark on-dark orga" id="organisation" data-hd-theme="dark" aria-labelledby="orga-titre">
  <div class="trame" aria-hidden="true"></div>
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Organisation', 'Organisation')}</p>
        <h2 class="h2" id="orga-titre" data-split ${i('Quatre services, <span class="serif">un interlocuteur.</span>', 'Four departments, <span class="serif">one contact.</span>')}</h2>
      </div>
      <p class="lead" ${i('Vous parlez à une seule entreprise, de l’étude au service après-vente. Le siège est à Carouge, et notre propre entrepôt nous donne un stock de matériel et de la réactivité.', 'You deal with a single company, from the study to after-sales. The head office is in Carouge, and our own warehouse gives us a stock of materials and responsiveness.')}</p>
    </div>
    <ol class="services" data-stagger>
      ${SERVICES.map((x, n) => `<li class="service"><span class="service__n" aria-hidden="true">${n + 1}</span><h3 class="h4" ${i(x[0][0], x[0][1])}</h3><p ${i(x[1][0], x[1][1])}</p></li>`).join('\n      ')}
    </ol>
    <div class="reperes">
      <div class="repere"><b>2020</b><span ${i('année de création', 'year founded')}</span></div>
      <div class="repere"><b data-count="4">4</b><span ${i('métiers : cloisons, plafonds, planchers, plâtrerie et peinture', 'trades: partitions, ceilings, floors, plastering and painting')}</span></div>
      <div class="repere"><b data-count="1">1</b><span ${i('entrepôt en propre, avec stock de matériel', 'warehouse of our own, with a stock of materials')}</span></div>
      <div class="repere"><b class="repere__todo"><span class="todo" ${i('à compléter', 'to be completed')}</span></b><span ${i('nombre de poseurs et de collaborateurs', 'number of fitters and staff')}</span></div>
    </div>
  </div>
</section>

<section class="sec fabricants" id="partenaires" data-hd-theme="light" aria-labelledby="fab-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Fabricants partenaires', 'Manufacturing partners')}</p>
        <h2 class="h2" id="fab-titre" data-split ${i('Nous ne fabriquons pas : <span class="serif">nous choisissons.</span>', 'We do not manufacture: <span class="serif">we select.</span>')}</h2>
      </div>
      <p class="lead" ${i('Les produits sont sélectionnés auprès de fabricants suisses et européens, selon le projet, le budget et les performances demandées.', 'Products are selected from Swiss and European manufacturers, according to the project, the budget and the performance required.')}</p>
    </div>
    <div class="fabricants__grid">
      ${MARQUES.map((g) => `<div class="fab" data-reveal><h3 class="mono fab__t" ${i(g[0][0], g[0][1])}</h3><ul>${g[1].map((x) => `<li><b>${x[0]}</b><span ${i(x[1], x[2])}</span></li>`).join('')}</ul></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="sec sec--verre engagements" id="engagements" data-hd-theme="light" aria-labelledby="eng-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Politique environnementale et engagements responsables', 'Environmental policy and responsible commitments')}</p>
        <h2 class="h2" id="eng-titre" data-split ${i('Des engagements, <span class="serif">pas des slogans.</span>', 'Commitments, <span class="serif">not slogans.</span>')}</h2>
      </div>
      <div>
        <p class="lead" ${i('Notre impact se situe dans le choix des matériaux, les achats, le transport, la pose, l’entretien et la gestion des déchets. C’est là que nous agissons.', 'Our impact lies in the choice of materials, purchasing, transport, installation, maintenance and waste management. That is where we act.')}</p>
      </div>
    </div>
    <div class="eng__grid">
      ${ENGAGEMENTS.map((e, n) => `<article class="eng" data-reveal><span class="eng__n" aria-hidden="true">0${n + 1}</span><h3 class="h4" ${i(e[0][0], e[0][1])}</h3><p ${i(e[1][0], e[1][1])}</p></article>`).join('\n      ')}
    </div>
    <div class="eng__cadre" data-reveal>
      <p class="eng__statut"><span class="todo" ${i('projet à valider par la direction', 'draft to be approved by management')}</span></p>
      <p><b ${i('Une déclaration volontaire, sans surpromesse.', 'A voluntary statement, without over-promising.')}</b> <span ${i('Cette politique (version 1.1, novembre 2026) présente des orientations. Elle n’est ni une certification ISO 14001 ou ISO 9001, ni un bilan carbone, et ne revendique aucun taux de recyclage. Les performances des produits (acoustique, feu, émissions, recyclabilité) ne sont annoncées que sur justificatif du fabricant.', 'This policy (version 1.1, November 2026) sets out intentions. It is neither an ISO 14001 or ISO 9001 certification nor a carbon footprint, and claims no recycling rate. Product performance (acoustics, fire, emissions, recyclability) is only stated with the manufacturer’s supporting documents.')}</span></p>
      <p class="mono" ${i('Document complet remis sur demande une fois validé.', 'Full document available on request once approved.')}</p>
    </div>
  </div>
</section>

<section class="sec actus" id="actualites" data-hd-theme="light" aria-labelledby="actus-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Actualités et recrutement', 'News and careers')}</p>
        <h2 class="h2" id="actus-titre" data-split ${i('Ce qui bouge <span class="serif">chez nous.</span>', 'What is new <span class="serif">with us.</span>')}</h2>
      </div>
      <p class="lead"><span ${i('Un espace que vous alimentez vous-même : nouveaux chantiers, photos de projets, annonces.', 'A space you update yourself: new sites, project photos, announcements.')}</span> <span class="todo" ${i('exemples à valider', 'examples to be approved')}</span></p>
    </div>
    <div class="actus__grid">
      <article class="actu actu--emploi" data-reveal>
        <p class="actu__date mono" ${i('Recrutement', 'Careers')}</p>
        <h3 class="h3" ${i('Nous recrutons', 'We are hiring')}</h3>
        <p><span ${i('Rejoignez une équipe de terrain. Le recrutement repose sur les compétences, l’égalité de traitement et la confidentialité des candidatures.', 'Join a hands-on team. Recruitment is based on skills, equal treatment and the confidentiality of applications.')}</span> <span class="todo" ${i('poste, profil et date à préciser', 'position, profile and date to be specified')}</span></p>
        <a class="btn btn--sm" href="mailto:${MAIL}?subject=Candidature"><span ${i('Envoyer une candidature', 'Send an application')}</span>${arrow}</a>
      </article>
      <article class="actu" data-reveal>
        <div class="media actu__img">${img('collections/alu-02', 'Salle de réunion vitrée, Collections 2026', 'Glazed meeting room, 2026 Collections', { sizes: '(max-width: 860px) 100vw, 30vw' })}</div>
        <p class="actu__date mono">2026</p>
        <h3 class="h4" ${i('Les Collections 2026 sont prêtes', 'The 2026 Collections are ready')}</h3>
        <p ${i('Dix familles de produits réunies dans un même catalogue de photos, des cloisons acier aux cloisons sanitaires.', 'Ten product families brought together in one photo catalogue, from steel partitions to washroom cubicles.')}</p>
        <a class="link" href="cloisons.html" ${i('Voir les cloisons', 'See the partitions')}</a>
      </article>
      <article class="actu" data-reveal>
        <div class="media actu__img">${img('collections/bois-04', 'Paroi en bois et voilage dans un espace d’attente', 'Timber wall and sheer curtain in a waiting area', { sizes: '(max-width: 860px) 100vw, 30vw' })}</div>
        <p class="actu__date mono" ${i('Novembre 2026', 'November 2026')}</p>
        <h3 class="h4" ${i('Une politique environnementale en préparation', 'An environmental policy in preparation')}</h3>
        <p ${i('Achats, chantier, transport, personnes : une déclaration volontaire, en cours de validation par la direction.', 'Purchasing, sites, transport, people: a voluntary statement, currently being approved by management.')}</p>
        <a class="link" href="#engagements" ${i('Lire nos engagements', 'Read our commitments')}</a>
      </article>
      <article class="actu" data-reveal>
        <div class="media actu__img">${img('collections/bois-03', 'Accueil habillé de noyer', 'Reception clad in walnut', { sizes: '(max-width: 860px) 100vw, 30vw' })}</div>
        <p class="actu__date mono">2025</p>
        <h3 class="h4" ${i('De nouveaux locaux', 'New premises')}</h3>
        <p ${i('Le siège de Swiss Cloisons Solutions est à Carouge, route des Jeunes 25.', 'Swiss Cloisons Solutions’ head office is in Carouge, route des Jeunes 25.')}</p>
        <a class="link" href="index.html#zone" ${i('Voir la zone d’intervention', 'See where we work')}</a>
      </article>
    </div>
  </div>
</section>

${appel('Travaillons <span class="serif">ensemble.</span>', 'Let’s work <span class="serif">together.</span>')}`,
}];
