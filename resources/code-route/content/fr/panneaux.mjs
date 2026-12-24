export default {
  title: 'Panneaux', desc: '222 panneaux français : lire leur forme, distinguer vingt paires qui se ressemblent, savoir où chacun commence et cesse de s’appliquer.',
  intro: 'Lisez un panneau dans cet ordre : forme, couleur, dessin.',
  readName: 'Forme et couleur', read: [
    ['A14', 'Triangle, pointe en haut', 'Danger devant. Il est placé environ 150 m avant hors agglomération, moins de 50 m avant en agglomération.{c3-shape-danger c3-dist-out c3-dist-in}'],
    ['AB3a', 'Triangle, pointe en bas', 'Céder le passage. Parmi les grands panneaux, c’est le seul dont la pointe est en bas.{R415-7}'],
    ['AB4', 'Octogone', 'S’arrêter, céder le passage, puis repartir. Sa forme se reconnaît même sous la neige.{R415-6}'],
    ['AB6', 'Losange jaune', 'Vous passez le premier à toutes les intersections de cette route.{c3-ab2-ab6}'],
    ['B14', 'Rond bordé de rouge', 'Interdiction, ou valeur à ne pas dépasser. Sur fond bleu :B6a1: :B6d:, il concerne le stationnement.{c3-shape-round c3-b6a1-b6d}'],
    ['B21a1', 'Rond bleu', 'Obligation.{c3-shape-round}'],
    ['B31', 'Rond blanc à barre noire', 'Fin de l’interdiction annoncée avant.{c3-shape-end-ban}'],
    ['C20a', 'Carré bleu', 'Il indique ce qui se trouve ici.{c3-shape-round}'],
    ['AK5', 'Fond jaune', 'Chantier ou accident, toujours temporaire. Un panneau permanent qui le contredit devrait être masqué ; s’il ne l’est pas, les auto-écoles enseignent de suivre le jaune.{c3-shape-temp c3-temp-first}']],
  colourName: 'Le fond des panneaux de direction', colours: [['#0b4ea2', '#fff', 'Bleu', 'Par l’autoroute'], ['#0b6b40', '#fff', 'Vert', 'Grands axes entre grandes villes'], ['#fff', '#15191c', 'Blanc', 'Lieux proches'], ['#f2b400', '#15191c', 'Jaune', 'Itinéraire temporaire']], colourSrc: '{c3-dir-color}',
  orderName: 'Agent, feux et panneaux qui se contredisent', order: ['Le policier ou le gendarme qui règle la circulation l’emporte sur tout.{c3-prec-agent}', 'Les feux l’emportent sur les panneaux de priorité, pas sur une limitation de vitesse ni sur une interdiction de tourner.{c3-prec-light}', 'Panneaux, feux et marquages l’emportent sur les règles générales, comme la priorité à droite.{c3-prec-sign-rule}', 'Il faut respecter à la fois le panneau et le marquage au sol. « Le panneau l’emporte sur la ligne » est une formule d’auto-école, aucun texte ne le dit.{c3-prec-sign-line}'],
  pairName: 'Vingt paires à ne pas confondre', allName: 'Tous les panneaux', byShape: 'Forme', byCat: 'Catégorie', any: 'Tous', find: 'Chercher : nom, couleur ou numéro', hintFind: 'fond bleu', count: 'Panneaux : {n}', none: 'Aucun panneau de ce nom.',
  from: 'Commence', to: 'Se termine', rule: 'Conduite à tenir', near: 'À ne pas confondre avec', isNew: 'Dans la réglementation depuis le {d}. Il est probablement encore absent des questions.', close: 'Fermer', hint: 'Touchez un panneau pour voir où il commence et où il cesse de s’appliquer.',
};
