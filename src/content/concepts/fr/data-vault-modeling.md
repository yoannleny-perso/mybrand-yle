---
title: "Modélisation Data Vault"
slug: "data-vault-modeling"
cluster: "data-architecture"
depth: "intermediate"
definition: "Data Vault sépare les identifiants métier, les liens qui les unissent et l’historique de leurs attributs."
readingTime: 8
lastReviewed: "2026-03-15"
---

## Définition

Data Vault est une méthodologie de modélisation développée par Dan Linstedt, qui décompose l’entrepôt de données en trois constructions primitives : les **hubs** (clés métier), les **links** (associations entre les clés métier) et les **satellites** (attributs descriptifs pouvant évoluer dans le temps). Chacune de ces constructions a une responsabilité bien définie et fait l’objet de schémas d’insertion stricts, ce qui permet de conserver un historique complet des modifications.

Ce modèle se situe entre les couches de bronze brut et les couches d’or consommables — généralement sous forme de couche argent dans une architecture de médaille, destinée aux organisations qui ont besoin de ses propriétés particulières.

## Pourquoi c’est important

Data Vault constitue la solution à deux problèmes bien précis :

1. **Changement fréquent de source.** Ajouter un nouveau système source, désactiver un ancien ou intégrer une acquisition ne nécessite que l’ajout de nouveaux satellites — sans avoir à restructurer les modèles existants.
2. **Traçabilité réglementaire.** Le chargement séquentiel et l’historique complet permettent de reconstituer l’état de toute entité commerciale à n’importe quel moment, ce qui est une exigence absolue dans les secteurs bancaire, de l’assurance, de la santé et dans certaines branches pharmaceutiques.

En dehors de ces cas, le Data Vault est généralement un excès. Son coût de conception et d’utilisation est plus élevé que celui des schémas en étoile, et la complexité d’intégration qu’il permet de résoudre n’est pas le problème que vous rencontrez.

## Fonctionnement

- **Hubs** — une ligne par clé métier unique (ID client, SKU de produit). Seule la clé, un hash, une date et heure de chargement, ainsi que la source de l’enregistrement y figurent. Aucun attribut descriptif n’est présent.
- **Links** — relations many-to-many entre hubs (une vente lie un hub client à un hub produit). Seules des insertions sont possibles.
- **Satellites** — attributs descriptifs associés aux hubs ou aux links. Seules des insertions sont possibles, avec des colonnes *effective-from* et *effective-to*. L’historisation de type 2 est intégrée par défaut.

Le chargement est parallélisable, car les hubs, les liens et les satellites ne présentent aucune dépendance de clé étrangère entre eux au moment du chargement. En revanche, l’exploitation est plus complexe : Data Vault a été conçu pour des ingénieurs, et non pour des analystes. La plupart des implémentations mettent en place une « couche de présentation » dénormalisée (souvent des schémas en étoile) par-dessus le Vault afin de permettre les requêtes réelles.

## Comparatif des solutions

| Critère | dbtvault (aujourd’hui AutomateDV) | VaultSpeed | WhereScape | Snowflake avec dbt |
|---|---|---|---|---|
| **Format** | Extension dbt | Automatisation Data Vault en mode SaaS | Suite pour grandes entreprises | Modèles dbt sur mesure |
| **Usage** | Équipes qui utilisent déjà dbt | Data Vault à grande échelle avec peu de code | Entreprises déjà équipées de WhereScape | Équipes privilégiant le développement |
| **Limite** | Beaucoup de code | Dépendance au fournisseur | Mise en œuvre lourde | Certaines fonctions à recréer |

**AutomateDV (anciennement dbtvault).** Le choix par défaut pour les équipes axées sur le code qui utilisent déjà dbt. Un outil mature et bien documenté, largement déployé en production.

**VaultSpeed.** Une solution idéale pour les équipes d’entreprise qui ont besoin de DV mais ne souhaitent pas écrire du code manuel. Il génère automatiquement les schémas de chargement.

**WhereScape.** Une solution éprouvée en entreprise — fiable si elle est déjà en place ; rarement le choix idéal pour un achat nouveau en 2026.

## Mon point de vue

> *Data Vault répond à de vrais besoins dans les secteurs réglementés où il faut intégrer de nombreuses sources. Je le choisis quand les exigences d’audit et la fréquence des changements le justifient. Sinon, je privilégie un modèle dimensionnel dans la couche Silver, avec des contrats précis et, si nécessaire, des dimensions à évolution lente de type 2. Je retiens le modèle le plus simple qui respecte les contraintes.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Schémas en étoile, en flocon et en constellation](/fr/concepts/star-snowflake-galaxy-schemas)
- [Les dimensions à évolution lente](/fr/concepts/slowly-changing-dimensions)
- [L’architecture en médaillon](/fr/concepts/medallion-architecture)
