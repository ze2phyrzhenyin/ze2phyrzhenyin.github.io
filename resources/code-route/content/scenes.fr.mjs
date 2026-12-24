export const ui = { and: ' et ', play: 'Lancer', pause: 'Pause', timeline: 'Temps', view: 'Vue', views: { oblique: 'De biais', plan: 'De dessus', driver: 'Au volant' } };
export const scenes = {
  prio: {
    title: 'Priorité à une intersection',
    controls: {
      sign: { label: 'Panneau devant la voiture bleue', options: { none: 'Aucun', AB1: 'Priorité à droite', AB4: 'STOP', AB3a: 'Cédez le passage', AB2: 'Prioritaire à cette intersection', AB6: 'Route prioritaire' } },
      turn: { label: 'La voiture bleue va', options: { s: 'Tout droit', l: 'À gauche', r: 'À droite' } },
      extra: { label: 'Autres véhicules', options: { none: 'Personne', facing: 'En face, tourne à gauche', four: 'Des quatre côtés', urgent: 'Ambulance' } },
    },
    labels: { wave: 'Vous faites signe à C',  me: 'Vous', A: 'Voiture A', B: 'Voiture B', C: 'Voiture C', U: 'Ambulance' },
    mid: { me: 'vous', A: 'la voiture A', B: 'la voiture B', C: 'la voiture C', U: 'l’ambulance' },
    read: { free: '{x} : passe sans attendre', wait_right: '{x} : céder le passage à {y}, à droite', wait_right_me: '{x} : vous cède le passage', wait_stop_me: '{x} : s’arrête et vous cède le passage', wait_yield_me: '{x} : vous cède le passage', wait_left_me: '{x} : tourne à gauche et vous cède le passage', wait_stop: '{x} : s’arrêter, puis céder le passage à {y}', wait_yield: '{x} : céder le passage à {y}', wait_left: '{x} : pour tourner à gauche, céder le passage à {y} en face', wait_urgent: '{x} : céder le passage à {y}', wait_tram: '{x} : céder le passage au tramway', blocked: 'Aucune priorité : C passe, sur votre signe', wait_park: '{x} : sortie de parking, céder le passage à {y}' },
  },
  gauche: {
    title: 'Deux voitures tournent à gauche',
    controls: { style: { label: 'Au sol', options: { fr: 'Aucun guidage', ind: 'Tirets courbes' } }, extra: { label: 'En face aussi', options: { none: 'Personne d’autre', straight: 'Une voiture tout droit' } } },
    labels: { me: 'Vous', B: 'Voiture B', A: 'Voiture A' },
    read: { fr: 'On se croise d’abord, on tourne derrière l’autre', ind: 'On tourne devant l’autre', straight: '{x} va tout droit : ceux qui tournent attendent' },
  },
  rond: {
    title: 'Giratoire',
    controls: { exit: { label: 'Vous allez', options: { right: 'Première sortie', ahead: 'En face', left: 'À gauche', back: 'Demi-tour' } }, kind: { label: 'Panneau à l’entrée', options: { gira: 'Flèches en cercle et cédez-le-passage', place: 'Aucun' } } },
    labels: { me: 'Vous', A: 'Voiture A' },
    read: { gira: '{x} est sur l’anneau : vous attendez', place: 'Pas de panneau : vous venez de droite, {x} vous cède le passage', lane_right: 'Voie extérieure', lane_ahead: 'Voie extérieure', lane_left: 'Voie intérieure possible, se rabattre avant de sortir', lane_back: 'Voie intérieure possible, se rabattre avant de sortir', lamp_l: 'Clignotant gauche', lamp_r: 'Clignotant droit', lamp_none: 'Pas de clignotant' },
  },
  doubler: {
    title: 'Dépasser',
    controls: { target: { label: 'Devant vous', options: { velo: 'Un vélo', auto: 'Une voiture', tract: 'Un tracteur' } }, line: { label: 'Ligne axiale', options: { dash: 'Discontinue', solid: 'Continue', mixed: 'Discontinue de votre côté', mixedno: 'Continue de votre côté' } }, place: { label: 'Lieu', options: { out: 'Hors agglomération', town: 'En agglomération' } } },
    labels: { me: 'Vous', velo: 'Vélo', auto: 'Voiture B', tract: 'Tracteur', C: 'Voiture en face', gap: '{m} m' },
    read: { yes_dash: 'Possible quand personne n’arrive en face', yes_mixed: 'Possible, en se rabattant avant la fin des tirets', yes_straddle: 'Vélo : on peut chevaucher la ligne, pas la franchir en entier', no_solid: 'Ligne continue : rester derrière', no_mixedno: 'Continue de votre côté : rester derrière', room: 'Laisser au moins {m} m sur le côté' },
  },
  agent: {
    title: 'Les gestes de l’agent',
    controls: { pose: { label: 'L’agent', options: { side: 'De profil', front: 'De face', back: 'De dos', up: 'Un bras levé' } } },
    labels: { me: 'Vous', A: 'Voiture A', cop: 'Agent' },
    read: { side: 'Vous passez, même au feu rouge', front: 'Vous vous arrêtez', back: 'Vous vous arrêtez', up: 'Tout le monde s’arrête. Comme au feu jaune, on passe si l’arrêt serait dangereux' },
  },
  zone: {
    title: 'Début et fin d’une limitation', controls: {}, labels: { me: 'Vous' },
    read: { now: 'Limitation ici', why_start: 'Route ordinaire hors agglomération', why_town: 'Nom bordé de rouge : entrée d’agglomération, 50 sans que ce soit écrit', why_z30: 'Panneau de zone : valable jusqu’à la sortie de zone', why_z30end: 'Fin de zone 30, toujours en agglomération', why_out: 'Nom barré : sortie d’agglomération', why_b70: 'Panneau seul : valable jusqu’à la prochaine intersection', cut: 'Après l’intersection, le 70 ne vaut plus' },
  },
  pieton: {
    title: 'Piétons, bus, vélos',
    controls: { who: { label: 'Vous rencontrez', options: { walker: 'Un piéton', child: 'Un enfant', bus: 'Un bus', velo: 'Un vélo' } } },
    labels: { me: 'Vous', walker: 'Piéton', child: 'Enfant', bus: 'Bus', velo: 'Vélo', ball: 'Ballon', hidden: 'Enfant, caché à votre vue' },
    read: {
      walker: 'Le piéton montre qu’il veut traverser : vous vous arrêtez', child: 'Un ballon sort de derrière le fourgon : un enfant peut suivre', bus: 'En agglomération, le bus qui met son clignotant pour repartir passe d’abord', velo: 'Le vélo qui va tout droit passe d’abord',
      slow: 'Vous ralentissez, {v} km/h', stop: 'Arrêt avant le passage', wait: 'Attendre qu’il ait traversé', go: 'Il a traversé, repartez',
      c_look: 'L’enfant est encore invisible, {v} km/h', c_ball: 'Freinage dès le ballon, {v} km/h', c_wait: 'À l’arrêt jusqu’à ce qu’il quitte la chaussée', c_go: 'L’enfant est passé, repartez doucement', late: 'Freiner en voyant l’enfant : il reste {a} m, il en faut {b} pour s’arrêter',
      b_slow: 'Vous ralentissez, {v} km/h', b_stop: 'Un arrêt bref pour le laisser sortir', b_go: 'Vous le suivez',
      v_look: 'Rétroviseur droit, puis coup d’œil par-dessus l’épaule', v_wait: 'Arrêt avant la piste, le temps qu’il passe', v_go: 'Il est passé, tournez',
      fine_p: 'Ne pas céder : {f} €, {p} points en moins', fine: 'Ne pas céder : {f} €, sans retrait de point',
    },
  },
  garer: {
    title: 'Arrêt et stationnement interdits', controls: {}, labels: { me: 'Maintenez et glissez', drag: 'Faites glisser la voiture bleue le long du trottoir' },
    read: { free: 'Stationnement permis', bay: 'Emplacement tracé : permis', gate: 'Entrée de garage : stationnement interdit', yellow: 'Ligne jaune discontinue : arrêt permis, stationnement interdit', before: '5 m avant un passage pour piétons : pas même un arrêt', cross: 'Sur le passage pour piétons : pas même un arrêt', hydrant: 'Devant une bouche d’incendie : pas même un arrêt', bus: 'Zigzag jaune d’un arrêt de bus : pas même un arrêt', corner: 'Au ras de l’intersection, vue masquée : stationnement dangereux', no: 'Panneau à croix rouge : pas même un arrêt', fine: 'Amende de {f} €, sans retrait de point', fine_p: 'Amende de {f} €, {p} points en moins' },
  },
  inser: {
    title: 'S’insérer sur l’autoroute', controls: { how: { label: 'Sur la voie d’insertion', options: { fast: 'Accélérer jusqu’à l’allure de la circulation', slow: 'Rester à 60' } } },
    labels: { me: 'Vous', mev: 'Vous {v}', other: '110' },
    read: { fast: 'Même vitesse : vous entrez dans l’espace derrière', slow: 'La circulation va 50 km/h plus vite : pas d’espace, arrêt en bout de voie', speed: 'Votre vitesse {v} km/h' },
  },
  ecart: {
    title: 'Deux secondes', controls: { speed: { label: 'Vitesse' }, gap: { label: 'Entre vous et la voiture devant', options: { 0: 'Moins d’un trait', 1: 'Un trait', 2: 'Deux traits' } } },
    labels: { me: 'Vous', A: 'Devant', g: '{m} m, {t} s' },
    read: { ok: '{t} s : suffisant. Minimum {need} m', short: '{t} s : trop près. Minimum {need} m' },
  },
  arreter: {
    title: 'La distance d’arrêt', controls: { speed: { label: 'Vitesse' }, road: { label: 'Chaussée', options: { dry: 'Sèche', wet: 'Mouillée' } }, react: { label: 'Réaction', options: { 1: '1 s', 2: '2 s' } } },
    labels: { x: 'il manque {m} m pour s’arrêter', me: 'Vous', D: '{m} m', drag: 'Faites glisser la voiture en panne', r: 'Réaction {m} m', k: 'Freinage {m} m' },
    read: { sum: 'Réaction {r} m + freinage {k} m = {all} m', ok: 'Arrêt à {left} m de l’obstacle', hit: 'Choc, encore à {hit} km/h' },
  },
  angle: {
    title: 'Les angles morts', controls: { who: { label: 'Vous conduisez', options: { car: 'Une voiture', lorry: 'Un poids lourd' } } },
    labels: { me: 'Vous', lorry: 'Poids lourd', moto: 'Moto', velo: 'Vélo', drag: 'Faites glisser le deux-roues' },
    read: { c_blind: 'Angle mort : dans aucun rétroviseur, il faut tourner la tête', c_mirror: 'Visible dans le rétroviseur', c_window: 'Visible directement', c_edge: 'Au bord du rétroviseur, il va disparaître', l_blind: 'Le conducteur ne le voit pas', l_mirror: 'Dans un rétroviseur, tout petit', l_window: 'Le conducteur le voit directement', l_edge: 'Au bord d’un rétroviseur, il va disparaître' },
  },
  feux: {
    title: 'Les feux la nuit', controls: { lamp: { label: 'Vos feux', options: { pos: 'Position', cro: 'Croisement', rou: 'Route' } }, who: { label: 'Le piéton', options: { dark: 'Vêtements sombres', vest: 'Gilet réfléchissant' } }, meet: { label: 'En face', options: { none: 'Personne', car: 'Une voiture' } } },
    labels: { me: 'Vous', p: '{m} m', n: '{m} m', drag: 'Faites glisser le piéton' },
    read: { lamp_pos: 'Les feux de position n’éclairent pas la route, ils vous signalent', lamp_cro: 'Croisement : éclairent au moins 30 m', lamp_rou: 'Route : éclairent au moins 100 m', glare: 'Vous éblouissez en face : feux de croisement', p_none: 'Le piéton est invisible', p_lit: 'Le piéton est éclairé', p_dark: 'Le piéton est encore hors de portée', p_vest: 'Les bandes réfléchissantes brillent de loin' },
  },
  panne: {
    title: 'En panne', controls: { place: { label: 'En panne sur', options: { autoroute: 'Autoroute', route: 'Route hors agglomération' } } },
    labels: { me: 'Vous', pass: 'Passager', phone: 'Borne d’appel', arrow: 'Flèche vers la borne la plus proche', tri: 'Triangle', back: '{m} m' },
    read: {
      a_pull: 'S’arrêter tout à droite de la bande d’arrêt d’urgence', a_hazard: 'À l’arrêt, feux de détresse allumés', a_vest: 'Enfiler le gilet avant de sortir', a_out: 'Tout le monde sort à droite, loin des voitures', a_over: 'Passer derrière la glissière', a_walk: 'Marcher derrière la glissière jusqu’à la borne d’appel d’urgence, une tous les 2 km', a_call: 'La borne appelle les secours, qui savent où vous êtes', a_no: 'Sur la bande d’arrêt d’urgence, pas de triangle à poser',
      r_pull: 'S’arrêter le plus à droite possible', r_hazard: 'À l’arrêt, feux de détresse allumés', r_vest: 'Enfiler le gilet avant de sortir', r_out: 'Tout le monde sort à droite', r_carry: 'Aller poser le triangle, déjà {m} m', r_place: 'Le poser à {b} m au moins derrière la voiture', r_away: 'Attendre hors de la chaussée', r_why: 'La voiture gêne la circulation : triangle obligatoire, sauf si le poser vous met en danger',
    },
  },
};
