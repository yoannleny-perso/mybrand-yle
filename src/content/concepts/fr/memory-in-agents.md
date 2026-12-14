---
title: "La mémoire des agents IA"
slug: "memory-in-agents"
cluster: "agentic-ai"
depth: "core"
definition: "La mémoire d’un agent détermine quelles informations restent disponibles pendant une tâche, entre deux sessions ou au sein d’un groupe autorisé."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

La mémoire des agents se compose de trois niveaux distincts. La mémoire de travail correspond à ce qui est stocké dans la fenêtre de contexte du modèle au cours d’une seule exécution : les résultats des outils, les raisonnements intermédiaires et les observations récentes. La mémoire à long terme persiste entre les différentes exécutions : elle contient un résumé des conversations précédentes, les préférences apprises de l’utilisateur ainsi que des enregistrements épisodiques du comportement passé. Enfin, la mémoire partagée représente les connaissances accessibles à plusieurs agents : le corpus de documents, les définitions des indicateurs et les données organisationnelles.

Ces couches remplissent des fonctions distinctes et présentent des modes de défaillance différents. Les considérer comme un seul élément — « la mémoire de les systèmes d’agents IA » — constitue la plus fréquente erreur architecturale dans la conception des systèmes agentiques.

## Pourquoi c’est important

La qualité de la mémoire d’un agent détermine les limites de ses capacités. Un agent dépourvu de mémoire de travail n’est qu’un modèle à un seul état. Un agent sans mémoire à long terme ne peut pas s’améliorer. Un agent sans mémoire partagée ne peut pas s’ancrer dans la réalité organisationnelle.

Il en va de même dans l’autre sens. Une mémoire de travail surchargée entraîne des coûts supplémentaires et affaiblit la capacité de raisonnement. Une mémoire à long terme mal gérée retient des informations qu’elle devrait oublier : des préférences obsolètes, des faits périmés ou des déclarations contradictoires des utilisateurs. Une mémoire partagée mal synchronisée provoque des fuites d’informations entre utilisateurs, contextes ou domaines.

La mémoire est également le cœur des principales préoccupations en matière de réglementation et de protection de la vie privée. De quoi l’agent se souvient-il au sujet d’un utilisateur ? Où est-ce stocké ? Qui peut y accéder ? Comment est-ce supprimé ? Ce sont des questions opérationnelles auxquelles il faut répondre avant le déploiement.

## Fonctionnement

**Mémoire de travail.** Il s’agit de la fenêtre de contexte du modèle pendant son exécution. Elle contient l’objectif fixé, la consigne système, les définitions des outils, les résultats générés par ces derniers ainsi que les raisonnements intermédiaires. Cette mémoire est limitée par la capacité de contexte du modèle (de 200 K à 2 M de tokens en fonction du modèle). Les stratégies possibles incluent une synthèse agressive des contenus anciens, l’utilisation d’un état structuré au lieu de journaux de conversation, ainsi qu’une troncature ciblée permettant de conserver l’objectif et les étapes récentes.

**Mémoire à long terme.** Elle persiste entre les différentes exécutions. Modèles d’implémentation :
- *Résumés de conversation* — à la fin d’une exécution, les faits clés sont résumés afin d’en faire un résumé pour la prochaine exécution.
- *Stockage vectoriel des interactions passées* — permet de rechercher les exécutions antérieures en se basant sur la similarité sémantique avec la tâche en cours.
- *Profil utilisateur structuré* — nom, préférences, historique, stockés sous forme de données structurées.
- *Mémoire épisodique* — enregistrement complet des exécutions passées, consultable lorsque c’est pertinent.

**Mémoire partagée.** Ce sont des connaissances accessibles à de nombreux agents — généralement via des systèmes RAG sur des contenus organisationnels, mais aussi grâce à l’accès à la couche sémantique pour les indicateurs, les descriptions d’outils et les documents de politique. Elle diffère de la mémoire à long terme par utilisateur.

Les principes qui distinguent la mémoire de production de la mémoire de démonstration :

**Oublier est tout aussi important que se souvenir.** Un utilisateur a modifié ses préférences le mois dernier ; l’agent ne doit pas se baser sur les anciennes préférences. Le phénomène de dégradation, la suppression par une nouvelle préférence et la suppression explicite doivent être pris en compte dès la conception initiale.

**La mémoire n’est pas une mémoire de travail infinie.** Inclure « tout ce que nous savons sur cet utilisateur » dans chaque consigne est coûteux et nuit au raisonnement. La discipline à adopter consiste en un rappel sélectif : ne récupérer que ce qui est pertinent pour la tâche en cours.

**La fuite de mémoire constitue une limite de sécurité.** La mémoire de l’utilisateur A ne doit pas apparaître dans la session de l’utilisateur B. Cela exige une isolation par utilisateur au niveau de la couche de stockage, ainsi que des journaux d’audit pour les accès interutilisateurs (administrateurs, service client).

**La mémoire est soumise à un contrat de confidentialité.** Il est impératif de préciser ce qui est stocké, pendant combien de temps, où, ainsi que les modalités de suppression. Les demandes de suppression inspirées du RGPD relèvent du domaine opérationnel, et non de la théorie.

## Comparatif des solutions

| Outil / modèle | Couche | Notes |
|---|---|---|
| **État LangGraph** | Mémoire de travail | État explicite avec sauvegardes régulières |
| **MemGPT / Letta** | Mémoire à long terme + mémoire de travail | Gestion hiérarchisée de la mémoire |
| **Mem0** | Mémoire à long terme par utilisateur | Couche de mémoire conçue spécifiquement |
| **Pinecone / Qdrant / pgvector** | Mémoire épisodique à long terme | Stockage vectoriel des interactions passées |
| **Threads d’OpenAI Assistants** | Mémoire de travail + par thread | Fonctionnalités intégrées mais verrouillées par le fournisseur |
| **Fonctionnalités de mémoire d’Anthropic (Claude.ai, Projects)** | Mémoire à long terme au sein du produit | De plus en plus intégrées au cœur de l’offre |
| **Postgres personnalisé + résumation** | Toutes les couches | Simple, fiable, souvent la solution idéale |

Le choix dépend de la phase du projet. Pour les prototypes, LangGraph State ainsi qu’une table de résumé simple suffisent généralement. Pour les systèmes de production multi-utilisateurs, **Mem0** ou une couche de mémoire personnalisée basée sur Postgres constituent habituellement la solution idéale — des bibliothèques de mémoire conçues spécifiquement pour cet usage gèrent mieux les problèmes de confidentialité, de péremption et de remplacement que si vous développiez vos propres solutions.

## Mon point de vue

> *Je suis trois règles. Je sépare d’abord la mémoire de travail et la mémoire à long terme. Leur durée de vie, leurs défaillances et leurs risques pour la vie privée diffèrent. Ensuite, je décide de ce qu’il faut oublier avant de choisir ce qu’il faut retenir. Par défaut, je préfère effacer l’information pour éviter qu’un agent applique encore une préférence vieille d’un an. Enfin, j’isole les données de chaque utilisateur. Lors d’audits, j’ai vu le contexte d’une personne se retrouver dans la session d’une autre à cause d’une consigne mal conçue. C’est inacceptable. Mem0, Letta et MemGPT méritent l’effort d’intégration. Tout mettre dans la consigne atteint vite ses limites en production.*
>
> *— Yoann*

## Pour aller plus loin

- [Génération augmentée par la recherche (RAG)](/fr/concepts/rag-retrieval-augmented-generation)
- [Bases vectorielles et choix des représentations](/fr/concepts/vector-stores-embedding-strategy)
- [Cadres de gouvernance de l’IA](/fr/concepts/ai-governance-frameworks)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)

## Références

- Article MemGPT / Letta
- Documentation Mem0
- *Long-term Memory for AI Agents* — practitioner essays
