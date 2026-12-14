---
title: "Les dimensions à évolution lente"
slug: "slowly-changing-dimensions"
cluster: "data-architecture"
depth: "intermediate"
definition: "Une dimension à évolution lente détermine comment une modification de fiche client, de produit ou de lieu se répercute sur les rapports historiques."
readingTime: 7
lastReviewed: "2026-03-15"
---

## Définition

Le SCD constitue le vocabulaire de modélisation permettant de répondre à une question précise : *lorsqu’un attribut d’une dimension change, quelles informations l’entrepôt de données doit-il conserver ?* La réponse détermine si les rapports historiques restent exacts ou s’ils se réécrivent automatiquement.

Les sept types canoniques :

- **Type 0** — ne jamais changer. La valeur d’origine constitue la vérité absolue.
- **Type 1** — écraser les données. Seule la valeur actuelle est conservée ; l’historique est perdu.
- **Type 2** — ajouter une nouvelle ligne avec des dates de prise d’effet. L’historique complet est préservé.
- **Type 3** — ajouter une colonne pour la valeur précédente. L’historique est limité.
- **Type 4** — séparer les données actuelles de celles historiques dans des tables distinctes.
- **Type 6** — combinaison des types 1, 2 et 3 (le « hybride »).
- **Type 7** — utilisation de deux clés substitutives distinctes pour les données actuelles et historiques.

En pratique, presque toutes les implémentations combinent un certain mélange des types 1 et 2.

## Pourquoi c’est important

Une mauvaise stratégie de gestion de l’historique fausse les analyses sans qu’on s’en aperçoive. Prenons un client qui passe de la région EMEA à la région APAC. Avec une mise à jour de type 1, toutes ses commandes passées sont réattribuées à la région APAC. Le chiffre d’affaires d’EMEA au troisième trimestre baisse alors sans raison apparente. Les auditeurs le remarqueront.

Le choix approprié dépend de la *question à résoudre*. Si vous souhaitez toujours disposer de la « vérité actuelle », le Type 1 convient. Si vous avez besoin des données « au moment où l’événement s’est produit », alors le Type 2 est nécessaire.

## Fonctionnement

Le type 2 est l’outil de travail principal. Le schéma :

```
| customer_sk | customer_id | region | valid_from   | valid_to     | is_current |
|-------------|-------------|--------|--------------|--------------|------------|
| 1           | C-100       | EMEA   | 2023-01-01   | 2024-06-30   | false      |
| 2           | C-100       | APAC   | 2024-07-01   | 9999-12-31   | true       |
```

Les tables de faits sont jointes au moyen de la clé surrogate (`customer_sk`), ce qui signifie que chaque ligne de fait est associée à l’état de la dimension au moment de l’événement.

## Comparatif des solutions

| Approche | Snapshots dbt | MERGE de Delta Lake / MERGE de Snowflake | SQL personnalisé |
|---|---|---|---|
| **Forme** | Fonctionnalité déclarative de dbt | DML impératif | Rédigé manuellement |
| **Usages** | La plupart des architectures modernes | Contrôle direct dans le moteur | Cas particuliers |

**Snapshots dbt.** C’est la configuration par défaut. Elle gère le type 2 avec quelques lignes de YAML. Elle s’intègre parfaitement au reste de dbt.

**MERGE natif.** Lorsque vous avez besoin d’un contrôle précis sur les performances — par exemple, pour des dimensions très volumineuses où l’approche par défaut de dbt est trop lente — il est alors approprié de recourir aux instructions MERGE natives de Snowflake ou Databricks.

## Mon point de vue

> *Je choisis le type 2 dès que la fidélité de l’historique peut compter, et le type 1 dans les autres cas. Je réserve le type 4 aux historiques assez volumineux pour que leur séparation de la table courante accélère réellement les requêtes. Connaître les sept types facilite les échanges. Dans la pratique, j’en utilise surtout deux.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Schémas en étoile, en flocon et en constellation](/fr/concepts/star-snowflake-galaxy-schemas)
- [Modélisation Data Vault](/fr/concepts/data-vault-modeling)
- [Capture des changements de données (CDC)](/fr/concepts/cdc-change-data-capture)
