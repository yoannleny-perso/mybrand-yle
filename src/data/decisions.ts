import type { Locale } from './localized-site';

export type Grade = 'aged-well' | 'mixed' | 'wrong';
type Review = [title: string, decision: string, retrospective: string];
type Decision = { year: number; grade: Grade } & Record<Locale, Review>;

// The date and retrospective verdict are shared facts across all three editions.
export const decisions: Decision[] = [
  {
    year: 2025, grade: 'aged-well',
    en: ['Enforcing limits in code', 'On the skills tracker, we spent extra time checking every irreversible action in code. Instructions in the prompt alone could never authorize an action.', 'The system handled its first adversarial inputs without incident. Each prompt-only pilot I compared it with had at least one visible failure. I now require these checks before launch.'],
    fr: ['Inscrire les limites dans le code', 'Pour le suivi des compétences, nous avons pris le temps de contrôler chaque action irréversible dans le code. Une consigne donnée au modèle ne pouvait jamais suffire à autoriser une action.', 'Le système a résisté aux premières tentatives de contournement. Tous les pilotes que j’ai étudiés et qui reposaient uniquement sur des consignes ont connu au moins un incident visible. J’exige désormais ces contrôles avant la mise en production.'],
    es: ['Aplicar los límites en el código', 'En el sistema de seguimiento de competencias dedicamos tiempo adicional a comprobar cada acción irreversible en el código. Las instrucciones del modelo por sí solas nunca podían autorizar una acción.', 'El sistema superó los primeros intentos de eludir los límites sin incidentes. Todos los pilotos que comparé y que dependían solo de instrucciones tuvieron al menos un fallo visible. Ahora exijo estos controles antes del lanzamiento.'],
  },
  {
    year: 2025, grade: 'wrong',
    en: ['Choosing one agent framework too early', 'I recommended standardizing on one orchestration framework. I expected the market to converge within a year.', 'The market fragmented further. Our framework changed its core abstractions twice. The versioned tools and their contracts held up, so I now keep them independent of the framework.'],
    fr: ['Choisir trop tôt un seul cadre de développement', 'J’ai recommandé un outil d’orchestration commun à toutes les équipes. Je pensais que le marché se stabiliserait en un an.', 'L’offre s’est encore diversifiée et notre outil a changé deux fois de concepts de base. Les outils versionnés et leurs contrats ont tenu bon. Je les garde désormais indépendants de l’orchestrateur.'],
    es: ['Elegir demasiado pronto un único entorno de desarrollo', 'Recomendé adoptar un mismo entorno de orquestación para todos los equipos. Esperaba que el mercado se consolidara en un año.', 'El mercado se fragmentó aún más y nuestro entorno cambió dos veces sus conceptos básicos. Las herramientas con control de versiones y sus contratos perduraron. Ahora las mantengo independientes del orquestador.'],
  },
  {
    year: 2024, grade: 'aged-well',
    en: ['Defining metrics before adding AI features', 'An assistant gave the CFO the wrong churn rate. I paused new AI features for a quarter while we agreed on a common definition for each metric and built a semantic layer.', 'We saw no further discrepancies in production. Each new feature took less time because the definitions were already machine-readable. The pause was unpopular for exactly one quarter.'],
    fr: ['Définir les indicateurs avant d’enrichir l’IA', 'Un assistant a donné au directeur financier un taux d’attrition erroné. J’ai suspendu les nouvelles fonctionnalités pendant un trimestre pour harmoniser les définitions et créer une couche sémantique.', 'Aucun nouvel écart en production. Comme les définitions étaient déjà exploitables par les machines, chaque nouvelle fonctionnalité a demandé moins de temps. La pause a été impopulaire pendant exactement un trimestre.'],
    es: ['Definir las métricas antes de añadir funciones de IA', 'Un asistente dio al director financiero una tasa de abandono incorrecta. Puse en pausa las nuevas funciones durante un trimestre para acordar las definiciones y crear una capa semántica.', 'No hubo más discrepancias en producción. Cada función nueva llevó menos tiempo porque los sistemas ya podían interpretar las definiciones. La pausa fue impopular durante exactamente un trimestre.'],
  },
  {
    year: 2024, grade: 'aged-well',
    en: ['Keeping tables portable', 'For the enterprise medallion platform, I chose open table formats. The vendor’s own format would have saved us about six weeks.', 'Two years later the client could move the data to another engine. That option proved worth the extra work when it came time to renegotiate compute prices.'],
    fr: ['Préserver la portabilité des tables', 'Pour la plateforme en médaillon, j’ai retenu des formats de table ouverts. Le format propriétaire nous aurait fait gagner environ six semaines.', 'Deux ans plus tard, le client pouvait changer de moteur de calcul. Cette liberté a largement justifié le travail supplémentaire au moment de renégocier les tarifs.'],
    es: ['Mantener la portabilidad de las tablas', 'Para la plataforma con arquitectura de medallón elegí formatos de tabla abiertos. El formato del proveedor nos habría ahorrado unas seis semanas.', 'Dos años después, el cliente podía cambiar de motor de cálculo. Esa posibilidad compensó con creces el trabajo adicional a la hora de renegociar los precios.'],
  },
  {
    year: 2023, grade: 'aged-well',
    en: ['Sharing a lakehouse across three regions', 'Each region wanted its own warehouse with a synchronization service. I pushed for one lakehouse with different replication rules for each region.', 'Quarterly reconciliation meetings disappeared. The platform also supported the machine learning and agent workloads that arrived in 2024 and 2025. Getting all three regions to agree was worth the effort.'],
    fr: ['Partager un lakehouse entre trois régions', 'Chaque région souhaitait garder son entrepôt et synchroniser les données. J’ai défendu un lakehouse commun avec des règles de réplication propres à chaque région.', 'Les réunions trimestrielles de rapprochement des chiffres ont disparu. La plateforme a aussi accueilli les modèles prédictifs et les agents arrivés en 2024 et 2025. Obtenir l’accord des trois régions en valait la peine.'],
    es: ['Compartir un lakehouse entre tres regiones', 'Cada región quería conservar su almacén y sincronizar los datos. Defendí un lakehouse común con reglas de replicación específicas para cada región.', 'Desaparecieron las reuniones trimestrales para conciliar cifras. La plataforma también dio cabida al aprendizaje automático y a los agentes que llegaron en 2024 y 2025. Mereció la pena lograr el acuerdo de las tres regiones.'],
  },
  {
    year: 2023, grade: 'aged-well',
    en: ['Giving each domain its own team', 'At 40 people, delivery was slowing. I divided the group into domain teams and one shared platform team, then paused hiring for two quarters.', 'Output per person returned to the level we had at half the size. I should have written down the new lead role earlier. Two leads had accepted a different job in their minds and it took a quarter to sort out.'],
    fr: ['Confier chaque domaine à une équipe', 'À 40 personnes, les délais s’allongeaient. J’ai créé des équipes métier et une équipe plateforme commune, puis gelé les recrutements pendant deux trimestres.', 'Nous avons retrouvé la productivité par personne que nous avions à vingt. J’aurais dû définir par écrit le rôle des responsables plus tôt. Deux d’entre eux avaient compris le poste autrement. Il a fallu un trimestre pour clarifier la situation.'],
    es: ['Asignar un equipo a cada área', 'Al llegar a 40 personas, las entregas se ralentizaron. Organicé equipos por área y un equipo de plataforma compartido. Suspendí las contrataciones durante dos trimestres.', 'Recuperamos la productividad por persona que teníamos con veinte. Debería haber definido antes por escrito el papel de los responsables. Dos habían entendido el puesto de otra manera y tardamos un trimestre en aclararlo.'],
  },
  {
    year: 2022, grade: 'wrong',
    en: ['Relying on a catalog to help people find data', 'I sponsored a company-wide catalog because nobody knew which datasets were available.', 'Adoption never exceeded 20%. We had documented the confusion. Assigning owners and retiring redundant datasets helped far more. Now I leave the catalog until the collection is manageable.'],
    fr: ['Miser sur un catalogue pour retrouver les données', 'J’ai lancé un catalogue à l’échelle de l’entreprise parce que personne ne savait quels jeux de données étaient disponibles.', 'Le taux d’adoption n’a jamais dépassé 20 %. Nous avions documenté la confusion. Désigner des responsables et retirer les jeux de données redondants a été bien plus utile. Je réserve désormais le catalogue à la dernière étape.'],
    es: ['Confiar en un catálogo para encontrar los datos', 'Impulsé un catálogo para toda la empresa porque nadie sabía qué conjuntos de datos estaban disponibles.', 'La adopción nunca superó el 20 %. Habíamos documentado la confusión. Asignar responsables y retirar conjuntos de datos redundantes ayudó mucho más. Ahora dejo el catálogo para el final.'],
  },
  {
    year: 2022, grade: 'mixed',
    en: ['Postponing real-time processing', 'I kept our batch and micro-batch jobs because no business decision required data less than a minute old.', 'For two years we saved money and kept operations simple. Then a pricing decision needed live updates. I waited about six months too long. I now schedule a review of the latency requirement.'],
    fr: ['Reporter le traitement en temps réel', 'J’ai maintenu les traitements par lots et par microlots. Aucune décision ne nécessitait alors des données de moins d’une minute.', 'Pendant deux ans, nous avons réduit les coûts et simplifié l’exploitation. Puis la tarification a exigé des mises à jour en temps réel. J’ai réagi avec environ six mois de retard. Depuis, je prévois des points réguliers sur les délais acceptables.'],
    es: ['Aplazar el procesamiento en tiempo real', 'Mantuve el procesamiento por lotes y microlotes porque ninguna decisión requería datos de menos de un minuto de antigüedad.', 'Durante dos años ahorramos dinero y simplificamos las operaciones. Después, un caso de fijación de precios exigió actualizaciones en tiempo real. Reaccioné unos seis meses tarde. Ahora programo revisiones de la latencia que admite cada decisión.'],
  },
  {
    year: 2021, grade: 'aged-well',
    en: ['Moving transformations to dbt', 'I moved transformation logic to dbt early. I expected tested SQL under version control to last through platform changes.', 'The code survived two migrations. Some early macros grew difficult to maintain, so I now pay closer attention to how much logic goes into each one.'],
    fr: ['Adopter dbt pour les transformations', 'J’ai transféré très tôt la logique de transformation dans dbt. Je pensais que du SQL testé et versionné résisterait aux changements de plateforme.', 'Le code a traversé deux migrations. Certaines des premières macros sont devenues difficiles à maintenir. Je veille davantage à limiter la complexité de chacune.'],
    es: ['Adoptar dbt para las transformaciones', 'Trasladé pronto la lógica de transformación a dbt. Confiaba en que el código SQL con pruebas y control de versiones resistiría los cambios de plataforma.', 'El código sobrevivió a dos migraciones. Algunas de las primeras macros se volvieron difíciles de mantener. Ahora cuido más la complejidad de cada una.'],
  },
];
