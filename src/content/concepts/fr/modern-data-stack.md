---
title: "Les composantes d’une plateforme de données moderne"
slug: "modern-data-stack"
cluster: "data-architecture"
depth: "foundational"
definition: "Une plateforme modulaire sépare la collecte, le stockage, la transformation et la restitution des données pour faire évoluer chaque composant séparément."
readingTime: 7
lastReviewed: "2026-03-15"
---

## Définition

L’« architecture de données moderne » est un terme abrégé désignant un modèle architectural apparu lorsque les entrepôts de données cloud sont devenus suffisamment abordables pour permettre de conserver les données brutes à l’intérieur d’eux. Contrairement au modèle traditionnel Extraction → Transformation → Chargement (où la transformation avait lieu *avant* que les données n’arrivent dans l’entrepôt), le modèle moderne repose sur un flux Extraction → Chargement → Transformation : les données sont chargées brutes puis transformées directement dans l’entrepôt à l’aide d’outils basés sur SQL.

La pile canonique se compose de six couches : l’ingestion, le stockage, la transformation, la couche sémantique, l’analyse de données et la consommation, ainsi que le reverse-ETL et l’activation. Chaque couche correspond à un fournisseur ou un outil distinct, pouvant être remplacé de manière indépendante.

## Pourquoi c’est important

L’architecture de données moderne a résolu trois problèmes liés au paradigme ancien :

1. **Les goulets d’étranglement ETL** — la transformation ne nécessite plus de plateforme ETL dédiée ; le SQL dans l’entrepôt de données suffit.
2. **L’emprisonnement par le fournisseur** — des outils modulaires permettent de remplacer n’importe quel composant individuel sans devoir tout réconstruire.
3. **Le self-service** — les analystes peuvent mettre en place des transformations sans avoir à soumettre de demandes aux équipes d’ingénierie.

En 2026, ce modèle est à ce point dominant que l’expression « architecture de données moderne » ne décrit plus rien de réellement moderne. La prochaine vague architecturale — les systèmes de données agentiques, le machine learning conçu pour fonctionner nativement avec les lakehouse, ainsi que l’IA axée sur la sémantique — est en train d’être développée *à partir de* cette architecture de données, et non pour la remplacer.

## Fonctionnement

Une pile technique moderne typique se présente comme suit :

| Couche | But | Outils courants |
|---|---|---|
| **Ingestion** | Recevoir les données brutes provenant de différentes sources pour les stocker | Fivetran, Airbyte, Stitch, Hevo |
| **Stockage / Calcul** | Entrepôt cloud ou lakehouse | Snowflake, BigQuery, Databricks, Redshift |
| **Transformation** | Modélisation et tests basés sur SQL | dbt, SQLMesh, Coalesce |
| **Couche sémantique** | Définition de métriques gérées | Cube, dbt Semantic Layer, LookML |
| **BI / Consommation** | Tableaux de bord et analyses ad hoc | Looker, Tableau, Power BI, Lightdash, Hex |
| **ETL inverse** | Envoyer les données de l’entrepôt vers des outils opérationnels | Hightouch, Census, Workato |
| **Observabilité** | Surveiller la fraîcheur, la qualité et le lineage des données | Monte Carlo, Bigeye, Soda, Acceldata |

Glue : orchestration (Airflow, Dagster, Prefect) et un catalogue (Atlan, Collibra, Unity Catalog).

## Comparatif des solutions

Les débats sur les architectures phares en 2026 :

- **Ingestion** — Fivetran pour les sources SaaS à l’échelle de l’entreprise ; Airbyte lorsque le coût ou l’hébergement autonome sont des facteurs déterminants.
- **Stockage** — Snowflake pour les solutions axées sur SQL ; Databricks pour celles centrées sur l’IA et le machine learning ; BigQuery pour les environnements natifs de GCP.
- **Transformation** — dbt reste la solution par défaut ; SQLMesh constitue une alternative fiable pour les entreprises souhaitant une couche sémantique plus robuste.
- **Couche sémantique** — Cube remporte la bataille des solutions conscientes des besoins en IA ; la couche sémantique de dbt s’impose dans les environnements natifs de dbt.
- **BI** — les choix dépendent davantage des licences existantes que des capacités techniques ; Looker pour une gestion rigoureuse des données, Power BI pour une large gamme de fonctionnalités, Tableau pour une approche axée sur les analystes, Lightdash pour les environnements natifs de dbt, et Hex pour les solutions centrées sur les notebooks.

## Mon point de vue

> *Une plateforme de données moderne est devenue le point de départ de tous les projets que je lance. Les décisions stratégiques concernent désormais ce qu’on construit au-dessus : les définitions communes de la couche sémantique, les interfaces accessibles aux agents et l’organisation du travail. Les outils de base, eux, se sont largement standardisés.*
>
> *— Yoann*

---

## Pour aller plus loin

- [L’architecture en médaillon](/fr/concepts/medallion-architecture)
- [Les composantes d’une plateforme décisionnelle](/fr/concepts/modern-bi-stack)
- [Transformer les données avec dbt, SQLMesh ou Coalesce](/fr/concepts/data-transformation-with-dbt)
