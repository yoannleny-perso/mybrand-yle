---
title: "Lac de données, entrepôt ou lakehouse ?"
slug: "data-lake-vs-warehouse-vs-lakehouse"
cluster: "data-architecture"
depth: "intermediate"
definition: "Un lac stocke des fichiers, un entrepôt organise des tables pour l’analyse et un lakehouse ajoute au lac la gestion des tables."
readingTime: 9
lastReviewed: "2026-03-15"
---

## Définition

Un **lac de données** stocke des données structurées sous un format strictement contrôlé, avec un schéma défini au moment de l’écriture, et est optimisé pour les analyses SQL. Un **entrepôt de données**, quant à lui, conserve tous types de données — structurées, semi-structurées ou non structurées — sous leur forme brute dans des systèmes de stockage objet peu coûteux, n’appliquant un schéma qu’au moment de la lecture. Un **lakehouse** représente donc une approche architecturale visant à unir ces deux approches : un stockage économique de type lac de données, associé aux garanties transactionnelles, au contrôle strict du schéma et aux performances SQL propres à un entrepôt de données.

La distinction ne réside pas dans le format de fichier. Elle concerne plutôt la possibilité pour des garanties en temps d’écriture, une flexibilité en temps de lecture et des performances analytiques de coexister sur une même plateforme.

## Pourquoi c’est important

Pendant 30 ans, les entreprises ont dû arbitrer entre la facilité d’utilisation d’un entrepôt, avec ses coûts et sa rigidité, et la souplesse d’un lac, où les données étaient souvent difficiles à exploiter. Beaucoup ont adopté les deux, puis payé le prix de leur intégration. Un lakehouse bien conçu permet de réunir leurs avantages. Mal conçu, il cumule leurs inconvénients.

Le choix parmi ces trois options n’est donc pas une question de technologie, mais bien une question de *mode de fonctionnement*. C’est le niveau de maturité de votre équipe pour gérer telle ou telle couche qui détermine l’architecture qui sera retenue.

## Fonctionnement

### Entrepôt de données (schéma à l’écriture)

Les données sont chargées via des pipelines ETL qui assurent une structure bien définie au moment de l’écriture. Le stockage est propriétaire, de type colonne, et optimisé pour les requêtes analytiques. Le calcul est étroitement lié au stockage dans les entrepôts de données classiques (Teradata, Oracle en environnement on-premises), tandis qu’il est déconnecté dans les entrepôts de données cloud modernes (Snowflake, BigQuery). Les requêtes sont formulées en SQL. La gouvernance est bien établie. La prévisibilité du coût est bonne.

### Lake (schéma à la lecture)

Les données arrivent brutes dans le stockage objet (S3, GCS, ADLS) sous des formats ouverts — JSON, CSV, Parquet, Avro. Aucun schéma n’est imposé au moment de l’écriture. Le schéma est interprété au moment de la lecture par les moteurs de requête (Presto, Trino, Athena, Spark). Le stockage est peu coûteux. Le calcul est flexible. La gouvernance relève *de vous* — ce qui, par le passé, signifiait généralement qu’elle était absente.

### Le lakehouse (la convergence)

Un lakehouse fait appel à un stockage d’objets abordable (à l’image d’un lac), mais ajoute par-dessus un format de table transactionnelle ouvert — Delta Lake, Apache Iceberg ou Apache Hudi. Ces formats permettent d’obtenir des transactions ACID, un contrôle strict du schéma, des fonctionnalités de navigation dans le temps ainsi que de l’indexation, tout en s’appuyant sur des fichiers Parquet classiques. Les moteurs de calcul (Spark, Trino, Snowflake, BigQuery, Dremio) prennent tous en charge ces formats. Le résultat ? Des garanties propres à un entrepôt de données, offertes à un coût similaire à celui d’un lac.

Le lakehouse constitue le choix idéal par défaut pour les nouvelles architectures en 2026. L’entrepôt de données représente la solution adaptée lorsque l’ergonomie SQL prime sur tous les autres critères. Le « pure lake », dans la plupart des cas, n’est qu’un artefact dont vous devriez plutôt migrer vers un autre système que d’en construire un nouveau.

## Comparatif des solutions

| Aspect | Pure Warehouse (Snowflake, BigQuery) | Pure Lake (S3 + Athena/Trino) | Lakehouse (Databricks, Snowflake-Iceberg, BigLake) |
|---|---|---|---|
| **Coût de stockage** | Plus élevé par TB | Le plus bas | Faible (stockage d’objets) |
| **Schéma** | Imposé lors de l’écriture | Déduit lors de la lecture | Imposé via le format de table |
| **ACID** | Oui | Limité | Oui (Delta, Iceberg, Hudi) |
| **Niveau de maturité en matière de gouvernance** | Élevé | Auto-construit | Élevé (Unity Catalog, Polaris) |
| **Adéquation pour l’apprentissage automatique et l’IA** | Limitée (en amélioration actuellement) | Bonne (accès brut) | Optimale (plateforme unique) |
| **Prévisibilité des coûts** | Élevée | Variable | Variable mais transparente |
| **Meilleur adapté à** | Analytiques axées sur SQL | Archivage brut à bas coût | Organisations modernes conscientes de l’IA |

**Snowflake.** L’entrepôt de données cloud de référence pour les analyses axées sur SQL. Le soutien récent pour Iceberg le rapproche du concept de lakehouse, mais le cœur de cette plateforme reste l’entrepôt de données. Elle offre une gouvernance exceptionnelle, la possibilité de revenir en arrière dans le temps et un clonage sans copie. La maîtrise du coût est essentielle à grande échelle.

**BigQuery.** Un entrepôt de données qui a toujours présenté, en partie, des caractéristiques propres à un lakehouse — requêtes fédérées, tables externes, ainsi que le nouveau BigLake intégrant Iceberg. Les avantages économiques liés au modèle sans serveur sont inégalés pour les charges de travail ad hoc. Il représente la solution idéale pour les organisations utilisant exclusivement GCP.

**Databricks Lakehouse.** L’implémentation de référence en matière de lakehouse. Delta Lake, Unity Catalog, Spark, Photon et DBSQL permettent de gérer à la fois les cas d’usage liés aux entrepôts de données et aux lakehouses au sein d’une même plateforme, sous un même modèle de gouvernance. Il s’agit de la plateforme de prédilection lorsque les charges de travail liées à l’IA et à les systèmes d’agents IA occupent une place centrale.

**Déploiements Pure-lake (S3 + Athena/Trino).** Ils restent adaptés aux besoins d’archivage, de stockage à long terme pour des raisons réglementaires, ainsi qu’aux activités d’exploration de données en science des données, où la gouvernance est assurée par l’utilisateur. Ils ne constituent cependant que rarement la plateforme principale idéale pour une organisation comptant plus de 25 personnes, sans entraîner des coûts d’ingénierie importants.

## Mon point de vue

> *Aujourd’hui, quand on me parle d’un lac de données, je pense d’abord à un lakehouse. Un lac classique reste pertinent pour les archives rarement consultées et certains usages spécialisés. Pour la plateforme principale, j’hésite entre un entrepôt centré sur SQL, comme Snowflake ou BigQuery, et un lakehouse unifié comme Databricks. Si les projets des 18 prochains mois incluent l’apprentissage automatique et les agents IA, je privilégie le lakehouse. Sinon, pour une équipe plus à l’aise avec SQL qu’avec Spark, je choisis l’entrepôt.*
>
> *— Yoann*

---

## Pour aller plus loin

- [L’architecture en médaillon](/fr/concepts/medallion-architecture)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)
- [Les composantes d’une plateforme de données moderne](/fr/concepts/modern-data-stack)

## Références

- *Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics* — Armbrust et al., CIDR 2021
- *Designing Data-Intensive Applications* — Martin Kleppmann
