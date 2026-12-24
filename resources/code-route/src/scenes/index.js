// Order on the table = order of the lessons.
import prio from './prio.js';
import gauche from './gauche.js';
import rond from './rond.js';
import agent from './agent.js';
import zone from './zone.js';
import pieton from './pieton.js';
import garer from './garer.js';
import doubler from './doubler.js';
import inser from './inser.js';
import ecart from './ecart.js';
import arreter from './arreter.js';
import angle from './angle.js';
import feux from './feux.js';
import panne from './panne.js';
const LIST = { prio, gauche, rond, agent, zone, pieton, garer, doubler, inser, ecart, arreter, angle, feux, panne };
export const SCENES = Object.fromEntries(Object.entries(LIST).map(([id, make], order) => [id, { order, make }]));
