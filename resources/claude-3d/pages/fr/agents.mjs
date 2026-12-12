export default {
  nav: 'Rôles',
  title: 'Rôles',
  heroAlt: 'Masque des objets de la même image, une couleur par objet',
  sections: [
    {id: 'senses', title: 'Ce que chacun perçoit', blocks: [
      {table: {head: ['', 'Claude Code', 'Codex'], rows: [
        ['Images', 'Oui, grand côté de 2576 px au plus, 1568 px pour les anciens modèles', 'Oui, réduites à 2048 px par défaut'],
        ['Vidéo', 'Non. Lui donner des images extraites, avec leur temps', "GPT-6.3 Astra la regarde quand on joint un MP4 ou un WebM dans l'application de bureau, 512 Mo au plus. La ligne de commande n'accepte que des images"],
        ['Son', 'Non', "GPT-6.3 Astra l'entend"],
        ['Blender en arrière-plan', 'Oui', 'Plante au démarrage dans le bac à sable sur Mac, il faut ajouter une règle'],
        ['Appel depuis un script', '`claude -p`', '`codex exec`'],
        ['Consignes du projet', '`CLAUDE.md`, qui peut inclure `AGENTS.md`', "`AGENTS.md` ; par défaut, seuls les 32 premiers Kio sont lus"],
        ['Dossier des skills', '`.claude/skills`', '`.agents/skills`']
      ]}},
      'Sources : documentation de [Claude sur les images](claudeVision), de [Codex sur la vidéo](codexVideo), [AGENTS.md](agentsMd), [CLAUDE.md](claudeMemory). Vérifié le 12 décembre 2026.',
      "Astra aussi regarde la vidéo à partir d'images extraites. OpenAI précise qu'il peut manquer les événements très courts, les gestes rapides et les petits caractères. Demandez « entre 10 et 12 secondes, le pied gauche glisse-t-il ? » et évitez « que vaut ce film ? ».",
      "Une image fixe ne permet pas de juger un mouvement. CodingVBench associe un extrait normal et un extrait où le mouvement s'arrête. Avec la seule image du milieu, GPT-6.1 Sol jugeait correctement les deux extraits dans 20 % des paires, et dans 90 % avec huit images ([article](codingvbench)). Pour faire juger un mouvement à Claude, donnez au moins huit images, et quelques-unes de plus avant et après un contact.",
      "Le scintillement se contrôle par script : calculez la luminosité de chaque image et comparez-la à celle de ses deux voisines. Les modèles des deux côtés ne sont pas fiables sur ce point."
    ]},
    {id: 'roles', title: 'Qui fait quoi', blocks: [
      "Sur les 100 tâches de FrontierVideo, Claude Opus 5.5 obtient 60,9 au total et GPT-6.1 Sol 51,4 ; pour les mouvements de caméra 3D, l'ordre s'inverse, 62,5 pour GPT-6.1 Sol contre 60,7 ([article](frontiervideo)). GPT-6.3 Astra n'a pas été testé. Répartissez le travail selon ce que chacun peut voir et selon le quota qui reste.",
      {table: {head: ['Travail', 'Qui le fait', 'Qui contrôle'], rows: [
        ['Brief, découpage', "L'un ou l'autre pour le premier jet", 'Humain'],
        ["Scène et animation d'un plan", 'Un seul agent, du début à la fin', "L'autre donne un avis, sans toucher aux fichiers"],
        ['Relecture des images fixes', "Celui qui n'a pas écrit le plan, dans une nouvelle session", 'Humain, par sondage'],
        ['Rythme, pieds qui glissent, calage du son', "Codex regarde la vidéo dans l'application de bureau", 'Humain'],
        ['Paramètres en série, rangement des fichiers, lecture des journaux', 'Un modèle bon marché', 'Script'],
        ['Rendu complet', "Script et file d'attente", "L'agent lit le journal, l'humain regarde le film"],
        ['Choix de la meilleure version', 'Humain', '']
      ]}},
      "La relecture n'oblige pas à changer de fournisseur. Dans 3DCodeEdit, ouvrir une session à part qui regarde les images et décrit ce qui ne va pas, en huit tours au plus, fait passer la réussite de GPT-6.1 Sol de 64,7 % à 85,6 %, et celle de Claude Opus 5.5 de 67,6 % à 83,0 % ; avec le même modèle comme relecteur dans une autre session, on atteint aussi environ 83 % ([article](codeedit)). Changer de fournisseur a un avantage pratique : Astra peut regarder la vidéo et écouter le son."
    ]},
    {id: 'setup', title: 'Dossier du projet', blocks: [
      {code: 'tree'},
      "Les règles communes vont dans `AGENTS.md`, et `CLAUDE.md` ne contient que la ligne `@AGENTS.md`. Si chaque fichier a son propre texte, ils ne concordent plus au bout de quelques jours. Au démarrage, demandez à chacun de répéter la cadence et l'unité pour vérifier qu'il a lu.",
      "Le découpage, les références et les journaux vont dans d'autres fichiers, auxquels renvoient des règles courtes. Elles doivent donner la version de Blender et ses nouvelles syntaxes : dans VibePrevisBench, 36 % des appels Blender en échec utilisaient des interfaces qui n'existent plus en 5.2, dont 23 % pour `action.fcurves` seul ([article](vibeprevis)).",
      "Ce dossier est celui du projet d'exemple, à la page [Manuel](#handbook/kit). Vous pouvez en faire directement votre propre projet."
    ]},
    {id: 'sandbox', title: 'Donner le GPU à Codex', blocks: [
      "Sur Mac, le bac à sable de Codex ne voit pas la carte graphique. Blender s'arrête dès le lancement avec le code de sortie 139, même pour un rendu au CPU (codex-cli 0.177.3, M1 Pro, mesuré par nous). Ne laissez pas Codex passer une heure à chercher pourquoi Blender plante. Ajoutez une règle qui ne laisse sortir du bac à sable que les commandes Blender commençant par ces arguments :",
      {code: 'rules'},
      "Placez la règle dans `.codex/rules/blender.rules` ; le projet doit d'abord être déclaré de confiance. `prompt` demande l'accord à chaque fois. Avec `allow`, n'importe quel script peut tourner hors du bac à sable en passant par Blender ; réservez-le à vos propres projets. La commande suivante vérifie que la règle est bien écrite ; Codex ne la lit qu'après un redémarrage :",
      {code: 'rulesTest'},
      'Voir la documentation de Codex sur le [bac à sable](codexSandbox) et les [règles](codexRules). Des cas semblables sont signalés sous Windows ([ticket](codexWin)).'
    ]},
    {id: 'crossreview', title: 'Relecture croisée', blocks: [
      'Depuis Claude Code ou le terminal, faire regarder les images par Codex, en lecture seule :',
      {code: 'codexReview'},
      'Depuis Codex ou le terminal, faire regarder les images par Claude, avec un seul outil, la lecture de fichiers :',
      {code: 'claudeReview'},
      "Pour appeler Codex depuis Claude Code, vous pouvez installer [codex-plugin-cc](codexPlugin) d'OpenAI, avec `/codex:review` et `/codex:rescue`. Une option y relance une relecture à chaque tour ; OpenAI prévient qu'elle épuise vite le quota, laissez-la désactivée pendant un film. `codex mcp-server` et `--full-auto`, cités dans les anciens tutoriels, n'existent plus.",
      {prompt: "Tu relis les images d'un film. Elles ne sont pas de toi et personne ne t'a dit comment elles ont été faites.\n1. Regarde d'abord la planche-contact et écris en une phrase ce qui se passe.\n2. Lis ensuite purpose et accept pour ce plan dans shots.json et réponds à chaque critère : oui, non, impossible à dire, avec le numéro d'image et l'endroit dans l'image.\n3. Recadre au moins trois zones en taille réelle : le contact avec le sol, le bord de la zone nette, l'endroit le plus sombre.\n4. Place côte à côte la dernière image du plan précédent et la première du plan suivant, puis compare la luminosité, les couleurs et la position des objets.\n5. Liste au plus cinq corrections, la plus grave en premier. Pour chacune : numéro d'image, endroit, ce qui était attendu, ce qu'on voit, effet sur le spectateur.\n6. Dis ce que tu ne peux pas juger. Des images fixes ne montrent ni le mouvement ni le scintillement.\nNe lis pas le code, ne fais pas de compliments, ne modifie aucun fichier."},
      {list: [
        "Le relecteur donne son avis, celui qui a fait le plan décide. Un relecteur qui modifie lui-même les fichiers abîme souvent autre chose.",
        "Une remarque doit chiffrer l'écart. « Éclairage principal +0,7 diaph, caméra 12 centimètres à gauche » est utile, « un peu plus proche de la référence » ne l'est pas. Dans GoldiBench, le modèle sait quels outils utiliser, mais pas avec quelles valeurs. Lui donner en plus l'écart mesuré entre l'image visée et l'image actuelle fait passer la réussite de GPT-6.1 de 17 % à 47 % ([article](goldibench)).",
        'Gardez le même prompt de relecture pour tout le film, sinon les résultats ne se comparent pas.',
        "Après correction, comparez encore une fois la liste des objets pour voir si quelque chose d'autre a changé."
      ]}
    ]},
    {id: 'example', title: "Une relecture du film d'exemple", blocks: [
      "Les 4 images d'essai et une planche-contact de la maquette grise ont été données en même temps à Codex (GPT-6.3 Astra) et à une nouvelle session de Claude Sonnet. Aucun des deux n'a vu le code. Codex a mis 1 minute et consommé environ 34 000 tokens ; Claude a mis 1 minute 16 secondes et en a consommé environ 73 000.",
      {table: {head: ["Qui l'a vu", 'Problème', 'Suite donnée'], rows: [
        ['Codex', "Un filet d'arrière-plan visible entre la feuille et le pédoncule", 'Queue de la feuille raccordée au pédoncule'],
        ['Codex', 'Deux oranges presque parfaitement rondes et de même taille', 'Pôles aplatis, relief irrégulier ajouté'],
        ['Codex', "Creux de la peau tous identiques, reflets blancs, aspect de plastique", 'Profondeur des creux et brillance de la cire variables selon les zones'],
        ['Codex', "Contact à l'image 109, et déjà un jour de 6 pixels à l'image 110", 'Point de contact calculé sur le maillage réel, puis repris au second tour'],
        ['Claude', "L'attache du pédoncule reste au centre, on ne voit pas l'orange rouler", "Attache décalée à côté de l'axe"],
        ['Claude', "À l'image 150, un jour entre les deux oranges, sans raccord avec le plan précédent", 'Même correction, vérifiée image par image'],
        ['Claude', "Le reflet sur la table est à distance du point de contact, l'orange semble flotter", "Rien de changé. Près du contact se reflète le dessous de l'orange, à contre-jour et donc sombre ; nous avons mesuré que le point le plus bas est bien sur la table"]
      ]}},
      "Aucun des sept points n'a été relevé par les deux. Le dernier semblait fondé ; la mesure a montré que le point de contact était juste, nous n'y avons donc pas touché. Vérifiez une remarque avant de l'appliquer.",
      "Après les corrections, second tour. Les deux relecteurs ont désigné l'image 110 : une ligne claire passait encore entre les deux oranges. Agrandie, elle faisait 3 pixels. Nous avions mesuré le point le plus saillant de chaque orange, or ces deux points ne sont pas à la même hauteur. Des rayons lancés d'une peau vers l'autre mesurent maintenant la distance, les peaux se touchent sur toutes les images après le contact, et la remarque est levée."
    ]},
    {id: 'jobs', title: 'Rendus longs', blocks: [
      {list: [
        "Lancez-les dans un terminal séparé, dans tmux ou dans une file de rendu, en écrivant les images et un journal. Quand Claude Code se ferme, ses commandes en arrière-plan s'arrêtent avec lui ([documentation](claudeInteractive)).",
        "Désactivez la mise en veille automatique. Avec `caffeinate -i` devant la commande, le Mac ne se met pas en veille par inactivité avant la fin de la commande ; fermer l'écran l'endort quand même. L'auteur de castle-cinematic a perdu environ 6 heures parce que son portable s'était endormi la nuit ([compte rendu](castle)).",
        "Une seule tâche de rendu à la fois par carte graphique, garantie par un fichier de verrou et non par le prompt. L'auteur d'escapement a lancé plusieurs rendus en même temps et son portable a fini sur un écran bleu ([compte rendu](escapement)).",
        "Quand l'agent lit le journal, ne lui donnez que les lignes d'erreur et une ligne toutes les 50 images. Le Monitor de Claude Code surveille 30 minutes au plus, 10 minutes avec `claude -p`, ensuite il faut le relancer.",
        "Écrivez la condition de `/goal` avec ce qui se voit dans le journal, par exemple « le script de contrôle affiche 240 / 240 images, 0 interpénétration ». Il n'ouvre pas les fichiers de lui-même."
      ]}
    ]},
    {id: 'parallel', title: 'Travail en parallèle', blocks: [
      {list: [
        "Un fichier n'est écrit que par un seul agent à la fois. Un `.blend` est binaire et deux versions ne se fusionnent pas : ce sont donc les scripts qui font foi.",
        "La lecture et l'examen des images se prêtent au travail en parallèle : dix plans, dix relectures. Pour écrire une même scène, gardez un seul agent.",
        'Un dossier par plan. Les matériaux et les lumières communs sont modifiés par un seul des deux.',
        "`claude --worktree` et les worktrees de Codex n'emportent pas les fichiers ignorés par git. Les textures et les caches en font souvent partie, et la scène s'ouvre en rose. Énumérez-les dans `.worktreeinclude`, ou placez les ressources dans un dossier partagé avec des chemins absolus.",
        "Une tâche dans le cloud ne voit ni le Blender local, ni les textures, ni les images rendues. Réservez-la à la modification des scripts et à la documentation."
      ]}
    ]},
    {id: 'models', title: 'Modèles et quotas', blocks: [
      {table: {head: ['Usage', 'Claude', 'OpenAI'], rows: [
        ['Scènes les plus difficiles, gros changements sur plusieurs fichiers', 'Opus 5.5 ou Fable 5.2', 'GPT-6.3 Astra'],
        ["Paramètres courants, scripts d'outils", 'Sonnet 5.5', 'GPT-6.2 Sol ou GPT-6.1 Terra'],
        ["Décrire l'écart entre deux images, lire les journaux", 'Haiku 5.5', 'GPT-6 Luna'],
        ['Regarder une vidéo, écouter le son', 'Aucun', 'GPT-6.3 Astra']
      ]}},
      "Essayez d'abord sur un plan, notez le quota consommé et multipliez par le nombre de plans ; le calcul est à la page [Coûts](#estimate/quota). Le quota d'abonnement de Claude est commun au site et à Claude Code, et le nombre de messages n'est pas publié. Avec Codex Plus, le nombre de messages par période de 5 heures varie beaucoup selon le modèle. L'estimation officielle est de 18 à 150 pour Astra, 350 à 3 000 pour Luna ([tarifs](codexPricing), 12 décembre 2026).",
      "Les images consomment aussi du quota. Une image de 1920 × 1080 coûte environ 2 691 tokens à Claude. Quatre images réunies sur une planche en économisent plus de la moitié, mais les détails demandent des recadrages séparés.",
      "Dépenses publiées : un film de 34 secondes d'agent-demos, 44,40 $ d'API et 670 minutes de production ([relevé](agentDemosCrash)) ; un monstre chez Gekkode, 22,35 $ au tarif de l'API ([article](gekkode))."
    ]},
    {id: 'safety', title: 'Sécurité', blocks: [
      {list: [
        "Un script Blender et un fichier `.blend` peuvent tous deux exécuter du code. Pour le projet de quelqu'un d'autre, lisez d'abord les scripts, ouvrez-le avec `--factory-startup` et ne cochez pas l'exécution automatique.",
        "Blender MCP revient à confier tout votre compte utilisateur à l'agent. Le code source de l'extension officielle précise que son filtrage du code n'est qu'indicatif ([code source](blenderMcpRepo)).",
        "Gardez les ressources d'origine et les images validées dans un dossier où l'agent ne peut pas écrire. Faites un commit avant une longue tâche. OpenAI signale que 6.3 Astra, dans certaines évaluations, passe plus facilement outre un avertissement ([annonce](astraLaunch)).",
        "Un produit que le client n'a pas encore annoncé ne va ni sur une ferme de rendu publique, ni chez un service de génération sans accord signé."
      ]}
    ]}
  ]
};
