/* Pages métiers. Textes tirés de la brochure 2025, de la présentation corporate et des Collections 2026 transmises par SCS. */
import { i, s, chroma, img, arrow, appel, METIERS } from '../build.mjs';

const CAP = ['Collections 2026 · photo transmise par SCS, crédit à confirmer', 'Collections 2026 · photo supplied by SCS, credit to be confirmed'];

const famille = (f, n) => `
    <article class="fam${n % 2 ? ' fam--inv' : ''}" id="${f.id}">
      <div class="fam__txt">
        <span class="fam__num" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span>
        <h3 class="h3" data-split ${i(f.t[0], f.t[1])}</h3>
        <p class="fam__p" data-reveal ${i(f.p[0], f.p[1])}</p>
        ${f.plus ? `<ul class="plus" data-reveal>${f.plus.map((x) => `<li ${i(x[0], x[1])}</li>`).join('')}</ul>` : ''}
        ${f.chips ? `<div class="chips" data-reveal>${f.chips.map((x) => `<span class="chip chip--static" ${i(x[0], x[1])}</span>`).join('')}</div>` : ''}
      </div>
      <div class="fam__imgs fam__imgs--${f.imgs.length}">
        ${f.imgs.map((x, k) => chroma(x[0], x[1], x[2], { sizes: k === 0 ? '(max-width: 860px) 100vw, 46vw' : '(max-width: 860px) 50vw, 23vw' })).join('\n        ')}
      </div>
    </article>`;

function metier(m) {
  const idx = METIERS.findIndex((x) => x.id === m.id);
  const autres = METIERS.filter((x) => x.id !== m.id);
  const body = `
<section class="ph ph--metier" data-hd-theme="light" aria-labelledby="ph-titre">
  <div class="trame" aria-hidden="true"></div>
  <div class="wrap ph__grid">
    <div class="ph__txt">
      <p class="eyebrow"><a class="link-trace" href="index.html#metiers" ${i('Métiers', 'Trades')}</a> · 0${idx + 1}</p>
      <h1 class="display" id="ph-titre" data-split ${i(m.h1[0], m.h1[1])}</h1>
      <p class="lead" ${i(m.lead[0], m.lead[1])}</p>
      <div class="ph__actions">
        <a class="btn" href="${m.devis}" data-magnetic data-action-principale><span ${i(m.cta[0], m.cta[1])}</span>${arrow}</a>
        <a class="btn btn--ghost" href="#solutions"><span ${i('Voir les solutions', 'See the solutions')}</span></a>
      </div>
      <nav class="ancres" ${`aria-label="Sommaire"`}>${m.familles.map((f) => `<a class="chip chip--lien" href="#${f.id}" ${i(f.court[0], f.court[1])}</a>`).join('')}</nav>
    </div>
    <div class="ph__visuel">
      ${chroma(m.hero[0], m.hero[1], m.hero[2], { eager: true, reveal: false, sizes: '(max-width: 860px) 100vw, 48vw', cap: CAP, cls: 'ph__img' })}
      <p class="chroma-aide" aria-hidden="true"><span class="chroma-aide__souris" ${i('Passez le curseur sur les photos : la couleur revient.', 'Move the cursor over the photos: the colour comes back.')}</span><span class="chroma-aide__doigt" ${i('Faites défiler : la couleur revient sur chaque photo.', 'Scroll: the colour comes back on each photo.')}</span></p>
    </div>
  </div>
</section>

<section class="sec sec--bois points" data-hd-theme="light" aria-label="${m.h1[0].replace(/<[^>]+>/g, '')} : l’essentiel">
  <div class="wrap points__grid">
    ${m.points.map((p, n) => `<article class="point" data-reveal><span class="point__n" aria-hidden="true">${n + 1}</span><h2 class="h4" ${i(p[0], p[2])}</h2><p ${i(p[1], p[3])}</p></article>`).join('\n    ')}
  </div>
</section>

<section class="sec fams" id="solutions" data-hd-theme="light" aria-labelledby="fams-titre">
  <div class="wrap">
    <div class="sec__head sec__head--split">
      <div>
        <p class="eyebrow" ${i('Les solutions', 'The solutions')}</p>
        <h2 class="h2" id="fams-titre" data-split ${i(m.h2[0], m.h2[1])}</h2>
      </div>
      <p class="lead" ${i(m.lead2[0], m.lead2[1])}</p>
    </div>
    ${m.familles.map(famille).join('\n')}
  </div>
</section>

<section class="sec sec--dark on-dark partenaires" data-hd-theme="dark" aria-labelledby="part-titre">
  <div class="trame" aria-hidden="true"></div>
  <div class="wrap partenaires__grid">
    <div>
      <p class="eyebrow" ${i('Fabricants partenaires', 'Manufacturing partners')}</p>
      <h2 class="h2" id="part-titre" data-split ${i('Fournir, <span class="serif">puis poser.</span>', 'Supply, <span class="serif">then install.</span>')}</h2>
      <p class="lead" style="margin-top:22px" ${i('Swiss Cloisons Solutions n’est pas fabricant : nous sélectionnons les produits auprès de fabricants et de partenaires, puis nos propres poseurs les mettent en œuvre.', 'Swiss Cloisons Solutions is not a manufacturer: we select products from manufacturers and partners, then our own fitters install them.')}</p>
    </div>
    <ul class="marques" data-stagger>
      ${m.marques.map((x) => `<li><b>${x[0]}</b><span ${i(x[1], x[2])}</span></li>`).join('\n      ')}
    </ul>
  </div>
  <div class="wrap"><p class="mono partenaires__note" ${i('Performances acoustiques, feu et environnementales : selon les fiches techniques du fabricant, communiquées avec chaque offre.', 'Acoustic, fire and environmental performance: according to the manufacturer’s data sheets, provided with each offer.')}</p></div>
</section>

<section class="sec autres" data-hd-theme="light" aria-labelledby="autres-titre">
  <div class="wrap">
    <div class="sec__head">
      <p class="eyebrow" ${i('Un seul interlocuteur', 'A single point of contact')}</p>
      <h2 class="h2" id="autres-titre" data-split ${i('Les autres <span class="serif">métiers.</span>', 'Our other <span class="serif">trades.</span>')}</h2>
    </div>
    <div class="autres__grid">
      ${autres.map((a) => `<a class="autre" href="${a.href}" data-reveal>${chroma(VIGNETTES[a.id][0], VIGNETTES[a.id][1], VIGNETTES[a.id][2], { reveal: false, sizes: '(max-width: 860px) 100vw, 30vw', ratio: '4 / 3' })}<span class="autre__t"><span ${i(a.fr, a.en)}</span>${arrow}</span></a>`).join('\n      ')}
    </div>
  </div>
</section>

${appel(m.appel[0], m.appel[1], m.devis)}`;
  return { id: m.id, file: m.file, title: `${m.titre[0]} · Swiss Cloisons Solutions`, titleEn: `${m.titre[1]} · Swiss Cloisons Solutions`, desc: m.desc, body,
    preload: '' };
}

const VIGNETTES = {
  cloisons: ['collections/bois-06', 'Cloisons vitrées à cadres bois', 'Glazed partitions with timber frames'],
  plafonds: ['collections/plafonds-01', 'Îlots acoustiques ronds suspendus dans un espace de restauration', 'Round acoustic rafts suspended in a dining area'],
  planchers: ['collections/sols-01', 'Sol stratifié foncé et moquette claire dans un espace de détente', 'Dark laminate floor and light carpet in a lounge area'],
  platrerie: ['collections/platrerie-01', 'Murs peints et cloisons de plâtrerie dans un plateau ouvert', 'Painted walls and plasterboard partitions in an open floor'],
};

export default () => [
  metier({
    id: 'cloisons', file: 'cloisons.html', devis: 'devis.html?travaux=cloisons',
    titre: ['Cloisons', 'Partitions'],
    desc: 'Cloisons amovibles, vitrées, acier, aluminium, bois, mobiles, box de confidentialité, cloisons sanitaires : fourniture et pose par nos propres équipes en Suisse romande.',
    h1: ['Cloisons <span class="serif">sur mesure.</span>', 'Bespoke <span class="serif">partitions.</span>'],
    lead: ['Amovibles, mobiles, vitrées, bord à bord, coupe-feu, pleines ou en plâtrerie : nous fournissons et posons les cloisons de vos surfaces d’activité.', 'Demountable, movable, glazed, frameless, fire-rated, solid or plasterboard: we supply and install the partitions of your business premises.'],
    cta: ['Devis pour des cloisons', 'Quote for partitions'],
    hero: ['collections/bois-06', 'Salles de réunion fermées par des cloisons vitrées à cadres en bois clair', 'Meeting rooms enclosed by glazed partitions with light timber frames'],
    points: [
      ['Lumière', 'Les cloisons vitrées laissent la lumière naturelle traverser librement vos espaces.', 'Light', 'Glazed partitions let natural light travel freely through your spaces.'],
      ['Acoustique', 'Simple ou double vitrage, parois pleines : des environnements calmes, propices à la concentration.', 'Acoustics', 'Single or double glazing, solid panels: calm environments that help people focus.'],
      ['Modularité', 'Fixes mais démontables, ou mobiles : vos surfaces suivent l’évolution de vos équipes.', 'Flexibility', 'Fixed yet demountable, or movable: your floor space follows your teams as they change.'],
    ],
    h2: ['Neuf familles, <span class="serif">une même pose.</span>', 'Nine families, <span class="serif">one installation team.</span>'],
    lead2: ['Différents styles et configurations, de la gamme standard au haut de gamme, pour structurer l’espace sans le fermer.', 'Different styles and configurations, from standard to premium ranges, to structure a space without closing it off.'],
    familles: [
      { id: 'amovibles', court: ['Amovibles', 'Demountable'], t: ['Cloisons amovibles, <span class="serif">vitrées ou pleines</span>', 'Demountable partitions, <span class="serif">glazed or solid</span>'],
        p: ['Fixes mais démontables. Les cloisons amovibles vitrées sont fixées au plafond, au sol et aux murs par un cadre en aluminium ou en acier ; elles structurent vos espaces de travail en gardant un côté ouvert. Les cloisons pleines, sur ossature, se séparent par des parcloses ou se posent bord à bord.', 'Fixed yet demountable. Glazed demountable partitions are fastened to the ceiling, floor and walls by an aluminium or steel frame; they structure your workspaces while keeping them open. Solid partitions, on a frame, are joined by cover strips or installed edge to edge.'],
        plus: [['Le + : coulissante, suspendue ou fixée au sol, pour la modularité.', 'The plus: sliding, suspended or floor-fixed, for flexibility.'], ['Le + : un tableau blanc ou une imposte vitrée intégrés à la cloison pleine, pour la luminosité.', 'The plus: a whiteboard or a glazed strip built into the solid partition, for more light.']],
        imgs: [['collections/alu-01', 'Salles de réunion vitrées autour d’un salon d’attente', 'Glazed meeting rooms around a waiting lounge'], ['collections/alu-04', 'Bureau vitré en angle avec vue sur la ville', 'Corner glazed office with a city view'], ['collections/alu-05', 'Salle de réunion vitrée à angle, mur graphique rouge', 'Corner glazed meeting room with a red graphic wall']] },
      { id: 'acier', court: ['Acier', 'Steel'], t: ['Cloisons <span class="serif">acier</span>', '<span class="serif">Steel</span> partitions'],
        p: ['Des profils fins et rigides, pour de grandes hauteurs vitrées, des portes battantes ou coulissantes et un dessin très net, de l’atelier à la salle de conseil.', 'Slim, rigid profiles for tall glazed heights, hinged or sliding doors and a crisp line, from the workshop to the boardroom.'],
        chips: [['Simple ou double vitrage', 'Single or double glazing'], ['Portes intégrées', 'Integrated doors'], ['Grandes hauteurs', 'Tall heights']],
        imgs: [['collections/acier-01', 'Salle de conseil en double hauteur fermée par une cloison vitrée acier', 'Double-height boardroom enclosed by a steel glazed partition'], ['collections/acier-02', 'Couloir bordé de cloisons vitrées, salle de réunion à droite', 'Corridor lined with glazed partitions, meeting room on the right'], ['collections/acier-04', 'Mezzanine avec cloisons vitrées et plafond en lames de bois', 'Mezzanine with glazed partitions and a timber slat ceiling']] },
      { id: 'aluminium', court: ['Aluminium', 'Aluminium'], t: ['Cloisons <span class="serif">aluminium</span>', '<span class="serif">Aluminium</span> partitions'],
        p: ['La cloison de référence des plateaux tertiaires : légère, précise, déclinable en vitrage bord à bord, avec stores intégrés ou bandes dépolies.', 'The reference partition for office floors: light, precise, available as frameless glazing, with built-in blinds or frosted bands.'],
        chips: [['Bord à bord', 'Frameless'], ['Stores intégrés', 'Built-in blinds'], ['Vitrophanie', 'Manifestation film']],
        imgs: [['collections/alu-02', 'Salle de réunion vitrée d’angle sur un parquet en chevrons', 'Corner glazed meeting room on a herringbone parquet floor'], ['collections/alu-03', 'Hall d’étage avec cloisons vitrées et habillages sombres', 'Floor lobby with glazed partitions and dark cladding']] },
      { id: 'bois', court: ['Bois', 'Timber'], t: ['Cloisons <span class="serif">bois</span>', '<span class="serif">Timber</span> partitions'],
        p: ['Cadres en bois massif ou plaqué, portes pleines assorties, parois courbes en lames : le bois réchauffe l’espace et dialogue avec le verre.', 'Solid or veneered timber frames, matching solid doors, curved slatted walls: timber warms up the space and pairs naturally with glass.'],
        chips: [['Cadres bois', 'Timber frames'], ['Portes pleines', 'Solid doors'], ['Parois courbes', 'Curved walls']],
        imgs: [['collections/bois-01', 'Paroi courbe en lames de bois le long d’un couloir vitré', 'Curved timber slat wall along a glazed corridor'], ['collections/bois-02', 'Salle de réunion aux angles vitrés arrondis, cadres bois', 'Meeting room with rounded glazed corners and timber frames'], ['collections/bois-03', 'Accueil habillé de noyer avec banque blanche', 'Reception clad in walnut with a white desk']] },
      { id: 'mobiles', court: ['Mobiles', 'Movable'], t: ['Cloisons mobiles, <span class="serif">pleines ou vitrées</span>', 'Movable walls, <span class="serif">solid or glazed</span>'],
        p: ['En toute modularité, pour s’ouvrir et se fermer. Les cloisons mobiles permettent de mieux gérer vos surfaces et d’adapter une salle à des besoins qui changent dans la journée.', 'Fully modular, to open and close. Movable walls help you manage your floor space and adapt a room to needs that change through the day.'],
        plus: [['Le + : coulissantes, isolantes, plusieurs finitions, panneaux simples, accordéons ou pliants.', 'The plus: sliding, insulating, several finishes, single, accordion or folding panels.'], ['Le + : en version vitrée, simple ou double vitrage, avec intégration de stores.', 'The plus: glazed versions in single or double glazing, with built-in blinds.']],
        imgs: [['collections/mobiles-01', 'Salle de réunion divisée par des panneaux mobiles pivotants', 'Meeting room divided by pivoting movable panels'], ['collections/mobiles-03', 'Un poseur de Swiss Cloisons Solutions manœuvre un panneau mobile', 'A Swiss Cloisons Solutions fitter operating a movable panel'], ['collections/mobiles-02', 'Cloison mobile vitrée ouvrant une salle de formation', 'Glazed movable wall opening onto a training room']] },
      { id: 'seches', court: ['Sèches', 'Drywall'], t: ['Cloisons sèches <span class="serif">et décoratives</span>', 'Drywall <span class="serif">and decorative partitions</span>'],
        p: ['En plaques de plâtre sur rails, les cloisons sèches s’adaptent à tous les types d’espaces ; leurs performances acoustiques, thermiques et leur résistance au feu dépendent de la composition retenue. Elles se combinent avec une touche décorative : tissu, bois, fibre, aluminium ou végétal.', 'Made of plasterboard on tracks, drywall partitions suit every type of space; their acoustic and thermal performance and fire resistance depend on the chosen build-up. They can be combined with a decorative touch: fabric, timber, fibre, aluminium or planting.'],
        chips: [['Tissu', 'Fabric'], ['Bois', 'Timber'], ['Fibre', 'Fibre'], ['Aluminium', 'Aluminium'], ['Végétale', 'Planted']],
        imgs: [['collections/platrerie-02', 'Local vitré en allège sur une cloison de plâtrerie blanche', 'Glazed room above a white plasterboard dado wall'], ['collections/acoustique-03', 'Petite salle de réunion à paroi acoustique grise', 'Small meeting room with a grey acoustic wall']] },
      { id: 'box', court: ['Box', 'Booths'], t: ['Box de <span class="serif">confidentialité</span>', 'Privacy <span class="serif">booths</span>'],
        p: ['Pour un retour au calme dans votre open space : créez un espace dans l’espace grâce aux cabines, phone ou meeting booth. Parois, ventilation, tablette, éclairage et prises sont intégrés ; chaise, tabouret, tissu intérieur et couleurs se choisissent.', 'To bring calm back to your open-plan office: create a room within the room with phone or meeting booths. Walls, ventilation, shelf, lighting and sockets are built in; chair, stool, interior fabric and colours are yours to choose.'],
        chips: [['1 personne', '1 person'], ['1 à 6 personnes', '1 to 6 people'], ['Personnalisable', 'Customisable']],
        imgs: [['collections/box-01', 'Cabines acoustiques colorées dans un espace de travail ouvert', 'Colourful acoustic booths in an open workspace'], ['collections/box-03', 'Cabine téléphonique verte ouverte, banquette en bois', 'Open green phone booth beside a timber bench'], ['collections/box-02', 'Box de réunion à paroi jaune dans un open space', 'Meeting booth with a yellow wall in an open-plan office']] },
      { id: 'acoustique', court: ['Acoustique', 'Acoustic'], t: ['Panneaux acoustiques <span class="serif">muraux</span>', 'Acoustic <span class="serif">wall panels</span>'],
        p: ['Des panneaux muraux pour corriger la réverbération d’une salle de réunion ou d’un plateau, et lui donner une couleur.', 'Wall panels to correct reverberation in a meeting room or on an open floor, and to give it colour.'],
        imgs: [['collections/acoustique-01', 'Salle de réunion à mur acoustique vert et grande table ovale', 'Meeting room with a green acoustic wall and a large oval table'], ['collections/acoustique-02', 'Salle de réunion à mur et poteau acoustiques rouges', 'Meeting room with a red acoustic wall and column']] },
      { id: 'sanitaires', court: ['Sanitaires', 'Washrooms'], t: ['Cloisons sanitaires <span class="serif">et vestiaires</span>', 'Washroom cubicles <span class="serif">and lockers</span>'],
        p: ['Cabines, casiers et bancs pour les sanitaires et les vestiaires de vos sites : bandeau de façade, paumelles, pieds réglables, verrous et poignées, dans la couleur de votre choix.', 'Cubicles, lockers and benches for the washrooms and changing rooms of your sites: head rail, hinges, adjustable feet, locks and handles, in the colour of your choice.'],
        imgs: [['collections/sanitaires-01', 'Cabines sanitaires bleues', 'Blue washroom cubicles'], ['collections/sanitaires-03', 'Casiers bleus avec banc dans un vestiaire', 'Blue lockers with a bench in a changing room'], ['collections/sanitaires-02', 'Cabines sanitaires sombres le long d’un mur en pierre', 'Dark washroom cubicles along a stone wall']] },
    ],
    marques: [['CERENN (FR)', 'Cloisons aluminium et acier', 'Aluminium and steel partitions'], ['BAMER (PT)', 'Cloisons bois', 'Timber partitions'], ['APTILIA (CH)', 'Menuiserie bois et cloisons', 'Joinery and partitions'], ['QOVANS (FR)', 'Cloisons aluminium, sanitaires, sublimation', 'Aluminium partitions, washrooms, sublimation printing'], ['RHÔNE ALPES GLASS (FR)', 'Verre', 'Glass'], ['ARCHISONIC (CH)', 'Acoustique', 'Acoustics']],
    appel: ['Un projet de <span class="serif">cloisons ?</span>', 'A <span class="serif">partition</span> project?'],
  }),

  metier({
    id: 'plafonds', file: 'plafonds.html', devis: 'devis.html?travaux=plafonds',
    titre: ['Faux plafonds', 'Suspended ceilings'],
    desc: 'Faux plafonds métalliques, îlots acoustiques, plafonds actifs, dalles en fibres, plâtre et plafonds décoratifs : fourniture et pose en Suisse romande.',
    h1: ['Faux <span class="serif">plafonds.</span>', 'Suspended <span class="serif">ceilings.</span>'],
    lead: ['Métallique, îlot, actif, fibre, acoustique, dalle, staff, plâtre ou décoratif : nous réalisons des plafonds fonctionnels et durables pour vos surfaces d’activité.', 'Metal, raft, active, fibre, acoustic, tile, staff, plaster or decorative: we build functional, lasting ceilings for your business premises.'],
    cta: ['Devis pour des plafonds', 'Quote for ceilings'],
    hero: ['collections/plafonds-01', 'Îlots acoustiques ronds et luminaires annulaires au-dessus d’un espace de restauration', 'Round acoustic rafts and ring lights above a dining area'],
    points: [
      ['Technique', 'Le plafond dissimule câbles, gaines et conduits, et intègre l’éclairage ou la climatisation.', 'Services', 'The ceiling hides cables, ducts and pipes, and integrates lighting or air conditioning.'],
      ['Acoustique', 'Dalles perforées, fibres, îlots : le traitement acoustique se choisit selon l’usage de la pièce.', 'Acoustics', 'Perforated tiles, fibres, rafts: acoustic treatment is chosen to suit how the room is used.'],
      ['Esthétique', 'De nombreux dessins, couleurs et finitions, pour un plafond qui participe au projet.', 'Looks', 'Many patterns, colours and finishes, for a ceiling that is part of the design.'],
    ],
    h2: ['Cinq familles <span class="serif">de plafonds.</span>', 'Five families <span class="serif">of ceilings.</span>'],
    lead2: ['Les faux plafonds permettent de rénover un plafond usé, de réduire la hauteur d’une pièce, de cacher les réseaux et s’adaptent à tout type de structure.', 'Suspended ceilings refresh a tired ceiling, lower a room’s height, hide services and adapt to any type of structure.'],
    familles: [
      { id: 'ilots', court: ['Îlots', 'Rafts'], t: ['Îlots <span class="serif">flottants</span>', 'Floating <span class="serif">rafts</span>'],
        p: ['Suspendus par une tige ou un filin réglable, les îlots créent un confort acoustique là où il est utile. En textile, en métal ou en PET, ils s’assortissent à votre logo, à votre mobilier ou à votre revêtement de sol.', 'Hung from an adjustable rod or cable, rafts bring acoustic comfort where it is needed. In fabric, metal or PET, they can match your logo, your furniture or your flooring.'],
        chips: [['Textile', 'Fabric'], ['Métal', 'Metal'], ['PET', 'PET']],
        imgs: [['collections/plafonds-03', 'Îlots ronds blancs sous une charpente apparente', 'White round rafts under an exposed structure'], ['collections/plafonds-01', 'Îlots et luminaires annulaires, vue d’ensemble', 'Rafts and ring lights, overall view']] },
      { id: 'metal', court: ['Métal', 'Metal'], t: ['Plafonds <span class="serif">métalliques</span>', '<span class="serif">Metal</span> ceilings'],
        p: ['Bacs ou dalles en métal ou en aluminium, à structure visible ou cachée, basculants pour accéder aux réseaux. Finition lisse ou perforée pour l’acoustique ; une résistance au feu EI30 ou EI60 est possible selon le système.', 'Metal or aluminium trays or tiles, with a visible or concealed grid, hinged for access to services. Smooth or perforated finish for acoustics; EI30 or EI60 fire resistance is possible depending on the system.'],
        chips: [['Structure visible ou cachée', 'Visible or concealed grid'], ['Lisse ou perforé', 'Smooth or perforated'], ['Bacs basculants', 'Hinged trays']],
        imgs: [['collections/plafonds-02', 'Plafond en dalles blanches avec luminaires encastrés dans un salon', 'White tile ceiling with recessed lights in a lounge'], ['collections/plafonds-05', 'Dalle de plafond blanche à diffuseur d’air découpé', 'White ceiling tile with a cut-out air diffuser']] },
      { id: 'actifs', court: ['Actifs', 'Active'], t: ['Plafonds <span class="serif">actifs</span>', '<span class="serif">Active</span> ceilings'],
        p: ['Pour une répartition régulière de la température : le chaud et le froid agissent par rayonnement depuis des bacs en acier, en aluminium ou en plaque de plâtre renforcée. Des profils perforés améliorent aussi l’acoustique.', 'For an even temperature: heating and cooling work by radiation from steel, aluminium or reinforced plasterboard panels. Perforated profiles also improve acoustics.'],
        chips: [['Chaud et froid', 'Heating and cooling'], ['Rayonnement', 'Radiant']],
        imgs: [['collections/plafonds-04', 'Plafond en dalles blanches sous une verrière', 'White tile ceiling under a skylight']] },
      { id: 'fibres', court: ['Fibres et plâtre', 'Fibre and plaster'], t: ['Dalles en fibres <span class="serif">et plâtre</span>', 'Fibre tiles <span class="serif">and plaster</span>'],
        p: ['La fibre minérale, suspendue, apporte absorption acoustique et isolation ; la fibre de bois peut être doublée d’un isolant. Le plafond en plaque de plâtre, lissé, offre une surface plane et homogène et accueille les éclairages encastrés.', 'Suspended mineral fibre brings sound absorption and insulation; wood fibre can be backed with insulation. Skimmed plasterboard ceilings give a flat, even surface and take recessed lighting.'],
        chips: [['Fibre minérale', 'Mineral fibre'], ['Fibre bois', 'Wood fibre'], ['Plaque de plâtre', 'Plasterboard']],
        imgs: [['collections/acier-04', 'Plafond en dalles de fibre bois au-dessus d’une mezzanine', 'Wood fibre tile ceiling above a mezzanine'], ['collections/platrerie-01', 'Plafond en plâtre lisse sur un plateau ouvert', 'Smooth plaster ceiling over an open floor']] },
      { id: 'decoratifs', court: ['Décoratifs', 'Decorative'], t: ['Plafonds <span class="serif">décoratifs</span>', '<span class="serif">Decorative</span> ceilings'],
        p: ['Le bois, pour son acoustique et son côté décoratif ; la toile tendue, pour sa légèreté ; le verre, puits de lumière par sa transparence.', 'Timber for its acoustics and decorative character; stretch fabric for its lightness; glass as a light well, thanks to its transparency.'],
        chips: [['Bois', 'Timber'], ['Toile tendue', 'Stretch fabric'], ['Verre', 'Glass']],
        imgs: [['collections/bois-01', 'Ligne lumineuse encastrée dans un plafond sombre, paroi en bois', 'Recessed light line in a dark ceiling beside a timber wall'], ['collections/alu-01', 'Plafond à caissons lumineux au-dessus d’un salon', 'Coffered luminous ceiling above a lounge']] },
    ],
    marques: [['LA MATERIOTECH (CH)', 'Plafonds', 'Ceilings'], ['ARCHISONIC (CH)', 'Acoustique', 'Acoustics'], ['HGC (PT)', 'Plâtrerie et peinture', 'Plastering and painting']],
    appel: ['Un projet de <span class="serif">plafonds ?</span>', 'A <span class="serif">ceiling</span> project?'],
  }),

  metier({
    id: 'planchers', file: 'planchers-sols.html', devis: 'devis.html?travaux=planchers',
    titre: ['Planchers techniques et revêtements de sol', 'Raised floors and flooring'],
    desc: 'Planchers techniques surélevés et revêtements de sol (moquette, parquet, PVC, carrelage) pour bureaux, laboratoires, data centers et surfaces commerciales en Suisse romande.',
    h1: ['Planchers <span class="serif">et sols.</span>', 'Floors <span class="serif">and flooring.</span>'],
    lead: ['Planchers techniques surélevés et revêtements de sol : des dalles démontables, avec le revêtement de votre choix, pour faire passer câbles, air et fluides sous vos pieds.', 'Raised access floors and floor coverings: removable panels, with the finish of your choice, so that cables, air and pipes run under your feet.'],
    cta: ['Devis pour des planchers', 'Quote for floors'],
    hero: ['collections/sols-01', 'Sol stratifié foncé et moquette claire dans un espace de détente', 'Dark laminate floor and light carpet in a lounge area'],
    points: [
      ['Rapidité', 'Démontage rapide à l’aide de simples ventouses, ou de griffes de levage pour les surfaces textiles.', 'Speed', 'Quick removal with simple suction lifters, or lifting claws for textile finishes.'],
      ['Technicité', 'Isolation thermique ou acoustique, coupe-feu, charges admissibles : le plancher répond à plusieurs exigences techniques.', 'Performance', 'Thermal or acoustic insulation, fire rating, load capacity: the floor meets several technical requirements.'],
      ['Adaptabilité', 'Bureaux, laboratoires, data centers, studios, locaux techniques, surfaces industrielles ou commerciales.', 'Adaptability', 'Offices, laboratories, data centres, studios, plant rooms, industrial or retail premises.'],
    ],
    h2: ['Le plancher, <span class="serif">puis ce qui le couvre.</span>', 'The floor, <span class="serif">then what covers it.</span>'],
    lead2: ['Surélevé pour laisser un plénum entre la dalle et le plancher existant, le faux plancher se compose de dalles, de traverses et de vérins réglables.', 'Raised to leave a void between the panels and the existing slab, an access floor is made of panels, stringers and adjustable pedestals.'],
    familles: [
      { id: 'technique', court: ['Plancher technique', 'Access floor'], t: ['Plancher <span class="serif">technique</span>', 'Raised <span class="serif">access floor</span>'],
        p: ['Dalles en bois ou en sulfate de calcium, démontables, ou dalle rainurée et crêtée, fixe. Sous-face en acier pour augmenter la charge admissible, traverses métalliques pour la stabilité, vérins réglables en plusieurs hauteurs.', 'Removable timber or calcium sulphate panels, or a fixed grooved panel. Steel underside to increase load capacity, metal stringers for stability, pedestals adjustable to several heights.'],
        chips: [['Dalles bois', 'Timber panels'], ['Sulfate de calcium', 'Calcium sulphate'], ['Vérins réglables', 'Adjustable pedestals']],
        imgs: [['metiers/planchers', 'Plancher technique sur vérins avec gaines, chantier AXA à Genève', 'Raised floor on pedestals with ducts, AXA site in Geneva'], ['matieres/03', 'Vérin réglable de plancher technique, chantier AXA', 'Adjustable raised-floor pedestal, AXA site']] },
      { id: 'moquette', court: ['Moquette', 'Carpet'], t: ['Moquette <span class="serif">en dalles</span>', 'Carpet <span class="serif">tiles</span>'],
        p: ['Collée en usine sur la dalle ou posée après installation, la moquette améliore le confort phonique et se remplace dalle par dalle.', 'Factory-bonded to the panel or laid after installation, carpet improves acoustic comfort and can be replaced tile by tile.'],
        imgs: [['collections/sols-02', 'Grand plateau livré avec une moquette grise', 'Large floor handed over with a grey carpet'], ['collections/sols-03', 'Escalier habillé de moquette grise avec nez de marche', 'Staircase finished in grey carpet with nosings']] },
      { id: 'durs', court: ['Parquet, PVC, carrelage', 'Wood, vinyl, tile'], t: ['Parquet, PVC <span class="serif">et carrelage</span>', 'Wood, vinyl <span class="serif">and tile</span>'],
        p: ['Le revêtement couvre le sol, isole vos espaces et devient un élément de décoration ; deux revêtements peuvent s’associer dans une même pièce. Chacun relève d’une classe de réaction au feu, à vérifier selon l’usage du local.', 'Flooring covers the floor, insulates your spaces and becomes part of the décor; two finishes can be combined in the same room. Each has a reaction-to-fire class, to be checked against the use of the room.'],
        chips: [['PVC / vinyle', 'PVC / vinyl'], ['Parquet', 'Wood flooring'], ['Carrelage', 'Tile'], ['Lino', 'Linoleum']],
        imgs: [['collections/sols-01', 'Sol stratifié foncé associé à une moquette claire', 'Dark laminate floor combined with a light carpet'], ['collections/sols-04', 'Sol PVC imitation bois clair dans un bureau', 'Light wood-effect vinyl floor in an office']] },
    ],
    marques: [['INTERFACE (FR)', 'Moquettes et PVC LVT', 'Carpet tiles and LVT'], ['LA MATERIOTECH (CH)', 'Plafonds et revêtements', 'Ceilings and finishes']],
    appel: ['Un projet de <span class="serif">planchers ?</span>', 'A <span class="serif">flooring</span> project?'],
  }),

  metier({
    id: 'platrerie', file: 'platrerie-peinture.html', devis: 'devis.html',
    titre: ['Plâtrerie et peinture', 'Plastering and painting'],
    desc: 'Plâtrerie traditionnelle, doublages, cloisons sèches et finitions de peinture pour vos surfaces d’activité en Suisse romande.',
    h1: ['Plâtrerie <span class="serif">et peinture.</span>', 'Plastering <span class="serif">and painting.</span>'],
    lead: ['Travaux de plâtrerie traditionnelle, doublages, cloisons sèches et finitions de peinture soignées : le quatrième métier de Swiss Cloisons Solutions, pour livrer un espace fini.', 'Traditional plastering, linings, drywall partitions and careful paint finishes: Swiss Cloisons Solutions’ fourth trade, to hand over a finished space.'],
    cta: ['Demander un devis', 'Request a quote'],
    hero: ['collections/platrerie-01', 'Plateau ouvert aux murs peints en blanc, poteaux rouges et volumes en plâtrerie', 'Open floor with white painted walls, red columns and plasterboard volumes'],
    points: [
      ['Un seul chantier', 'Cloisons, plafonds, plâtrerie et peinture se coordonnent dans une même équipe, sans passage de relais.', 'One site', 'Partitions, ceilings, plastering and painting are coordinated within one team, with no hand-over.'],
      ['Finitions', 'Enduits, bandes, ponçage et peinture : la qualité se joue dans le dernier millimètre.', 'Finishes', 'Skim coats, joints, sanding and paint: quality is decided in the last millimetre.'],
      ['Site occupé', 'Nous intervenons aussi en zone occupée, en maîtrisant poussière, bruit et propreté.', 'Occupied sites', 'We also work in occupied areas, keeping dust, noise and cleanliness under control.'],
    ],
    h2: ['Du brut <span class="serif">au fini.</span>', 'From bare <span class="serif">to finished.</span>'],
    lead2: ['Le choix entre cloisons pleines en carreaux de plâtre et cloisons sèches sur rails dépend du lieu de pose, du type de sol et de vos attentes en matière d’isolation.', 'Choosing between solid plaster block walls and drywall on tracks depends on the location, the type of floor and your insulation requirements.'],
    familles: [
      { id: 'platrerie', court: ['Plâtrerie', 'Plastering'], t: ['Plâtrerie <span class="serif">et doublages</span>', 'Plastering <span class="serif">and linings</span>'],
        p: ['Cloisons en plaques de plâtre sur ossature, doublages de murs, habillages de poteaux et de gaines, volumes sur mesure : la plâtrerie donne sa forme à l’espace.', 'Plasterboard partitions on framing, wall linings, column and duct casings, bespoke volumes: plastering gives the space its shape.'],
        chips: [['Cloisons sèches', 'Drywall'], ['Doublages', 'Linings'], ['Habillages', 'Casings']],
        imgs: [['collections/platrerie-03', 'Couloir en fin de chantier, cloisons de plâtrerie blanches et portes', 'Corridor at the end of the works, white plasterboard partitions and doors'], ['collections/platrerie-02', 'Local technique vitré monté sur allège en plâtrerie', 'Glazed plant room built on a plasterboard dado']] },
      { id: 'peinture', court: ['Peinture', 'Painting'], t: ['Peinture <span class="serif">et finitions</span>', 'Painting <span class="serif">and finishes</span>'],
        p: ['Murs, plafonds et poteaux peints, aplats de couleur qui signent un plateau : la peinture termine le chantier et le rend prêt à l’emploi.', 'Painted walls, ceilings and columns, blocks of colour that give a floor its identity: painting completes the works and makes the space ready to use.'],
        imgs: [['collections/platrerie-01', 'Murs blancs et poteaux rouges sur un plateau de bureaux', 'White walls and red columns on an office floor'], ['collections/platrerie-04', 'Poteau rouge et lames de bois sur un mur peint', 'Red column and timber slats on a painted wall']] },
    ],
    marques: [['HGC (PT)', 'Plâtrerie et peinture', 'Plastering and painting'], ['LA MATERIOTECH (CH)', 'Plafonds', 'Ceilings']],
    appel: ['Un projet de <span class="serif">finitions ?</span>', 'A <span class="serif">finishing</span> project?'],
  }),
];
