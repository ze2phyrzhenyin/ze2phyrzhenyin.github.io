export default {
  nav: 'Hybride',
  title: 'Maquette grise et modèle vidéo',
  sections: [
    {id: 'when', title: 'Dans quels cas', blocks: [
      "Blender s'occupe du cadre, des déplacements et du temps ; le modèle vidéo, de la peau, du tissu, du feu, de l'eau et de la foule. Vous y perdez en exactitude : ClayBench a comparé 200 cas, et 29 à 45 % des points justes dans la maquette étaient perdus après génération ([article](claybench)).",
      {table: {head: ['Plan', 'Méthode'], rows: [
        ["Forme d'un produit, logo, texte, cotes", 'Film fini directement dans Blender'],
        ['Plan à modifier plusieurs fois', 'Film fini directement dans Blender'],
        ["Jeu d'acteur, cheveux et poils, foule", 'Maquette grise et modèle vidéo'],
        ['Feu, fumée ou vague pendant quelques secondes', 'Essayer les deux et comparer le temps'],
        ['Même lieu qui revient souvent', 'Décor dans Blender, personnages générés, puis compositing']
      ]}},
      "Un personnage qui passe derrière un poteau ou deux personnes qui se croisent posent le plus de problèmes : 61 à 86 % des occultations justes dans la maquette se perdent. Ne placez pas une action importante dans une occultation, ou partagez-la en deux plans."
    ]},
    {id: 'export', title: 'Exporter depuis Blender', blocks: [
      {list: [
        'La vidéo de la maquette grise, exactement de la durée du plan. Beaucoup de services facturent à la seconde de vidéo de référence.',
        "La passe de profondeur et une carte de segmentation sémantique, où le ciel, les bâtiments et les personnes ont chacun leur couleur. Dans ClayBench, les utiliser à la place d'une maquette détaillée donne 0,6 point de plus au total ; sur les critères qui suivent l'action événement par événement, Seedance perd 2 points, sur 100 dans les deux cas. Essayez les deux sur un même plan avant de choisir.",
        "L'image définitive du début : faites mettre en couleur la première image de la maquette par un modèle d'image, et ne l'utilisez qu'après l'avoir regardée.",
        "Arrêtez-vous quand les grandes formes et les points de contact sont justes. PrevisWorld a comparé : les images générées à partir de la maquette la plus simple obtiennent 3,95 en réalisme, celles de la plus détaillée 2,96 seulement, sur 5 ([article](previsworld)). Décrivez les matières et la lumière dans le prompt.",
        "Un dessin au trait pour les produits et l'architecture, la profondeur pour les paysages, le squelette pour les personnages à moyenne ou grande distance."
      ]}
    ]},
    {id: 'models', title: 'Modèles qui acceptent une maquette', blocks: [
      {table: {head: ['Modèle', 'Utilisation', "Durée d'un clip", 'Prix par seconde en 1080p'], rows: [
        ['[Seedance 2.5](seedance)', "La vidéo de la maquette sert de référence, les images donnent l'apparence, le prompt dit quel fichier commande quoi", '30 secondes au plus', '0,68 $, via Runway, plus 0,34 $ par seconde de maquette'],
        ['[Kling 4.0](klingApi)', "Maquette dans `feature_video`. Dans `base_video`, c'est la vidéo grise elle-même qui est modifiée", '3 à 30 secondes', '0,141 $ avec une maquette, en comptant les secondes du résultat et celles de la maquette ; 0,235 $ sans'],
        ['[LTX-2.5](ltxLayout)', 'Adaptateur fait pour les maquettes grises de Blender, poids ouverts', 'Clips courts', 'Votre propre carte graphique'],
        ['[Luma Ray3.2](luma)', '16 images clés au plus', "20 secondes au plus pour modifier une vidéo", 'Selon la formule']
      ]}},
      "Vérifié le 12 décembre 2026. Un film de 60 secondes entièrement en Kling 1080p, avec la maquette grise comme référence, coûte environ 16,92 $ par passage, sans compter les reprises. Essayez dans la résolution la plus basse et passez en 1080p une fois le plan arrêté.",
      {list: [
        "LTX-2.5 recommande 24 images/s. Largeur et hauteur doivent être divisibles par 64, par exemple 1920 × 1088, et le nombre d'images est un multiple de 8 plus 1, par exemple 97 ou 121. N'écrivez ni « clay » ni « 3D » dans le prompt.",
        "Un visage dans la référence peut être refusé ; prenez celui d'un personnage 3D.",
        "Ce sont les pieds qui glissent le plus facilement. Pour un plan de marche, cadrez au-dessus des genoux.",
        "Avec un seul compte, [l'API de Runway](runwayApi) donne accès à plusieurs fournisseurs, ce qui sert à les comparer sur la même maquette."
      ]}
    ]},
    {id: 'rights', title: 'Pays et licences', blocks: [
      {table: {head: ['Nom', 'À savoir'], rows: [
        ['Sora', "API fermée depuis le 24 septembre 2026. Les étapes des anciens tutoriels ne marchent plus ([annonce](sora))"],
        ['Veo 3.1', "A quitté l'API Gemini le 22 octobre, remplacé par Gemini Omni Flash. Dans l'Espace économique européen, on ne peut pas envoyer sa propre vidéo à modifier ([documentation](omni))"],
        ['Poids de MiniMax H3', "La licence exclut l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis ([licence](minimax))"],
        ['HunyuanVideo 1.5, Hunyuan3D 2.1', "La licence exclut l'Union européenne, le Royaume-Uni et la Corée du Sud, et les œuvres générées ne peuvent pas y être utilisées non plus ([licence](hunyuan))"],
        ['Poids de LTX-2.5', 'Gratuits en dessous de 10 millions de dollars de revenus annuels, sociétés affiliées comprises ([licence](ltxLicence))'],
        ['Kling', "Les conditions de l'application et celles de l'API ne disent pas la même chose de l'usage commercial. Pour un projet client, passez par l'API payante et gardez une copie des conditions du jour ([conditions de l'API](klingPaid))"]
      ]}},
      "Des « poids ouverts » annoncés sur une page web ne sont pas utilisables partout. Pour chaque modèle, lisez d'abord le passage de la licence sur les territoires."
    ]},
    {id: 'check', title: 'Contrôler les clips reçus', blocks: [
      {list: [
        "Superposez le clip généré à la maquette avec 50 % d'opacité pour voir si la caméra ou le temps a dérivé.",
        "Comptez les personnes, les doigts et les fenêtres ; comparez les vêtements et les couleurs entre la première et la dernière image.",
        "Reprenez un à un les contrôles de la maquette. Un plan faux est à refaire, ou à passer dans Blender.",
        "Demandez au service une sortie ProRes ou une séquence PNG avant le montage avec les plans 3D. Un H.264 8 bits montre des bandes dès qu'on l'étalonne.",
        "Une image générée par un modèle doit être signalée à la publication, voir [Livraison](#delivery/labels)."
      ]},
      "Un style appliqué image par image scintille, surtout là où un objet en cache un autre ou découvre une zone nouvelle ([VISTA](vista)). Faites le style autant que possible dans les matériaux et au compositing."
    ]},
    {id: 'assets', title: 'Générer des éléments 3D', blocks: [
      {table: {head: ['Outil', 'Convient à', 'Licence'], rows: [
        ['[Meshy](meshyChangelog)', "T3 sort des quads, pour un accessoire encore à modifier ; 7.5 a beaucoup de polygones, pour un objet dont la forme ne changera plus", "Avec une formule payante, le modèle est à vous, sauf si vous le publiez dans leur communauté ; avec la version gratuite, attribution obligatoire"],
        ['[Tripo](tripo)', 'P2 et H3.1 peuvent sortir des quads, pas H3.5', 'Selon la formule'],
        ['[TRELLIS.2](trellis)', 'Open source, environ 17 secondes par objet en 1024³', 'MIT ; demande Linux et une carte NVIDIA avec 24 Go de mémoire vidéo'],
        ['[Mixamo](mixamo)', 'Mouvements de personnages', "Usage commercial permis dans un film ; les fichiers de mouvement d'origine ne se redistribuent pas"],
        ['Gaussian splatting', 'Vraies pièces et vraies rues en arrière-plan', "Voir la licence à la source. Import direct dans Blender 5.3, éclairage presque impossible à refaire"]
      ]}},
      "Sur un modèle généré, mesurez d'abord les dimensions, comptez les pièces et regardez l'arrière. Gekkode a demandé à un générateur un monstre à quatre pattes et en a reçu un à six ([article](gekkode)). Pour un sujet proche de la caméra, prenez un modèle acheté ou fait exprès."
    ]}
  ]
};
