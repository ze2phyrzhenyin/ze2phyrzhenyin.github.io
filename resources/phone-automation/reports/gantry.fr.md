@@ch decision A | Décision | Construire d’abord un poste unique

L’opérateur pose le téléphone, branche le câble de données, fait la configuration temporaire et la réinitialisation. Deux moteurs déplacent un stylet capacitif et une caméra observe la réponse de l’écran. Valider d’abord l’appui ponctuel avec des téléphones réputés bons et des téléphones en panne. La première version ne branche pas et ne débranche pas le port, n’appuie pas sur les boutons latéraux, ne charge ni ne décharge les téléphones et n’attribue pas de grade à l’appareil complet. La base est le châssis open source PhysiClaw. REX y a ajouté un insert pour l’iPhone 15 standard, un gabarit de téléphone, une feuille d’étalonnage, un schéma des deux courroies et une page indépendante d’enregistrement des contacts.

@@w scope

@@note État actuel | Version d’essai de montage REX 1.0, 20 décembre 2026. Les vérifications numériques sont faites. Rien n’a été usiné, mis sous tension ni validé avec un vrai téléphone.

@@dock main

@@ch structure A | Structure | Groupes de pièces | parts

Le modèle est l’assemblage de référence du châssis, et toutes les cotes sont en mm. La caméra et le téléphone sont représentés par leur encombrement de référence. Les couleurs servent à reconnaître les pièces.

@@w groups

@@ch corexy A | Deux courroies | Deux moteurs fixent ensemble la position du stylet | belts

Le moteur gauche A entraîne la courroie inférieure, le moteur droit B la courroie supérieure. Les deux moteurs sont fixés à l’extrémité éloignée du bâti. Chaque tour d’une poulie motrice GT2 de 20 dents déplace 40 mm de courroie. Si un seul moteur tourne, le stylet se déplace en diagonale. Vus de dessus, si les deux tournent dans le même sens, il se déplace en largeur. S’ils tournent en sens contraires, il se déplace en longueur.

@@w corexy

@@ch liner A | Essai de montage | Insert R1, gabarit R2, tapis souple R3 | stack

@@w stackfig

**Tapis souple R3.** Le découper dans une feuille de silicone sans adhésif de 0,5 mm d’épaisseur, selon le DXF ou le patron A4, en réservant la découpe des objectifs. À partir de la face supérieure du plateau d’origine, on trouve vers le haut le fond de R1, 4 mm, puis R3, environ 0,5 mm, puis le gabarit standard, 7,8 mm. Le plan théorique de l’écran monte de 12,3 mm par rapport au plateau, et le jeu avec le stylet relevé est d’environ 4,7 mm. Si la saillie photo arrière, tolérance comprise, approche 4,5 mm, si un bouton latéral est comprimé, si la matière s’effrite ou si le téléphone bascule, arrêter aussitôt l’utilisation et modifier l’insert. Le jeu nominal sur les quatre côtés est d’environ 0,35 mm : mesurer le vrai téléphone avant l’adaptation. Si l’insert a du jeu, corriger d’abord son positionnement avant tout essai tactile.

**Options REX.** L’insert R1 et le gabarit R2 peuvent être imprimés en PETG par un sous-traitant ou sur une imprimante FDM existante. Réglages de départ : buse de 0,4 mm, couches de 0,20 mm, 4 parois, 5 couches dessus et 5 dessous, remplissage 25 %, face plane sur le plateau d’impression. La découpe de R1 est orientée vers la droite du haut du téléphone, butées vers le haut. R2 est un bloc de même hauteur, sans objectifs ni boutons, et ses angles extérieurs R10 sont une hypothèse d’éprouvette. Mesurer l’épaisseur, le gauchissement et les angles, puis poncer toutes les bavures. Ne jamais imprimer d’un bloc le STEP de la machine complète ou le fichier d’assemblage FIT_ONLY.

Les quatre solides d’appui ont été intersectés deux à deux en CAO dans leur position de conception. Les six volumes de recouvrement valent 0 mm³, sans compter les tolérances d’impression, la saillie réelle des objectifs et les boutons. L’insert et la forme du gabarit ne valent que pour le premier essai de montage. Ne pas en déduire une compatibilité avec d’autres modèles.

@@ch travel A | Course | Course et marges en bout de rail | travel

**Dans la position donnée, les deux rails longitudinaux et le rail transversal couvrent le contour rectangulaire de l’iPhone 15. Le point le plus serré est le bout arrière du rail, où il ne reste au patin que 5,55 mm de marge.** Il s’agit d’un contrôle sur plan, pas encore validé sur la machine réelle. Ne pas utiliser les quatre angles du contour comme points de contact en charge, et ne pas reprendre ces chiffres tels quels comme limites du contrôleur.

@@w travel

### Jeux sur le plan

Toutes les unités sont en mm. Les coordonnées sont celles de l’assemblage PhysiClaw : X vers la droite, Z vers l’arrière, Y négatif vers le haut. Le Z de l’assemblage correspond au mouvement longitudinal sur la table. L’axe de levée du programme ne doit pas être confondu avec ce Z. La pose d’assemblage du centre de la pointe est (0, 0, 165). Le téléphone nu, écran vers le haut, est supposé mesurer 71,6 × 147,6 × 7,8, avec X de −40 à 31,6, Z de 87,4 à 235, le plan de l’écran à Y=4,7 et le dos plat à Y=12,5. Les boutons, les angles arrondis, le film et la saillie photo ne sont pas pris en compte pour l’instant.

| Point contrôlé | Résultat nominal | Lecture |
|---|---:|---|
| Centre du stylet atteignable en largeur, X | −54,550 à 54,550 | Rail de 150, longueur projetée du patin 40,90 |
| Centre du stylet atteignable en longueur, Z | 41,453 à 240,547 | Intersection des deux rails de 240, décalage du centre du stylet par rapport aux patins compris |
| Marge en bout de rail, gauche / droite | 14,550 / 22,950 | Seule contrainte : le patin entier reste sur le rail |
| Marge en bout de rail, avant / arrière | 45,947 / 5,547 | L’écart d’étalonnage, la distance de freinage et les butées consomment tous de la marge |
| Déplacement vers les quatre angles | ΔX vaut −40 ou 31,6, ΔZ vaut −77,6 ou 70 | Toute combinaison des deux séries, soit quatre angles ; l’origine désigne seulement la pose CAO |
| Pièces de liaison gauche et droite, avec leurs vis, jusqu’aux rails longitudinaux | ≥1,49 | Estimation sur le maillage de l’assemblage d’origine. Vérifier la longueur des vis, la forme de tête et la face d’appui |
| Support de l’électroaimant jusqu’à la traverse / au rail transversal | ≥4,60 / ≥10,00 | Déformation d’impression et défaut d’alignement au montage non compris |
| Pièces mobiles jusqu’au col de cygne de la caméra | ≥7,52 | Le point le plus proche est l’articulation droite. Refaire le contrôle si la pose du col de cygne change |
| Pointe du stylet jusqu’au plan de l’écran | 4,70 | Jeu sur plan seulement. Ne pas en tirer la durée de commande, la force d’appui ou la course complète |
| Corps du téléphone jusqu’à la butée gauche / arrière | 2,00 / 2,00 | Ce jeu ne positionne pas le téléphone, et la saillie des boutons latéraux le réduit |
| Dos plat jusqu’à la surface en nid d’abeilles du plateau | 4,50 | Prévoir une cale à part qui enjambe les trous. Le téléphone ne doit pas reposer sur ses objectifs |

### Mesures obligatoires avant de poser un téléphone

1. **Faire d’abord reposer le téléphone à plat, sans basculement.** Mesurer l’épaisseur du téléphone nu, la saillie maximale des objectifs par rapport au dos plat et son étendue. La face d’appui est à Y=17. Pour garder le plan de l’écran à Y=4,7, l’épaisseur totale de la cale comprimée doit être égale à 17−4,7−épaisseur mesurée du téléphone. Découper un dégagement autour du bloc photo et vérifier si les nervures du plateau sous la découpe touchent les objectifs. Si la saillie plus la tolérance atteint l’épaisseur de la cale, la seule découpe de la cale peut ne pas suffire : il faut revoir le dégagement et la hauteur d’étalonnage. Ne pas coller de petits patins sur les trous du nid d’abeilles.
2. **Valider les boutons latéraux et le positionnement.** Placer les butées souples sur des portions de cadre sans bouton, en laissant de la place aux boutons latéraux, au port de charge et à l’arrière de la fiche. Vérifier le jeu de 2 mm avec la saillie des boutons et le décalage latéral réel. Mesurer le déplacement et l’angle après plusieurs retraits et remises en place, et confirmer que le glissement du stylet ne pousse pas le téléphone. Recalculer la position après tout réglage des butées.
3. **Utiliser d’abord le gabarit de même hauteur.** Hors tension, et après avoir confirmé que les drivers permettent le déplacement à la main, contrôler lentement toute la course de la traverse, les quatre angles et les diagonales. Surveiller surtout le bras de caméra à droite, les vis, les courroies et les câbles. Contrôler ensuite la prise d’origine, les limites logicielles et la marge d’arrêt, à basse vitesse et stylet relevé. S’arrêter et chercher la cause à tout blocage, frottement ou perte de pas. Ne pas heurter les bouts de rail pour la recette de la course.
4. **Contrôler les points de contact à part.** Mesurer d’abord sur le gabarit le jeu stylet relevé, la descente, le rebond et l’effort. Sur un vrai téléphone, commencer l’étalonnage à l’intérieur de la zone d’affichage utile, loin des angles arrondis, des zones de gestes système et du cadre. Le diamètre extérieur de référence de la pointe est de 8,5 mm : pour le premier tour, on peut commencer à au moins 5 mm à l’intérieur de la zone utile. Tester à part les bords, le contact continu et le multipoint. Atteindre le contour ne valide pas tout l’écran.

### Refaire le calcul

Lancer `python check.py` dans le même dossier. Python 3.9 ou plus récent suffit. Par défaut, le script lit le fichier `bounds.json.gz` fourni, sans le fichier d’assemblage d’origine. Modifier les six coordonnées de `phone` pour recalculer le contour rectangulaire d’un autre téléphone nu. Si le mécanisme change, extraire à nouveau les données du nouvel assemblage. L’option `--refresh` sert seulement à relire `mesh.json` et `mesh/NNN.stl` dans le dossier parent, avec les mêmes numéros et les mêmes poses.

L’instantané provient du fichier `physiclaw_assembly_3d.step` de PhysiClaw. Il part des boîtes englobantes de 335 composants assemblés et prend les boîtes englobantes balayées pour toutes les positions de translation dans la zone de mouvement. Les jeux critiques du porte-stylet, des fixations, du support vide et du bras de caméra sont affinés avec les boîtes englobantes des triangles. Le contrôle des mouvements relatifs a porté sur 19 962 paires, et aucun recouvrement ne subsiste entre les boîtes vérifiées. Le calcul ne couvre pas les solides en double, l’ajustement entre les patins et leurs propres rails et vis de rail, les gaines souples, les deux courroies, l’extension et le retrait sous tension, les déformations et les montages ajoutés. Les bornes inférieures des jeux ne valent que pour le maillage discret et les poses données. Elles ne peuvent servir ni de tolérance réelle ni de garantie de sécurité.

Les droits du projet d’origine appartiennent entièrement à Qiao Qian. Pour la licence, voir LICENSE dans le même dossier.

@@ch s1 B | Bâti | Bâti | s1

@@meta Manuel PhysiClaw, pages 8–12

- Se placer face à la machine, moteurs et carte de commande à l’extrémité éloignée, port de charge vers soi.
- Insérer d’avance 8 écrous coulissants du repère M45 dans les rainures supérieures : 2 dans chaque grand côté et 4 dans le petit côté éloigné.
- En garder 2 autres pour la traverse.
- Lamages des grands côtés vers l’extérieur, assembler les quatre côtés avec 8 vis M6×20.
- Mesurer les deux diagonales sur une surface plane, mettre d’équerre, puis serrer progressivement.
- Monter aux quatre angles 4 plaques M21 et 8 vis M5×10, puis les pieds en caoutchouc avec 4 vis M5×16.

@@ch s2 B | Galets d’angle | Galets d’angle | s2

@@meta Manuel PhysiClaw, pages 13–21

- Dans les supports arrière, insérer d’abord les écrous carrés M5, puis monter les vis centrales et les écrous carrés M4.
- De chaque côté, l’axe arrière le plus proche du moteur porte un galet lisse en haut et un en bas. L’autre axe est bas à gauche et haut à droite.
- Les galets avant, près de l’opérateur, sont aussi bas à gauche et hauts à droite.
- Au niveau bas, utiliser une rondelle de 0,5 mm. Sous un galet seul au niveau haut, ajouter une entretoise de 9 mm et une rondelle de 0,5 mm.
- Pour deux niveaux, chaque niveau compte une rondelle de 0,5 mm et un galet de 8,5 mm, soit 18 mm au total.
- Vérifier la longueur des épaulements sur le plan.
- Laisser un jeu de 2 mm entre le support et la plaque de liaison d’angle. Sur la plaque de liaison latérale, les vis M5×12 vont dans le support et les vis M5×10 dans le profilé.
- Confirmer que chaque galet tourne librement.

@@ch s3 B | Moteurs | Moteurs | s3

@@meta Manuel PhysiClaw, pages 22–27

- Fixer les deux moteurs NEMA 17, repère M19, sur les plaques M22 avec 4 vis M3×6 à tête bombée chacun.
- Utiliser des entretoises de 8 mm et des vis M5×16 pour le moteur gauche A, des entretoises de 12 mm et des vis M5×20 pour le moteur droit B.
- Ne pas bloquer tout de suite. Garder la course de tension.
- Aligner la poulie motrice gauche sur le niveau bas et la poulie motrice droite sur le niveau haut.
- Placer l’une des vis de pression face au méplat de l’axe en D. Une fois la position réglée, déposer un peu de frein-filet moyen sur les filets métalliques, une vis après l’autre.

@@ch s4 B | Rails, traverse | Rails longitudinaux et traverse | s4

@@meta Manuel PhysiClaw, pages 28–43

- Garder les patins sur leur rail. Mettre le faux rail en contact bout à bout avant de faire passer le patin. Nettoyer et lubrifier selon les consignes du fabricant.
- Fixer d’abord sans serrer les deux rails longitudinaux avec 24 vis M3×8 à tête bombée et des écrous marteaux M3.
- Orienter la face droite et plane des deux pièces de liaison symétriques vers les moteurs, les fixer avec 4 vis M3×10 à tête fraisée chacune et serrer en diagonale. Insérer d’avance 1 écrou coulissant M5 à chaque bout de la traverse de 185 mm, puis la monter avec 2 vis M5×12 à tête fraisée.
- Avant de câbler les moteurs, pousser lentement sur toute la course. Régler jusqu’à supprimer tout point dur, puis serrer les rails longitudinaux du milieu vers les deux bouts.
- Fixer le rail transversal avec 7 vis M3×8 à tête bombée.
- Monter un galet lisse et un galet denté à chacune des deux articulations : denté en bas à gauche et en haut à droite, lisse en haut à gauche et en bas à droite.
- Toutes les têtes fraisées doivent affleurer.

@@ch s5 B | Courroies | Deux courroies crantées | s5

@@meta Manuel PhysiClaw, pages 44–48

- Étaler d’abord REX_belts_A4.pdf.
- Faire un passage d’essai de la première courroie avec la courroie ouverte de cinq mètres, repère M12. Compter la longueur de repli aux deux bouts de la bride, puis couper deux courroies de même longueur.
- La courroie A sort de la rainure basse de la bride vers la gauche, suit le schéma orange de 01 à 07 et revient dans la rainure droite.
- La courroie B sort de la rainure haute vers la droite, suit le schéma bleu de 01 à 07 et revient dans la rainure gauche.
- Les dents passent sur les galets dentés, le dos lisse sur les galets lisses.
- Replier la courroie autour des plots de la bride pour qu’elle se bloque d’elle-même. Serrer d’abord A, fixer ensuite la bride au patin transversal avec 4 vis M3×8, puis serrer B en dernier.
- Déplacer les moteurs pour régler la tension. Les deux courroies restent chacune à leur niveau, sans vrille, sur tout le parcours.
- La valeur de 75 Hz du manuel d’origine ne vaut que pour un brin libre d’environ 220 mm de la même courroie, à l’endroit indiqué sur la figure.
- Contrôler d’abord la déviation des courroies et leur concordance, puis bloquer les plaques moteur.

@@w beltmap

@@ch s6 B | Stylet | Stylet | s6

@@meta Manuel PhysiClaw, pages 49–52

- Hors tension, retirer l’écrou d’origine en bout de tige et monter M25.
- Rallonger les deux fils de la bobine. Décaler les raccords d’environ 10 mm, les sertir ou les souder séparément et les isoler sous gaine thermorétractable, hors de la zone de flexion.
- Repérer à part le fil de référence du boîtier.
- Faire passer les fils par le trou latéral et le trou supérieur du support.
- Fixer la bobine avec seulement 2 vis M3×6 à tête bombée. Des vis trop longues abîment la bobine.
- Le support a dix positions au pas de 1 mm. Commencer par une position où la pointe est plus haute.
- Fixer le support avec 4 vis M3×8 à tête bombée et 2 vis M3×10 à tête fraisée.
- Vérifier d’abord, hors tension, que le ressort relève le stylet de façon fiable.

@@ch s7 B | Plateau | Plateau | s7

@@meta Manuel PhysiClaw, pages 53–57

- Placer les deux barres transversales de 230 mm sous le bâti, rainures vers le haut.
- Selon le plan d’assemblage, l’axe des barres est à environ 102,5 et 202,5 mm de l’extrémité avant.
- Fixer les barres avec 4 vis M5×16 et le plateau avec 4 vis M3×8 à tête fraisée.
- Tourner la découpe de R1 vers l’arrière droit, poser R3 et R2. Confirmer l’appui sur les butées, le passage de la fiche, les quatre angles et la position des boutons.
- Les trous en nid d’abeilles du plateau d’origine sont assez grands, et de petits patins y tombent facilement.

@@ch s8 B | Carte, caméra | Carte, caméra et passage des câbles | s8

@@meta Manuel PhysiClaw, pages 58–69

- Fixer le support de carte et le support de gaine avec 2 vis M5×12 à tête fraisée chacun.
- Monter M13 avec 4 vis M3×10 à tête bombée et des écrous carrés M3.
- Couper environ 400 mm de tube PTFE Ø2/4 pour former une arche de soutien. Enrouler les trois fils autour du tube, avec du mou même au point le plus éloigné de la course.
- Monter M23 à droite. Fixer M28 avec une vis 1/4-20×5/8 pouce et un écrou de même filetage.
- Aligner le grand côté de la caméra sur celui du téléphone, objectif perpendiculaire à l’écran. Commencer avec une distance d’objectif d’environ 155–180 mm.
- Écarter la traverse, puis contrôler la netteté aux quatre angles de l’écran, les reflets et les zones masquées.

@@ch s9 B | Câblage | Câblage | s9

@@meta Manuel PhysiClaw, pages 70–74

- Débrancher d’abord l’USB et le 12 V.
- Vérifier la sérigraphie de la DLC32 V2.1, les broches des TMC2209, le mode STEP/DIR autonome, les dissipateurs et le réglage de limitation de courant.
- Régler la limitation de courant selon les versions réelles des moteurs et des drivers. Ne pas recopier le Vref d’une autre carte.
- Identifier les deux enroulements de phase au multimètre.
- Raccorder le moteur gauche A à Y1 et le moteur droit B à X.
- Relier l’USB de la caméra et l’USB de la carte à l’ordinateur. Pour l’entrée 12 V, vérifier la fiche 5,5×2,1, la polarité et la tension réelle.

@@ch s10 B | Électroaimant | Électroaimant et mesures de coupure | s10

- La conception d’origine raccorde la bobine aux bornes de puissance Spindle.
- Avant la mise sous tension, faire confirmer par une personne qui connaît la commande basse tension que la carte peut commuter une charge inductive de 12 V et 0,8 A, avec une protection de roue libre ou d’écrêtage adaptée. Vérifier si la bobine contient une diode.
- Les composants polarisés se câblent selon leur marquage.
- Si la protection est incertaine, laisser la bobine déconnectée.
- Relier le boîtier du stylet seulement à un point de terre vérifié du poste. Ne pas le relier au GND de la carte et ne pas enfoncer de fil dans une prise secteur. L’alimentation 12 V, 2 A est une valeur de référence. Avec deux axes et la bobine en même temps, mesurer la pointe de courant, la chute de tension et l’échauffement.

@@ch duty C | Facteur de marche | N’utiliser l’électroaimant qu’en impulsions courtes | pulse

La page 42 du catalogue ELECALL donne pour l’EML-0530B : 12 V, 0,8 A, facteur de marche 10 %, 30 secondes au plus par mise sous tension, course réglable maximale 10 mm. Les 6 N sont une force de maintien et ne peuvent pas être pris pour la force d’appui du stylet. Avec l’exemple de 100 ms sous tension, un facteur de 10 % donne par le calcul au moins 900 ms d’arrêt. En pratique, allonger ce temps selon le cycle du fabricant et l’échauffement. Ce n’est pas un réglage tactile validé. Mesurer d’abord l’impulsion d’appui fiable la plus courte, la force de contact maximale et le rebond à la coupure. Tant que ces valeurs ne sont pas validées, ne pas faire d’appui long, de serpentin continu ou de marche sans surveillance.

@@w duty

@@enddock

@@ch stop C | Conditions d’arrêt | Aucun téléphone client avant la recette

- La liste de base ne comprend ni fins de course matérielles, ni carters, ni coupure indépendante sur défaut, ni système de mesure d’effort.
- Pendant la mise au point de la machine seule, garder une personne présente, la coupure à portée de main et les mains loin des points de pincement.
- Avant la mise en service, ajouter les protections, une coupure indépendante sur dépassement de temps, la remise à zéro des défauts et une évaluation des risques.
- Ne pas compter sur le débranchement de l’USB pour arrêter un appareil qui a sa propre alimentation.
- En cas de blocage, de perte de pas, de stylet qui ne remonte pas, d’odeur, d’échauffement anormal ou de rayures répétées, couper l’alimentation et chercher la cause.

### Contrôle de la géométrie hors tension

Contrôler la planéité et le jeu stylet relevé aux quatre angles du gabarit R2. Au premier tour, mesurer le centre, les quatre points en retrait des angles et le milieu des quatre côtés. Par rapport aux coordonnées de l’assemblage d’origine, les marges des patins sur les rails sont : gauche 14,55, droite 22,95, avant 45,95, arrière 5,55 mm. Le jeu prudent entre les pièces de liaison et les rails longitudinaux n’est que de 1,49 mm. Ces valeurs ne comprennent ni le freinage ni les déformations et ne doivent pas être saisies comme limites logicielles de la machine. Si les câbles touchent un rail, si la marge arrière est insuffisante ou si les objectifs appuient sur le plateau, repositionner et étalonner à nouveau.

### Première mise sous tension

- Sur une carte d’essai réservée à cet usage, préparer l’environnement selon la page d’installation du projet amont. Vérifier le logiciel avec physiclaw --version et physiclaw doctor.
- physiclaw flash réécrit le micrologiciel de la carte choisie : vérifier d’abord le port série et la sauvegarde.
- N’utiliser physiclaw testdrive que sans vrai téléphone, traverse au centre, câbles et mesures de coupure confirmés.
- Stylet relevé, contrôler d’abord le sens et le déplacement de X10 et Y10. Essayer ensuite un seul tap sur le gabarit, avec mesure d’effort.
- Ne pas chercher le zéro en heurtant les bouts de rail.
- Étalonner à nouveau après tout déplacement du matériel, perte de pas, changement de téléphone ou d’insert.
- Il n’est pas nécessaire de lancer le flux de l’application de discussion du projet amont.

@@ch touch C | 45 points | Test d’appui court sur 45 points

Utiliser un iPhone 15 standard autorisé et réputé bon. Terminer la configuration temporaire, puis ouvrir REX_touch45.html. Voir touch_guide.txt pour le détail. Faire d’abord un passage de référence à la main, puis repérer les quatre angles et le centre réellement affichés par le navigateur. La feuille d’étalonnage A4 sert seulement à aligner le gabarit et ne s’applique pas directement à la page du téléphone. Appuyer sur les points 01–45 dans l’ordre, confirmer chaque fois que le stylet est relevé et laisser un intervalle de refroidissement. Exporter le JSON et comparer les positions attendues, les contacts réels, les répétitions et les enregistrements invalides. Exporter à chaque tour et relire le fichier au poste.

@@w touch45

1. Une fois la configuration temporaire terminée, ouvrir REX_touch45.html dans un navigateur mobile récent. Si l’aperçu de fichiers du système n’exécute pas les scripts, créer un dossier vide sur l’ordinateur et n’y mettre que ce fichier HTML. Sur un réseau local de test contrôlé, lancer python3 -m http.server 8765 depuis ce dossier, puis ouvrir http://IP_LOCALE_ORDINATEUR:8765/REX_touch45.html dans Safari / Chrome sur le téléphone. Après le test, appuyer sur Ctrl+C sur l’ordinateur pour arrêter le service. La page ne dépend pas d’Internet, ne lit pas les identifiants de l’appareil et n’envoie pas les résultats. Avec la méthode du réseau local, l’ordinateur voit le journal normal d’accès à la page.
2. Immobiliser le téléphone, en portrait et au zoom par défaut. Quand la barre d’outils est stable, toucher « Démarrer l’étalonnage ». La page ne verrouille que la zone d’affichage du tour en cours. L’opérateur doit encore étalonner à part la position de la pointe. Confirmer d’abord la course sur un faux écran, puis faire un appui court au centre des cercles 1 à 45 dans l’ordre, de gauche à droite et de haut en bas. Relever le stylet à la fin. La page web ne commande pas la machine.
3. Blanc : non touché. Vert : première touche. Jaune : répétition. Le nombre dans le cercle est le nombre d’appuis valides. L’appui et le relâchement doivent se faire dans le même cercle, en 450 ms au plus, sans s’éloigner de plus de 8 pixels CSS du point d’appui. Le multipoint, l’excentrage, le glissement, l’appui long et l’annulation sont listés à part comme invalides. Ces seuils sont des réglages d’essai.
4. Machine arrêtée et stylet relevé, toucher « Copier » ou « Exporter » pour enregistrer le JSON. Confirmer qu’il est bien enregistré au poste avant d’effacer le téléphone. Si la copie est limitée, utiliser l’export. cells contient le centre et le nombre de chaque case, first_event commence à 1 et events contient les événements réellement reçus. Comparer un par un avec l’ordre attendu. Si aucun événement n’est reçu, la page ne peut pas distinguer une touche manquée, un mauvais point de chute ou un appui non exécuté.
5. Arrêter le test si la page passe en arrière-plan, si l’orientation change ou si la zone d’affichage change. Un tour où invalidated vaut true est annulé en entier. L’actualisation et les gestes système ne peuvent pas être totalement désactivés, et une actualisation fait perdre les enregistrements. Étalonner à nouveau après un changement d’appareil, un déplacement du montage ou une restauration de la page. 45/45 ne représente que la couverture par échantillonnage de la zone visible de la page pendant ce passage. Ce résultat ne couvre pas les bords, le tracé continu, le multipoint ou la conformité de l’appareil complet, et ne permet pas de libération automatique.

@@ch gate C | Seuils | Seuils du premier tour et temps de cycle

Monter et démonter 10 fois le même téléphone réputé bon, avec 45 points à chaque fois, et enregistrer les 450 appuis prévus. Objectif par tour : les 45 cibles reçues dans le bon ordre, sans touche parasite, sans rayure et sans échauffement anormal. Si l’objectif n’est pas atteint, contrôler d’abord la pointe, la mise à la terre, les courroies, la planéité et l’étalonnage, puis faire un test en aveugle avec des téléphones aux pannes connues. La page web ne couvre que les points d’échantillonnage visibles. Elle ne peut pas prouver la conformité des bords, du multipoint, du contact continu ou d’autres fonctions.

@@w takt

Conserver le rapport hors du téléphone et revérifier le numéro de l’appareil, l’autorisation et le traitement de l’eSIM. Effacer la configuration temporaire selon la procédure de l’entreprise et vérifier que le même téléphone est revenu à la page de bienvenue. Orienter à part les appareils verrouillés, les restrictions de gestion d’entreprise, les tests impossibles et les preuves manquantes. Il est conseillé de noter les secondes de travail manuel, l’occupation du poste, le taux de nouveau test et les causes de reprise. Avec 120 téléphones par jour, 8 heures et un taux d’utilisation effectif de 80 %, un poste unique dispose en moyenne d’environ 192 secondes par téléphone, et de moins au-delà de 120. Mesurer d’abord le temps de cycle réel, puis décider du nombre de postes à reproduire.

@@ch buy D | Budget | Trois circuits d’achat

La première machine comprend les clés hexagonales métriques et deux câbles moteur de rechange. Pour M01–M57, le coût de référence en Chine est de 1 048 ¥ et celui du circuit français d’environ 972,55 €, dont 281 € de budget pour huit articles en attente de devis et 16,69 € d’estimation d’importation pour trois articles. Le premier montant combine les prix de référence de la liste source. Le second comprend des rails de marque et de petites séries sur mesure, avec des marques, des bases de taxes et des conditionnements différents. Aucun des deux ne comprend le transport international, les droits et taxes d’importation, les suppléments pour petite commande et la main-d’œuvre.

@@w routes

Acheter en France l’alimentation M15 à fiche européenne et la caméra M16 à mise au point rapprochée, et le reste de la première machine en une commande groupée en Chine. Le total est de 798 ¥ plus 81,27 €. Au cours de référence de 7,1757 du 18 décembre 2026, cela fait environ 192,48 €. Si R1–R3 sont aussi imprimés et achetés en Chine, ajouter 79 ¥, soit environ 203,49 € au total. Les matières déjà en stock pour l’essai de montage peuvent être retirées. Emprunter d’abord M58–M62 et R4–R5. Chiffrer à part l’ordinateur, la protection électrique du montage et les instruments de mise au point, selon l’équipement disponible. Confirmer les prix, le stock, la livraison, les taxes et les frais avant le paiement.

### Vérifications avant commande

**Profilés et rails.** M01–M04 sont en série 20, rainure 6. Envoyer au fournisseur le plan d’usinage des profilés et confirmer les rainures, les avant-trous et les écrous, surtout pour le 1020 mince. Les deux grands côtés de 345 mm ont chacun quatre trous débouchants Ø6,6 avec lamage à fond plat Ø11, profondeur 6,8 mm. Les deux petits côtés de 190 mm ont à chaque bout deux trous taraudés M6 sur 12 mm de profondeur. La pièce unique de 185 mm est seulement coupée à longueur. Les deux pièces de 230 mm ont chacune deux trous débouchants Ø5,5, centre à 10 mm des bouts. Ébavurer et enlever les copeaux avant l’assemblage.

**Commander M06–M08 en ensemble complet.** Les deux rails longitudinaux de 240 mm ont chacun 12 trous au pas de 20 mm, premier et dernier trous à 10 mm des faces d’extrémité. Le rail transversal unique de 150 mm a 7 trous au pas de 20 mm, premier et dernier trous à 15 mm des faces d’extrémité. Chaque rail porte un patin long MGN9H avec quatre trous M3 à l’entraxe de 15×16 mm. Préférer un ensemble d’une même marque, apparié et prémonté. Si le fournisseur propose un rail transversal à 8 trous ou d’autres positions de trous, recalculer d’abord les vis et les positions dans la rainure. MGN12 et MGN9C demandent tous deux une modification des plans.

**Transmission et petite visserie.** M09 : deux poulies motrices GT2 de 20 dents, alésage Ø5, largeur de courroie 6 mm. M10 : dix galets lisses. M11 : deux galets dentés. Alésage du roulement Ø5, épaisseur 8,5 mm flasques compris, diamètre extérieur 18 mm. Le Ø5 de M41 et M42 est le diamètre de l’épaulement lisse, et l’extrémité est filetée M4. Les écrous carrés M46 et M47 visent 5,5×5,5×2,4 et 7×7×3,2 mm. Essayer d’abord tout équivalent dans la rainure. La plaque moteur M22 est une plaque plane. L’équerre de caméra M23 est comptée à part.

**Pointe et caméra.** Pour M20, choisir la version 12 V de l’ELECALL EML-0530B. Demander d’abord un plan coté montrant les trous latéraux 2×M3 à l’entraxe de 15 mm et le filetage extérieur M3 en bout de tige. M25 doit avoir un taraudage M3, une pointe en tissu conducteur de 7 mm de diamètre, un diamètre extérieur de 8,5 mm et une hauteur de 12,5 mm. Essayer d’abord les deux pièces ensemble. Pour M16, choisir l’EMEET Piko+ E3142, mise au point rapprochée à 10 cm, et confirmer la présence du trou 1/4-20 sous l’embase et du câble de données USB. M13 demande aussi un câble de données. Si M19 est déjà livré avec des câbles adaptés, M17 peut être supprimé.

@@ch bom D | Nomenclature | 62 pièces et prix des deux côtés

@@w bom

@@ch make D | Fabrication | À qui confier l’impression et l’usinage

**Pièces de base M05.** 02_PA12/STEP contient 9 modèles, soit 11 pièces : 2 supports de galet avant, 2 supports de galet côté moteur, 1 pièce de liaison XY gauche et 1 droite, puis 1 bride de courroie, 1 support d’électroaimant, 1 plateau de téléphone, 1 support de carte de commande et 1 support de gaine. Compter les pièces selon le x1 ou x2 du nom de fichier. Envoyer les STEP en demandant PA12 noir, SLS ou MJF, millimètres, échelle 100 %, dépoudrage. Contrôler les logements d’écrous carrés et les trous latéraux. Les STL ne sont qu’une sauvegarde : ne pas commander les deux formats. La première machine ne demande pas l’achat d’une imprimante.

@@w printed

### Pièces en aluminium et pieds en caoutchouc

@@w metal

@@w quote

@@ch files D | Fichiers | Plans et fichiers

@@w gantryfiles

Remettre 02_PA12 seulement au prestataire d’impression nylon. 03_Metal contient les plans d’usinage des profilés et les fichiers d’usinage de remplacement pour quatre pièces du commerce. 04_REX sert à l’essai de montage et aux tests sur téléphone. 05_Check contient le rapport de vérification et le script de calcul hors ligne. Le manuel d’assemblage amont de 80 pages et le STEP de la machine complète sont volumineux : les prendre sur le site d’origine de PhysiClaw.

Consulter le [rapport sur le poste de test](https://zhaoyang.fr/guides/phone-automation/fr/), les [achats du projet amont](https://docs.physiclaw.ai/en/hardware/sourcing-guide/), l’[assemblage illustré](https://docs.physiclaw.ai/en/hardware/manual/), la [vidéo d’assemblage complète](https://www.bilibili.com/video/BV1b7av68E77/), l’[installation du logiciel](https://docs.physiclaw.ai/en/set-up/install/) et la [mise au point du micrologiciel](https://docs.physiclaw.ai/en/set-up/firmware/).

Références : [tableau ELECALL, page 42](https://ae-pic-a1.aliexpress-media.com/kf/Se38f8a565a45466c8bcb884bbc01114cd.pdf#page=42), [dimensions Apple](https://support.apple.com/fr-fr/111831), [caractéristiques EMEET de mise au point rapprochée](https://emeet.com/pages/piko-specs) et [cours de la Banque centrale européenne](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-cny.en.html).

[PhysiClaw](https://github.com/physiclaw/PhysiClaw) © 2026 Qiao Qian. Le matériel open source, le manuel et les modèles dérivés conservent leur mention d’auteur selon les termes MIT ; voir le fichier LICENSE fourni. Version d’essai de montage REX 1.0, 2026-12-20. Les vérifications numériques sont faites. Rien n’a été usiné, mis sous tension ni validé avec un vrai téléphone.
