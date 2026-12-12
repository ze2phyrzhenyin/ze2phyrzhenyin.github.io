export default {
  nav: 'Rendu',
  title: 'Rendu, temps et coût',
  sections: [
    {id: 'settings', title: "Réglages selon l'étape", blocks: [
      {table: {head: ['', 'Maquette grise', "Images d'essai", 'Film fini'], rows: [
        ["Taille de l'image", 'Moitié', 'Moitié, taille réelle au dernier tour', 'Taille réelle'],
        ["Plafond d'échantillons", '16', '96', '128 au départ, à augmenter selon le plan le plus sombre'],
        ['Seuil de bruit', '0,1', '0,05', '0,03 à 0,01'],
        ['Flou de mouvement', 'Non', 'Oui', 'Oui'],
        ['Fichiers', 'PNG 8 bits', 'PNG 8 bits', 'EXR demi-précision, puis PNG 16 bits après compositing'],
        ["Film d'exemple, par image (M1 Pro)", '1,1 seconde', '3,5 à 6,5 secondes', '22 à 34 secondes']
      ]}},
      "Les réglages d'usine de Blender ne sont pas prévus pour un court film. En 5.2.3, le moteur par défaut est EEVEE, Cycles est à 4 096 échantillons, le flou de mouvement est désactivé, le motif de bruit est le même à chaque image et un volume ne diffuse la lumière qu'une fois. Écrivez tout ceci dans le script :",
      {code: 'setup'},
      "EEVEE ou Cycles : prenez EEVEE pour la stylisation, le texte et les courtes vidéos pour les réseaux, Cycles pour le verre, l'eau et les intérieurs. EEVEE calcule les reflets surtout à partir des pixels déjà présents à l'image, et ils peuvent se couper près des bords ; placez une sonde de réflexion, ou rendez 5 à 10 % plus large, puis recadrez. Il ne peut pas non plus utiliser plusieurs cartes graphiques à la fois ([manuel](eevee))."
    ]},
    {id: 'passes', title: 'Passes de rendu', blocks: [
      "Enregistrez les images finales en EXR multicouche : les changements de ce tableau se font alors sans nouveau rendu. Les passes s'activent avant le rendu complet, on ne peut pas les ajouter après.",
      {table: {head: ['Passe', 'Ce qui reste modifiable après le rendu', 'À savoir'], rows: [
        ['Light Groups', 'Intensité et couleur de chaque lampe', "Répartir d'abord les lampes et le World en groupes"],
        ['Cryptomatte', 'Sélectionner un objet ou un matériau et l\'étalonner à part', 'Ne pas réduire l\'image avant la sélection, sinon les bords sont faux'],
        ['Mist', 'Densité et couleur de la brume', 'Régler le début et la profondeur dans le World'],
        ['Denoising Data', 'Refaire le débruitage autrement', "Contient l'image bruitée, les fichiers grossissent beaucoup"],
        ['Vector', 'Ajouter un flou de mouvement au compositing', 'Vide si le flou de mouvement est activé au rendu']
      ]}},
      "Essai dans la 5.2.3 sur une petite scène : avec tout ce qui précède et trois groupes de lampes, le fichier pèse environ 8 fois plus qu'une seule couche. Rendez une image, regardez sa taille et multipliez par le nombre d'images. Si la caméra, un objet ou un reflet change, il faut refaire le rendu.",
      "Rendez 8 à 12 images de plus au début et à la fin de chaque plan, pour pouvoir encore déplacer la coupe au montage."
    ]},
    {id: 'noise', title: 'Bruit et scintillement', blocks: [
      {compare: 'samples', alt: "Le même détail avec trois plafonds d'échantillons", labels: ['4', '32', '128'], caption: "Nombre maximal d'échantillons par pixel, débruitage activé partout. Sur une image isolée, on ne voit presque pas de différence."},
      "La différence apparaît en mouvement. Rendez deux fois la même image avec une graine différente et soustrayez les deux résultats. Plus l'écart est grand, plus l'image semblera bouillir une fois animée. Mesures sur l'image 110 du film d'exemple, 1280 × 720, 1024 échantillons au plus, M1 Pro :",
      {table: {head: ['Seuil de bruit', 'Par image', "Écart moyen entre les deux, sur l'échelle 0 à 255"], rows: [
        ['0,1', '12 secondes', '0,60'], ['0,05', '16 secondes', '0,59'], ['0,02', '46 secondes', '0,49'], ['0,01', '86 secondes', '0,36']
      ]}},
      {list: [
        "Réglez d'abord le seuil de bruit, puis le plafond d'échantillons. Avec un seuil de 0,05, passer le plafond de 32 à 128 n'a pas réduit l'écart : les pixels avaient atteint le seuil depuis longtemps et s'étaient arrêtés.",
        "Le débruitage efface les détails mal calculés et peut donner un mur ou un brouillard différent à chaque image. La documentation d'OpenImageDenoise indique qu'il n'est pas stable dans le temps ([documentation](oidn)). Rendez 24 images de suite avec les réglages définitifs et montrez-les à quelqu'un.",
        "Activez `use_animated_seed`. Sinon, dès que la caméra bouge, le bruit ressemble à une saleté sur l'objectif.",
        "Contre les points blancs isolés, limitez la lumière indirecte (clamp), entre 3 et 10. Ne limitez pas la lumière directe, les lampes s'assombriraient.",
        "Les cartes NVIDIA ont une autre solution, sans bouton dans l'interface : `bpy.ops.cycles.denoise_animation()` débruite dans le temps les EXR multicouches déjà rendus. Il lui faut les données de débruitage et la passe Vector, que Cycles n'écrit pas quand le flou de mouvement est activé. Nous ne l'avons pas essayée."
      ]}
    ]},
    {id: 'render', calculator: 'render', title: 'Temps de rendu', blocks: [
      "Ne comptez pas la première image, qui comprend la compilation des shaders. Faites la moyenne de trois images à partir de la deuxième, dont l'une est la plus lourde du film. Multipliez ensuite l'estimation par 2 pour garder de quoi refaire des rendus : le film de 20 secondes de manfye a pris 2 heures 12 minutes de rendu pur et 4 heures 40 minutes avec les reprises ([relevé](manfye))."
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
    ]},
    {id: 'traps', title: 'Pièges du rendu en arrière-plan', blocks: [
      {table: {head: ['Symptôme', 'Cause', 'Solution'], rows: [
        ['Un objet reste à son point de départ', 'Simulation non précalculée', 'Précalculer dans un fichier, vérifier le cache avant le rendu'],
        ['Le script échoue mais la tâche est déclarée réussie', '`--python-exit-code` absent, ou placé après `-P`', "Le placer avant `-P`, avec un nombre de 1 à 255"],
        ['Les réglages de sortie sont ignorés', "Les arguments s'exécutent dans l'ordre", 'Placer `-o`, `-s`, `-e` avant `-a`'],
        ["D'anciennes images se mêlent au film", 'La reprise saute les fichiers déjà présents', "Un dossier par version. Le script du film d'exemple retient le numéro de version et s'arrête si le code a changé ; nous sommes aussi tombés une fois dans ce piège en faisant les images comparées"],
        ["Un fichier vide réservé n'est jamais rempli", 'Un plantage laisse un fichier de 0 octet', 'Supprimer les images de 0 octet avant de relancer'],
        ['Erreur sur `action.fcurves`', 'Interface changée dans Blender 5', "Utiliser `channelbag` ; la syntaxe est dans le fichier `AGENTS.md` du film d'exemple"],
        ['Image toute noire', 'Un volume dans World masque le soleil et le ciel', 'Mettre le brouillard dans une grande boîte, pas dans World'],
        ['Les objets proches disparaissent', '`clip_start` de la caméra vaut 0,1 mètre par défaut', 'Le mettre à 0,01 pour un plan macro'],
        ['EEVEE ne démarre pas dans un conteneur', "Par défaut, les conteneurs NVIDIA n'ont pas les fonctions graphiques", 'Définir `NVIDIA_DRIVER_CAPABILITIES=all` avant le démarrage'],
        ['Blender plante dès le lancement dans Codex', 'Le bac à sable ne voit pas la carte graphique', 'Voir [Rôles](#agents/sandbox)']
      ]}}
    ]},
    {id: 'checks', title: 'Contrôles après le rendu', blocks: [
      {code: 'checks'},
      "`check_frames.py` cherche les images manquantes, noires ou répétées, les mauvaises dimensions et les sauts de luminosité. Les coupes prévues au découpage sont ignorées ; un éclair ou une lampe qui s'allume est signalé aussi, et quelqu'un doit y jeter un œil. Supprimez l'EXR et le PNG des images abîmées, puis relancez le rendu et `film/grade.py` : seules ces images seront refaites.",
      "Sur la même machine, avec la même version et la même graine, les images refaites raccordent, mais les fichiers ne sont pas forcément identiques octet par octet. Comparez les images avec une tolérance, pas par l'empreinte des fichiers."
    ]}
  ]
};
