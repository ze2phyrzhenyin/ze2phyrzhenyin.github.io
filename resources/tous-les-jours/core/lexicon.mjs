// 各课共用的词表与意图。课程可以追加自己的概念，也可以给同名概念补充写法。

/** @type {Record<string, readonly string[]>} */
export const LEXICON = {
  greet: ['bonjour', 'bonsoir', 'salut', 'coucou', 'bonjour (madame|monsieur)', 'bonsoir (madame|monsieur)'],
  please: ['s’il vous plaît', 's’il te plaît', 'svp', 'stp'],
  thanks: ['merci', 'merci (beaucoup|bien)', 'je (te|vous) remercie'],
  bye: ['au revoir', 'à tout à l’heure', 'à plus tard', 'à bientôt', 'à demain', 'à jeudi', 'bonne (journée|soirée)', 'bon après-midi', 'à tout de suite', 'à toute'],
  yes: ['oui', 'ouais', 'ok', 'okay', 'd’accord', 'd’acc', 'dac', 'ça marche', 'ça roule', 'parfait', 'super', 'entendu', 'c’est noté', 'je note',
    'ça me va', 'ça (me|nous) convient', 'pas de (problème|souci)', 'aucun (problème|souci)', 'y a pas de souci', 'pas grave', 'c’est pas grave', 'ce n’est pas grave',
    'bien sûr', 'volontiers', 'avec plaisir', 'voilà', 'tout à fait', 'exactement', 'exact', 'très bien', 'c’est bon', 'bonne idée', 'génial',
    'je veux bien', 'oui oui', 'carrément', 'ça va', 'impeccable'],
  want: ['(je voudrais|j’aimerais|je veux|je vais prendre|je prendrais|je vais plutôt prendre|donnez-moi|mettez-moi|il me faudrait|il me faut)', 'je vais essayer'],
  thatsit: ['c’est ça', 'c’est bien ça', 'c’est exact'],
  no: ['non', 'nan', 'non merci', 'pas exactement', 'pas du tout', 'surtout pas'],
  neg: ['pas', 'jamais', 'aucun', 'aucune'],
  instead: ['au lieu de', 'au lieu du', 'à la place de', 'à la place du', 'plutôt que', 'et non', 'et pas', 'mais pas'],
  but: ['mais', 'par contre', 'sinon'],
  sorry: ['pardon', 'désolé', 'désolée', 'je suis désolé', 'je suis désolée', 'excuse-moi', 'excusez-moi', 'excuse moi', 'je m’excuse', 'navré', 'navrée', 'toutes mes excuses'],
  again: ['(vous pouvez|tu peux|vous pourriez|tu pourrais) (répéter|redire)', '(pouvez vous|peux tu|pourriez vous|pourrais tu) (répéter|redire)',
    'répétez', 'répète', 'plus lentement', 'moins vite', 'j’ai pas (compris|entendu|suivi)', 'je n’ai pas (compris|entendu|suivi)',
    'j’ai pas (bien|tout) (compris|entendu|suivi)', 'je n’ai pas (bien|tout) (compris|entendu|suivi)', 'pas compris', 'c’est-à-dire', 'comment ça', 'je (ne comprends|comprends) pas'],
  meant: ['tu veux dire', 'vous voulez dire', 'tu as (bien dit|dit)', 't’as (bien dit|dit)', 'vous avez (bien dit|dit)', 'tu parles de', 'tu parles du', 'vous parlez de', 'vous parlez du', 'tu dis', 'si j’ai bien compris'],
  dontknow: ['je sais pas', 'je ne sais pas', 'je sais pas encore', 'je ne sais pas encore', 'aucune idée', 'j’hésite', 'je suis pas sûr', 'je ne suis pas sûr', 'je suis pas sûre', 'je ne suis pas sûre'],
  offtopic: ['(je n’ai|j’ai) pas (envie|trop envie|très envie) d’en parler', '(je n’ai|j’ai) pas envie de parler de ça', '(je ne veux|je veux) pas (en parler|parler de ça)',
    'je préfère (ne pas|pas) en parler', 'on (parle|peut parler) d’autre chose', '(parlons|on change) (d’autre chose|de sujet)', 'pas envie d’en parler',
    'je n’ai pas envie de parler de ça aujourd’hui', 'changeons de sujet', 'je voudrais parler d’autre chose', 'je préfère parler d’autre chose', 'on peut changer de sujet'],
};

/** @type {Record<string, import('./intent.mjs').IntentRule>} */
export const INTENTS = {
  again: { any: ['again'], open: true },
  'just-pardon': { all: ['sorry', 'q'], open: true },
  yes: { all: ['yes'], none: ['no', 'neg', 'instead', 'q'] },
  no: { any: ['no', 'neg'], none: ['yes'], neg: true },
  thanks: { any: ['thanks'], none: ['no', 'q'] },
  offtopic: { any: ['offtopic'], open: true },
  dontknow: { any: ['dontknow'], open: true },
};

/**
 * 合并共用词表与课程词表。
 * @param {Record<string, readonly string[]>} extra
 * @returns {Record<string, readonly string[]>}
 */
export function mergeLexicon(extra = {}) {
  const out = { ...LEXICON };
  for (const [concept, forms] of Object.entries(extra)) out[concept] = [...(out[concept] ?? []), ...forms];
  return out;
}
