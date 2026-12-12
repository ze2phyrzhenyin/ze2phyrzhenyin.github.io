export default {
  nav: 'Accueil',
  title: 'Accueil',
  h1: 'Guide vidéo <br>3D et IA',
  doors: {'3d': 'Vidéo 3D', ai: 'Vidéo IA'},
  play: "Voir le film d'exemple",
  filmLabel: "Film d'exemple « Trois oranges », 8 secondes, avec son",
  close: 'Fermer',
  viewsLabel: 'Changer de version',
  views: {final: 'Film fini', grey: 'Maquette grise'},
  heroAlt: "Un bol en céladon et trois oranges devant un mur sombre, la lumière d'une fenêtre en biais sur le mur",
  updated: 'Mise à jour du 13 décembre 2026, troisième édition',
  routesTitle: 'Deux méthodes',
  routesCompare: 'shot',
  routesAlt: 'Le même plan fait avec les deux méthodes',
  routesLabels: ['Rendu Blender', 'Vidéo de profondeur', 'Wan 2.2'],
  routesCaption: "Même caméra, même mouvement. À gauche, Blender a calculé chaque image. À droite, Wan 2.2 a généré le plan à partir de la première image et d'une vidéo de profondeur, et [a inventé la peau de la dernière orange](#ai/control).",
  routes: {head: ['', 'Vidéo 3D', 'Vidéo IA'], rows: [
    ["D'où vient l'image", "L'agent écrit les scripts de la scène, Blender la rend image par image", 'Vous donnez un prompt et des images de référence, le modèle vidéo sort un clip entier'],
    ['Convient à', 'Produits, architecture, natures mortes, paysages, quand les cotes et les textes doivent être justes', "Jeu d'acteur, cheveux et poils, feu et eau, foules"],
    ['Modifier un détail', 'Changer un nombre et refaire le rendu des images concernées', 'Encadrer la zone à modifier, ou refaire tout le clip'],
    ['Relancer', 'La même image', 'Un résultat différent à chaque fois : faire plusieurs prises, puis choisir'],
    ['Temps et coût', "Du temps de rendu. Une image du film d'exemple prend 22 à 34 secondes sur un M1 Pro", 'Un prix à la seconde. En 720p, Seedance 2.5, Kling 4.0 et Wan 3.0 coûtent 0,10 à 0,30 $ par seconde'],
    ['Difficile', 'Visages, tissus, cheveux et poils', "Continuité d'un plan à l'autre, petits textes et logos, mains qui se touchent"],
    ['Par où commencer', '[Vidéo 3D](#3d)', '[Vidéo IA](#ai)']
  ]},
  both: "Les deux peuvent servir dans un même plan : la maquette grise faite dans Blender fixe la caméra et les déplacements, le modèle vidéo s'occupe de la peau, du tissu et du feu. La méthode est à la section [Guider avec une maquette grise](#ai/control).",
  stageTitle: 'La même image, du fil de fer au film fini',
  stages: {
    wire: ['Découpage', "Caméra, focale, objets, première et dernière image : tout est écrit en chiffres.", 'workflow/shots'],
    clay: ['Maquette grise', "Le rythme et les déplacements se décident ici. Pour une vidéo IA, cette maquette est la référence de mouvement que l'on donne au modèle.", 'workflow/grey'],
    light: ['Lumière', "Tous les objets passent en blanc, et l'on regarde d'abord les clairs et les ombres.", '3d/light'],
    final: ['Film fini', 'Avec les matériaux, la profondeur de champ et l\'étalonnage. La caméra est la même que dans la maquette grise.', 'workflow/look']
  },
  stagesMore: 'Voir cette étape',
  stylesTitle: 'Styles',
  stylesMore: 'Voir tous les styles',
  contentsTitle: 'Sommaire',
  tryTitle: "Faire tourner le film d'exemple",
  trySteps: [
    ['Installer trois logiciels', '[Blender](blender) 5.2 ou plus récent, ffmpeg, et Python avec `numpy` et `pillow`. Dans le terminal, `blender --version` doit afficher un numéro de version.'],
    ['Télécharger le projet et rendre quatre images', "Lancez les commandes ci-dessous depuis le dossier de téléchargement. Le rendu prend moins d'une minute sur un M1 Pro."],
    ["Demander une modification à l'agent", 'Ouvrez Claude Code ou Codex dans le dossier du projet et envoyez ce message.']
  ],
  download: "Télécharger le projet d'exemple",
  tryPrompt: "Lis AGENTS.md. Dans le plan 2, remplace l'orange qui arrive en roulant par un citron vert : un peu plus petit, avec la bonne couleur et la bonne peau, et une rotation recalculée d'après le nouveau rayon. Lance d'abord les tests, puis rends les images 88, 109 et 132, montre-les-moi côte à côte et dis-moi ce que tu as modifié."
};
