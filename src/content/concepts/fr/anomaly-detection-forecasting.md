---
title: "Détection des anomalies et prévision"
slug: "anomaly-detection-forecasting"
cluster: "bi-analytics"
depth: "intermediate"
definition: "La prévision estime ce qui devrait se produire. La détection d’anomalies repère les observations qui s’écartent du comportement attendu."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

La détection d’anomalies permet d’identifier les écarts de l’indicateur par rapport au comportement attendu : une chute soudaine des taux de conversion, une augmentation brutale du nombre de tickets de support, ou une ligne plate là où une croissance serait normalement attendue. La prévision, quant à elle, consiste à estimer l’évolution probable d’un indicateur en se basant sur des schémas historiques, des facteurs saisonniers et des éléments influençant ses variations.

Il s’agit de deux disciplines statistiques bien établies (ARIMA, Prophet, lissage exponentiel, forêts d’isolement, approches d’apprentissage profond) qui sont de plus en plus intégrées dans les plateformes de BI et d’observabilité.

Le véritable défi réside rarement dans le modèle lui-même. Il s’agit plutôt de la calibration : identifier les véritables changements sans submerger l’équipe de faux positifs, et produire des prévisions suffisamment fiables pour permettre une planification efficace, sans pour autant être excessivement précises au point d’induire en erreur.

## Pourquoi c’est important

Trois problèmes concrets auxquels ces techniques répondent.

**Déceler l’inattendu.** Une baisse de 2 % des taux de conversion sur une période de trois jours peut entraîner des coûts six chiffres si elle n’est pas détectée. La détection d’anomalies, grâce aux indicateurs appropriés, permet de repérer ce type de problème dès le lundi matin, et non lors de l’analyse de fin de mois.

**Améliorer la précision des prévisions.** Les prévisions trimestrielles établies à l’aide de tableurs se basent généralement sur les données du trimestre précédent, complétées d’un élément d’optimisme. Les prévisions renforcées par l’IA, quant à elles, s’appuient sur la saisonnalité et les tendances, en indiquant explicitement des intervalles de confiance.

**Mettre en œuvre une surveillance efficace.** Un indicateur que vous suivez est un indicateur que vous protégez. La détection automatisée permet d’élargir la portée de cette surveillance au-delà des capacités manuelles d’une équipe, en particulier lorsqu’il s’agit de dizaines ou de centaines d’indicateurs au niveau des segments.

Le piège, ce sont les faux positifs. Quand un système émet trois alertes par semaine et ne voit juste que deux fois par mois, l’équipe finit par ne plus y prêter attention. En un trimestre, les alertes sont désactivées et le système perd toute utilité.

## Fonctionnement

Les méthodes de détection d’anomalies, dans un ordre approximatif de complexité :

**Basé sur des seuils.** Règles statiques — « déclencher une alerte si le chiffre d’affaires journalier tombe en dessous de X dollars ». Cela reste peu coûteux, mais peu fiable, et utile uniquement pour des cas très simples.

**Bases de référence statistiques.** Score Z par rapport à la moyenne glissante, bandes de pourcentiles, seuils ajustés saisonnièrement. Ces méthodes s’avèrent particulièrement fiables pour des indicateurs stables présentant une saisonnalité prévisible.

**Décomposition des séries temporelles.** On décompose les données en tendance + saisonnalité + résidu ; des alertes sont déclenchées en cas de résidu situé en dehors de la variance attendue. Prophet, STL.

**Basé sur l’IA.** Forêts d’isolement, auto-encodeurs, apprentissage profond. Très efficaces pour le suivi de grands ensembles de données ; plus difficiles à interpréter.

Les méthodes de prévision suivent une progression similaire :

**Bases de référence naïves.** Dernière valeur, dernière valeur × taux de croissance. Il est étonnamment difficile de les surpasser à court terme.

**Modèles statistiques.** ARIMA, lissage exponentiel, Prophet. Idéaux pour les prévisions à moyen terme présentant une saisonnalité marquée.

**Modèles d’IA.** XGBoost utilisant des caractéristiques différées, apprentissage profond. Ces approches s’avèrent particulièrement utiles lorsque de nombreux facteurs (campagnes, conditions météorologiques, jours fériés) influencent l’indicateur.

**Modèles causaux.** Séries temporelles structurelles bayésiennes, contrôles synthétiques. Le choix idéal lorsque vous devez attribuer des changements à des interventions spécifiques.

## Comparatif des solutions

| Outil | Méthode | Usage privilégié |
|---|---|---|
| **Anomalo** | Détection d’anomalies par apprentissage automatique dans l’entrepôt | Suivi de la qualité en production |
| **Monte Carlo** | Règles, apprentissage automatique et traçabilité | Supervision à l’échelle de l’entreprise |
| **Bigeye** | Détection statistique des anomalies | Équipes d’exploitation de taille moyenne |
| **Prophet (Meta, open source)** | Bibliothèque de prévision de séries temporelles | Prévisions sur mesure en Python |
| **Pyro / NumPyro** | Prévisions bayésiennes | Modélisation causale sur mesure |
| **Fonctions intégrées aux outils de BI** | Récits intelligents de Power BI, détection d’anomalies de Tableau, prévisions de Looker | Démarrage rapide à moindre coût |

Pour la détection des anomalies de qualité des données (comptage de lignes, distributions, fraîcheur) : **Anomalo** ou **Monte Carlo** si le budget le permet ; **Elementary** + **dbt tests** en tant que solution de référence open source.

Pour la prévision des indicateurs commerciaux : **Prophet** est le choix idéal dans la plupart des cas — il est rapide, facile à interpréter, et fonctionne particulièrement bien pour les indicateurs mensuels et hebdomadaires présentant une saisonnalité marquée. **XGBoost avec des caractéristiques différées** convient lorsque de nombreux facteurs influencent les résultats. Enfin, des méthodes bayésiennes personnalisées s’avèrent nécessaires pour répondre à des questions causales à fort enjeu.

## Mon point de vue

> *Je commence par des méthodes statistiques simples et explicables sur quelques indicateurs de direction et d’exploitation bien choisis. Je règle les seuils de façon à limiter les fausses alertes, quitte à laisser passer certains petits écarts. Pour les prévisions à moyen terme, je privilégie Prophet. Je passe à l’apprentissage automatique ou aux méthodes bayésiennes quand la question le justifie. Appliquer un détecteur à tous les indicateurs de l’entrepôt est un bon moyen de voir l’équipe couper les alertes en moins d’un mois. Je préfère réserver son attention aux signaux qui comptent.*
>
> *— Yoann*

## Pour aller plus loin

- [Qualité et observabilité des données](/fr/concepts/data-quality-observability)
- [Concevoir et évaluer les décisions](/fr/concepts/decision-intelligence)
- [Choisir les indicateurs de direction](/fr/concepts/executive-metric-design)

## Références

- La documentation Prophet (Meta)
- Aperçus des produits Anomalo / Monte Carlo
- *Forecasting: Principles and Practice* — Hyndman & Athanasopoulos
