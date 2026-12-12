export type PronounKey = 'je' | 'tu' | 'il' | 'nous' | 'vous' | 'ils';

export interface PronounInfo {
  key: PronounKey;
  label: string;
  elidedLabel?: string;
  ending: string;
  romanianPronoun: string;
}

export const PRONOUNS: PronounInfo[] = [
  { key: 'je', label: 'je', elidedLabel: "j'", ending: 'ai', romanianPronoun: 'eu' },
  { key: 'tu', label: 'tu', ending: 'as', romanianPronoun: 'tu' },
  { key: 'il', label: 'il / elle / on', ending: 'a', romanianPronoun: 'el / ea / noi' },
  { key: 'nous', label: 'nous', ending: 'ons', romanianPronoun: 'noi' },
  { key: 'vous', label: 'vous', ending: 'ez', romanianPronoun: 'voi / dvs.' },
  { key: 'ils', label: 'ils / elles', ending: 'ont', romanianPronoun: 'ei / ele' },
];

export interface VerbModel {
  id: string;
  infinitive: string;
  meaningRo: string;
  category: 'regulat' | 'neregulat';
  groupNoteRo: string;
  stem: string;
  startsWithVowel?: boolean;
  exampleFr: string;
  exampleRo: string;
}

export const VERB_MODELS: VerbModel[] = [
  {
    id: 'planter',
    infinitive: 'planter',
    meaningRo: 'a planta',
    category: 'regulat',
    groupNoteRo: 'Verb de grupa I (-er): radicalul este chiar infinitivul.',
    stem: 'planter',
    exampleFr: 'Demain, nous planterons des arbres dans la cour.',
    exampleRo: 'Mâine, noi vom planta copaci în curte.',
  },
  {
    id: 'recycler',
    infinitive: 'recycler',
    meaningRo: 'a recicla',
    category: 'regulat',
    groupNoteRo: 'Verb de grupa I (-er): păstrează infinitivul întreg ca radical.',
    stem: 'recycler',
    exampleFr: 'Tu recycleras les bouteilles en plastique.',
    exampleRo: 'Tu vei recicla sticlele de plastic.',
  },
  {
    id: 'finir',
    infinitive: 'finir',
    meaningRo: 'a termina',
    category: 'regulat',
    groupNoteRo: 'Verb de grupa a II-a (-ir): radicalul este chiar infinitivul.',
    stem: 'finir',
    exampleFr: 'Vous finirez le projet écologique vendredi.',
    exampleRo: 'Voi veți termina proiectul ecologic vineri.',
  },
  {
    id: 'prendre',
    infinitive: 'prendre',
    meaningRo: 'a lua',
    category: 'regulat',
    groupNoteRo: 'Verb terminat în -re: dispare „-e” final înainte de terminații.',
    stem: 'prendr',
    exampleFr: 'Je prendrai le vélo pour aller au collège.',
    exampleRo: 'Eu voi lua bicicleta ca să merg la școală.',
  },
  {
    id: 'etre',
    infinitive: 'être',
    meaningRo: 'a fi',
    category: 'neregulat',
    groupNoteRo: 'Verb neregulat esențial: radical special „ser-”.',
    stem: 'ser',
    exampleFr: 'Nous serons des citoyens responsables.',
    exampleRo: 'Noi vom fi cetățeni responsabili.',
  },
  {
    id: 'avoir',
    infinitive: 'avoir',
    meaningRo: 'a avea',
    category: 'neregulat',
    groupNoteRo: 'Verb neregulat esențial: radical special „aur-” (cu j’ la pers. I).',
    stem: 'aur',
    startsWithVowel: true,
    exampleFr: "J'aurai un jardin scolaire avec mes amis.",
    exampleRo: 'Eu voi avea o grădină școlară cu prietenii mei.',
  },
  {
    id: 'aller',
    infinitive: 'aller',
    meaningRo: 'a merge',
    category: 'neregulat',
    groupNoteRo: 'Verb neregulat esențial: radical special „ir-” (cu j’ la pers. I).',
    stem: 'ir',
    startsWithVowel: true,
    exampleFr: 'Ils iront nettoyer le parc samedi matin.',
    exampleRo: 'Ei vor merge să curețe parcul sâmbătă dimineața.',
  },
  {
    id: 'faire',
    infinitive: 'faire',
    meaningRo: 'a face',
    category: 'neregulat',
    groupNoteRo: 'Verb neregulat esențial: radical special „fer-”.',
    stem: 'fer',
    exampleFr: 'Elle fera une affiche sur le recyclage.',
    exampleRo: 'Ea va face un afiș despre reciclare.',
  },
  {
    id: 'pouvoir',
    infinitive: 'pouvoir',
    meaningRo: 'a putea',
    category: 'neregulat',
    groupNoteRo: 'Verb neregulat esențial: radical cu dublu r „pourr-”.',
    stem: 'pourr',
    exampleFr: 'On pourra économiser beaucoup d’eau.',
    exampleRo: 'Vom putea economisi multă apă.',
  },
];

export const CURRICULUM_ITEMS: string[] = [
  '2.3. Exprimarea intențiilor, a planurilor de viitor și a angajamentelor personale în contexte familiare (proiecte ecologice școlare).',
  '3.2. Extragerea informațiilor esențiale din mesaje scurte referitoare la protejarea mediului și acțiuni civice ale adolescenților.',
  '4.1. Redactarea unor enunțuri simple despre activități viitoare folosind corect radicalul și terminațiile timpului Le Futur Simple.',
];

export interface Ex1Item {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  infinitive: string;
  options: [string, string, string];
  correctAnswer: string;
  stemPart: string;
  endingPart: string;
  explanationRo: string;
  translationRo: string;
}

export const EX1_ITEMS: Ex1Item[] = [
  {
    id: 'ex1-1',
    sentenceBefore: 'Demain, nous ',
    sentenceAfter: ' des fleurs devant le collège.',
    infinitive: 'planter',
    options: ['planterons', 'planterez', 'plantons'],
    correctAnswer: 'planterons',
    stemPart: 'planter',
    endingPart: 'ons',
    explanationRo: 'Cu pronumele „nous”, terminația la futur simple este întotdeauna „-ons” adăugată la infinitivul „planter”.',
    translationRo: 'Mâine, noi vom planta flori în fața școlii.',
  },
  {
    id: 'ex1-2',
    sentenceBefore: 'Samedi prochain, tu ',
    sentenceAfter: ' au parc à pied.',
    infinitive: 'aller',
    options: ['alleras', 'iras', 'vas'],
    correctAnswer: 'iras',
    stemPart: 'ir',
    endingPart: 'as',
    explanationRo: 'Verbul „aller” este neregulat la futur simple: radicalul este „ir-”, iar la „tu” primește terminația „-as”.',
    translationRo: 'Sâmbăta viitoare, tu vei merge în parc pe jos.',
  },
  {
    id: 'ex1-3',
    sentenceBefore: 'Les élèves ',
    sentenceAfter: ' les déchets dans les poubelles de tri.',
    infinitive: 'trier',
    options: ['trieront', 'trierons', 'trient'],
    correctAnswer: 'trieront',
    stemPart: 'trier',
    endingPart: 'ont',
    explanationRo: '„Les élèves” = „ils/elles”, deci adăugăm terminația „-ont” la infinitivul „trier”.',
    translationRo: 'Elevii vor sorta deșeurile în coșurile de colectare selectivă.',
  },
  {
    id: 'ex1-4',
    sentenceBefore: 'Dans dix ans, notre ville ',
    sentenceAfter: ' plus verte et plus propre.',
    infinitive: 'être',
    options: ['êtra', 'sera', 'seras'],
    correctAnswer: 'sera',
    stemPart: 'ser',
    endingPart: 'a',
    explanationRo: 'Verbul „être” are radicalul neregulat „ser-”. Pentru „notre ville” (= elle), terminația este „-a”.',
    translationRo: 'Peste zece ani, orașul nostru va fi mai verde și mai curat.',
  },
  {
    id: 'ex1-5',
    sentenceBefore: 'Vous ',
    sentenceAfter: ' une campagne pour économiser l’électricité.',
    infinitive: 'faire',
    options: ['fairez', 'ferez', 'faites'],
    correctAnswer: 'ferez',
    stemPart: 'fer',
    endingPart: 'ez',
    explanationRo: 'Verbul „faire” are radicalul neregulat „fer-”, iar cu „vous” primește terminația „-ez”.',
    translationRo: 'Voi veți face o campanie pentru a economisi electricitatea.',
  },
  {
    id: 'ex1-6',
    sentenceBefore: "L'année prochaine, j'",
    sentenceAfter: ' mon propre sac en tissu.',
    infinitive: 'avoir',
    options: ['avoirai', 'aurai', 'auras'],
    correctAnswer: 'aurai',
    stemPart: 'aur',
    endingPart: 'ai',
    explanationRo: 'Verbul „avoir” folosește radicalul „aur-”, iar la persoana I singular (j’) terminația este „-ai”.',
    translationRo: 'Anul viitor, eu voi avea propria mea sacoșă din pânză.',
  },
];

export interface Ex2Item {
  id: string;
  sentenceBefore: string;
  infinitive: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  stemHint: string;
  endingHint: string;
  explanationRo: string;
}

export const EX2_ITEMS: Ex2Item[] = [
  {
    id: 'ex2-1',
    sentenceBefore: 'Demain matin, je',
    infinitive: 'fermer',
    sentenceAfter: 'le robinet pendant que je me brosse les dents.',
    acceptedAnswers: ['fermerai'],
    stemHint: 'fermer-',
    endingHint: '-ai (pentru „je”)',
    explanationRo: 'Verb regulat în -er: radicalul „fermer” + terminația „-ai” → fermerai.',
  },
  {
    id: 'ex2-2',
    sentenceBefore: 'Tu',
    infinitive: 'protéger',
    sentenceAfter: 'la nature avec tes camarades de classe.',
    acceptedAnswers: ['protégeras', 'protegeras'],
    stemHint: 'protéger-',
    endingHint: '-as (pentru „tu”)',
    explanationRo: 'Verb regulat în -er: infinitivul „protéger” + „-as” → protégeras.',
  },
  {
    id: 'ex2-3',
    sentenceBefore: 'À la fin du mois, notre équipe',
    infinitive: 'finir',
    sentenceAfter: 'le projet « École Verte ».',
    acceptedAnswers: ['finira'],
    stemHint: 'finir-',
    endingHint: '-a (pentru „notre équipe” = elle)',
    explanationRo: 'Verb regulat în -ir: infinitivul „finir” + „-a” → finira.',
  },
  {
    id: 'ex2-4',
    sentenceBefore: 'Nous',
    infinitive: 'prendre',
    sentenceAfter: 'les transports en commun pour aller au musée.',
    acceptedAnswers: ['prendrons'],
    stemHint: 'prendr- (dispare „-e”)',
    endingHint: '-ons (pentru „nous”)',
    explanationRo: 'La verbele terminate în -re, dispare „e” final: „prendr-” + „-ons” → prendrons.',
  },
  {
    id: 'ex2-5',
    sentenceBefore: 'Grâce au recyclage, nous',
    infinitive: 'pouvoir',
    sentenceAfter: 'réduire la quantité de plastique.',
    acceptedAnswers: ['pourrons'],
    stemHint: 'pourr- (dublu r)',
    endingHint: '-ons (pentru „nous”)',
    explanationRo: 'Verbul „pouvoir” are radical neregulat cu doi „r”: „pourr-” + „-ons” → pourrons.',
  },
  {
    id: 'ex2-6',
    sentenceBefore: 'Vous',
    infinitive: 'être',
    sentenceAfter: 'très fiers de votre jardin écologique.',
    acceptedAnswers: ['serez'],
    stemHint: 'ser-',
    endingHint: '-ez (pentru „vous”)',
    explanationRo: 'Verbul „être” are radicalul „ser-” + „-ez” → serez.',
  },
  {
    id: 'ex2-7',
    sentenceBefore: 'Les adolescents',
    infinitive: 'faire',
    sentenceAfter: 'du bénévolat pour nettoyer la forêt.',
    acceptedAnswers: ['feront'],
    stemHint: 'fer-',
    endingHint: '-ont (pentru „les adolescents” = ils)',
    explanationRo: 'Verbul „faire” are radicalul „fer-” + „-ont” → feront.',
  },
  {
    id: 'ex2-8',
    sentenceBefore: 'Pendant les vacances, ils',
    infinitive: 'aller',
    sentenceAfter: 'dans un camp écologique à la montagne.',
    acceptedAnswers: ['iront'],
    stemHint: 'ir-',
    endingHint: '-ont (pentru „ils”)',
    explanationRo: 'Verbul „aller” are radicalul „ir-” + „-ont” → iront.',
  },
];

export interface Ex3Item {
  id: string;
  presentSentence: string;
  presentVerb: string;
  futureBefore: string;
  futureAfter: string;
  infinitive: string;
  acceptedAnswers: string[];
  hintRo: string;
  explanationRo: string;
}

export const EX3_ITEMS: Ex3Item[] = [
  {
    id: 'ex3-1',
    presentSentence: "Aujourd'hui, je recycle le papier et le carton.",
    presentVerb: 'recycle',
    futureBefore: 'Demain, je',
    futureAfter: 'le papier et le carton.',
    infinitive: 'recycler',
    acceptedAnswers: ['recyclerai'],
    hintRo: 'Infinitivul este „recycler” + terminația pentru „je”.',
    explanationRo: '„je recycle” (prezent) → „je recyclerai” (futur simple).',
  },
  {
    id: 'ex3-2',
    presentSentence: 'Maintenant, nous choisissons des produits locaux.',
    presentVerb: 'choisissons',
    futureBefore: 'À l’avenir, nous',
    futureAfter: 'des produits locaux.',
    infinitive: 'choisir',
    acceptedAnswers: ['choisirons'],
    hintRo: 'Infinitivul este „choisir” + terminația pentru „nous”.',
    explanationRo: '„nous choisissons” (prezent) → „nous choisirons” (futur simple).',
  },
  {
    id: 'ex3-3',
    presentSentence: 'Cette semaine, tu fais des économies d’énergie.',
    presentVerb: 'fais',
    futureBefore: 'La semaine prochaine, tu',
    futureAfter: 'des économies d’énergie.',
    infinitive: 'faire',
    acceptedAnswers: ['feras'],
    hintRo: 'Radical neregulat „fer-” + terminația pentru „tu”.',
    explanationRo: '„tu fais” (prezent) → „tu feras” (futur simple).',
  },
  {
    id: 'ex3-4',
    presentSentence: 'Aujourd’hui, elle a une gourde réutilisable.',
    presentVerb: 'a',
    futureBefore: 'Bientôt, elle',
    futureAfter: 'une gourde réutilisable.',
    infinitive: 'avoir',
    acceptedAnswers: ['aura'],
    hintRo: 'Radical neregulat „aur-” + terminația pentru „elle”.',
    explanationRo: '„elle a” (prezent) → „elle aura” (futur simple).',
  },
  {
    id: 'ex3-5',
    presentSentence: 'En ce moment, vous venez à l’école à vélo.',
    presentVerb: 'venez',
    futureBefore: 'Au printemps, vous',
    futureAfter: 'à l’école à vélo.',
    infinitive: 'venir',
    acceptedAnswers: ['viendrez'],
    hintRo: 'Verbul „venir” are radicalul neregulat „viendr-” + „-ez”.',
    explanationRo: '„vous venez” (prezent) → „vous viendrez” (futur simple).',
  },
];

export interface EcoPrompt {
  id: 'school' | 'city' | 'planet';
  titleRo: string;
  starterFr: string;
  placeholderFr: string;
  exampleFr: string;
}

export const ECO_PROMPTS: EcoPrompt[] = [
  {
    id: 'school',
    titleRo: '1. Pentru școala mea (Pour mon collège)',
    starterFr: 'Pour mon collège, je / nous ...',
    placeholderFr: 'Ex.: Pour mon collège, nous planterons des arbres et nous trierons le papier.',
    exampleFr: 'Pour mon collège, nous créerons un club écologique et nous recyclerons les bouteilles.',
  },
  {
    id: 'city',
    titleRo: '2. Pentru orașul meu (Pour ma ville)',
    starterFr: 'Pour ma ville, les jeunes / nous ...',
    placeholderFr: 'Ex.: Pour ma ville, nous irons au parc pour ramasser les déchets.',
    exampleFr: 'Pour ma ville, nous utiliserons le vélo et nous protégerons les espaces verts.',
  },
  {
    id: 'planet',
    titleRo: '3. Promisiunea mea pentru planetă (Ma promesse verte)',
    starterFr: 'À l’avenir, je ...',
    placeholderFr: 'Ex.: À l’avenir, je ferai attention à l’eau et je serai plus responsable.',
    exampleFr: 'À l’avenir, j’économiserai l’électricité et je prendrai ma gourde chaque jour.',
  },
];

export const ECO_WORD_BANK: { fr: string; ro: string }[] = [
  { fr: 'planterai / planterons', ro: 'voi / vom planta' },
  { fr: 'recyclerai / recyclerons', ro: 'voi / vom recicla' },
  { fr: 'protégerai / protégerons', ro: 'voi / vom proteja' },
  { fr: 'économiserai l’eau', ro: 'voi economisi apa' },
  { fr: 'utiliserai le vélo', ro: 'voi folosi bicicleta' },
  { fr: 'ferai / ferons un projet', ro: 'voi / vom face un proiect' },
  { fr: 'serai / serons responsables', ro: 'voi fi / vom fi responsabili' },
  { fr: 'irai / irons nettoyer le parc', ro: 'voi / vom merge să curățăm parcul' },
];

export interface ReflectionCriterion {
  id: string;
  statementRo: string;
  detailRo: string;
}

export const REFLECTION_CRITERIA: ReflectionCriterion[] = [
  {
    id: 'stem',
    statementRo: 'Identific corect radicalul (regulat sau neregulat) la Le Futur Simple.',
    detailRo: 'Ex.: infinitivul întreg (planter-), fără -e (prendr-) sau radical special (ser-, aur-, ir-, fer-).',
  },
  {
    id: 'endings',
    statementRo: 'Aplic corect cele 6 terminații în funcție de subiect.',
    detailRo: '-ai, -as, -a, -ons, -ez, -ont (la fel pentru toate verbele!).',
  },
  {
    id: 'irregulars',
    statementRo: 'Folosesc cu încredere verbele neregulate esențiale.',
    detailRo: 'être (ser-), avoir (aur-), aller (ir-), faire (fer-), pouvoir (pourr-).',
  },
  {
    id: 'eco-writing',
    statementRo: 'Pot redacta promisiuni și planuri ecologice în limba franceză.',
    detailRo: 'Folosind vocabularul din unitatea „Des ados engagés”.',
  },
];

export type ConfidenceLevel = 'needs-practice' | 'with-support' | 'mastered' | '';

export const CONFIDENCE_OPTIONS: {
  value: Exclude<ConfidenceLevel, ''>;
  labelRo: string;
  shortLabel: string;
}[] = [
  {
    value: 'needs-practice',
    labelRo: 'Mai am nevoie de exercițiu',
    shortLabel: 'În lucru',
  },
  {
    value: 'with-support',
    labelRo: 'Mă descurc cu sprijin',
    shortLabel: 'Cu sprijin',
  },
  {
    value: 'mastered',
    labelRo: 'Stăpânesc bine',
    shortLabel: 'Stăpânesc',
  },
];

export const FRENCH_ACCENTS = ['é', 'è', 'ê', 'à', 'ç', 'ù', 'î', 'ô', '’'];
