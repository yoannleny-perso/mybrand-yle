import type { Locale } from './localized-site';

/**
 * Scene data for essay diagrams.
 *
 * Diagrams are data, not hand-authored SVG: every scene picks one of five layouts and
 * supplies labels. That keeps 27 scenes maintainable and — more importantly — lets a
 * contract test enforce label lengths, because SVG <text> cannot wrap and French and
 * Spanish run about 20% longer than English.
 *
 * LIMITS are in characters and are enforced by tests/brand-content.test.mjs.
 */
export type Tone = 'signal' | 'change' | 'outcome' | 'muted';

export interface ContrastScene {
  layout: 'contrast';
  left: { title: string; sub: string; steps: [string, string]; success: string; foot: string };
  right: { title: string; sub: string; input: string; outcomes: [string, string, string] };
  question: string;
  band?: { title: string; items: [string, string, string, string]; foot: string };
}

export interface BandsScene {
  layout: 'bands';
  axisTop: string;
  axisBottom: string;
  bands: Array<{ label: string; cause: string; effect: string; tone: Tone }>;
}

export interface SupportsScene {
  layout: 'supports';
  crown: { title: string; sub: string };
  supports: Array<{ title: string; a: string; b: string; tone: Tone }>;
}

export interface ChainScene {
  layout: 'chain';
  steps: Array<{ label: string; sub: string; tone: Tone }>;
  note: string;
}

export interface LayersScene {
  layout: 'layers';
  layers: Array<{ label: string; sub: string; tone: Tone }>;
  consumers: [string, string, string];
  note: string;
}

export type Scene = ContrastScene | BandsScene | SupportsScene | ChainScene | LayersScene;

/**
 * Max characters per field, per layout.
 *
 * Azeret Mono at 11px with 0.08em tracking measures ~8.18 units/char in an 800-unit
 * viewBox — measured, not estimated; an earlier 7.5 guess let labels cross box edges in
 * every language. Fields rendered at `.dg-label--sm` (10px) get ~7.3 units/char.
 *
 * These are guidance for authors. The real enforcement is geometric: the
 * "essay diagrams fit their canvas" tests in tests/ui-audit.spec.ts measure every
 * label's rendered box in all three locales and fail on canvas overflow, label
 * collision, or a label straddling a box edge.
 */
export const LIMITS = {
  contrast: { title: 22, sub: 46, step: 12, success: 14, foot: 58, outcome: 22, question: 74, bandTitle: 40, bandItem: 20, bandFoot: 40 },
  bands: { axis: 12, label: 24, cause: 62, effect: 56 },
  supports: { crownTitle: 30, crownSub: 46, title: 22, line: 24 },
  chain: { label: 15, sub: 17, note: 74 },
  layers: { label: 34, sub: 40, consumer: 16, note: 74 },
} as const;

type SceneSet = Record<Locale, Scene>;

/**
 * Keyed by scene id, then locale. Structure is duplicated per locale rather than shared
 * so each language reads naturally; a test asserts the layouts and item counts still match.
 */
export const essayScenes: Record<string, SceneSet> = {
  'demo-vs-production': {
    en: {
      layout: 'contrast',
      left: { title: 'THE DEMO', sub: 'the system on its best day', steps: ['REQUEST', 'AGENT'], success: 'IT WORKS', foot: 'clean input · a task chosen because it works' },
      right: { title: 'PRODUCTION', sub: 'used by people who do not know its limits', input: 'REQUEST', outcomes: ['HANDLED', 'WRONG, CONFIDENTLY', 'NOBODY NOTICES'] },
      question: 'THE DEMO ASKS: CAN IT?  ·  PRODUCTION ASKS: AND WHEN IT CANNOT?',
      band: { title: 'THE PART THE DEMO NEVER NEEDED', items: ['EVALUATION', 'ACTION LOGS', 'PERMISSIONS', 'ROLLBACK'], foot: '80% of the work · 0% of the demo' },
    },
    fr: {
      layout: 'contrast',
      left: { title: 'LA DÉMO', sub: 'le système dans son meilleur jour', steps: ['DEMANDE', 'AGENT'], success: 'ÇA MARCHE', foot: 'entrée propre · une tâche choisie parce qu’elle marche' },
      right: { title: 'LA PRODUCTION', sub: 'des gens qui ignorent ses limites', input: 'DEMANDE', outcomes: ['TRAITÉ', 'FAUX, AVEC APLOMB', 'PERSONNE NE VOIT'] },
      question: 'LA DÉMO : SAIT-IL ?  ·  LA PRODUCTION : ET QUAND IL ÉCHOUE ?',
      band: { title: 'CE DONT LA DÉMO N’A JAMAIS EU BESOIN', items: ['ÉVALUATION', 'JOURNAL', 'PERMISSIONS', 'RETOUR ARRIÈRE'], foot: '80 % du travail · 0 % de la démo' },
    },
    es: {
      layout: 'contrast',
      left: { title: 'LA DEMO', sub: 'el sistema en su mejor día', steps: ['PETICIÓN', 'AGENTE'], success: 'FUNCIONA', foot: 'entrada limpia · una tarea elegida porque funciona' },
      right: { title: 'LA PRODUCCIÓN', sub: 'usada por gente que desconoce sus límites', input: 'PETICIÓN', outcomes: ['RESUELTO', 'MAL, CON APLOMB', 'NADIE LO VE'] },
      question: 'LA DEMO: ¿SABE?  ·  PRODUCCIÓN: ¿Y CUANDO FALLA?',
      band: { title: 'LO QUE LA DEMO NUNCA NECESITÓ', items: ['EVALUACIÓN', 'REGISTRO', 'PERMISOS', 'REVERSIÓN'], foot: '80 % del trabajo · 0 % de la demo' },
    },
  },

  'three-collapses': {
    en: {
      layout: 'bands',
      axisTop: 'LOUDEST',
      axisBottom: 'QUIETEST',
      bands: [
        { label: '01 · TRUST', cause: 'one visible mistake, in front of the wrong people', effect: 'months of credibility, gone', tone: 'change' },
        { label: '02 · MONEY', cause: '20 pilot users become 2,000 real ones', effect: 'the bill arrives with a comma in it', tone: 'outcome' },
        { label: '03 · OWNERSHIP', cause: 'nobody is on call, nobody reviews it', effect: 'it decays until someone switches it off', tone: 'muted' },
      ],
    },
    fr: {
      layout: 'bands',
      axisTop: 'BRUYANT',
      axisBottom: 'SILENCIEUX',
      bands: [
        { label: '01 · LA CONFIANCE', cause: 'une erreur visible, devant les mauvaises personnes', effect: 'des mois de crédibilité effacés', tone: 'change' },
        { label: '02 · L’ARGENT', cause: '20 utilisateurs pilotes en deviennent 2 000', effect: 'la facture arrive avec une virgule', tone: 'outcome' },
        { label: '03 · LA PROPRIÉTÉ', cause: 'personne n’est d’astreinte, personne ne le relit', effect: 'il se dégrade jusqu’à ce qu’on l’éteigne', tone: 'muted' },
      ],
    },
    es: {
      layout: 'bands',
      axisTop: 'RUIDOSO',
      axisBottom: 'SILENCIOSO',
      bands: [
        { label: '01 · LA CONFIANZA', cause: 'un error visible, ante las personas equivocadas', effect: 'meses de credibilidad, borrados', tone: 'change' },
        { label: '02 · EL DINERO', cause: '20 usuarios piloto se convierten en 2.000', effect: 'la factura llega con una coma', tone: 'outcome' },
        { label: '03 · LA PROPIEDAD', cause: 'nadie está de guardia, nadie lo revisa', effect: 'se degrada hasta que alguien lo apaga', tone: 'muted' },
      ],
    },
  },

  'what-survives': {
    en: {
      layout: 'supports',
      crown: { title: 'AN AGENT THAT SURVIVES', sub: 'rests on four things — none is the model' },
      supports: [
        { title: 'FIXED LIMITS', a: 'the model picks from', b: 'a list it cannot change', tone: 'signal' },
        { title: 'TESTED EVERY CHANGE', a: 'known-good test tasks', b: 'run like software tests', tone: 'signal' },
        { title: 'CORRECTION LOOP', a: 'a human overrules it —', b: 'that becomes a new test', tone: 'change' },
        { title: 'AN OWNER', a: 'a named person and', b: 'a monthly cost line', tone: 'outcome' },
      ],
    },
    fr: {
      layout: 'supports',
      crown: { title: 'UN AGENT QUI SURVIT', sub: 'repose sur quatre choses, pas le modèle' },
      supports: [
        { title: 'DES LIMITES FIXES', a: 'le modèle choisit', b: 'dans une liste fixée', tone: 'signal' },
        { title: 'TESTÉ À CHAQUE FOIS', a: 'tâches réelles,', b: 'réponses connues', tone: 'signal' },
        { title: 'BOUCLE DE CORRECTION', a: 'un humain corrige —', b: 'cela devient un test', tone: 'change' },
        { title: 'UN RESPONSABLE', a: 'une personne nommée', b: 'et un coût mensuel', tone: 'outcome' },
      ],
    },
    es: {
      layout: 'supports',
      crown: { title: 'UN AGENTE QUE SOBREVIVE', sub: 'se apoya en cuatro cosas, no en el modelo' },
      supports: [
        { title: 'LÍMITES FIJOS', a: 'el modelo elige de', b: 'una lista ya fijada', tone: 'signal' },
        { title: 'PROBADO SIEMPRE', a: 'tareas reales,', b: 'respuestas conocidas', tone: 'signal' },
        { title: 'BUCLE DE CORRECCIÓN', a: 'un humano corrige —', b: 'eso se vuelve prueba', tone: 'change' },
        { title: 'UN RESPONSABLE', a: 'una persona con nombre', b: 'y un coste mensual', tone: 'outcome' },
      ],
    },
  },

  'prompt-vs-boundary': {
    en: {
      layout: 'contrast',
      left: { title: 'THE INSTRUCTION', sub: 'a rule written in words, inside the model', steps: ['REQUEST', 'AGENT'], success: 'IT OBEYS', foot: 'nothing stops it if the model reads it differently' },
      right: { title: 'THE BOUNDARY', sub: 'code that runs outside the model', input: 'REQUEST', outcomes: ['ALLOWED, EXECUTED', 'BLOCKED BY CODE', 'SENT TO A HUMAN'] },
      question: 'AN INSTRUCTION IS A SUGGESTION  ·  A GUARDRAIL IS PHYSICS',
      band: { title: 'WHAT THE BOUNDARY CHECKS', items: ['TOOL ALLOWED?', 'VALUES VALID?', 'UNDER BUDGET?', 'REVERSIBLE?'], foot: 'model proposes · boundary disposes' },
    },
    fr: {
      layout: 'contrast',
      left: { title: 'LA CONSIGNE', sub: 'une règle en mots, à l’intérieur du modèle', steps: ['DEMANDE', 'AGENT'], success: 'IL OBÉIT', foot: 'rien ne l’arrête si le modèle la lit autrement' },
      right: { title: 'LE GARDE-FOU', sub: 'du code exécuté hors du modèle', input: 'DEMANDE', outcomes: ['AUTORISÉ, EXÉCUTÉ', 'BLOQUÉ PAR LE CODE', 'RENVOYÉ À UN HUMAIN'] },
      question: 'UNE CONSIGNE SUGGÈRE  ·  UN GARDE-FOU IMPOSE',
      band: { title: 'CE QUE LE GARDE-FOU VÉRIFIE', items: ['OUTIL AUTORISÉ ?', 'VALEURS VALIDES ?', 'BUDGET RESPECTÉ ?', 'RÉVERSIBLE ?'], foot: 'le modèle propose · le code dispose' },
    },
    es: {
      layout: 'contrast',
      left: { title: 'LA INSTRUCCIÓN', sub: 'una regla en palabras, dentro del modelo', steps: ['PETICIÓN', 'AGENTE'], success: 'OBEDECE', foot: 'nada lo detiene si el modelo la lee de otra forma' },
      right: { title: 'EL LÍMITE', sub: 'código que se ejecuta fuera del modelo', input: 'PETICIÓN', outcomes: ['PERMITIDO, EJECUTADO', 'BLOQUEADO POR CÓDIGO', 'PASA A UNA PERSONA'] },
      question: 'UNA INSTRUCCIÓN SUGIERE  ·  UN LÍMITE OBLIGA',
      band: { title: 'LO QUE EL LÍMITE COMPRUEBA', items: ['¿HERRAMIENTA OK?', '¿VALORES VÁLIDOS?', '¿QUEDA PRESUPUESTO?', '¿REVERSIBLE?'], foot: 'el modelo propone · el código dispone' },
    },
  },

  'three-layers-of-determinism': {
    en: {
      layout: 'bands',
      axisTop: 'ESSENTIAL',
      axisBottom: 'ALSO NEEDED',
      bands: [{ label: '01 · ACTION LIMITS', cause: 'every tool it may call, checked before it runs', effect: 'a rogue model becomes a log entry', tone: 'change' }, { label: '02 · CHECKPOINTS', cause: 'irreversible steps — send, pay, delete, publish', effect: 'a human approves, or a delay lets you cancel', tone: 'outcome' }, { label: '03 · BUDGETS', cause: 'tokens, money, time and steps, capped per task', effect: 'a runaway loop becomes a capped cost', tone: 'muted' }],
    },
    fr: {
      layout: 'bands',
      axisTop: 'VITAL',
      axisBottom: 'UTILE AUSSI',
      bands: [{ label: '01 · LIMITES D’ACTION', cause: 'chaque outil permis, vérifié avant exécution', effect: 'le modèle qui dérape devient une ligne de log', tone: 'change' }, { label: '02 · POINTS DE CONTRÔLE', cause: 'actions irréversibles — envoyer, payer, supprimer, publier', effect: 'un humain valide, ou un délai permet d’annuler', tone: 'outcome' }, { label: '03 · BUDGETS', cause: 'tokens, argent, temps et étapes, plafonnés par tâche', effect: 'une boucle qui s’emballe devient un coût plafonné', tone: 'muted' }],
    },
    es: {
      layout: 'bands',
      axisTop: 'ESENCIAL',
      axisBottom: 'NECESARIO',
      bands: [{ label: '01 · LÍMITES DE ACCIÓN', cause: 'cada herramienta permitida, validada antes de ejecutarse', effect: 'un modelo descontrolado es una línea de registro', tone: 'change' }, { label: '02 · PUNTOS DE CONTROL', cause: 'lo irreversible — enviar, pagar, borrar, publicar', effect: 'alguien lo aprueba, o un plazo permite cancelar', tone: 'outcome' }, { label: '03 · PRESUPUESTOS', cause: 'tokens, dinero, tiempo y pasos, con tope por tarea', effect: 'un bucle desbocado pasa a ser un coste acotado', tone: 'muted' }],
    },
  },

  'guardrails-where-to-start': {
    en: {
      layout: 'chain',
      steps: [{ label: 'LIST ACTIONS', sub: 'which are final', tone: 'signal' }, { label: 'CHECKPOINTS', sub: 'wrap those first', tone: 'change' }, { label: 'BUDGET CAPS', sub: 'cap cost, steps', tone: 'change' }, { label: 'APPROVED LIST', sub: 'allowed actions', tone: 'signal' }, { label: 'RELAX, SLOWLY', sub: 'one at a time', tone: 'outcome' }],
      note: 'Only relax a constraint with a suite of tests watching.',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: 'LISTER ACTIONS', sub: 'les définitives', tone: 'signal' }, { label: 'CONTRÔLES', sub: 'en priorité', tone: 'change' }, { label: 'BUDGETS', sub: 'coût et étapes', tone: 'change' }, { label: 'LISTE FIGÉE', sub: 'actions permises', tone: 'signal' }, { label: 'ASSOUPLIR', sub: 'une par une', tone: 'outcome' }],
      note: 'On n’assouplit une contrainte que sous l’œil d’une suite de tests.',
    },
    es: {
      layout: 'chain',
      steps: [{ label: 'LISTAR TODO', sub: 'las definitivas', tone: 'signal' }, { label: 'CONTROLES', sub: 'esas van primero', tone: 'change' }, { label: 'PRESUPUESTOS', sub: 'coste y pasos', tone: 'change' }, { label: 'LISTA APROBADA', sub: 'de acciones', tone: 'signal' }, { label: 'AFLOJAR', sub: 'de una en una', tone: 'outcome' }],
      note: 'Solo se afloja una restricción con una batería de pruebas vigilando.',
    },
  },

  'architecture-three-questions': {
    en: {
      layout: 'chain',
      steps: [{ label: '1 · PRODUCERS', sub: 'one team or many', tone: 'signal' }, { label: '2 · WORKLOADS', sub: 'one job or four', tone: 'signal' }, { label: '3 · MEANINGS', sub: 'who defines what', tone: 'change' }, { label: 'THE ANSWER', sub: 'fit, not fashion', tone: 'outcome' }],
      note: 'Three questions settle it. Only the first two are about technology.',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: '1 · SOURCES', sub: 'une seule ou dix', tone: 'signal' }, { label: '2 · USAGES', sub: 'un ou quatre', tone: 'signal' }, { label: '3 · LES MOTS', sub: 'qui les définit', tone: 'change' }, { label: 'LA RÉPONSE', sub: 'usage, pas mode', tone: 'outcome' }],
      note: 'Trois questions suffisent. Deux seulement portent sur la technique.',
    },
    es: {
      layout: 'chain',
      steps: [{ label: '1 · FUENTES', sub: 'un equipo o diez', tone: 'signal' }, { label: '2 · USOS', sub: 'uno o cuatro', tone: 'signal' }, { label: '3 · PALABRAS', sub: 'quién las define', tone: 'change' }, { label: 'LA RESPUESTA', sub: 'uso, no moda', tone: 'outcome' }],
      note: 'Tres preguntas lo deciden. Solo las dos primeras son técnicas.',
    },
  },

  'definitions-above-storage': {
    en: {
      layout: 'layers',
      layers: [{ label: 'STORAGE — THE ARCHITECTURE DEBATE', sub: 'warehouse, lakehouse or mesh', tone: 'muted' }, { label: 'OWNERSHIP AND CONTRACTS', sub: 'someone answers for each number', tone: 'change' }, { label: 'SHARED DEFINITIONS', sub: 'revenue means one thing, everywhere', tone: 'signal' }],
      consumers: ['BOARD DECK', 'DASHBOARD', 'AI ASSISTANT'],
      note: 'The storage debate sits on top. The business only sees the bottom.',
    },
    fr: {
      layout: 'layers',
      layers: [{ label: 'STOCKAGE — LE DÉBAT ARCHITECTURE', sub: 'warehouse, lakehouse ou mesh', tone: 'muted' }, { label: 'PROPRIÉTÉ ET CONTRATS', sub: 'quelqu’un répond de chaque chiffre', tone: 'change' }, { label: 'DÉFINITIONS PARTAGÉES', sub: 'un mot veut dire la même chose partout', tone: 'signal' }],
      consumers: ['LE CONSEIL', 'LE DASHBOARD', 'L’ASSISTANT IA'],
      note: 'Le débat sur le stockage est en haut. Le métier ne voit que le bas.',
    },
    es: {
      layout: 'layers',
      layers: [{ label: 'ALMACENAMIENTO — EL DEBATE', sub: 'warehouse, lakehouse o mesh', tone: 'muted' }, { label: 'PROPIEDAD Y CONTRATOS', sub: 'alguien responde de cada cifra', tone: 'change' }, { label: 'DEFINICIONES COMPARTIDAS', sub: 'una palabra, un solo significado', tone: 'signal' }],
      consumers: ['EL CONSEJO', 'EL DASHBOARD', 'ASISTENTE DE IA'],
      note: 'El debate del almacenamiento está arriba. El negocio solo ve abajo.',
    },
  },

  'storage-choice-trade-offs': {
    en: {
      layout: 'bands',
      axisTop: 'SIMPLEST',
      axisBottom: 'HEAVIEST',
      bands: [{ label: 'WAREHOUSE', cause: 'buys simplicity and speed to value', effect: 'price: locked into one kind of work', tone: 'outcome' }, { label: 'LAKEHOUSE', cause: 'buys many kinds of work on one open store', effect: 'price: more moving parts to keep running', tone: 'signal' }, { label: 'MESH', cause: 'buys scale when many domains own data', effect: 'price: a reorg, often underestimated', tone: 'muted' }],
    },
    fr: {
      layout: 'bands',
      axisTop: 'SIMPLE',
      axisBottom: 'LOURD',
      bands: [{ label: 'WAREHOUSE', cause: 'achète la simplicité et la vitesse à créer de la valeur', effect: 'prix : enfermé dans un seul usage', tone: 'outcome' }, { label: 'LAKEHOUSE', cause: 'achète plusieurs usages sur un même stockage ouvert', effect: 'prix : plus de pièces à maintenir', tone: 'signal' }, { label: 'MESH', cause: 'achète l’échelle quand chaque domaine possède ses données', effect: 'prix : une réorganisation souvent sous-estimée', tone: 'muted' }],
    },
    es: {
      layout: 'bands',
      axisTop: 'SIMPLE',
      axisBottom: 'PESADO',
      bands: [{ label: 'WAREHOUSE', cause: 'compra simplicidad y rapidez para dar valor', effect: 'precio: encerrado en un solo uso', tone: 'outcome' }, { label: 'LAKEHOUSE', cause: 'compra varios usos sobre un mismo almacén abierto', effect: 'precio: más piezas que mantener', tone: 'signal' }, { label: 'MESH', cause: 'compra escala cuando cada dominio tiene sus datos', effect: 'precio: reorganización a menudo subestimada', tone: 'muted' }],
    },
  },

  'org-chart-vs-agentic-work': {
    en: {
      layout: 'contrast',
      left: { title: 'THE OLD ORG CHART', sub: 'people do the work, a manager reviews it', steps: ['TASK', 'PERSON'], success: 'DONE', foot: 'one manager, five to eight people who execute' },
      right: { title: 'AGENTS EXECUTE', sub: 'the same chart, none of the new roles', input: 'TASK', outcomes: ['HANDLED', 'WRONG, UNCAUGHT', 'NOBODY OWNS IT'] },
      question: 'OLD CHART: WHO DOES IT?  ·  NEW CHART: WHO CATCHES IT?',
      band: { title: 'THE ROLES NOBODY HIRED FOR', items: ['EXCEPTION PATH', 'OPERATOR', 'CORRECTION LOOP', 'SYSTEM OWNER'], foot: 'no box on the chart holds them' },
    },
    fr: {
      layout: 'contrast',
      left: { title: 'L\'ANCIEN ORGANIGRAMME', sub: 'les gens exécutent, un manager relit', steps: ['TÂCHE', 'PERSONNE'], success: 'FAIT', foot: 'un manager, cinq à huit personnes qui exécutent' },
      right: { title: 'LES AGENTS EXÉCUTENT', sub: 'même organigramme, aucun rôle nouveau', input: 'TÂCHE', outcomes: ['TRAITÉ', 'FAUX, NON VU', 'SANS RESPONSABLE'] },
      question: 'AVANT : QUI LE FAIT ?  ·  MAINTENANT : QUI RATTRAPE ?',
      band: { title: 'LES RÔLES QUE PERSONNE N\'A RECRUTÉS', items: ['VOIE D\'EXCEPTION', 'OPÉRATEUR', 'BOUCLE DE CORRECTION', 'RESPONSABLE SYSTÈME'], foot: 'aucune case ne les porte' },
    },
    es: {
      layout: 'contrast',
      left: { title: 'EL ORGANIGRAMA VIEJO', sub: 'la gente ejecuta, un jefe revisa', steps: ['TAREA', 'PERSONA'], success: 'HECHO', foot: 'un jefe, de cinco a ocho personas que ejecutan' },
      right: { title: 'LOS AGENTES EJECUTAN', sub: 'el mismo organigrama, sin roles nuevos', input: 'TAREA', outcomes: ['RESUELTO', 'MAL, SIN DETECTAR', 'SIN RESPONSABLE'] },
      question: 'ANTES: ¿QUIÉN LO HACE?  ·  AHORA: ¿QUIÉN LO DETECTA?',
      band: { title: 'LOS PUESTOS QUE NADIE CREÓ', items: ['VÍA DE EXCEPCIÓN', 'OPERADOR', 'BUCLE DE CORRECCIÓN', 'DUEÑO DEL SISTEMA'], foot: 'ninguna casilla los contiene' },
    },
  },

  'junior-path-correction-loop': {
    en: {
      layout: 'chain',
      steps: [{ label: 'REVIEW OUTPUTS', sub: 'vs known answers', tone: 'change' }, { label: 'EXCEPTIONS', sub: 'why did it fail?', tone: 'change' }, { label: 'OWN THE TESTS', sub: 'the eval suite', tone: 'signal' }, { label: 'JUDGMENT', sub: 'arrives faster', tone: 'outcome' }],
      note: '100 cases reviewed a week teach more than 12 done by hand',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: 'RELECTURE', sub: 'réponses connues', tone: 'change' }, { label: 'EXCEPTIONS', sub: 'pourquoi ça rate', tone: 'change' }, { label: 'LES TESTS', sub: 'il les maintient', tone: 'signal' }, { label: 'JUGEMENT', sub: 'acquis plus vite', tone: 'outcome' }],
      note: '100 cas relus par semaine apprennent plus que 12 faits à la main',
    },
    es: {
      layout: 'chain',
      steps: [{ label: 'REVISAR', sub: 'vs. lo correcto', tone: 'change' }, { label: 'EXCEPCIONES', sub: '¿por qué falló?', tone: 'change' }, { label: 'LAS PRUEBAS', sub: 'las mantiene', tone: 'signal' }, { label: 'CRITERIO', sub: 'llega antes', tone: 'outcome' }],
      note: '100 casos revisados por semana enseñan más que 12 hechos a mano',
    },
  },

  'agentic-team-four-supports': {
    en: {
      layout: 'supports',
      crown: { title: 'A TEAM BUILT FOR AGENTS', sub: 'four changes, in this order' },
      supports: [{ title: 'THE EXCEPTION PATH', a: 'when the agent cannot,', b: 'who hears it, how fast', tone: 'signal' }, { title: 'THE OPERATOR ROLE', a: 'job spec and criteria', b: 'and a career path', tone: 'change' }, { title: 'THE JUNIOR TRACK', a: 'learning by correcting', b: 'not by executing', tone: 'change' }, { title: 'QUARTERLY REVIEW', a: 'is the structure still', b: 'right for the work?', tone: 'outcome' }],
    },
    fr: {
      layout: 'supports',
      crown: { title: 'UNE ÉQUIPE POUR LES AGENTS', sub: 'quatre changements, dans cet ordre' },
      supports: [{ title: 'LA VOIE D\'EXCEPTION', a: 'quand l\'agent échoue,', b: 'qui l\'apprend, et quand', tone: 'signal' }, { title: 'LE RÔLE D\'OPÉRATEUR', a: 'vraie fiche de poste', b: 'critères, évolution', tone: 'change' }, { title: 'LE PARCOURS JUNIOR', a: 'apprendre en corrigeant', b: 'pas en exécutant', tone: 'change' }, { title: 'REVUE TRIMESTRIELLE', a: 'la structure est-elle', b: 'encore adaptée ?', tone: 'outcome' }],
    },
    es: {
      layout: 'supports',
      crown: { title: 'UN EQUIPO PARA LOS AGENTES', sub: 'cuatro cambios, en este orden' },
      supports: [{ title: 'LA VÍA DE EXCEPCIÓN', a: 'cuando el agente falla,', b: 'quién lo oye y cuándo', tone: 'signal' }, { title: 'EL PUESTO DE OPERADOR', a: 'un puesto de verdad', b: 'criterios y carrera', tone: 'change' }, { title: 'LA VÍA JUNIOR', a: 'aprender corrigiendo', b: 'no ejecutando', tone: 'change' }, { title: 'REVISIÓN TRIMESTRAL', a: '¿sigue la estructura', b: 'sirviendo al trabajo?', tone: 'outcome' }],
    },
  },

  'one-question-many-definitions': {
    en: {
      layout: 'contrast',
      left: { title: 'A HUMAN ANALYST', sub: 'stops and asks which one you meant', steps: ['QUESTION', 'ANALYST'], success: 'ONE ANSWER', foot: 'one definition, agreed before the number is sent' },
      right: { title: 'AN AI MODEL', sub: 'picks a plausible reading and never stops', input: 'QUESTION', outcomes: ['THE RIGHT METRIC', 'A DIFFERENT ONE', 'NOBODY CHECKS'] },
      question: 'NOT A HALLUCINATION — NOBODY EVER WROTE THE DEFINITION DOWN',
      band: { title: 'WHAT THE SCHEMA NEVER SAID', items: ['4 CHURN TABLES', '3 WAYS TO COUNT', 'TRIALS: IN OR OUT?', 'NO NAMED OWNER'], foot: 'ambiguity humans talk around' },
    },
    fr: {
      layout: 'contrast',
      left: { title: 'UN ANALYSTE', sub: 's’arrête et demande quelle définition', steps: ['QUESTION', 'ANALYSTE'], success: 'UNE RÉPONSE', foot: 'une définition, arrêtée avant d’envoyer le chiffre' },
      right: { title: 'UN MODÈLE D’IA', sub: 'choisit une lecture plausible sans s’arrêter', input: 'QUESTION', outcomes: ['LA BONNE MESURE', 'UNE AUTRE MESURE', 'PERSONNE NE VÉRIFIE'] },
      question: 'PAS UNE HALLUCINATION — LA DÉFINITION N’A JAMAIS ÉTÉ ÉCRITE',
      band: { title: 'CE QUE LE SCHÉMA N’A JAMAIS DIT', items: ['4 TABLES CHURN', '3 FAÇONS DE COMPTER', 'ESSAIS : DEDANS ?', 'AUCUN RESPONSABLE'], foot: 'l’ambiguïté qu’on contourne' },
    },
    es: {
      layout: 'contrast',
      left: { title: 'UN ANALISTA', sub: 'se detiene y pregunta a cuál te refieres', steps: ['PREGUNTA', 'ANALISTA'], success: 'UNA RESPUESTA', foot: 'una definición, acordada antes de dar la cifra' },
      right: { title: 'UN MODELO DE IA', sub: 'elige una lectura plausible y no se detiene', input: 'PREGUNTA', outcomes: ['LA MÉTRICA CORRECTA', 'OTRA DISTINTA', 'NADIE LO REVISA'] },
      question: 'NO ES UNA ALUCINACIÓN — NADIE ESCRIBIÓ NUNCA LA DEFINICIÓN',
      band: { title: 'LO QUE EL ESQUEMA NUNCA DIJO', items: ['4 TABLAS DE CHURN', '3 FORMAS DE CONTAR', '¿PRUEBAS DENTRO?', 'SIN RESPONSABLE'], foot: 'la ambigüedad que se esquiva' },
    },
  },

  'semantic-layer-as-contract': {
    en: {
      layout: 'layers',
      layers: [{ label: 'THE WAREHOUSE TABLES', sub: 'joins, levels, exceptions, edge cases', tone: 'muted' }, { label: 'THE SEMANTIC LAYER · THE CONTRACT', sub: 'an owner, versions, tests, machine-read', tone: 'signal' }],
      consumers: ['DASHBOARDS', 'AI AGENTS', 'REPORTS'],
      note: 'agents never query the tables — they ask the layer for the metric',
    },
    fr: {
      layout: 'layers',
      layers: [{ label: 'LES TABLES DU DATA WAREHOUSE', sub: 'jointures, niveaux, cas particuliers', tone: 'muted' }, { label: 'LA COUCHE SÉMANTIQUE · CONTRAT', sub: 'un responsable, des versions, des tests', tone: 'signal' }],
      consumers: ['DASHBOARDS', 'AGENTS IA', 'RAPPORTS'],
      note: 'les agents n’interrogent jamais les tables, ils demandent la mesure',
    },
    es: {
      layout: 'layers',
      layers: [{ label: 'LAS TABLAS DEL DATA WAREHOUSE', sub: 'joins, niveles, casos particulares', tone: 'muted' }, { label: 'LA CAPA SEMÁNTICA · CONTRATO', sub: 'un responsable, versiones, pruebas', tone: 'signal' }],
      consumers: ['DASHBOARDS', 'AGENTES DE IA', 'INFORMES'],
      note: 'los agentes nunca consultan tablas, piden la métrica a la capa',
    },
  },

  'metric-change-like-api-change': {
    en: {
      layout: 'chain',
      steps: [{ label: 'PROPOSED', sub: 'new definition', tone: 'change' }, { label: 'VERSIONED', sub: 'major version', tone: 'signal' }, { label: 'IMPACT LIST', sub: 'who reads it', tone: 'signal' }, { label: 'DEPRECATED', sub: 'no silent swap', tone: 'muted' }, { label: 'TESTS RERUN', sub: 'known answers', tone: 'outcome' }],
      note: 'treat a change to a metric exactly like a breaking API change',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: 'PROPOSITION', sub: 'une définition', tone: 'change' }, { label: 'VERSIONNÉ', sub: 'version majeure', tone: 'signal' }, { label: 'LISTE D’IMPACT', sub: 'qui s’en sert', tone: 'signal' }, { label: 'DÉPRÉCIATION', sub: 'pas en douce', tone: 'muted' }, { label: 'TESTS REJOUÉS', sub: 'réponses connues', tone: 'outcome' }],
      note: 'traiter un changement de mesure comme une rupture d’API',
    },
    es: {
      layout: 'chain',
      steps: [{ label: 'PROPUESTA', sub: 'nueva definición', tone: 'change' }, { label: 'VERSIONADO', sub: 'versión mayor', tone: 'signal' }, { label: 'IMPACTO', sub: 'quién la usa', tone: 'signal' }, { label: 'DEPRECACIÓN', sub: 'nada en silencio', tone: 'muted' }, { label: 'REPETIR TESTS', sub: 'respuestas fijas', tone: 'outcome' }],
      note: 'tratar un cambio de métrica como una ruptura de API',
    },
  },

  'ten-numbers-vs-fifty-tiles': {
    en: {
      layout: 'contrast',
      left: { title: 'THE TEN', sub: 'numbers tied to a decision you must make', steps: ['A NUMBER', 'IT MOVES'], success: 'A DECISION', foot: 'each one has an owner, a band and a consequence' },
      right: { title: 'THE FIFTY', sub: 'every stakeholder added one, nobody removed', input: 'A NUMBER', outcomes: ['SOMEONE ACTS', 'NOBODY BELIEVES IT', 'NOBODY LOOKS'] },
      question: 'A DASHBOARD IS NOT WHAT YOU CAN MEASURE  ·  IT IS WHAT YOU DECIDE',
      band: { title: 'WHAT EARNS A TILE ITS PLACE', items: ['AN OWNER', 'A FORECAST BAND', 'A NAMED ACTION', 'A CONSEQUENCE'], foot: 'ten of these beat fifty tiles' },
    },
    fr: {
      layout: 'contrast',
      left: { title: 'LES DIX', sub: 'des chiffres liés à une décision à prendre', steps: ['UN CHIFFRE', 'IL BOUGE'], success: 'UNE DÉCISION', foot: 'chacun a un responsable, une fourchette, une conséquence' },
      right: { title: 'LES CINQUANTE', sub: 'chacun a ajouté le sien, personne n’en retire', input: 'UN CHIFFRE', outcomes: ['QUELQU’UN AGIT', 'PERSONNE N’Y CROIT', 'PERSONNE NE REGARDE'] },
      question: 'UN DASHBOARD N’EST PAS CE QU’ON MESURE  ·  C’EST CE QU’ON DÉCIDE',
      band: { title: 'CE QUI JUSTIFIE UNE TUILE', items: ['UN RESPONSABLE', 'UNE FOURCHETTE', 'UNE ACTION NOMMÉE', 'UNE CONSÉQUENCE'], foot: 'dix comme ça battent cinquante tuiles' },
    },
    es: {
      layout: 'contrast',
      left: { title: 'LAS DIEZ', sub: 'cifras ligadas a una decisión concreta', steps: ['UNA CIFRA', 'SE MUEVE'], success: 'UNA DECISIÓN', foot: 'cada una con dueño, rango y consecuencia' },
      right: { title: 'LAS CINCUENTA', sub: 'cada área añadió la suya, nadie quitó nada', input: 'UNA CIFRA', outcomes: ['ALGUIEN ACTÚA', 'NADIE SE LA CREE', 'NADIE LA MIRA'] },
      question: 'UN DASHBOARD NO ES LO QUE MIDES  ·  ES LO QUE DECIDES',
      band: { title: 'QUÉ JUSTIFICA UNA CASILLA', items: ['UN DUEÑO', 'UN RANGO PREVISTO', 'UNA ACCIÓN CLARA', 'UNA CONSECUENCIA'], foot: 'diez así ganan a cincuenta casillas' },
    },
  },

  'how-a-metric-earns-its-place': {
    en: {
      layout: 'chain',
      steps: [{ label: 'A TILE', sub: 'on the dashboard', tone: 'muted' }, { label: 'IT MOVES 20%', sub: 'either way', tone: 'signal' }, { label: 'WE DO WHAT?', sub: 'said out loud', tone: 'change' }, { label: 'WHO OWNS IT?', sub: 'a name in 5 sec', tone: 'change' }, { label: 'IT STAYS', sub: 'else it is cut', tone: 'outcome' }],
      note: 'Fail any step and the tile is decoration. The default is deletion.',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: 'UNE TUILE', sub: 'sur le dashboard', tone: 'muted' }, { label: 'BOUGE DE 20 %', sub: 'hausse ou baisse', tone: 'signal' }, { label: 'ON FAIT QUOI ?', sub: 'dit à voix haute', tone: 'change' }, { label: 'QUI LA PORTE ?', sub: 'un nom, en 5 s', tone: 'change' }, { label: 'ELLE RESTE', sub: 'sinon, on coupe', tone: 'outcome' }],
      note: 'Une étape ratée et la tuile est un décor. Par défaut, on supprime.',
    },
    es: {
      layout: 'chain',
      steps: [{ label: 'UNA CASILLA', sub: 'en el dashboard', tone: 'muted' }, { label: 'SE MUEVE 20 %', sub: 'arriba o abajo', tone: 'signal' }, { label: '¿QUÉ HACEMOS?', sub: 'dicho en la sala', tone: 'change' }, { label: '¿DE QUIÉN ES?', sub: 'un nombre, 5 seg', tone: 'change' }, { label: 'SE QUEDA', sub: 'si no, se borra', tone: 'outcome' }],
      note: 'Si falla un paso, la casilla es adorno. Por defecto, se borra.',
    },
  },

  'how-a-dashboard-dies': {
    en: {
      layout: 'bands',
      axisTop: 'THE START',
      axisBottom: 'OVER TIME',
      bands: [{ label: '01 · ONE MORE TILE', cause: 'saying no to a stakeholder costs more than saying yes', effect: 'the tile goes on the board', tone: 'change' }, { label: '02 · NOTHING LEAVES', cause: 'no ritual ever takes a number off the dashboard', effect: 'fifty tiles, none of them decisive', tone: 'signal' }, { label: '03 · IT GETS IGNORED', cause: 'nobody owns the number, so nobody in the room believes it', effect: 'the room learns the dashboard can be ignored', tone: 'muted' }],
    },
    fr: {
      layout: 'bands',
      axisTop: 'AU DÉBUT',
      axisBottom: 'PLUS TARD',
      bands: [{ label: '01 · UNE TUILE DE PLUS', cause: 'dire non à une partie prenante coûte plus cher que dire oui', effect: 'la tuile arrive sur le dashboard', tone: 'change' }, { label: '02 · RIEN NE SORT', cause: 'aucun rituel ne retire jamais un chiffre du dashboard', effect: 'cinquante tuiles, aucune décisive', tone: 'signal' }, { label: '03 · ON L’IGNORE', cause: 'personne ne porte le chiffre, donc personne n’y croit', effect: 'la salle apprend qu’on peut ignorer le dashboard', tone: 'muted' }],
    },
    es: {
      layout: 'bands',
      axisTop: 'AL INICIO',
      axisBottom: 'DESPUÉS',
      bands: [{ label: '01 · UNA CASILLA MÁS', cause: 'decir no a un área sale más caro que decir que sí', effect: 'la casilla entra en el dashboard', tone: 'change' }, { label: '02 · NADA SALE', cause: 'ningún ritual quita nunca una cifra del dashboard', effect: 'cincuenta casillas, ninguna decisiva', tone: 'signal' }, { label: '03 · SE IGNORA', cause: 'la cifra no tiene dueño, así que nadie se la cree', effect: 'la sala aprende que el dashboard se puede ignorar', tone: 'muted' }],
    },
  },

  'data-stack-four-year-eras': {
    en: {
      layout: 'chain',
      steps: [{ label: '2010–2015', sub: 'COSTLY STORAGE', tone: 'muted' }, { label: '2016–2021', sub: 'HUB: WAREHOUSE', tone: 'muted' }, { label: 'NOW', sub: 'READER: HUMAN', tone: 'signal' }, { label: 'NEXT', sub: 'READER: AGENT', tone: 'change' }],
      note: 'Each set of assumptions holds for about four years, not ten.',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: '2010–2015', sub: 'STOCKAGE CHER', tone: 'muted' }, { label: '2016–2021', sub: 'PIVOT: WAREHOUSE', tone: 'muted' }, { label: 'AUJOURD’HUI', sub: 'LECTEUR: HUMAIN', tone: 'signal' }, { label: 'DEMAIN', sub: 'LECTEUR: AGENT', tone: 'change' }],
      note: 'Chaque jeu d’hypothèses tient environ quatre ans, pas dix.',
    },
    es: {
      layout: 'chain',
      steps: [{ label: '2010–2015', sub: 'ALMACENAR: CARO', tone: 'muted' }, { label: '2016–2021', sub: 'EJE: WAREHOUSE', tone: 'muted' }, { label: 'HOY', sub: 'LECTOR: HUMANO', tone: 'signal' }, { label: 'MAÑANA', sub: 'LECTOR: AGENTE', tone: 'change' }],
      note: 'Cada conjunto de supuestos dura unos cuatro años, no diez.',
    },
  },

  'durable-layer-vs-rented-stack': {
    en: {
      layout: 'layers',
      layers: [{ label: 'ENGINES, ORCHESTRATORS, TOOLS', sub: 'rent these — replace without regret', tone: 'muted' }, { label: 'CONTRACTS AND LINEAGE', sub: 'who produces what, for whom', tone: 'change' }, { label: 'SEMANTIC DEFINITIONS', sub: 'what revenue means, as portable code', tone: 'signal' }, { label: 'OPEN FORMATS', sub: 'storage no engine can lock up', tone: 'signal' }],
      consumers: ['DASHBOARDS', 'MODELS', 'AGENTS'],
      note: 'Own the three layers underneath. Rent the top one, feel no loyalty.',
    },
    fr: {
      layout: 'layers',
      layers: [{ label: 'MOTEURS, ORCHESTRATEURS, OUTILS', sub: 'à louer — remplaçables sans regret', tone: 'muted' }, { label: 'CONTRATS ET LINEAGE', sub: 'qui produit quoi, et pour qui', tone: 'change' }, { label: 'DÉFINITIONS SÉMANTIQUES', sub: 'le sens de chiffre d’affaires, en code', tone: 'signal' }, { label: 'FORMATS OUVERTS', sub: 'un stockage qu’aucun moteur n’enferme', tone: 'signal' }],
      consumers: ['DASHBOARDS', 'MODÈLES', 'AGENTS'],
      note: 'Possédez les trois couches du bas. Louez celle du haut, sans loyauté.',
    },
    es: {
      layout: 'layers',
      layers: [{ label: 'MOTORES, ORQUESTADORES, ETC.', sub: 'se alquilan — cámbialos sin apego', tone: 'muted' }, { label: 'CONTRATOS Y LINEAGE', sub: 'quién produce qué y para quién', tone: 'change' }, { label: 'DEFINICIONES SEMÁNTICAS', sub: 'qué significa ingresos, en código', tone: 'signal' }, { label: 'FORMATOS ABIERTOS', sub: 'almacenamiento que nadie encierra', tone: 'signal' }],
      consumers: ['DASHBOARDS', 'MODELOS', 'AGENTES'],
      note: 'Compra las tres capas de abajo. Alquila la de arriba, sin apego.',
    },
  },

  'evolution-budget-vs-big-bang': {
    en: {
      layout: 'contrast',
      left: { title: 'BUDGETED EVOLUTION', sub: '15–20% of platform capacity, every year', steps: ['RETIRE', 'REPLACE'], success: 'UNNOTICED', foot: 'small migrations, one at a time · no programme needed' },
      right: { title: 'DEFERRED', sub: 'the same work, all at once, in year six', input: 'YEAR SIX', outcomes: ['THE WORK GETS DONE', 'AT TRIPLE THE COST', 'LEADERSHIP CHANGES'] },
      question: 'PAY 15–20% A YEAR · OR PAY TRIPLE EVERY FIVE OR SIX YEARS',
    },
    fr: {
      layout: 'contrast',
      left: { title: 'ÉVOLUTION BUDGÉTÉE', sub: '15–20 % de la capacité, chaque année', steps: ['RETIRER', 'REMPLACER'], success: 'INVISIBLE', foot: 'petites migrations en continu · aucun grand programme' },
      right: { title: 'REPORTÉ', sub: 'le même travail, d’un coup, en année six', input: 'ANNÉE SIX', outcomes: ['LE TRAVAIL EST FAIT', 'AU TRIPLE DU PRIX', 'LA DIRECTION CHANGE'] },
      question: 'PAYER 15–20 % PAR AN · OU LE TRIPLE TOUS LES CINQ OU SIX ANS',
    },
    es: {
      layout: 'contrast',
      left: { title: 'PRESUPUESTADO', sub: '15–20 % de la capacidad, cada año', steps: ['RETIRAR', 'SUSTITUIR'], success: 'INVISIBLE', foot: 'migraciones pequeñas y continuas · sin gran programa' },
      right: { title: 'APLAZADO', sub: 'el mismo trabajo, de golpe, en el año seis', input: 'AÑO SEIS', outcomes: ['EL TRABAJO SE HACE', 'AL TRIPLE DE COSTE', 'CAMBIA LA DIRECCIÓN'] },
      question: 'PAGAR 15–20 % AL AÑO · O EL TRIPLE CADA CINCO O SEIS AÑOS',
    },
  },

  'tool-as-feature-vs-product': {
    en: {
      layout: 'contrast',
      left: { title: 'A FEATURE', sub: 'a function someone wired up once', steps: ['AGENT', 'FUNCTION'], success: 'IT RUNS', foot: 'written for one prompt · owned by nobody after' },
      right: { title: 'THE SAME TOOL, LIVE', sub: 'called by agents it was never built for', input: 'TOOL CALL', outcomes: ['DONE', 'WRONG, SILENTLY', 'RETRIED FOREVER'] },
      question: 'A FEATURE ASKS: DOES IT RUN? A PRODUCT ASKS: WHO DEPENDS ON IT?',
      band: { title: 'WHAT MAKES A TOOL A PRODUCT', items: ['AN OWNER', 'A CONTRACT', 'A VERSION', 'USEFUL ERRORS'], foot: 'none of it visible in a demo' },
    },
    fr: {
      layout: 'contrast',
      left: { title: 'UNE FONCTIONNALITÉ', sub: 'une fonction câblée une fois puis oubliée', steps: ['AGENT', 'FONCTION'], success: 'ÇA MARCHE', foot: 'écrite pour un prompt · plus personne derrière' },
      right: { title: 'L’OUTIL EN PRODUCTION', sub: 'appelé par des agents non prévus au départ', input: 'APPEL OUTIL', outcomes: ['TRAITÉ', 'FAUX, EN SILENCE', 'RÉESSAI SANS FIN'] },
      question: 'UNE FONCTIONNALITÉ : ÇA TOURNE ? UN PRODUIT : QUI EN DÉPEND ?',
      band: { title: 'CE QUI FAIT D’UN OUTIL UN PRODUIT', items: ['UN RESPONSABLE', 'UN CONTRAT', 'UNE VERSION', 'DES ERREURS UTILES'], foot: 'rien de tout cela dans une démo' },
    },
    es: {
      layout: 'contrast',
      left: { title: 'UNA FUNCIONALIDAD', sub: 'una función conectada una vez y olvidada', steps: ['AGENTE', 'FUNCIÓN'], success: 'FUNCIONA', foot: 'escrita para un prompt · luego sin responsable' },
      right: { title: 'LA MISMA HERRAMIENTA', sub: 'la llaman agentes para los que no se diseñó', input: 'LLAMADA', outcomes: ['RESUELTO', 'MAL, EN SILENCIO', 'REINTENTO SIN FIN'] },
      question: 'UNA FUNCIONALIDAD: ¿FUNCIONA? UN PRODUCTO: ¿QUIÉN DEPENDE?',
      band: { title: 'DE HERRAMIENTA A PRODUCTO', items: ['UN RESPONSABLE', 'UN CONTRATO', 'UNA VERSIÓN', 'ERRORES ÚTILES'], foot: 'nada de esto se ve en una demo' },
    },
  },

  'tool-error-as-next-instruction': {
    en: {
      layout: 'chain',
      steps: [{ label: 'TOOL REFUSES', sub: 'refund too large', tone: 'change' }, { label: 'THE ERROR TEXT', sub: 'the only clue', tone: 'signal' }, { label: 'MODEL READS IT', sub: 'as instruction', tone: 'signal' }, { label: 'NEXT ACTION', sub: 'escalate or loop', tone: 'outcome' }],
      note: 'Error 500 teaches nothing. Naming the limit and the exit teaches both.',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: 'OUTIL REFUSE', sub: 'plafond dépassé', tone: 'change' }, { label: 'L’ERREUR', sub: 'le seul indice', tone: 'signal' }, { label: 'LE MODÈLE LIT', sub: 'comme un ordre', tone: 'signal' }, { label: 'LA SUITE', sub: 'boucle ou sortie', tone: 'outcome' }],
      note: 'Erreur 500 n’apprend rien. Nommer la limite et l’issue apprend les deux.',
    },
    es: {
      layout: 'chain',
      steps: [{ label: 'RECHAZO', sub: 'supera el límite', tone: 'change' }, { label: 'EL ERROR', sub: 'la única pista', tone: 'signal' }, { label: 'EL MODELO LEE', sub: 'como una orden', tone: 'signal' }, { label: 'LO SIGUIENTE', sub: 'bucle o salida', tone: 'outcome' }],
      note: 'Error 500 no enseña nada. Nombrar el límite y la salida sí enseña.',
    },
  },

  'governed-tool-catalog': {
    en: {
      layout: 'layers',
      layers: [{ label: 'THE COMPANY’S SYSTEMS', sub: 'CRM · billing · data warehouse', tone: 'muted' }, { label: 'THE TOOL ITSELF', sub: 'validation · permissions · audit log', tone: 'signal' }, { label: 'THE CONTRACT', sub: 'what it promises · which version', tone: 'outcome' }],
      consumers: ['SUPPORT AGENT', 'FINANCE AGENT', 'THE NEXT AGENT'],
      note: 'Agents are composed from the catalog, not rebuilt from scratch.',
    },
    fr: {
      layout: 'layers',
      layers: [{ label: 'LES SYSTÈMES DE L’ENTREPRISE', sub: 'CRM · facturation · data warehouse', tone: 'muted' }, { label: 'L’OUTIL LUI-MÊME', sub: 'validation · permissions · traçabilité', tone: 'signal' }, { label: 'LE CONTRAT', sub: 'ce qu’il garantit · quelle version', tone: 'outcome' }],
      consumers: ['AGENT SUPPORT', 'AGENT FINANCE', 'LE PROCHAIN'],
      note: 'On compose les agents à partir du catalogue au lieu de les refaire.',
    },
    es: {
      layout: 'layers',
      layers: [{ label: 'LOS SISTEMAS DE LA EMPRESA', sub: 'CRM · facturación · data warehouse', tone: 'muted' }, { label: 'LA HERRAMIENTA EN SÍ', sub: 'validación · permisos · trazabilidad', tone: 'signal' }, { label: 'EL CONTRATO', sub: 'qué garantiza · qué versión', tone: 'outcome' }],
      consumers: ['AGENTE SOPORTE', 'AGENTE FINANZAS', 'EL SIGUIENTE'],
      note: 'Los agentes se componen del catálogo, no se rehacen desde cero.',
    },
  },

  'data-product-what-held': {
    en: {
      layout: 'supports',
      crown: { title: 'DATA AS A PRODUCT', sub: 'a management system, not an architecture' },
      supports: [{ title: 'ONE OWNER', a: 'one name, not a team', b: 'ambiguity disappears', tone: 'change' }, { title: 'CONTRACTS', a: 'the shape agreed first', b: 'a diff, not a trial', tone: 'signal' }, { title: 'RETIREMENT DATES', a: 'announced in advance', b: 'zombie tables go away', tone: 'signal' }, { title: 'VISIBLE COST', a: 'what each product', b: 'costs to run, monthly', tone: 'outcome' }],
    },
    fr: {
      layout: 'supports',
      crown: { title: 'DATA AS A PRODUCT', sub: 'un système de gestion, pas une architecture' },
      supports: [{ title: 'UN RESPONSABLE', a: 'un nom, pas une équipe', b: 'l’ambiguïté disparaît', tone: 'change' }, { title: 'DES CONTRATS', a: 'la forme convenue', b: 'un diff, pas un procès', tone: 'signal' }, { title: 'DES DATES DE FIN', a: 'annoncées à l’avance', b: 'fin des tables zombies', tone: 'signal' }, { title: 'COÛTS VISIBLES', a: 'ce que chaque produit', b: 'coûte, chaque mois', tone: 'outcome' }],
    },
    es: {
      layout: 'supports',
      crown: { title: 'DATA AS A PRODUCT', sub: 'un sistema de gestión, no una arquitectura' },
      supports: [{ title: 'UN RESPONSABLE', a: 'un nombre, no un equipo', b: 'la ambigüedad se va', tone: 'change' }, { title: 'LOS CONTRATOS', a: 'la forma acordada', b: 'un diff, no un juicio', tone: 'signal' }, { title: 'FECHAS DE FIN', a: 'anunciadas de antemano', b: 'fin de las tablas zombi', tone: 'signal' }, { title: 'COSTE VISIBLE', a: 'lo que cuesta operar', b: 'cada producto, al mes', tone: 'outcome' }],
    },
  },

  'data-product-dropped': {
    en: {
      layout: 'bands',
      axisTop: 'VISIBLE',
      axisBottom: 'INVISIBLE',
      bands: [{ label: '01 · FULL PM CEREMONY', cause: 'roadmaps, interviews and scores for forty products', effect: 'a bureaucracy, not a practice', tone: 'change' }, { label: '02 · CHARGEBACK', cause: 'billing each team for the data products it consumes', effect: 'admin and turf, same decisions', tone: 'outcome' }, { label: '03 · SELF-SERVE FOR ALL', cause: 'assuming every domain will build its own products', effect: 'two never did — a year lost', tone: 'muted' }],
    },
    fr: {
      layout: 'bands',
      axisTop: 'VISIBLE',
      axisBottom: 'INVISIBLE',
      bands: [{ label: '01 · CÉRÉMONIAL PRODUIT', cause: 'roadmaps, entretiens et scores pour quarante produits', effect: 'une bureaucratie, pas une pratique', tone: 'change' }, { label: '02 · REFACTURATION', cause: 'facturer à chaque équipe ce qu’elle consomme', effect: 'de la paperasse, mêmes décisions', tone: 'outcome' }, { label: '03 · TOUS AUTONOMES', cause: 'croire que chaque domaine bâtira ses propres produits', effect: 'deux ne l’ont jamais fait : un an perdu', tone: 'muted' }],
    },
    es: {
      layout: 'bands',
      axisTop: 'VISIBLE',
      axisBottom: 'INVISIBLE',
      bands: [{ label: '01 · CEREMONIAL DE PM', cause: 'hojas de ruta, entrevistas y notas para cuarenta productos', effect: 'una burocracia, no una práctica', tone: 'change' }, { label: '02 · REFACTURACIÓN', cause: 'cobrar a cada equipo lo que consume', effect: 'papeleo y territorio, mismas decisiones', tone: 'outcome' }, { label: '03 · TODOS AUTÓNOMOS', cause: 'dar por hecho que cada dominio hará sus productos', effect: 'dos nunca lo hicieron: un año perdido', tone: 'muted' }],
    },
  },

  'data-product-agents-inherit': {
    en: {
      layout: 'chain',
      steps: [{ label: 'YOUR DATA', sub: 'vague in places', tone: 'muted' }, { label: 'AN AGENT READS', sub: 'no one to ask', tone: 'signal' }, { label: 'AT SCALE', sub: 'before the execs', tone: 'signal' }, { label: 'IT IMPROVISES', sub: 'and sounds sure', tone: 'change' }],
      note: 'Owners, contracts, honest docs: the agent answers instead of guessing',
    },
    fr: {
      layout: 'chain',
      steps: [{ label: 'VOS DONNÉES', sub: 'parfois floues', tone: 'muted' }, { label: 'UN AGENT LIT', sub: 'sans questionner', tone: 'signal' }, { label: 'EN MASSE', sub: 'devant le comex', tone: 'signal' }, { label: 'IL IMPROVISE', sub: 'avec aplomb', tone: 'change' }],
      note: 'Responsable, contrat, documentation honnête : l’agent répond',
    },
    es: {
      layout: 'chain',
      steps: [{ label: 'TUS DATOS', sub: 'a veces ambiguos', tone: 'muted' }, { label: 'UN AGENTE LEE', sub: 'sin preguntar', tone: 'signal' }, { label: 'A ESCALA', sub: 'ante la cúpula', tone: 'signal' }, { label: 'IMPROVISA', sub: 'con aplomo', tone: 'change' }],
      note: 'Responsable, contrato, documentación honesta: el agente responde',
    },
  },
};
