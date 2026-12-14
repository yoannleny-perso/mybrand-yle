---
title: "Cadres de gouvernance de l’IA"
slug: "ai-governance-frameworks"
cluster: "agentic-ai"
depth: "intermediate"
definition: "La gouvernance de l’IA précise qui autorise un système, comment en évaluer les risques et qui intervient en cas d’incident."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

La gouvernance de l’IA représente le mode de fonctionnement qui détermine la manière dont les systèmes d’IA sont conçus, déployés, surveillés et retirés du service. Elle comprend la classification des risques (quelle catégorie de risque ce cas d’usage implique-t-il ?), les étapes d’approbation (qui doit donner son accord ?), les politiques de données et d’accès (que peut voir le modèle ?), la surveillance et la gestion des incidents (que se passe-t-il en cas de dysfonctionnement ?) ainsi que les traces d’audit (pouvons-nous reconstituer ce qui s’est passé ?).

Elle diffère de la sécurité technique. La sécurité technique concerne ce que fait le système. La gouvernance, quant à elle, porte sur les règles qui déterminent ce que le système est autorisé à faire, qui en a fixé les critères, ainsi que sur les mesures à prendre en cas d’erreur.

Cette catégorie a connu des changements significatifs entre 2023 et 2026. Au début, la gouvernance de l’IA portait sur la question « devrions-nous le développer ? ». Aujourd’hui, elle se concentre plutôt sur la question suivante : « comment gérer des dizaines de systèmes d’IA à grande échelle, chacun présentant des profils de risque, des exigences réglementaires et des préoccupations des parties prenantes différents ? »

## Pourquoi c’est important

Pour les organisations qui déploient l’IA à grande échelle, la gouvernance devient de plus en plus le facteur limitant la vitesse de déploiement. Sans elle, chaque déploiement se transforme en négociations personnalisées entre les équipes d’ingénierie, de sécurité, juridiques et les dirigeants de l’entreprise. Avec elle, les cas d’usage à faible risque peuvent être déployés rapidement, tandis que ceux à haut risque bénéficient de l’attention nécessaire.

La pression réglementaire est réelle. Le règlement UE sur l’IA, la loi locale 144 de New York, les réglementations étatiques en évolution aux États-Unis, ainsi que les exigences propres à chaque secteur (HIPAA pour l’IA dans le domaine de la santé, les régulateurs des services financiers) imposent toutes des obligations concrètes. Les organisations ne disposant pas de cadres de gouvernance tentent de s’y conformer en se contentant de mesures palliatives.

La version compétitive : les organisations disposant d’une gouvernance AI mature déployent des solutions d’IA plus rapidement que celles qui n’en ont pas. Cette discipline constitue un avantage concurrentiel, et non une charge supplémentaire.

## Fonctionnement

Un cadre de gouvernance pour l’IA fonctionnel se compose de six composants.

**Classification des risques.** Chaque cas d’usage d’IA est classé en fonction de son niveau de risque. Risque faible : utilisation uniquement interne, sans contact avec les clients, pas de données réglementées, décisions réversibles. Risque moyen : utilisation interne mais à fort impact, décisions semi-automatisées, données sensibles. Risque élevé : contact avec les clients, décisions automatisées ayant des conséquences sur des personnes, données réglementées, actions irréversibles. Ce niveau de risque détermine les exigences en matière d’approbation et de surveillance.

**Portes d’approbation.** Chaque catégorie de risque est associée à des portes d’approbation. Risque faible : l’encadrement du projet donne son accord. Risque moyen : examen interfonctionnel (ingénierie, sécurité, juridique, responsable métier). Risque élevé : commission de gouvernance de haut niveau, éventuellement un examen externe.

**Politique des données et d’accès.** Quelles données le modèle peut-il consulter ? Quels systèmes peut-il écrire vers ? Pour chaque cas d’usage, des limites clairement définies. Gestion des données à caractère personnel, résidence des données, durée de conservation : tout est précisé de manière explicite.

**Surveillance et observabilité.** Les systèmes en production font l’objet d’une surveillance constante afin d’évaluer la qualité des résultats, les écarts de fonctionnement, le coût, la latence ainsi que les schémas récurrents d’incidents. Les systèmes à haut risque bénéficient de mécanismes d’alerte plus stricts ainsi que de contrôles effectués par des intervenants humains.

**Journal des audits.** Chaque appel de modèle, chaque invocation d’outil et chaque décision est enregistrée avec suffisamment de détails pour permettre de reconstituer ce qui s’est produit. Les journaux sont conservés pendant la durée exigée par le cadre réglementaire en vigueur.

**Gestion des incidents.** Un plan d’action bien défini en cas de problème : procédures d’escalade, méthodes de réversion, modèles de communication et exigences liées à l’analyse post-incident.

## Comparatif des solutions

| Outil / framework | Couche |
|---|---|
| **Credo AI / Holistic AI / Calypso AI** | Plateformes de gouvernance AI bout en bout |
| **Microsoft Responsible AI Toolbox** | Gouvernance pour les déploiements d’IA axés sur Microsoft |
| **NIST AI Risk Management Framework** | Méthodologie ouverte, souvent retenue comme base |
| **Outils de conformité au règlement européen sur l’IA (plusieurs fournisseurs)** | Conformité réglementaire pour les systèmes déployés en UE |
| **Gouvernance interne basée sur des outils existants** | Flux de travail JIRA + feuille de calcul de classification des risques + plateforme d’observabilité |

La plupart des organisations avec lesquelles je travaille mettent en place des mécanismes de gouvernance à partir d’outils existants, plutôt que d’acquérir une plateforme dédiée. Un tableau de classification des risques, un flux de travail JIRA doté de points de contrôle, des capacités d’observabilité grâce à Langfuse ou Braintrust, ainsi qu’un plan d’intervention en cas d’incident suffisent pour la plupart des cas. Les plateformes dédiées à la gouvernance de l’IA s’avèrent utiles lorsque le nombre de cas d’usage dépasse environ 30 systèmes déployés et que l’organisation est soumise à des réglementations strictes.

Le **NIST AI RMF** constitue le cadre ouvert le plus utile à titre de base. Il n’est pas normatif ; il est plutôt de nature structurale. La plupart des cadres internes que j’ai pu observer représentent une adaptation du NIST ou de l’ISO 42001.

## Mon point de vue

> *Je veux qu’une équipe puisse livrer rapidement une fonction peu risquée et qu’une décision sensible fasse l’objet d’un examen approfondi. Un agent qui tranche une réclamation client et un outil qui résume la documentation interne méritent chacun une revue adaptée. Je définis donc les niveaux de risque, leurs critères et les validations associées. Avant de coder, je documente les règles d’accès aux données. Avant le lancement, je précise comment suivre le système et réagir aux incidents. Enfin, un comité doit examiner régulièrement les déploiements et pouvoir imposer une modification ou un retrait. C’est en concentrant les contrôles là où ils comptent qu’on permet aux équipes d’avancer plus vite.*
>
> *— Yoann*

## Pour aller plus loin

- [Garde-fous déterministes pour les agents IA](/fr/concepts/deterministic-guardrails)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)
- [La mémoire des agents IA](/fr/concepts/memory-in-agents)
- [Évaluer les agents IA](/fr/concepts/agent-evaluation-frameworks)

## Références

- Cadre de gestion des risques liés à l’IA du NIST
- Aperçu du Règlement UE sur l’IA
- ISO 42001 — Norme de système de gestion pour l’IA
