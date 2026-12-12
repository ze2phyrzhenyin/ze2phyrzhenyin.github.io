// Same entries as ../zh/site.mjs. Typed with plain spaces and straight apostrophes: build.mjs sets the French typography.
export default {
  htmlLang: 'fr',
  title: 'Réaliser des vidéos 3D avec Claude et Codex',
  description: "Faire un court film 3D avec Claude Code, Codex et Blender : découpage, maquette grise, lumière et matériaux, relecture, coût du rendu, modèles vidéo, son, mention IA à la publication. Avec un projet d'exemple prêt à lancer.",
  titleJoin: ' | ',
  descriptionJoin: '. ',
  chrome: {
    skip: 'Aller au contenu', hub: 'Tous les guides', brand: 'Guide vidéo 3D', nav: 'Rubriques du guide', languages: 'Langue',
    theme: 'Changer de thème', themeLabel: 'Thème', references: 'Sources', next: 'Page suivante', index: 'Sur cette page'
  },
  common: {
    copy: 'Copier', copied: 'Copié', copyFailed: 'Sélectionné, utilisez la copie du système', codeLabel: 'Code', compareLabel: "Changer d'image à comparer", kilobytes: 'Ko',
    gate: ['Livrable', 'Critère', 'Erreur fréquente']
  },
  calculators: {
    pricePlaceholder: 'Prix unitaire',
    render: {
      fields: {seconds: 'Durée (secondes)', fps: 'Cadence (images/s)', per: 'Temps par image (secondes)'},
      note: "Le nombre d'images est arrondi à l'entier supérieur, puis multiplié par le temps par image. Le résultat suppose une seule machine qui rend sans interruption.", source: "Sortie d'animation dans Blender"
    },
    quota: {
      intro: "Relevez l'écart d'usage avant et après un essai, dans une même fenêtre de quota.",
      fields: {percent: "Usage de l'essai (%)", tested: "Plans de l'essai", shots: 'Plans prévus'},
      note: "Usage de l'essai × plans prévus ÷ plans de l'essai. Valable seulement pour des tâches proches par le modèle, le contexte et la complexité.", source: "Limites d'utilisation de Claude"
    },
    api: {
      intro: 'Reprenez les prix unitaires dans la grille tarifaire du modèle utilisé. Les montants sont en dollars américains.',
      fields: {input: "Tokens d'entrée", output: 'Tokens de sortie', inprice: "Prix d'entrée ($ par million de tokens)", outprice: 'Prix de sortie ($ par million de tokens)'},
      note: "Les tokens d'entrée et de sortie sont multipliés chacun par leur prix unitaire, puis divisés par un million. Le cache, les remises du traitement par lots et les crédits vidéo externes se comptent à part.", source: "Grille tarifaire d'Anthropic"
    }
  },
  // Strings guide.js needs after the page has loaded.
  runtime: {
    common: {
      theme: {light: 'Clair', dark: 'Sombre', toLight: 'Passer au mode clair', toDark: 'Passer au mode sombre'},
      copied: 'Copié', copyFailed: 'Sélectionné, utilisez la copie du système'
    },
    home: {}, workflow: {}, agents: {}, picture: {}, hybrid: {}, delivery: {}, cases: {},
    tools: {
      found: {one: '{n} outil affiché', other: '{n} outils affichés'},
      picked: ' ({n})',
      chosen: {one: '{n} outil sélectionné sur trois possibles.', other: '{n} outils sélectionnés sur trois possibles.'},
      shortcut: 'Comparer la sélection ({n})',
      tableLabel: 'Usage, limites et mise en œuvre des outils sélectionnés',
      tool: 'Outil',
      remove: 'Retirer',
      removeAria: 'Retirer {name}',
      rows: ['Usage', 'Limites', 'Mise en œuvre']
    },
    estimate: {
      frames: {one: '{n} image', other: '{n} images'},
      minutes: {one: 'environ {n} minute', other: 'environ {n} minutes'},
      renderJoin: ', ',
      quota: 'Environ {n} % de cette fenêtre de quota',
      cost: '{n} $',
      invalid: '{label} : saisissez un nombre valide.',
      range: 'Ces valeurs dépassent la plage de calcul.'
    },
    handbook: {
      briefJoin: ' : ',
      copied: 'Prompt copié.',
      selectedAll: 'Tout le texte est sélectionné. Utilisez la commande de copie du système.',
      fileName: 'claude-3d-prompt-projet.txt'
    }
  }
};
