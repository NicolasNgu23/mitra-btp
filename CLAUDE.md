@AGENTS.md

# Mitra BTP

Site vitrine en français. Commandes et emplacement du contenu dans `README.md`.

## Règles

- Repo public. Aucune clé, aucun `.env`, aucune donnée privée de l'entreprise ou de ses clients.
- Aucun fait inventé. Une information non confirmée par l'entreprise reste à `null` dans `src/data/site.ts`.
- Textes courts et précis, casse de phrase, sans majuscules décoratives, sans emoji et sans tiret cadratin.
- Couleurs du logo. Un seul accent, le vert `accent`. L'or reste dans le logo.
- Police Instrument Sans resserrée, tailles relevées sur tilesuite.lu (`text-small`, `label`, `body`, `heading`, `title` dans `globals.css`), graisse 500 en petit et 450 en grand. Espacements multiples de 4 px. Icônes Lucide, 16 px, trait 1,5.
- Rayon intérieur = rayon extérieur moins la marge, avec un minimum de 6 px.
- Toute modale passe par `Modal` (croix, clic dehors, Échap, retour du focus).
- Animer seulement `transform`, `opacity`, l'ouverture de la photo d'accueil, la hauteur des cartes de chantiers et le gris des logos clients, et respecter `prefers-reduced-motion`.
- L'accueil reprend l'effet de tilesuite.lu. Le logo géant rétrécit au défilement jusqu'à celui de l'en-tête (`Hero`, `wordmarkAt`), Lenis donne l'inertie. L'image `grands-carreaux.jpg` est générée, ne jamais la présenter comme un chantier de l'entreprise.
- « Nos chantiers » (`ProjectList`, `cardOpening`) reprend « What we do » de cuberto.com, et « Nos réalisations » (`Gallery`) reprend « Selected work ». La photo d'un chantier remplit sa carte, assombrie du côté du texte. Les cartes s'ouvrent au défilement, aussi sur téléphone.
- « De père en fils depuis 25 ans » reprend le haut de page de cuberto.com, et les logos clients (`ClientLogos`) le bandeau de nemo-studio-one.vercel.app.
- Le pied de page (`SiteFooter`, `FooterWordmark`) reprend celui de nemo-studio-one.vercel.app, sur fond clair parce que « Nos réalisations » est déjà sombre. Les cartes de chantiers de sols montrent un sol réel du chantier quand la photo existe, jamais celui d'un autre chantier.
- Textes relus avec redaction-fondee. « Avec » un client, jamais « pour », l'entreprise a pu intervenir en sous-traitance. Le formulaire de devis est dans le pied de page. Sur téléphone, le menu occupe toute la page, propose d'appeler, d'écrire et mène au formulaire. Sans coordonnées confirmées, il affiche « Téléphone à venir » et « Email à venir ».
- Avant un push, lint, typecheck, tests, build et parcours e2e au vert.
