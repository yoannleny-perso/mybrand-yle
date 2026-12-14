import { localizedPath, type Locale } from './localized-site';

export interface Achievement {
  slug: string;
  name: string;
  summary: string;
  projectType: string;
  industry: string;
  location: string;
  status: string;
  capabilities: string[];
  href: string | null;
}

interface LocalizedAchievement {
  summary: string;
  projectType: string;
  industry: string;
  location: string;
  status: string;
  capabilities: string[];
}

interface AchievementDefinition {
  slug: string;
  name: string;
  href: string | null;
  copy: Record<Locale, LocalizedAchievement>;
}

const achievementDefinitions: AchievementDefinition[] = [
  {
    slug: 'groupiq',
    name: 'GroupIQ',
    href: null,
    copy: {
      en: { summary: 'A centralized reporting portal for the pharmaceutical industry in Australia.', projectType: 'Reporting portal', industry: 'Pharmaceuticals', location: 'Australia', status: 'Case study in preparation', capabilities: ['Data products', 'Executive reporting', 'Governance'] },
      fr: { summary: "Un portail qui centralise les rapports de l’industrie pharmaceutique en Australie.", projectType: 'Portail de rapports', industry: 'Industrie pharmaceutique', location: 'Australie', status: 'Étude de cas en préparation', capabilities: ['Produits de données', 'Rapports de direction', 'Gouvernance'] },
      es: { summary: 'Un portal que centraliza los informes de la industria farmacéutica en Australia.', projectType: 'Portal de informes', industry: 'Industria farmacéutica', location: 'Australia', status: 'Caso práctico en preparación', capabilities: ['Productos de datos', 'Informes para la dirección', 'Gobernanza'] },
    },
  },
  {
    slug: 'polaris',
    name: 'Polaris',
    href: '/work/polaris/',
    copy: {
      en: { summary: 'Polaris uses AI to identify the skills a project needs, then checks them against team profiles and schedules.', projectType: 'Staffing platform', industry: 'People operations', location: 'Internal teams', status: 'Explore the interactive demo', capabilities: ['Grounded AI', 'Skills matching', 'Capacity planning'] },
      fr: { summary: 'Polaris s’appuie sur l’IA pour repérer les compétences requises par un projet, puis les compare aux profils et aux disponibilités de l’équipe.', projectType: 'Planification des équipes', industry: 'Ressources humaines', location: 'Équipes internes', status: 'Voir la démo interactive', capabilities: ['IA fondée sur des preuves', 'Gestion des compétences', 'Planification de la charge'] },
      es: { summary: 'Polaris usa la IA para detectar las competencias que exige un proyecto y las contrasta con los perfiles y la disponibilidad del equipo.', projectType: 'Planificación de equipos', industry: 'Recursos humanos', location: 'Equipos internos', status: 'Explorar la demo interactiva', capabilities: ['IA basada en datos verificables', 'Gestión de competencias', 'Planificación de la carga de trabajo'] },
    },
  },
  {
    slug: 'lense-studio',
    name: 'Lense Studio',
    href: null,
    copy: {
      en: { summary: 'An automated way to audit dashboards and propose improvements.', projectType: 'AI audit product', industry: 'Analytics', location: 'Global', status: 'Case study in preparation', capabilities: ['Agentic AI', 'Dashboard design', 'Quality automation'] },
      fr: { summary: 'Une méthode automatisée pour auditer les tableaux de bord et proposer des améliorations.', projectType: "Audit assisté par IA", industry: 'Analytique', location: 'International', status: 'Étude de cas en préparation', capabilities: ['IA agentique', 'Conception de tableaux de bord', 'Contrôles qualité automatisés'] },
      es: { summary: 'Una herramienta que audita los paneles de control y propone mejoras de forma automática.', projectType: 'Producto de auditoría con IA', industry: 'Analítica', location: 'Global', status: 'Caso práctico en preparación', capabilities: ['IA agéntica', 'Diseño de paneles de control', 'Control de calidad automatizado'] },
    },
  },
  {
    slug: 'cap-ostrea',
    name: 'Cap Ostrea',
    href: null,
    copy: {
      en: { summary: 'A mobile marketplace for oyster producers in Arcachon Bay.', projectType: 'Mobile marketplace', industry: 'Aquaculture', location: 'Arcachon Bay, France', status: 'Case study in preparation', capabilities: ['Marketplace design', 'Mobile product', 'Local operations'] },
      fr: { summary: "Une application de vente en ligne pour les ostréiculteurs du bassin d’Arcachon.", projectType: 'Vente sur mobile', industry: 'Ostréiculture', location: "Bassin d'Arcachon, France", status: 'Étude de cas en préparation', capabilities: ['Conception de places de marché', 'Produit mobile', 'Opérations locales'] },
      es: { summary: 'Una aplicación de venta en línea para los productores de ostras de la bahía de Arcachon.', projectType: 'Comercio móvil', industry: 'Acuicultura', location: 'Bahía de Arcachon, Francia', status: 'Caso práctico en preparación', capabilities: ['Diseño de mercados digitales', 'Producto móvil', 'Operaciones locales'] },
    },
  },
  {
    slug: 'media-data-studio',
    name: 'Media Data Studio',
    href: null,
    copy: {
      en: { summary: 'A multi-agent system that connects media platforms and builds an AI-ready data architecture.', projectType: 'Multi-agent data system', industry: 'Media', location: 'Global', status: 'Case study in preparation', capabilities: ['Multi-agent systems', 'Platform integration', 'AI-ready architecture'] },
      fr: { summary: "Des agents relient les plateformes de diffusion et organisent leurs données pour les rendre exploitables par l’IA.", projectType: 'Système multi-agents', industry: 'Médias', location: 'International', status: 'Étude de cas en préparation', capabilities: ['Systèmes multi-agents', 'Intégration de plateformes', "Architecture prête pour l'IA"] },
      es: { summary: 'Un sistema de agentes que conecta plataformas de medios y organiza sus datos para que puedan utilizarse con IA.', projectType: 'Sistema de datos multiagente', industry: 'Medios', location: 'Global', status: 'Caso práctico en preparación', capabilities: ['Sistemas multiagente', 'Integración de plataformas', 'Arquitectura preparada para la IA'] },
    },
  },
];

export const getAchievements = (locale: Locale): Achievement[] => achievementDefinitions.map(({ copy, ...achievement }) => ({
  ...achievement,
  href: achievement.href && localizedPath(locale, achievement.href),
  ...copy[locale],
}));

export const achievements = getAchievements('en');
