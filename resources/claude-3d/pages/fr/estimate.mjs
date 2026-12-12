export default {
  nav: 'Coûts',
  title: 'Coûts',
  sections: [
    {id: 'render', calculator: 'render', title: 'Temps de rendu', blocks: [
      "Ne comptez pas la première image, qui comprend la compilation des shaders. Faites la moyenne de trois images à partir de la deuxième, dont l'une est la plus lourde du film. Multipliez ensuite l'estimation par 2 pour garder de quoi refaire des rendus : le film de 20 secondes de manfye a pris 2 heures 12 minutes de rendu pur et 4 heures 40 minutes avec les reprises ([relevé](manfye))."
    ]},
    //GENERATE,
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
