---
title: "Transactions et analyse de données avec OLTP, OLAP et HTAP"
slug: "oltp-vs-olap-vs-htap"
cluster: "data-architecture"
depth: "intermediate"
definition: "L’OLTP traite les transactions, l’OLAP analyse de grands volumes de données et le HTAP réunit les deux usages sur une plateforme."
readingTime: 6
lastReviewed: "2026-03-15"
---

## Définition

Les systèmes **OLTP** (Online Transaction Processing) gèrent des opérations de lecture et d’écriture de petits ensembles de données, à forte fréquence et avec une faible latence — il s’agit de la base de données qui soutient votre application. Les systèmes **OLAP** (Online Analytical Processing) effectuent des analyses approfondies sur de grandes quantités de données afin de calculer des agrégats — ce sont donc l’entrepôt de données qui alimente vos tableaux de bord. Les systèmes **HTAP** (Hybrid Transactional/Analytical Processing) cherchent à combiner ces deux fonctionnalités au sein du même moteur.

Les différences sont profondes : les bases de données OLTP utilisent un stockage orienté lignes, des index B-tree ainsi que des transactions ACID optimisées pour un débit élevé d’écriture. Les bases de données OLAP, quant à elles, recourent à un stockage orienté colonnes, à une exécution vectorisée et à des plans de requête optimisés pour des scans de toute la table.

## Pourquoi c’est important

Confondre ces deux types d’entrepôts de données constitue la plus fréquente erreur architecturale dans les entreprises en phase de développement. Il est possible d’exécuter des analyses sur la base de données OLTP (Postgres) tant que tout fonctionne correctement, mais dès que cela cesse d’être le cas, l’application ralentit, car les requêtes analytiques verrouillent les lignes ou épuisent la mémoire tampon. De son côté, l’exécution de transactions sur l’entrepôt de données OLAP se révèle simplement très lente.

La solution architecturale réside dans la réplication : les données circulent de l’OLTP vers l’OLAP grâce au CDC ou à des traitements par lots. L’HTAP promet de supprimer ce besoin ; en pratique, il convient à des cas d’usage spécifiques, mais il remplace rarement un entrepôt de données dédié.

## Fonctionnement

| Propriété | OLTP | OLAP | HTAP |
|---|---|---|---|
| **Disposition du stockage** | Orienté lignes | Orienté colonnes | Hybride (colonnes + lignes, ou lignes en mémoire par-dessus des colonnes) |
| **Requête typique** | `SELECT ... WHERE id = ?` | `SELECT ..., COUNT(*) GROUP BY ...` | Les deux |
| **Cible de latence** | <10 ms | Secondes à minutes | Mixte |
| **Mises à jour** | Fréquentes, de petite taille | Rares, en masse | Les deux |
| **Index** | B-tree, hash | Cartes de zone, filtres Bloom, ordres de tri | Mixte |

## Comparatif des solutions

| Charge de travail | Choix courants |
|---|---|
| **OLTP** | Postgres, MySQL, CockroachDB, Aurora, Spanner, MongoDB, DynamoDB |
| **OLAP** | Snowflake, BigQuery, Databricks SQL, Redshift, ClickHouse |
| **HTAP** | TiDB, SingleStore, tables hybrides Snowflake (Unistore), CockroachDB+Materialize |

**La question HTAP en 2026.** Un véritable HTAP — c’est-à-dire un même moteur capable de gérer à la fois les transactions en production et les requêtes analytiques sur des données en temps réel, sans nécessiter de réplication — est désormais véritablement viable pour un certain type d’applications : la personnalisation en temps réel, l’analyse opérationnelle sur des volumes de données de petite à moyenne taille, ainsi que la détection de la fraude, où la fraîcheur des données prime sur l’échelle. Pour les analyses à l’échelle d’un entrepôt de données dans toute l’entreprise, l’HTAP remplace rarement un lakehouse ou un entrepôt de données dédié.

## Mon point de vue

> *Je réserve l’OLTP à l’application et l’OLAP à l’analyse. La capture des changements, ou CDC, assure la liaison. L’HTAP a sa place pour certains usages comme la personnalisation en temps réel et l’analyse opérationnelle. Pour l’analyse à l’échelle d’une entreprise, je conserve un lakehouse dédié. Quand une jeune entreprise me dit que ses analyses tournent encore très bien sur Postgres, je prévois généralement de revoir la question dans six à douze mois.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Capture des changements de données (CDC)](/fr/concepts/cdc-change-data-capture)
- [Les composantes d’une plateforme de données moderne](/fr/concepts/modern-data-stack)
- [Lac de données, entrepôt ou lakehouse ?](/fr/concepts/data-lake-vs-warehouse-vs-lakehouse)
