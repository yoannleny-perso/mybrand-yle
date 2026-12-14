---
title: "Architecture en médaillon à l’échelle d’un groupe"
slug: "enterprise-medallion-stack"
client: "Trois régions partagent un lakehouse en médaillon. Sa couche sémantique fournit les mêmes indicateurs aux analystes, aux modèles prédictifs et aux agents IA."
sector: "Groupe international"
yearStart: 2024
yearEnd: 2025
metrics:
  - {"value": "13 M$+", "label": "d’impact sur le chiffre d’affaires"}
  - {"value": "9 mois", "label": "avant le retour sur investissement"}
  - {"value": "0", "label": "écart entre les indicateurs"}
relatedConcepts:
  - "medallion-architecture"
  - "semantic-layer"
  - "open-table-formats"
  - "multi-region-data-architectures"
---

## Le problème

Trois régions, trois entrepôts de données, trois chiffres d’affaires différents. À chaque revue trimestrielle, on passait vingt minutes à rapprocher les chiffres avant de pouvoir les commenter. Faute de données fiables en aval des entrepôts, les équipes d’apprentissage automatique reconstruisaient les mêmes variables à partir d’extractions brutes. Les premiers essais d’agents IA risquaient d’amplifier le problème. Face à trois sources contradictoires, un modèle de langage peut donner des réponses fausses avec une parfaite assurance.

Il fallait une source de référence commune et un contrat qui en précise les règles d’utilisation.

## L’architecture

Nous avons déployé un seul lakehouse en médaillon, exploité dans les trois régions et fondé sur des formats de table ouverts.

**Bronze** conserve les données brutes de chaque région, sans les modifier, avec les métadonnées de collecte. **Silver** harmonise les données. Les trois régions utilisent le même modèle pour les clients et le même modèle pour les commandes. Des contrats encadrent l’évolution des schémas pour éviter de casser les traitements existants. **Gold** met à disposition des jeux de données pour l’analyse, des variables pour les modèles prédictifs et, dès le départ, des vues que les agents IA peuvent interroger.

La pièce décisive se trouve au-dessus de Gold. C’est la **couche sémantique**. Chaque indicateur de direction y possède une seule définition, un historique des versions, un responsable et une documentation qui remonte jusqu’aux sources. Un tableau de bord, un notebook et un agent calculent ainsi le chiffre d’affaires trimestriel selon la même règle. Cette architecture élimine une source d’écarts à la racine.

Nous avons choisi de répliquer les données harmonisées de Silver dans toutes les régions. Les données brutes de Bronze restent sur place pour respecter les exigences de résidence et limiter les coûts. Nous ne recourons à la fédération que lorsque la réglementation l’impose.

## L’organisation du travail

Une équipe centrale a mené le projet avec un référent désigné dans chaque région. Pour chaque table Silver, nous avons nommé un responsable, fixé un niveau de service et défini une procédure de retrait. Toute modification d’un indicateur fait l’objet d’une revue comparable à une revue de code. L’équipe métier responsable examine les différences avec les versions antérieures et valide le changement. Ces règles ont permis à la plateforme de tenir dans la durée, au-delà de sa première année.

## Les résultats

L’impact attribué au projet dépasse 13 millions de dollars de chiffre d’affaires, principalement grâce à des décisions sur les prix et la composition de l’offre que les écarts régionaux empêchaient de prendre. L’investissement a été amorti en neuf mois.

En partant de Silver, les équipes préparent les variables des modèles en quelques jours au lieu de plusieurs semaines. Les agents déployés ensuite, notamment les assistants qui produisent les rapports de direction, utilisent les mêmes données Gold que les tableaux de bord. C’était la condition pour obtenir le feu vert pour la mise en production.

## Ce que je ferais autrement

Je commencerais la couche sémantique dès le premier mois. Nous l’avons abordée au septième, comme une finition à apporter au médaillon. Or c’est cette partie que la direction voit au quotidien. Pendant six mois, au lieu d’annoncer que le chantier avançait, nous aurions pu montrer que les chiffres concordaient enfin.

## Concepts associés

- [L’architecture en médaillon](/fr/concepts/medallion-architecture)
- [La couche sémantique](/fr/concepts/semantic-layer)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)
- [Architecture des données dans plusieurs régions](/fr/concepts/multi-region-data-architectures)
