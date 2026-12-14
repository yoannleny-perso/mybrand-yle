---
title: "Architecture des données dans plusieurs régions"
slug: "multi-region-data-architectures"
cluster: "data-architecture"
depth: "advanced"
definition: "Une architecture multirégionale précise où résident les données, quelles copies peuvent circuler et comment réagir si une région devient indisponible."
readingTime: 9
lastReviewed: "2026-03-15"
---

## Définition

Une architecture multi-régions définit trois aspects essentiels : l’emplacement physique des données, les modalités de communication entre les régions, ainsi que la manière dont les outils d’analyse peuvent y accéder. Les facteurs déterminants sont généralement une combinaison de :

- **Résidence des données** (RGPD, Schrems II, DPDP en Inde, DSL en Chine) : les données personnelles doivent rester dans une juridiction donnée.
- **Latence** : les systèmes opérationnels qui servent les utilisateurs en Asie-Pacifique ne doivent pas interroger un entrepôt de données aux États-Unis pour chaque demande.
- **Résilience** : une panne régionale ne doit pas paralyser l’activité de l’entreprise.

La partie la plus difficile consiste à concilier ces contraintes avec le besoin d’analyse qui exige de prendre en compte plusieurs régions afin d’obtenir des rapports globaux.

## Pourquoi c’est important

La plupart des architectures multi-régions se retrouvent dans l’un des trois modes de défaillance :

1. **Modèle hub-and-spoke qui enfreint les principes de résidence des données** — il rassemble l’ensemble des données régionales dans un entrepôt de données central situé aux États-Unis ou en UE, ce qui va à l’encontre des engagements pris en matière de résidence des données.
2. **Requêtes fédérées inefficaces** — les données restent dans la région d’origine, mais les requêtes interrégionales sont trop lentes pour être utiles.
3. **Réplication de toutes les données** — toutes les données sont copiées dans chaque région, ce qui double le coût de stockage et crée d’importants problèmes de cohérence des données.

Il faut distinguer les données qui restent dans leur région, celles qui peuvent circuler partout et celles qui exigent des mesures de confidentialité particulières. Chaque catégorie appelle une architecture adaptée.

## Fonctionnement

Trois primitives utiles :

- **Zones de données régionales** — chaque région dispose de ses propres couches bronze et argent ; les données brutes ainsi que les données à caractère personnel ne quittent jamais la région concernée.
- **Or protégé par la confidentialité** — la couche or mondiale regroupe des données qui ont été anonymisées ou pseudonymisées dès leur source.
- **Requêtes fédérées** — dans les cas où une agrégation globale nécessite un accès au niveau des lignes, les moteurs de fédération effectuent des requêtes au sein de la région sans déplacer les données.

Un schéma typique consiste en :
- Des comptes cloud régionaux « bronze » et « argent » pour chaque région.
- Des résultats protégés par des mécanismes de confidentialité, qui sont ensuite répliqués dans une couche globale « or ».
- Des requêtes fédérées (Trino, Snowflake Iceberg, Databricks Lakehouse Federation) pour répondre aux rares besoins de consultation au niveau des lignes entre régions.
- Un catalogue ainsi qu’une traçabilité des données de nature globale, même lorsque les données restent localisées par région.

## Comparatif des solutions

| Aspect | Snowflake | Databricks | BigQuery | Confluent |
|---|---|---|---|---|
| **Réplication multi-région** | Groupes de réplication, basculement en cas de panne, réplicas en lecture seule | Partage Delta entre espaces de travail | Ensembles de données multi-région | Lien de cluster, Replicator |
| **Fédération** | Tables externes, fédération Iceberg | Fédération Lakehouse | BigQuery Omni (cross-cloud) | Natif (basé sur des événements) |
| **Contrôle de la résidence** | Comptes spécifiques à la région | Espaces de travail spécifiques à la région | Ensembles de données verrouillés par région | Clusters spécifiques à la région |
| **Catalogue** | Snowflake Horizon | Unity Catalog (globale) | Dataplex | Stream Catalog |

**Snowflake.** Il est désormais mature pour les déploiements multi-régions au sein d’un seul cloud. Les groupes de réplication avec mécanisme de basculement sont largement éprouvés. La mise en œuvre entre différents clouds est plus complexe.

**Databricks.** Unity Catalog est véritablement global : le même catalogue peut gérer des espaces de travail situés dans plusieurs régions et clouds, ce qui simplifie considérablement la gestion de la résidence des données. Lakehouse Federation vous permet de consulter des données stockées dans d’autres entrepôts de données sans avoir à les copier.

**BigQuery.** Le mode multi-région est natif de GCP ; BigQuery Omni s’étend à AWS et Azure pour les schémas de lecture. Il est particulièrement adapté lorsque l’organisation est principalement basée sur GCP.

**Confluent.** Lorsque l’architecture est basée sur les événements, le Cluster Linking constitue l’outil idéal : il permet de répliquer des topics entre différentes régions afin de pouvoir les consommer localement.

## Mon point de vue

> *Sur mes projets multirégionaux, la question la plus délicate est presque toujours de savoir qui répond de quelles données. Je garde généralement Bronze et Silver dans chaque région. Je partage une couche Gold protégée à l’échelle du groupe et je réserve les requêtes fédérées aux besoins ponctuels entre régions. Unity Catalog m’a été particulièrement utile pour donner une vue commune de données qui restent réparties. Quand on me propose de tout répliquer, je commence par vérifier si les contraintes de résidence ont été étudiées.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Fédération et virtualisation des données](/fr/concepts/data-federation-virtualization)
- [Le data mesh et la responsabilité par domaine](/fr/concepts/data-mesh)
- [Maîtriser les coûts d’une plateforme de données](/fr/concepts/cost-optimization)
