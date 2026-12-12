export default {
  nav: 'Livraison',
  title: 'Livraison',
  heroAlt: 'Les cadres horizontal, carré et vertical tracés sur la même image',
  sections: [
    {id: 'sound', title: 'Son', blocks: [
      "Ajoutez au découpage une colonne pour le son : ce qu'on entend, de quel côté, à quelle image. Regardez la maquette grise avec un son sommaire avant de fixer la durée des plans. Quelqu'un a enregistré la voix off tout à la fin : elle durait 11,7 secondes et l'image 9,5 secondes ([fichier de leçons](shorts)).",
      {table: {head: ['Couche', 'Méthode'], rows: [
        ['Ambiance', "Pièce, vent, rue au loin. Il en faut une dans chaque scène ; sans elle, le fichier semble abîmé."],
        ['Actions', "Chocs, pas, tissus, calés sur l'image de contact du découpage. Pour un son que l'oreille connaît, prendre un enregistrement."],
        ['Synthèse', "Les graves, les souffles et les clics peuvent se calculer en Python d'après le numéro d'image, sans question de droits. Tout le son du film d'exemple est calculé."],
        ['Musique', "Fixer le tempo avant de monter, placer les temps forts sur les coupes."],
        ['Silence', "Une fois dans le film, en baissant lentement et en laissant un peu d'ambiance."]
      ]}},
      "Mieux vaut un son un peu en retard qu'en avance. Dans les tests de l'Union internationale des télécommunications, les spectateurs commencent en moyenne à remarquer 45 millisecondes d'avance ou 125 millisecondes de retard ([ITU-R BT.1359](ituSync)). Dans un film à 24 images/s, ne dépassez pas 1 image d'avance ou 2 images de retard.",
      "Niveau sonore : sur le web, −16 à −14 LUFS en intégré et −1 dBTP au plus en crête vraie ; pour une chaîne de télévision, une version à part à −23 LUFS ([EBU R 128](ebuLoudness)). Nous avons choisi les premières valeurs d'après les chiffres publiés par Apple Podcasts et Spotify. YouTube n'a jamais publié de niveau cible, et nous n'avons pas trouvé de source officielle pour le −14 qui circule en ligne.",
      "Claude n'entend pas, mais si vous lui demandez si la musique est chaleureuse, il répondra quand même. Demandez-lui le niveau, la crête et l'instant de chaque son, puis regardez le spectrogramme. Astra, dans Codex, entend ; à la fin, une personne doit quand même écouter au casque, puis sur le haut-parleur d'un téléphone."
    ]},
    {id: 'encode', title: 'Encodage', blocks: [
      {code: 'encode'},
      "Un PNG compressé directement en H.264 change de couleur : ffmpeg utilise par défaut la matrice BT.601, et un rouge pur devient 255, 25, 0 dans le lecteur. Les parties `scale` et `setparams` ci-dessus corrigent ce défaut, mesuré avec ffmpeg 8.1.2. Elles ne convertissent pas la courbe de luminosité : pour le web, cela suffit ; pour une chaîne de télévision, faites une autre version selon son cahier des charges.",
      {list: [
        "Faites le master en ProRes 422 HQ ou 4444 et tirez-en toutes les autres versions. Gardez la cadence d'origine : ne convertissez pas un film de 24 à 30 images/s.",
        "Si l'image a beaucoup de dégradés, ajoutez un peu de bruit fin avant de compresser ; le ciel et le brouillard feront moins de bandes. H.265 et AV1 en 10 bits.",
        "`+faststart` place l'index au début du fichier ; la page n'attend pas la fin du téléchargement.",
        "Après l'encodage, vérifiez avec `ffprobe` le nombre d'images, la cadence et les métadonnées de couleur, puis comparez une image extraite avec l'original."
      ]}
    ]},
    {id: 'inspect', title: 'Contrôle du film fini', blocks: [
      {code: 'inspect'},
      {table: {head: ['Contrôle', 'Conforme si'], rows: [
        ['Images noires ou figées', 'Seulement là où le découpage en prévoit. 0,04 seconde est une image à 24 images/s ; à 60 images/s, mettez 0,016'],
        ['Coupes', 'Les temps donnés par `scdet` correspondent au découpage ; regarder un par un ceux qui sont en trop'],
        ['Niveau et crête', 'À comparer aux valeurs de la section [Son](#delivery/sound)'],
        ['Flashs', "Plus de trois en une seconde, sur plus d'un quart de l'image : refusé. Les éclairs, les étincelles et les coupes rapides entre noir et blanc peuvent compter ([ITU-R BT.1702](ituFlash)). Passez le film dans [IRIS](iris), un outil libre ; ce n'est pas une certification"],
        ['Texte', "Par seconde, 9 caractères au plus en chinois, 20 lettres en anglais, 17 en français, valeurs de Netflix pour les programmes adultes ([chinois](netflixTiming), [anglais](netflixEn), [français](netflixFr)) ; chaque texte reste au moins 5/6 de seconde ([règles générales](netflixGeneral))"],
        ['Une fois sur un téléphone', 'Haut-parleur, luminosité à moitié, tenu à la verticale']
      ]}}
    ]},
    {id: 'platforms', title: 'Formats des plateformes', blocks: [
      {table: {head: ['Plateforme', 'Fichier', 'Durée', 'À savoir'], rows: [
        ['[YouTube](ytUpload)', 'MP4, H.264, 48 kHz. De 24 à 30 images/s, 8 Mbit/s en 1080p, 35 à 45 Mbit/s en 4K', '15 minutes au plus par défaut, davantage pour un compte validé', 'Ne pas ajouter soi-même de bandes noires'],
        ['[YouTube Shorts](ytShorts)', 'Vertical ou carré', '3 minutes au plus', "Au-delà de 1 minute, une vidéo visée par une revendication de droits est bloquée dans le monde entier"],
        ['[Instagram Reels](igReels)', "9:16. L'API de publication accepte 23 à 60 images/s, la page d'aide demande au moins 30", 'Au-delà de 3 minutes, pas recommandé aux nouveaux spectateurs', "Filigrane d'une autre plateforme, vidéo muette ou bordures : moins recommandé"],
        ['[TikTok](ttSpecs)', 'Côtés de 360 à 4096 px, 23 à 60 images/s, 4 Go au plus', "Par l'API, 3 minutes pour tous les comptes, 5 ou 10 pour certains ; dans l'application, voir la page d'envoi", "Pour un usage commercial, la musique de la bibliothèque commerciale ou votre propre licence ([notice](ttMusic))"],
        ['Douyin, Bilibili, WeChat Channels, Xiaohongshu', "Suivre ce qu'indique la page d'envoi le jour même", 'Idem', "Nous n'avons pas trouvé de fiche officielle lisible sans compte ; ne pas se fier aux tableaux recopiés"]
      ]}},
      "Vérifié le 12 décembre 2026. Rendez séparément la version horizontale et la version verticale, avec un nouveau cadrage, sans loger l'image horizontale dans un cadre vertical.",
      {figure: 'safezone', alt: 'Image verticale de 1080 × 1920, zone sûre au milieu', caption: "Valeurs de Meta pour les publicités Reels : 14 % en haut, 35 % en bas, 6 % de chaque côté. En 1080 × 1920, la zone sûre va de 65 à 1015 en largeur et de 269 à 1248 en hauteur. Il n'existe pas de valeur officielle pour les publications ordinaires ; garder ces marges est plus sûr ([notice](metaSafe))."}
    ]},
    {id: 'hook', title: 'Ouverture et recommandation', blocks: [
      {list: [
        "Le sujet et une action doivent être là dans les trois premières secondes. Parmi les signaux que Meta publie pour le classement des Reels, l'un prédit si le spectateur passera à autre chose avant trois secondes ([notice](igRanking)). Placez le logo à la fin.",
        "Douyin écrit que le taux de visionnage complet n'est plus le seul objectif : revenir voir une vidéo mise en favori et s'abonner comptent aussi ([notice](douyin)). Les tableaux de pondération qui circulent n'ont pas de source officielle.",
        "YouTube dit qu'il n'y a pas de durée idéale valable pour tous ([notice](ytLength)). Sur la courbe de rétention de votre vidéo précédente, trouvez le plan où elle chute le plus vite et ne filmez plus ainsi.",
        "Avant de publier, montrez le film sans explication à quelqu'un qui ne l'a pas vu, et demandez-lui ce qu'il a vu."
      ]}
    ]},
    {id: 'labels', title: 'Mention IA', blocks: [
      "Une image codée par un agent et rendue par Blender ne suit pas les mêmes règles qu'une image générée par un modèle vidéo. Ajoutez dès le départ à la liste des ressources une colonne « fait par un modèle génératif ». À la publication, il suffira de la consulter.",
      {table: {head: ['Où', 'Règle', 'À faire'], rows: [
        ['Union européenne', "L'article 50 du règlement sur l'IA s'applique depuis le 2 août 2026. Les lignes directrices officielles excluent de l'obligation de marquage le code source et les images d'un rendu ordinaire ; une image ou un son généré que l'on prendrait pour une personne, un lieu ou un événement réels doit être signalé par celui qui le publie ([lignes directrices](euGuidelines))", "Code et rendu seulement : pas de mention. Image ou voix générée qui peut passer pour vraie : mention au début. Une œuvre manifestement artistique ou de fiction peut être signalée sans gêner le visionnage ; une publicité se juge au cas par cas, et dans le doute la mention va au début"],
        ['Chine', "À la publication d'une vidéo courte, il faut choisir une étiquette parmi six ([Xinhua](cnTags)). Si elle contient du contenu généré, la personne qui la met en ligne doit le déclarer et utiliser la fonction de signalement de la plateforme ([mesures](cnLabel))", "Pour ajouter vous-même un texte à l'image, suivez la norme nationale GB 45438 : sur un bord ou dans un coin, en chinois, « AI » ou « intelligence artificielle » avec « généré » ou « synthétisé », hauteur d'au moins 5 % du petit côté, au moins 2 secondes au début. Pour 1080 px, cela fait 54 px, et à 24 images/s 48 images"],
        ['YouTube', "Cocher la case pour un contenu IA qui paraît réel et pour une musique IA. Inutile si le contenu est clairement irréaliste ([notice](ytDisclose))", "YouTube dit que le seul fait de cocher la case ne change pas la recommandation. Dans le doute, cocher"],
        ['Instagram', "Une image IA qui ressemble à une photo ou une voix qui semble réelle doit être signalée, sinon elle n'est pas recommandée ([notice](igLabel))", "Activer l'étiquette IA à la publication"],
        ['TikTok', 'Une image ou un son IA réaliste doit être signalé ([notice](ttLabel))', "Sans IA, ne pas mettre l'étiquette : c'est aussi une infraction"]
      ]}},
      "Les six étiquettes chinoises comprennent la fiction, le contenu généré par IA et « aucune mention nécessaire ». Nous n'avons pas trouvé de position officielle sur celle qui convient à un film 3D rendu uniquement par du code. Si le film contient des images, des voix ou de la musique faites par un modèle, choisissez celle de l'IA. Cette section est une synthèse, pas un avis juridique."
    ]},
    {id: 'rights', title: 'Droits', blocks: [
      {list: [
        "Pour la musique, il faut pouvoir montrer une licence. Un compte de marque ne peut pas utiliser les titres à succès de la bibliothèque d'une plateforme. Chez Suno, seuls les morceaux téléchargés pendant la période payante ont un usage commercial, et pas les remix faits à plusieurs ; les conditions musicales d'ElevenLabs excluent le cinéma et la télévision.",
        "Pour un tableau ou un poème, regardez l'année de la mort de l'auteur : 70 ans après dans l'Union européenne, 50 ans en Chine, jusqu'à la fin de l'année en question. En Chine, le droit à la paternité n'expire pas ; ailleurs, cela dépend, nommez donc toujours l'auteur. Une traduction moderne ou une calligraphie d'aujourd'hui a ses propres droits.",
        "Avant d'utiliser le visage, le nom ou la voix d'une personne réelle, demandez son accord, de préférence par écrit. Si l'image d'une personne décédée est utilisée sans autorisation, ses proches peuvent agir en justice. L'avis de la Cour suprême de Chine de septembre 2026 traite les deux cas ([avis](cnCourt)).",
        "Dans le film de quelqu'un d'autre, ne prenez qu'une chose, la lumière, le rythme ou la couleur, et notez laquelle. Refaire le même plan à l'identique présente un risque de contrefaçon.",
        "Pour revendiquer votre droit d'auteur, gardez la preuve des choix faits par une personne : storyboard, versions écartées, historique des modifications. Le Copyright Office américain estime qu'écrire un prompt ne suffit pas pour être auteur ([rapport](usCopyright)) ; un rapport français de 2026 place la difficulté dans la preuve ([rapport](cspla)). Quand le film est fait en code, l'historique git est une preuve déjà prête.",
        "Prenez des polices sous licence OFL : usage commercial permis dans un film, sans attribution ([questions fréquentes](ofl))."
      ]}
    ]},
    {id: 'archive', title: 'Archivage', blocks: [
      {list: [
        "Master, séquence d'images, pistes son séparées, `shots.json`, scripts, liste des ressources, numéro de version exact de Blender.",
        "Rouvrez le projet dans un autre dossier, rendez une image et comparez-la au film. Un grand écart signale une texture oubliée ou une mauvaise version.",
        "Dans la liste des ressources, une ligne par élément : nom, adresse d'origine, auteur, licence, date de téléchargement, plan où il sert, généré ou non.",
        "Dans le projet remis au client, retirez les fichiers de mouvement, les modèles Royalty Free et les polices qui ne peuvent pas être redistribués."
      ]}
    ]}
  ]
};
