@@ch decision A | Décision | Commencer par un poste semi-automatique

L’opérateur appaire les AirPods, place les deux écouteurs et ferme le couvercle. Le Mac teste en deux passes. Dans la première, deux microphones externes écoutent séparément l’écouteur gauche et l’écouteur droit. Dans la seconde, deux enceintes filaires diffusent tour à tour la même phrase, enregistrée par l’AirPod gauche puis par le droit. Le logiciel donne quatre résultats distincts, lecture gauche, lecture droite, captation gauche et captation droite, et conserve les éléments qui justifient un nouveau test.

@@w four

**Valider la captation hors de l’oreille avant d’investir dans le caisson.** Prendre une paire du même modèle dont le bon fonctionnement est confirmé. Fixer le micro à gauche, puis à droite, et vérifier si la source dominante de l’enregistrement change de côté. Si elle reste toujours du même côté, la présence de son dans les deux enregistrements confirme seulement que la paire, prise dans son ensemble, capte le son. Dans ce cas, mettre d’abord en service le tri sur la lecture et revérifier les micros un écouteur à la fois.

@@note Domaine d’application | 20 décembre 2026, projet de prototype pour un poste en France. Premier modèle d’essai : AirPods Pro 2 ; l’adaptation aux modèles ouverts est décrite à part. Dimensions, durées et seuils de décision sont des points de départ pour les essais et n’ont pas encore été validés par REX sur du matériel réel.

@@ch mutual A | Test mutuel | Ce que prouve le test mutuel à 1 cm

Le « Contrôle audio » actuel de REX demande de poser les deux écouteurs sur un tissu doux, à environ 1 cm l’un de l’autre, sorties sonores face à face, pour une durée prévue de 110 secondes. Ce geste convient à un premier tri à bas coût. Si la gauche joue, que la droite enregistre et que le niveau est inférieur de 8 dB à l’habitude, le haut-parleur gauche est peut-être affaibli, la captation droite gênée, une ouverture masquée par le tissu ou l’angle modifié. Des sorties sonores face à face ne visent pas forcément les micros d’appel de l’autre écouteur.

| Méthode | Preuve obtenue | Utilisation |
| --- | - | --- |
| Lecture à gauche et enregistrement à droite, puis l’inverse | Réception ou non du son attendu sur le trajet actuel | Noter un résultat par sens. En cas d’anomalie, séparer les pannes avec un appareil externe |
| Le même écouteur joue et enregistre à la fois | Quantité de son renvoyée par le système après fuite acoustique et traitement interne | Utile comme comparaison en développement. Le traitement de l’écho et le mode Bluetooth modifient le résultat : ne pas s’en servir seul pour déclarer une panne |
| Une enceinte centrée, un enregistrement avec la gauche choisie et un avec la droite | Retour ou non de la voix, coupures nettes ou non | Convient à la vérification du premier jour. Une source unique et identique permet difficilement de voir que les deux enregistrements viennent du même côté |
| Deux micros externes et deux enceintes pilotées séparément | Lecture de chaque écouteur, et preuve de direction pour les deux captations | Version recommandée pour REX. Les micros gauche et droit ne reçoivent une conclusion distincte qu’après réussite du contrôle du côté choisi |

**Si le logiciel actuel conserve le test mutuel, faire d’abord une vérification.** Ouvrir l’entrée AirPods, puis lire le nombre de canaux de sortie, et vérifier avec un enregistreur indépendant que les canaux sont réellement séparés. Si la sortie est fusionnée, noter seulement « son présent, paire entière ». Si chaque côté peut encore jouer seul, fixer le micro gauche, lire à gauche puis à droite ; fixer ensuite le micro droit, recommencer et enregistrer les quatre segments séparément. Remplacer le tissu par un support fixe avec butées, comparer uniquement avec des appareils bons placés de la même façon, et ne jamais renvoyer le micro en temps réel vers les écouteurs.

@@w unknowns

**Même avec les quatre combinaisons d’auto-enregistrement et d’enregistrement croisé, il manque une référence indépendante.** En approximation linéaire, chaque enregistrement contient trois termes : sortie du haut-parleur, trajet de propagation et gain de captation. Si tous les haut-parleurs faiblissent et que le gain de captation augmente d’autant, les valeurs lues peuvent rester identiques. Les écouteurs réels ajustent aussi le signal. Apple indique clairement que l’usage d’un micro-casque Bluetooth sur Mac peut réduire la qualité et le volume de lecture, voire produire des crépitements. [Note d’Apple sur la qualité audio Bluetooth](https://support.apple.com/fr-fr/102217)

Le secteur offre des méthodes de référence. [Les mesures de Listen sur les AirPods Pro](https://www.listeninc.com/bluetooth-earbud-test-measurement/) contrôlent d’abord l’étanchéité de la pose, mesurent la réponse en fréquence gauche et droite, l’écart entre voies et la distorsion, puis testent la voie montante avec une bouche artificielle. [Le processus de Blackbelt360 pour les AirPods d’occasion](https://www.blackbelt360.com/diagnostics-for-airpods) comprend une écoute guidée par écouteur, le niveau des micros, un montage et un historique des transactions. Sa description publique ne donne aucun résultat de validation pour la séparation automatique des côtés. Le contrôle à deux sources décrit ci-dessous est une méthode que REX peut essayer.

@@ch verify A | Paire témoin | Vérifier d’abord l’étape la plus fragile sur une paire bonne

1. **Laisser le caisson pour plus tard.** Trouver une paire du même modèle, dont les appels et la lecture sont réputés normaux, et désactiver la détection automatique des oreilles. Les deux écouteurs hors de l’oreille, mesurer si des signaux gauche et droit indépendants sont lus de façon stable, si le micro peut être changé et si la voix revient. Faire la comparaison en appel réel avec un appareil propre appartenant à l’atelier ; les appareils d’occasion reçus n’ont pas à être portés.

2. **Vérifier le côté de captation.** Avec deux enceintes filaires à canaux séparés, suivre la passe B ci-dessous. Avec un simple téléphone de réserve, couper sa liaison Bluetooth avec les AirPods et diffuser la même phrase courte par son haut-parleur, tour à tour à deux positions symétriques repérées, le Mac étant fixé sur le micro gauche, puis sur le droit. Observer seulement si la direction s’inverse, sans comparer encore la qualité sonore.

3. **Provoquer une erreur volontaire.** Laisser le réglage à gauche, enregistrer une nouvelle fois et présenter cet enregistrement comme celui de droite. Si le système juge encore les deux micros normaux, corriger d’abord le contrôle du côté choisi. Répéter ensuite ce contre-exemple avec le côté droit.

4. **Décider de la suite.** Si aucune voix normale ne peut être enregistrée hors de l’oreille, ou si les côtés d’appareils réputés bons ne se séparent jamais de façon fiable, automatiser d’abord la lecture. Pour la captation, garder un contrôle rapide de la paire et une revérification manuelle écouteur par écouteur, afin de ne pas compter deux fois le même enregistrement.

**Comparaison avec une personne réelle.** Les [caractéristiques des AirPods Pro 2](https://support.apple.com/fr-fr/111851) mentionnent deux micros à formation de faisceau, un micro interne et un accéléromètre de détection de la parole. [L’étude d’essai de HEAD acoustics](https://www.head-acoustics.com/vibridge) explique qu’une enceinte aérienne reproduit difficilement la vibration des tissus d’une personne qui parle. Un niveau faible dans la boîte peut être lié à la posture et aux algorithmes de traitement. Le poste évalue la voix traitée renvoyée par le côté choisi ; il ne permet pas de conclure sur l’état de chaque micro interne.

@@dock fixture

@@ch fixture A | Montage | Poste à deux écouteurs et coupe du maintien | fixture

Chaque écouteur a son emplacement. La sortie sonore est tournée vers le bas, face au micro de mesure, et les ouvertures de captation apparentes sont tournées vers leur enceinte. La plaque de base assure le positionnement, le support de micro règle la hauteur ; les deux sont fixés séparément.

@@w section

### Imprimer les pièces de positionnement de la première version sur une Bambu Lab A1

Le [guide de démarrage rapide de la Bambu Lab A1](https://cdn1.bambulab.com/documentation/quick-start-a75adcb1d5d5e/Quick%20Start%20Guide%20for%20A1.pdf) indique un volume d’impression de 256 × 256 × 256 mm, suffisant pour la plaque de base de ce projet. [Le coupleur de production de Listen](https://www.listeninc.com/products/audio-testing-hardware/production-ear-coupler/) utilise aussi des inserts remplaçables et accepte des adaptateurs imprimés pour les écouteurs de forme particulière. La plaque à trou traversant du kit d’essai fixe seulement les positions relatives et n’a pas les propriétés acoustiques d’un simulateur d’oreille normalisé.

| Élément | Dimensions et matière du prototype | Points de montage |
| --- | - | --- |
| Plaque de base | 216 × 84 × 5 mm, entraxe des deux trous 140 mm | Premier essai en PLA, passage possible au PETG une fois la pièce stabilisée. Appui sur deux traverses, fixation par 4 jeux de visserie M4 |
| Deux plaquettes d’essai remplaçables | 54 × 60 × 2,4 mm chacune, 8 jeux M3×12 au total | Encoche côté opérateur. Coller un patin fin en silicone remplaçable, ajouter des butées latérales et une butée de tige, sans couvrir les évents, les capteurs ni les ouvertures de captation |
| Modèles Pro intra-auriculaires | Essayer des trous Ø8, 10 et 12 mm, en commençant par une plaquette Ø10 | Utiliser des embouts de test propres, de même génération et de même taille, avec une profondeur de contact et une pression fixes. Appui léger sur le bord souple, trou dégagé, sans enfoncer l’embout dans le trou rigide |
| AirPods ouverts | Commencer par un trou ouvert de Ø15 mm | Fixer l’angle avec trois appuis souples et conserver la fuite naturelle. Changer de support selon la forme exacte, sans forcer pour en faire un écouteur étanche |
| Micros de mesure externes | Passage par le dessous dans un trou de dégagement de Ø30 mm ; premier essai avec 5–6 mm jusqu’à la face | Serrer les deux micros séparément, têtes sans contact avec la plaque. Corps, fiches XLR et câbles courbés restent sous la plaque ; fixer la hauteur du support après montage des pièces réelles |

**Imprimer d’abord une seule plaquette.** Essai avec une buse de 0,4 mm, une hauteur de couche de 0,20 mm, 3 parois, 20 % de remplissage et le marquage vers le haut. Si la sortie sonore se trouve 1 mm au-dessus de la face supérieure de la plaquette et que la distance totale visée est de 5 mm, retirer les 2,4 mm d’épaisseur : la tête du micro doit se placer à environ 1,6 mm sous la face inférieure. Mesurer la profondeur depuis une référence sur la coque et ne pas toucher la grille. Le marquage des trous indique seulement des millimètres. Imprimer la seconde plaquette une fois le patin et les butées définis sur pièces réelles.

@@ch cover A | Caisson | Position du caisson acoustique et des enceintes | cover

- **Régler d’abord les positions sur un support ouvert, puis ajouter le caisson.** Commencer l’implantation avec un capot de 400 mm de largeur utile, 350 mm de profondeur et 230 mm de hauteur. Ces cotes désignent l’espace restant après le revêtement intérieur ; le support de micro sous la plaque est en plus. Essayer d’abord les deux enceintes et le passage des câbles avec du carton. Chaque enceinte mesure environ 122 × 116 × 115 mm, avec un haut-parleur incliné de 45° vers le haut. Orienter l’axe vers la tige correspondante avec une cale réglable, essayer d’abord 80–120 mm entre le haut-parleur et l’ouverture de captation, à distance égale à gauche et à droite. Ajouter au milieu une cloison amovible, sans masquer le son direct. [Caractéristiques Creative France](https://fr.creative.com/p/speakers/creative-pebble-v2)

- **Fabriquer le caisson en panneaux ou partir d’une caisse rigide existante.** Essayer du contreplaqué de 12–18 mm, un joint périphérique, un couvercle à fermetures de serrage, 20–30 mm d’absorbant à l’intérieur et des pieds antivibratoires. Fermer les passages de câbles et le tour des micros avec un matériau souple pour éviter tout contact dur. La mousse réduit surtout les réflexions internes ; l’isolation des bruits extérieurs dépend aussi des parois et des joints. Porter les enceintes séparément de la plaque de mesure et laisser un espace derrière les haut-parleurs. Éviter d’enfermer complètement l’appareil Bluetooth dans un boîtier métallique blindé.

- **Décider d’épaissir ou non d’après les mesures.** Fixer la source de bruit externe et le gain des deux voies, enregistrer à vide 10 secondes couvercle ouvert et 10 secondes couvercle fermé, puis recommencer quand l’entrepôt est en activité. Examiner par bande de fréquences la baisse du bruit, la répétabilité des appareils bons et le taux de coupure Bluetooth. Si les basses fréquences suivent les vibrations de la table, traiter d’abord les pieds et le support de micro. Si seul un pic ou un creux se déplace avec le couvercle, modifier d’abord les réflexions internes et les positions. [Guide KLIPPEL du contrôle qualité audio sans fil, §2.4, §4, §5](https://www.klippel.de/fileadmin/klippel/Files/Know_How/Application_Notes/AN_76%20QC%20Testing%20of%20Wireless%20Audio%20Devices.pdf)

Pour communiquer à l’extérieur une pression acoustique normalisée, une réponse en fréquence au conduit auditif ou une valeur de réduction du bruit, ajouter un simulateur d’oreille étalonné, avec un pavillon et un champ sonore adaptés. Le simulateur d’oreille occluse de la norme [IEC 60318-4](https://webstore.iec.ch/en/publication/1445) vise les écouteurs à insertion et simule l’impédance du conduit auditif sur 100 Hz–10 kHz ; la fuite en port réel peut rester différente. Ces conditions étanches ne s’appliquent pas directement aux modèles ouverts.

@@ch wiring A | Câblage | Les deux lignes : captation et diffusion | wiring

@@w chain

1. **Ligne de captation.** Couper l’alimentation fantôme, baisser le volume et le gain. Relier le micro externe gauche par XLR à l’entrée 1 de l’interface audio et le droit à l’entrée 2. Une fois le câblage fait, activer le +48 V. Acquérir les deux voies en synchronisme sur la même interface, de préférence en 48 kHz, 24 bits. Régler d’abord les préamplis avec un appareil bon, garder environ 12 dB de marge pour les crêtes, puis repérer et bloquer les boutons.

2. **Ligne de diffusion.** Relier la prise stéréo PHONES en façade de l’interface à l’adaptateur indiqué ci-dessus, puis au câble analogique 3,5 mm des enceintes, alimentées à part en USB-C. Une seule sortie symétrique à l’arrière ne transmet qu’un canal. Désactiver Direct Monitor, le retour logiciel de l’entrée et le réglage automatique du niveau pour éviter la rétroaction et l’effet Larsen. Partir d’un volume faible, uniquement quand personne ne porte les écouteurs et que le poste est confirmé prêt.

3. **Contrôle des voies.** Avec la même source et à la même position, contrôler tour à tour les deux ensembles micro et préampli, puis échanger les positions pour trouver l’origine d’un écart. Établir une référence par côté avec la même paire bonne et stable. Le fabricant donne une [tolérance de sensibilité de ±3 dB pour l’ECM8000](https://www.behringer.com/en/products/0506-AAA) : la différence brute entre les deux voies ne permet pas de conclure directement à un déséquilibre. Les [caractéristiques de l’UMC202HD](https://www.behringer.com/en/products/0805-AAR) précisent la prise en charge de CoreAudio sur Mac, l’alimentation des entrées et le type de prise casque.

@@enddock

@@ch budget A | Budget | Budget d’achat en France

Le Mac et l’imprimante sont supposés déjà disponibles. Les prix en ligne sont ceux relevés lors de cette recherche ; promotions, frais de port et stocks varient. Valider la séparation des côtés avec des enceintes stéréo empruntées avant d’acheter le matériel fixe.

@@w podbudget

Si le Mac n’a que des ports USB-C et qu’aucun adaptateur adéquat n’est disponible, prévoir un [câble USB-C vers USB-B à 14,90 €](https://www.thomann.fr/udg_ultimate_usb_2.0_cable_s15b.htm). Estimer le caisson et son revêtement à 35–80 €, le support de micro et la visserie à 20–45 €, les pièces imprimées et les patins à 10–20 €, soit 65–145 € pour la mécanique. **L’ensemble revient à environ 207–302 €.** La borne basse reprend les câbles existants, la borne haute inclut un câble de données neuf. Main-d’œuvre, port, alimentations supplémentaires, matériel d’étalonnage et reprises ne sont pas comptés.



@@ch mac B | Réglages Mac | Réglages du Mac et du logiciel REX

| Point à contrôler | Action et conduite en cas d’échec |
| --- | - |
| Appairage et identification | Noter le modèle gauche et droit, le firmware, la version de macOS, les embouts et la version du montage. Empêcher les appareils voisins de prendre la connexion et confirmer que les écouteurs connectés sont ceux de l’ordre de travail. Suspendre la décision automatique si le modèle, le groupe de firmware ou le mode ne correspond pas |
| Lecture hors de l’oreille | Réglages Système → nom des AirPods → désactiver « Détection automatique des oreilles ». Si l’option n’apparaît pas, ouvrir d’abord « Audio et acheminement ». Les instructions d’Apple supposent des AirPods portés et connectés : vérifier que ce modèle permet de modifier et de conserver le réglage hors de l’oreille |
| Gauche et droite indépendantes | Réglages Système → Accessibilité → Audio, désactiver « Lire les sons stéréo en mono ». [Son → Sortie](https://support.apple.com/fr-fr/guide/mac-help/mchlp2256/27/mac/27), balance au centre. Désactiver l’audio spatial, le suivi de la tête, « Volume personnalisé », « Détection des conversations », l’égaliseur des applications et les autres options réglables |
| Mode d’écoute | Si « Désactivé » est proposé, établir la référence dans ce mode. Sinon, fixer un mode répétable et lui créer une base distincte. Noter l’état réel, sans supposer que tous les traitements intégrés sont coupés |
| Choix du micro de l’écouteur | Réglages Système → nom des AirPods → Micro, en cliquant d’abord sur « Audio et acheminement » si nécessaire. Choisir « Toujours l’AirPod gauche », puis « Toujours l’AirPod droit ». Dans les apps qui gèrent les modes micro, choisir « Standard » |
| Autorisations | « Confidentialité et sécurité → Micro » sert à l’enregistrement. « Accessibilité » sert uniquement à autoriser le pilotage de l’interface. Permettre de passer le pilotage automatique quand le côté est choisi à la main ; sans autorisation d’enregistrement, ne pas lancer l’enregistrement |

Ces réglages s’appuient sur les pages d’Apple consacrées aux [micros gauche et droit et à la détection automatique des oreilles](https://support.apple.com/fr-fr/108764), à [l’option mono](https://support.apple.com/fr-fr/guide/airpods/dev2b840e13e/web), aux [modes d’écoute](https://support.apple.com/fr-fr/guide/airpods/dev6d977ff21/web) et aux [modes d’enregistrement](https://support.apple.com/fr-fr/121587). L’emplacement des menus change selon la version du système et le modèle.

@@ch dev B | Développement | Ordre de réalisation pour les développeurs

- **Séparer le choix du périphérique audio et le réglage du micro gauche ou droit.** Avec [Core Audio](https://developer.apple.com/documentation/coreaudio/audiohardwaredevice), confirmer l’UID du périphérique, la fréquence d’échantillonnage réelle, la configuration des flux et le nombre de canaux de sortie. La passe A ouvre uniquement l’entrée USB. La passe B envoie la voix uniquement aux enceintes filaires et ouvre à part l’entrée AirPods. Ne pas compter sur un périphérique par défaut immuable. Si un changement de périphérique, de fréquence d’échantillonnage ou de canaux est signalé pendant une bascule, arrêter le segment en cours et confirmer de nouveau.

- **Le choix du côté demande une seconde vérification.** Parmi les interfaces publiques trouvées lors de cette recherche, aucune ne garantit sous macOS natif l’imposition stable de l’AirPod gauche ou droit, ni l’export du signal brut de chaque micro. Commencer par un choix manuel, puis essayer [l’automatisation de l’interface par l’accessibilité d’Apple](https://developer.apple.com/library/archive/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/AutomatetheUserInterface.html). Chercher les contrôles par rôle et par valeur, sans coordonnées fixes. Suivre cet ordre : arrêter l’acquisition, régler le côté, relire le réglage, rouvrir, contrôler le périphérique réel, diffuser la voix de séparation des côtés. En cas d’échec du pilotage, afficher les étapes manuelles.

- **Constituer les fiches avec le format mesuré.** [Les notes de firmware d’Apple](https://support.apple.com/en-us/106340) décrivent l’enregistrement de haute qualité pour certains modèles, systèmes et apps. Ne pas coder en dur un retour toujours à 8 ou 16 kHz, et ne pas déduire la bande passante Bluetooth réelle d’un fichier exporté en 48 kHz. Le Bluetooth peut présenter une latence et un écart d’horloge : lancer l’enregistrement avant la lecture et localiser chaque segment dans l’enregistrement. Si la dérive ou les coupures dépassent la capacité de correction, refaire le test. [Traitement de l’horloge Bluetooth par Listen](https://www.listeninc.com/bluetooth-headset-measurement-sequence/)

- **Rétablir les réglages à chaque sortie.** Avant l’exécution, enregistrer le volume d’origine, l’entrée et la sortie, le choix du micro, la détection des oreilles et le mode d’écoute. Après une fin normale, une annulation ou une déconnexion, arrêter la sortie et rétablir ce qui peut l’être. Signaler un par un les éléments impossibles à rétablir. Si le système revient au micro intégré ou aux haut-parleurs après une déconnexion, rejeter la passe et interdire la reprise automatique de la lecture.

@@ch run B | 110 secondes | Un passage avec l’écran actuel de 110 secondes

@@w seconds

**En comptant uniquement les signaux de test, avec 3 secondes de voix, le total est de 46,6 secondes.** Prévoir 10 secondes pour le précontrôle et le bruit de fond après connexion, 17 secondes pour la passe A avec les marges d’enregistrement, environ 18 secondes pour chacun des deux enregistrements de la passe B, 20 secondes en tout pour les bascules et confirmations, et 7 secondes pour l’analyse et le rétablissement, soit environ 90 secondes. Les 20 secondes restantes servent à l’attente ou à une réouverture. Premier appairage, gestes manuels, nettoyage et remise en place sont comptés à part. Fixer la durée annoncée à l’écran d’après le 90e centile mesuré.

| Passe | Sortie du Mac | Entrée d’enregistrement | Preuve nécessaire |
| --- | - | --- | - |
| A · Lecture | AirPods en stéréo | USB 1 et 2 enregistrés ensemble | Micro externe gauche dominant quand la gauche joue, micro externe droit dominant quand la droite joue |
| B1 · Captation gauche | Enceintes filaires : gauche, droite, droite, gauche | AirPod gauche imposé | Même phrase plus forte depuis l’enceinte gauche, voix complète |
| B2 · Captation droite | Nouvelle lecture du même fichier, à l’identique | AirPod droit imposé | L’avantage doit passer à l’enceinte droite, voix complète |

@@dock rounds

@@ch roundA B | Passe A | Passe A : les écouteurs gauche et droit jouent séparément | roundA

Quitter les logiciels de réunion et de messagerie, fermer la page Son de Réglages Système et tout autre programme qui utilise le micro des AirPods. Confirmer que seule l’entrée USB est ouverte. Utiliser A_stereo.wav du kit d’essai, lancer les micros externes environ 1 seconde avant, garder environ 1 seconde après la fin et enregistrer un WAV à deux canaux sans traitement. Ne pas écouter ce fichier avec les écouteurs dans les oreilles, même à faible niveau.

@@w signal

| Son | Plage oreille gauche (secondes) | Plage oreille droite (secondes) | Usage |
| --- | -: | -: | --- |
| Bruit rose à bande limitée | 1,0–2,2 | 8,0–9,2 | Vérifier la stabilité de la pose et l’absence de saut dans les basses fréquences |
| Balayage logarithmique 150 Hz–8 kHz | 2,5–5,5 | 9,5–12,5 | Comparer l’énergie par bande de chaque côté et la fuite vers l’autre côté |
| Son pur à 1 kHz | 5,8–6,8 | 12,8–13,8 | Voir les coupures brèves et repérer le moment des bruits anormaux |

Le fichier est en 48 kHz, 16 bits, dure 15 secondes et sa crête est d’environ −20,3 dBFS. Vérifier d’abord si les deux côtés jouent en même temps, si gauche et droite sont inversées ou si une voie sature. Ajouter un autre niveau sûr, déjà validé, uniquement lors d’un nouveau test, pour rechercher une distorsion liée au volume. En cas de frottement de bobine, de grésillement ou de claquement, confirmer en croisant l’enregistrement, le spectre et un second banc ; le script actuel ne fournit pas de taux de distorsion normalisé.

@@ch roundB B | Passe B | Passe B : son externe, écoute à gauche puis à droite | roundB

1. **Contrôler le champ sonore.** À vide, placer provisoirement les micros externes près des ouvertures de captation réelles des deux côtés, ou reproduire ces deux points avec un gabarit. Diffuser la même phrase sur chaque enceinte et confirmer que le côté correspondant domine à chaque fois et que les niveaux proches des deux côtés sont voisins. Remettre ensuite les micros externes en place et revérifier la hauteur. Si la séparation est instable, régler d’abord la distance, la cloison et l’angle ; ne jamais compenser par une hausse du volume général.

2. **Préparer une voix fixe.** Enregistrer une phrase courte dite par une personne réelle, de 2–4 secondes avec des pauses naturelles, par exemple « Veuillez poser la boîte bleue, sur la troisième rangée ». Utiliser une voix que vous avez le droit d’enregistrer et de réutiliser, jamais une conversation de client. Générer quatre segments de même contenu dans l’ordre gauche, droite, droite, gauche, avec 0,6 seconde de silence entre les segments et 1 seconde au début et à la fin. Cet ordre révèle les variations de gain au premier démarrage et à la répétition. Les algorithmes vocaux peuvent atténuer un son pur. [Choix du signal selon Listen](https://www.listeninc.com/headphone-testing-part-2/) et [test de voix de RTINGS](https://www.rtings.com/headphones/tests/microphone/recording-quality)

3. **Enregistrer une passe par côté.** Imposer d’abord le micro gauche et confirmer que la sortie reste sur les enceintes filaires et l’entrée sur la même paire. Lancer l’enregistrement en avance, lire en entier le fichier de quatre segments, puis arrêter. Passer au micro droit et répéter à l’identique. Conserver deux enregistrements mono non normalisés. Si l’entrée comporte en réalité plusieurs canaux, identifier le canal valide avant l’export ; ne pas les mélanger à l’aveugle.

4. **Revérifier la direction.** Pour chaque enregistrement, soustraire la moyenne en décibels des segments 2 et 3 de celle des segments 1 et 4 pour obtenir D. Essayer d’abord D ≥ +3 dB pour le micro gauche et D ≤ −3 dB pour le droit, avec deux comparaisons de même sens dans chaque enregistrement. Si les deux passes penchent à gauche, contrôler d’abord le choix du côté. Si la direction est contraire à l’attente, contrôler d’abord les câbles d’enceintes et les repères gauche et droite. Un écart trop faible peut venir du gain automatique ou de la diaphonie.

5. **Refaire le test écouteur par écouteur si le côté est incertain.** Revenir à « Changement auto d’AirPods », remettre l’autre écouteur dans le boîtier et fermer le couvercle, reconnecter, faire un essai d’enregistrement à la même position, puis changer de côté. Apple indique que [le choix imposé est conservé même dans le boîtier](https://support.apple.com/fr-fr/guide/airpods/dev57e5b7e58/web) : ranger l’écouteur ne suffit donc pas à forcer le changement de micro. La [procédure de dépannage d’un seul écouteur](https://support.apple.com/fr-fr/100494) d’Apple concerne la lecture ; son usage pour l’enregistrement sur Mac reste à valider. Établir une référence distincte pour le mode à un écouteur, sans mélanger directement ses valeurs avec celles des deux écouteurs.

@@enddock

@@ch direction B | Écart directionnel | Calculer l’écart directionnel D avec quatre segments

Les quatre niveaux sont notés E1, E2, E3, E4, dans l’ordre de lecture gauche, droite, droite, gauche. Les deux différences « enceinte gauche moins enceinte droite » sont E1 − E2 et E4 − E3, et leur moyenne donne D. Comparer la direction uniquement à l’intérieur de chaque enregistrement, car le gain automatique peut rendre les niveaux absolus de deux enregistrements non comparables.

@@w direction

Chaque enregistrement est d’abord converti à 16 kHz, puis l’énergie entre 300–3 400 Hz est extraite toutes les 10 millisecondes. Le début relatif est d’abord estimé sur l’enveloppe du segment entier, puis chaque phrase peut être alignée séparément dans une fenêtre de 150 millisecondes avant ou après. Le décalage comprend l’avance de l’enregistrement et ne permet donc pas d’indiquer une latence Bluetooth.

| État JSON | Signification et action |
| --- | --- |
| expected_reversal | D ≥ +3 dB avec la gauche choisie, D ≤ −3 dB avec la droite choisie, et les deux différences de chaque passe vont dans le même sens. Ce résultat va dans le sens de deux trajets de captation distincts ; intelligibilité, coupures et sons anormaux restent à contrôler. |
| same_side | Les deux passes favorisent le même côté. Contrôler l’entrée d’enregistrement, la relecture du réglage et la position des enceintes, rouvrir l’acquisition et refaire le test. |
| reversed_labels | Direction inversée dans les deux passes, repères gauche et droite opposés. Contrôler les câbles, la position des écouteurs et les noms de fichiers. |
| uncertain | Avantage insuffisant ou peu clair dans au moins une passe. Régler la cloison ou la position des sources, ou passer à une revérification indépendante écouteur par écouteur. |
| invalid | Qualité des données ou fichier non conforme dans au moins une passe. Conserver la raison, chercher la cause et réenregistrer. |

Le code de sortie 0 correspond à l’inversion attendue, 1 à un autre état analysable, 2 à des données invalides ou à une erreur de paramètre. Lors de l’intégration, lire `state` et `reasons` dans le JSON ; ne jamais inscrire directement un code de sortie non nul comme une panne d’écouteur.

@@ch judge C | Décision | Méthode de décision

**Établir d’abord si la mesure est valide, puis parler des écouteurs.** Le dBFS est le niveau de l’enregistrement par rapport à la pleine échelle numérique et ne peut pas être lu comme une pression acoustique à l’oreille en dB SPL. Le tableau ci-dessous donne les conditions de revérification pour la phase d’essai, à utiliser pendant la collecte de données. Apple ne fournit aucune limite de conformité pour des écouteurs d’occasion dans les documents publics cités plus haut.

### Référence d’appareils bons, même modèle et même poste

Pour chaque bande de fréquences et chaque côté, prendre le niveau médian des appareils bons du même modèle à cette position. Soustraire de la valeur mesurée la médiane du côté correspondant pour obtenir l’écart Δ. La différence gauche-droite corrigée est Δgauche − Δdroite. Examiner les deux valeurs : elles permettent de trouver un déséquilibre, mais aussi des écouteurs affaiblis des deux côtés. Après un changement d’interface audio, de gain, de support de micro, d’embouts, de montage ou de système, revérifier la référence avant de continuer.

**Exemple, avec des données de calcul.** À 1–2 kHz, l’appareil bon donne −35 dBFS à gauche et −38 dBFS à droite, l’appareil testé −42 et −39 dBFS. La différence brute n’est que de 3 dB, mais le côté gauche est 7 dB sous sa propre référence et le droit 1 dB sous la sienne : après correction, la gauche est plus faible de 6 dB. La première étape consiste à replacer l’écouteur gauche et à contrôler la grille. Si chaque côté est plus bas de 7 dB, la différence gauche-droite est nulle, mais il faut aussi écarter d’abord un problème de volume général ou une obstruction des deux côtés.

@@w baseline

| Point | Condition pour les premiers essais | Action de l’opérateur |
| --- | - | --- |
| Validité de la mesure | Changement de périphérique ou de canal, saturation, signal de référence non localisé, ou bande de la passe A à moins de 12 dB au-dessus du bruit de fond | Marquer la mesure comme invalide ou la bande comme inutilisable. En cas d’absence de son répétée, passer à la revérification dédiée |
| Déséquilibre | Dans au moins deux bandes adjacentes entre 500 Hz–4 kHz, différence gauche-droite corrigée de même signe et atteignant 3 dB en valeur absolue | Relire, replacer, puis mesurer un appareil bon. Voir si l’anomalie suit l’écouteur ou le poste |
| Un ou deux côtés faibles | Dans au moins deux bandes adjacentes entre 200 Hz–6 kHz, niveau inférieur de 6 dB ou plus à celui des appareils bons du même côté | Contrôler le mode, le volume et la position du trou. Si les basses ressortent, chercher d’abord une fuite ; si les aigus ressortent, contrôler l’angle, les ouvertures masquées et l’encrassement |
| Coupures ou bruit anormal | Fenêtre de 25 ms la plus faible à 1 kHz plus de 12 dB sous la médiane, ou bruit répété à un instant fixe | Conserver la forme d’onde, changer de position ou d’ordinateur pour rechercher une interférence radio. Une coupure isolée ne permet pas de conclure à un haut-parleur endommagé |
| Captation mesurable ou non | En passe B, corrélation d’enveloppe d’au moins 0,50 pour le segment entier et pour chaque phrase, voix au moins 10 dB au-dessus des pauses, écart maximal de 3 dB entre deux lectures de la même source | Si la condition n’est pas remplie, contrôler la voix, le bruit, le seuil de coupure, les périphériques et la pose. L’écart voix-pause décrit seulement la chaîne actuelle et n’équivaut pas au rapport signal sur bruit réel du micro |
| Côtés de captation séparés ou non | D s’inverse comme prévu entre les deux enregistrements, relecture du réglage et autocontrôle des sources normaux | Indique seulement que les preuves de direction concordent. Sans confirmation, afficher « captation présente sur la paire, gauche et droite à confirmer » |
| Qualité du retour de la voix | Une fois la séparation valide, contrôler la phrase proche du même côté : clarté, mots manquants, coupures, claquements. Un niveau proche durablement inférieur de 6 dB à celui des appareils bons, à réglages égaux, peut déclencher une revérification | Croiser l’enveloppe de la voix et l’écoute humaine. Le gain automatique peut masquer un micro faible : ne pas valider sur le seul volume |

Le script divise le balayage en cinq bandes : 200–500, 500–1 000, 1 000–2 000, 2 000–4 000 et 4 000–6 000 Hz. La plage 6–7,5 kHz est seulement observée. Chaque valeur est l’énergie d’une bande dans une même fenêtre temporelle ; les valeurs absolues ne peuvent pas être reliées pour former une réponse en fréquence étalonnée. [La note d’application d’Audio Precision sur les remises en place répétées, pages 13–14](https://www.cieri.net/Documenti/Misure%20audio/Audio%20Precision%20-%20Application%20Note%20%282016%29%20-%20Headphone%20Electroacoustic%20Measurements.pdf), montre les différences dues à l’étanchéité et à la profondeur d’insertion.

@@ch retest C | Nouveau test | Règles de nouveau test et d’orientation

| État | Condition | Action au poste |
| --- | - | --- |
| Essai invalide | Retour à une autre entrée, côté incertain, bruit ambiant trop élevé, enregistrement interrompu, autocontrôle du périphérique ou du montage anormal | Conserver la raison, corriger et refaire le test. Si un seul point est invalide, la paire ne peut pas être validée |
| À revérifier | Premier dépassement de limite lors d’une mesure valide, son anormal, ou mesures contradictoires | Replacer et refaire le test. Contrôler la grille et les embouts ; si nécessaire, nettoyer, laisser sécher complètement et tester de nouveau |
| Anomalie confirmée | Le même problème se reproduit de façon stable après remise en place, un appareil bon est normal sur ce poste, et un trajet acoustique indépendant ou un test à un écouteur le confirme | Nommer la fonction précise, par exemple « lecture gauche durablement faible » ou « aucun retour de voix en appel à droite ». Orienter vers la réparation ou le classement manuel et conserver les données brutes |
| Point validé | Le modèle a été validé, la mesure est valide, les valeurs sont dans la plage fixée par les essais, et les exigences comme l’absence de son anormal ont été couvertes | Afficher « tri acoustique fonctionnel réussi » seulement si les quatre points sont validés. Pour un modèle non validé, fournir uniquement les mesures et les résultats de revérification |

**Traitement particulier de l’absence de son.** Si le script ne trouve pas le balayage ou si le retour reste silencieux, passer d’abord un appareil bon par la même voie et confirmer la charge, l’appairage, la coupure du son, la cible de sortie et l’autorisation d’entrée. Tester ensuite l’écouteur en cause sur un trajet indépendant d’enregistrement ou de lecture. S’il reste muet, noter une anomalie fonctionnelle. Éviter de relancer en boucle un écouteur réellement muet.

**Nouveau test après nettoyage.** Vérifier pour chaque modèle quelles grilles peuvent être nettoyées. En cas de nettoyage humide des grilles prévu par Apple, laisser sécher au moins deux heures, et jusqu’au séchage complet, avant l’utilisation ou le retour dans le boîtier. Ne pas piquer la grille avec un objet pointu. Utiliser des embouts de test de rechange et des patins de contact lavables, et séparer les écouteurs à nettoyer des écouteurs nettoyés. Conserver les résultats avant et après nettoyage. [Nettoyage des modèles standard selon Apple](https://support.apple.com/fr-fr/102672) et [nettoyage des modèles Pro](https://support.apple.com/fr-fr/120409)

@@ch proof C | Mise en service | Répétabilité et essai en aveugle avant la mise en service

[Le guide de CRYSOUND pour tester des écouteurs d’occasion](https://www.crysound.com/blog/rapid-testing-returned-used-headphones/) conseille de valider le maintien et les échantillons anormaux par modèle, puis d’établir les plages de décision. REX devrait réserver le premier lot d’échantillons à la mise au point et à l’essai en aveugle, en gérant les deux séparément.

1. **Mesurer le poste lui-même.** Passer la même paire bonne 5 fois de suite sans la bouger, puis 10 fois avec retrait et remise en place complets. Se concentrer sur les bandes comprises entre 500 Hz–4 kHz et viser d’abord un écart type de remise en place de 1 dB au plus. Si les résultats sont stables sans mouvement mais varient beaucoup après remise en place, modifier d’abord les butées. S’ils dérivent aussi sans mouvement, contrôler le mode du périphérique, le gain, l’environnement radio et le bruit. Noter séparément les basses et les hautes fréquences.

2. **Établir la référence du premier modèle.** Essayer 10–20 paires du même modèle, confirmées normales de façon indépendante, replacées deux fois par chacun des deux opérateurs. Prendre d’abord la médiane par paire, puis la médiane entre paires, pour qu’aucune paire ne pèse trop. Le script du kit d’essai prend directement la médiane des enregistrements : pendant l’essai, fournir un enregistrement représentatif par paire. Pour la base définitive, calculer selon les deux étapes ci-dessus. Observer d’abord la variation normale, puis vérifier si l’on distingue des échantillons confirmés avec déséquilibre, son étouffé, coupures, distorsion et micro faible. Un point sans échantillon défectueux n’est pas validé automatiquement pour l’instant.

3. **Contrôler les fausses acceptations et les faux rejets.** Séparer le groupe de mise au point et le groupe en aveugle par paire entière ; les nouveaux tests d’une même paire ne doivent pas se répartir entre les deux. Faire étiqueter d’abord les paires par une autre personne, d’après une lecture, un appel ou une réparation indépendants, sans montrer les étiquettes à l’opérateur. Compter par point les échantillons défectueux acceptés, les échantillons normaux mal jugés, le taux d’invalidité, le taux de nouveau test et le temps passé. Présenter à part les cas invalides et à revérifier, avec le dénominateur, pour qu’ils ne disparaissent pas discrètement des statistiques.

4. **Faire des contrôles négatifs.** Activer volontairement le mono, échanger les entrées XLR, imposer deux fois le même micro d’écouteur, boucher le trajet acoustique du montage et changer le volume général. Le système doit reconnaître le problème de configuration ou demander une revérification. Ces simulations ne remplacent pas des échantillons réellement endommagés.

5. **Décider si la validation automatique est possible.** Par exemple, pour soutenir l’affirmation « taux de non-détection de ce type de panne inférieur à 5 % », avec un modèle binomial simple, des échantillons indépendants et identiquement distribués et une confiance unilatérale de 95 %, il faut au moins 59 échantillons défectueux indépendants de ce type, même sans aucune panne manquée. La borne supérieure pour zéro événement est `1 − 0.05^(1/n)`, où n est le nombre d’échantillons défectueux indépendants. Pour le calcul, voir [les limites de confiance binomiales exactes unilatérales du NIST](https://itl.nist.gov/div898/software/dataplot/refman2/auxillar/exacbino.htm). Quelques appareils servent seulement à vérifier la faisabilité, et mesurer plusieurs fois la même paire n’augmente pas le nombre d’échantillons indépendants.

À chaque prise de poste et à chaque changement de montage, passer d’abord une paire bonne conservée et un échantillon dont l’anomalie est connue. Si la paire bonne paraît anormale ou si l’échantillon anormal est accepté par erreur, suspendre la décision automatique et revoir les données enregistrées depuis le dernier autocontrôle réussi. Après un changement de macOS ou de firmware des AirPods, refaire d’abord le choix du côté, la répétabilité et les contrôles sur pannes, puis décider si l’ancienne référence reste valable.

@@w bound

@@ch app C | Intégration | Intégration au « Contrôle audio » de REX

**Transformer le guide en trois étapes de la page actuelle en gestes que l’opérateur peut vérifier.** Première étape : contrôler l’ordre de travail, le modèle et le numéro du montage. Deuxième étape : placer les écouteurs selon L et R, sorties sonores vers le bas et tiges contre les butées, fermer le couvercle, et ne jamais les porter. Troisième étape : cliquer sur démarrer et suivre l’affichage « Contrôle de l’environnement → Lecture gauche et droite → Micro gauche → Micro droit → Contrôle du routage → Résultats ». Permettre le choix manuel du micro et l’annulation.

**Garder quatre états indépendants sur la page de résultats.** Pour chaque point, afficher la valeur mesurée, la référence du même modèle, l’écart, la raison d’une revérification et l’action conseillée. Exemples : « Écouteur gauche 7 dB trop bas à 1–2 kHz, replacer l’écouteur gauche et contrôler la grille » ou « Les deux enregistrements penchent à gauche, choisir de nouveau le micro droit ». Lister à part les points non testés, dont la réduction du bruit, la transparence, l’autonomie, la résistance à l’eau, l’authenticité et tous les capteurs internes. Éviter une note globale qui masquerait un côté muet.

@@w result

**Conserver des preuves traçables.** Pour chaque passage, noter l’ordre de travail, le modèle et le firmware, les versions du système et de l’app, les versions du montage et de la référence, le mode, le volume, la position des préamplis, les UID d’entrée et de sortie, la fréquence d’échantillonnage et les canaux, les écarts par bande de la passe A, la corrélation et l’écart directionnel de la passe B, les raisons des anomalies et les résultats avant et après un nouveau test. Enregistrer uniquement pendant la fenêtre de mesure, limiter l’accès à l’audio brut et sa durée de conservation, et garder en priorité les indicateurs et les extraits anormaux nécessaires.

@@ch kit D | Kit d’essai | Kit d’essai et ordre du premier passage

@@w podfiles

1. Décompresser REX-airpods-kit.zip. Lire d’abord le guide de démarrage au format Markdown, puis installer NumPy et SciPy selon les instructions du dossier audio. Exécuter `python3 selftest.py` pour contrôler les calculs locaux, sans accès aux périphériques audio.

2. Sur le Mac, enregistrer d’abord à la main avec [le choix du périphérique et des canaux d’Audacity](https://manual.audacityteam.org/man/usb_recording.html). Lire le fichier de test avec un lecteur séparé et désactiver [l’écoute de l’entrée](https://manual.audacityteam.org/man/recording_preferences.html) dans le logiciel d’enregistrement. Exporter uniquement l’enregistrement brut, pour éviter que le signal de test d’origine s’y mélange et provoque une fausse validation.

3. Enregistrer d’abord des appareils bons et l’appareil à tester, puis exécuter `python3 compare.py current.wav --reference good01.wav good02.wav`. Remplacer tous les WAV de l’exemple par vos propres enregistrements.

4. Générer la source vocale avec `python3 make_voice.py speech.wav`, puis enregistrer séparément les micros gauche et droit. Exécuter `python3 b_check.py B_LRRL.wav mic_L.wav mic_R.wav --json`. Une direction conforme à l’attente va seulement dans le sens d’une séparation des côtés et ne peut pas être convertie directement en « micro validé ».

5. Chercher les positions sur pièces réelles avec les plaquettes d’essai du dossier fixture, définir les patins et les butées, puis imprimer la plaque de positionnement complète. Le kit d’essai a passé un contrôle géométrique numérique et des tests sur signaux synthétiques. Les scripts assurent l’analyse hors ligne ; l’appairage Bluetooth, la bascule automatique, la commande d’enregistrement et de lecture et l’intégration à l’application REX restent à réaliser sur le Mac cible.

@@ch sources D | Sources | Liens de vérification

@@w allsources
