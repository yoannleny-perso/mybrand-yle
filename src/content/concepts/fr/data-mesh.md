---
title: "Le data mesh et la responsabilité par domaine"
slug: "data-mesh"
cluster: "data-architecture"
depth: "intermediate"
definition: "Dans un data mesh, chaque domaine métier gère ses produits de données. Une plateforme et des règles communes permettent de les utiliser ensemble."
readingTime: 11
lastReviewed: "2026-03-15"
---

## Définition

Le data mesh est un modèle basé sur quatre principes, proposé par Zhamak Dehghani en 2019 :

1. **Propriété des données par les équipes métier** — les équipes métier sont responsables de leurs données, du début à la fin du processus.
2. **Les données en tant que produit** — les données métier sont considérées comme un produit doté d’utilisateurs, de SLA et d’un plan stratégique.
3. **Plateforme de données auto-service** — une équipe centrale chargée de la plateforme permet aux équipes métier d’exercer cette responsabilité sans avoir à réinstaller l’infrastructure dans chaque domaine.
4. **Gouvernance computationnelle fédérée** — les politiques globales sont codées et mises en œuvre au niveau de la plateforme.

Le mesh représente avant tout un *mode de fonctionnement* plutôt qu’un choix technologique. Les plateformes qui sous-tendent une architecture en mesh ressemblent beaucoup à celles utilisées par une organisation sans architecture en mesh. La différence réside dans *le fait de savoir qui est responsable de quoi*.

## Pourquoi c’est important

Les équipes chargées des données centralisées atteignent une limite de croissance autour de 25 personnes, ainsi qu’une limite de crédibilité autour de 40. Au-delà de ces seuils, le goulot d’étranglement n’est plus lié à la technologie, mais à la *charge cognitive* : l’équipe centrale ne parvient pas à comprendre suffisamment en profondeur chaque domaine pour le modéliser correctement, tandis que les équipes concernées ne peuvent pas faire prioriser leurs demandes assez rapidement. Le résultat est une culture du report des tâches et une baisse progressive de la qualité.

Le data mesh représente la solution structurale idéale : il s’agit d’arrêter de tenter d’élargir les capacités de l’équipe centrale et, au lieu de cela, de déléguer les responsabilités vers les équipes externes, tout en mettant en place une plateforme qui rend cette délégation possible. Lorsqu’il est bien mis en œuvre, l’équipe centrale devient un levier de performance plutôt qu’un goulot d’étranglement.

Mal mise en œuvre, cette approche en grille devient le pire des deux mondes : des équipes métier qui ne savent pas comment prendre en charge les données, aucune autorité centrale pour garantir la qualité, et une plateforme que personne n’utilise car les politiques définies restent purement théoriques.

## Fonctionnement

### Les quatre principes en pratique

**Propriété des domaines.** Chaque domaine d’activité (ventes, chaîne d’approvisionnement, produits, finances) est responsable de ses propres produits de données. Cette responsabilité signifie que l’équipe concernée est chargée de créer, de maintenir, de surveiller et de retirer de service ces produits de données, tout en étant tenue pour responsable de leur qualité.

**Les données en tant que produit de données.** Chaque produit de données dispose d’un propriétaire désigné, d’une interface publique (le contrat de données), d’un SLA, de documents explicatifs ainsi que d’une politique de versionning. Les utilisateurs de ce produit (d’autres domaines, outils de BI, systèmes d’IA, agents) l’exploitent via l’interface prévue par le contrat, sans avoir à accéder directement au système source.

**Plateforme d’auto-service.** L’équipe centrale chargée de la plateforme met en place des modèles d’ingestion, des schémas de transformation, une couche de stockage unifiée, un catalogue, un ensemble d’outils de gouvernance ainsi que des fonctionnalités d’observabilité. Les différents domaines utilisent cette plateforme ; ils ne développent pas leurs propres solutions.

**Gouvernance fédérée.** Les politiques globales (gestion des PII, classification des données, schémas d’accès, conventions de nommage) sont définies de manière centralisée, mais traduites en contrôles automatisés exécutés au niveau de la plateforme. Les domaines ne peuvent pas s’y soustraire, mais ils n’ont pas non plus à les appliquer manuellement.

### Quand adopter

Le modèle Mesh constitue la solution idéale dans les cas suivants :
- L’organisation dispose de plus de ~5 domaines métier suffisamment autonomes,
- L’équipe chargée des données centrale compte plus de 25 membres,
- Au moins un domaine est suffisamment mature pour pouvoir gérer un produit de données de manière fiable,
- La direction est prête à investir dans une équipe dédiée à la plateforme pendant 12 mois ou plus avant que les avantages du modèle Mesh ne deviennent visibles.

Le modèle Mesh n’est pas la solution adaptée dans les cas suivants :
- L’organisation est suffisamment petite pour qu’une seule équipe puisse répondre aux besoins de tous ;
- Les différents domaines ne disposent ni des compétences techniques ni de la volonté nécessaires pour prendre en charge leurs propres données ;
- L’équipe centrale est déjà en train de rééquiper la plateforme (il convient de s’y atteler en premier) ;
- La direction cherche des résultats rapides (le modèle Mesh ne permet pas d’obtenir de tels résultats).

## Comparatif des solutions

En principe, le data mesh est indépendant des plateformes, mais plusieurs fournisseurs ont développé un soutien explicite pour ce modèle.

| Aspect | Databricks Lakehouse + Unity Catalog | Snowflake (avec Horizon) | Confluent (axé sur Kafka) | Microsoft Fabric |
|---|---|---|---|---|
| **Isolation des domaines** | Catalogues et schémas avec mécanismes d’attribution des droits | Bases de données, schémas, RBAC | Propriété des sujets, RBAC | Espaces de travail |
| **Publication des produits** | Unity Catalog + Delta Sharing | Applications natives de Snowflake + Marketplace | Schema Registry + Stream Catalog | OneLake + raccourcis |
| **Gouvernance** | Unity Catalog (traçabilité, PII, accès) | Horizon (DCM, traçabilité, accès) | Gouvernance des flux de données | Intégration avec Purview |
| **Auto-service** | DBSQL, Workflows, MLflow | Notebooks, intégration avec dbt, tables dynamiques | ksqlDB, Connect, Stream Designer | Pipelines, Notebooks, KQL |
| **Partage inter-domaines** | Delta Sharing (protocole ouvert) | Partage sécurisé de données (propriétaire) | Sujets + ACLs | Raccourcis OneLake |
| **Idéal pour** | Charges de travail hétérogènes (SQL+ML+streaming) | Architecture centrée sur SQL | Architecture déclenchée par des événements | Architecture Microsoft-shop |

**Databricks + Unity Catalog.** La plateforme la plus performante actuellement disponible pour mettre en œuvre des architectures de type mesh de bout en bout. La hiérarchie d’Unity Catalog (metastore → catalog → schéma → table) correspond parfaitement à la structure plateforme → domaine → produit → actif. Le protocole ouvert Delta Sharing permet un partage entre domaines sans risque de dépendance vis-à-vis d’un fournisseur. L’apprentissage automatique et le traitement en continu fonctionnent tous deux sur la même plateforme.

**Snowflake + Horizon.** Une solution idéale pour les organisations axées sur SQL. Les applications natives ainsi que le partage sécurisé de données permettent une publication de produits entre différents domaines de manière élégante. L’inconvénient réside dans des charges de travail liées à l’IA et au traitement en continu plus lourdes — possibles, mais non intégrées nativement.

**Confluent.** Le pattern du réseau d’événements. Les topics deviennent des produits de données ; le registre de schémas constitue alors le contrat ; les utilisateurs s’abonnent à ces flux. Cette approche est particulièrement efficace lorsque l’organisation est pilotée par des événements, mais elle est moins adaptée lorsque la plupart des utilisateurs ont besoin de requêtes SQL.

**Microsoft Fabric.** La solution idéale lorsque l’organisation utilise intensivement Microsoft. Le modèle de raccourci d’OneLake est conceptuellement similaire à Delta Sharing. Il mérite d’être évalué, mais se trouve à un stade de maturité inférieur à celui de Databricks ou Snowflake.

## Mon point de vue

> *Je recommande d’évoluer vers un data mesh lorsque l’entreprise compte au moins cinq domaines et que l’équipe centrale n’arrive plus à suivre. Ailleurs, je conseille rarement d’en faire le point de départ. Sur mes missions, la transition prend généralement de 18 à 36 mois. Les domaines commencent par assumer la responsabilité de leurs données, puis les gèrent comme des produits. Viennent ensuite l’investissement dans la plateforme et la gouvernance commune. Je préfère installer ces pratiques avant de donner un nom à la transformation.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Les données comme produit](/fr/concepts/data-as-a-product)
- [Les contrats de données](/fr/concepts/data-contracts)
- [Organisation des équipes de données et d’IA](/fr/concepts/team-topologies)

## Références

- *Data Mesh: Delivering Data-Driven Value at Scale* — Zhamak Dehghani, O'Reilly
- *How to Move Beyond a Monolithic Data Lake to a Distributed Data Mesh* — Dehghani, martinfowler.com (2019)
