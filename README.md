# Swiss Cloisons Solutions · maquette v3

Direction « Verre, bois et bleu du logo ». Site statique (HTML, CSS, JavaScript), bilingue français et anglais, prêt pour Vercel sans étape de construction.

## Pages
- `index.html` : accueil (vitre WebGL, quatre métiers, réalisations, avant/après, méthode en cinq étapes, références, carte de Suisse romande, contact)
- `cloisons.html`, `plafonds.html`, `planchers-sols.html`, `platrerie-peinture.html` : une page par métier, avec ses familles de solutions
- `realisations.html` : portfolio (huit projets qui se dévoilent au défilement avec leur nom, 34 références, cinq avis de la brochure 2025)
- `entreprise.html` : histoire, équipe, poseurs, organisation, partenaires, engagements, recrutement et actualités
- `realisation-axa.html` : fiche réalisation AXA
- `devis.html` : demande de devis en cinq étapes (simulée, rien n'est envoyé) ; `devis.html?travaux=cloisons` coche le métier d'avance
- `mentions-legales.html`, `404.html`

## Modifier le site
Les six nouvelles pages, l'en-tête, le menu et le pied de page sont générés :

```bash
node outils/build.mjs
```

- textes et structure des pages : `outils/pages/*.mjs` (français et anglais côte à côte) ;
- en-tête, menu, pied de page, numéro de version `?v=` : `outils/build.mjs` (changer `V` à chaque livraison) ;
- ne pas modifier à la main `cloisons.html`, `plafonds.html`, `planchers-sols.html`, `platrerie-peinture.html`, `realisations.html`, `entreprise.html` ni `assets/js/i18n-pages.js` : la génération suivante les écrase ;
- `index.html`, `devis.html`, `realisation-axa.html`, `mentions-legales.html` et `404.html` restent écrits à la main (anglais dans `assets/js/i18n.js`) ; le générateur n'y remplace que l'en-tête, le menu, le pied de page et la version.

## Sources des contenus (reçus le 8 décembre 2026)
- Brochure 2025 : textes des métiers, équipe, poseurs, avis de clients
- Présentation corporate : dates clés, services, partenaires, zone d'intervention
- Présentation des références : 34 logos
- Collections 2026 : photos des familles de produits
- Politique environnementale v1.1 : encore à l'état de projet

## À fournir ou à confirmer par le client
- Nombre de projets réalisés et surfaces aménagées (emplacement prévu, marqué « à fournir »)
- Lieu et année des projets EIG, IBO, Wellzia, Proximo, PureGym et Memorist ; travaux réalisés chez PureGym
- Fonction de Sylvain Richard : la brochure le dit directeur commercial, la signature de Pierre Gablowski indique « Directeur commercial et administratif »
- Poste à pourvoir, profil et date pour l'annonce de recrutement ; les trois actualités affichées sont des exemples à valider
- Crédits des photos des Collections 2026 : plusieurs semblent venir de fabricants ; elles sont légendées « crédit à confirmer » et ne sont pas présentées comme des chantiers SCS
- Accord de chaque société pour l'usage de son logo
- Validation de la politique environnementale par la direction : le site la présente comme un projet, sans certification
- Zone d'intervention : le compte rendu dit Suisse romande, une diapositive dit « toute la Suisse » ; le site retient la Suisse romande
- Adresse : la brochure 2025 donne encore Perly ; le site retient Carouge (courriel et présentation)
- Mentions légales et politique de confidentialité (nLPD), numéro IDE
- Image de partage `assets/img/partage.jpg` : encore aux couleurs de la v1, à refaire

## À retirer à la mise en ligne définitive
- `noindex` dans chaque page et dans `vercel.json`
- formulaire simulé, mentions « à compléter », « à confirmer », « exemples à valider »

## Bibliothèques hébergées avec le site
- GSAP 3.15 avec ScrollTrigger et SplitText (licence GSAP, gratuite)
- Lenis 1.3.27 (MIT), assemblé depuis les sources
- OGL (MIT), modules utilisés uniquement
- Polices Instrument Sans et Instrument Serif (SIL Open Font License, voir `assets/fonts`)
