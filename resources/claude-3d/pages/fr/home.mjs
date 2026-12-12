export default {
  nav: 'Accueil',
  title: 'Accueil',
  h1: 'La vidéo 3D avec <br>Claude et Codex',
  intro: "L'agent écrit les scripts de la scène, Blender rend image par image, ffmpeg assemble. Ce film de 8 secondes a été fait ainsi, sans télécharger ni modèle ni texture, et son projet peut servir de base au vôtre.",
  download: "Télécharger le projet d'exemple",
  start: 'Commencer par les étapes',
  filmName: 'Trois oranges',
  filmLabel: "Film d'exemple « Trois oranges », 8 secondes, avec son",
  viewsLabel: 'Changer de version',
  views: {final: 'Film fini', grey: 'Maquette grise'},
  routesTitle: 'Choisir une méthode',
  routesLabel: 'Méthode',
  routeFacts: {fit: 'Convient à', get: 'Résultat', cost: 'Contrepartie', start: 'Par où commencer'},
  routes: {
    blender: ['Script Blender', 'Produits, architecture, natures mortes, paysages, quand les cotes et le logo doivent être justes et que des retouches suivront.', 'Un projet dont chaque image peut être recalculée : changez un nombre et relancez le rendu.', 'Le rendu est long. Les visages, les tissus et les cheveux sont difficiles.', "Les [étapes](#workflow/brief), puis le [projet d'exemple](#handbook/kit) à modifier."],
    hybrid: ['Maquette grise et modèle vidéo', "Plans avec un jeu d'acteur, du feu, de l'eau ou une foule.", 'Des clips générés, dont le cadre et les mouvements de caméra viennent de Blender.', '29 à 45 % des points justes dans la maquette se perdent. Chaque clip est à vérifier, et le service se paie à la seconde.', 'La page [Hybride](#hybrid/when).'],
    painted: ["Dessins placés dans l'espace 3D", 'Encre de Chine, illustration, papier découpé, album illustré.', 'Une parallaxe entre le proche et le lointain, en quelques secondes de rendu par image.', 'La caméra ne peut pas passer derrière. Le verre et le métal sont exclus.', 'Le projet [OpenShanshui](openshanshui).'],
    web: ['3D dans une page web', "Le spectateur doit pouvoir faire tourner l'objet, ou la même scène sert à la fois au site et au film.", 'Un même code pour la page et la vidéo.', 'Les ombres douces et le verre sont moins bons que dans Cycles.', '[Three.js](three), exporté image par image avec Remotion.'],
    motion: ['Motion design par le code', "L'image est surtout faite de texte, de graphiques ou d'interfaces, à décliner en plusieurs langues et formats.", 'Un gabarit : de nouveaux paramètres donnent une nouvelle version.', 'Les lumières et les matériaux complexes se font à part.', '[Remotion](remotion) ou [HyperFrames](hyper).'],
    engine: ['Moteur de jeu', 'Grands mondes, films longs, MetaHuman, ou projet qui doit aussi être jouable.', 'Une scène en temps réel, un décor qui sert à plusieurs films.', 'Le projet est lourd et les connecteurs pour agents sont encore expérimentaux.', '[Unreal Engine](unreal) et son [MCP](unrealMcp).'],
    plate: ['Prise de vues réelle et 3D', 'Un produit placé dans une vraie pièce, ou un élément ajouté à un plan filmé.', "L'aspect du réel ; la 3D ne fait que la partie ajoutée.", "Il faut retrouver la caméra et raccorder la lumière. Les plans filmés à la main et très bougés sont difficiles.", 'La dernière ligne du tableau [Météo et matières](#picture/matter), page Image.']
  },
  stagesTitle: 'Étapes et validations',
  stagesHead: ['Étape', 'Livrable', 'Qui valide'],
  stages: [
    ['[Écrire le brief](#workflow/brief)', 'Une page, `BRIEF.md`', ''],
    ['[Écrire le découpage](#workflow/shots)', '`shots.json`, caméras et temps en chiffres', 'Humain'],
    ['[Tester la seconde la plus risquée](#workflow/risk)', 'Quelques images en qualité finale, secondes par image', ''],
    ['[Maquette grise](#workflow/grey)', 'Le film entier en gris, le résultat des contrôles', 'Humain'],
    ["[Images d'essai](#workflow/look)", '2 à 4 images par plan', 'Humain'],
    ['[Relecture](#workflow/review)', "Les remarques d'une autre session, les images avant et après correction", ''],
    ['[Rendu complet](#workflow/final)', "La séquence d'images, contrôlée image par image", ''],
    ['[Son](#delivery/sound)', "La piste son calée sur les numéros d'image", ''],
    ['[Montage et encodage](#workflow/edit)', 'Le master et une version par plateforme', 'Humain'],
    ['[Clôture](#workflow/after)', 'Les leçons reportées dans le gabarit', '']
  ],
  tryTitle: "Faire tourner le film d'exemple",
  trySteps: [
    ['Installer trois logiciels', '[Blender](blender) 5.2 ou plus récent, ffmpeg, et Python avec `numpy` et `pillow`. Dans le terminal, `blender --version` doit afficher un numéro de version.'],
    ['Télécharger le projet et rendre quatre images', "Lancez les commandes ci-dessous depuis le dossier de téléchargement. Le rendu prend moins d'une minute sur un M1 Pro."],
    ["Demander une modification à l'agent", 'Ouvrez Claude Code ou Codex dans le dossier du projet et envoyez ce message.']
  ],
  tryPrompt: "Lis AGENTS.md. Dans le plan 2, remplace l'orange qui arrive en roulant par un citron vert : un peu plus petit, avec la bonne couleur et la bonne peau, et une rotation recalculée d'après le nouveau rayon. Lance d'abord les tests, puis rends les images 88, 109 et 132, montre-les-moi côte à côte et dis-moi ce que tu as modifié.",
  rolesTitle: 'Qui fait quoi',
  roles: [
    ['Claude Code', "Écrit le découpage, les scripts de scène et les outils ; regarde les images fixes et garde un long projet cohérent. Ne voit pas les vidéos et n'entend pas le son."],
    ['Codex', "Peut aussi écrire toute la scène. Dans l'application de bureau, GPT-6.3 Astra regarde les vidéos et écoute le son, ce qui sert à vérifier le rythme et le calage du son sur l'image."],
    ['Humain', 'Décide du sujet, du style et de la version retenue ; regarde le film du début à la fin, avec le son.']
  ],
  rolesMore: "Les commandes, la grille de relecture et le compte rendu d'une vraie relecture sont à la page [Rôles](#agents/crossreview).",
  updated: 'Mise à jour du 12 décembre 2026, deuxième édition'
};
