---
title: "L’architecture en médaillon"
slug: "medallion-architecture"
cluster: "data-architecture"
depth: "intermediate"
definition: "Dans un lakehouse en médaillon, trois couches séparent les données brutes, les données vérifiées et les indicateurs métier."
readingTime: 11
lastReviewed: "2026-03-15"
---

## Définition

L’architecture en médaillon organise un lakehouse en trois couches. On y conserve les données d’origine, on les vérifie puis on les prépare pour des usages précis. Les noms Bronze, Silver (argent) et Gold (or) indiquent le degré de préparation des données.

Databricks a popularisé le terme. Le principe reprend les étapes de réception, de préparation et de restitution des entrepôts classiques. Dans un lakehouse, le stockage et le calcul sont séparés. Les analystes SQL, les modèles prédictifs et les agents IA peuvent ainsi travailler sur les mêmes données.

## Pourquoi c’est important

Quand toutes les tables se ressemblent, il est difficile de savoir lesquelles ont passé les contrôles. Une équipe risque alors de bâtir un rapport financier sur une extraction brute ou de retraiter des données déjà nettoyées.

Chaque couche apporte une garantie.

1. **Bronze conserve l’original.** On peut rejouer les traitements à partir des données reçues.
2. **Silver garantit la cohérence.** Les schémas sont appliqués, les contrôles effectués et l’historique conservé.
3. **Gold prépare les données pour un usage métier.** Les noms et les calculs reprennent le vocabulaire des utilisateurs.

Un dirigeant peut alors demander *dans quelle couche se trouve le chiffre* et savoir quels contrôles il a déjà subis.

## Fonctionnement

### Bronze — conserver les données d’origine

On y ajoute les données telles qu’elles arrivent. Je n’autorise que deux types d’opérations. Les opérations techniques, comme convertir un fichier JSON en Parquet, économisent du stockage. Les opérations de traçabilité ajoutent l’heure de réception, la source et l’identifiant de l’exécution. Le schéma peut être appliqué à la lecture. Les enregistrements restent intacts.

À ce stade, je résiste à la tentation de supprimer les doublons, de convertir les types ou de filtrer des lignes. Si un problème survient plus loin, il faudra pouvoir reconstituer exactement ce que la source a envoyé.

### Silver (argent) — vérifier et harmoniser

Chaque chargement vérifie les types, les clés étrangères et les règles de qualité. C’est ici qu’on relie les sources, qu’on harmonise les dimensions communes et qu’on conserve l’historique des modifications. Les choix de capture des changements (CDC) et de gestion des dimensions à évolution lente (SCD) se font à ce niveau.

Les tables portent le nom des entités métier, comme les clients, les commandes, les salariés ou les contrats. L’utilisateur n’a plus à connaître le nom technique de la source, par exemple `salesforce_account` ou `hr_employees_v2`.

### Gold (or) — répondre à un besoin précis

Une même table Silver peut alimenter un schéma en étoile pour la BI, une table dénormalisée pour l’apprentissage automatique, des agrégats pour les rapports ou une vue matérialisée pour un tableau de bord qui doit répondre vite.

Je veille à ce que les tables Gold soient faciles à recalculer et à retirer. Quand une équipe demande une nouvelle vue, on la crée dans Gold. Si elle ne s’en sert plus, on peut la supprimer sans perturber Silver.

### Orchestrer le passage entre les couches

Les transferts doivent être automatiques, observables et idempotents. Autrement dit, les relancer avec les mêmes entrées ne doit pas modifier le résultat. Pour chaque table, je demande un responsable, un objectif de fraîcheur, un contrat de qualité et une traçabilité jusqu’à Bronze. Sans ces garanties, les noms des couches ne servent pas à grand-chose.

## Comparatif des solutions

Les plateformes se distinguent par les formats de stockage, les moteurs de calcul, les règles de gouvernance et le mode de facturation.

| Aspect | Databricks | Snowflake | BigQuery |
|---|---|---|---|
| **Modèle de stockage** | Delta Lake (ouvert) sur du stockage d’objets cloud | Tables natives Snowflake ou tables Apache Iceberg | Stockage natif BigQuery ou tables Iceberg sur Cloud Storage |
| **Modèle de calcul** | Clusters basés sur Spark ; entrepôts SQL sans serveur ; moteur Photon | Entrepôts virtuels auto-échelonnables ; solutions sans serveur et dédiées | Entièrement sans serveur ; facturation basée sur des slots ou à la demande |
| **Politique de tarification** | Consommation de DBU + infrastructure cloud | Consommation de crédits (calcul) + stockage | Octets scannés à la demande ou capacité réservée |
| **Idéal pour** | Charges de travail lourdes en apprentissage automatique et en IA, équipes d’ingénierie des données expertes en codage | Équipes d’analyse qui privilégient l’ergonomie SQL et la simplicité d’administration | Équipes qui utilisent déjà GCP, analyses ad hoc, ML via Vertex |
| **À surveiller** | Surcoût lié à la gestion des clusters ; risque de séparation entre traitement ML et SQL si non géré avec soin | Coûts d’export et de stockage pour les couches très volumineuses | Conflits de slots en cas de charge simultanée ; surprises tarifaires |
| **Ma propre expérience** | Plateforme principale dans la plupart des projets | Utilisée comme couche d’entrepôt dans des architectures hybrides | Utilisée dans les entreprises qui travaillent sur Google Cloud |

**Databricks.** Le format Delta Lake et Unity Catalog s’accordent bien avec l’architecture en médaillon. Spark et Photon prennent en charge les transformations complexes de Bronze vers Silver. Les entrepôts SQL sans serveur donnent accès aux données Gold sans imposer la gestion de clusters. Avec Databricks SQL et Lakehouse Federation, la plateforme peut aussi répondre aux besoins des équipes de BI.

**Snowflake.** Les tables Iceberg et les tables externes permettent de mettre en œuvre les trois couches dans un environnement familier aux équipes SQL. Silver et Gold sont simples à gérer. Pour Bronze, à très grande échelle, je surveille le coût du stockage et le recours aux tables externes. Time Travel, le clonage sans copie et les fonctions de gouvernance sont particulièrement utiles pour les analyses.

**BigQuery.** Le modèle sans serveur dispense les équipes de gérer les clusters. BigLake et Iceberg permettent de structurer les couches, Looker donne accès aux indicateurs de Gold et Vertex AI facilite l’apprentissage automatique. La conception des requêtes mérite une attention particulière, car les explorations qui parcourent beaucoup de données peuvent coûter cher.

## Mon point de vue

> *Je choisis généralement Databricks pour une architecture en médaillon qui intègre dès le départ l’apprentissage automatique et les agents IA. J’opte pour Snowflake si l’équipe travaille surtout en SQL, si la gouvernance et la facilité d’utilisation priment sur le débit d’entraînement et si le faible besoin d’administration libère du temps pour une petite équipe. Pour une petite équipe déjà sur Google Cloud, j’envisagerais BigQuery. L’architecture reste la même. Le choix de la plateforme dépend de l’équipe qui va la faire vivre.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Lac de données, entrepôt ou lakehouse ?](/fr/concepts/data-lake-vs-warehouse-vs-lakehouse)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)
- [Les données comme produit](/fr/concepts/data-as-a-product)

## Étude de cas

- [Architecture en médaillon à l’échelle d’un groupe](/fr/work/enterprise-medallion-stack)

## Références

- *Databricks: What is a Medallion Architecture* — databricks.com/glossary/medallion-architecture
- *Building the Lakehouse* — Bill Inmon et Mary Levins
- *The Data Engineering Cookbook* — Andreas Kretz
