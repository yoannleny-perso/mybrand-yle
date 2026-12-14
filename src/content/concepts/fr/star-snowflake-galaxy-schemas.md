---
title: "Schémas en étoile, en flocon et en constellation"
slug: "star-snowflake-galaxy-schemas"
cluster: "data-architecture"
depth: "intermediate"
definition: "Ces trois schémas organisent les faits mesurables et les dimensions qui les décrivent, comme le client, le produit et la date."
readingTime: 7
lastReviewed: "2026-03-15"
---

## Définition

La modélisation dimensionnelle, formalisée par Ralph Kimball, organise les données analytiques autour de **tables de faits** (les événements ou mesures qui intéressent l’entreprise) et de **tables de dimensions** (le contexte descriptif dans lequel ces faits se produisent). Trois schémas canoniques découlent de ce modèle :

- **Schéma en étoile** — une table de faits à laquelle sont directement rattachées des dimensions dénormalisées.
- **Schéma en flocon de neige** — similaire au schéma en étoile, mais les dimensions sont normalisées en plusieurs tables liées entre elles.
- **Schéma en galaxie (ou constellation de faits)** — plusieurs tables de faits qui partagent des dimensions conformisées.

## Pourquoi c’est important

La modélisation dimensionnelle reste le modèle dominant pour la couche de référence de tout lakehouse moderne — que le stockage de base soit lui-même un lakehouse ou que les utilisateurs incluent des LLM et des agents. Les schémas en étoile se prêtent facilement aux requêtes, sont faciles à enseigner et sont aisément gérés par les optimiseurs de requêtes. La plupart des outils de BI reposent sur cette structure.

Choisir la structure inadaptée — en recourant généralement à une structure trop détaillée alors qu’une structure simplifiée suffirait — augmente la complexité des requêtes et ralentit le travail des analystes, sans apporter d’avantage mesurable.

## Fonctionnement

- **Star** — dénormalisé ; le plus rapide pour les jointures ; présente une certaine redondance dans les données dimensionnelles ; c’est le choix par défaut idéal pour la quasi-totalité des modélisations de la couche or.
- **Snowflake** — les dimensions normalisées réduisent l’espace de stockage et limitent les anomalies de mise à jour ; il sacrifie la simplicité des requêtes pour un gain d’espace marginal qui a rarement d’importance dans les entrepôts de données colonnaires modernes.
- **Galaxy** — plusieurs structures de type Star partageant des dimensions conformisées ; c’est l’état naturel d’un entrepôt de données mature où de nombreux processus métier sont modélisés.

Le concept clé est la **dimension conforme** : une dimension (par exemple, `dim_date`, `dim_customer`) qui est réutilisée de manière identique dans plusieurs tables de faits. Ce sont les dimensions conformes qui permettent de rendre les schémas Galaxy gérables.

## Comparatif des solutions

Il s’agit d’un schéma de modélisation, et non d’un choix de fournisseur — mais la plateforme sur laquelle vous construisez votre solution est importante.

| Aspect | Snowflake / BigQuery (entrepôts) | Databricks (lakehouse) | dbt (transformation) |
|---|---|---|---|
| **Adéquation au schéma étoilé** | Excellente — le stockage colonne favorise la dénormalisation | Excellente | Excellente — les conventions `dim_` et `fct_` de dbt sont conçues pour cela |
| **Génération de clés substitut** | Fonctions SQL natives | Fonctions SQL natives | Macros dbt (`dbt_utils.generate_surrogate_key`) |
| **Soutien au SCD** | Natif via MERGE | MERGE Delta | Prises de vue dbt |

## Mon point de vue

> *Pour la couche Gold, je pars d’un schéma en étoile dont les dimensions sont communes à plusieurs processus métier. Dans dbt, j’utilise les préfixes `dim_` et `fct_`. Avec le stockage en colonnes, le faible gain de place d’un schéma en flocon justifie rarement la complexité supplémentaire des requêtes. À mesure qu’on modélise d’autres processus, les étoiles partagent des dimensions. Le schéma en galaxie se dessine alors de lui-même.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Les dimensions à évolution lente](/fr/concepts/slowly-changing-dimensions)
- [L’architecture en médaillon](/fr/concepts/medallion-architecture)
- [Transformer les données avec dbt, SQLMesh ou Coalesce](/fr/concepts/data-transformation-with-dbt)
