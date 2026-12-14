---
title: "Formats de table ouverts avec Iceberg, Delta et Hudi"
slug: "open-table-formats"
cluster: "data-architecture"
depth: "advanced"
definition: "Iceberg, Delta Lake et Hudi utilisent des métadonnées pour transformer des fichiers en tables avec historique des versions et mises à jour transactionnelles."
readingTime: 12
lastReviewed: "2026-03-15"
---

## Définition

Un lakehouse moderne stocke physiquement les données sous forme de fichiers Parquet dans un système de stockage d’objets. En soi, il ne s’agit que d’un ensemble de fichiers — sans transactions, sans évolution du schéma, sans écritures simultanées, et sans possibilité de revenir en arrière dans le temps. Un format de table ouverte constitue une couche de métadonnées qui transforme cet ensemble de fichiers en une *table* offrant des garanties de niveau base de données.

Les trois formats qui compteront en 2026 sont Apache Iceberg, Delta Lake et Apache Hudi. Ils résolvent des problèmes similaires en offrant des compromis significativement différents.

## Pourquoi c’est important

Le choix du format des tables constitue la décision architecturale la plus importante dans la mise en place d’un lakehouse. Il détermine :

- Quels moteurs de calcul peuvent lire et écrire dans vos tables
- À quel point les opérations sur les métadonnées deviennent coûteuses à grande échelle
- Dans quelle mesure vous pouvez changer de fournisseur plus facilement par la suite
- Le traitement en continu et le traitement par lots peuvent-ils partager les mêmes tables ?
- Comment fonctionnent en pratique la traçabilité et la rétrospective des données

Un mauvais choix à cet égard est certes réparable, mais coûteux : il faut généralement entre 6 et 12 mois pour effectuer la migration si l’organisation dépasse les limites optimales de ce format.

## Fonctionnement

Ces trois formats suivent tous le même schéma général : en plus des fichiers de données Parquet, ils conservent des fichiers de métadonnées qui indiquent quels fichiers de données appartiennent à quelle version de la table. Les lecteurs consultent ces métadonnées ; les écrivains enregistrent de nouvelles métadonnées de manière atomique. Les mécanismes mis en œuvre diffèrent cependant.

### Apache Iceberg

Iceberg utilise un modèle de métadonnées hiérarchique : un catalogue fait référence au fichier de métadonnées actuel, qui à son tour fait référence à une liste de manifestes, lesquels renvoient aux fichiers de manifestes eux-mêmes, et finalement aux fichiers de données. Les snapshots jouissent d’un statut prioritaire. L’évolution du schéma est robuste. De plus, l’évolution des partitions est particulièrement bien prise en charge — il est possible de modifier le partitionnement d’une table sans avoir à réécrire les données.

Le support des moteurs de calcul est le plus étendu parmi les trois : Spark, Trino, Flink, Snowflake, BigQuery, Redshift, Dremio, Presto, ClickHouse, ainsi que de plus en plus DuckDB.

### Delta Lake

Delta utilise un journal de transactions (`_delta_log`) — une séquence de fichiers JSON qui ne peut être modifiée qu’après ajout, enregistrant chaque modification, avec des points de contrôle périodiques au format Parquet. Ce format a été développé au sein de Databricks avant d’être rendu open source. Les écritures passent par ce journal ; les lecteurs reconstituent l’état de la table en retraçant les événements enregistrés dans le journal.

L’application et l’évolution des schémas sont désormais bien établies. Les mécanismes permettant de modifier les structures de données de manière efficace sont simples à mettre en œuvre. Les optimisations de performance (tri Z, clustering dynamique, vectorisation par photons sur Databricks) se distinguent par leur excellence au sein de l’écosystème Databricks.

### Apache Hudi

Hudi a été conçu chez Uber pour un cas d’usage spécifique : l’ingestion incrémentale accompagnée d’actualisations et de suppressions fréquentes. Il prend en charge deux types de tables — le mode *Copy-on-Write* (qui réécrit les fichiers lors des mises à jour) et le mode *Merge-on-Read* (qui enregistre les deltas et les fusionne au moment de la lecture). Hudi a été le premier format à prendre au sérieux les concepts de CDC et d’upserts, et il reste la solution la plus adaptée aux charges de travail caractérisées par des mutations fréquentes.

## Comparatif des solutions

| Aspect | Apache Iceberg | Delta Lake | Apache Hudi |
|---|---|---|---|
| **Origine** | Netflix (aujourd’hui ASF) | Databricks (aujourd’hui Linux Foundation) | Uber (ASF) |
| **Gouvernance** | Neutre par rapport aux fournisseurs, avec un large éventail de supports de catalogues | Initialement piloté par Databricks ; référence OSS complétée par des améliorations de Databricks | Géré par l’ASF, mais son adoption reste concentrée |
| **Soutien des moteurs de calcul** | Le plus large — Spark, Trino, Flink, Snowflake, BigQuery, Redshift, Dremio, ClickHouse | Fort sur Databricks ; développement externe via Delta UniForm | Fort avec Spark/Flink ; moins développé ailleurs |
| **Options de catalogage** | REST Catalog, Nessie, Polaris, AWS Glue, Hive | Unity Catalog, Hive Metastore, Glue | Hive Metastore, AWS Glue |
| **Évolution du schéma** | Complète (ajout, suppression, renommage, réorganisation, élargissement de type) | Solide (ajout, suppression, élargissement de type ; renommage via UniForm) | Solide, mais avec des réserves |
| **Évolution des partitions** | Oui — c’est son point fort | Non (le clustering liquide offre une fonctionnalité similaire) | Limitée |
| **Voyage dans le temps** | Oui | Oui | Oui |
| **Ergonomie CDC/Upsert** | Bonne, en amélioration constante | Excellente sur Databricks (MERGE) | La meilleure — conçue spécifiquement pour cela |
| **Unification streaming + batch** | Forte via Flink + Spark | La plus forte au sein de Databricks | Forte (conçue spécifiquement pour cela) |
| **Trajectoire future** | Norme ouverte par défaut dans l’industrie | En train de rattraper son retard grâce à l’interopérabilité UniForm | Spécialisée — pour les charges de travail à haute mutation |

**Iceberg.** C’est un choix judicieux lorsque plusieurs moteurs de requête doivent lire les mêmes tables. À la fois Snowflake et Databricks se sont engagés officiellement à offrir un support de premier ordre pour Iceberg ; AWS, GCP ainsi que la plupart des fournisseurs indépendants le proposent déjà. Les options se restreignent : choisir Iceberg en 2026 représente la décision la moins risquée pour les nouveaux projets.

**Delta Lake.** C’est toujours la solution idéale si vous êtes attaché à la plateforme Databricks, car les performances, les outils disponibles ainsi que l’intégration avec Unity Catalog y sont les plus optimales. Delta UniForm (qui expose les tables Delta en format compatible Iceberg) atténue considérablement le risque de dépendance excessive. Pour toute architecture qui ne repose pas sur Databricks en 2026, Iceberg représente le choix le plus sûr.

**Hudi.** Spécialisé, mais d’une efficacité redoutable dans son domaine d’expertise. C’est la solution idéale lorsque votre charge de travail principale consiste en l’ingestion en temps réel de données via des flux CDC, avec des délais de propagation des mises à jour compris entre quelques millisecondes et quelques minutes. En dehors de ce cas d’usage, le soutien offert par des écosystèmes plus larges tels qu’Iceberg ou Delta s’avère généralement préférable.

## Mon point de vue

> *Pour un nouveau lakehouse, je privilégie Iceberg avec un catalogue REST, comme Polaris ou Nessie, même quand Databricks est le moteur de calcul principal. Delta UniForm réduit l’effort d’interopérabilité. Garder la liberté de changer de catalogue ou de moteur justifie pour moi le léger surcroît d’exploitation. Je choisis Delta comme format principal si tout repose sur Databricks et que l’équipe préfère ses outils natifs. Je réserve Hudi aux insertions et mises à jour très fréquentes à grande échelle.*
>
> *— Yoann*

---

## Pour aller plus loin

- [L’architecture en médaillon](/fr/concepts/medallion-architecture)
- [Lac de données, entrepôt ou lakehouse ?](/fr/concepts/data-lake-vs-warehouse-vs-lakehouse)
- [Capture des changements de données (CDC)](/fr/concepts/cdc-change-data-capture)

## Références

- *Apache Iceberg specification* — iceberg.apache.org
- *Delta Lake whitepaper* — Armbrust et al., VLDB 2020
- *Apache Hudi documentation* — hudi.apache.org
