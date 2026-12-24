export default {
  title: 'Signs', desc: '222 French road signs: how to read the shapes, twenty pairs that look alike, and where each sign starts and stops applying, in English and French.',
  intro: 'Read a sign in this order: shape, colour, picture.',
  readName: 'Shape and colour', read: [
    ['A14', 'Triangle pointing up', 'Danger ahead. Outside town it stands about 150 m before the danger, in town less than 50 m. {c3-shape-danger c3-dist-out c3-dist-in}'],
    ['AB3a', 'Triangle pointing down', 'Give way. Among the large signs, only this one points down. {R415-7}'],
    ['AB4', 'Octagon', 'Stop fully before you go. When snow hides the word, the shape still tells you. {R415-6}'],
    ['AB6', 'Yellow diamond', 'You go first at every junction on this road. {c3-ab2-ab6}'],
    ['B14', 'Circle with a red edge', 'You may not do this, or may not go over this figure. On a blue ground :B6a1: :B6d:, it is about parking. {c3-shape-round c3-b6a1-b6d}'],
    ['B21a1', 'Blue circle', 'You must do this. {c3-shape-round}'],
    ['B31', 'White with a black bar', 'The ban before it ends here. {c3-shape-end-ban}'],
    ['C20a', 'Blue square', 'It tells you what is here. {c3-shape-round}'],
    ['AK5', 'Yellow background', 'Roadworks or an accident, always temporary. The old signs that contradict it should be covered up. If they are not, driving schools teach you to follow the yellow one. {c3-shape-temp c3-temp-first}']],
  colourName: 'Background colours of direction signs', colours: [['#0b4ea2', '#fff', 'Blue', 'By motorway'], ['#0b6b40', '#fff', 'Green', 'Main roads between large towns'], ['#fff', '#15191c', 'White', 'Places nearby'], ['#f2b400', '#15191c', 'Yellow', 'Temporary diversion']], colourSrc: '{c3-dir-color}',
  orderName: 'When signs, lights and police disagree', order: ['Police officers and gendarmes directing traffic at a junction override everything. {c3-prec-agent}', 'Traffic lights override the signs about giving way and priority. They do not override speed limits or turning bans. {c3-prec-light}', 'Signs, lights and road markings override general rules such as priority to the right. {c3-prec-sign-rule}', 'You obey both signs and road markings. “Signs beat markings” is a driving-school saying, and the law contains no such sentence. {c3-prec-sign-line}'],
  pairName: 'Twenty pairs that look alike', allName: 'All the signs', byShape: 'Shape', byCat: 'Category', any: 'All', find: 'Find a sign: name, colour or number', hintFind: 'blue background', count: '{n} signs', none: 'No such sign.',
  from: 'Starts', to: 'Ends', rule: 'What to do', near: 'Looks like', isNew: 'Added to the regulations only on {d}. Most likely not in the exam yet.', close: 'Close', hint: 'Choose a sign to see where it starts and stops applying.',
};
