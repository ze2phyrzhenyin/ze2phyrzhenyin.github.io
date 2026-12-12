export default {
  nav: 'Étapes',
  title: 'Du brief au film fini',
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
      {gate: ['`BRIEF.md`', "Une personne extérieure au projet le lit et sait dire de quoi parle le film.", "Écrire « cinématographique » ou « grandiose ». L'agent comble le vide avec son éclairage et sa focale par défaut. Indiquez plutôt d'où vient la lumière, la focale en millimètres et le nombre de couleurs."]}
    ]},
    {id: 'references', title: 'Réunir des références', blocks: [
      "Quatre à six images suffisent. Ne prenez qu'une chose dans chacune : la couleur, la direction de la lumière, la matière, la taille de l'espace ou le type de mouvement. Notez laquelle à côté de l'image.",
      "Pour ce dont la forme se décrit mal, un personnage ou une plante, faites d'abord une image définitive avec un modèle d'image, puis modélisez d'après elle. Le [guide SVG et 3D](openaiSvg3d) d'OpenAI suit le même ordre.",
      "Pour obtenir un certain mouvement, donnez un court extrait vidéo qui le contient. Pour Claude, convertissez-le en images fixes avec leur temps.",
      {gate: ["Images de référence, ce qu'on prend dans chacune, provenance et auteur", "Pour chaque plan, on peut montrer une image et dire « la lumière comme ici ».", "Une seule image sert de modèle pour tout, et l'on finit par copier aussi sa composition."]}
    ]},
    {id: 'shots', title: 'Écrire le découpage', blocks: [
      "Le découpage s'écrit en JSON : un humain peut le lire et les scripts le lisent directement. La position de caméra, le point visé, la focale, la première et la dernière image sont des nombres ; les objets présents à l'image forment une liste.",
      "VibePrevisBench a testé 11 agents : 66 % des contre-plongées de la référence sont devenues des vues à hauteur d'œil, et 4 % seulement des orbites sont restées des orbites. Les objets cités seulement dans une phrase manquaient dans 35 % des cas, contre 11 % pour les objets donnés en liste ([article](vibeprevis)).",
      {code: 'shot'},
      "`purpose` dit ce que le spectateur voit changer dans ce plan. `accept` contient des critères auxquels on répond par oui ou par non. Écrivez aussi vers où le sujet est tourné à la fin : quelqu'un a fait faire trois fois le même plan à Astra, les 18 contrôles étaient bons, mais l'orientation à l'image différait de 180 degrés ([compte rendu de Kingy](kingy)).",
      {gate: ['`shots.json`', "Une action et un mouvement de caméra par plan, un total d'images égal à la durée du film, des critères auxquels on répond par oui ou par non.", "Citer un accessoire dans une phrase d'ambiance. Il manquera à l'image."]}
    ]},
    {id: 'risk', title: 'Tester la seconde la plus risquée', blocks: [
      "Eau, tissu, mains, bris, milliers d'objets, style jamais essayé : faites d'abord les 1 à 3 secondes les plus difficiles du film. Si elles ne marchent pas, changez de technique ou de découpage à ce moment-là. La suite n'est pas commencée, aucun travail n'est perdu.",
      {table: {head: ['Difficulté', "À essayer d'abord", 'Sinon'], rows: [
        ["Jeu d'acteur", 'Donner la maquette grise à un modèle vidéo', 'Silhouette, gros plan sur les mains, personnage de dos'],
        ['Tissu et objets souples', 'Imposer le solveur, précalculer (bake) dans un fichier', 'Clés de forme, ou un tissu immobile sous une lumière qui bouge'],
        ['Eau de près', 'Rendre 5 images, regarder le bruit et le temps par image', "Une surface d'eau lointaine, traduite par les reflets et les rides"],
        ['Grandes étendues de nuages ou de brouillard', "Photo d'un vrai ciel et passe Mist", "Volumétrique, seulement dans les plans où l'on doit voir les rayons"],
        ['Bris', "Fragments découpés à l'avance, corps rigides précalculés", "Couper sur l'image de l'impact"],
        ['Visage que le spectateur connaît', 'Scan ou modèle acheté sous licence', 'Personnage stylisé']
      ]}},
      "Une simulation physique non précalculée ne bouge pas dans un rendu en arrière-plan lancé par `blender -b` ; les développeurs de Blender ont confirmé qu'il faut la précalculer d'abord ([ticket](bakeIssue)). Nous l'avons essayé en 5.2.3 : un cube qui devait monter et un corps rigide qui devait tomber sont restés 30 images à leur point de départ. Dans l'interface, la prévisualisation est normale, et l'erreur est donc facile à manquer.",
      {gate: ['Un court essai en qualité finale, le temps par image et la mémoire utilisée', "La personne qui décide l'a vu et accepte cette technique.", "Ne noter que le temps de la première image. Elle comprend la compilation des shaders : comptez à partir de la deuxième."]}
    ]},
    {id: 'grey', title: 'Maquette grise', blocks: [
      "Faites d'abord tourner tout le film avec un seul matériau gris, en demi-résolution. La maquette du film d'exemple prend 1,1 seconde par image (M1 Pro). Cadres, rythme, points de coupe, objets qui en masquent d'autres : tout se règle sur la maquette. Ajoutez un son provisoire et regardez-la du début à la fin.",
      "Un auteur attendait 15 à 30 minutes d'export après chaque modification. Il a compris ensuite que la cause était de traiter ensemble les problèmes de caméra et ceux de matériaux ([Qiita](qiita)). À l'étape de la maquette, on ne parle pas des matériaux.",
      {list: [
        "Pour chaque objet posé, la distance entre son point le plus bas et le sol, calculée sur le maillage réel après rotation et non d'après le rayon.",
        "Entre deux objets voisins, un jour ou une interpénétration. Contrôlez aussi les accessoires : tank_ai a dû retirer un film et le remettre en ligne parce qu'une plante en pot traversait une étagère ([récit](tankai)).",
        "La place du sujet dans le cadre. `world_to_camera_view` peut l'afficher directement.",
        "La distance parcourue par la caméra à chaque image, et les accélérations brusques.",
        "Les deux images de part et d'autre d'une coupe, côte à côte. Si la caméra franchit la ligne entre deux sujets, la gauche et la droite s'inversent et le spectateur est perdu."
      ]},
      {gate: ['La vidéo complète de la maquette grise, le résultat des contrôles', "Une personne qui n'a pas lu le découpage la regarde une fois et peut raconter ce qui se passe.", 'Commencer les matériaux avant que la maquette soit validée. Chaque changement de caméra oblige à refaire les lumières et les matériaux.']}
    ]},
    {id: 'look', title: "Images d'essai", blocks: [
      "Choisissez 2 à 4 images par plan : la plus claire, la plus sombre, celle où le sujet est le plus proche, celle où le mouvement est le plus ample. Réglez en demi-résolution, puis regardez le dernier tour en taille réelle. Dans un test public, l'aperçu en basse résolution semblait bon, mais sur les 500 images du rendu final, 190 avaient des couleurs non conformes ([notes de production](agentDemosGrand)).",
      "Un tour ne change qu'une catégorie, dans cet ordre : lumière, matériaux, focale et profondeur de champ, étalonnage. Gardez les images numérotées de chaque tour et choisissez à la fin en les mettant côte à côte. Les ingénieurs d'Anthropic, quand ils conçoivent des interfaces, retiennent souvent une version du milieu ([article](anthropicHarness)).",
      "Après deux tours sans progrès au même endroit, changez de ressource ou de cadre, ou retirez un élément. Un projet a été noté 5,7, 5,8 et 6,2 en trois tours, sans jamais atteindre l'objectif de 8 ([compte rendu](sunwood)).",
      {gate: ["Les images d'essai validées, les réglages de rendu figés", "Dans une nouvelle session, le relecteur répond « oui » à chaque critère, et la personne qui décide est d'accord.", "Ne regarder que l'image entière réduite. Les contacts, les bords de la zone nette et les coins les plus sombres se regardent en taille réelle."]}
    ]},
    {id: 'motion', title: 'Mouvement', blocks: [
      "Écrivez tout mouvement comme une fonction du numéro d'image. L'image 110 rendue seule doit être identique à l'image 110 rendue à la suite des autres. On peut alors reprendre un rendu interrompu, le répartir sur plusieurs machines ou ne refaire que les images abîmées. Ne lisez pas l'horloge du système et donnez une graine à chaque tirage aléatoire.",
      {table: {head: ['À vérifier', 'Comment faire'], rows: [
        ['Départ et arrêt', 'Adoucir les deux extrémités. La vitesse constante est pour les machines et les tapis roulants.'],
        ['Poids', "Un objet lourd démarre lentement et s'arrête lentement. Le rebond dépend de la matière : une pierre ne rebondit presque pas, un ballon beaucoup."],
        ['Roulement', "La distance parcourue est égale à la longueur de l'arc de rotation."],
        ['Contact', "Écrire dans le découpage le numéro de l'image de contact ; le son utilise le même."],
        ['Objets entraînés', "Lier par parentage ce qui est tenu en main ou posé dans un véhicule, et mesurer la distance à chaque image."],
        ['Coupe', "Entre la dernière image d'un plan et la première du suivant, la position des objets et la lumière doivent raccorder."],
        ['Fin', 'Garder au moins 12 images presque immobiles, utiles au montage.']
      ]}},
      "Dans la première version du film d'exemple, on ne voyait pas l'orange tourner : l'attache du pédoncule était exactement sur l'axe de rotation et restait au centre du fruit pendant tout le trajet. Après la remarque du relecteur, elle a été décalée à côté de l'axe et la rotation est devenue visible.",
      {gate: ["L'animation qui passe les contrôles de la maquette grise", 'Le point le plus bas, l\'interpénétration et la vitesse affichés par le script restent dans les limites.', 'Oublier de précalculer une simulation, ou imiter une collision avec deux images clés sans le dire.']}
    ]},
    {id: 'review', title: 'Relecture', blocks: [
      "La session qui a écrit le plan ne relit pas ses propres images. Ouvrez-en une nouvelle et donnez-lui seulement les images, le découpage et la grille, sans le code ni le récit de la fabrication. Un auteur rapporte que Claude avait noté 6,5 sa propre image, et qu'un relecteur sans contexte a donné 4,2 à la même ([make-short](makeShort)).",
      {table: {head: ['Contrôle', "Ce qu'on regarde", 'Qui regarde'], rows: [
        ['Chiffres', 'Images manquantes ou noires, sauts de luminosité, objets qui flottent ou se traversent', 'Script'],
        ['Images fixes', 'Composition, lumière, matériaux, contours', "Agent d'une autre session"],
        ['Mouvement', 'Rythme, pieds qui glissent, calage du son', "Codex, dans l'application de bureau, avec des questions posées à la seconde près"],
        ['Film entier', "Compréhension, envie d'aller jusqu'au bout", 'Personne extérieure au projet, du début à la fin, avec le son']
      ]}},
      "Le dernier contrôle ne peut pas être confié à un modèle. L'auteur de Code Cinema a pris six spectateurs IA : tous disaient avoir compris, et lui-même a perdu le fil en regardant avec le son ([son bilan](codeCinema)).",
      'Les commandes et la grille de la relecture croisée sont à la page [Rôles](#agents/crossreview).',
      {gate: ["Une fiche de relecture par plan, qui dit ce qui a été regardé et ce qui ne l'a pas été", 'Plus aucun point « à corriger obligatoirement », et une personne a vu le mouvement.', "Un relecteur qui écrit « bien dans l'ensemble ». Demandez-lui le numéro d'image, l'endroit, ce qui était attendu et ce qu'il voit."]}
    ]},
    {id: 'final', title: 'Rendu complet', blocks: [
      "Avant de lancer, copiez le code et la configuration dans un nouveau dossier et ne rendez qu'à partir de cette copie. Si la scène change en cours de route, le début et la fin ne raccordent plus. Sortez une séquence d'images et assemblez la vidéo à la fin. Le manuel de Blender déconseille lui aussi de rendre une animation directement en fichier vidéo ([manuel](frames)).",
      'Les échantillons, le bruit, le temps et la location de GPU sont traités à la page [Rendu](#estimate/settings).',
      {gate: ["La séquence d'images complète, le temps de chaque image", 'Numéros continus, aucune image noire ou abîmée, aucun saut de luminosité.', "Laisser dans le dossier les images de la version précédente. Le script de reprise saute les fichiers existants, et l'ancien se mélange au nouveau."]}
    ]},
    {id: 'edit', title: 'Montage', blocks: [
      "Assemblez d'après les numéros d'image du découpage et calez les sons sur les mêmes numéros. Ajoutez le titre et le logo après l'étalonnage de la 3D, pour que leurs couleurs soient justes.",
      "Sortez d'abord une version de travail, regardez-la du début à la fin, puis revoyez une seconde avant et une seconde après chaque coupe. Les images voisines d'une coupe ont souvent un flou de mouvement sale, parce que l'obturateur est à cheval sur deux positions de caméra. Pour l'éviter, donnez à chaque plan sa propre caméra et calculez son mouvement une ou deux images au-delà de la coupe.",
      "Le son, l'encodage, les formats des plateformes et la mention IA sont à la page [Livraison](#delivery/sound).",
      {gate: ['Film fini, vignette, projet qui peut être rendu à nouveau', "La personne qui décide l'a vu sur l'appareil visé : un film pour téléphone se regarde sur un téléphone.", 'Garder le son pour le dernier jour. Il change la durée des plans.']}
    ]},
    {id: 'after', title: 'Clôture', blocks: [
      "Reportez dans le gabarit les erreurs corrigées cette fois-ci : quelle règle ou quel contrôle éviterait de les refaire. Le premier film de tank_ai a demandé environ 6 heures, le deuxième environ 3,5 heures, en partie grâce au décor de ville et au fichier de leçons repris du premier ([récit](tankai2)).",
      {list: [
        "À garder : scripts, configuration, découpage, fiches de relecture, liste des ressources, séquence d'images finale ou master.",
        'À supprimer si vous le souhaitez : maquette grise, images de test, caches que l\'on peut régénérer.',
        'À noter : secondes par image, nombre de reprises, étape qui a pris le plus de temps.'
      ]}
    ]}
  ]
};
