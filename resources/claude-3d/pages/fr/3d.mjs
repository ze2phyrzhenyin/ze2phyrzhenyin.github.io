export default {
  nav: '3D',
  title: 'Vidéo 3D',
  heroAlt: 'Gros plan sur les trois oranges, on voit les pores de la peau',
  sections: [
    {id: 'fit', group: 'Image', title: 'Dans quels cas', blocks: [
      "L'agent écrit du Python et Blender rend image par image en arrière-plan. Tout ce que montre l'image dépend de nombres : si vous en changez un, le reste ne bouge pas.",
      {table: {head: ['Plan', 'En 3D', 'Autre méthode'], rows: [
        ["Produit, logo, texte à l'écran", 'Cotes, couleurs et polices exactes', ''],
        ['Architecture, intérieur, carte, machine', "Modèle construit d'après les plans, caméra placée où l'on veut", ''],
        ['Nature morte, paysage, image abstraite', 'Une personne et un agent suffisent', ''],
        ['Un même film en de nombreuses versions', 'Changer un paramètre et relancer le rendu', ''],
        ["Visage et jeu d'acteur", "Scan et capture de mouvement, trop chers pour une petite équipe", '[Vidéo IA](#ai/acting)'],
        ['Poils, tissu, eau et feu de près', 'Possible, mais la simulation et le rendu sont longs', '[Vidéo IA](#ai), ou essayer les deux'],
        ["Écran rempli de texte, de graphiques ou d'interfaces", 'Possible, mais une page web se modifie plus vite', '[Remotion](remotion) ou [HyperFrames](hyper)'],
        ['Grand monde, film long, projet qui doit aussi être jouable', 'Temps de rendu trop long', '[Unreal Engine](unreal)'],
        ["Objet que le spectateur fait tourner lui-même", '', '[Three.js](three), avec le même code pour la vidéo et la page web']
      ]}},
      {styles: 'glassproduct lowpoly physics keynote', caption: 'Images générées avec GPT Image 2.6 pour illustrer le style. Ouvrez-en une pour voir la méthode et des exemples ; [tous les styles](#styles) sont sur une page à part.'}
    ]},
    {id: 'default', title: 'Première version et film fini', blocks: [
      {compare: 'default', alt: 'Le bol et les trois oranges, même caméra', labels: ['Éclairé de partout', "Film d'exemple"], caption: "Image 110. Les objets, la caméra et le numéro d'image sont les mêmes."},
      "La première version d'un agent ressemble souvent à « Éclairé de partout » : des lampes tout autour, une seule rugosité par matériau, des arêtes sans chanfrein, des couleurs sorties telles quelles. Les différences sont reprises plus bas une par une, avec un seul changement à chaque fois. Toutes les images viennent du [projet d'exemple](#handbook/kit) ; `--variant` permet de les refaire."
    ]},
    {id: 'light', title: 'Lumière', blocks: [
      {compare: 'light', alt: 'La même nature morte sous deux éclairages', labels: ['Uniforme', 'Une fenêtre'], caption: 'Seules les lumières ont changé.'},
      {list: [
        "Un éclairage principal dont on sait dire d'où il vient. Placé de côté ou de trois quarts arrière, il donne à l'objet une face claire, une face sombre et une ombre.",
        "Plus la source est grande et proche, plus l'ombre est douce. Le soleil d'un ciel dégagé donne une ombre dure ; un ciel couvert ou une grande fenêtre, une ombre douce.",
        'Avec un soleil un peu chaud et une lumière du ciel un peu bleue, les ombres ne sont pas bouchées.',
        "Éteignez d'abord tous les appoints, puis rallumez-les un par un. Dans le court film d'architecture d'OpenAI, Astra a supprimé les appoints cachés qui aplatissaient les pièces, et chaque source correspond à un luminaire visible ([journal de production](openaiArch)).",
        "L'émail, le métal et le verre se voient par ce qu'ils reflètent. Donnez-leur une fenêtre ou un panneau lumineux ; sans rien à refléter, ils paraissent gris.",
        "Réglez l'exposition sur trois images, la plus claire, la plus sombre et la plus ordinaire, avant de passer aux autres plans."
      ]}
    ]},
    {id: 'material', title: 'Matériaux', blocks: [
      {compare: 'material', alt: 'La même nature morte avec deux niveaux de détail des matériaux', labels: ['Rugosité unique', 'Avec détails'], caption: "Les lumières et la caméra n'ont pas bougé."},
      {list: [
        "Modélisez à la taille réelle, en mètres. La translucidité, la profondeur de champ et les simulations dépendent des dimensions. Si elles sont fausses, aucun réglage de matériau ne donnera un bon résultat.",
        "Chanfreinez les arêtes vives. Sur un bord de table, 2 à 3 millimètres suffisent pour accrocher un reflet.",
        "Faites varier la rugosité : la surface est plus brillante là où on l'a frottée, plus mate là où on la touche. Ajouter du bruit à la seule couleur ne suffit pas.",
        "Le relief a trois échelles : la forme visible, les ondulations de quelques millimètres, les creux fins qui ne se voient que de près. Sans gros plan, laissez la plus fine de côté.",
        "La couleur de base ne doit pas dépasser 0,8, selon le manuel de Blender : une surface trop claire fait rebondir la lumière et ajoute du bruit ([manuel](noise)).",
        "Le jade, la cire, la pulpe de fruit et la peau sont translucides. Utilisez Random Walk, un maillage fermé et une lumière de dos ou de côté.",
        "Faites au moins trois variantes d'un même objet. Une texture qui se répète ou deux taches identiques se repèrent au premier coup d'œil.",
        "C'est au reflet qui bouge que l'on distingue une surface brillante d'une surface mate ([étude](shinyMotion)). Dans un plan qui montre une matière, faites bouger lentement la lumière ou la caméra pendant 2 à 3 secondes, et relisez ce plan en mouvement."
      ]}
    ]},
    {id: 'lens', title: 'Focale et distance', blocks: [
      {compare: 'lens', alt: 'La même nature morte avec deux focales', labels: ['24 mm, de près', '62 mm, de loin'], caption: 'Le sujet a presque la même taille dans le cadre.'},
      "Fixez d'abord la distance, puis la focale. À 24 millimètres, de près, l'orange la plus proche est déformée et l'écart de taille entre l'avant et l'arrière est fort. À 62 millimètres avec du recul, les formes sont justes et l'arrière-plan reste contenu.",
      {table: {head: ['Sujet', 'Focale plein format', 'Hauteur de caméra'], rows: [
        ['Produit, nature morte', '50 à 100 mm', "À peu près à mi-hauteur de l'objet, ou un peu au-dessus"],
        ['Intérieur, architecture', '24 à 35 mm', "Yeux d'une personne debout, environ 1,6 m, verticales bien droites"],
        ['Personnes', '35 à 85 mm', 'Hauteur des yeux ; la contre-plongée donne de la force, la plongée en retire'],
        ['Grands espaces', "24 mm pour donner de l'espace, 100 mm et plus pour rapprocher les montagnes", 'Placer un élément dont la taille est connue'],
        ['Très petits objets', '85 à 100 mm', 'Au ras de la table']
      ]}}
    ]},
    {id: 'focus', title: 'Profondeur de champ', blocks: [
      {compare: 'focus', alt: 'La même nature morte avec trois profondeurs de champ', labels: ['Tout net', 'f/5,6', 'f/1'], caption: '62 mm, à environ 53 centimètres du sujet.'},
      {list: [
        "Le point suit le sujet. Une seule bascule de point, avec sa première et sa dernière image notées. Dans le premier plan du film d'exemple, la bascule occupait tout le plan et aucune image n'était nette ; elle a été ramenée aux images 26 à 46.",
        "Avec trop de flou, des immeubles ou des montagnes ressemblent à des maquettes sur une table ; une expérience l'a montré ([article](miniatureBlur)). Pour les vues lointaines, fermez à f/8 ou plus, ou désactivez la profondeur de champ.",
        "Utilisez les ouvertures d'un vrai objectif. Pour un arrière-plan plus flou, rapprochez-vous du sujet ou prenez une focale un peu plus longue, sans écrire f/0,2.",
        'Un texte ou un logo qui doit être net dans le film se place dans le plan de mise au point.'
      ]}
    ]},
    {id: 'contact', title: 'Contact', blocks: [
      {compare: 'contact', alt: "L'orange au-dessus de la table, puis posée dessus", labels: ['4 mm au-dessus', 'Posée'], caption: "Regardez l'ombre sous l'orange."},
      "Sous un objet posé, l'ombre est la plus noire et la plus étroite au point de contact. À 4 millimètres au-dessus, elle s'étale déjà. Calculez le sommet le plus bas du maillage, amenez-le à la hauteur de la table, puis enfoncez-le de quelques dixièmes de millimètre. Un objet mou s'aplatit au contact, un objet lourd creuse un support mou.",
      "Autour du contact, il y a aussi de la poussière, un interstice et une bande de reflets plus sombres. À faire en gros plan, inutile de loin."
    ]},
    {id: 'blur', title: 'Flou de mouvement', blocks: [
      {compare: 'blur', alt: "L'orange qui roule, avec et sans flou de mouvement", labels: ['Sans', 'Demi-image'], caption: "Image 96, l'orange de droite est en train de rouler."},
      "Blender ne l'active pas par défaut. Un obturateur à 0,5 expose pendant une demi-image, comme l'obturateur à 180 degrés du cinéma. Sans flou, un mouvement rapide saccade. Le déplacement d'une lampe n'est pas pris en compte : pour voir la traînée de phares, remplacez la lampe par un maillage émissif ([manuel](motionBlur))."
    ]},
    {id: 'colour', title: 'Conversion des couleurs', blocks: [
      {compare: 'colour', alt: 'La même image avec deux conversions des couleurs', labels: ['Standard', 'AgX'], caption: "Regardez la partie la plus claire de l'orange."},
      "Le rendu calcule des luminances bien au-delà de ce qu'un écran affiche, et il faut choisir une façon de les ramener dans cette plage. Choisissez avant d'éclairer : si vous en changez, chaque plan est à régler à nouveau.",
      {table: {head: ['Conversion', 'Le rouge 230, 0, 38 devient', 'Convient à'], rows: [
        ['Standard', '230, 0, 38', 'Graphisme à plat, style illustration'],
        ['Khronos PBR Neutral', '228, 9, 38', "Plans dont les couleurs doivent correspondre à un catalogue de produits"],
        ['AgX', '207, 46, 42', 'Soleil, nuit, forts contrastes'],
        ['ACES 2.0', '175, 19, 31', 'Livraison à une équipe qui utilise ACES'],
        ['Filmic', '197, 0, 40', 'Anciens projets. Officiellement remplacé par AgX']
      ]}},
      "Dans l'ordre : rendre en EXR linéaire, composer la brume et les couches en linéaire, appliquer AgX, étalonner, ajouter le logo et le titre, enregistrer en PNG 16 bits, puis encoder avec les métadonnées BT.709. La conversion ne s'applique qu'une fois ; appliquée deux fois, elle grise l'image.",
      "Valeurs mesurées dans Blender 5.2.3 sur une pastille de couleur émissive. Le logo et le titre ne passent pas par AgX : ajoutez-les une fois la 3D convertie. Étalonnez avec une table fixe. Un calcul automatique d'après la luminosité de chaque image ferait alterner clair et sombre."
    ]},
    {id: 'grey', group: 'Mouvement', title: 'Contrôles de la maquette grise', blocks: [
      {list: [
        "Pour chaque objet posé, la distance entre son point le plus bas et le sol, calculée sur le maillage réel après rotation et non d'après le rayon.",
        "Entre deux objets voisins, un jour ou une interpénétration. Contrôlez aussi les accessoires : tank_ai a dû retirer un film et le remettre en ligne parce qu'une plante en pot traversait une étagère ([récit](tankai)).",
        "La place du sujet dans le cadre. `world_to_camera_view` peut l'afficher directement.",
        "La distance parcourue par la caméra à chaque image, et les accélérations brusques.",
        "Les deux images de part et d'autre d'une coupe, côte à côte. Si la caméra franchit la ligne entre deux sujets, la gauche et la droite s'inversent et le spectateur est perdu."
      ]}
    ]},
    {id: 'motion', title: 'Animation', blocks: [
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
      "Une simulation physique non précalculée ne bouge pas dans un rendu en arrière-plan lancé par `blender -b` ; les développeurs de Blender ont confirmé qu'il faut la précalculer d'abord ([ticket](bakeIssue)). Nous l'avons essayé en 5.2.3 : un cube qui devait monter et un corps rigide qui devait tomber sont restés 30 images à leur point de départ. Dans l'interface, la prévisualisation est normale, et l'erreur est donc facile à manquer."
    ]},
    {id: 'camera', title: 'Caméra et coupes', blocks: [
      {table: {head: ['Mouvement', 'Valeurs de départ', 'Sert à'], rows: [
        ['Panoramique', "Au moins 7 secondes pour parcourir une largeur d'image ; en 1920 de large à 24 images/s, environ 11 pixels par image", "Faire sentir l'espace. Plus vite, ajouter du flou ou passer franchement au filé"],
        ['Travelling avant', "Le sujet grossit d'environ 10 à 30 % dans un plan", "Attirer l'attention sur un élément"],
        ['Orbite', "5 à 15 degrés par seconde pour un produit, avec le centre, le rayon et les angles de départ et d'arrivée", 'Montrer la forme et les reflets'],
        ['Travelling latéral', "Un avant-plan passe devant l'objectif", 'Rendre les distances lisibles'],
        ['Grue', "S'arrêter sur ce qu'il faut regarder", "Passer du détail à l'ensemble"],
        ['Plan fixe', "Un seul élément bouge dans l'image", 'Garder pour le moment le plus important']
      ]}},
      "Les 7 secondes viennent des [recommandations de RED](redPan). Les autres valeurs sont des points de départ tirés de l'expérience, pas une norme. Un seul mouvement par plan, adouci aux deux bouts, sur une seule courbe et sans image clé ajoutée en chemin.",
      {list: [
        "Pour chaque plan, écrivez en une phrase ce que le spectateur regarde, puis vérifiez que c'est la seule chose qui bouge, ou la seule qui ne bouge pas. Les agents aiment tout animer ; il faut souvent en retirer.",
        "Rendez les images clés en silhouettes noir et blanc. Si l'action ne se lit pas, changez d'abord le cadre ou la pose, et laissez les matériaux pour plus tard.",
        "Réduisez les plans à des vignettes et alignez-les sur une rangée, en ne gardant que les couleurs principales et la direction de la lumière, pour voir si la suite s'enchaîne bien. Le studio de Blender le fait même pour des animations très courtes ([article](colourScript)).",
        "Dans les films hollywoodiens de 1935 à 2010, les plans raccourcissent sans cesse, jusqu'à moins de 4 secondes en moyenne après 2000 ([étude](shotLength)). À cette durée, 60 secondes contiennent environ 15 plans ; avec 3 seulement, chacun doit contenir un changement.",
        "Pour une coupe discrète, les premières images du plan suivant continuent le mouvement et le son se prolonge. Dans une expérience, les spectateurs repéraient plus facilement la coupe quand le mouvement manquait après elle ; le retirer avant ne faisait pas de différence nette ([étude](matchCut)).",
        "Un plan-séquence se fabrique par morceaux. De part et d'autre de la jonction, la caméra, la vitesse, la focale et la lumière doivent être identiques. Essayez d'abord la jonction en basse résolution."
      ]}
    ]},
    {id: 'scale', title: 'Échelle', blocks: [
      "Le spectateur juge la taille d'après le temps. Un objet qui tombe de sa propre hauteur et une tour qui s'écroule ne mettent pas du tout le même temps :",
      {table: {head: ['Hauteur', "Chute jusqu'au sol"], rows: [['2 m', '0,64 seconde'], ['20 m', '2,0 secondes'], ['200 m', '6,4 secondes']]}},
      "Un éboulement, une vague géante ou un immeuble qui s'écroule trop vite ressemble à une maquette. Pour qu'un objet paraisse 25 fois plus grand, sa chute doit être 5 fois plus lente, soit la racine carrée du rapport de taille ([formule pour filmer les miniatures](miniature)). Pour l'eau, il faut aussi des gouttes et une mousse plus fines ; ralentir ne suffit pas.",
      {list: [
        "Placez dans l'image un élément dont la taille est connue : une personne, une porte, un bateau, un oiseau, une fenêtre.",
        "Voilez les lointains : plus c'est loin, plus c'est pâle et proche de la couleur du ciel.",
        "Un grand objet a des détails nombreux et petits : des châssis de fenêtre sur un immeuble, des arbres sur une montagne, des cordages sur un bateau.",
        "La caméra aussi a un poids. Un drone parcourt quelques mètres par seconde, il ne fait pas le tour d'une ville en une seconde.",
        "Un géant n'est pas lent tout le temps. Le directeur de l'animation de « Godzilla x Kong : Le Nouvel Empire » parle de mouvements tantôt rapides, tantôt lents, d'une longue prise d'élan, et de poussière et d'eau qui retombent lentement ([entretien](godzilla))."
      ]}
    ]},
    {id: 'matter', title: 'Météo et matières', blocks: [
      {table: {head: ['À faire', 'Méthode', 'Attention'], rows: [
        ['Neige au sol', "Lancer des rayons vers le haut depuis les surfaces ; la neige ne tient que là où l'on voit le ciel, plus mince quand la pente augmente. Convertir ensuite en maillage", "Pas de neige sous les avant-toits. L'extension Real Snow n'est plus maintenue"],
        ['Chute de neige, pluie', 'Instances de gouttes allongées avec flou de mouvement, une couche de grosses gouttes au premier plan, une couche de fines au loin', 'Visible seulement à contre-jour'],
        ['Brouillard', 'Rendre une passe Mist, puis mélanger au compositing la couleur du brouillard selon la distance', 'La densité se règle au compositing, sans bruit. Volumétrique seulement pour voir des rayons'],
        ['Nuages', "Photo d'un vrai ciel placée au loin, avec du brouillard", "Nous avons essayé des nuages volumétriques procéduraux : 340 secondes à 15 minutes par image, et un aspect de pop-corn ; avec une photo, 10 à 60 secondes"],
        ['Mer', 'Modificateur Ocean, Time à vitesse constante, déplacement et écume précalculés en textures', "Pour un étang ou un verre d'eau, une surface plane avec des rides"],
        ["Surface vue de sous l'eau", "Une surface d'eau, indice de réfraction 1,33, caméra vers le haut", "Au-dessus, un disque clair d'environ 97 degrés ; autour, un miroir"],
        ['Verre, gobelets', 'Épaisseur réelle, caustiques de réfraction activées, une zone claire derrière', 'Blender 5.3 a un paramètre Dispersion pour les franges irisées du prisme'],
        ['Jade, marbre, glace', 'Diffusion sous la surface (subsurface) et une mince couche brillante. Pour la glace, indice de réfraction 1,31, fissures et bulles en vraie géométrie', 'Éclairer de dos ou de côté'],
        ["Encre, peinture à l'huile", "Valeurs réduites à quelques paliers, filtre Kuwahara et contours Line Art, texture de papier en dernier", 'Essayer sur un plan en mouvement : les touches grouillent facilement dans les détails'],
        ['Entrer dans un tableau', "Volumes simples d'après les grandes formes du tableau, sur lesquels UV Project projette l'image depuis le point de vue du peintre", 'La caméra ne peut bouger que de quelques degrés ; les parties cachées sont à repeindre'],
        ['Ville la nuit', 'Immeubles instanciés ; le numéro de chaque fenêtre détermine si elle est allumée et de quelle couleur', "Pour les fenêtres proches, interior mapping, qui montre les murs de la pièce"],
        ['Forêt, foule', 'Faire 5 à 10 modèles et en instancier des milliers, avec taille, orientation et départ du mouvement aléatoires', "Tirer les valeurs d'un numéro stable : quand la densité change, tout ne change pas de place"],
        ["Vol d'oiseaux, banc de poissons", 'Trois règles, séparation, alignement, cohésion, calculées puis écrites en images clés', 'Fixer la graine aléatoire'],
        ['Objet 3D dans un plan filmé', "Noter la focale et le capteur, retrouver la caméra ; Shadow Catcher pour recevoir l'ombre ; photographier sur place un panorama de la lumière", "La caméra doit se déplacer : un panoramique pur ne permet pas de calculer l'espace"]
      ]}},
      "Les nuages et l'eau viennent de nos propres films. Le reste est tiré du manuel de Blender et d'articles, sans que nous ayons rendu chaque cas. Avant de commencer, faites l'essai d'une seconde décrit à la page [Étapes](#workflow/risk)."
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
    ]},
    {id: 'settings', group: 'Rendu', title: "Réglages selon l'étape", blocks: [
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
