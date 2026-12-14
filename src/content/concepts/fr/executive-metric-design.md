---
title: "Choisir les indicateurs de direction"
slug: "executive-metric-design"
cluster: "bi-analytics"
depth: "intermediate"
definition: "Un indicateur de direction doit avoir une définition précise, un responsable et une influence concrète sur une décision."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

Les indicateurs de performance dirigeants constituent l’ensemble restreint de chiffres que le PDG, le directeur financier, le conseil d’administration ainsi que le comité de direction utilisent pour gérer l’entreprise. Ils diffèrent des indicateurs opérationnels que les chefs de produit et les responsables d’équipe emploient au quotidien.

Les indicateurs stratégiques présentent trois caractéristiques : ils correspondent directement à un objectif stratégique, ils restent suffisamment stables pour être suivis dans le temps, et leur définition est sans équivoque. Un KPI qui signifie trois choses différentes pour trois directeurs généraux adjoints différents n’est pas un indicateur stratégique — c’est plutôt un sujet de discussion lors des réunions.

La conception d’indicateurs stratégiques consiste à sélectionner, définir et mettre en œuvre cet ensemble d’indicateurs. Il s’agit de l’une des actions les plus influentes que peut mener un dirigeant senior en matière de données.

## Pourquoi c’est important

La plupart des débats au niveau du conseil d’administration concernant les données ne portent pas sur le chiffre lui-même, mais plutôt sur sa définition. Le terme « chiffre d’affaires » peut désigner les montants enregistrés, facturés, reconnus ou nets de remboursements. Un « client actif » peut signifier une personne connectée, ayant effectué une transaction ou payant. Lorsque la définition est ambiguë, chaque réunion débute par des ajustements plutôt que par des décisions.

Un ensemble d’indicateurs stratégiques bien conçu élimine ce problème. Chaque dirigeant consulte les mêmes chiffres. Chaque tableau de bord présente la même définition. Chaque revue trimestrielle part du même point de référence. La discussion passe alors de « qu’est-ce que cela signifie ? » à « que devrions-nous faire ? ».

C’est également ici que les dirigeants chargés des données gagnent la crédibilité auprès de la direction générale. Un responsable des données qui se présente à une réunion du conseil d’administration avec des chiffres contestables voit le nombre de ses convocations diminuer. À l’inverse, celui qui présente des indicateurs clairs, étayés et comparables est invité à revenir.

## Fonctionnement

La structure que j’utilise suit, dans l’ordre approximatif, ce schéma.

**Associez les indicateurs aux objectifs stratégiques.** Chaque indicateur de performance relevant du niveau exécutif doit servir à soutenir un objectif stratégique précis. Si un indicateur ne remplit pas cette fonction, il relève du domaine opérationnel et non du niveau exécutif. Il convient donc de l’exclure de la liste des indicateurs de niveau exécutif.

**Définissez chaque indicateur dans un paragraphe.** Utilisez un langage simple et clair. Précisez explicitement quels éléments sont inclus et quels éléments sont exclus. Indiquez également la fréquence de mise à jour, la source fiable des données, le responsable de cet indicateur, ainsi que le fait qu’il soit géré en version dans le catalogue.

**Construisez le calcul dans la couche sémantique.** Une seule fois. Il sera utilisé partout : ni dans un tableur, ni dans une formule PowerPoint, ni dans la logique locale d’un outil BI. La couche sémantique constitue en effet la source de vérité pour ce calcul.

**Restreignez l’ensemble des indicateurs clés.** Cinq à dix indicateurs pour l’entreprise dans son ensemble, et de trois à cinq par unité commerciale. Un tableau de suivi comprenant 40 indicateurs ne fournit pas plus d’informations utiles : il devient en fait impossible à lire.

**Associez chaque indicateur à un point de référence.** Il s’agit d’un plan de référence, d’une période précédente ou d’un groupe de comparaison. Un chiffre dépourvu de point de référence n’a qu’une valeur décorative.

**Définissez le processus de gestion des changements.** Les indicateurs évoluent constamment : de nouveaux sont ajoutés, tandis que d’anciens deviennent obsolètes. Il est donc essentiel d’établir un processus clair, incluant un examen trimestriel, une proposition formelle et une approbation officielle. Sans cela, l’ensemble de ces indicateurs finit par s’éloigner de ses objectifs initiaux.

## Comparatif des solutions

Les outils qui permettent de réaliser cela sont des produits de catégorisation et de couche sémantique.

| Outil | Rôle |
|---|---|
| **Cube / dbt Semantic Layer** | Source de vérité pour les calculs |
| **Atlan / Unity Catalog** | Catalogue de métriques contenant les définitions et les responsables |
| **Looker (LookML)** | Gouvernance et aspects sémantiques combinés pour les organisations utilisant Looker |
| **Modèles sémantiques Power BI** | Équivalent pour les architectures axées sur Microsoft |

Pour les organisations ne disposant pas de couche sémantique, une solution de remplacement pratique consiste à mettre en place une série de projets dbt bien structurés (`marts/finance/`, `marts/exec/`), chacun contenant un modèle dédié à un indicateur stratégique. Ces modèles sont gérés par l’équipe d’ingénierie analytique et mis à disposition des outils de BI en tant que source unique de vérité. Bien que cette approche ne soit pas aussi élégante, elle reste fonctionnelle.

## Mon point de vue

> *Choisir les indicateurs de direction est l’un des exercices les plus politiques de mon métier. Chaque équipe a ses raisons de préférer la définition qui la met en valeur. Je pars d’une proposition écrite qui précise pour chaque indicateur sa définition en un paragraphe, son responsable, sa source de référence et sa fréquence de mise à jour. Je demande l’accord explicite de la direction générale, de la direction financière et de chaque responsable métier. Puis je publie le tout dans le catalogue. J’ai souvent trouvé plus de 60 indicateurs répartis entre plusieurs présentations, quatre versions du revenu récurrent annuel et aucun responsable. Un trimestre suffit pour poser un cadre qui évite des années de discussions en conseil.*
>
> *— Yoann*

## Pour aller plus loin

- [Concevoir un tableau de bord](/fr/concepts/dashboard-design-principles)
- [La couche sémantique](/fr/concepts/semantic-layer)
- [Concevoir et évaluer les décisions](/fr/concepts/decision-intelligence)
- [Les données comme produit](/fr/concepts/data-as-a-product)

## Références

- Andy Grove — *High Output Management*
- John Doerr — *Measure What Matters*
