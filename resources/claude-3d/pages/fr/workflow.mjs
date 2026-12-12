export default {
  nav: 'Étapes',
  title: 'Étapes',
  heroAlt: "Les 192 images du film d'exemple assemblées en un mur",
  sections: [
    {id: 'brief', title: 'Écrire le brief', blocks: [
      "Écrivez d'abord une page, `BRIEF.md`, que les deux agents liront. Ce qui n'est pas décidé y est noté « à définir » et reste à trancher par un humain.",
      {table: {head: ['Rubrique', 'À écrire', "Dans le film d'exemple"], rows: [
        ['Durée et format', 'Nombre de secondes, dimensions, cadence', '8 secondes, 1920 × 1080, 24 images/s'],
        ['Diffusion', 'Plateforme, horizontal ou vertical, compréhensible ou non sans le son', 'Page web, se regarde avec ou sans le son'],
        ['En une phrase', 'Ce que le spectateur pourra raconter après le film', "Dans la lumière du matin, une orange arrive en roulant, puis le soleil se cache derrière un nuage"],
        ['Doit être exact', 'Cotes du produit, logo, couleurs, textes', "L'orange touche la table et roule sans glisser"],
        ['Ne doit pas apparaître', "Personnes, logos d'autrui, une couleur précise", 'Texte, personnes, logos'],
        ['Fichiers à livrer', 'Film fini, projet, liste des ressources', 'Les trois'],
        ['Qui décide', "Les moments où l'on s'arrête pour attendre un avis", "Découpage, maquette grise, images d'essai, film fini"]
      ]}},
      {split: [
        ['Si la rubrique « Doit être exact » est bien remplie, choisissez la 3D.', "Si rien ne doit être juste au millimètre et qu'il y a des personnes, des animaux, de l'eau ou du feu, essayez d'abord la génération."]
      ]},
      {gate: ['`BRIEF.md`', "Une personne extérieure au projet le lit et sait dire de quoi parle le film.", "Écrire « cinématographique » ou « grandiose ». L'agent comble le vide avec son éclairage et sa focale par défaut. Indiquez plutôt d'où vient la lumière, la focale en millimètres et le nombre de couleurs."]}
    ]},
    {id: 'references', title: 'Réunir des références', blocks: [
      "Quatre à six images suffisent. Ne prenez qu'une chose dans chacune : la couleur, la direction de la lumière, la matière, la taille de l'espace ou le type de mouvement. Notez laquelle à côté de l'image. Si vous ne savez pas encore quel aspect donner au film, choisissez d'abord parmi les [Styles](#styles).",
      {styles: 'film16 neoncity ukiyoe felt'},
      {split: [
        ["Pour ce dont la forme se décrit mal, un personnage ou une plante, faites d'abord une image avec un modèle d'image, validez-la, puis modélisez d'après elle. Le [guide SVG et 3D](openaiSvg3d) d'OpenAI suit le même ordre.", "L'image de référence entre directement dans le modèle. Une capture de film donne un résultat très ressemblant, et elle déclenche aussi le contrôle des droits d'auteur. Le média ifanr s'y est heurté pour son film de fan : il n'a gardé que les couleurs et la sensation d'espace, et a refait tous les personnages et tous les costumes ([récit](ifanr))."]
      ]},
      "Pour obtenir un certain mouvement, donnez un court extrait vidéo qui le contient. Pour Claude, convertissez-le en images fixes avec leur temps.",
      {gate: ["Images de référence, ce qu'on prend dans chacune, provenance et auteur", "Pour chaque plan, on peut montrer une image et dire « la lumière comme ici ».", "Une seule image sert de modèle pour tout, et l'on finit par copier aussi sa composition."]}
    ]},
    {id: 'shots', title: 'Écrire le découpage', blocks: [
      "Le découpage s'écrit en JSON : un humain peut le lire et les scripts le lisent directement. La position de caméra, le point visé, la focale, la première et la dernière image sont des nombres ; les objets présents à l'image forment une liste.",
      "VibePrevisBench a testé 11 agents : 66 % des contre-plongées de la référence sont devenues des vues à hauteur d'œil, et 4 % seulement des orbites sont restées des orbites. Les objets cités seulement dans une phrase manquaient dans 35 % des cas, contre 11 % pour les objets donnés en liste ([article](vibeprevis)).",
      {code: 'shot'},
      "`purpose` dit ce que le spectateur voit changer dans ce plan. `accept` contient des critères auxquels on répond par oui ou par non. Écrivez aussi vers où le sujet est tourné à la fin : quelqu'un a fait faire trois fois le même plan à Astra, les 18 contrôles étaient bons, mais l'orientation à l'image différait de 180 degrés ([compte rendu de Kingy](kingy)).",
      {split: [
        ['La position de caméra est une suite de coordonnées, en mètres. Le script place la caméra à partir de ces nombres.', "La caméra se décrit en mots : « 24 mm, à 1 mètre du sol, travelling d'accompagnement de gauche à droite ». Un clip ne dépasse pas la durée maximale du modèle, et 15 secondes contiennent trois ou quatre actions complètes au plus."]
      ]},
      {gate: ['`shots.json`', "Une action et un mouvement de caméra par plan, un total d'images égal à la durée du film, des critères auxquels on répond par oui ou par non.", "Citer un accessoire dans une phrase d'ambiance. Il manquera à l'image."]}
    ]},
    {id: 'risk', title: 'Tester la seconde la plus risquée', blocks: [
      "Eau, tissu, mains, bris, milliers d'objets, style jamais essayé : faites d'abord les 1 à 3 secondes les plus difficiles du film. Si elles ne marchent pas, changez de technique ou de découpage à ce moment-là. La suite n'est pas commencée, aucun travail n'est perdu.",
      {table: {head: ['Difficulté', "À essayer d'abord", 'Sinon'], rows: [
        ["Jeu d'acteur", "Un modèle vidéo, avec une image validée et l'action écrite seconde par seconde", 'Silhouette, gros plan sur les mains, personnage de dos'],
        ['Tissu et objets souples', 'Dans Blender, imposer le solveur et précalculer (bake) dans un fichier', 'Confier le plan à un modèle vidéo, ou laisser le tissu immobile sous une lumière qui bouge'],
        ['Eau de près', 'Rendre 5 images, regarder le bruit et le temps par image ; demander en même temps un clip à un modèle vidéo', "Une surface d'eau lointaine, traduite par les reflets et les rides"],
        ['Grandes étendues de nuages ou de brouillard', "Photo d'un vrai ciel et passe Mist", "Volumétrique, seulement dans les plans où l'on doit voir les rayons"],
        ['Bris', "Fragments découpés à l'avance, corps rigides précalculés", "Couper sur l'image de l'impact"],
        ["Texte à l'écran, logo", 'Les faire dans Blender, ou les ajouter en postproduction', 'Ne pas faire écrire de texte au modèle vidéo'],
        ['Visage que le spectateur connaît', 'Obtenir un accord écrit, puis partir d\'un scan ou d\'images de référence', 'Personnage stylisé']
      ]}},
      {gate: ['Un court essai en qualité finale, avec le temps par image ou le prix à la seconde', "La personne qui décide l'a vu et accepte cette technique.", "Ne noter que le temps de la première image. Elle comprend la compilation des shaders : comptez à partir de la deuxième."]}
    ]},
    {id: 'grey', title: 'Maquette grise et animatique', blocks: [
      "Assemblez d'abord tout le film en version sommaire, avec un son provisoire, et regardez-le du début à la fin. Les cadres, le rythme et les points de coupe se décident ici. Il n'est pas encore question de couleurs ni de matériaux.",
      {compare: 'grey', alt: "La même image du plan 2 du film d'exemple", labels: ['Maquette grise', 'Film fini'], caption: "Image 132 du film d'exemple. La caméra et les positions ont été fixées dans la maquette grise et n'ont plus bougé ensuite."},
      {split: [
        ["Un seul matériau gris pour tout le film, en demi-résolution. La maquette du film d'exemple prend 1,1 seconde par image (M1 Pro). Un script mesure si les objets se touchent et s'ils se traversent ; la méthode est à la section [Contrôles de la maquette grise](#3d/grey).", "Une image fixe par plan, montées en animatique à leur durée réelle. Faites aussi une maquette grise quand les déplacements sont complexes, quand il y a plusieurs personnes ou quand le plan suit la musique. Elle servira ensuite de [référence de mouvement](#ai/control)."]
      ]},
      "Un auteur attendait 15 à 30 minutes d'export après chaque modification. Il a compris ensuite que la cause était de traiter ensemble les problèmes de caméra et ceux de matériaux ([Qiita](qiita)).",
      {gate: ["L'animatique complète, avec un son provisoire", "Une personne qui n'a pas lu le découpage la regarde une fois et peut raconter ce qui se passe.", "Commencer les matériaux, ou payer des générations, avant que l'animatique soit validée. Un changement de caméra oblige à refaire tout ce qui suit."]}
    ]},
    {id: 'look', title: "Images d'essai", blocks: [
      "Pour chaque plan, validez une image fixe avant de l'animer. Un tour ne change qu'une catégorie. Gardez les images numérotées de chaque tour et choisissez à la fin en les mettant côte à côte. Les ingénieurs d'Anthropic, quand ils conçoivent des interfaces, retiennent souvent une version du milieu ([article](anthropicHarness)).",
      {split: [
        ["Choisissez 2 à 4 images : la plus claire, la plus sombre, celle où le sujet est le plus proche, celle où le mouvement est le plus ample. Réglez dans cet ordre la lumière, les matériaux, la focale et la profondeur de champ, l'étalonnage. Regardez le dernier tour en taille réelle : dans un test public, l'aperçu en basse résolution semblait bon, mais sur les 500 images du rendu final, 190 avaient des couleurs non conformes ([notes de production](agentDemosGrand)).", "Faites la première image de chaque plan avec un modèle d'image, d'après les planches de référence des personnages et des décors. Réglez dans cette image 90 % de la lumière et de la couleur, et laissez le modèle vidéo l'animer. La méthode est à la section [Images validées](#ai/still)."]
      ]},
      "Après deux tours sans progrès au même endroit, changez de ressource ou de cadre, ou retirez un élément. Un projet a été noté 5,7, 5,8 et 6,2 en trois tours, sans jamais atteindre l'objectif de 8 ([compte rendu](sunwood)).",
      {gate: ["Les images d'essai validées, les réglages et les prompts figés", "Dans une nouvelle session, le relecteur répond « oui » à chaque critère, et la personne qui décide est d'accord.", "Ne regarder que l'image entière réduite. Les contacts, les bords de la zone nette et les coins les plus sombres se regardent en taille réelle."]}
    ]},
    {id: 'final', title: 'Rendu et génération', blocks: [
      {split: [
        ["Avant de lancer, copiez le code et la configuration dans un nouveau dossier et ne rendez qu'à partir de cette copie. Si la scène change en cours de route, le début et la fin ne raccordent plus. Sortez une séquence d'images et assemblez la vidéo à la fin ; le manuel de Blender déconseille lui aussi de rendre une animation directement en fichier vidéo ([manuel](frames)). Les réglages sont à la section [Rendu](#3d/settings), les temps et la location de cartes graphiques à la page [Coûts](#estimate).", "Générez plan par plan. Essayez dans la résolution la plus basse et passez en 1080p quand le mouvement est juste. Gardez chaque prise, avec son prompt, ses images de référence, la version du modèle, la graine et le prix payé. Pour savoir combien de prises prévoir, voir [Faire plusieurs prises](#ai/takes)."]
      ]},
      {gate: ["La séquence d'images, ou la prise retenue pour chaque plan, avec les notes", "Numéros d'image continus, aucune image noire ou abîmée, personnages et couleurs qui raccordent d'un plan à l'autre.", "Laisser dans le dossier les fichiers de la version précédente. Les anciennes images se mélangent aux nouvelles."]}
    ]},
    {id: 'review', title: 'Relecture', blocks: [
      "La session qui a écrit le plan ne relit pas ses propres images. Ouvrez-en une nouvelle et donnez-lui seulement les images, le découpage et la grille, sans le code ni le récit de la fabrication. Un auteur rapporte que Claude avait noté 6,5 sa propre image, et qu'un relecteur sans contexte a donné 4,2 à la même ([make-short](makeShort)).",
      {table: {head: ['Contrôle', "Ce qu'on regarde", 'Qui regarde'], rows: [
        ['Chiffres', 'Images manquantes ou noires, sauts de luminosité, objets qui flottent ou se traversent', 'Script'],
        ['Images fixes', 'Composition, lumière, matériaux, contours ; dans un clip généré, compter aussi les doigts et les personnes', "Agent d'une autre session"],
        ['Mouvement', 'Rythme, pieds qui glissent, calage du son', "Codex, dans l'application de bureau, avec des questions posées à la seconde près"],
        ['Film entier', "Compréhension, envie d'aller jusqu'au bout", 'Personne extérieure au projet, du début à la fin, avec le son']
      ]}},
      "Le dernier contrôle ne peut pas être confié à un modèle. L'auteur de Code Cinema a pris six spectateurs IA : tous disaient avoir compris, et lui-même a perdu le fil en regardant avec le son ([son bilan](codeCinema)).",
      'Les commandes et la grille de la relecture croisée sont à la page [Rôles](#agents/crossreview).',
      {gate: ["Une fiche de relecture par plan, qui dit ce qui a été regardé et ce qui ne l'a pas été", 'Plus aucun point « à corriger obligatoirement », et une personne a vu le mouvement.', "Un relecteur qui écrit « bien dans l'ensemble ». Demandez-lui le numéro d'image, l'endroit, ce qui était attendu et ce qu'il voit."]}
    ]},
    {id: 'edit', title: 'Montage et son', blocks: [
      "Assemblez d'après les numéros d'image du découpage et calez les sons sur les mêmes numéros. Ajoutez le titre et le logo en dernier : leurs couleurs restent justes et les lettres ne se déforment pas.",
      "Sortez d'abord une version de travail, regardez-la du début à la fin, puis revoyez une seconde avant et une seconde après chaque coupe. Le son, l'encodage, les formats des plateformes et la mention IA sont à la page [Livraison](#delivery/sound).",
      {split: [
        ["Les images voisines d'une coupe ont souvent un flou de mouvement sale, parce que l'obturateur est à cheval sur deux positions de caméra. Pour l'éviter, donnez à chaque plan sa propre caméra et calculez son mouvement une ou deux images au-delà de la coupe.", "Sur 30 secondes, quelques-unes seulement sont souvent utilisables ; ne montez que celles-là. Appliquez à la fin un même étalonnage et un même grain à tout le film, pour rapprocher les plans venus de modèles différents. Le son donné par le modèle sert de repère ; posez à part une musique et une ambiance pour tout le film."]
      ]},
      {gate: ['Film fini, vignette, projet à partir duquel on peut tout refaire', "La personne qui décide l'a vu sur l'appareil visé : un film pour téléphone se regarde sur un téléphone.", 'Garder le son pour le dernier jour. Il change la durée des plans.']}
    ]},
    {id: 'after', title: 'Clôture', blocks: [
      "Reportez dans le gabarit les erreurs corrigées cette fois-ci : quelle règle ou quel contrôle éviterait de les refaire. Le premier film de tank_ai a demandé environ 6 heures, le deuxième environ 3,5 heures, en partie grâce au décor de ville et au fichier de leçons repris du premier ([récit](tankai2)).",
      {list: [
        "À garder : scripts, configuration, découpage, prompts, images de référence, fiches de relecture, liste des ressources, séquence d'images finale ou master.",
        "À supprimer si vous le souhaitez : maquette grise, images de test, caches que l'on peut régénérer. Gardez pour l'instant les clips générés que vous n'avez pas retenus, une nouvelle génération ne donnerait pas le même résultat.",
        "À noter : temps par image ou nombre de prises par plan, nombre de reprises, étape qui a pris le plus de temps."
      ]}
    ]}
  ]
};
