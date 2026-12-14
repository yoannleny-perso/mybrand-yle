import type { CinematicSignal } from '../components/brand/cinematic-contracts';

export type Locale = 'en' | 'fr' | 'es';

export const localizedPath = (locale: Locale, path: string) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return locale === 'en' ? normalizedPath : `/${locale}${normalizedPath === '/' ? '/' : normalizedPath}`;
};

export interface RecruiterHeroCopy {
  availability: string;
  location: string;
  roleLabel: string;
  headline: string;
  summary: string;
  primaryLabel: string;
  secondaryLabel: string;
  portraitAlt: string;
  briefLabel: string;
  fitLabel: string;
  briefAriaLabel: string;
  roleTerm: string;
  roleValue: string;
  scopeTerm: string;
  scopeValue: string;
  reachTerm: string;
  reachValue: string;
  orbitLabel: string;
  decisionTrace: {
    label: string;
    principle: string;
    steps: [
      { label: string; title: string; signal: 'change' },
      { label: string; title: string; signal: 'intelligence' },
      { label: string; title: string; signal: 'outcome' },
    ];
  };
}

export interface AchievementLabels {
  evidence: string;
  sector: string;
  context: string;
  capabilities: string;
}

interface Metric {
  value: string;
  label: string;
}

interface CapabilityItem {
  mandate: string;
  practice: string;
  evidence: string[];
}

interface ThinkingItem {
  label: string;
  title: string;
  slug: string;
}

interface SupportingCase {
  pattern: 'agents' | 'layers' | 'semantic' | 'org';
  tag: string;
  title: string;
  description: string;
  metrics: Metric[];
  slug: string;
}

export interface LocalizedLink {
  label: string;
  href: string;
  external?: boolean;
}

export type LocalizedRichPart = string | (LocalizedLink & { emphasis?: boolean });

interface LocalizedPageMetadata {
  title: string;
  description: string;
  intro: { eyebrow: string; title: string; summary?: string };
}

export interface LegalSegment {
  text: string;
  strong?: boolean;
  href?: string;
}

interface LegalPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  paragraphs: LegalSegment[][];
}

interface LegalPagesCopy {
  privacy: LegalPageCopy;
  imprint: LegalPageCopy;
}

export interface LocalizedPersonalSection {
  id: string;
  kind: string;
}

export interface LocalizedPersonalPage<TSection extends LocalizedPersonalSection = LocalizedPersonalSection> extends LocalizedPageMetadata {
  sections: TSection[];
  primaryCta?: LocalizedLink;
  secondaryCta?: LocalizedLink;
}

type AboutSection =
  | ({ kind: 'biography'; eyebrow: string; body: string[] } & LocalizedPersonalSection)
  | ({ kind: 'principles'; eyebrow: string; title: string; items: Array<{ number: string; title: string; description: string }> } & LocalizedPersonalSection)
  | ({ kind: 'track-record'; eyebrow: string; metrics: Array<Metric & { description: string }> } & LocalizedPersonalSection)
  | ({ kind: 'stack'; eyebrow: string; body: string } & LocalizedPersonalSection)
  | ({ kind: 'writing'; eyebrow: string; items: Array<LocalizedLink & { kind: string }> } & LocalizedPersonalSection)
  | ({ kind: 'closing'; lead: string; title: string } & LocalizedPersonalSection);

interface AboutCopy extends LocalizedPersonalPage<AboutSection> {
  portrait: { alt: string; caption: string; statement: string };
}

interface AboutSourceCopy extends LocalizedPageMetadata {
  portrait: { alt: string; caption: string; statement: string };
  biography: { eyebrow: string; body: string[] };
  principles: { eyebrow: string; title: string; items: Array<{ number: string; title: string; description: string }> };
  trackRecord: { eyebrow: string; metrics: Array<Metric & { description: string }> };
  stack: { eyebrow: string; body: string };
  writing: { eyebrow: string; items: Array<LocalizedLink & { kind: string }> };
  close: { lead: string; title: string; primary: LocalizedLink; secondary: LocalizedLink };
}

type CapabilityPracticeId =
  | 'agentic-ai-architecture'
  | 'data-platforms'
  | 'strategic-data-ops'
  | 'team-orchestration'
  | 'executive-enablement';

interface CapabilityPractice {
  id: CapabilityPracticeId;
  signal: CinematicSignal;
  eyebrow: string;
  title: string;
  body: string;
  diagram: 'agents' | 'medallion' | 'contracts' | 'org' | 'executive';
  deliverablesLabel: string;
  deliverables: string[];
  fitLabel: string;
  fit: string;
  linksLabel: string;
  links: LocalizedLink[];
  missions: string[];
}

interface CapabilitiesCopy extends LocalizedPageMetadata {
  practices: CapabilityPractice[];
  engagement: {
    eyebrow: string;
    title: string;
    summary: string;
    columns: [string, string, string, string];
    modes: Array<{ mode: string; shape: string; duration: string; bestFor: string }>;
    note: { before: string; link: LocalizedLink; after: string };
  };
  close: { title: string; continuation: string; primary: LocalizedLink; secondary: LocalizedLink };
}

interface CapabilitiesSourceCopy extends Omit<CapabilitiesCopy, 'practices'> {
  practices: Array<Omit<CapabilityPractice, 'signal'>>;
}

interface ContactCopy extends LocalizedPageMetadata {
  hiring: { lead: string; body: string; link: LocalizedLink };
  paths: Array<LocalizedLink & { label: string; actionLabel: string; description: string; kind: 'email' | 'linkedin' | 'call' }>;
  messageGuide: { eyebrow: string; intro: string; items: string[]; close: string };
  expectation: string;
  close: { title: string; continuation: string; signature: string; location: string };
}

interface HireCopy extends LocalizedPageMetadata {
  identityLine: string;
  facts: Array<{ label: string; value: string }>;
  fit: { positiveTitle: string; positive: string[]; negativeTitle: string; negative: string[] };
  plan: {
    eyebrow: string;
    title: string;
    summary: string;
    deliverableLabel: string;
    phases: Array<{ id: string; label: string; title: string; items: string[]; deliverable: string }>;
  };
  evidence: { eyebrow: string; title: string; links: Array<LocalizedLink & { label: string; description: string; cta: string }> };
  close: { title: string; primary: LocalizedLink; secondary: LocalizedLink; note: string };
}

type NowSection =
  | ({ kind: 'lead'; before: string; link: LocalizedLink; after: string } & LocalizedPersonalSection)
  | ({ kind: 'focus'; title: string; paragraphs: Array<{ parts: LocalizedRichPart[] }> } & LocalizedPersonalSection)
  | ({ kind: 'availability'; title: string; items: Array<{ label: string; parts: LocalizedRichPart[] }> } & LocalizedPersonalSection)
  | ({ kind: 'reading'; title: string; before: string; book: string; after: string } & LocalizedPersonalSection);

interface NowCopy extends LocalizedPersonalPage<NowSection> {}

interface NowSourceCopy extends LocalizedPageMetadata {
  lead: { before: string; link: LocalizedLink; after: string };
  focus: { title: string; paragraphs: Array<{ parts: LocalizedRichPart[] }> };
  availability: { title: string; items: Array<{ label: string; parts: LocalizedRichPart[] }> };
  reading: { title: string; before: string; book: string; after: string };
  cta: LocalizedLink;
}

interface PersonalPagesCopy {
  about: AboutCopy;
  capabilitiesPage: CapabilitiesCopy;
  contact: ContactCopy;
  hire: HireCopy;
  now: NowCopy;
}

interface LocalizedSiteCopy extends PersonalPagesCopy {
  legal: LegalPagesCopy;
  achievementLabels: AchievementLabels;
  home: {
    title: string;
    description: string;
    hero: RecruiterHeroCopy;
    proof: {
      title: string;
      note: string;
      metrics: Metric[];
    };
    achievements: {
      eyebrow: string;
      heading: string;
      summary: string;
      linkLabel: string;
    };
    capabilities: {
      eyebrow: string;
      heading: string;
      summary: string;
      linkLabel: string;
      evidenceLabel: string;
      items: CapabilityItem[];
    };
    fit: {
      eyebrow: string;
      heading: string;
      summary: string;
      items: string[];
      primaryLabel: string;
      secondaryLabel: string;
    };
    thinking: {
      eyebrow: string;
      heading: string;
      linkLabel: string;
      readLabel: string;
      items: ThinkingItem[];
    };
    close: {
      eyebrow: string;
      heading: string;
      cta: string;
    };
  };
  work: {
    title: string;
    description: string;
    intro: {
      eyebrow: string;
      heading: string;
      summary: string;
    };
    register: {
      eyebrow: string;
      heading: string;
      summary: string;
    };
    supporting: {
      heading: string;
      summary: string;
      cards: SupportingCase[];
    };
    close: {
      heading: string;
      cta: string;
    };
  };
}

const aboutPageSources: Record<Locale, AboutSourceCopy> = {
  en: {
    title: 'About — Yoann Leny',
    description: 'How Yoann Leny leads data teams, designs platforms and puts AI agents to work across three regions.',
    intro: { eyebrow: 'ABOUT', title: 'Yoann Leny, data and AI leader.', summary: 'I design the platforms, lead the teams and help executives use the results.' },
    portrait: { alt: 'Yoann Leny', caption: 'YOANN LENY · BORDEAUX, FRANCE', statement: 'A useful system starts with a question. Who will make a different decision with this information?' },
    biography: {
      eyebrow: '01 — BIOGRAPHY',
      body: [
        'Over the past decade I’ve seen teams with working dashboards, reliable data and capable models still struggle to make a decision. Often two departments use the same word for different things. Sorting that out is as much a part of my job as building the platform.',
        'I started by building data warehouses for teams that needed answers in minutes. Keeping those answers reliable as the business changed led me to medallion architectures, semantic layers and explicit contracts between the teams producing and using the data.',
        'When language models became practical, I started designing systems where several agents could work together. Each agent needs a defined role, a record of its actions and clear rules for when a person must intervene. The quality of the underlying data matters just as much as it does in analytics.',
        'As VP of Data Operations, I’ve led more than 40 specialists across three regions. My responsibilities spanned the platforms, the way we organized the work and the information executives used to steer it.',
        'I write down what I learn in the concept library. The comparisons draw on tools I’ve deployed. If your experience points in a different direction, I’d like to hear about it.',
        'I live in Bordeaux and work with leadership teams in France, the UK and elsewhere in Europe and North America. I usually take on one major rebuild and one or two advisory assignments each year.',
      ],
    },
    principles: {
      eyebrow: '02 — PRINCIPLES', title: 'How I work.', items: [
        { number: '01', title: 'Make the system legible.', description: "If a CEO cannot see how decisions are made, the system isn't finished yet." },
        { number: '02', title: 'Treat data as a product.', description: 'Give every dataset an owner, a service commitment and a plan for retirement.' },
        { number: '03', title: 'Set limits before scaling up.', description: 'Build permission checks into the tools an agent can use.' },
        { number: '04', title: 'Hire people who see the whole system.', description: 'I ask candidates how a change in one team affects another. The tools will change.' },
        { number: '05', title: 'Remove more than you add.', description: 'Every report we retire frees up time to maintain the ones people use.' },
      ],
    },
    trackRecord: { eyebrow: '03 — TRACK RECORD', metrics: [
      { label: 'REVENUE IMPACT', value: '$13M+', description: 'Cumulative impact across data and AI engagements, measured at the P&L level — not modeled.' },
      { label: 'TEAM SIZE', value: '40+', description: 'Specialists I led across data engineering, analytics, AI and related disciplines.' },
      { label: 'REGIONS LED', value: '3', description: 'Europe, UK, and a third regional hub, managed in parallel.' },
      { label: 'EFFICIENCY', value: '+15%', description: 'Increase in team utilization after introducing the skills tracker for 40 people.' },
      { label: 'SPEED TO VALUE', value: '9 months', description: 'Time from kickoff to payback on the enterprise medallion platform.' },
      { label: 'RELIABILITY', value: '0', description: 'KPI drift incidents in production after introducing the AI-ready semantic layer.' },
    ] },
    stack: { eyebrow: '04 — TECHNOLOGIES', body: 'I use Databricks, Snowflake and BigQuery for storage and compute, Airflow and Dagster for orchestration, and dbt for transformations. Cube and LookML define shared metrics. I use Monte Carlo for observability, Lightdash for analysis, and LangGraph, CrewAI or custom workflows for agents. I work across AWS, Google Cloud and Azure.' },
    writing: { eyebrow: '05 — WRITING', items: [
      { label: 'Why most AI demos never reach production', href: '/insights/why-most-agent-demos-collapse-in-production', kind: 'essay' },
      { label: 'The medallion architecture, decoded', href: '/concepts/medallion-architecture', kind: 'concept' },
      { label: 'Choosing between a lake, a warehouse and a lakehouse', href: '/concepts/data-lake-vs-warehouse-vs-lakehouse', kind: 'concept' },
      { label: 'The semantic layer is the new data API', href: '/insights/the-semantic-layer-is-the-new-data-api', kind: 'essay' },
      { label: 'Designing teams for agentic operations', href: '/insights/designing-teams-for-agentic-operations', kind: 'essay' },
      { label: 'Lakehouse, warehouse, mesh — what actually changes', href: '/insights/lakehouse-warehouse-mesh', kind: 'essay' },
    ] },
    close: { lead: 'Where does your team get stuck between a number and a decision?', title: "Let's talk.", primary: { label: 'Request a 30-minute call →', href: '/contact' }, secondary: { label: 'Or send a direct email', href: 'mailto:yoann.leny@gmail.com' } },
  },
  fr: {
    title: 'À propos — Yoann Leny',
    description: 'Mon parcours à la direction d’équipes de données, de la conception des plateformes à la mise en production d’agents IA dans trois régions.',
    intro: { eyebrow: 'À PROPOS', title: 'Yoann Leny, directeur des données et de l’IA.', summary: 'Je conçois des plateformes, je dirige les équipes qui les font vivre et j’aide les dirigeants à exploiter les résultats.' },
    portrait: { alt: 'Yoann Leny', caption: 'YOANN LENY · BORDEAUX, FRANCE', statement: 'Pour concevoir un système utile, je commence par une question. Qui prendra une décision différente grâce à cette information ?' },
    biography: { eyebrow: '01 — BIOGRAPHIE', body: [
      'En dix ans, j’ai vu des équipes disposer de tableaux de bord, de données fiables et de modèles performants sans parvenir à trancher. Souvent, deux services emploient le même mot pour désigner deux réalités différentes. Lever cette ambiguïté fait autant partie de mon métier que construire la plateforme.',
      'J’ai commencé par construire des entrepôts de données pour des équipes qui avaient besoin de réponses en quelques minutes. Pour préserver la fiabilité des résultats au fil des évolutions de l’entreprise, j’ai adopté l’architecture en médaillon, les couches sémantiques et les contrats entre producteurs et utilisateurs des données.',
      'Quand les modèles de langage sont devenus utilisables en entreprise, j’ai conçu des systèmes où plusieurs agents coopèrent. Chacun a un rôle précis. Ses actions sont consignées et des règles indiquent quand une personne doit intervenir. La qualité des données reste aussi importante qu’en analyse décisionnelle.',
      'En tant que VP Data Operations, j’ai dirigé plus de 40 spécialistes répartis dans trois régions. J’étais responsable des plateformes, de l’organisation du travail et des indicateurs utilisés par la direction pour piloter l’activité.',
      'Dans la bibliothèque de concepts, je partage les enseignements de ces projets et je compare les outils que j’ai déployés. Si votre expérience vous a conduit à d’autres conclusions, j’aimerais en discuter.',
      'Je vis à Bordeaux. Je travaille principalement avec des équipes de direction en France et au Royaume-Uni, et ponctuellement ailleurs en Europe et en Amérique du Nord. Je mène en général une refonte d’envergure et une ou deux missions de conseil par an.',
    ] },
    principles: { eyebrow: '02 — PRINCIPES', title: 'Ma méthode de travail.', items: [
      { number: '01', title: 'Rendre le système lisible.', description: "Si un PDG ne peut pas voir comment les décisions sont prises, le système n'est pas encore terminé." },
      { number: '02', title: 'Traiter la donnée comme un produit.', description: 'Chaque jeu de données a un responsable, un engagement de service et une procédure de retrait.' },
      { number: '03', title: 'Définir les limites des agents avant de généraliser leur usage.', description: 'Intégrez les contrôles d’autorisation aux outils accessibles aux agents.' },
      { number: '04', title: 'Recruter pour la vision d’ensemble.', description: 'Je demande aux candidats comment une décision prise dans une équipe se répercute sur les autres.' },
      { number: '05', title: "Retirer plus qu'on n'ajoute.", description: 'Chaque rapport supprimé libère du temps pour améliorer ceux qui sont utiles.' },
    ] },
    trackRecord: { eyebrow: '03 — RÉSULTATS', metrics: [
      { label: 'IMPACT SUR LES REVENUS', value: '13 M$+', description: "Impact cumulé sur les projets de données et d'IA, mesuré au niveau du compte de résultat — pas modélisé." },
      { label: 'TAILLE DE L’ÉQUIPE', value: '40+', description: 'Spécialistes que j’ai dirigés en ingénierie des données, en analyse, en IA et dans les métiers associés.' },
      { label: 'RÉGIONS DIRIGÉES', value: '3', description: 'Europe, Royaume-Uni, et un troisième pôle régional gérés en parallèle.' },
      { label: 'PRODUCTIVITÉ', value: '+15%', description: 'Hausse du taux d’affectation aux missions après la mise en place du suivi des compétences pour 40 personnes.' },
      { label: 'DÉLAI DE RENTABILISATION', value: '9 mois', description: 'Délai entre le lancement de la refonte de la plateforme en médaillon et le retour sur investissement.' },
      { label: 'FIABILITÉ', value: '0', description: "Incidents de dérive de KPI en production après l'introduction de la couche sémantique prête pour l'IA." },
    ] },
    stack: { eyebrow: '04 — TECHNOLOGIES', body: 'Je travaille sur Databricks, Snowflake et BigQuery. J’utilise Airflow et Dagster pour l’orchestration, dbt pour les transformations, Cube et LookML pour définir les indicateurs, Monte Carlo pour la supervision et Lightdash pour l’analyse. Pour les agents IA, je m’appuie sur LangGraph, CrewAI ou des développements sur mesure. J’interviens sur AWS, Google Cloud et Azure.' },
    writing: { eyebrow: '05 — RÉFLEXIONS', items: [
      { label: "Pourquoi la plupart des démos d’IA n’arrivent jamais en production", href: '/fr/insights/why-most-agent-demos-collapse-in-production', kind: 'essai' },
      { label: "Comprendre l’architecture en médaillon", href: '/fr/concepts/medallion-architecture', kind: 'concept' },
      { label: 'Choisir entre un lac de données, un entrepôt et un lakehouse', href: '/fr/concepts/data-lake-vs-warehouse-vs-lakehouse', kind: 'concept' },
      { label: 'La couche sémantique est la nouvelle API de données', href: '/fr/insights/the-semantic-layer-is-the-new-data-api', kind: 'essai' },
      { label: 'Concevoir des équipes pour des opérations agentiques', href: '/fr/insights/designing-teams-for-agentic-operations', kind: 'essai' },
      { label: 'Lakehouse, entrepôt, data mesh — qu’est-ce qui change ?', href: '/fr/insights/lakehouse-warehouse-mesh', kind: 'essai' },
    ] },
    close: { lead: 'Qu’est-ce qui freine le passage des chiffres à la décision dans votre équipe ?', title: 'Discutons-en.', primary: { label: 'Demander un échange de 30 minutes →', href: '/fr/contact' }, secondary: { label: "Ou m'envoyer un e-mail direct", href: 'mailto:yoann.leny@gmail.com' } },
  },
  es: {
    title: 'Sobre mí — Yoann Leny',
    description: 'Mi trayectoria al frente de equipos de datos, desde el diseño de plataformas hasta la puesta en producción de agentes de IA en tres regiones.',
    intro: { eyebrow: 'SOBRE MÍ', title: 'Yoann Leny, director de datos e IA.', summary: 'Diseño plataformas, dirijo los equipos que las mantienen y ayudo a la dirección a aprovechar los resultados.' },
    portrait: { alt: 'Yoann Leny', caption: 'YOANN LENY · BURDEOS, FRANCIA', statement: 'Para diseñar un sistema útil empiezo por una pregunta. ¿Quién tomará una decisión distinta con esta información?' },
    biography: { eyebrow: '01 — BIOGRAFÍA', body: [
      'En la última década he visto equipos con paneles de control, datos fiables y buenos modelos que aun así tenían dificultades para decidir. A menudo, dos departamentos usaban la misma palabra para referirse a cosas distintas. Aclarar esa diferencia forma parte de mi trabajo tanto como construir la plataforma.',
      'Empecé creando almacenes de datos para equipos que necesitaban respuestas en minutos. Para mantener la fiabilidad de esas respuestas a medida que cambiaba la empresa, adopté la arquitectura de medallón, las capas semánticas y los contratos entre quienes producen y utilizan los datos.',
      'Cuando los modelos de lenguaje empezaron a tener aplicaciones prácticas, diseñé sistemas en los que colaboran varios agentes. Cada uno tiene una función concreta, un registro de sus acciones y reglas claras sobre cuándo debe intervenir una persona. La calidad de los datos importa tanto como en el análisis tradicional.',
      'Como vicepresidente de Operaciones de Datos, he dirigido a más de 40 especialistas en tres regiones. Me encargaba de las plataformas, la organización del trabajo y los indicadores que utilizaba la dirección para tomar decisiones.',
      'En la biblioteca de conceptos comparto lo aprendido y comparo las herramientas que he utilizado en producción. Si tu experiencia te ha llevado a otras conclusiones, me gustaría conocerlas.',
      'Vivo en Burdeos y trabajo con equipos directivos de Francia, el Reino Unido y, en proyectos concretos, de otros países de Europa y Norteamérica. Suelo asumir una renovación importante y una o dos misiones de asesoría al año.',
    ] },
    principles: { eyebrow: '02 — PRINCIPIOS', title: 'Cómo trabajo.', items: [
      { number: '01', title: 'Hacer legible el sistema.', description: 'Si un CEO no puede ver cómo se toman las decisiones, el sistema aún no está terminado.' },
      { number: '02', title: 'Tratar los datos como un producto.', description: 'Cada conjunto de datos tiene un responsable, un compromiso de servicio y un plan de retirada.' },
      { number: '03', title: 'Definir los límites de los agentes antes de ampliar su uso.', description: 'Incorpora controles de permisos en las herramientas que usan los agentes.' },
      { number: '04', title: 'Buscar personas con visión de conjunto.', description: 'Pregunto a cada candidato cómo afectaría a otros equipos un cambio en el suyo.' },
      { number: '05', title: 'Eliminar más de lo que se añade.', description: 'Retirar un informe deja más tiempo para mejorar los que sí se usan.' },
    ] },
    trackRecord: { eyebrow: '03 — TRAYECTORIA', metrics: [
      { label: 'IMPACTO EN INGRESOS', value: '$13M+', description: 'Impacto acumulado en proyectos de datos e IA, medido a nivel de pérdidas y ganancias — no modelado.' },
      { label: 'TAMAÑO DEL EQUIPO', value: '40+', description: 'Especialistas que dirigí en ingeniería de datos, analítica, IA y áreas afines.' },
      { label: 'REGIONES LIDERADAS', value: '3', description: 'Europa, Reino Unido y un tercer nodo regional gestionados en paralelo.' },
      { label: 'EFICIENCIA', value: '+15%', description: 'Aumento de la tasa de asignación a proyectos tras implantar el seguimiento de competencias para 40 personas.' },
      { label: 'TIEMPO DE AMORTIZACIÓN', value: '9 meses', description: 'Tiempo transcurrido desde el inicio del proyecto de arquitectura de medallón hasta recuperar la inversión.' },
      { label: 'FIABILIDAD', value: '0', description: 'Incidentes de desviación de KPI en producción tras introducir la capa semántica lista para IA.' },
    ] },
    stack: { eyebrow: '04 — TECNOLOGÍAS', body: 'Trabajo con Databricks, Snowflake y BigQuery. Uso Airflow y Dagster para la orquestación, dbt para las transformaciones, Cube y LookML para definir métricas, Monte Carlo para la supervisión y Lightdash para el análisis. Para los agentes utilizo LangGraph, CrewAI o flujos propios. Trabajo con AWS, Google Cloud y Azure.' },
    writing: { eyebrow: '05 — PUBLICACIONES', items: [
      { label: 'Por qué la mayoría de las demos de IA nunca llegan a producción', href: '/es/insights/why-most-agent-demos-collapse-in-production', kind: 'ensayo' },
      { label: 'Cómo funciona la arquitectura de medallón', href: '/es/concepts/medallion-architecture', kind: 'concepto' },
      { label: 'Cómo elegir entre un lago de datos, un almacén y un lakehouse', href: '/es/concepts/data-lake-vs-warehouse-vs-lakehouse', kind: 'concepto' },
      { label: 'La capa semántica es la nueva API de datos', href: '/es/insights/the-semantic-layer-is-the-new-data-api', kind: 'ensayo' },
      { label: 'Diseño de equipos para operaciones agénticas', href: '/es/insights/designing-teams-for-agentic-operations', kind: 'ensayo' },
      { label: 'Lakehouse, almacén de datos y data mesh', href: '/es/insights/lakehouse-warehouse-mesh', kind: 'ensayo' },
    ] },
    close: { lead: '¿Qué le impide a tu equipo pasar de las cifras a una decisión?', title: 'Hablemos.', primary: { label: 'Solicitar una llamada de 30 minutos →', href: '/es/contact' }, secondary: { label: 'O enviar un correo electrónico directo', href: 'mailto:yoann.leny@gmail.com' } },
  },
};

const aboutPages = Object.fromEntries(Object.entries(aboutPageSources).map(([locale, page]) => [locale, {
  title: page.title,
  description: page.description,
  intro: page.intro,
  portrait: page.portrait,
  primaryCta: page.close.primary,
  secondaryCta: page.close.secondary,
  sections: [
    { id: 'bio', kind: 'biography', ...page.biography },
    { id: 'principles', kind: 'principles', ...page.principles },
    { id: 'track-record', kind: 'track-record', ...page.trackRecord },
    { id: 'stack', kind: 'stack', ...page.stack },
    { id: 'writing', kind: 'writing', ...page.writing },
    { id: 'closing', kind: 'closing', lead: page.close.lead, title: page.close.title },
  ],
}])) as Record<Locale, AboutCopy>;

const contactPages: Record<Locale, ContactCopy> = {
  en: {
    title: 'Contact — Yoann Leny',
    description: 'Email Yoann Leny, connect on LinkedIn or request a 30-minute conversation about a role or a project.',
    intro: { eyebrow: 'CONTACT', title: 'Get in touch.', summary: 'I read every message myself. Email is usually the quickest way to reach me.' },
    hiring: { lead: 'Hiring?', body: 'For the leadership roles I’m considering and my first 90 days, see', link: { label: 'my hiring page', href: '/hire' } },
    paths: [
      { kind: 'email', label: 'DIRECT EMAIL', actionLabel: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com', description: 'Send a role description, a project brief or a longer introduction.' },
      { kind: 'linkedin', label: 'LINKEDIN', actionLabel: 'Yoann Leny on LinkedIn', href: 'https://www.linkedin.com/in/yoann-leny-10144b37/', external: true, description: 'For introductions and professional connections. I check email more often.' },
      { kind: 'call', label: '30-MINUTE CALL', actionLabel: 'Request a slot', href: 'mailto:yoann.leny@gmail.com?subject=30-minute%20call%20request', description: 'This opens an email. Suggest a time and include your time zone and the topic you’d like to discuss.' },
    ],
    messageGuide: { eyebrow: 'What to include', intro: 'These four details help me give you a useful answer.', items: ['Your industry, company size and stage of growth.', 'What you’ve already tried.', 'The decision you need to make.', 'Your target date.'], close: 'A few sentences are enough. We can cover the details when we speak.' },
    expectation: 'I read messages within 24 hours on weekdays and usually reply within 48 hours. If I can’t help, I’ll try to point you to someone who can.',
    close: { title: 'Quiet conversations.', continuation: 'Better systems.', signature: '— Yoann', location: 'Bordeaux, France · English, French and Spanish' },
  },
  fr: {
    title: 'Contact — Yoann Leny',
    description: 'Écrivez-moi, retrouvez-moi sur LinkedIn ou demandez un échange de 30 minutes au sujet d’un poste ou d’un projet.',
    intro: { eyebrow: 'CONTACT', title: 'Parlons de votre projet.', summary: 'Je lis chaque message moi-même. Le plus rapide est généralement de m’écrire par e-mail.' },
    hiring: { lead: 'Vous recrutez ?', body: 'Pour connaître les postes de direction que je recherche et mon plan pour les 90 premiers jours, consultez', link: { label: 'mon profil de candidat', href: '/fr/hire' } },
    paths: [
      { kind: 'email', label: 'E-MAIL DIRECT', actionLabel: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com', description: 'Envoyez-moi une fiche de poste, une présentation de votre projet ou un message détaillé.' },
      { kind: 'linkedin', label: 'LINKEDIN', actionLabel: 'Yoann Leny sur LinkedIn', href: 'https://www.linkedin.com/in/yoann-leny-10144b37/', external: true, description: 'Pour faire connaissance et rester en contact. Je consulte plus souvent mes e-mails.' },
      { kind: 'call', label: 'APPEL DE 30 MINUTES', actionLabel: 'Demander un créneau', href: 'mailto:yoann.leny@gmail.com?subject=Demande%20d%27appel%20de%2030%20minutes', description: 'Un e-mail s’ouvrira. Proposez un horaire en précisant votre fuseau horaire et le sujet de l’échange.' },
    ],
    messageGuide: { eyebrow: 'Votre premier message', intro: 'Ces quatre précisions m’aideront à vous répondre utilement.', items: ['Votre secteur, la taille de l’entreprise et son stade de développement.', 'Ce que vous avez déjà essayé.', 'La décision que vous devez prendre.', 'L’échéance que vous visez.'], close: 'Quelques phrases suffisent. Nous pourrons approfondir de vive voix.' },
    expectation: 'En semaine, je lis les messages sous 24 heures et je réponds généralement sous 48 heures. Si je ne peux pas vous aider, j’essaierai de vous orienter vers la bonne personne.',
    close: { title: 'Discussions calmes.', continuation: 'Meilleurs systèmes.', signature: '— Yoann', location: 'Bordeaux, France · Français, anglais et espagnol' },
  },
  es: {
    title: 'Contacto — Yoann Leny',
    description: 'Escríbeme, contacta conmigo en LinkedIn o solicita una llamada de 30 minutos para hablar de un puesto o proyecto.',
    intro: { eyebrow: 'CONTACTO', title: 'Hablemos de tu proyecto.', summary: 'Leo personalmente cada mensaje. El correo suele ser la forma más rápida de contactarme.' },
    hiring: { lead: '¿Buscas a alguien para tu equipo?', body: 'Para conocer los puestos de dirección que me interesan y mi plan para los primeros 90 días, consulta', link: { label: 'mi perfil profesional', href: '/es/hire' } },
    paths: [
      { kind: 'email', label: 'CORREO DIRECTO', actionLabel: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com', description: 'Envíame la descripción de un puesto, un resumen del proyecto o un mensaje más detallado.' },
      { kind: 'linkedin', label: 'LINKEDIN', actionLabel: 'Yoann Leny en LinkedIn', href: 'https://www.linkedin.com/in/yoann-leny-10144b37/', external: true, description: 'Para presentarnos y mantener el contacto. Consulto el correo con más frecuencia.' },
      { kind: 'call', label: 'LLAMADA DE 30 MINUTOS', actionLabel: 'Solicitar un horario', href: 'mailto:yoann.leny@gmail.com?subject=Solicitud%20de%20llamada%20de%2030%20minutos', description: 'Se abrirá tu correo. Propón una hora e indica tu zona horaria y el tema que te gustaría tratar.' },
    ],
    messageGuide: { eyebrow: 'Tu primer mensaje', intro: 'Estos cuatro datos me ayudan a darte una respuesta útil.', items: ['El sector, el tamaño de la empresa y su etapa de crecimiento.', 'Qué has probado hasta ahora.', 'Qué decisión necesitas tomar.', 'Para cuándo lo necesitas.'], close: 'Bastan unas frases. Podemos entrar en detalles cuando hablemos.' },
    expectation: 'De lunes a viernes leo los mensajes en un plazo de 24 horas y suelo responder en 48. Si no puedo ayudarte, intentaré ponerte en contacto con alguien que pueda hacerlo.',
    close: { title: 'Conversaciones tranquilas.', continuation: 'Mejores sistemas.', signature: '— Yoann', location: 'Burdeos, Francia · Español, francés e inglés' },
  },
};

const nowPageSources: Record<Locale, NowSourceCopy> = {
  en: {
    title: 'Now — Yoann Leny', description: 'An update from Bordeaux on my work, reading and the roles that interest me.',
    intro: { eyebrow: 'July 2026 update', title: 'A note from Bordeaux.' },
    lead: { before: 'I use this', link: { label: 'now page', href: 'https://nownownow.com/about', external: true }, after: ' to share what has my attention. Please contact me for current availability.' },
    focus: { title: 'Recent work', paragraphs: [
      { parts: ['In July I was finishing a 12-month project for a global company. We built a medallion lakehouse and AI agents with checks enforced in code. The next step was handing operations over to the permanent platform team.'] },
      { parts: ['I’ve also been expanding the ', { label: 'Concept Library', href: '/concepts' }, ' with examples of how AI agents work in production.'] },
    ] },
    availability: { title: 'Availability', items: [
      { label: 'Leadership roles:', parts: [' I’m interested in VP of Data and Head of Data & AI roles that involve building or reorganizing a team. See ', { label: 'my hiring page', href: '/hire' }, '.'] },
      { label: 'Start date', parts: [' — Please get in touch to confirm timing and notice periods.'] },
    ] },
    reading: { title: 'Reading', before: 'I’m revisiting ', book: 'Thinking in Systems', after: ' by Donella Meadows and reading about the Model Context Protocol (MCP) in multi-agent systems.' },
    cta: { label: 'Start a conversation →', href: '/contact' },
  },
  fr: {
    title: 'En ce moment — Yoann Leny', description: 'Mes projets, mes lectures et les postes qui m’intéressent, depuis Bordeaux.',
    intro: { eyebrow: 'Point d’étape de juillet 2026', title: 'Quelques nouvelles de Bordeaux.' },
    lead: { before: 'Sur cette', link: { label: 'page d’actualité', href: 'https://nownownow.com/about', external: true }, after: ', je partage mes priorités. Pour connaître mes disponibilités, écrivez-moi directement.' },
    focus: { title: 'Projets récents', paragraphs: [
      { parts: ['En juillet, je terminais une mission de douze mois pour un groupe international. Nous avions construit un lakehouse en médaillon et des agents IA dont les actions sont contrôlées par le code. L’étape suivante consistait à passer le relais à l’équipe plateforme permanente.'] },
      { parts: ['Je continue aussi à enrichir la ', { label: 'Bibliothèque de concepts', href: '/fr/concepts' }, ' avec des exemples d’agents IA en production.'] },
    ] },
    availability: { title: 'Disponibilité', items: [
      { label: 'Postes de direction :', parts: [' Je recherche un poste de VP Data ou de Head of Data & AI avec une équipe à construire ou à réorganiser. Retrouvez les détails sur ', { label: 'mon profil de candidat', href: '/fr/hire' }, '.'] },
      { label: 'Prise de poste', parts: [' — Contactez-moi pour préciser la date et le délai de préavis.'] },
    ] },
    reading: { title: 'Lectures', before: 'Je relis ', book: 'Thinking in Systems', after: ' de Donella Meadows et je m’intéresse à l’usage du protocole MCP dans les systèmes multi-agents.' },
    cta: { label: 'Démarrer une conversation →', href: '/fr/contact' },
  },
  es: {
    title: 'Ahora — Yoann Leny', description: 'Mis proyectos, lecturas y los puestos que me interesan, desde Burdeos.',
    intro: { eyebrow: 'Actualización de julio de 2026', title: 'Noticias desde Burdeos.' },
    lead: { before: 'En esta', link: { label: 'página de actualidad', href: 'https://nownownow.com/about', external: true }, after: ' comparto mis prioridades. Escríbeme para confirmar mi disponibilidad.' },
    focus: { title: 'Proyectos recientes', paragraphs: [
      { parts: ['En julio estaba terminando un proyecto de doce meses para un grupo internacional. Creamos un lakehouse con arquitectura de medallón y agentes de IA con controles en el código. El siguiente paso era transferir la gestión al equipo permanente de plataforma.'] },
      { parts: ['También sigo ampliando la ', { label: 'Biblioteca de conceptos', href: '/es/concepts' }, ' con ejemplos de agentes de IA en producción.'] },
    ] },
    availability: { title: 'Disponibilidad', items: [
      { label: 'Puestos de dirección —', parts: [' Me interesan puestos de dirección de datos e IA en los que pueda crear o reorganizar un equipo. Encontrarás más información en ', { label: 'mi perfil profesional', href: '/es/hire' }, '.'] },
      { label: 'Fecha de incorporación', parts: [' — Escríbeme para confirmar la fecha y el preaviso.'] },
    ] },
    reading: { title: 'Lecturas', before: 'Estoy releyendo ', book: 'Thinking in Systems', after: ' de Donella Meadows y leyendo sobre el protocolo MCP en sistemas multiagente.' },
    cta: { label: 'Iniciar una conversación →', href: '/es/contact' },
  },
};

const nowPages = Object.fromEntries(Object.entries(nowPageSources).map(([locale, page]) => [locale, {
  title: page.title,
  description: page.description,
  intro: page.intro,
  primaryCta: page.cta,
  sections: [
    { id: 'lead', kind: 'lead', ...page.lead },
    { id: 'focus', kind: 'focus', ...page.focus },
    { id: 'availability', kind: 'availability', ...page.availability },
    { id: 'reading', kind: 'reading', ...page.reading },
  ],
}])) as Record<Locale, NowCopy>;

const hirePages: Record<Locale, HireCopy> = {
  en: {
    title: 'Hire — Yoann Leny', description: 'The leadership roles I’m considering, where I work and what I would do in my first 90 days.',
    intro: { eyebrow: 'FOR RECRUITERS & HIRING TEAMS', title: 'My approach to leading a data team.', summary: 'I’m looking for a senior role where I can build or reorganize a data and AI function. Here’s the scope I’m looking for and how I would spend my first three months.' },
    identityLine: 'YOANN LENY · BORDEAUX, FR',
    facts: [
      { label: 'Target roles', value: 'VP Data · Head of Data & AI · Chief Data Officer' },
      { label: 'Base & mobility', value: 'Bordeaux, France · Remote work with regular travel in Europe and North America' },
      { label: 'Languages', value: 'English · French · Spanish' },
      { label: 'Availability', value: 'Full time, subject to notice' },
    ],
    fit: { positiveTitle: 'When I can help', positive: ['Your team has plenty of tools but people still question the numbers.', 'The board wants AI agents in production, with budgets and clear accountability.', 'Your team of 10 to 60 people needs a clearer way to divide the work.', 'You want a leader who stays responsible for the systems after launch.'], negativeTitle: 'When I would decline', negative: ['The role is limited to keeping existing dashboards running.', 'The AI work ends at the board demo, with no plans for evaluation or governance.', 'I’d be accountable for results without the authority to change how the team works.'] },
    plan: {
      eyebrow: 'Taking the lead', title: 'My first 90 days.', summary: 'Open each phase to see the work I’d do with the team and what you’d have at the end of the month.', deliverableLabel: 'Deliverable',
      phases: [
        { id: 'phase-1', label: 'Days 1–30', title: 'Listen and identify the main obstacle', items: ['Meet each direct report, key partners and the team’s toughest internal critics.', 'Map the real system: data flows, decision flows, and where they diverge from the org chart.', 'Check how much each platform and AI project costs, who owns it and how reliable the results are.', 'Identify which obstacle costs the team the most time and why.'], deliverable: "A written diagnostic the executive team can argue with: what works, what doesn't, what it costs, and the one constraint I propose we attack first." },
        { id: 'phase-2', label: 'Days 31–60', title: 'Fix one visible problem and agree on a design', items: ['Resolve a discrepancy between dashboards, define a metric contract or add a control to an AI workflow.', 'Connect platform design, metric governance, team responsibilities and plans for AI agents.', 'Measure decision time, data incidents and cost per outcome to establish a baseline.', 'Assign a named owner to each critical data product.'], deliverable: 'A working improvement and a design the team helped shape, with a funding proposal for the board.' },
        { id: 'phase-3', label: 'Days 61–90', title: 'Put the new routines in place', items: ['Review delivery monthly, team structure quarterly and metric definitions whenever they change.', 'Have the team start building the first part of the new platform.', 'Publish the 12-month roadmap with explicit bets, costs, and the assumptions that would change them.', 'Report back against the day-30 diagnostic: what I said, what I did, what I got wrong.'], deliverable: 'A team with a roadmap, named responsibilities and a way to make decisions independently.' },
      ],
    },
    evidence: { eyebrow: 'Further reading', title: 'See the work behind the plan.', links: [
      { label: 'Case studies', href: '/work', description: 'Four production engagements with outcomes, architecture decisions, and what I would do differently.', cta: 'Read the work →' },
      { label: 'Decision log', href: '/decisions', description: 'Nine technical decisions, including the ones I would change.', cta: 'Read the decisions →' },
      { label: 'Concept library', href: '/concepts', description: 'Illustrated guides to architecture, data engineering, analytics and AI agents.', cta: 'Explore the library →' },
    ] },
    close: { title: 'Let’s talk about the role.', primary: { label: 'Email me about a role →', href: 'mailto:yoann.leny@gmail.com?subject=Role%20conversation' }, secondary: { label: 'Reach out on LinkedIn', href: 'https://www.linkedin.com/in/yoann-leny-10144b37/', external: true }, note: 'Full CV available on request — the one-page version arrives within a day.' },
  },
  fr: {
    title: 'Recrutement — Yoann Leny', description: 'Les postes de direction que j’envisage, ma mobilité et mon plan pour les 90 premiers jours.',
    intro: { eyebrow: 'POUR LES ÉQUIPES DE RECRUTEMENT', title: 'Ma façon de diriger une équipe de données.', summary: 'Je recherche un poste de direction qui me permette de créer ou de réorganiser une activité data et IA. Voici le périmètre que je vise et ce que je ferais pendant les trois premiers mois.' },
    identityLine: 'YOANN LENY · BORDEAUX, FR',
    facts: [
      { label: 'Postes visés', value: 'VP Data · Head of Data & AI · Chief Data Officer' },
      { label: 'Lieu de travail et mobilité', value: 'Bordeaux · Travail à distance et déplacements réguliers en Europe et en Amérique du Nord' },
      { label: 'Langues', value: 'Français · Anglais · Espagnol' },
      { label: 'Disponibilité', value: 'Temps plein, sous réserve du préavis' },
    ],
    fit: { positiveTitle: 'Quand je peux vous aider', positive: ['Votre équipe dispose de nombreux outils, mais les chiffres restent contestés.', 'Le conseil souhaite déployer des agents IA avec un budget et des responsabilités clairement définis.', 'Votre équipe de 10 à 60 personnes doit mieux répartir les responsabilités.', 'Vous cherchez un dirigeant qui reste responsable des systèmes après leur lancement.'], negativeTitle: 'Quand je déclinerais le poste', negative: ['Le poste se limite à la maintenance des tableaux de bord existants.', 'Le projet IA s’arrête à la démonstration au conseil, sans dispositif d’évaluation ni de gouvernance.', 'Je devrais répondre des résultats sans pouvoir agir sur l’organisation du travail.'] },
    plan: {
      eyebrow: 'Prise de poste', title: 'Mes 90 premiers jours.', summary: 'Ouvrez chaque étape pour découvrir ce que je ferais avec l’équipe et ce que vous auriez en main à la fin du mois.', deliverableLabel: 'Livrable',
      phases: [
        { id: 'phase-1', label: 'Jours 1–30', title: 'Écouter et repérer le principal obstacle', items: ['Rencontrer chaque membre de mon équipe directe, les partenaires clés et les collègues les plus critiques.', "Cartographier le système réel : flux de données, flux de décision, et là où ils divergent de l'organigramme.", 'Évaluer la fiabilité et le coût des plateformes, des flux de données et des projets d’IA. Identifier les responsables.', 'Identifier l’obstacle qui fait perdre le plus de temps à l’équipe et en comprendre la cause.'], deliverable: "Un diagnostic écrit que le comité de direction peut contester : ce qui fonctionne, ce qui ne fonctionne pas, ce que cela coûte, et la contrainte que je propose d'attaquer en premier." },
        { id: 'phase-2', label: 'Jours 31–60', title: 'Résoudre un problème concret et définir la cible', items: ['Réconcilier deux tableaux de bord, formaliser la définition d’un indicateur ou ajouter un contrôle à un processus d’IA.', 'Concevoir ensemble la plateforme, la gouvernance des indicateurs, la répartition des responsabilités et les projets d’agents IA.', 'Mesurer le délai de décision, les incidents liés aux données et le coût par résultat pour établir un point de référence.', 'Désigner un responsable pour chaque produit de données critique.'], deliverable: 'Une amélioration en service et une architecture conçue avec l’équipe, assortie d’une proposition de financement.' },
        { id: 'phase-3', label: 'Jours 61–90', title: 'Installer les nouvelles pratiques', items: ['Examiner les délais de livraison chaque mois, l’organisation des équipes chaque trimestre et les définitions des indicateurs à chaque modification.', 'Confier à l’équipe la réalisation du premier élément de la nouvelle plateforme.', 'Publier la feuille de route à 12 mois avec des paris explicites, des coûts, et les hypothèses qui les modifieraient.', "Rendre compte face au diagnostic du jour 30 : ce que j'ai dit, ce que j'ai fait, ce en quoi je me suis trompé."], deliverable: 'Une équipe avec une feuille de route, des responsabilités claires et les moyens de décider de façon autonome.' },
      ],
    },
    evidence: { eyebrow: 'Pour aller plus loin', title: 'La méthode en pratique.', links: [
      { label: 'Études de cas', href: '/fr/work', description: "Quatre projets en production avec résultats, décisions d'architecture, et ce que je ferais différemment.", cta: 'Lire les projets →' },
      { label: 'Journal des décisions', href: '/fr/decisions', description: 'Neuf décisions techniques, dont celles que je ne reprendrais pas aujourd’hui.', cta: 'Lire le journal →' },
      { label: 'Bibliothèque de concepts', href: '/fr/concepts', description: 'Des fiches illustrées sur l’architecture, l’ingénierie des données, l’analyse et les agents IA.', cta: 'Explorer la bibliothèque →' },
    ] },
    close: { title: 'Parlons du poste.', primary: { label: "M'écrire au sujet d'un poste →", href: 'mailto:yoann.leny@gmail.com?subject=Conversation%20poste' }, secondary: { label: 'Me contacter sur LinkedIn', href: 'https://www.linkedin.com/in/yoann-leny-10144b37/', external: true }, note: 'CV complet disponible sur demande — la version une page arrive en un jour.' },
  },
  es: {
    title: 'Contratación — Yoann Leny', description: 'Los puestos de dirección que me interesan, mi disponibilidad para viajar y mi plan para los primeros 90 días.',
    intro: { eyebrow: 'PARA EQUIPOS DE SELECCIÓN', title: 'Cómo dirijo un equipo de datos.', summary: 'Busco un puesto de dirección para crear o reorganizar un área de datos e IA. Estas son las responsabilidades que me interesan y mi plan para los tres primeros meses.' },
    identityLine: 'YOANN LENY · BURDEOS, FR',
    facts: [
      { label: 'Puestos que me interesan', value: 'VP Data · Head of Data & AI · Chief Data Officer' },
      { label: 'Ubicación y movilidad', value: 'Burdeos · Trabajo a distancia con viajes frecuentes por Europa y Norteamérica' },
      { label: 'Idiomas', value: 'Español · Francés · Inglés' },
      { label: 'Disponibilidad', value: 'Jornada completa, con el preaviso correspondiente' },
    ],
    fit: { positiveTitle: 'Cuándo puedo ayudar', positive: ['Tu equipo tiene muchas herramientas, pero las cifras siguen generando dudas.', 'El consejo quiere poner agentes de IA en producción con un presupuesto y responsabilidades claras.', 'Tu equipo de entre 10 y 60 personas necesita repartir mejor las responsabilidades.', 'Buscas a alguien que siga respondiendo de los sistemas tras el lanzamiento.'], negativeTitle: 'Cuándo rechazaría el puesto', negative: ['El puesto se limita a mantener los paneles actuales.', 'El proyecto de IA acaba en una demostración para el consejo, sin planes de evaluación ni de gobernanza.', 'Tendría que responder de los resultados sin poder cambiar la forma de trabajar.'] },
    plan: {
      eyebrow: 'Incorporación', title: 'Mis primeros 90 días.', summary: 'Abre cada fase para ver qué haría con el equipo y qué tendrías al final del mes.', deliverableLabel: 'Entregable',
      phases: [
        { id: 'phase-1', label: 'Días 1–30', title: 'Escuchar e identificar el principal obstáculo', items: ['Reunirme con cada persona a mi cargo, los principales colaboradores y quienes más cuestionan el trabajo del equipo.', 'Mapear el sistema real: flujos de datos, flujos de decisión, y dónde divergen del organigrama.', 'Evaluar la fiabilidad y el coste de las plataformas, los flujos de datos y los proyectos de IA e identificar a los responsables.', 'Identificar qué obstáculo hace perder más tiempo al equipo y por qué.'], deliverable: 'Un diagnóstico escrito que el comité ejecutivo pueda debatir: qué funciona, qué no, cuánto cuesta, y la restricción que propongo atacar primero.' },
        { id: 'phase-2', label: 'Días 31–60', title: 'Resolver un problema concreto y acordar el diseño', items: ['Corregir una discrepancia entre dos paneles, formalizar la definición de una métrica o añadir un control a un proceso de IA.', 'Diseñar conjuntamente la plataforma, la gobernanza de las métricas, las responsabilidades del equipo y los proyectos de agentes de IA.', 'Medir los plazos de decisión, los incidentes de datos y el coste por resultado para fijar un punto de referencia.', 'Asignar un responsable a cada producto de datos crítico.'], deliverable: 'Una mejora en funcionamiento y un diseño acordado con el equipo, junto con una propuesta de financiación para el consejo.' },
        { id: 'phase-3', label: 'Días 61–90', title: 'Poner en marcha las nuevas rutinas', items: ['Revisar cada mes los plazos de entrega, cada trimestre la organización de los equipos y cada cambio en la definición de las métricas.', 'Encargar al equipo la creación del primer componente de la nueva plataforma.', 'Publicar la hoja de ruta a 12 meses con apuestas explícitas, costes y los supuestos que las cambiarían.', 'Rendir cuentas frente al diagnóstico del día 30: qué dije, qué hice, en qué me equivoqué.'], deliverable: 'Un equipo con una hoja de ruta, responsabilidades claras y autonomía para tomar decisiones.' },
      ],
    },
    evidence: { eyebrow: 'Para saber más', title: 'El método en la práctica.', links: [
      { label: 'Casos de estudio', href: '/es/work', description: 'Cuatro proyectos en producción con resultados, decisiones de arquitectura y lo que haría diferente.', cta: 'Leer los proyectos →' },
      { label: 'Registro de decisiones', href: '/es/decisions', description: 'Nueve decisiones técnicas, incluidas las que hoy cambiaría.', cta: 'Ver las decisiones →' },
      { label: 'Biblioteca de conceptos', href: '/es/concepts', description: 'Guías ilustradas sobre arquitectura, ingeniería de datos, analítica y agentes de IA.', cta: 'Explorar la biblioteca →' },
    ] },
    close: { title: 'Hablemos del puesto.', primary: { label: 'Escribirme sobre un rol →', href: 'mailto:yoann.leny@gmail.com?subject=Conversaci%C3%B3n%20sobre%20un%20rol' }, secondary: { label: 'Contactar por LinkedIn', href: 'https://www.linkedin.com/in/yoann-leny-10144b37/', external: true }, note: 'CV completo disponible bajo petición — la versión de una página llega en un día.' },
  },
};

const capabilityPageSources: Record<Locale, CapabilitiesSourceCopy> = {
  en: {
    title: 'Capabilities — Yoann Leny', description: 'How I design data platforms and AI agents, organize teams and help executives act on reliable metrics.',
    intro: { eyebrow: 'CAPABILITIES', title: 'Five ways I help data and AI teams.', summary: 'I’ve built and run each of these systems. We can start with a single problem or work on the platform, team and decision process together.' },
    practices: [
      { id: 'agentic-ai-architecture', eyebrow: '01 — AGENTIC AI ARCHITECTURE', title: 'AI agents with clear limits.', body: 'I give each agent a job and a set of permitted tools. Code checks the actions, an audit log records them and a person approves decisions that carry significant risk.', diagram: 'agents', deliverablesLabel: 'Deliverables', deliverables: ['Agent topology design (orchestrator, specialists, critics, tool-users)', 'Tool catalog and contract design — every tool the agents can call', 'Guardrail layer — deterministic validation, output schemas, escape hatches', 'Memory architecture — short-term, long-term, episodic, where each lives', 'Evaluation harness — how the system is measured before it ships and while it runs', 'Cost and latency budget per agent path', 'Governance model — who approves a new tool, who owns the prompts, how versions are released'], fitLabel: 'Where this fits', fit: 'Teams preparing their first AI service or moving a prototype into production.', linksLabel: 'Linked concepts:', links: [{ label: 'Agentic AI Architecture Patterns', href: '/concepts/agentic-ai-architecture-patterns' }, { label: 'Deterministic Guardrails', href: '/concepts/deterministic-guardrails' }, { label: 'Agent Evaluation Frameworks', href: '/concepts/agent-evaluation-frameworks' }], missions: ['Lense Studio', 'Media Data Studio'] },
      { id: 'data-platforms', eyebrow: '02 — DATA & SEMANTIC PLATFORMS', title: 'One definition for every metric.', body: 'When the sales dashboard and the finance report disagree, I trace each number to its source. A shared semantic layer on the lakehouse lets analysts, models and AI agents use the same definition of revenue, churn or utilization.', diagram: 'medallion', deliverablesLabel: 'Deliverables', deliverables: ['Architecture decision records for the lakehouse (storage format, compute, governance)', 'Bronze / silver / gold zone design with explicit ownership', 'Semantic layer — metric definitions, dimensions, conformed hierarchies, access controls', 'AI-ready metadata — descriptions and synonyms that LLMs can reason over without hallucinating', 'Data contracts on producer interfaces', 'Observability — freshness, volume, schema, distribution', 'Migration plan from legacy, with parallel-run discipline'], fitLabel: 'Where this fits', fit: 'Companies with fragmented data or a first warehouse that can no longer meet demand.', linksLabel: 'Linked concepts:', links: [{ label: 'Medallion Architecture', href: '/concepts/medallion-architecture' }, { label: 'Semantic Layer', href: '/concepts/semantic-layer' }, { label: 'Data Contracts', href: '/concepts/data-contracts' }], missions: ['GroupIQ', 'Media Data Studio'] },
      { id: 'strategic-data-ops', eyebrow: '03 — STRATEGIC DATA OPERATIONS', title: 'Manage data as a product.', body: 'When teams spend the day answering one-off requests, it’s hard to improve the underlying data. I assign responsibility for each product, agree on service levels and give the business a clear roadmap.', diagram: 'contracts', deliverablesLabel: 'Deliverables', deliverables: ['Pod and ownership model — who owns what, escalation paths', 'Service-level catalog — freshness, accuracy, availability, support hours', 'Producer-side data contracts and breaking-change policy', 'Intake and prioritization process — replacing ad-hoc Slack with a real queue', 'KPIs for the data team itself (delivery, reliability, satisfaction)', 'Cost attribution model — who pays for what compute, why', 'Quarterly business-review template the data team can present to the executive committee'], fitLabel: 'Where this fits', fit: 'Data teams under 25 people that are growing fast, or established teams that have lost the trust of the business and need to rebuild it on visible, measurable ground.', linksLabel: 'Linked concepts:', links: [{ label: 'Data as a Product', href: '/concepts/data-as-a-product' }, { label: 'Data Contracts', href: '/concepts/data-contracts' }, { label: 'DataOps Maturity Model', href: '/concepts/dataops-maturity' }], missions: ['Cap Ostrea', 'Polaris'] },
      { id: 'team-orchestration', eyebrow: '04 — TEAM ORCHESTRATION', title: 'Help a team grow beyond 40 people.', body: 'As a team grows, routing every request through a few experts slows delivery. Across three regions, I organized multidisciplinary teams around business domains, backed by a shared platform and a small architecture group.', diagram: 'org', deliverablesLabel: 'Deliverables', deliverables: ['Team topology — pods, platform, architecture, enablement', 'Role definitions and career paths — separating IC depth from management', 'Hiring rubric and interview design for data and AI roles', 'Ritual cadence — standups, design reviews, architecture reviews, retros', 'Cross-region operating model — handoffs, shared on-call, decision rights', 'Capacity planning and utilization model', 'Internal observability layer — how leadership sees delivery health'], fitLabel: 'Where this fits', fit: 'Organizations crossing the 25- or 40-person threshold in their data or AI function, or multi-region teams that have lost coherence as they grew.', linksLabel: 'Linked concepts:', links: [{ label: 'Team Topologies for Data Orgs', href: '/concepts/team-topologies' }, { label: 'Designing Teams for Agentic Operations', href: '/insights/designing-teams-for-agentic-operations' }], missions: ['Polaris'] },
      { id: 'executive-enablement', eyebrow: '05 — EXECUTIVE DECISIONS', title: 'Give leaders a clear basis for decisions.', body: 'I start with the decisions the leadership team needs to make. Together we choose a small set of indicators, decide who can approve AI projects and review results each quarter.', diagram: 'executive', deliverablesLabel: 'Deliverables', deliverables: ['Executive metric set — fewer than ten numbers that decide everything', 'AI portfolio dashboard — what is in production, what is being evaluated, what was sunset', 'AI governance charter — risk tiers, approval gates, audit trails, model cards', 'Quarterly business-review template for the data and AI function', 'Board-grade narratives — not slides, narratives — for the audit and risk committee', 'Executive coaching for non-technical leadership on what to ask and what to ignore'], fitLabel: 'Where this fits', fit: 'Boards and leadership teams that want a clearer view of what their data and AI investments deliver.', linksLabel: 'Linked concepts:', links: [{ label: 'AI Governance Frameworks', href: '/concepts/ai-governance-frameworks' }, { label: 'Executive Metric Design', href: '/concepts/executive-metric-design' }, { label: 'Decision Intelligence', href: '/concepts/decision-intelligence' }], missions: ['GroupIQ'] },
    ],
    engagement: { eyebrow: 'ENGAGEMENT', title: 'How a working relationship begins.', summary: 'Three modes, one bar for quality.', columns: ['Mode', 'Shape', 'Typical duration', 'Best for'], modes: [
      { mode: 'Architect-in-residence', shape: 'I work with the team one or two days a week and lead architecture decisions.', duration: '6–18 months', bestFor: 'Companies rebuilding their data and AI foundation.' },
      { mode: 'Executive advisory', shape: 'I meet regularly with the CEO, CTO or CDO to review strategy, hiring and governance.', duration: '3–12 months', bestFor: 'Leaders who want an experienced sounding board.' },
      { mode: 'Diagnostic & rebuild plan', shape: 'A focused 6–8 week assessment producing an architecture, operating model, and rebuild roadmap.', duration: '6–8 weeks', bestFor: 'Boards and private equity teams reviewing an existing operation.' },
    ], note: { before: 'I take on a small number of engagements per year. Capacity is announced on the ', link: { label: 'Now', href: '/now' }, after: ' page. For specific availability and rates, the only path is a direct conversation.' } },
    close: { title: 'What’s slowing your team down?', continuation: 'Let’s look at it together.', primary: { label: 'Start a conversation →', href: '/contact' }, secondary: { label: 'Read recent work', href: '/work' } },
  },
  fr: {
    title: 'Compétences — Yoann Leny', description: 'Comment je conçois des plateformes de données et des agents IA, organise les équipes et aide les directions à décider.',
    intro: { eyebrow: 'COMPÉTENCES', title: 'Cinq façons d’accompagner les équipes.', summary: 'J’ai conçu et exploité chacun de ces systèmes. Nous pouvons cibler un problème précis ou travailler ensemble sur la plateforme, l’organisation et la prise de décision.' },
    practices: [
      { id: 'agentic-ai-architecture', eyebrow: "01 — ARCHITECTURE D'IA AGENTIQUE", title: 'Des agents IA aux responsabilités bien définies.', body: 'J’attribue à chaque agent une mission et des outils autorisés. Le code contrôle les actions, un journal en garde la trace et une personne valide les décisions les plus sensibles.', diagram: 'agents', deliverablesLabel: "Livrables", deliverables: ["Conception de la topologie des agents (orchestrateur, spécialistes, critiques, agents qui appellent des outils)", "Catalogue d'outils et conception de contrats — chaque outil que les agents peuvent appeler", 'Couche de garde-fous — validation déterministe, schémas de sortie, procédures de secours', 'Architecture de la mémoire — court terme, long terme, épisodique, et leur localisation', "Dispositif d'évaluation — comment le système est mesuré avant son déploiement et pendant son exécution", "Budget de coût et de latence par parcours d'agent", 'Modèle de gouvernance — qui approuve un nouvel outil, qui possède les prompts, comment les versions sont publiées'], fitLabel: "À qui cela s'adresse", fit: 'Équipes qui préparent leur premier service d’IA ou souhaitent mettre un prototype en production.', linksLabel: 'À lire aussi', links: [{ label: "Modèles d'architecture d'IA agentique", href: '/fr/concepts/agentic-ai-architecture-patterns' }, { label: 'Garde-fous déterministes', href: '/fr/concepts/deterministic-guardrails' }, { label: "Évaluation des agents IA", href: '/fr/concepts/agent-evaluation-frameworks' }], missions: ['Lense Studio', 'Media Data Studio'] },
      { id: 'data-platforms', eyebrow: '02 — PLATEFORMES DE DONNÉES & SÉMANTIQUES', title: 'Une définition commune pour chaque indicateur.', body: 'Si le tableau de bord commercial et le rapport financier divergent, je remonte à la source des chiffres. Grâce à la couche sémantique du lakehouse, analystes, modèles et agents IA s’appuient sur les mêmes définitions du chiffre d’affaires, de l’attrition et du taux d’utilisation.', diagram: 'medallion', deliverablesLabel: "Livrables", deliverables: ["Fiches de décision d'architecture pour le lakehouse (format de stockage, calcul, gouvernance)", 'Conception des zones Bronze / Silver / Gold avec propriété explicite', "Couche sémantique — définitions des métriques, dimensions, hiérarchies harmonisées, contrôles d'accès", "Métadonnées prêtes pour l'IA — descriptions et synonymes que les LLM peuvent interpréter sans halluciner", 'Contrats de données sur les interfaces des producteurs', 'Observabilité — fraîcheur, volume, schéma, distribution', "Plan de migration depuis l'existant, avec rigueur d'exécution en parallèle"], fitLabel: "À qui cela s'adresse", fit: 'Entreprises dont les données sont dispersées ou dont le premier entrepôt ne répond plus aux besoins.', linksLabel: 'À lire aussi', links: [{ label: 'Architecture en médaillon', href: '/fr/concepts/medallion-architecture' }, { label: 'Couche sémantique', href: '/fr/concepts/semantic-layer' }, { label: 'Contrats de données', href: '/fr/concepts/data-contracts' }], missions: ['GroupIQ', 'Media Data Studio'] },
      { id: 'strategic-data-ops', eyebrow: '03 — OPÉRATIONS STRATÉGIQUES DES DONNÉES', title: 'Gérer les données comme un produit.', body: 'Quand les demandes ponctuelles occupent toute la journée, il reste peu de temps pour améliorer les données. Je désigne un responsable par produit, définis des engagements de service et partage la feuille de route avec les métiers.', diagram: 'contracts', deliverablesLabel: "Livrables", deliverables: ["Modèle d'équipe autonome (pod) et de propriété — qui possède quoi, processus d'escalade", 'Catalogue de niveaux de service — fraîcheur, précision, disponibilité, heures de support', 'Contrats de données côté producteur et politique de gestion des changements majeurs', "Processus de réception et de priorisation — remplacement des demandes Slack ad-hoc par une véritable file d'attente", "KPI pour l'équipe de données elle-même (livraison, fiabilité, satisfaction)", "Modèle d'attribution des coûts — qui paie pour quelles ressources de calcul, et pourquoi", "Modèle de revue d'activité trimestrielle que l'équipe de données peut présenter au comité de direction"], fitLabel: "À qui cela s'adresse", fit: "Les équipes de données de moins de 25 personnes qui grandissent rapidement, ou les équipes établies qui ont perdu la confiance de l'entreprise et ont besoin de la reconstruire sur des bases visibles et mesurables.", linksLabel: 'À lire aussi', links: [{ label: 'La donnée comme produit', href: '/fr/concepts/data-as-a-product' }, { label: 'Contrats de données', href: '/fr/concepts/data-contracts' }, { label: 'Modèle de maturité DataOps', href: '/fr/concepts/dataops-maturity' }], missions: ['Cap Ostrea', 'Polaris'] },
      { id: 'team-orchestration', eyebrow: "04 — ORCHESTRATION D'ÉQUIPE", title: 'Accompagner la croissance d’une équipe au-delà de 40 personnes.', body: 'Quand l’équipe grandit, faire passer chaque demande par quelques experts ralentit les projets. Dans trois régions, j’ai organisé des équipes pluridisciplinaires par domaine métier, avec une plateforme commune et un petit groupe d’architectes.', diagram: 'org', deliverablesLabel: "Livrables", deliverables: ["Topologie d'équipe — pods, plateforme, architecture, accompagnement", "Définitions de rôles et parcours de carrière — séparer l'expertise technique de la gestion managériale", "Grille d'évaluation pour le recrutement et structure des entretiens pour les rôles de données et d'IA", "Rythme des points d’équipe, revues de conception et d’architecture, rétrospectives", 'Modèle opérationnel entre les régions — transitions, astreintes partagées, droits de décision', "Planification de la capacité et modèle d'utilisation des ressources", "Couche d'observabilité interne — comment la direction suit la qualité et les délais de livraison"], fitLabel: "À qui cela s'adresse", fit: 'Les organisations franchissant le seuil des 25 ou 40 personnes dans leur fonction données ou IA, ou les équipes multi-régions ayant perdu leur cohérence au cours de leur croissance.', linksLabel: 'À lire aussi', links: [{ label: "Organisation des équipes de données", href: '/fr/concepts/team-topologies' }, { label: 'Concevoir des équipes pour des opérations agentiques', href: '/fr/insights/designing-teams-for-agentic-operations' }], missions: ['Polaris'] },
      { id: 'executive-enablement', eyebrow: '05 — AIDE À LA DÉCISION', title: 'Des indicateurs pour décider.', body: 'Je pars des décisions que doit prendre la direction. Ensemble, nous choisissons quelques indicateurs, précisons qui peut valider les projets d’IA et examinons les résultats chaque trimestre.', diagram: 'executive', deliverablesLabel: "Livrables", deliverables: ['Ensemble de métriques exécutives — moins de dix indicateurs qui décident de tout', "Tableau de bord du portefeuille d'IA — ce qui est en production, ce qui est en cours d'évaluation, ce qui a été arrêté", "Charte de gouvernance de l'IA — niveaux de risque, étapes d'approbation, pistes d'audit, fiches de modèles", "Modèle de revue d'activité trimestrielle pour la fonction données et IA", "Récits de niveau conseil d'administration — des récits écrits, pas des diapositives, pour le comité d'audit et des risques", "Coaching exécutif pour les dirigeants non techniques sur ce qu'il faut demander et ce qu'il faut ignorer"], fitLabel: "À qui cela s'adresse", fit: 'Conseils d’administration et comités de direction qui veulent mieux évaluer les résultats de leurs investissements dans les données et l’IA.', linksLabel: 'À lire aussi', links: [{ label: "Cadres de gouvernance de l'IA", href: '/fr/concepts/ai-governance-frameworks' }, { label: 'Conception de métriques exécutives', href: '/fr/concepts/executive-metric-design' }, { label: 'Intelligence décisionnelle', href: '/fr/concepts/decision-intelligence' }], missions: ['GroupIQ'] },
    ],
    engagement: { eyebrow: 'ENGAGEMENT', title: 'Comment débute notre collaboration.', summary: 'Trois modes, une seule exigence de qualité.', columns: ['Mode', 'Format', 'Durée type', 'Recommandé pour'], modes: [
      { mode: 'Architecte en résidence', shape: 'J’accompagne l’équipe un ou deux jours par semaine et je pilote les choix d’architecture.', duration: '6–18 mois', bestFor: "Les entreprises reconstruisant leur socle de données et d'IA." },
      { mode: 'Conseil exécutif', shape: 'Je travaille régulièrement avec la direction générale, technique ou des données sur la stratégie, les recrutements et la gouvernance.', duration: '3–12 mois', bestFor: 'Dirigeants qui cherchent un regard extérieur expérimenté.' },
      { mode: 'Diagnostic & plan de reconstruction', shape: 'Une évaluation ciblée de 6 à 8 semaines produisant une architecture, un modèle opérationnel et une feuille de route de reconstruction.', duration: '6–8 semaines', bestFor: 'Conseils d’administration et fonds d’investissement qui évaluent une activité existante.' },
    ], note: { before: "Je m'engage sur un petit nombre de projets par an. La capacité disponible est annoncée sur la page ", link: { label: 'En ce moment', href: '/fr/now' }, after: '. Pour connaître les disponibilités et les tarifs spécifiques, la seule voie est une conversation directe.' } },
    close: { title: 'Qu’est-ce qui freine votre équipe ?', continuation: 'Examinons-le ensemble.', primary: { label: 'Démarrer une conversation →', href: '/fr/contact' }, secondary: { label: 'Découvrir mes projets récents', href: '/fr/work' } },
  },
  es: {
    title: 'Competencias — Yoann Leny', description: 'Cómo diseño plataformas de datos y agentes de IA, organizo equipos y ayudo a la dirección a tomar decisiones.',
    intro: { eyebrow: 'COMPETENCIAS', title: 'Cinco formas de apoyar a los equipos.', summary: 'He diseñado y gestionado cada uno de estos sistemas. Podemos abordar un problema concreto o trabajar a la vez en la plataforma, los equipos y la toma de decisiones.' },
    practices: [
      { id: 'agentic-ai-architecture', eyebrow: '01 — ARQUITECTURA DE IA AGÉNTICA', title: 'Agentes de IA con límites claros.', body: 'Asigno a cada agente una tarea y un conjunto de herramientas autorizadas. El código comprueba las acciones, un registro las documenta y una persona valida las decisiones de mayor riesgo.', diagram: 'agents', deliverablesLabel: 'Entregables', deliverables: ['Diseño de topología de agentes (orquestador, especialistas, críticos, usuarios de herramientas)', 'Catálogo de herramientas y diseño de contratos — cada herramienta que los agentes pueden llamar', 'Capa de límites (guardrails) — validación determinista, esquemas de salida, procedimientos de contingencia', 'Arquitectura de memoria — a corto plazo, a largo plazo, episódica, y dónde reside cada una', 'Dispositivo de evaluación — cómo se mide el sistema antes de su despliegue y mientras se ejecuta', 'Presupuesto de costo y latencia por ruta de agente', 'Modelo de gobernanza — quién aprueba una nueva herramienta, quién es el propietario de los prompts, cómo se lanzan las versiones'], fitLabel: 'A quién se dirige', fit: 'Equipos que preparan su primer servicio de IA o quieren llevar un prototipo a producción.', linksLabel: 'Para saber más', links: [{ label: 'Patrones de arquitectura de IA agéntica', href: '/es/concepts/agentic-ai-architecture-patterns' }, { label: 'Límites deterministas', href: '/es/concepts/deterministic-guardrails' }, { label: 'Marcos de evaluación de agentes', href: '/es/concepts/agent-evaluation-frameworks' }], missions: ['Lense Studio', 'Media Data Studio'] },
      { id: 'data-platforms', eyebrow: '02 — PLATAFORMAS DE DATOS & SEMÁNTICAS', title: 'Una definición compartida para cada métrica.', body: 'Si el panel comercial y el informe financiero discrepan, rastreo el origen de cada cifra. Con una capa semántica común sobre el lakehouse, analistas, modelos y agentes de IA usan las mismas definiciones de ingresos, abandono y utilización.', diagram: 'medallion', deliverablesLabel: 'Entregables', deliverables: ['Registros de decisiones de arquitectura para el lakehouse (formato de almacenamiento, computación, gobernanza)', 'Diseño de zonas Bronze / Silver / Gold con propiedad explícita', 'Capa semántica — definiciones de métricas, dimensiones, jerarquías armonizadas, controles de acceso', 'Metadatos listos para IA — descripciones y sinónimos que los LLM pueden procesar sin alucinar', 'Contratos de datos en las interfaces de los productores', 'Observabilidad — frescura, volumen, esquema, distribución', 'Plan de migración desde sistemas heredados, con ejecución disciplinada en paralelo'], fitLabel: 'A quién se dirige', fit: 'Empresas con datos dispersos o cuyo primer almacén ya no responde a sus necesidades.', linksLabel: 'Para saber más', links: [{ label: 'Arquitectura Medallion', href: '/es/concepts/medallion-architecture' }, { label: 'Capa semántica', href: '/es/concepts/semantic-layer' }, { label: 'Contratos de datos', href: '/es/concepts/data-contracts' }], missions: ['GroupIQ', 'Media Data Studio'] },
      { id: 'strategic-data-ops', eyebrow: '03 — OPERACIONES ESTRATÉGICAS DE DATOS', title: 'Gestionar los datos como un producto.', body: 'Cuando el equipo dedica el día a resolver peticiones puntuales, queda poco tiempo para mejorar los datos. Asigno un responsable a cada producto, acuerdo niveles de servicio y comparto la hoja de ruta con las áreas de negocio.', diagram: 'contracts', deliverablesLabel: 'Entregables', deliverables: ['Responsabilidades de cada equipo y vías de resolución de incidencias', 'Catálogo de niveles de servicio — frescura, precisión, disponibilidad, horas de soporte', 'Contratos de datos del lado del productor y política de cambios incompatibles', 'Proceso de recepción y priorización — sustitución de peticiones puntuales en Slack por una cola real', 'KPI para el propio equipo de datos (entrega, fiabilidad, satisfacción)', 'Modelo de atribución de costos — quién paga por qué computación, por qué', 'Plantilla de revisión de negocio trimestral que el equipo de datos puede presentar al comité ejecutivo'], fitLabel: 'A quién se dirige', fit: 'Equipos de datos de menos de 25 personas que crecen rápidamente, o equipos establecidos que han perdido la confianza de la empresa y necesitan reconstruirla sobre bases visibles y medibles.', linksLabel: 'Para saber más', links: [{ label: 'Datos como producto', href: '/es/concepts/data-as-a-product' }, { label: 'Contratos de datos', href: '/es/concepts/data-contracts' }, { label: 'Modelo de madurez de DataOps', href: '/es/concepts/dataops-maturity' }], missions: ['Cap Ostrea', 'Polaris'] },
      { id: 'team-orchestration', eyebrow: '04 — ORQUESTACIÓN DE EQUIPOS', title: 'Organizar un equipo de más de 40 personas.', body: 'Al crecer el equipo, canalizar todas las solicitudes a través de unos pocos expertos retrasa las entregas. En tres regiones organicé equipos multidisciplinares por área de negocio, con una plataforma compartida y un pequeño grupo de arquitectos.', diagram: 'org', deliverablesLabel: 'Entregables', deliverables: ['Topología de equipo — pods, plataforma, arquitectura, habilitación', 'Definición de roles y trayectorias profesionales — separando la profundidad de contribución individual (IC) de la gestión', 'Rúbrica de contratación y diseño de entrevistas para roles de datos e IA', 'Frecuencia de las reuniones de seguimiento, revisiones de diseño, revisiones de arquitectura, retrospectivas', 'Modelo operativo en varias regiones — transferencias, guardias compartidas, derechos de decisión', 'Planificación de capacidad y modelo de uso de recursos', 'Capa de observabilidad interna — cómo evalúa la dirección la calidad y los plazos de entrega'], fitLabel: 'A quién se dirige', fit: 'Organizaciones que cruzan el umbral de 25 o 40 personas en su función de datos o IA, o equipos en varias regiones que han perdido coherencia a medida que crecían.', linksLabel: 'Para saber más', links: [{ label: 'Topologías de equipo para organizaciones de datos', href: '/es/concepts/team-topologies' }, { label: 'Diseño de equipos para operaciones agénticas', href: '/es/insights/designing-teams-for-agentic-operations' }], missions: ['Polaris'] },
      { id: 'executive-enablement', eyebrow: '05 — APOYO A LA DIRECCIÓN', title: 'Indicadores para tomar decisiones.', body: 'Parto de las decisiones que necesita tomar la dirección. Juntos elegimos unas pocas métricas, acordamos quién puede aprobar proyectos de IA y revisamos los resultados cada trimestre.', diagram: 'executive', deliverablesLabel: 'Entregables', deliverables: ['Selección de menos de diez indicadores clave para la dirección', 'Panel de cartera de IA — qué está en producción, qué se está evaluando, qué se descartó', 'Carta de gobernanza de IA — niveles de riesgo, puertas de aprobación, pistas de auditoría, fichas de modelos', 'Plantilla de revisión de negocio trimestral para la función de datos e IA', 'Narrativas de nivel de junta directiva — narrativas escritas, no diapositivas, para el comité de auditoría y riesgos', 'Coaching ejecutivo para líderes no técnicos sobre qué preguntar y qué ignorar'], fitLabel: 'A quién se dirige', fit: 'Consejos de administración y equipos directivos que quieren evaluar los resultados de su inversión en datos e IA.', linksLabel: 'Para saber más', links: [{ label: 'Marcos de gobernanza de IA', href: '/es/concepts/ai-governance-frameworks' }, { label: 'Diseño de métricas ejecutivas', href: '/es/concepts/executive-metric-design' }, { label: 'Inteligencia de decisión', href: '/es/concepts/decision-intelligence' }], missions: ['GroupIQ'] },
    ],
    engagement: { eyebrow: 'CONTRATACIÓN', title: 'Cómo comienza una relación de trabajo.', summary: 'Tres modos, un solo estándar de calidad.', columns: ['Modo', 'Formato', 'Duración típica', 'Recomendado para'], modes: [
      { mode: 'Arquitecto en residencia', shape: 'Trabajo con el equipo uno o dos días por semana y dirijo las decisiones de arquitectura.', duration: '6–18 meses', bestFor: 'Empresas que reconstruyen sus cimientos de datos y de IA.' },
      { mode: 'Asesoría ejecutiva', shape: 'Me reúno periódicamente con la dirección general, de tecnología o de datos para revisar estrategia, contratación y gobernanza.', duration: '3–12 meses', bestFor: 'Directivos que buscan contrastar sus decisiones con alguien con experiencia.' },
      { mode: 'Diagnóstico y plan de reconstrucción', shape: 'Una evaluación enfocada de 6 a 8 semanas que produce una arquitectura, modelo operativo y hoja de ruta de reconstrucción.', duration: '6–8 semanas', bestFor: 'Consejos de administración y fondos de capital privado que evalúan un área existente.' },
    ], note: { before: 'Acepto un número reducido de compromisos al año. La capacidad disponible se anuncia en la página ', link: { label: 'Ahora', href: '/es/now' }, after: '. Para conocer la disponibilidad y tarifas específicas, el único camino es una conversación directa.' } },
    close: { title: '¿Qué frena a tu equipo?', continuation: 'Veámoslo juntos.', primary: { label: 'Iniciar una conversación →', href: '/es/contact' }, secondary: { label: 'Ver proyectos recientes', href: '/es/work' } },
  },
};

const capabilitySignals: Record<CapabilityPracticeId, CinematicSignal> = {
  'agentic-ai-architecture': 'intelligence',
  'data-platforms': 'outcome',
  'strategic-data-ops': 'change',
  'team-orchestration': 'change',
  'executive-enablement': 'intelligence',
};

const withCapabilitySignals = (source: CapabilitiesSourceCopy): CapabilitiesCopy => ({
  ...source,
  practices: source.practices.map((practice) => ({
    ...practice,
    signal: capabilitySignals[practice.id],
  })),
});

const capabilitiesPages: Record<Locale, CapabilitiesCopy> = {
  en: withCapabilitySignals(capabilityPageSources.en),
  fr: withCapabilitySignals(capabilityPageSources.fr),
  es: withCapabilitySignals(capabilityPageSources.es),
};

const legalPages: Record<Locale, LegalPagesCopy> = {
  en: {
    privacy: {
      title: 'Privacy — Yoann Leny',
      description: 'Privacy policy for yoannleny.com.',
      eyebrow: 'PRIVACY',
      heading: "Short, because there isn't much to say.",
      paragraphs: [
        [{ text: 'This site is a static website. It has no user accounts, no forms that store data, no advertising, and no newsletter pop-ups.' }],
        [
          { text: 'No tracking cookies.', strong: true },
          { text: ' The site does not set cookies for analytics or advertising. Your language preference is stored locally in your own browser (localStorage) and never leaves it.' },
        ],
        [
          { text: 'Email.', strong: true },
          { text: " If you email me, I keep the correspondence like any professional correspondence. I don't add you to any list." },
        ],
        [
          { text: 'Hosting.', strong: true },
          { text: ' The hosting provider may log requests (IP address, user agent) for security and operations, as virtually all hosting does.' },
        ],
        [
          { text: 'Questions: ' },
          { text: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com' },
          { text: '.' },
        ],
      ],
    },
    imprint: {
      title: 'Imprint — Yoann Leny',
      description: 'Legal notice for yoannleny.com.',
      eyebrow: 'IMPRINT',
      heading: 'Legal notice.',
      paragraphs: [
        [
          { text: 'Publisher.', strong: true },
          { text: ' Yoann Leny, Bordeaux, France.' },
        ],
        [
          { text: 'Contact.', strong: true },
          { text: ' ' },
          { text: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com' },
        ],
        [
          { text: 'Content.', strong: true },
          { text: ' All content on this site — essays, concept entries, case studies — is written and maintained by Yoann Leny unless otherwise noted. Opinions are my own.' },
        ],
        [
          { text: 'Trademarks.', strong: true },
          { text: ' Product and company names mentioned (Databricks, Snowflake, dbt, and others) are trademarks of their respective owners and are referenced for identification only.' },
        ],
      ],
    },
  },
  fr: {
    privacy: {
      title: 'Confidentialité — Yoann Leny',
      description: 'Politique de confidentialité de yoannleny.com.',
      eyebrow: 'CONFIDENTIALITÉ',
      heading: "Comment vos données sont traitées.",
      paragraphs: [
        [{ text: "Ce site est un site statique. Il n'a ni comptes utilisateurs, ni formulaires stockant des données, ni publicité, ni invitaciones emergentes a suscribirte." }],
        [
          { text: 'Aucun cookie de suivi.', strong: true },
          { text: " Le site ne dépose aucun cookie d'analyse ou de publicité. Votre préférence de langue est stockée localement dans votre navigateur (localStorage) et ne le quitte jamais." },
        ],
        [
          { text: 'E-mail.', strong: true },
          { text: " Si vous m'écrivez, je conserve la correspondance comme toute correspondance professionnelle. Je ne vous ajoute à aucune liste." },
        ],
        [
          { text: 'Hébergement.', strong: true },
          { text: " L'hébergeur peut journaliser les requêtes (adresse IP, type de navigateur) à des fins de sécurité et d'exploitation, comme le fait pratiquement tout hébergement." },
        ],
        [
          { text: 'Questions : ' },
          { text: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com' },
          { text: '.' },
        ],
      ],
    },
    imprint: {
      title: 'Mentions légales — Yoann Leny',
      description: 'Mentions légales de yoannleny.com.',
      eyebrow: 'MENTIONS LÉGALES',
      heading: 'Mentions légales.',
      paragraphs: [
        [
          { text: 'Éditeur.', strong: true },
          { text: ' Yoann Leny, Bordeaux, France.' },
        ],
        [
          { text: 'Contact.', strong: true },
          { text: ' ' },
          { text: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com' },
        ],
        [
          { text: 'Contenu.', strong: true },
          { text: " Tout le contenu de ce site — essais, entrées de la bibliothèque de concepts, études de cas — est rédigé et maintenu par Yoann Leny, sauf mention contraire. Les opinions n'engagent que moi." },
        ],
        [
          { text: 'Marques.', strong: true },
          { text: " Les noms de produits et d'entreprises cités (Databricks, Snowflake, dbt et autres) sont des marques de leurs propriétaires respectifs, référencées à des fins d'identification uniquement." },
        ],
      ],
    },
  },
  es: {
    privacy: {
      title: 'Privacidad — Yoann Leny',
      description: 'Política de privacidad de yoannleny.com.',
      eyebrow: 'PRIVACIDAD',
      heading: 'Cómo se tratan tus datos.',
      paragraphs: [
        [{ text: 'Este es un sitio web estático. No tiene cuentas de usuario, ni formularios que almacenen datos, ni publicidad, ni invitaciones emergentes a suscribirte.' }],
        [
          { text: 'Sin cookies de rastreo.', strong: true },
          { text: ' El sitio no instala cookies de analítica ni de publicidad. Tu preferencia de idioma se guarda localmente en tu navegador (localStorage) y nunca sale de él.' },
        ],
        [
          { text: 'Correo.', strong: true },
          { text: ' Si me escribes, conservo la correspondencia como cualquier correspondencia profesional. No te añado a ninguna lista.' },
        ],
        [
          { text: 'Alojamiento.', strong: true },
          { text: ' El proveedor de alojamiento puede registrar solicitudes (dirección IP, tipo de navegador) por motivos de seguridad y operativos, como lo hace prácticamente cualquier servicio de alojamiento.' },
        ],
        [
          { text: 'Preguntas: ' },
          { text: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com' },
          { text: '.' },
        ],
      ],
    },
    imprint: {
      title: 'Aviso legal — Yoann Leny',
      description: 'Aviso legal de yoannleny.com.',
      eyebrow: 'AVISO LEGAL',
      heading: 'Aviso legal.',
      paragraphs: [
        [
          { text: 'Editor.', strong: true },
          { text: ' Yoann Leny, Burdeos, Francia.' },
        ],
        [
          { text: 'Contacto.', strong: true },
          { text: ' ' },
          { text: 'yoann.leny@gmail.com', href: 'mailto:yoann.leny@gmail.com' },
        ],
        [
          { text: 'Contenido.', strong: true },
          { text: ' Todo el contenido de este sitio — ensayos, entradas de la biblioteca de conceptos, casos de estudio — está redactado y mantenido por Yoann Leny, salvo indicación contraria. Las opiniones son propias.' },
        ],
        [
          { text: 'Marcas.', strong: true },
          { text: ' Los nombres de productos y empresas mencionados (Databricks, Snowflake, dbt y otros) son marcas de sus respectivos propietarios y se citan únicamente con fines de identificación.' },
        ],
      ],
    },
  },
};

export const localizedSite: Record<Locale, LocalizedSiteCopy> = {
  en: {
    about: aboutPages.en,
    capabilitiesPage: capabilitiesPages.en,
    contact: contactPages.en,
    hire: hirePages.en,
    now: nowPages.en,
    legal: legalPages.en,
    achievementLabels: {
      evidence: 'Evidence',
      sector: 'Sector',
      context: 'Context',
      capabilities: 'Capabilities demonstrated',
    },
    home: {
      title: 'Yoann Leny — Data & AI executive leader',
      description: 'Data and AI leadership across strategy, platforms, products, and operating models. Explore selected achievements and production case studies.',
      hero: {
        availability: 'Open to senior data and AI leadership roles',
        location: 'Bordeaux · Europe',
        roleLabel: 'VP / Head of Data & AI',
        headline: 'I build the data and AI systems leaders can trust.',
        summary: 'I bring data, AI and distributed teams together so leaders can see what’s happening, decide what to change and measure the result.',
        primaryLabel: 'Discuss a role',
        secondaryLabel: 'View projects',
        portraitAlt: 'Portrait of Yoann Leny',
        briefLabel: 'For recruiters',
        fitLabel: '01 / Fit',
        briefAriaLabel: 'For recruiters',
        roleTerm: 'Role',
        roleValue: 'Data and AI leadership',
        scopeTerm: 'Scope',
        scopeValue: 'Strategy, platforms, products, teams',
        reachTerm: 'Reach',
        reachValue: 'International · English / French / Spanish',
        orbitLabel: 'YOANN LENY · DATA & AI LEADERSHIP · STRATEGY · SYSTEMS · ADOPTION · ',
        decisionTrace: {
          label: 'How I work',
          principle: 'Strategy is only real when a team can run it on Monday.',
          steps: [
            { label: '01 / Direction', title: 'Frame the real decision', signal: 'change' },
            { label: '02 / System', title: 'Build what enables it', signal: 'intelligence' },
            { label: '03 / Adoption', title: 'Make the change visible', signal: 'outcome' },
          ],
        },
      },
      proof: {
        title: 'Results from the case studies',
        note: 'Explore the projects to see how these figures were measured.',
        metrics: [
          { value: '40+', label: 'experts led' },
          { value: '3 regions', label: 'international scope' },
          { value: '$13M+', label: 'attributed impact' },
        ],
      },
      achievements: {
        eyebrow: '02 / Evidence',
        heading: 'Five products and the teams they serve.',
        summary: 'Projects in pharmaceutical reporting, human resources, dashboard design, aquaculture and media.',
        linkLabel: 'See all projects and case studies',
      },
      capabilities: {
        eyebrow: '03 / Capability map',
        heading: 'What I do in practice.',
        summary: 'These are the problems I work on and the projects where I’ve tackled them.',
        linkLabel: 'Explore the full practice',
        evidenceLabel: 'Evidence',
        items: [
          { mandate: 'Make data useful to leaders', practice: 'I give executives a consistent view of performance by agreeing on metric definitions across teams.', evidence: ['GroupIQ', 'Polaris'] },
          { mandate: 'Put AI agents into production', practice: 'I define which tools agents may use, how to test them and when to involve a person.', evidence: ['Lense Studio', 'Media Data Studio'] },
          { mandate: 'Build platforms people use', practice: 'I work with teams to fit the product into their daily routine and measure how often they use it.', evidence: ['Cap Ostrea', 'Polaris'] },
        ],
      },
      fit: {
        eyebrow: '04 / Recruiter fit',
        heading: 'The right mandate is bigger than a tool choice.',
        summary: 'I work best when I can connect a business goal to the platform, people and daily decisions needed to reach it.',
        items: ['Executive ownership of a data and AI transformation', 'A platform or product portfolio that needs sharper adoption', 'A distributed team that needs to grow without slowing down'],
        primaryLabel: 'Discuss a role',
        secondaryLabel: 'Leadership approach',
      },
      thinking: {
        eyebrow: '05 / Insights',
        heading: 'How I make decisions.',
        linkLabel: 'Browse all thinking',
        readLabel: 'Read essay',
        items: [
          { label: 'Agentic operations', title: 'Why most AI demos never reach production', slug: 'why-most-agent-demos-collapse-in-production' },
          { label: 'Data products', title: 'Data as a product, three years on', slug: 'data-as-a-product-three-years-on' },
          { label: 'Executive systems', title: 'The ten numbers on a CEO dashboard', slug: 'ten-numbers-ceo-dashboard' },
        ],
      },
      close: {
        eyebrow: '06 / Next conversation',
        heading: 'Looking for someone to lead your data and AI team?',
        cta: 'Discuss a role',
      },
    },
    work: {
      title: 'Selected achievements — Yoann Leny',
      description: 'Five portfolio projects and four case studies on data platforms, AI agents and team leadership.',
      intro: {
        eyebrow: 'Selected achievements',
        heading: 'Projects that changed how teams work.',
        summary: 'Start with five products or go straight to the four anonymized case studies for the decisions and results behind each project.',
      },
      register: {
        eyebrow: 'Selected projects',
        heading: 'Five products in practice.',
        summary: 'An overview of each product, the people it serves and the skills behind it.',
      },
      supporting: {
        heading: 'Supporting case studies',
        summary: 'Four projects in production, including the trade-offs, measurable results and what I’d do differently.',
        cards: [
          { pattern: 'agents', tag: 'Agentic AI · Operating model', title: 'Multi-Agent Skill Tracker', description: 'AI agents maintain a skills map for more than 40 consultants and help match people to assignments across three regions.', metrics: [{ value: '40+', label: 'experts' }, { value: '3', label: 'regions' }, { value: '-22%', label: 'bench time' }], slug: 'multi-agent-skill-tracker' },
          { pattern: 'layers', tag: 'Data platform · Governance', title: 'Enterprise Medallion Stack', description: 'A lakehouse with common definitions for analysts, machine learning models and AI agents.', metrics: [{ value: '$13M+', label: 'impact' }, { value: '9 mo', label: 'payback' }, { value: '0', label: 'KPI drift' }], slug: 'enterprise-medallion-stack' },
          { pattern: 'semantic', tag: 'Semantic layer · AI', title: 'AI-Ready Semantic Layer', description: 'Four AI tools now use the same 47 metric definitions as the reporting team.', metrics: [{ value: '47', label: 'metrics' }, { value: '4', label: 'AI consumers' }, { value: '0', label: 'KPI drift' }], slug: 'ai-ready-semantic-layer' },
          { pattern: 'org', tag: 'Leadership · Operating model', title: 'Global Data Ops Scaling Model', description: 'A shared platform, smaller teams and clearer responsibilities for 40 specialists in three regions.', metrics: [{ value: '40+', label: 'experts' }, { value: '3', label: 'regions' }, { value: '4 Q', label: 'to steady state' }], slug: 'global-data-ops-scaling-model' },
        ],
      },
      close: { heading: 'Want to discuss a project in more detail?', cta: 'Discuss a role' },
    },
  },
  fr: {
    about: aboutPages.fr,
    capabilitiesPage: capabilitiesPages.fr,
    contact: contactPages.fr,
    hire: hirePages.fr,
    now: nowPages.fr,
    legal: legalPages.fr,
    achievementLabels: {
      evidence: 'Projet',
      sector: 'Secteur',
      context: 'Contexte',
      capabilities: 'Compétences démontrées',
    },
    home: {
      title: 'Yoann Leny — Direction des équipes de données et d’IA',
      description: "Je dirige des équipes de données et d’IA, de la stratégie à la mise en production. Découvrez mes projets et quatre études de cas.",
      hero: {
        availability: 'À l’écoute d’opportunités de direction en data et IA',
        location: 'Bordeaux · Europe',
        roleLabel: 'Directeur des données et de l’IA',
        headline: 'Je conçois des systèmes de données et d’IA fiables pour les dirigeants.',
        summary: 'Je réunis les équipes autour de données fiables et d’outils d’IA pour aider les dirigeants à comprendre la situation, à décider et à mesurer les résultats.',
        primaryLabel: 'Échanger sur un poste',
        secondaryLabel: 'Voir les projets',
        portraitAlt: 'Portrait de Yoann Leny',
        briefLabel: 'Pour les recruteurs',
        fitLabel: '01 / Profil',
        briefAriaLabel: 'Repères pour les recruteurs',
        roleTerm: 'Rôle',
        roleValue: 'Direction des équipes de données et d’IA',
        scopeTerm: 'Périmètre',
        scopeValue: 'Stratégie, plateformes, produits, équipes',
        reachTerm: 'Portée',
        reachValue: 'International · français, anglais, espagnol',
        orbitLabel: 'YOANN LENY · DIRECTION DATA & IA · STRATÉGIE · SYSTÈMES · ADOPTION · ',
        decisionTrace: {
          label: 'Ma méthode',
          principle: 'Une stratégie prend vie quand l’équipe sait quoi faire dès lundi matin.',
          steps: [
            { label: '01 / Direction', title: 'Cadrer la vraie décision', signal: 'change' },
            { label: '02 / Système', title: 'Construire ce qui la rend possible', signal: 'intelligence' },
            { label: '03 / Adoption', title: 'Rendre le changement visible', signal: 'outcome' },
          ],
        },
      },
      proof: {
        title: 'Résultats des études de cas',
        note: 'Les études de cas expliquent comment ces chiffres ont été obtenus.',
        metrics: [
          { value: '40+', label: 'experts dirigés' },
          { value: '3 régions', label: 'portée internationale' },
          { value: '13 M$+', label: 'impact attribué' },
        ],
      },
      achievements: {
        eyebrow: '02 / Projets',
        heading: 'Cinq produits au service des équipes.',
        summary: 'Des projets dans l’industrie pharmaceutique, les ressources humaines, l’analyse de données, l’ostréiculture et les médias.',
        linkLabel: 'Voir les projets et les études de cas',
      },
      capabilities: {
        eyebrow: '03 / Carte des compétences',
        heading: 'Mes compétences en pratique.',
        summary: 'Voici les problèmes que je traite et les projets où j’ai mis ces compétences en œuvre.',
        linkLabel: "Explorer l'expertise complète",
        evidenceLabel: 'Projets',
        items: [
          { mandate: 'Rendre les données utiles aux dirigeants', practice: 'J’aide les équipes à s’accorder sur les indicateurs pour que la direction dispose d’une vision cohérente des résultats.', evidence: ['GroupIQ', 'Polaris'] },
          { mandate: 'Mettre des agents IA en production', practice: 'Je précise quels outils les agents peuvent utiliser, comment les tester et quand une personne doit intervenir.', evidence: ['Lense Studio', 'Media Data Studio'] },
          { mandate: 'Favoriser l’adoption des plateformes', practice: 'Avec les équipes, j’intègre le produit au travail quotidien et je mesure son usage réel.', evidence: ['Cap Ostrea', 'Polaris'] },
        ],
      },
      fit: {
        eyebrow: '04 / Profil recherché',
        heading: "Les responsabilités que je recherche.",
        summary: 'Je suis le plus utile quand je peux relier un objectif métier à la plateforme, aux équipes et aux décisions quotidiennes qui permettront de l’atteindre.',
        items: ["Piloter la stratégie de données et d’IA au sein de la direction", "Faire adopter une plateforme ou une gamme de produits", 'Faire grandir une équipe répartie sur plusieurs sites sans ralentir les projets'],
        primaryLabel: 'Échanger sur un poste',
        secondaryLabel: 'Approche de leadership',
      },
      thinking: {
        eyebrow: '05 / Réflexions',
        heading: 'Comment je prends mes décisions.',
        linkLabel: 'Voir toutes les réflexions',
        readLabel: "Lire l'article",
        items: [
          { label: 'Agents IA', title: "Pourquoi la plupart des démos d’IA n’arrivent jamais en production", slug: 'why-most-agent-demos-collapse-in-production' },
          { label: 'Produits de données', title: 'Traiter les données comme un produit, trois ans après', slug: 'data-as-a-product-three-years-on' },
          { label: 'Pilotage de l’entreprise', title: "Les dix chiffres d'un tableau de bord de PDG", slug: 'ten-numbers-ceo-dashboard' },
        ],
      },
      close: {
        eyebrow: '06 / Prochaine conversation',
        heading: 'Vous cherchez une personne pour diriger vos équipes data et IA ?',
        cta: 'Échanger sur un poste',
      },
    },
    work: {
      title: 'Réalisations sélectionnées — Yoann Leny',
      description: 'Cinq projets et quatre études de cas sur les plateformes de données, les agents IA et la direction d’équipes.',
      intro: {
        eyebrow: 'Réalisations sélectionnées',
        heading: 'Des projets qui changent le quotidien des équipes.',
        summary: 'Découvrez cinq produits ou passez directement aux quatre études de cas anonymisées pour explorer les choix techniques et les résultats.',
      },
      register: {
        eyebrow: 'Sélection de projets',
        heading: 'Cinq produits en pratique.',
        summary: 'Pour chaque produit, découvrez son usage, son public et les compétences mobilisées.',
      },
      supporting: {
        heading: 'Études de cas complémentaires',
        summary: 'Quatre projets en production, avec les choix effectués, les résultats mesurés et ce que je ferais autrement.',
        cards: [
          { pattern: 'agents', tag: 'IA agentique · Modèle opérationnel', title: 'Suivi des compétences par des agents IA', description: 'Des agents tiennent à jour les compétences de plus de 40 consultants et facilitent leur affectation aux missions dans trois régions.', metrics: [{ value: '40+', label: 'experts' }, { value: '3', label: 'régions' }, { value: '-22%', label: 'intercontrat' }], slug: 'multi-agent-skill-tracker' },
          { pattern: 'layers', tag: 'Plateforme de données · Gouvernance', title: 'Architecture en médaillon à l’échelle d’un groupe', description: 'Un lakehouse où analystes, modèles prédictifs et agents IA partagent les mêmes définitions.', metrics: [{ value: '13 M$+', label: 'impact' }, { value: '9 mois', label: 'retour' }, { value: '0', label: 'écart KPI' }], slug: 'enterprise-medallion-stack' },
          { pattern: 'semantic', tag: 'Couche sémantique · IA', title: 'Une couche sémantique pour l’IA', description: 'Quatre outils d’IA reprennent les 47 indicateurs définis avec les équipes métier.', metrics: [{ value: '47', label: 'métriques' }, { value: '4', label: 'outils IA' }, { value: '0', label: 'écart KPI' }], slug: 'ai-ready-semantic-layer' },
          { pattern: 'org', tag: 'Leadership · Modèle opérationnel', title: 'Faire grandir une équipe de données internationale', description: 'Une plateforme commune, de petites équipes et des responsabilités claires pour 40 spécialistes dans trois régions.', metrics: [{ value: '40+', label: 'experts' }, { value: '3', label: 'régions' }, { value: '4 T', label: 'stabilisation' }], slug: 'global-data-ops-scaling-model' },
        ],
      },
      close: { heading: 'Envie d’approfondir un projet ?', cta: 'Échanger sur un poste' },
    },
  },
  es: {
    about: aboutPages.es,
    capabilitiesPage: capabilitiesPages.es,
    contact: contactPages.es,
    hire: hirePages.es,
    now: nowPages.es,
    legal: legalPages.es,
    achievementLabels: {
      evidence: 'Proyecto',
      sector: 'Sector',
      context: 'Contexto',
      capabilities: 'Capacidades demostradas',
    },
    home: {
      title: 'Yoann Leny — Director de datos e IA',
      description: 'Dirijo equipos de datos e IA desde la definición de la estrategia hasta la puesta en producción. Explora mis proyectos y cuatro casos prácticos.',
      hero: {
        availability: 'Abierto a puestos de dirección de datos e IA',
        location: 'Burdeos · Europa',
        roleLabel: 'Director de datos e IA',
        headline: 'Diseño sistemas de datos e IA en los que la dirección puede confiar.',
        summary: 'Coordino equipos distribuidos y combino datos e IA para que la dirección entienda qué ocurre, decida cómo actuar y mida los resultados.',
        primaryLabel: 'Hablar de un puesto',
        secondaryLabel: 'Ver proyectos',
        portraitAlt: 'Retrato de Yoann Leny',
        briefLabel: 'Para equipos de selección',
        fitLabel: '01 / Perfil',
        briefAriaLabel: 'Para equipos de selección',
        roleTerm: 'Rol',
        roleValue: 'Dirección de datos e IA',
        scopeTerm: 'Alcance',
        scopeValue: 'Estrategia, plataformas, productos, equipos',
        reachTerm: 'Cobertura',
        reachValue: 'Internacional · español, francés, inglés',
        orbitLabel: 'YOANN LENY · LIDERAZGO EN DATOS E IA · ESTRATEGIA · SISTEMAS · ADOPCIÓN · ',
        decisionTrace: {
          label: 'Cómo trabajo',
          principle: 'Una estrategia cobra sentido cuando el equipo sabe qué hacer el lunes.',
          steps: [
            { label: '01 / Dirección', title: 'Definir la decisión real', signal: 'change' },
            { label: '02 / Sistema', title: 'Construir lo que la hace posible', signal: 'intelligence' },
            { label: '03 / Adopción', title: 'Hacer visible el cambio', signal: 'outcome' },
          ],
        },
      },
      proof: {
        title: 'Resultados de los casos prácticos',
        note: 'Los casos prácticos explican cómo se obtuvieron estas cifras.',
        metrics: [
          { value: '40+', label: 'expertos liderados' },
          { value: '3 regiones', label: 'alcance internacional' },
          { value: '+$13M', label: 'impacto atribuido' },
        ],
      },
      achievements: {
        eyebrow: '02 / Proyectos',
        heading: 'Cinco productos al servicio de los equipos.',
        summary: 'Proyectos en la industria farmacéutica, recursos humanos, análisis de datos, acuicultura y medios de comunicación.',
        linkLabel: 'Ver proyectos y casos prácticos',
      },
      capabilities: {
        eyebrow: '03 / Mapa de capacidades',
        heading: 'Mis competencias en la práctica.',
        summary: 'Estos son los problemas que abordo y los proyectos en los que he aplicado cada competencia.',
        linkLabel: 'Ver todas las competencias',
        evidenceLabel: 'Proyectos',
        items: [
          { mandate: 'Hacer que los datos sean útiles para los líderes', practice: 'Ayudo a los equipos a acordar las definiciones de las métricas para que la dirección tenga una visión coherente del rendimiento.', evidence: ['GroupIQ', 'Polaris'] },
          { mandate: 'Poner agentes de IA en producción', practice: 'Defino qué herramientas pueden utilizar los agentes, cómo evaluarlos y cuándo debe intervenir una persona.', evidence: ['Lense Studio', 'Media Data Studio'] },
          { mandate: 'Crear plataformas que los equipos usen a diario', practice: 'Trabajo con los equipos para integrar el producto en su rutina y medir su uso real.', evidence: ['Cap Ostrea', 'Polaris'] },
        ],
      },
      fit: {
        eyebrow: '04 / Encaje profesional',
        heading: 'Qué busco en mi próximo puesto.',
        summary: 'Aporto más valor cuando puedo conectar un objetivo de negocio con la plataforma, las personas y las decisiones diarias que permiten alcanzarlo.',
        items: ['Dirigir la transformación de la empresa con datos e IA', 'Impulsar el uso de una plataforma o una cartera de productos', 'Hacer crecer un equipo distribuido sin perder agilidad'],
        primaryLabel: 'Hablar de un puesto',
        secondaryLabel: 'Enfoque de liderazgo',
      },
      thinking: {
        eyebrow: '05 / Reflexiones',
        heading: 'Cómo tomo decisiones.',
        linkLabel: 'Ver todos los artículos',
        readLabel: 'Leer artículo',
        items: [
          { label: 'Agentes de IA', title: 'Por qué la mayoría de las demos de IA nunca llegan a producción', slug: 'why-most-agent-demos-collapse-in-production' },
          { label: 'Productos de datos', title: 'Los datos como producto, tres años después', slug: 'data-as-a-product-three-years-on' },
          { label: 'Dirección', title: 'Diez cifras para el panel de un director general', slug: 'ten-numbers-ceo-dashboard' },
        ],
      },
      close: {
        eyebrow: '06 / Próxima conversación',
        heading: '¿Buscas a alguien para dirigir tu equipo de datos e IA?',
        cta: 'Hablar de un puesto',
      },
    },
    work: {
      title: 'Proyectos destacados — Yoann Leny',
      description: 'Cinco proyectos y cuatro casos prácticos sobre plataformas de datos, agentes de IA y dirección de equipos.',
      intro: {
        eyebrow: 'Proyectos destacados',
        heading: 'Proyectos que cambian la forma de trabajar.',
        summary: 'Explora cinco productos o pasa directamente a los cuatro casos prácticos anónimos para conocer las decisiones técnicas y los resultados.',
      },
      register: {
        eyebrow: 'Selección de proyectos',
        heading: 'Cinco productos en la práctica.',
        summary: 'Para cada producto encontrarás su finalidad, sus usuarios y las competencias que hicieron falta.',
      },
      supporting: {
        heading: 'Casos prácticos complementarios',
        summary: 'Cuatro proyectos en producción, con las decisiones tomadas, los resultados medidos y lo que haría de otra manera.',
        cards: [
          { pattern: 'agents', tag: 'IA agéntica · Modelo operativo', title: 'Seguimiento de competencias con agentes de IA', description: 'Varios agentes mantienen al día las competencias de más de 40 consultores y ayudan a asignarles proyectos en tres regiones.', metrics: [{ value: '40+', label: 'expertos' }, { value: '3', label: 'regiones' }, { value: '-22%', label: 'tiempo sin proyecto' }], slug: 'multi-agent-skill-tracker' },
          { pattern: 'layers', tag: 'Plataforma de datos · Gobernanza', title: 'Arquitectura de medallón para un grupo internacional', description: 'Un lakehouse en el que los analistas, los modelos predictivos y los agentes de IA comparten las mismas definiciones.', metrics: [{ value: '+$13M', label: 'impacto' }, { value: '9 meses', label: 'retorno' }, { value: '0', label: 'discrepancias' }], slug: 'enterprise-medallion-stack' },
          { pattern: 'semantic', tag: 'Capa semántica · IA', title: 'Una capa semántica para la IA', description: 'Cuatro herramientas de IA usan las mismas 47 métricas que los equipos de negocio.', metrics: [{ value: '47', label: 'métricas' }, { value: '4', label: 'herramientas de IA' }, { value: '0', label: 'discrepancias' }], slug: 'ai-ready-semantic-layer' },
          { pattern: 'org', tag: 'Liderazgo · Modelo operativo', title: 'Cómo ampliar un equipo internacional de datos', description: 'Una plataforma común, equipos pequeños y responsabilidades claras para 40 especialistas en tres regiones.', metrics: [{ value: '40+', label: 'expertos' }, { value: '3', label: 'regiones' }, { value: '4 T', label: 'estabilización' }], slug: 'global-data-ops-scaling-model' },
        ],
      },
      close: { heading: '¿Quieres conocer un proyecto en detalle?', cta: 'Hablar de un puesto' },
    },
  },
};
