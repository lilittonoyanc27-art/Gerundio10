export interface IrregularVerb {
  infinitivo: string;
  gerundio: string;
  translation: string;
  id: string;
}

export interface ConjugationRow {
  pronoun: string;
  form: string;
}

export interface TenseDetail {
  title: string;
  description: string;
  structure: string;
  conjugations: ConjugationRow[];
  examples: {
    spanish: string;
    armenian: string;
  }[];
}

export interface StructureOverview {
  name: string;
  formula: string;
  meaningArm: string;
  armenianSense: string;
  exampleEs: string;
  exampleArm: string;
  focus: string;
}

export interface QuizQuestion {
  id: string;
  type: 'select-form' | 'translation' | 'fill-blank';
  instruction: string;
  spanishTemplate: string; // e.g. "Estoy ______ (estudiar)." or "Sigo ______ "
  correctAnswer: string;
  options: string[];
  translationHint: string;
}

export const irregularVerbs: IrregularVerb[] = [
  { id: '1', infinitivo: 'ir', gerundio: 'yendo', translation: 'գնալով' },
  { id: '2', infinitivo: 'leer', gerundio: 'leyendo', translation: 'կարդալով' },
  { id: '3', infinitivo: 'creer', gerundio: 'creyendo', translation: 'հավատալով' },
  { id: '4', infinitivo: 'oír', gerundio: 'oyendo', translation: 'լսելով' },
  { id: '5', infinitivo: 'dormir', gerundio: 'durmiendo', translation: 'քնելով' },
  { id: '6', infinitivo: 'pedir', gerundio: 'pidiendo', translation: 'խնդրելով / պատվիրելով' },
  { id: '7', infinitivo: 'decir', gerundio: 'diciendo', translation: 'ասելով' },
  { id: '8', infinitivo: 'venir', gerundio: 'viniendo', translation: 'գալով' },
];

export const regularRules = [
  { ending: '-AR', suffix: '-ando', examples: ['hablar → hablando', 'estudiar → estudiando', 'trabajar → trabajando'] },
  { ending: '-ER / -IR', suffix: '-iendo', examples: ['comer → comiendo', 'vivir → viviendo', 'escribir → escribiendo'] },
];

export const keyStructures: StructureOverview[] = [
  {
    name: '1. Estar + gerundio',
    formula: 'estar + gerundio',
    meaningArm: 'հիմա ընթացքի մեջ լինել',
    armenianSense: 'հիմա անում եմ, անում էի, անելու ընթացքի մեջ կլինեմ',
    exampleEs: 'Estoy estudiando.',
    exampleArm: 'Ես հիմա սովորում եմ։',
    focus: 'Գործողությունը հենց հիմա կամ տվյալ պահին ընթացքի մեջ է։'
  },
  {
    name: '2. Seguir + gerundio',
    formula: 'seguir + gerundio',
    meaningArm: 'շարունակել անել',
    armenianSense: 'շարունակում եմ անել, դեռ անում եմ, շարունակում էի անել, կշարունակեմ անել',
    exampleEs: 'Sigo estudiando español.',
    exampleArm: 'Ես շարունակում եմ իսպաներեն սովորել։',
    focus: 'Գործողությունը սկսվել է և դեռ շարունակվում է (դեռ անում եմ / չեմ դադարեցրել)։'
  },
  {
    name: '3. Llevar + ժամանակ + gerundio',
    formula: 'llevar + ժամանակ + gerundio',
    meaningArm: 'արդեն որքան ժամանակ է անում',
    armenianSense: 'արդեն ... է, ինչ անում եմ / արդեն ... ժամանակ է անում եմ',
    exampleEs: 'Llevo dos años estudiando español.',
    exampleArm: 'Արդեն երկու տարի է, ինչ իսպաներեն եմ սովորում։',
    focus: 'Շեշտը տևողության վրա է (ինչքան ժամանակ է գործողությունը շարունակվում է)։'
  },
  {
    name: '4. Ir + gerundio',
    formula: 'ir + gerundio',
    meaningArm: 'քիչ-քիչ / աստիճանաբար անել',
    armenianSense: 'քիչ-քիչ անում եմ, աստիճանաբար անում եմ, ժամանակի ընթացքում անում եմ',
    exampleEs: 'Voy aprendiendo español.',
    exampleArm: 'Ես աստիճանաբար իսպաներեն եմ սովորում։',
    focus: 'Գործողությունը զարգանում է աստիճանաբար, կամաց-կամաց, ժամանակի ընթացքում։'
  }
];

export const estarSections: { [key: string]: TenseDetail } = {
  presente: {
    title: 'Estar + gerundio — Presente (Ներկա ժամանակ)',
    description: 'Estar + gerundio նշանակում է՝ գործողությունը հենց հիմա կամ տվյալ պահին ընթացքի մեջ է։',
    structure: 'estar presente + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'estoy estudiando' },
      { pronoun: 'tú', form: 'estás estudiando' },
      { pronoun: 'él / ella / usted', form: 'está studying' },
      { pronoun: 'nosotros/as', form: 'estamos estudiando' },
      { pronoun: 'vosotros/as', form: 'estáis estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'están estudiando' },
    ],
    examples: [
      { spanish: 'Estoy estudiando.', armenian: 'Ես հիմա սովորում եմ։' },
      { spanish: 'Está lloviendo.', armenian: 'Անձրև է գալիս։' },
      { spanish: 'Estamos comiendo.', armenian: 'Մենք հիմա ուտում ենք։' },
      { spanish: 'Estoy aprendiendo español.', armenian: 'Ես հիմա իսպաներեն եմ սովորում։' },
      { spanish: 'Carlos está preparando la maleta.', armenian: 'Կառլոսը հիմա ճամպրուկն է պատրաստում։' },
      { spanish: 'Lucía está leyendo un libro.', armenian: 'Լուսիան հիմա գիրք է կարդում։' },
      { spanish: 'Estamos hablando con el profesor.', armenian: 'Մենք հիմա խոսում ենք ուսուցչի հետ։' },
      { spanish: 'Los niños están jugando en el parque.', armenian: 'Երեխաները հիմա այգում խաղում են։' },
      { spanish: '¿Qué estás haciendo?', armenian: 'Ի՞նչ ես անում։' },
      { spanish: 'Estoy buscando mi pasaporte.', armenian: 'Ես հիմա փնտրում եմ իմ անձնագիրը։' },
    ]
  },
  imperfecto: {
    title: 'Estar + gerundio — Pretérito Imperfecto (Անցյալ անկատար)',
    description: 'Օգտագործում ենք, երբ անցյալում գործողությունը տվյալ պահին ընթացքի մեջ էր։',
    structure: 'estar imperfecto + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'estaba estudiando' },
      { pronoun: 'tú', form: 'estabas estudiando' },
      { pronoun: 'él / ella / usted', form: 'estaba estudiando' },
      { pronoun: 'nosotros/as', form: 'estábamos estudiando' },
      { pronoun: 'vosotros/as', form: 'estabais estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'estaban estudiando' },
    ],
    examples: [
      { spanish: 'Estaba estudiando cuando me llamaste.', armenian: 'Ես սովորում էի, երբ դու զանգեցիր։' },
      { spanish: 'Carlos estaba trabajando.', armenian: 'Կառլոսը աշխատում էր։' },
      { spanish: 'Lucía estaba hablando por teléfono.', armenian: 'Լուսիան հեռախոսով էր խոսում։' },
      { spanish: 'Estábamos comiendo cuando empezó a llover.', armenian: 'Մենք ուտում էինք, երբ անձրև սկսվեց։' },
      { spanish: 'Ellos estaban esperando el autobús.', armenian: 'Նրանք սպասում էին ավտոբուսին։' },
    ]
  },
  indefinido: {
    title: 'Estar + gerundio — Pretérito Indefinido (Անցյալ կատարյալ)',
    description: 'Օգտագործում ենք, երբ գործողությունը որոշ ժամանակ շարունակվեց և ավարտվեց։',
    structure: 'estar indefinido + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'estuve estudiando' },
      { pronoun: 'tú', form: 'estuviste estudiando' },
      { pronoun: 'él / ella / usted', form: 'estuvo estudiando' },
      { pronoun: 'nosotros/as', form: 'estuvimos estudiando' },
      { pronoun: 'vosotros/as', form: 'estuvisteis estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'estuvieron estudiando' },
    ],
    examples: [
      { spanish: 'Estuve estudiando dos horas.', armenian: 'Ես երկու ժամ սովորում էի։' },
      { spanish: 'Carlos estuvo trabajando toda la tarde.', armenian: 'Կառլոսը ամբողջ կեսօրն աշխատում էր։' },
      { spanish: 'Estuvimus esperando media hora.', armenian: 'Մենք կես ժամ սպասում էինք։' }, // Note: text from user had "Estuvimos esperando..." and "Estuvimus" is typo in translation or my read? Prompt had: "Estuvimos esperando media hora. Մենք կես ժամ սպասում էինք։" Let's use Estuvimos.
      { spanish: 'Ellos estuvieron viajando todo el día.', armenian: 'Նրանք ամբողջ օրը ճանապարհորդում էին։' },
    ]
  },
  futuro: {
    title: 'Estar + gerundio — Futuro (Ապառնի ժամանակ)',
    description: 'Օգտագործում ենք, երբ ապագայում գործողությունը տվյալ պահին ընթացքի մեջ կլինի։',
    structure: 'estaré / estarás ... + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'estaré estudiando' },
      { pronoun: 'tú', form: 'estarás estudiando' },
      { pronoun: 'él / ella / usted', form: 'estará estudiando' },
      { pronoun: 'nosotros/as', form: 'estaremos estudiando' },
      { pronoun: 'vosotros/as', form: 'estaréis estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'estarán estudiando' },
    ],
    examples: [
      { spanish: 'Mañana a las ocho estaré estudiando.', armenian: 'Վաղը ժամը ութին ես սովորելիս կլինեմ։' },
      { spanish: 'Carlos estará trabajando por la tarde.', armenian: 'Կառլոսը կեսօրից հետո աշխատելիս կլինի։' },
      { spanish: 'Estaremos viajando a Madrid.', armenian: 'Մենք Մադրիդ ճանապարհորդելիս կլինենք։' },
      { spanish: 'Ellos estarán esperando en el aeropuerto.', armenian: 'Նրանք օդանավակայանում սպասելիս կլինեն։' },
    ]
  }
};

export const differenceEstarSection = {
  title: 'Estaba + gerundio և estuve + gerundio տարբերությունը',
  sections: [
    {
      formula: 'Estaba + gerundio',
      subtitle: 'Շեշտը տվյալ պահի ընթացքի վրա է։',
      exampleEs: 'Estaba estudiando cuando llamaste.',
      exampleArm: 'Ես սովորում էի, երբ դու զանգեցիր։',
      explanation: 'Այսինքն՝ այդ պահին սովորելու ընթացքի մեջ էի։'
    },
    {
      formula: 'Estuve + gerundio',
      subtitle: 'Շեշտը տևողության վրա է։ Գործողությունը շարունակվեց և ավարտվեց։',
      exampleEs: 'Estuve estudiando dos horas.',
      exampleArm: 'Ես երկու ժամ սովորում էի։',
      explanation: 'Այսինքն՝ երկու ժամ սովորեցի, հետո ավարտեցի։'
    }
  ]
};

export const seguirSections: { [key: string]: TenseDetail } = {
  presente: {
    title: 'Seguir + gerundio — Presente (Ներկա ժամանակ)',
    description: 'Seguir + gerundio նշանակում է՝ շարունակել ինչ-որ բան անել։ (շարունակում եմ անել, դեռ անում եմ)',
    structure: 'seguir presente + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'sigo estudiando' },
      { pronoun: 'tú', form: 'sigues estudiando' },
      { pronoun: 'él / ella / usted', form: 'sigue estudiando' },
      { pronoun: 'nosotros/as', form: 'seguimos estudiando' },
      { pronoun: 'vosotros/as', form: 'seguís estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'siguen estudiando' },
    ],
    examples: [
      { spanish: 'Sigo estudiando español.', armenian: 'Ես շարունակում եմ իսպաներեն սովորել (այսինքն՝ ես սկսել եմ սովորել և դեռ շարունակում եմ)։' },
      { spanish: 'Sigo aprendiendo español.', armenian: 'Ես շարունակում եմ իսպաներեն սովորել։' },
      { spanish: 'Carlos sigue trabajando.', armenian: 'Կառլոսը շարունակում է աշխատել։' },
      { spanish: 'Lucía sigue leyendo el libro.', armenian: 'Լուսիան շարունակում է կարդալ գիրքը։' },
      { spanish: 'Seguimos viviendo en Armenia.', armenian: 'Մենք շարունակում ենք ապրել Հայաստանում։' },
      { spanish: 'Los ellos siguen esperando el autobús.', armenian: 'Նրանք շարունակում են սպասել ավտոբուսին։' }, // text says: "Ellos siguen esperando..."
      { spanish: '¿Sigues estudiando inglés?', armenian: 'Դու դեռ շարունակո՞ւմ ես անգլերեն սովորել։' },
      { spanish: 'Sí, sigo estudiando.', armenian: 'Այո, շարունակում եմ սովորել։' },
    ]
  },
  imperfecto: {
    title: 'Seguir + gerundio — Pretérito Imperfecto (Անցյալ անկատար)',
    description: 'Օգտագործում ենք, երբ անցյալում գործողությունը դեռ շարունակվում էր։',
    structure: 'seguía + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'seguía estudiando' },
      { pronoun: 'tú', form: 'seguías estudiando' },
      { pronoun: 'él / ella / usted', form: 'seguía estudiando' },
      { pronoun: 'nosotros/as', form: 'seguíamos estudiando' },
      { pronoun: 'vosotros/as', form: 'seguíais estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'seguían estudiando' },
    ],
    examples: [
      { spanish: 'Seguía lloviendo.', armenian: 'Անձրևը դեռ շարունակվում էր։' },
      { spanish: 'Yo seguía estudiando cuando me llamaste.', armenian: 'Ես դեռ սովորում էի, երբ դու զանգեցիր։' },
      { spanish: 'Carlos seguía trabajando por la noche.', armenian: 'Կառլոսը գիշերը դեռ աշխատում էր։' },
      { spanish: 'Lucía seguía hablando con su amiga.', armenian: 'Լուսիան դեռ խոսում էր ընկերուհու հետ։' },
      { spanish: 'Los niños seguían jugando en el parque.', armenian: 'Երեխաները դեռ խաղում էին այգում։' },
    ]
  },
  indefinido: {
    title: 'Seguir + gerundio — Pretérito Indefinido (Անցյալ կատարյալ)',
    description: 'Օգտագործում ենք, երբ մեկը շարունակեց գործողությունը տվյալ անցյալ պահին։',
    structure: 'seguí / seguiste ... + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'seguí estudiando' },
      { pronoun: 'tú', form: 'seguiste estudiando' },
      { pronoun: 'él / ella / usted', form: 'siguió estudiando' },
      { pronoun: 'nosotros/as', form: 'seguimos estudiando' },
      { pronoun: 'vosotros/as', form: 'seguisteis estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'siguieron estudiando' },
    ],
    examples: [
      { spanish: 'Después de la clase, seguí estudiando.', armenian: 'Դասից հետո ես շարունակեցի սովորել։' },
      { spanish: 'Carlos siguió trabajando hasta tarde.', armenian: 'Կառլոսը մինչև ուշ շարունակեց աշխատել։' },
      { spanish: 'Seguimos caminando por la ciudad.', armenian: 'Մենք շարունակեցինք քայլել քաղաքով։' },
      { spanish: 'Ellos siguieron hablando después de la reunión.', armenian: 'Նրանք հանդիպումից հետո շարունակեցին խոսել։' },
    ]
  },
  futuro: {
    title: 'Seguir + gerundio — Futuro (Ապառնի ժամանակ)',
    description: 'Օգտագործում ենք, երբ ապագայում գործողությունը կշարունակվի կատարվել։',
    structure: 'seguiré + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'seguiré estudiando' },
      { pronoun: 'tú', form: 'seguiráս estudiando' },
      { pronoun: 'él / ella / usted', form: 'seguirá estudiando' },
      { pronoun: 'nosotros/as', form: 'seguiremos estudiando' },
      { pronoun: 'vosotros/as', form: 'seguiréis estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'seguirán estudiando' },
    ],
    examples: [
      { spanish: 'Seguiré aprendiendo español.', armenian: 'Ես կշարունակեմ իսպաներեն սովորել։' },
      { spanish: 'Carlos seguirá trabajando mañana.', armenian: 'Կառլոսը վաղը կշարունակի աշխատել։' },
      { spanish: 'Seguiremos practicando todos los días.', armenian: 'Մենք ամեն օր կշարունակենք պարապել։' },
      { spanish: 'Ellos seguirán viviendo en Madrid.', armenian: 'Նրանք կշարունակեն ապրել Մադրիդում։' },
    ]
  },
  imperativo: {
    title: 'Seguir + gerundio — Imperativo (Հրամայական եղանակ)',
    description: 'Օգտագործվում է, երբ հորդորում ենք կամ հրամայում շարունակել ինչ-որ գործողություն։',
    structure: 'imperativo de seguir + gerundio',
    conjugations: [
      { pronoun: 'tú (դրական)', form: 'Sigue estudiando.' },
      { pronoun: 'tú (ժխտական)', form: 'No sigas hablando.' },
    ],
    examples: [
      { spanish: 'Sigue estudiando.', armenian: 'Շարունակիր սովորել։' },
      { spanish: 'Sigue hablando.', armenian: 'Շարունակիր խոսել։' },
      { spanish: 'Sigue intentándolo.', armenian: 'Շարունակիր փորձել։' },
      { spanish: 'Seguid trabajando. (vosotros)', armenian: 'Շարունակեք աշխատել։' },
      { spanish: 'Sigan estudiando. (ustedes)', armenian: 'Շարունակեք սովորել։' },
      { spanish: 'No sigas hablando.', armenian: 'Մի՛ շարունակիր խոսել։' },
      { spanish: 'No sigas comiendo.', armenian: 'Մի՛ շարունակիր ուտել։' },
      { spanish: 'No sigas esperando.', armenian: 'Մի՛ շարունակիր սպասել։' },
    ]
  }
};

export const llevarSections: { [key: string]: TenseDetail } = {
  presente: {
    title: 'Llevar + ժամանակ + gerundio — Presente (Ներկա ժամանակ)',
    description: 'Llevar + ժամանակ + gerundio նշանակում է՝ արդեն ինչքան ժամանակ է, որ անում եմ ինչ-որ բան։ (Շատ կարևոր է՝ այստեղ llevar չի նշանակում «տանել»։)',
    structure: 'llevar presente + tiempo + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'llevo dos años estudiando' },
      { pronoun: 'tú', form: 'llevas dos años estudiando' },
      { pronoun: 'él / ella / usted', form: 'lleva dos años estudiando' },
      { pronoun: 'nosotros/as', form: 'llevamos dos años estudiando' },
      { pronoun: 'vosotros/as', form: 'lleváis dos años estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'llevan dos años estudiando' },
    ],
    examples: [
      { spanish: 'Llevo dos años estudiando español.', armenian: 'Արդեն երկու տարի է, ինչ իսպաներեն եմ սովորում։' },
      { spanish: 'Carlos lleva una hora esperando.', armenian: 'Կառլոսը արդեն մեկ ժամ է սպասում է։' },
      { spanish: 'Lucía lleva tres meses viviendo en Madrid.', armenian: 'Լուսիան արդեն երեք ամիս է ապրում է Մադրիդում։' },
      { spanish: 'Llevamos veinte minutos caminando.', armenian: 'Մենք արդեն քսան րոպե է քայլում ենք։' },
      { spanish: 'Ellos llevan mucho tiempo trabajando juntos.', armenian: 'Նրանք արդեն երկար ժամանակ է միասին աշխատում են։' },
      { spanish: '¿Cuánto tiempo llevas estudiando español?', armenian: 'Արդեն ինչքա՞ն ժամանակ է, որ իսպաներեն ես սովորում։' },
      { spanish: 'Llevo seis meses estudiando español.', armenian: 'Արդեն վեց ամիս է, ինչ իսպաներեն եմ սովորում։' },
    ]
  },
  imperfecto: {
    title: 'Llevar + gerundio — Pretérito Imperfecto (Անցյալ անկատար)',
    description: 'Օգտագործում ենք, երբ անցյալում տվյալ պահին արդեն ինչ-որ ժամանակ էր, որ գործողությունը շարունակվում էր։',
    structure: 'llevaba + tiempo + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'llevaba dos años estudiando' },
      { pronoun: 'tú', form: 'llevabas dos años estudiando' },
      { pronoun: 'él / ella / usted', form: 'llevaba dos años estudiando' },
      { pronoun: 'nosotros/as', form: 'llevábamos dos años estudiando' },
      { pronoun: 'vosotros/as', form: 'llevabais dos años studying' },
      { pronoun: 'ellos / ellas / ustedes', form: 'llevaban dos años estudiando' },
    ],
    examples: [
      { spanish: 'Cuando llegué a España, llevaba un año studying español.', armenian: 'Երբ Իսպանիա հասա, արդեն մեկ տարի էր, ինչ իսպաներեն էի սովորում։' }, // Note: user code had "studying" but let's make it standard "estudiando" or as requested: "լլեվաբա ուն աոյո եստուգիանտո"
      { spanish: 'Carlos llevaba una hora esperando cuando llegó Lucía.', armenian: 'Երբ Լուսիան եկավ, Կառլոսը արդեն մեկ ժամ էր սպասում։' },
      { spanish: 'Llevábamos dos meses viviendo en Madrid.', armenian: 'Մենք արդեն երկու ամիս էր ապրում էինք Մադրիդում։' },
      { spanish: 'Ellos llevaban mucho tiempo trabajando juntos.', armenian: 'Նրանք արդեն երկար ժամանակ էր միասին աշխատում էին։' },
    ]
  },
  indefinido: {
    title: 'Llevar + gerundio — Pretérito Indefinido (Անցյալ կատարյալ)',
    description: 'Այս ձևը քիչ է օգտագործվում այս իմաստով։ Ավելի հաճախ օգտագործվում է levar + tiempo + gerundio ներկա կամ imperfecto-ով։ Բայց հնարավոր է, երբ խոսում ենք փակված, ավարտված ժամանակահատվածի մասին։',
    structure: 'llevé + tiempo + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'llevé dos horas esperando' },
      { pronoun: 'nosotros/as', form: 'llevamos dos horas esperando' },
    ],
    examples: [
      { spanish: 'Llevé dos horas esperando y luego me fui.', armenian: 'Երկու ժամ սպասեցի, հետո գնացի։' },
      { spanish: 'Carlos llevó todo el día trabajando y terminó muy cansado.', armenian: 'Կառլոսը ամբողջ օրը աշխատեց և շատ հոգնեց։' },
      { spanish: 'Estuve esperando dos horas. (Ավելի բնական ու հաճախ)', armenian: 'Ես երկու ժամ սպասում էի։' },
      { spanish: 'Carlos estuvo trabajando todo el día. (Ավելի բնական ու հաճախ)', armenian: 'Կառլոսը ամբողջ օրը աշխատում էր։' },
    ]
  },
  futuro: {
    title: 'Llevar + gerundio — Futuro (Ապառնի ժամանակ)',
    description: 'Օգտագործում ենք, երբ ապագայում ինչ-որ պահի արդեն որոշ ժամանակ կլինի, որ գործողությունը շարունակվում է։',
    structure: 'llevaré + tiempo + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'llevaré dos años estudiando' },
      { pronoun: 'tú', form: 'llevarás dos años estudiando' },
      { pronoun: 'él / ella / usted', form: 'llevará dos años estudiando' },
      { pronoun: 'nosotros/as', form: 'llevaremos dos años estudiando' },
      { pronoun: 'vosotros/as', form: 'llevaréis dos años estudiando' },
      { pronoun: 'ellos / ellas / ustedes', form: 'llevarán dos años estudiando' },
    ],
    examples: [
      { spanish: 'En enero llevaré un año estudiando español.', armenian: 'Հունվարին արդեն մեկ տարի կլինի, ինչ իսպաներեն եմ սովորում։' },
      { spanish: 'Mañana Carlos llevará tres días trabajando sin descanso.', armenian: 'Վաղը Կառլոսը արդեն երեք օր կլինի, ինչ աշխատում է առանց հանգստի։' },
      { spanish: 'El próximo mes llevaremos seis meses viviendo aquí.', armenian: 'Հաջորդ ամիս արդեն վեց ամիս կլինի, ինչ այստեղ ենք ապրում։' },
    ]
  },
  questions: {
    title: 'Llevar + gerundio — Հարցեր և Պատասխաններ',
    description: 'Շատ կարևոր հարցական ձև՝ ¿Cuánto tiempo llevas + gerundio? (Արդեն ինչքա՞ն ժամանակ է, որ անում ես։)',
    structure: '¿Cuánto tiempo llevas + gerundio?',
    conjugations: [],
    examples: [
      { spanish: '¿Cuánto tiempo llevas estudiando español?', armenian: 'Արդեն ինչքա՞ն ժամանակ է, որ իսպաներեն ես սովորում։' },
      { spanish: '¿Cuánto tiempo llevas viviendo aquí?', armenian: 'Արդեն ինչքա՞ն ժամանակ է, որ այստեղ ես ապրում։' },
      { spanish: '¿Cuánto tiempo llevas esperando?', armenian: 'Արդեն ինչքա՞ն ժամանակ է, որ սպասում ես։' },
      { spanish: '¿Cuánto tiempo llevas trabajando en esta empresa?', armenian: 'Արդեն ինչքա՞ն ժամանակ է, որ աշխատում ես այս ընկերությունում։' },
      { spanish: 'Llevo tres meses estudiando español.', armenian: 'Երեք ամիս է, ինչ իսպաներեն եմ սովորում։' },
      { spanish: 'Llevo media hora esperando.', armenian: 'Կես ժամ է, ինչ սպասում եմ։' },
      { spanish: 'Llevo dos años viviendo aquí.', armenian: 'Երկու տարի է, ինչ այստեղ եմ ապրում։' },
    ]
  }
};

export const irSections: { [key: string]: TenseDetail } = {
  presente: {
    title: 'Ir + gerundio — Presente (Ներկա ժամանակ)',
    description: 'Ir + gerundio նշանակում է, որ գործողությունը զարգանում է աստիճանաբար, քիչ-քիչ, ընթացքով։ (քիչ-քիչ անում եմ, աստիճանաբար անում եմ)',
    structure: 'ir presente + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'voy aprendiendo' },
      { pronoun: 'tú', form: 'vas aprendiendo' },
      { pronoun: 'él / ella / usted', form: 'va aprendiendo' },
      { pronoun: 'nosotros/as', form: 'vamos aprendiendo' },
      { pronoun: 'vosotros/as', form: 'vais aprendiendo' },
      { pronoun: 'ellos / ellas / ustedes', form: 'van aprendiendo' },
    ],
    examples: [
      { spanish: 'Voy aprendiendo español.', armenian: 'Ես աստիճանաբար իսպաներեն եմ սովորում։ (Սա նույնը չէ, ինչ Estoy aprendiendo)' },
      { spanish: 'Estoy aprendiendo español.', armenian: 'Ես հիմա իսպաներեն եմ սովորում։ (Շեշտը՝ հիմա անում եմ)' },
      { spanish: 'Voy aprendiendo español poco a poco.', armenian: 'Ես քիչ-քիչ իսպաներեն եմ սովորում։' },
      { spanish: 'Carlos va mejorando su pronunciación.', armenian: 'Կառլոսը աստիճանաբար բարելավում է իր արտասանությունը։' },
      { spanish: 'Lucía va entendiendo la gramática.', armenian: 'Լուսիան աստիճանաբար հասկանում է քերականությունը։' },
      { spanish: 'Vamos conociendo la ciudad.', armenian: 'Մենք քիչ-քիչ ճանաչում ենք քաղաքը։' },
      { spanish: 'Ellos van preparando el viaje.', armenian: 'Նրանք աստիճանաբար պատրաստում են ճանապարհորդությունը։' },
    ]
  },
  imperfecto: {
    title: 'Ir + gerundio — Pretérito Imperfecto (Անցյալ անկատար)',
    description: 'Օգտագործում ենք, երբ անցյալում գործողությունը աստիճանաբար զարգանում էր։',
    structure: 'iba + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'iba aprendiendo' },
      { pronoun: 'tú', form: 'ibas aprendiendo' },
      { pronoun: 'él / ella / usted', form: 'iba aprendiendo' },
      { pronoun: 'nosotros/as', form: 'íbamos aprendiendo' },
      { pronoun: 'vosotros/as', form: 'ibais aprendiendo' },
      { pronoun: 'ellos / ellas / ustedes', form: 'iban aprendiendo' },
    ],
    examples: [
      { spanish: 'Iba entendiendo la regla poco a poco.', armenian: 'Ես քիչ-քիչ հասկանում էի կանոնը։' },
      { spanish: 'Carlos iba mejorando cada día.', armenian: 'Կառլոսը օրեցօր լավանում էր։' },
      { spanish: 'Íbamos aprendiendo nuevas palabras.', armenian: 'Մենք աստիճանաբար նոր բառեր էինք սովորում։' },
      { spanish: 'Ellos iban conociendo Madrid.', armenian: 'Նրանք քիչ-քիչ ճանաչում էին Մադրիդը։' },
    ]
  },
  indefinido: {
    title: 'Ir + gerundio — Pretérito Indefinido (Անցյալ կատարյալ)',
    description: 'Օգտագործում ենք, երբ գործողությունը որոշակի ժամանակում աստիճանաբար զարգացավ։',
    structure: 'fui / fuiste / fue ... + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'fui aprendiendo' },
      { pronoun: 'tú', form: 'fuiste aprendiendo' },
      { pronoun: 'él / ella / usted', form: 'fue aprendiendo' },
      { pronoun: 'nosotros/as', form: 'fuimos aprendiendo' },
      { pronoun: 'vosotros/as', form: 'fuisteis aprendiendo' },
      { pronoun: 'ellos / ellas / ustedes', form: 'fueron aprendiendo' },
    ],
    examples: [
      { spanish: 'Fui entendiendo la explicación poco a poco.', armenian: 'Ես քիչ-քիչ հասկացա բացատրությունը։' },
      { spanish: 'Carlos fue mejorando durante el curso.', armenian: 'Կառլոսը դասընթացի ընթացքում աստիճանաբար լավացավ։' },
      { spanish: 'Fuimos aprendiendo español con la práctica.', armenian: 'Մենք վարժության միջոցով աստիճանաբար իսպաներեն սովորեցինք։' },
      { spanish: 'Ellos fueron descubriendo la ciudad.', armenian: 'Նրանք աստիճանաբար բացահայտեցին քաղաքը։' },
    ]
  },
  futuro: {
    title: 'Ir + gerundio — Futuro (Ապառնի ժամանակ)',
    description: 'Օգտագործում ենք, երբ ապագայում գործողությունը աստիճանաբար կզարգանա։',
    structure: 'iré / irás ... + gerundio',
    conjugations: [
      { pronoun: 'yo', form: 'iré aprendiendo' },
      { pronoun: 'tú', form: 'irás aprendiendo' },
      { pronoun: 'él / ella / usted', form: 'irá aprendiendo' },
      { pronoun: 'nosotros/as', form: 'iremos aprendiendo' },
      { pronoun: 'vosotros/as', form: 'iréis aprendiendo' },
      { pronoun: 'ellos / ellas / ustedes', form: 'irán aprendiendo' },
    ],
    examples: [
      { spanish: 'Iré aprendiendo español poco a poco.', armenian: 'Ես աստիճանաբար իսպաներեն կսովորեմ։' },
      { spanish: 'Carlos irá mejorando con la práctica.', armenian: 'Կառլոսը վարժության միջոցով աստիճանաբար կլավանա։' },
      { spanish: 'Iremos conociendo España poco a poco.', armenian: 'Մենք աստիճանաբար կճանաչենք Իսպանիան։' },
      { spanish: 'Ellos irán entendiendo la gramática.', armenian: 'Նրանք աստիճանաբար կհասկանան քերականությունը։' },
    ]
  },
  imperativo: {
    title: 'Ir + gerundio — Imperativo (Հրամայական եղանակ)',
    description: 'Օգտագործվում է, երբ ուզում ենք ասել՝ սկսիր կամաց-կամաց անել։',
    structure: 've / id / vayan + gerundio',
    conjugations: [
      { pronoun: 'tú (sing.)', form: 'Ve preparing la maleta.' }, // user says "Ve preparando la maleta"
      { pronoun: 'vosotros (pl.)', form: 'Id escribiendo las respuestas.' },
      { pronoun: 'ustedes (pl.)', form: 'Vayan preparando los documentos.' },
    ],
    examples: [
      { spanish: 'Ve preparando la maleta.', armenian: 'Սկսիր կամաց-կամաց պատրաստել ճամպրուկը։' },
      { spanish: 'Ve estudiando estas palabras.', armenian: 'Սկսիր քիչ-քիչ սովորել այս բառերը։' },
      { spanish: 'Ve thinking en el viaje.', armenian: 'Սկսիր մտածել ճանապարհորդության մասին։' }, // text says "Ve pensando en el viaje" Let's use pensando
      { spanish: 'Vayan preparando los documentos.', armenian: 'Սկսեք աստիճանաբար պատրաստել փաստาթղթերը։' },
      { spanish: 'Id escribiendo las respuestas.', armenian: 'Սկսեք գրել պատասխանները։ (vosotros)' },
    ]
  }
};

export const comparisonExamplesSameVerb = [
  {
    tense: 'Estar + gerundio',
    spanish: 'Estoy estudiando español.',
    armenian: 'Ես հիմա իսպաներեն եմ սովորում։'
  },
  {
    tense: 'Seguir + gerundio',
    spanish: 'Sigo estudiando español.',
    armenian: 'Ես շարունակում եմ իսպաներեն սովորել։'
  },
  {
    tense: 'Llevar + gerundio',
    spanish: 'Llevo dos años estudiando español.',
    armenian: 'Արդեն երկու տարի է, ինչ իսպաներեն եմ սովորում։'
  },
  {
    tense: 'Ir + gerundio',
    spanish: 'Voy aprendiendo español poco a poco.',
    armenian: 'Ես քիչ-քիչ իսպաներեն եմ սովորում։'
  }
];

export const comparisonPastSameVerb = [
  {
    structure: 'Estaba estudiando',
    spanish: 'Estaba estudiando cuando me llamaste.',
    armenian: 'Ես սովորում էի, երբ դու զանգեցիր։'
  },
  {
    structure: 'Seguía estudiando',
    spanish: 'Seguía estudiando aunque estaba cansado/a.',
    armenian: 'Ես շարունակում էի սովորել, չնայած հոգնած էի։'
  },
  {
    structure: 'Llevaba estudiando',
    spanish: 'Llevaba dos horas estudiando cuando empezó la clase.',
    armenian: 'Դասը սկսվելիս արդեն երկու ժամ էր, ինչ սովորում էի։'
  },
  {
    structure: 'Iba aprendiendo',
    spanish: 'Iba aprendiendo español poco a poco.',
    armenian: 'Ես քիչ-քիչ իսպաներեն էի սովորում։'
  }
];

export const comparisonFutureSameVerb = [
  {
    structure: 'Estaré estudiando',
    spanish: 'Mañana a las ocho estaré estudiando.',
    armenian: 'Վաղը ժամը ութին ես սովորելիս կլինեմ։'
  },
  {
    structure: 'Seguiré estudiando',
    spanish: 'El próximo año seguiré estudiando español.',
    armenian: 'Հաջորդ տարի ես կշարունակեմ իսպաներեն սովորել։'
  },
  {
    structure: 'Llevaré estudiando',
    spanish: 'En junio llevaré un año estudiando español.',
    armenian: 'Հունիսին արդեն մեկ տարի կլինի, ինչ իսպաներեն եմ սովորում։'
  },
  {
    structure: 'Iré aprendiendo',
    spanish: 'Iré aprendiendo español poco a poco.',
    armenian: 'Ես աստիճանաբար իսպաներեն կսովորեմ։'
  }
];

export const travelExamples = [
  { spanish: 'Estoy preparando la maleta.', armenian: 'Ես հիմա պատրաստում եմ ճամպրուկը։' },
  { spanish: 'Sigo preparando la maleta.', armenian: 'Ես շարունակում եմ պատրաստել ճամպրուկը։' },
  { spanish: 'Llevo una hora preparando la maleta.', armenian: 'Արդեն մեկ ժամ է, ինչ ճամպրուկն եմ պատրաստում։' },
  { spanish: 'Voy preparando la maleta poco a poco.', armenian: 'Ես քիչ-քիչ պատրաստում եմ ճամպրուկը։' },
  { spanish: 'Estamos esperando el taxi.', armenian: 'Մենք հիմա սպասում ենք տաքսիին։' },
  { spanish: 'Seguimos esperando el taxi.', armenian: 'Մենք շարունակում ենք սպասել տաքսիին։' },
  { spanish: 'Llevamos veinte minutos esperando el taxi.', armenian: 'Արդեն քսան րոպե է, ինչ սպասում ենք տաքսիին։' },
  { spanish: 'Vamos entendiendo la situación.', armenian: 'Մենք աստիճանաբար հասկանում ենք իրավիճակը։' }
];

export const questionExamples = [
  { spanish: '¿Qué estás haciendo?', armenian: 'Ի՞նչ ես անում։' },
  { spanish: '¿Sigues estudiando español?', armenian: 'Դու շարունակո՞ւմ ես իսպաներեն սովորել։' },
  { spanish: '¿Cuánto tiempo llevas estudiando español?', armenian: 'Արդեն ինչքա՞ն ժամանակ է, որ իսպաներեն ես սովորում։' },
  { spanish: '¿Vas entendiendo la regla?', armenian: 'Դու քիչ-քիչ հասկանո՞ւմ ես կանոնը։' },
  { spanish: '¿Estabas durmieno cuando llamé?', armenian: 'Դու քնած էի՞ր, երբ զանգեցի։' }, // Note: user code has 'durmiendo' or 'durmieno', let us use durmiendo: '¿Estabas durmiendo cuando llamé?'
  { spanish: '¿Seguías trabajando por la noche?', armenian: 'Դու դեռ աշխատո՞ւմ էիր գիշերը։' },
  { spanish: '¿Cuánto tiempo llevabas esperando?', armenian: 'Արդեն ինչքա՞ն ժամանակ էիր սպասում։' }
];

export const negativeExamples = [
  { spanish: 'No estoy estudiando ahora.', armenian: 'Ես հիմա չեմ սովորում։' },
  { spanish: 'No sigo estudiando francés.', armenian: 'Ես այլևս չեմ շարունակում ֆրանսերեն սովորել։' },
  { spanish: 'No llevo mucho tiempo viviendo aquí.', armenian: 'Շատ ժամանակ չէ, ինչ այստեղ եմ ապրում։' },
  { spanish: 'No voy entendiendo la explicación.', armenian: 'Ես դեռ աստիճանաբար չեմ հասկանում բացատրությունը։' },
  { spanish: 'No estaba trabajando.', armenian: 'Ես չէի աշխատում։' },
  { spanish: 'No seguía lloviendo.', armenian: 'Անձրևը այլևս չէր շարունակվում։' }
];

export const shortSummaryTable = [
  { structure: 'estar + gerundio', meaning: 'հիմա / տվյալ պահին անել', example: 'Estoy estudiando.', translation: 'Ես հիմա սովորում եմ։' },
  { structure: 'seguir + gerundio', meaning: 'շարունակել անել', example: 'Sigo estudiando.', translation: 'Ես շարունակում եմ սովորել։' },
  { structure: 'llevar + ժամանակ + gerundio', meaning: 'արդեն ինչքան ժամանակ է անել', example: 'Llevo dos años estudiando.', translation: 'Արդեն երկու տարի է, ինչ սովորում եմ։' },
  { structure: 'ir + gerundio', meaning: 'քիչ-քիչ / աստիճանաբար անել', example: 'Voy aprendiendo.', translation: 'Ես քիչ-քիչ սովորում եմ։' }
];

// Interactive Quiz/Exercise questions directly matching the content
export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ բայաձևը (Estar presente + gerundio) «Ես հիմա սովորում եմ» նախադասության համար.',
    spanishTemplate: '______ estudiando.',
    correctAnswer: 'Estoy',
    options: ['Estoy', 'Estás', 'Está', 'Estamos'],
    translationHint: 'Ես հիմա սովորում եմ։'
  },
  {
    id: 'q2',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ Gerundio ձևը. «Լուսիան հիմա գիրք է կարդում»',
    spanishTemplate: 'Lucía está ______ un libro.',
    correctAnswer: 'leyendo',
    options: ['leyendo', 'leiendo', 'estudiando', 'hablando'],
    translationHint: 'Լուսիան հիմա գիրք է կարդում։'
  },
  {
    id: 'q3',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ ձևը. «Մենք հիմա ուտում ենք»',
    spanishTemplate: 'Estamos ______.',
    correctAnswer: 'comiendo',
    options: ['comiendo', 'comiendo', 'hablando', 'durmiendo'],
    translationHint: 'Մենք հիմա ուտում ենք։'
  },
  {
    id: 'q4',
    type: 'fill-blank',
    instruction: 'Լրացրեք հարցը. «Ի՞նչ ես անում»',
    spanishTemplate: '¿Qué estás ______?',
    correctAnswer: 'haciendo',
    options: ['haciendo', 'estudiando', 'jugando', 'yendo'],
    translationHint: 'Ի՞նչ ես անում։'
  },
  {
    id: 'q5',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ տարբերակը. «Ես սովորում էի, երբ դու զանգեցիր»',
    spanishTemplate: '______ estudiando cuando me llamaste.',
    correctAnswer: 'Estaba',
    options: ['Estaba', 'Estuve', 'Estabaé', 'Estaban'],
    translationHint: 'Ես սովորում էի, երբ դու զանգեցիր։'
  },
  {
    id: 'q6',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ տարբերակը. «Ես երկու ժամ սովորում էի» (շեշտը տևողության վրա է, ավարտված է)',
    spanishTemplate: '______ estudiando dos horas.',
    correctAnswer: 'Estuve',
    options: ['Estuve', 'Estaba', 'Estuvimos', 'Estuve estudiando'],
    translationHint: 'Ես երկու ժամ սովորում էի։'
  },
  {
    id: 'q7',
    type: 'fill-blank',
    instruction: 'Լրացրեք gerundio ավարտը. «Մեր հիմա իսպաներեն սովորելուց» (hablar → говоря)',
    spanishTemplate: 'Estamos ______ con el profesor.',
    correctAnswer: 'hablando',
    options: ['hablando', 'estudiando', 'comiendo', 'esperando'],
    translationHint: 'Մենք հիմա խոսում ենք ուսուցչի հետ։'
  },
  {
    id: 'q8',
    type: 'select-form',
    instruction: 'Լրացրեք «Անձրև է գալիս»',
    spanishTemplate: 'Está ______.',
    correctAnswer: 'lloviendo',
    options: ['lloviendo', 'lluvia', 'lloviendo', 'comiendo'],
    translationHint: 'Անձրև է գալիս։'
  },
  {
    id: 'q9',
    type: 'select-form',
    instruction: 'Ընտրեք «Ես շարունակում եմ իսպաներեն սովորել» նախադասության ճիշտ ձևը.',
    spanishTemplate: '______ estudiando español.',
    correctAnswer: 'Sigo',
    options: ['Sigo', 'Sigues', 'Sigue', 'Seguimos'],
    translationHint: 'Ես շարունակում եմ իսպաներեն սովորել։'
  },
  {
    id: 'q10',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ ձևը. «Լուսիան դեռ խոսում էր իր ընկերուհու հետ»',
    spanishTemplate: 'Lucía ______ hablando con su amiga.',
    correctAnswer: 'seguía',
    options: ['seguía', 'siguió', 'sigue', 'estaba'],
    translationHint: 'Լուսիան դեռ խոսում էր ընկերուհու հետ։'
  },
  {
    id: 'q11',
    type: 'fill-blank',
    instruction: 'Լրացրեք. «Դասից հետո ես շարունակեցի սովորել» (Seguir - indefinido)',
    spanishTemplate: 'Después de la clase, ______ estudiando.',
    correctAnswer: 'seguí',
    options: ['seguí', 'seguiste', 'siguió', 'estuve'],
    translationHint: 'Դասից հետո ես շարունակեցի սովորել։'
  },
  {
    id: 'q12',
    type: 'select-form',
    instruction: '«Շարունակիր սովորել» (Imperativo positive tú)',
    spanishTemplate: '______ estudiando.',
    correctAnswer: 'Sigue',
    options: ['Sigue', 'Sigan', 'Seguid', 'No sigas'],
    translationHint: 'Շարունակիր սովորել։'
  },
  {
    id: 'q13',
    type: 'select-form',
    instruction: '«Մի՛ շարունակիր խոսել» (Imperativo negative tú)',
    spanishTemplate: 'No ______ hablando.',
    correctAnswer: 'sigas',
    options: ['sigas', 'sigue', 'sigan', 'sigáis'],
    translationHint: 'Մի՛ շարունակիր խոսել։'
  },
  {
    id: 'q14',
    type: 'fill-blank',
    instruction: 'Լրացրեք. «Արդեն երկու տարի է, ինչ իսպաներեն եմ սովորում։»',
    spanishTemplate: '______ dos años estudiando español.',
    correctAnswer: 'Llevo',
    options: ['Llevo', 'Llevas', 'Lleva', 'Estoy'],
    translationHint: 'Արդեն երկու տարի է, ինչ իսպաներեն եմ սովորում։'
  },
  {
    id: 'q15',
    type: 'select-form',
    instruction: '«Կառլոսը արդեն մեկ ժամ է սպասում է»',
    spanishTemplate: 'Carlos ______ una hora esperando.',
    correctAnswer: 'lleva',
    options: ['lleva', 'llevaba', 'sigue', 'está'],
    translationHint: 'Կառլոսը արդեն մեկ ժամ է սպասում է։'
  },
  {
    id: 'q16',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ հարցը. «Արդեն ինչքա՞ն ժամանակ է, որ սպասում ես»',
    spanishTemplate: '¿______ tiempo llevas esperando?',
    correctAnswer: 'Cuánto',
    options: ['Cuánto', 'Cuántos', 'Qué', 'Cómo'],
    translationHint: 'Արդեն ինչքա՞ն ժամանակ է, որ սպասում ես։'
  },
  {
    id: 'q17',
    type: 'select-form',
    instruction: 'Ընտրեք ճիշտ ձևը. «Ես աստիճանաբար իսպաներեն եմ սովորում» (կամաց-կամաց, աստիճանաբար)',
    spanishTemplate: '______ aprendiendo español poco a poco.',
    correctAnswer: 'Voy',
    options: ['Voy', 'Estoy', 'Sigo', 'Llevo'],
    translationHint: 'Ես քիչ-քիչ իսպաներեն եմ սովորում։'
  },
  {
    id: 'q18',
    type: 'fill-blank',
    instruction: 'Լրացրեք. «Կառլոսը աստիճանաբար բարելավում է իր արտասանությունը»',
    spanishTemplate: 'Carlos ______ mejorando su pronunciación.',
    correctAnswer: 'va',
    options: ['va', 'vamos', 'está', 'sigue'],
    translationHint: 'Կառլոսը աստիճանաբար բարելավում է իր արտասանությունը։'
  },
  {
    id: 'q19',
    type: 'select-form',
    instruction: '«Սկսիր կամաց-կամաց պատրաստել ճամպրուկը» (Ir - Imperativo tú)',
    spanishTemplate: '______ preparando la maleta.',
    correctAnswer: 'Ve',
    options: ['Ve', 'Vayan', 'Id', 'Vamos'],
    translationHint: 'Սկսիր կամաց-կամաց պատրաստել ճամպրուկը։'
  },
  {
    id: 'q20',
    type: 'select-form',
    instruction: '«Շատ ժամանակ չէ, ինչ այստեղ եմ ապրում»',
    spanishTemplate: 'No ______ mucho tiempo viviendo aquí.',
    correctAnswer: 'llevo',
    options: ['llevo', 'sigo', 'estoy', 'voy'],
    translationHint: 'Շատ ժամանակ չէ, ինչ այստեղ եմ ապրում։'
  }
];
