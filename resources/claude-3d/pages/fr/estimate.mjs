export default {
  nav: 'Coûts',
  title: 'Coûts',
  heroAlt: 'La même image en quatre bandes : 1, 8 et 64 échantillons par pixel, puis après débruitage',
  sections: [
    {id: 'render', calculator: 'render', title: 'Temps de rendu 3D', blocks: [
      "Ne comptez pas la première image, qui comprend la compilation des shaders. Faites la moyenne de trois images à partir de la deuxième, dont l'une est la plus lourde du film. Multipliez ensuite l'estimation par 2 pour garder de quoi refaire des rendus : le film de 20 secondes de manfye a pris 2 heures 12 minutes de rendu pur et 4 heures 40 minutes avec les reprises ([relevé](manfye))."
    ]},
    {id: 'generate', calculator: 'generate', title: 'Coût de la génération IA', blocks: [
      "Un calcul sur la seule durée du film est loin du compte, parce que les prises écartées se paient aussi. D'après les chiffres publiés, « 疍家风云 » (La saga des Tanka) a demandé environ 43 prises par plan en moyenne ([article](danjia)), et le court film sur Don Quichotte environ 10 ([entretien](quixote)). Comptez les prises dans le budget.",
      {table: {head: ['Modèle', '480p', '720p', '1080p', '4K'], rows: [
        ['Seedance 2.5', '0,20 $', '0,30 $', '0,68 $', '1,10 $'],
        ['Seedance 2.5 Flash', '0,13 $', '0,20 $', '', ''],
        ['Kling 4.0', '', '0,157 $', '0,235 $', '0,549 $'],
        ['Wan 3.0, HappyWan', '0,05 $', '0,10 $', '0,20 $', ''],
        ['MiniMax H3', '', '0,10 $, en 768p', '', ''],
        ['Gemini Omni 1.2 Flash', '', '0,07 $', '0,10 $', '0,21 $'],
        ["Aleph 2.0, modification d'une prise de vues", '', '0,28 $', '', '']
      ]}},
      "Prix par seconde, en dollars. Ils viennent de la [page des tarifs](runwayPricing) de Runway, sauf ceux de Kling 4.0, tirés de sa propre [grille](klingPrice), le 12 décembre 2026. Les secondes de vidéo de référence sont le plus souvent facturées en plus. Les applications décomptent des crédits d'abonnement, qui ne correspondent pas à ces chiffres."
    ]},
    {id: 'quota', calculator: 'quota', title: "Quota d'abonnement", blocks: []},
    {id: 'api', calculator: 'api', title: "Coût de l'API", blocks: []},
    {id: 'gpu', title: 'Louer une carte graphique', blocks: [
      {table: {head: ['Carte', 'Score Blender', 'RunPod, par heure', 'Vast.ai, par heure, prix médian'], rows: [
        ['RTX 4090 24 Go', '11 553', '0,89 $', '0,48 $'],
        ['RTX 5090 32 Go', '16 123', '1,39 $', '0,67 $'],
        ['L40S 48 Go', '8 605', '1,09 $', '0,74 $'],
        ['RTX PRO 6000 96 Go', 'Non trouvé', '2,69 $', '1,57 $'],
        ['M1 Pro, pour comparaison', '534', '', '']
      ]}},
      "Les scores sont les médianes de [Blender Open Data](openData) pour la 5.2.0, RunPod est au [prix affiché](runpod) le 11 décembre 2026. [Vast.ai](vast) est un marché : la colonne donne les médianes que nous avons relevées le 12 décembre dans ses offres publiques, avec 60 machines pour la 4090 et 24 pour la PRO 6000. Si la scène tient dans 24 Go, louez une 4090, qui donne le plus de rendu par dollar. Les cartes de centre de données ont un nom connu, mais l'A100 obtient un score inférieur à celui de la RTX 3090.",
      {list: [
        "Deux cartes vont au mieux deux fois plus vite, et leurs mémoires ne s'additionnent pas. Une scène qui ne tient pas dans 24 Go ne tient pas non plus dans deux 4090, et emprunter la mémoire vive ralentit beaucoup le rendu.",
        "Au démarrage, rendez une image et vérifiez le pilote, la mémoire vidéo et le temps avant de lancer tout le film. Certaines machines à 4090 ont un pilote trop ancien pour OptiX.",
        "Rapatriez les images pendant le rendu. Une machine peut disparaître sans prévenir, et quand le solde du compte est épuisé, les données qui ne sont pas sur un volume réseau sont supprimées ([documentation](runpodStorage)).",
        "Une machine arrêtée paie encore son stockage, et au redémarrage la carte peut avoir été louée par quelqu'un d'autre. Supprimez la machine à la fin du rendu et vérifiez par script qu'elle l'est vraiment.",
        "Placez la planification et la surveillance sur une machine qui ne se met pas en veille. Quand le portable est refermé, la carte distante tourne à vide.",
        "Découpez la tâche en lots de 50 à 100 images. Si une machine tombe en panne, un seul lot est à refaire.",
        "Les hôtes de Vast.ai sont des particuliers. N'y mettez pas un produit que le client n'a pas annoncé."
      ]},
      "En vérifiant une facture, nous avons trouvé que les cartes louées n'avaient pas rendu pendant 37 % du temps : attente de fichiers, attente de la tâche suivante, oubli d'arrêt. Écrivez d'abord la file d'attente et l'arrêt automatique, puis louez une carte plus rapide."
    ]},
    {id: 'farm', title: 'Ferme de rendu', blocks: [
      "Quand le projet est terminé et à livrer le lendemain, une ferme est intéressante, avec une centaine de machines à la fois. RebusFarm facture à l'heure OctaneBench, 0,45 centime d'euro l'unité ([tarifs](rebus)). À ce tarif, une carte notée 1639 revient à environ 7,4 € par heure, plus cher que la location directe. Avant l'envoi, précalculez les simulations et empaquetez les textures dans le fichier. SheepIt est gratuit, mais par défaut tous les membres peuvent rendre votre projet ; ne l'utilisez pas pour un client ([site](sheepit))."
    ]}
  ]
};
