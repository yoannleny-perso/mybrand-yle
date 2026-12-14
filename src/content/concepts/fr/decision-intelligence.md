---
title: "Concevoir et évaluer les décisions"
slug: "decision-intelligence"
cluster: "bi-analytics"
depth: "intermediate"
definition: "L’intelligence décisionnelle relie un signal à une décision, à la personne qui la prend et à une mesure de ses effets."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

L’intelligence décisionnelle consiste à concevoir des analyses en fonction des décisions qu’elles doivent soutenir. Elle part d’une question — « devrions-nous prolonger cette campagne ? » — pour remonter aux données, aux visualisations, aux seuils, ainsi qu’au flux de travail qui permet de formaliser la réponse.

Cela contraste avec le modèle plus courant : les données sont disponibles, on crée des tableaux de bord, et l’on espère alors pouvoir prendre des décisions. La démarche axée sur l’intelligence décisionnelle inverse cette logique : la décision d’abord. Les données au service de cette décision.

Ce terme a plusieurs origines (les écrits de Cassie Kozyrkov chez Google, le livre de Lorien Pratt, ainsi que, plus récemment, une catégorie de fournisseurs). L’idée fondamentale reste cependant la même dans tous ces cas.

## Pourquoi c’est important

Le principal problème des équipes d’analyse réside dans la création de tableaux de bord qui sont consultés sans qu’aucune action ne soit entreprise en conséquence. Les chiffres y sont affichés, le tableau de bord est ouvert, mais rien ne change.

L’intelligence décisionnelle invite à une approche différente. Qui prend cette décision ? À quel rythme ? Quel seuil déclenche une action ? Quelle action est alors mise en œuvre ? Où est mesuré le résultat de cette action ?

Lorsque ces questions sont résolues dès le départ, les analyses sont plus pertinentes et la chaîne de valeur est plus courte. Si elles sont négligées, l’équipe produit des analyses qui restent confinées à un canal Slack et finissent par être oubliées.

## Fonctionnement

Le framework que j’utilise, dans cet ordre approximatif.

**Déterminez la décision à prendre.** Elle doit être précise. Il ne s’agit pas de « comprendre l’attrition », mais plutôt de « décider s’il convient d’investir dans les actions visant le succès client au prochain trimestre ». Une décision implique un décideur, un calendrier et une action concrète à entreprendre.

**Définir l’ensemble des actions possibles.** Quels sont les résultats possibles d’une décision ? « Investir davantage / investir autant / investir moins / suspendre » constitue un ensemble d’actions. « Comprendre les données » ne l’est pas.

**Déterminez le seuil.** Quel indicateur permettrait de basculer la décision d’une action à une autre ? « Si l’attrition dépasse 6 % » ou « si le NRR tombe en dessous de 105 % ». Sans seuils, les décisions deviennent aléatoires.

**Construisez un tableau de bord d’analyse permettant de déterminer le seuil.** Il ne s’agit pas d’un tableau de bord regroupant 12 graphiques. Il s’agit plutôt d’une réponse claire à la question : « Sommes-nous au-dessus ou en dessous du seuil, et de combien ? Ce seuil évolue-t-il ? »

**Fermez le cycle de feedback.** Une fois la décision prise et l’action mise en œuvre, évaluez les résultats obtenus. C’est ce cycle qui transforme l’analyse en véritable intelligence.

En réalité, la plupart des déploiements d’« intelligence décisionnelle » échouent parce que la phase de coordination initiale — qui consiste à définir la décision à prendre, la personne chargée de la prendre et les actions à entreprendre — n’a jamais eu lieu. Ce cadre repose avant tout sur une discipline rigoureuse plutôt que sur des outils spécifiques.

## Comparatif des solutions

Il n’existe pas de fournisseur de DI dominant ; ce secteur est fragmenté.

| Outil | Approche |
|---|---|
| **Quantive (Gtmhub)** | OKR + suivi des métriques + journaux de décisions |
| **Pyrra / Hightouch / Census** | Operationalisation des métriques en déclenchant des actions dans les outils cibles |
| **Hex / Mode** | Soutien à la prise de décision piloté par les analystes, analyse narrative |
| **Agents IA (sur mesure)** | De plus en plus utilisés pour le soutien à la décision — recommandation d’actions en fonction des évolutions des métriques |
| **Alertes natives du entrepôt** | Alertes Snowflake, requêtes planifiées BigQuery avec déclencheurs d’actions |

Le développement le plus intéressant de 2026 est les systèmes d’agents IA d’aide à la prise de décision : un agent surveille les indicateurs, détecte les dépassements de seuils, contextualise ces changements par rapport aux tendances historiques, et propose des actions à entreprendre. Bien conçu, ce système réduit considérablement le temps nécessaire entre l’analyse et la prise de décision. En revanche, s’il est mal conçu, il ne fait qu’augmenter le bruit informationnel.

## Mon point de vue

> *Avant de créer un tableau de bord, je résume sur une page la décision à prendre, la personne qui la prendra, les actions possibles, le seuil de déclenchement et la façon de vérifier le résultat. Je relis cette page avec la personne concernée. Si elle ne peut pas me dire ce qu’elle fera à partir de l’analyse, je m’arrête là. Après chaque revue trimestrielle, je demande quelles décisions nous avons réellement prises autrement grâce aux données. La liste est souvent plus courte que prévu. C’est cet écart qu’il faut comprendre.*
>
> *— Yoann*

## Pour aller plus loin

- [Choisir les indicateurs de direction](/fr/concepts/executive-metric-design)
- [ETL inversé et analyse opérationnelle](/fr/concepts/reverse-etl-operational-analytics)
- [Détection des anomalies et prévision](/fr/concepts/anomaly-detection-forecasting)
- [L’analyse de données en libre-service](/fr/concepts/self-service-analytics)

## Références

- Cassie Kozyrkov — *Decision Intelligence* (Medium)
- Lorien Pratt — *Link: How Decision Intelligence Connects Data, Actions, and Outcomes*
