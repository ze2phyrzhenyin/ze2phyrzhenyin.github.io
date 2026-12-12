export default {
  nav: 'IA',
  title: 'Vidéo IA',
  heroAlt: 'Carte de profondeur de la même image, blanche de près, noire au loin',
  sections: [
    {id: 'fit', group: 'Préparer', title: 'Dans quels cas', blocks: [
      "À partir d'un prompt et d'images de référence, un modèle vidéo sort directement un clip animé, le plus souvent avec le son. Il réussit surtout ce qui demande le plus de travail dans un logiciel 3D : la peau, le tissu, les poils, l'eau, le feu, la foule.",
      {table: {head: ['Plan', 'Avec un modèle vidéo', 'Autre méthode'], rows: [
        ["Jeu d'acteur, dialogue", 'Clips de 30 secondes au plus. Avec une seule émotion, le résultat est le plus stable', ''],
        ['Animaux, monstres, météo, explosions', 'Générer directement, faire plusieurs prises, puis choisir', ''],
        ["Peinture, pâte à modeler, papier découpé, aspect d'époque", 'Fixer le style avec une image validée', ''],
        ["Prise de vues à modifier : lumière, arrière-plan, saison", 'Aleph 2.0, Wan 3.0, Seedance 2.5', ''],
        ["Forme d'un produit, connecteurs, emplacement des vis", 'Acceptable en arrière-plan', '[Vidéo 3D](#3d), ou prise de vues réelle'],
        ["Texte à l'écran, logo, graphique", 'Fautes et déformations', 'Texte ajouté en postproduction, ou [Remotion](remotion)'],
        ['Plan à retoucher plusieurs fois', 'Chaque retouche change aussi autre chose', '[Vidéo 3D](#3d)'],
        ['Mouvement calé sur la musique, déplacement précis', "Faire d'abord une maquette grise, puis générer", '[Guider avec une maquette grise](#ai/control)']
      ]}},
      {styles: 'shortdrama wuxia underwater relight', caption: 'Images générées avec GPT Image 2.6 pour illustrer le style. Ouvrez-en une pour voir quels outils employer ; [tous les styles](#styles) sont sur une page à part.'}
    ]},
    {id: 'still', title: 'Images validées', blocks: [
      "Faites d'abord l'image fixe, puis animez-la. Modifier une image prend quelques secondes et coûte quelques centimes ; modifier une vidéo se paie à la seconde. Si la lumière, les couleurs et la composition sont réglées dans l'image, le modèle vidéo ne s'occupe plus que du mouvement.",
      {list: [
        "Une première image par plan, au format du film. Tout ce qui apparaît dans le plan doit y être visible. Dans un film de 12 plans fabriqué par fal, un plan commençait sur une rampe vide et la voiture n'entrait qu'à la deuxième seconde : le modèle en a inventé une. Il a fallu déplacer la caméra à un endroit d'où l'on voit la voiture dès le début ([récit](falClay)).",
        "L'étalonnage se fait aussi dans l'image. Gossip Goblin y met 90 % de la couleur et ne corrige à la fin que les écarts entre les plans ([méthode](gossip)).",
        "Corrigez d'abord les petits défauts. Une perspective fausse ou un doigt en trop se voient encore plus en mouvement.",
        "Pour créer et retoucher les images, prenez GPT Image 2.6, Nano Banana 3 ou Seedream 5.5. L'auteur de Gossip Goblin cherche son style dans Midjourney, puis complète les détails avec Nano Banana."
      ]}
    ]},
    {id: 'consistency', title: "Continuité d'un plan à l'autre", blocks: [
      "Chaque clip est généré à partir de zéro et le modèle ne se souvient pas du plan précédent. Pour garder les mêmes personnages et les mêmes décors, redonnez-lui à chaque fois le même jeu d'images de référence.",
      {list: [
        "Pour chaque personnage, des images séparées : visage de près et de face, buste, en pied, de dos, puis quelques expressions. N'entassez pas dix angles dans une seule image, et ne donnez que ceux dont le plan a besoin.",
        "Pour un décor, une vue de dessus et des vues sans personnage dans deux ou trois directions, en indiquant de quel côté sont les portes et les fenêtres. Quand la caméra change d'angle, donnez la vue correspondante.",
        "Une image par accessoire, avec ses dimensions, par exemple « épée de 90 cm de long ». L'équipe de « 斩仙台 » (L'Échafaud des immortels) raconte que la longueur de l'épée et la place de l'épingle à cheveux changeaient d'un plan à l'autre et se corrigeaient à la main ([article](zhanxian)).",
        "Faites une image de groupe des personnages principaux pour fixer leurs tailles les uns par rapport aux autres.",
        "Si un personnage n'est pas symétrique, un plan ne peut pas être retourné en miroir. Dans le court film sur Don Quichotte, il y avait une épée de trop et la cape avait changé de côté ; il a fallu recommencer ([entretien](quixote)).",
        "Ajouter des références n'améliore pas toujours le résultat. L'équipe de FLUX conseille un plan court à la fois, avec une à trois références, en écrivant ce que chacune commande ([documentation](fluxVideo))."
      ]},
      "Pour qu'une centaine de plans ou plus semblent peints par la même main, il faut entraîner son propre petit modèle. Pour le court film Dear Upstairs Neighbors, Google a entraîné le sien sur les peintures de l'équipe artistique, avec un style par scène ([récit](neighbors))."
    ]},
    {id: 'prompt', group: 'Générer', title: 'Prompt', blocks: [
      "Écrivez comme pour un acteur et un chef opérateur : une phrase de résumé, ce qui se passe seconde par seconde, puis ce qui ne doit pas apparaître. Deux personnes du média ifanr ont fait ainsi un court film de 6 minutes, en 12 jours et pour un peu plus de 3 000 yuans de crédits ([récit](ifanr)).",
      {prompt: "Vertical 9:16, 10 secondes, un seul plan sans coupe. Réaliste, focale 35 mm, lumière latérale de fin de journée.\nRéférences : @image1 est le personnage, @image2 la cuisine ; de @vidéo1, ne prendre que le mouvement de caméra.\n0 à 3 secondes : dos à la caméra, elle coupe une orange. La caméra est 2 mètres derrière elle, immobile.\n3 à 7 secondes : elle entend la porte, s'interrompt d'abord, puis tourne lentement la tête, la main toujours posée sur l'orange. La caméra se déplace d'un demi-mètre vers la droite.\n7 à 10 secondes : elle reconnaît la personne, le coin de ses lèvres bouge, elle ne sourit pas. La caméra s'arrête.\nSon : le couteau sur la planche, une porte au loin, le bruit sourd du réfrigérateur. Pas de musique, pas de dialogue.\nÀ exclure : coupe, sous-titres, nouveau personnage, bague au doigt, changement du nombre d'oranges.", label: "Le prompt d'un plan"},
      {list: [
        "Une ou deux actions seulement par tranche de temps. Plus la tranche est longue, plus il faut être précis : qui est à gauche, quelle main bouge en premier.",
        "Écrivez ce qui se voit. « Intense » et « épique » n'apportent rien ; « le pied gauche touche le sol en premier, l'eau gicle jusqu'au genou » est utile.",
        "Nommez chaque fichier de référence et dites à quoi il sert : cette image pour le visage, cet extrait seulement pour le mouvement de caméra. Sans cela, le modèle reprend aussi l'arrière-plan.",
        "Pour un combat, dessinez d'abord un storyboard en bonshommes bâtons. Un clip de 15 secondes contient trois ou quatre actions complètes environ, chacune avec sa prise d'élan, son impact et la réaction ([retour d'expérience sur un film de sabre](wuxia)).",
        "Faites écrire et corriger les prompts par l'agent. Le découpage est déjà dans le projet : il peut écrire tous les plans en une fois et, si le style change, les modifier tous."
      ]}
    ]},
    {id: 'camera', title: 'Mouvements de caméra', blocks: [
      {table: {head: ['Effet voulu', 'Ce que vous écrivez ou donnez au modèle'], rows: [
        ['Plan fixe', "« Caméra fixe », et ce qui bouge dans l'image. Sans cette précision, le modèle ajoute de lui-même un travelling avant ou arrière"],
        ['Travelling avant, arrière ou latéral', "La distance et la vitesse : « avancer de 1 mètre en 5 secondes, puis rester immobile 1 seconde »"],
        ['Orbite', "Le centre et l'angle : « autour du bol, 40 degrés de gauche à droite »"],
        ['Drone, vol FPV', "Une ligne rouge tracée sur la première image pour la trajectoire, des flèches blanches pour l'orientation de la caméra. Précisez dans le prompt que ces traits sont des repères à effacer ([méthode](kapwingDrone))"],
        ['Mouvement imité', "L'extrait en référence, avec la mention « reprendre seulement le mouvement de caméra, pas le contenu »"],
        ['Plan-séquence', 'Seedance 2.5 fait 30 secondes en une fois, et le clip peut être prolongé. À partir du deuxième morceau, les détails de la pièce et des personnes commencent à changer'],
        ["Précision à l'image près", 'Une maquette grise faite dans Blender, voir [Guider avec une maquette grise](#ai/control)']
      ]}},
      "Dessinez pour chaque scène une vue de dessus qui indique la place des personnages et le côté où se trouve la caméra. Joignez-la à chaque plan : la gauche et la droite ne s'inverseront pas.",
      {styles: 'fpv onetake bullettime firstperson'}
    ]},
    {id: 'acting', title: 'Jeu et synchro labiale', blocks: [
      {list: [
        "Écrivez un geste à la place d'une émotion. « Il plie la lettre, la range, ne lève pas les yeux » se joue mieux que « il est très triste ».",
        "Les émotions simples, comme un sourire, la surprise ou le calme, sont déjà utilisables. Un mélange de joie et d'inquiétude ne l'est pas encore, et le responsable de la plateforme de « 斩仙台 » le dit aussi ([article](zhanxian)). Faites-le passer par un dos, une main, un silence.",
        "Jouez la scène vous-même. Filmez-vous au téléphone avec le même cadre que le film, puis transférez le visage avec Act-Two ou le corps avec Kling Motion Control ; l'extrait peut aussi servir de vidéo de référence à Seedance.",
        "Quand deux personnes se parlent, un plan pour chacune est plus facile à maîtriser qu'un plan à deux.",
        "Enregistrez d'abord la voix, puis faites la synchro labiale. Le film sur Don Quichotte avait au début une voix IA, qui butait sur la langue ancienne ; des comédiens l'ont remplacée ([entretien](quixote)). Kling 4.0 synchronise les lèvres en chinois, en français et en anglais, entre autres.",
        "Comme visage de référence, prenez-en un que vous avez inventé. Pour une personne réelle, il faut un accord écrit, et certaines plateformes refusent d'office les photos de personnes réelles."
      ]},
      {styles: 'performance motiontransfer presenter dubbing'}
    ]},
    {id: 'control', title: 'Guider avec une maquette grise', blocks: [
      "Blender s'occupe du cadre, des déplacements et du temps ; le modèle vidéo, de la peau, du tissu, du feu et de la lumière. Vous y perdez en exactitude : ClayBench a comparé 200 cas, et 29 à 45 % des points justes dans la maquette étaient perdus après génération ([article](claybench)).",
      {clip: 'shot', alt: "Quatre vues du plan 2 du film d'exemple : la première image, la vidéo de profondeur, le plan généré par le modèle vidéo et le plan rendu dans Blender", labels: ['Première image', 'Vidéo de profondeur', 'Wan 2.2', 'Rendu Blender'], caption: "Plan 2 du film d'exemple, 3 secondes, 1280 × 720. En haut, ce que le modèle a reçu ; en bas, le résultat des deux méthodes."},
      "Nous avons fait un essai avec le film d'exemple. La vidéo de profondeur tirée de la maquette et la première image ont été données à [Wan 2.2 VACE-Fun](wanVace), un modèle aux poids ouverts, qui a calculé pendant 38 minutes sur une RTX PRO 6000. Une seule prise, sans choix entre plusieurs. Comparée aux images de Blender :",
      {list: [
        "L'endroit et le moment où s'arrête l'orange qui roule diffèrent de 2 pixels au plus.",
        "Cette orange n'est pas dans la première image : le modèle a décidé seul de sa couleur et de sa peau. Elle est plus jaune que les deux autres, avec des pores plus gros.",
        "Elle ne roule pas vraiment : le pédoncule tourne, mais un petit creux de la peau reste presque à la même place.",
        "Une vidéo de profondeur ne contient pas la lumière. Une fois la caméra déplacée, le bord de l'ombre sur le mur était décalé de plus de 200 pixels."
      ]},
      {table: {head: ['Modèle', 'Comment donner la maquette', 'Prix par seconde en 1080p'], rows: [
        ['[Seedance 2.5](seedance)', "La vidéo de la maquette sert de référence, les images donnent l'apparence, le prompt dit quel fichier commande quoi", '0,68 $, plus 0,34 $ par seconde de maquette, via Runway'],
        ['[Kling 4.0](klingApi)', "Maquette dans `feature_video`. Dans `base_video`, c'est la vidéo grise elle-même qui est modifiée", '0,141 $, en comptant les secondes du résultat et celles de la maquette ; 0,235 $ sans maquette'],
        ['[LTX-2.5](ltxLayout)', "Layout to Render, un adaptateur fait pour les maquettes grises de Blender ; il lui faut aussi une première image en couleur", 'Votre propre carte graphique'],
        ['[Wan 2.2 VACE-Fun](wanVace)', 'Vidéo de profondeur ou dessin au trait, plus la première image. Poids ouverts sous licence Apache 2.0', 'Votre propre carte graphique'],
        ['[Luma Ray3.2](luma)', '16 images clés déjà rendues, au plus', 'Selon la formule']
      ]}},
      {list: [
        "Dans la maquette, arrêtez-vous quand les grandes formes, les points de contact et le rythme sont justes. PrevisWorld a comparé : les images générées à partir de la maquette la plus simple obtiennent 3,95 en réalisme, celles de la plus détaillée 2,96 seulement, sur 5 ([article](previsworld)).",
        "La maquette a exactement la durée du plan. Beaucoup de services facturent à la seconde de vidéo de référence.",
        "Exportez en plus une carte de profondeur et une carte de segmentation. Dans ClayBench, les utiliser à la place d'une maquette détaillée donne 0,6 point de plus au total ; sur les critères qui suivent l'action événement par événement, Seedance perd 2 points, sur 100 dans les deux cas. Essayez les deux sur un même plan.",
        "Exportez un dessin au trait pour un produit ou un bâtiment, la profondeur pour un paysage, le squelette pour une personne à moyenne ou grande distance.",
        "Pour LTX-2.5, restez à 24 images/s, avec une largeur et une hauteur divisibles par 64, par exemple 1920 × 1088, et un nombre d'images multiple de 8 plus 1, par exemple 97 ou 121. N'écrivez ni « clay » ni « 3D » dans le prompt.",
        "Une personne qui passe derrière un poteau ou deux personnes qui se croisent posent le plus de problèmes : 61 à 86 % des occultations justes dans la maquette se perdent. Ne placez pas une action importante dans une occultation.",
        "Ce sont les pieds qui glissent le plus facilement. Pour un plan de marche, cadrez au-dessus des genoux."
      ]}
    ]},
    {id: 'look', title: 'Fixer le style', blocks: [
      {styles: 'noir tvanime oilpaint clay'},
      {list: [
        "Écrivez une description du style, placez-la au début du prompt de chaque plan et n'en changez pas un mot. Flick a réuni les prompts de 14 films : la plupart des auteurs n'écrivent cette description qu'une fois et la mettent en tête de chaque prompt ([article](flickStyles)).",
        "Pour une animation dessinée à la main, écrivez « animated on twos at 12 frames per second », puis « visible line jitter ». Le trait a alors l'air dessiné image par image.",
        "Écrivez aussi ce que vous refusez : « no 3D render, no vector-clean lines ».",
        "Ajoutez le grain, l'instabilité de la pellicule et les halos après le montage, en une fois sur tout le film. Si vous les demandez dans le prompt, chaque plan a un grain différent.",
        "Les matières réelles trompent facilement l'œil si vous décrivez leurs traces : des empreintes de doigts pour la pâte à modeler, les bords irréguliers et l'ombre du papier pour le papier découpé, l'épaisseur de la peinture pour l'huile.",
        "Pour choisir un style et voir avec quels outils le faire, allez à la page [Styles](#styles)."
      ]}
    ]},
    {id: 'sound', title: 'Son', blocks: [
      "Les modèles récents génèrent le son en même temps, et les bruits d'action tombent souvent juste. Séparez les dialogues, la musique et l'ambiance. Les bruits d'action peuvent rester ; prenez une seule musique pour tout le film et une seule ambiance par scène, sinon le son saute à chaque coupe.",
      "Écrivez « pas de musique » dans le prompt, vous pourrez ainsi ajouter la vôtre. Les licences et le niveau sonore sont à la page [Livraison](#delivery/sound)."
    ]},
    {id: 'takes', group: 'Sélectionner', title: 'Faire plusieurs prises', blocks: [
      'Un même prompt donne un résultat différent à chaque fois ; il faut donc plusieurs prises pour pouvoir choisir. Chiffres publiés :',
      {table: {head: ['Film', 'Plans dans le film', 'Générations', 'Moyenne par plan'], rows: [
        ["[疍家风云](danjia) (La saga des Tanka), long métrage d'animation", 'Plus de 2 300', 'Plus de 100 000', 'Environ 43'],
        ["[La Triste Figura](quixote), court métrage d'animation", 'Environ 120', 'Environ 1 200', 'Environ 10']
      ]}},
      {list: [
        "Commencez dans la résolution la plus basse. Quand le mouvement est juste, sortez le plan en 1080p avec les mêmes références. Le résultat ne sera pas tout à fait identique à l'essai : regardez-le aussi.",
        "Ne changez qu'une chose à la fois, au choix le prompt, l'image de référence ou la durée.",
        "Si la cinquième prise ne va toujours pas, le problème vient le plus souvent de la première image ou de la conception du plan. Changer de cadre ou couper le plan en deux est plus utile que de retoucher les mots.",
        "Si 3 secondes sur 30 sont bonnes, montez ces 3 secondes. Gardez toutes les prises.",
        "Tenez un tableau : numéro du plan, numéro de la prise, version du prompt, graine, coût, raison du refus. Confiez-le à l'agent."
      ]}
    ]},
    {id: 'edit', title: 'Modifier un seul élément', blocks: [
      {table: {head: ['À modifier', 'Avec quoi'], rows: [
        ['Retirer ou remplacer un objet', "Dans Seedance 2.5, encadrez la zone, puis écrivez la demande. Avec du texte seul, le modèle ne sait pas de quel bateau vous parlez"],
        ["Lumière, saison ou arrière-plan, sans toucher à la personne", 'Aleph 2.0, Wan 3.0, Seedance 2.5 ; pour détourer une personne filmée et refaire sa lumière, Beeble SwitchX'],
        ['La bouche seulement', 'Les outils de synchro labiale de Sync Labs ou de HeyGen, une fois la voix enregistrée'],
        ['Quelques secondes seulement', "Seedance 2.5 peut modifier un passage précis. Vous pouvez aussi garder une bonne image avant et une bonne image après, et générer à nouveau ce qui est entre les deux"],
        ["La taille de l'image", "Topaz Video. Corrigez d'abord le contenu et agrandissez en dernier : les défauts grandissent aussi"],
        ['Texte et logo', 'À ajouter dans le logiciel de montage, sans les faire écrire par le modèle']
      ]}},
      {styles: 'relight setextension vfxlive rotoscope'}
    ]},
    {id: 'check', title: 'Contrôler les clips reçus', blocks: [
      {list: [
        "Image par image, comptez les personnes, les doigts, les fenêtres et les fruits dans le bol. Comparez les vêtements et les couleurs entre la première et la dernière image.",
        "Placez le clip à côté de la dernière image du plan précédent : la personne est-elle à gauche ou à droite, d'où vient la lumière, l'objet tenu en main est-il toujours là.",
        "Si vous êtes parti d'une maquette grise, superposez-lui le clip généré avec 50 % d'opacité pour voir si la caméra ou le temps a dérivé.",
        "Demandez au service une sortie ProRes ou une séquence PNG avant le montage avec les plans 3D. Un H.264 8 bits montre des bandes dès qu'on l'étalonne.",
        "Cherchez un vrai logo, un visage qui ressemble à celui d'une célébrité, un personnage repris du film de quelqu'un d'autre. Si vous en trouvez, refaites le clip.",
        "Une image générée par un modèle doit être signalée à la publication, voir [Livraison](#delivery/labels)."
      ]},
      {table: {head: ["Ce qu'on voit", 'Cause probable', "À essayer d'abord"], rows: [
        ["Main et objet collés l'un à l'autre", 'Ils sont trop proches ou bougent trop vite', 'Deux plans à la place, un avant le contact et un après'],
        ['Une personne surgit en cours de plan', 'Elle est citée dans le prompt mais absente de la première image', 'La placer dans la première image, ou la retirer du prompt'],
        ["Le visage devient peu à peu celui d'un autre", "Plan trop long, visage trop petit à l'image", 'Raccourcir à 5 secondes, donner un gros plan en référence'],
        ['Image trop propre, aspect publicitaire', "C'est ce que le modèle fait par défaut", "Vieillir l'image validée, ajouter du grain à tout le film à la fin"],
        ['Ralenti', "Durée non précisée, trop peu d'action", "Écrire à quelle seconde l'action se termine, rétablir la vitesse normale au montage"],
        ['Pesanteur fausse', 'Le modèle devine les lancers, les sauts et les chutes', 'Donner la vraie parabole avec une maquette grise'],
        ["Scintillement après un style appliqué image par image", 'Les zones cachées ou nouvellement découvertes ne concordent pas ([VISTA](vista))', 'Un modèle qui voit tout le clip et le traite en une fois'],
        ['Génération refusée', 'Une célébrité, un logo ou une capture de film dans les références', 'Les remplacer par vos propres images']
      ]}}
    ]},
    {id: 'models', group: 'Comparer', title: 'Modèles et prix', blocks: [
      {table: {head: ['Modèle', "Durée maximale d'un clip", "Ce qu'il accepte", 'Prix par seconde en 720p', "Score à l'aveugle"], rows: [
        ['[Seedance 2.5](seedance)', '30 secondes, prolongeables', "30 images, 10 vidéos, 10 sons, maquette grise, modification d'un passage précis", '0,30 $', '1 156'],
        ['[Kling 4.0](klingBlog)', '30 secondes', '10 images clés, 15 références, maquette blanche ou vidéo de profondeur, HDR 10 bits', '0,157 $', '1 136'],
        ['[MiniMax H3](runwayApi)', 'Selon la plateforme', 'Texte, image, vidéo, son', '0,10 $, en 768p', '1 133'],
        ['[Wan 3.0](runwayApi)', '30 secondes', "Image, vidéo, son, modification d'une prise de vues", '0,10 $', '1 107'],
        ['[Gemini Omni 1.2 Flash](omni)', '15 secondes', 'Images clés, images de référence', '0,07 $', '1 082'],
        ['[FLUX 3.1 Video](fluxVideo)', '20 secondes', '8 références au plus', 'Voir le site officiel', ''],
        ['[LTX-2.5](ltxLayout)', 'Clips courts', 'Maquette grise et première image ; poids téléchargeables', 'Votre propre carte graphique', '913'],
        ['[Aleph 2.0](runwayApi)', 'Modifie une vidéo existante', 'Prise de vues et une image de référence', '0,28 $', '']
      ]}},
      "Les scores sont ceux du classement image vers vidéo d'[Artificial Analysis](aaI2v) au 12 décembre 2026. Des personnes y choisissent sans savoir quel modèle a produit le clip ; plus le score est élevé, plus le modèle a été choisi. La marge d'erreur est d'environ 12 points en plus ou en moins, et un petit écart ne permet donc pas de départager deux modèles. Quelques modèles du classement sans API publique ne figurent pas ici. Les prix viennent de [l'API de Runway](runwayPricing) et de [Kling](klingPrice).",
      {list: [
        "Faites le même plan avec deux modèles et comparez avant de choisir. Avec un seul compte, [l'API de Runway](runwayApi) donne accès à plusieurs fournisseurs.",
        "Essayez d'abord Seedance 2.5 pour le jeu d'acteur, les longs plans et les références nombreuses ; Kling 4.0 pour un dialogue en français, un combat, une voiture, ou une première et une dernière image imposées ; Wan 3.0 ou Aleph 2.0 pour modifier une prise de vues.",
        "Laissez l'agent appeler les modèles : Kling a un MCP et une ligne de commande officiels, Runway un connecteur pour Claude Code et Codex. Les prompts, les graines et les noms de fichiers restent ainsi dans le projet.",
        "Sora, encore cité dans des tutoriels, est fermé, et Veo 3.1 se classe au-delà de la trentième place. Regardez d'abord la date d'un tutoriel."
      ]}
    ]},
    {id: 'rights', title: 'Pays et licences', blocks: [
      {table: {head: ['Nom', 'À savoir'], rows: [
        ['Claude, Codex', "La Chine continentale ne figure sur aucune des deux listes de pays pris en charge ([Anthropic](claudeRegions), [OpenAI](openaiRegions))"],
        ['Sora', "API fermée depuis le 24 septembre 2026. Les étapes des anciens tutoriels ne marchent plus ([annonce](sora))"],
        ['Veo 3.1', "A quitté l'API Gemini le 22 octobre, remplacé par Gemini Omni Flash. Dans l'Espace économique européen, on ne peut pas envoyer sa propre vidéo à modifier ([documentation](omni))"],
        ['Poids de MiniMax H3', "La licence exclut l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis ([licence](minimax))"],
        ['HunyuanVideo 1.5, Hunyuan3D 2.1', "La licence exclut l'Union européenne, le Royaume-Uni et la Corée du Sud, et les œuvres générées ne peuvent pas y être utilisées non plus ([licence](hunyuan))"],
        ['Poids de LTX-2.5', 'Gratuits en dessous de 10 millions de dollars de revenus annuels, sociétés affiliées comprises ([licence](ltxLicence))'],
        ['Kling', "Les conditions de l'application et celles de l'API ne disent pas la même chose de l'usage commercial. Pour un projet client, passez par l'API payante et gardez une copie des conditions du jour ([conditions de l'API](klingPaid))"]
      ]}},
      "Des « poids ouverts » annoncés sur une page web ne sont pas utilisables partout. Pour chaque modèle, lisez d'abord le passage de la licence sur les territoires."
    ]}
  ]
};
