---
title: "Fédération et virtualisation des données"
slug: "data-federation-virtualization"
cluster: "data-architecture"
depth: "intermediate"
definition: "La fédération permet d’interroger plusieurs systèmes en une seule requête. La virtualisation les présente à travers une interface commune."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

La fédération de données permet à un moteur de requêtes de lire dans plusieurs sources physiques — une base de données Postgres, un entrepôt de données Snowflake, un bucket S3 contenant des fichiers Parquet, ou une API SaaS — afin de restituer un seul ensemble de résultats. Les données ne sont jamais déplacées. Le moteur applique les filtres directement sur chaque source, joint les résultats partiels en mémoire, puis renvoie une table unifiée.

La virtualisation des données constitue la discipline plus large. Elle englobe la fédération, mais couvre également l’abstraction sémantique, le cache et le contrôle d’accès aux sources hétérogènes. Trino, Starburst, Dremio, Denodo, ainsi que les tables externes de Snowflake se situent tous à un endroit ou un autre de ce spectre.

Il ne s’agit pas de la même chose que l’ELT ou la réplication. La réplication copie les données vers une destination selon un calendrier prédéfini. La fédération, quant à elle, interroge les données directement au moment de la lecture.

## Pourquoi c’est important

Trois situations concrètes rendent la fédération précieuse.

Le premier cas concerne les données réglementées qui ne peuvent pas quitter leur source : les dossiers patients qui doivent rester dans le VPC d’un hôpital, les données des clients de l’UE qui ne peuvent pas être transférées vers un entrepôt de données aux États-Unis, ou encore les données issues de fusions-acquisitions stockées dans l’infrastructure d’une entreprise acquise que vous ne contrôlez pas encore. La fédération permet aux analystes d’effectuer des requêtes sans enfreindre les contraintes de résidence.

Le deuxième aspect concerne le prototypage rapide. Avant de s’engager dans la mise en place d’un pipeline complet, on permet aux analystes d’explorer les jointures fédérées, de valider que l’indicateur est pertinent, puis de transformer les requêtes les plus efficaces en pipelines matérialisés. Cela réduit considérablement le temps nécessaire pour passer d’une question à des preuves concrètes.

Le troisième cas concerne la « longue queue » : des dizaines d’outils SaaS de petite envergure génèrent des données qui peuvent être utiles de temps en temps, mais qui ne justifient que rarement la mise en place d’un pipeline ELT complet. La fédération vous permet d’obtenir un accès de lecture à un coût opérationnel très faible.

L’erreur consiste à considérer la fédération comme un substitut à un véritable entrepôt de données. Ce n’est pas le cas. Les jointures fédérées entre des sources distantes sont lentes, coûteuses et fragiles en cas de forte charge. Toute personne ayant tenté de créer un tableau de bord exécutif à partir de trois API fédérées l’a appris à ses dépens.

## Fonctionnement

Un moteur de fédération met à disposition une interface SQL ainsi qu’un catalogue de connecteurs. Lorsqu’une requête arrive, le moteur la parse, détermine quelles tables se trouvent dans chaque source, et décompose la requête en sous-requêtes adaptées à chaque source. Il transfère vers la source les prédicats qu’elle peut gérer nativement — filtres, agrégations simples, jointures au sein de la même source — et ne récupère que les lignes nécessaires à la combinaison des résultats.

Les performances dépendent presque entièrement du *predicate pushdown* ainsi que de la quantité de données qui doivent être transmises par réseau. Une requête qui filtre 1 milliard de lignes pour n’en conserver que 10 000 au sein de Postgres avant de les joindre à Snowflake sera rapide. En revanche, une requête qui extrait 1 milliard de lignes de Postgres afin de les joindre en mémoire entraînera des ralentissements importants.

Les couches de mise en cache (les mécanismes de réflexion de Dremio, les vues mises en cache de Starburst, Trino avec son cache de résultats) permettent de matérialiser les chemins les plus fréquemment consultés afin d’accélérer les requêtes répétées. C’est à ce stade que la virtualisation commence à se confondre avec le concept de lakehouse : au bout d’un certain temps, une quantité suffisante de données a été copiée pour qu’il devienne pertinent de mettre en place un véritable pipeline.

## Comparatif des solutions

| Moteur | Idéal pour | Forces | Faiblesses |
|---|---|---|---|
| **Trino** (open source) | Une fédération auto-hébergée couvrant de nombreuses sources | Plus de 50 connecteurs, une communauté active, pas de verrouillage par le fournisseur | Gérer ce système soi-même représente un véritable défi |
| **Starburst** | Une fédération d’entreprise avec gouvernance et SLA | Basé sur Trino mais géré par des services spécialisés, accès par rôles, analyses avancées des requêtes | Les coûts augmentent rapidement à grande échelle |
| **Dremio** | Une fédération inspirée du modèle Lakehouse avec mécanismes de réflexion (cachage) | Natif Iceberg, couche sémantique intégrée | Une bibliothèque de connecteurs plus limitée que celle de Trino |
| **Denodo** | Une gouvernance stricte, pour les secteurs réglementés | Un catalogue de données et un suivi de la provenance bien développés | Approche plus orientée entreprise, itérations lentes, coûts élevés |
| **Tables externes Snowflake / Tables Iceberg** | Une fédération étroitement liée à Snowflake | Aucun système supplémentaire à gérer, contrôlé par Snowflake | Limité à ce que Snowflake peut lire |

**Trino** constitue la solution open source de référence. La plupart des offres gérées (Starburst, AWS Athena, Google BigLake) reposent en réalité sur Trino ou Presto. Si vous disposez des ressources nécessaires en matière d’ingénierie, l’hébergement de Trino de manière autonome sur Kubernetes représente un choix tout à fait pertinent.

**Starburst** enveloppe Trino de la couche opérationnelle dont ont besoin la plupart des équipes : mise en cache, gouvernance, routage des requêtes et support. C’est le choix idéal si vous souhaitez mettre en place une architecture de fédération sans devoir gérer un cluster de requêtes.

**Dremio** s’oriente de plus en plus vers le concept de lakehouse : ses mécanismes de réflexion (sémantique et matérialisée) se révèlent particulièrement efficaces pour les charges de travail de BI. C’est un choix idéal si votre cas d’usage de fédération repose principalement sur Iceberg ainsi que sur quelques sources externes.

**Denodo** représente la solution traditionnelle privilégiée par les grandes entreprises. Si vous faites partie d’une entreprise du classement Fortune 500 avec des exigences strictes en matière de gouvernance et un processus d’achat long, ce produit figure systématiquement sur les listes de candidats possibles. Dans le cas contraire, il peut sembler trop lourd à mettre en œuvre.

Les **tables externes Snowflake** et les tables **Iceberg** ne constituent pas un moteur de fédération, mais elles couvrent un éventail important de cas d’usage — lecture depuis S3, lecture d’Iceberg dans un catalogue externe — sans qu’il soit nécessaire de quitter Snowflake. Pour les entreprises axées sur Snowflake, cela suffit souvent.

## Mon point de vue

> *Je réserve la fédération aux besoins précis : données qui doivent rester dans leur région, petites sources nombreuses ou premiers prototypes. Toutes les équipes que j’ai vues alimenter un tableau de bord de direction par des requêtes fédérées en temps réel ont fini par reconstruire le pipeline. Je commence par les tables externes de Snowflake ou de Databricks. J’envisage Trino ou Starburst si la lecture doit réellement interroger au moins cinq sources. Pour un indicateur critique, je matérialise le résultat.*
>
> *— Yoann*

## Pour aller plus loin

- [Les composantes d’une plateforme de données moderne](/fr/concepts/modern-data-stack)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)
- [Le data mesh et la responsabilité par domaine](/fr/concepts/data-mesh)
- [Architecture des données dans plusieurs régions](/fr/concepts/multi-region-data-architectures)

## Références

- Documentation Trino — `trino.io/docs`
- Aperçu de l’architecture Starburst
- Document technique sur les réflexions Dremio
