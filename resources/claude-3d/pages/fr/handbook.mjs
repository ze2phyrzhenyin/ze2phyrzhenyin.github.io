export default {
  nav: 'Manuel',
  title: 'Manuel',
  heroAlt: 'La même image en fil de fer',
  sections: [
    {id: 'kit', title: "Projet d'exemple", blocks: [
      "« Trois oranges », 8 secondes, 3 plans. Les modèles, les matériaux, les lumières et le son sont produits par des scripts, sans rien télécharger. Licence MIT, vous pouvez en faire votre propre film. Il faut Blender 5.2 ou plus récent, ffmpeg et Python 3.10 ou plus récent, avec `numpy` et `pillow` installés.",
      {download: 'kit', label: 'Télécharger le projet (ZIP)'},
      {code: 'run'},
      {table: {head: ['Fichier', 'Contenu'], rows: [
        ['`BRIEF.md`, `shots.json`, `ASSETS.md`', 'Brief, découpage, origine des ressources'],
        ['`AGENTS.md`, `CLAUDE.md`', 'Règles pour les deux agents'],
        ['`film/layout.py`, `film/test_layout.py`', 'Formules de chaque mouvement et de chaque caméra, tests à lancer sans ouvrir Blender'],
        ['`film/scene.py`', 'Modèles, matériaux, lumières'],
        ['`film/render.py`, `film/grade.py`', "Rendu que l'on peut interrompre, conversion d'EXR en PNG"],
        ['`tools/`', 'Planche-contact, contrôle image par image, son, encodage'],
        ['`.claude/agents`, `.codex/agents`, `reviews/`', 'Relecteur et fiche de relecture'],
        ['`.codex/rules`', 'Accès à la carte graphique pour Blender dans Codex']
      ]}},
      "Pour votre propre film, gardez `film/render.py`, `film/lib.py`, `tools/` et les règles, et faites réécrire `film/layout.py` et `film/scene.py` par l'agent. Testé sous macOS avec Blender 5.2.3 ; nous n'avons pas essayé sous Windows ni sous Linux."
    ]},
    {id: 'prompts', title: 'Prompts pour la 3D', blocks: [
      "À utiliser dans le dossier du projet. Remplacez ce qui est entre crochets, envoyez un seul prompt à la fois et regardez le résultat avant le suivant.",
      {prompt: "Je veux faire un court film 3D de [8 secondes] pour [une page web]. Contenu : [une phrase].\nDoit être exact : [cotes, logo, couleurs]. Ne doit pas apparaître : [à énumérer].\nLis AGENTS.md, puis réécris BRIEF.md dans le format du film d'exemple. Là où rien n'est décidé, écris « à définir » et fais-moi la liste pour que je choisisse, avec pour chaque point ta proposition et sa raison, en une phrase. N'écris pas encore de code.", label: 'Écrire le brief'},
      {prompt: "Écris shots.json d'après BRIEF.md. Pour chaque plan, une action et un mouvement de caméra, avec la première et la dernière image, la position de caméra, le point visé, la focale, l'ouverture, la mise au point et la liste des objets à l'image.\npurpose dit ce que le spectateur voit changer ; accept contient 3 critères auxquels on répond par oui ou par non, dont un qui dit vers où le sujet est tourné à la fin et où il se trouve dans l'image.\nDonne-moi ensuite un tableau : plan, secondes, ce qu'on voit, ce qu'on entend, ce qui le relie au plan précédent. Indique la seconde dont tu es le moins sûr.", label: 'Écrire le découpage'},
      {prompt: "Fais seulement [les images 100 à 112 du plan 2], le passage le plus difficile du film. Propose deux méthodes, rends pour chacune 3 images en qualité finale et place-les côte à côte.\nIndique les secondes par image (sans la première), la mémoire utilisée et si une simulation à précalculer est nécessaire. Dis-moi laquelle tu choisis et en quoi l'autre est moins bonne.", label: 'Tester la seconde la plus difficile'},
      {prompt: "Réécris film/layout.py et film/scene.py, en commençant par la maquette grise. Tous les mouvements sont des fonctions du numéro d'image.\nAjoute ces contrôles dans film/test_layout.py : point le plus bas de chaque objet posé, distance entre les objets en contact, distance de roulement et angle de rotation, déplacement de la caméra à chaque image, position du sujet dans le cadre.\nQuand les tests passent, rends toute la maquette grise, donne-moi la vidéo, puis fais une planche-contact, ouvre-la et regarde-la, puis dis-moi ce qui diffère de shots.json.", label: 'Maquette grise'},
      {prompt: "La maquette grise est validée, ne touche plus aux caméras ni aux mouvements. Fais les matériaux et les lumières, en rendant d'abord les 4 images [12, 56, 110, 150].\nUn éclairage principal qui vient de [la fenêtre en arrière à gauche]. Pour chaque matériau, écris d'où vient la variation de rugosité.\nUn tour ne change qu'une catégorie ; numérote les images avec --tag, sans rien écraser. Après le rendu, ouvre-les en taille réelle, recadre un point de contact, un bord de la zone nette et l'endroit le plus sombre, puis écris en chiffres les écarts avec BRIEF.md.", label: "Images d'essai"},
      {prompt: "Voici les remarques de la relecture : [à coller]. Vérifie-les d'abord une par une et mesure ce qui peut l'être. Écris lesquelles sont fondées, lesquelles ne le sont pas, et pourquoi.\nNe corrige que celles qui sont fondées, la plus grave en premier. Rends ensuite les mêmes images et place-les à côté de celles du tour précédent. Liste les objets et les paramètres modifiés ; ne touche pas à ce que je ne t'ai pas demandé.", label: 'Corriger après relecture'},
      {prompt: "Prépare le rendu complet. Copie le projet dans un nouveau dossier ; le rendu ne lit que cette copie.\nRends d'abord 3 images avec les réglages du film fini, dont la plus lourde, calcule le temps total et donne-le-moi multiplié par 2. Quand je serai d'accord, lance le rendu dans tmux ou dans un terminal séparé, avec un journal et la mise en veille désactivée.\nToutes les 50 images, donne l'avancement et la moyenne des secondes par image. À la fin, lance tools/check_frames.py, supprime les images abîmées et rends-les à nouveau. Pour ce que tu n'as pas regardé, écris « pas regardé ».", label: 'Rendu complet'},
      {prompt: "Assemble les fichiers de livraison : master en ProRes, version web en H.264, et une version de plus pour [plateforme]. Cale les sons sur les numéros d'image de shots.json.\nAprès l'encodage, affiche avec ffprobe les dimensions, la cadence, le nombre d'images et les métadonnées de couleur, et avec ebur128 le niveau et la crête.\nExtrais du film l'image avant et l'image après chaque coupe et montre-les-moi. Termine par la liste des ressources avec leur licence, des images générées par un modèle s'il y en a, et des contrôles qui n'ont pas été faits.", label: 'Livraison'}
    ]},
    {id: 'ai-prompts', title: 'Prompts pour la vidéo IA', blocks: [
      "Ces prompts s'adressent à Claude Code ou à Codex. L'agent écrit ensuite ceux des modèles d'image et des modèles vidéo, et note chaque résultat. Pour la façon d'écrire un plan, voir [Prompt](#ai/prompt).",
      {prompt: "Je veux faire avec un modèle vidéo un court film de [30 secondes, vertical]. Contenu : [une phrase].\nDresse d'abord la liste des ressources, une ligne par personnage, par décor et par accessoire, avec l'apparence, les dimensions, les couleurs et les plans où la ressource sert. Là où rien n'est précisé, écris « à définir » et fais-moi la liste pour que je choisisse.\nÉcris ensuite, pour chaque ressource, un prompt d'image. Personnage : quatre images, visage de près et de face, buste, en pied, de dos, même lumière, fond gris. Décor : une vue de dessus et des vues sans personnage dans deux directions.\nN'utilise aucun nom d'artiste vivant, de studio, de marque ou de personne réelle.", label: 'Liste des ressources et planches de référence'},
      {prompt: "D'après shots.json, écris pour chaque plan le prompt de sa première image. Précise le format, la focale, la hauteur de caméra, d'où vient la lumière, où se tient le personnage dans l'image et quelles planches de référence utiliser.\nTout ce qui apparaît dans le plan doit être visible dès la première image.\nQuand les images sont faites, ouvre-les et regarde-les, place-les à côté des planches et du plan précédent, et liste ce qui ne concorde pas. Ne génère aucune vidéo avant mon accord.", label: 'Première image de chaque plan'},
      {prompt: "Les premières images sont validées. Écris le prompt vidéo de chaque plan et enregistre-le dans un fichier comme prompts/s01.txt.\nFormat : description du style, la même pour tout le film, sans changer un mot ; rôle de chaque référence ; action et mouvement de caméra seconde par seconde ; son ; ce qui ne doit pas apparaître. Deux actions au plus par tranche de temps.\nCalcule d'abord le coût : secondes du plan × prix par seconde × 5 prises, avec un total pour la résolution la plus basse et un pour le 1080p. Quand je serai d'accord, génère par l'API de [modèle] 2 prises par plan dans la résolution la plus basse.\nNote chaque génération dans takes.csv : plan, numéro de prise, version du prompt, images de référence, graine, secondes, coût, nom du fichier.", label: 'Prompts vidéo et suivi des prises'},
      {prompt: "Regarde les [4] prises du [plan 3]. Pour chacune, extrais 2 images par seconde, plus la première et la dernière, et réunis-les sur une planche-contact.\nPour chaque prise, écris si le nombre de personnes, les mains, le visage, les vêtements ou les accessoires changent ; si l'action se passe à la seconde prévue ; si la gauche et la droite, la lumière et les couleurs raccordent avec le plan précédent ; quelles secondes sont utilisables.\nChoisis une prise et explique pourquoi. Si aucune ne convient, dis-moi s'il faut changer la première image, changer le prompt ou couper le plan en deux, une seule de ces solutions. Pour ce qu'une image fixe ne montre pas, écris « à regarder en mouvement ».", label: 'Choisir une prise'}
    ]},
    {id: 'trouble', title: 'Dépannage du rendu 3D', blocks: [
      {table: {head: ["Ce qu'on voit", 'Cause probable', "À essayer d'abord"], rows: [
        ['Aspect de plastique', 'Même rugosité partout, pas de chanfrein, reflets trop blancs', "Varier la rugosité, chanfreiner les arêtes, baisser l'éclairage principal d'un diaph"],
        ['Image grise et plate', 'Lumières tout autour, ombres remplies par les appoints', 'Éteindre les appoints, ne garder que l\'éclairage principal, de trois quarts arrière'],
        ['Aspect de jouet', 'Profondeur de champ trop faible, mouvements trop rapides, détails trop gros', "Fermer à f/8 ou plus, calculer les temps d'après la hauteur réelle, affiner les détails"],
        ['Objet qui flotte', "Un jour entre l'ombre et l'objet", "Mesurer le sommet le plus bas, l'enfoncer de quelques dixièmes de millimètre"],
        ['Glissement au sol', 'La distance parcourue ne correspond pas à la rotation ou au pas', "Calculer l'angle d'après la longueur d'arc, bloquer la position pendant les images où le pied appuie"],
        ['Saccades', 'Pas de flou de mouvement, ou animation à 24 images/s dans un film à 60 images/s', "Activer l'obturateur à 0,5, vérifier la cadence de l'animation et de la sortie"],
        ['Murs qui bouillonnent', 'Trop peu d\'échantillons, le débruitage fait tout le travail', 'Baisser le seuil de bruit, rendre 24 images de suite et les regarder'],
        ['Cercles dans le ciel', '8 bits ne suffisent pas pour les couleurs', "Sortir en EXR ou en PNG 16 bits, ajouter un peu de bruit fin avant l'encodage"],
        ["Plus sombre après l'envoi, rouge tirant sur l'orange", 'Norme de couleur absente du fichier, ou mauvaise matrice', "Convertir en BT.709 et l'écrire dans les métadonnées"],
        ['Personnage principal difficile à voir', 'Plusieurs zones claires ou en mouvement', "Garder un seul endroit très clair, assombrir le reste d'un diaph"],
        ['Sujet perdu après une coupe', "L'endroit regardé dans un plan est loin du sujet du plan suivant", "Placer le sujet dans la même partie de l'image avant et après la coupe"],
        ['Aucun progrès malgré les retouches', "On n'a fait que régler des paramètres", 'Changer de ressource ou de cadre, ou retirer un élément']
      ]}}
    ]},
    {id: 'prompt', title: 'Construire un kit de zéro', tool: 'developerPrompt', blocks: [
      "Si vous ne partez pas du film d'exemple et voulez que l'agent refasse la recherche, les choix et les outils pour votre projet, prenez ce long prompt. Remplissez d'abord les quatre champs, puis copiez-le."
    ]},
    {id: 'sources', title: 'Sources', tool: 'sources', blocks: [
      "Cette édition s'appuie sur la documentation officielle, les articles et les dépôts des auteurs accessibles le 12 décembre 2026, ainsi que sur nos notes pour [sept films](films) et sur des mesures faites avec le film d'exemple. La plupart des articles sont des prépublications qui n'ont pas encore été évaluées. Les chiffres que nous donnons comme mesurés viennent d'un seul M1 Pro et changeront sur une autre machine. Les prix, les modèles et les licences évoluent : relisez la page d'origine avant de commencer."
    ]}
  ],
  promptTool: {
    brief: [
      ['Projet', "Présentation d'un appareil photo bi-objectif"],
      ['Matériel et système', 'MacBook Pro, 18 Go'],
      ['Budget', '10 euros au plus pour les services externes'],
      ['Livraison', '20 secondes, 1080p, avec le projet modifiable']
    ],
    copy: 'Copier le prompt', download: 'Télécharger en TXT', fullPrompt: 'Lire le prompt complet', original: "Télécharger le prompt d'origine"
  },
  sourceGroups: {
    agents: 'Claude et Codex', papers: 'Articles de recherche', blender: 'Blender et rendu', video: 'Modèles vidéo', delivery: 'Son, encodage et publication'
  }
};
