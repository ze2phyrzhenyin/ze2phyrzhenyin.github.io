// Same entries as ../zh/site.mjs. Typed with plain spaces and straight apostrophes: build.mjs sets the French typography.
export default {
  htmlLang: 'fr',
  title: 'Guide vidéo 3D et IA',
  description: "Faire un court film avec Claude Code, Codex, Blender et des modèles vidéo : choisir entre la 3D et l'IA ou les combiner, suivre les mêmes étapes, trouver les outils de chaque style, les prompts, les coûts, le son et la mention IA à la publication. Avec un projet d'exemple prêt à lancer.",
  titleJoin: ' | ',
  descriptionJoin: '. ',
  chrome: {
    skip: 'Aller au contenu', hub: 'Tous les guides', brand: 'Guide vidéo 3D et IA', nav: 'Rubriques du guide', menu: 'Menu', closeMenu: 'Fermer le menu', languages: 'Langue',
    references: 'Sources', next: 'Page suivante', index: 'Sur cette page'
  },
  common: {
    copy: 'Copier', codeLabel: 'Code', kilobytes: 'Ko', wipe: 'Déplacer la séparation pour comparer les deux images', compareLabel: 'Image affichée à gauche',
    gate: ['Livrable', 'Critère', 'Erreur fréquente'], split: ['Vidéo 3D', 'Vidéo IA'],
    routes: {'3d': '3D', ai: 'IA', code: 'Code', mix: 'Mixte'}
  },
  calculators: {
    pricePlaceholder: 'Prix unitaire',
    render: {
      fields: {seconds: 'Durée (secondes)', fps: 'Cadence (images/s)', per: 'Temps par image (secondes)'},
      note: "Le nombre d'images est arrondi à l'entier supérieur, puis multiplié par le temps par image. Le résultat suppose une seule machine qui rend sans interruption.", source: "Sortie d'animation dans Blender"
    },
    generate: {
      fields: {length: 'Durée du film (secondes)', rate: 'Prix par seconde (dollars)', takes: 'Prises par plan, en moyenne'},
      note: "Secondes × prix × prises. Les vidéos de référence, comme une maquette grise, sont facturées en plus, et le coût des modèles d'image n'est pas compté.", source: 'Grille tarifaire de Runway'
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
    common: {theme: {toLight: 'Passer au mode clair', toDark: 'Passer au mode sombre'}, copied: 'Copié', copyFailed: 'Sélectionné, utilisez la copie du système'},
    tools: {found: {one: '{n} outil', other: '{n} outils'}},
    cases: {found: {one: '{n} projet', other: '{n} projets'}},
    styles: {found: {one: '{n} style', other: '{n} styles'}},
    estimate: {
      frames: {one: '{n} image', other: '{n} images'},
      minutes: {one: 'environ {n} minute', other: 'environ {n} minutes'},
      renderJoin: ', ',
      generated: '{n} s à générer, environ {cost} $',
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
