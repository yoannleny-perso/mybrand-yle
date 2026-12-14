---
title: "Concevoir un tableau de bord"
slug: "dashboard-design-principles"
cluster: "bi-analytics"
depth: "core"
definition: "Un tableau de bord utile présente le résultat, le point de comparaison qui lui donne du sens et le détail nécessaire pour agir."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## Définition

La conception d’un tableau de bord représente la discipline visant à communiquer une histoire de données de manière à faciliter la prise de décisions. Elle comprend le choix des indicateurs, la hiérarchie des éléments affichés, le type de graphique à utiliser, l’emploi des couleurs, ainsi que des principes d’élégance éditoriale.

C’est également là que la plupart des équipes chargées des données sous-investissent. Les efforts d’ingénierie sont concentrés sur les pipelines, la modélisation et la sémantique des données. Le tableau de bord est quant à lui mis en place en dernier, avec huit graphiques affichés à l’écran, dont trois représentent les mêmes données sous des formats différents, sans qu’aucune réponse claire ne soit apportée à la question : « Que dois-je faire avec cela ? »

Le tableau de bord constitue l’interface par laquelle le travail de l’équipe chargée des données rencontre le reste de l’entreprise. Il est vraiment indispensable d’y investir.

## Pourquoi c’est important

Un tableau de bord que personne n’ouvre n’a aucune valeur, quelle que soit la qualité du pipeline. Pire encore, un tableau de bord qui est ouvert mais incompris conduit à des décisions erronées, et ce, de manière convaincante.

Trois signes indiquant qu’un tableau de bord ne fonctionne pas correctement : il présente plus de 15 indicateurs sur une seule page, le graphique le plus visible est le plus esthétique et non le plus pertinent, et personne ne parvient à expliquer quelle action il permet de mener. Ces trois éléments décrivent la plupart des tableaux de bord utilisés dans les entreprises.

Un bon tableau de bord gagne la confiance. La confiance favorise la réutilisation. La réutilisation renforce l’influence de l’équipe.

## Fonctionnement

Principes qui s’additionnent, dans un ordre approximatif en fonction de leur impact.

**Une seule question par tableau de bord.** Chaque tableau de bord doit répondre à une question précise — par exemple : « Quel est le rythme des ventes ce trimestre ? » — et uniquement à cette question. Les tableaux de bord qui tentent de répondre à cinq questions ne répondent bien à aucune d’entre elles.

**Hiérarchie par taille et position.** La valeur la plus importante se trouve en haut à gauche et est la plus grande. Les indicateurs secondaires sont plus petits. Les détails diagnostiques se trouvent en bas de la page. Le layout lui-même doit permettre de comprendre les priorités avant même que l’utilisateur ne lise le moindre texte.

**Limiter les types de graphiques.** Dans 90 % des cas, je me contente de barres, de courbes et de chiffres bien visibles. Je n’utilise jamais de camemberts, de jauges, de graphiques en radar ou de vues en 3D. Je choisis la forme la plus simple à lire.

**Choix délibéré du nombre d’indicateurs.** Un tableau de bord contenant 30 indicateurs n’est pas plus riche en informations : il devient en revanche difficile à lire. Cinq indicateurs clés accompagnés d’un ou deux graphiques diagnostiques sont presque toujours préférables à 15 indicateurs se disputant l’attention de l’utilisateur.

**Des référentiels clairs.** Un chiffre isolé n’a aucun sens. « 2,4 M $ » ne m’indique rien. En revanche, « 2,4 M $, +12 % par rapport à l’année précédente, dans la bonne voie par rapport au plan » me donne une image précise de la situation. Chaque chiffre doit être mis en comparaison.

**Expliquer ce qu’il faut retenir.** Une courte annotation aide à interpréter un graphique. Par exemple, « La migration d’Acme explique la hausse des résiliations au troisième trimestre » donne au lecteur la cause du changement.

**Titres clairs.** Le terme « revenus » est un nom. L’expression « Les revenus sont inférieurs de 6 % au plan prévu » constitue une constatation. Utilisez ces constatations comme titres lorsque le contexte est stable.

## Comparatif des solutions

Ces principes restent indépendants des outils utilisés, mais leurs fonctionnalités varient.

| Outil | Atout pour la conception | Point de vigilance |
|---|---|---|
| **Tableau** | Graphiques très soignés et réglages fins | Éviter de multiplier les types de graphiques |
| **Power BI** | Polices Microsoft et cohérence graphique | Prévoir un fichier de thème adapté à la marque |
| **Looker** | Cadre commun avec LookML et modèles réutilisables | Moins de liberté visuelle |
| **Hex** | Associe notebook et tableau de bord pour expliquer les résultats | Moins adapté aux tableaux de bord permanents |
| **Lightdash** | Intégration native à dbt et mises en page prédéfinies | Fonctions encore limitées, en développement |
| **Metabase** | Prise en main facile | Peu de personnalisation |

L’outil importe moins que la discipline. J’ai vu des tableaux de bord Power BI peu attrayants permettre de prendre de meilleures décisions que des tableaux de bord Tableau parfaitement conçus, car ceux basés sur Power BI répondaient à une question précise, tandis que ceux basés sur Tableau tentaient de tout faire à la fois.

## Mon point de vue

> *Je conçois un tableau de bord comme un travail éditorial. Je pars d’une question et de cinq indicateurs clés. La taille guide le regard, chaque chiffre a un point de comparaison et les légendes expliquent le résultat. Je limite les types de graphiques. Mon amélioration la plus efficace a consisté à retirer des éléments. Sur un tableau de bord passé de 30 à 8 indicateurs, l’utilisation a triplé. L’autre levier, c’est le titre. S’il annonce la conclusion, le dirigeant voit d’emblée la réponse et peut la vérifier sur le graphique. C’est pour cette lecture que je conçois le tableau.*
>
> *— Yoann*

## Pour aller plus loin

- [Choisir les indicateurs de direction](/fr/concepts/executive-metric-design)
- [L’analyse de données en libre-service](/fr/concepts/self-service-analytics)
- [La couche sémantique](/fr/concepts/semantic-layer)
- [Les composantes d’une plateforme décisionnelle](/fr/concepts/modern-bi-stack)

## Références

- Edward Tufte — *The Visual Display of Quantitative Information*
- Cole Nussbaumer Knaflic — *Storytelling with Data*
- Stephen Few — *Information Dashboard Design*
