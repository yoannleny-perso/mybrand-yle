---
title: "Génération augmentée par la recherche (RAG)"
slug: "rag-retrieval-augmented-generation"
cluster: "agentic-ai"
depth: "core"
definition: "La génération augmentée par la recherche (RAG) sélectionne les passages pertinents d’un corpus pour étayer la réponse d’un modèle de langage."
readingTime: "10 min"
lastReviewed: "2026-Q2"
---

## Définition

La génération augmentée par la recherche (RAG) consiste à enrichir le contexte d’un modèle de langage large à l’instant de la requête en y intégrant des documents pertinents extraits d’une base de données externe. L’utilisateur pose une question. Le système récupère les N extraits les plus pertinents d’une base de documents, puis les transmet au modèle, accompagnés de la question elle-même. Le modèle répond en s’appuyant à la fois sur ses connaissances acquises lors de son entraînement et sur le contenu récupéré.

Il s’agit du modèle dominant pour ancrer les réponses des LLM dans des contenus propriétaires — documentation interne, dossiers clients, manuels de produits, bases de connaissances, contrats. Le modèle n’a pas besoin d’être réentraîné sur ces contenus ; les éléments pertinents sont récupérés à l’exécution.

Cette catégorie a connu un développement rapide. Le modèle naïf de 2023 (diviser le texte en blocs, effectuer une embedding, récupérer les K résultats les plus pertinents, puis les intégrer dans une consigne) a été largement remplacé par des approches hybrides combinant récupération de données, réclassement des résultats, récupération via des agentiques, ainsi que par des méthodes basées sur l’utilisation d’outils permettant de consulter directement des bases de données structurées.

## Pourquoi c’est important

Le RAG est le mécanisme par lequel les organisations utilisent les LLM sur des données que le modèle n’a jamais vues : documentation interne, contexte client, spécifications de produits, littérature de recherche. Sans mécanisme de récupération, le modèle soit invente du contenu qui semble plausible, soit refuse de répondre. Lorsque cette récupération est bien mise en œuvre, le modèle devient un lecteur compétent des contenus réels de l’organisation.

Évaluation honnête : la plupart des déploiements RAG en entreprise ne donnent pas les résultats escomptés par rapport aux démonstrations présentées par les fournisseurs. Les causes de ces échecs sont prévisibles : la stratégie de segmentation des données est inadaptée, la récupération échoue à identifier le contenu pertinent, le modèle ignore ou contredit ce qui a été retrouvé, ou encore les citations manquent ou sont fabriquées de toutes pièces. Le passage de la démonstration à la mise en production consiste principalement en la correction systématique de ces problèmes.

La pression stratégique : la qualité de la récupération des données constitue le facteur limitant dans la plupart des cas d’usage de l’IA en environnement d’entreprise. De meilleurs modèles aident certes, mais une amélioration de 10 % en termes de pertinence de la récupération des données surpasse de loin une amélioration de 10 % des capacités du modèle pour la plupart des systèmes RAG en production.

## Fonctionnement

Le flux de base :

1. **Ingestion.** Les documents sont divisés en blocs (généralement de 200 à 1000 tokens par bloc), leur représentation vectorielle est générée à l’aide d’un modèle de représentation vectorielle, puis ces données sont stockées dans un index vectoriel aux côtés des métadonnées.

2. **Requête.** La question de l’utilisateur est traitée par le même modèle, et l’index renvoie les K extraits les plus similaires.

3. **Génération.** Les extraits récupérés, ainsi que la question initiale, sont envoyés au LLM. Le modèle est instruit de répondre en s’appuyant exclusivement sur le contenu extrait et de citer ses sources.

Les différences qui distinguent le RAG en environnement de production du RAG en version démo :

**Recherche hybride.** La similarité vectorielle pure échoue à identifier les correspondances de mots-clés pour des termes spécifiques tels que les noms de produits, les codes d’erreur ou les ID. En combinant la recherche vectorielle avec BM25 ou une recherche de texte complet, on obtient des résultats nettement plus performants pour la plupart des contenus d’entreprise.

**Réclassement.** Les résultats Top-K obtenus lors de la recherche initiale sont soumis à un réclasseur à code croisé (Cohere Rerank, BGE-reranker) qui les réordonne en fonction de leur pertinence réelle. Cette méthode est moins coûteuse que d’exploiter un LLM sur des segments de données de mauvaise qualité.

**Stratégie de segmentation en chunks.** Une segmentation naïve à taille fixe détruit la structure du document. Des stratégies plus efficaces consistent à segmenter en fonction des frontières sémantiques (paragraphes, sections), à conserver les métadonnées (titre, source, date) et à préserver les relations parent-enfant pour les documents hiérarchiques.

**Réécriture des requêtes.** La question posée par l’utilisateur ne correspond pas nécessairement à la formulation utilisée dans le document. La réécriture des requêtes (HyDE, décomposition des requêtes, expansion multi-requêtes) améliore le taux de rappel.

**Consigne de citation.** La consigne doit indiquer au modèle d’inclure des références aux sources, et l’application doit vérifier que ces références figurent bien dans le contenu récupéré. En l’absence de cette vérification, les modèles citent des sources dont les noms semblent plausibles mais qui sont en réalité fictives.

**Recherche agentique.** Au lieu de récupérer les données en une seule fois, un agentique détermine ce qui doit être récupéré, lit les informations obtenues, juge s’il est nécessaire d’en obtenir davantage, puis effectue une nouvelle récupération. Ce procédé entraîne un coût plus élevé, mais offre une qualité bien supérieure pour les questions complexes.

## Comparatif des solutions

La pile RAG comporte plusieurs couches ; chacune dispose de son propre écosystème de fournisseurs.

| Couche | Outils |
|---|---|
| **Modèles d’incorporation** | OpenAI text-embedding-3, Cohere Embed, Voyage AI, BGE-M3 (open) |
| **Stockages vectoriels** | Pinecone, Weaviate, Qdrant, Chroma, pgvector, OpenSearch, Vespa |
| **Orchestration de la récupération** | LangChain, LlamaIndex, Haystack, solution personnalisée |
| **Réclassement** | Cohere Rerank, BGE-reranker, Voyage AI Rerank |
| **Frameworks** | LangChain, LlamaIndex, solution personnalisée via des API de modèles directes |
| **RAG géré** | Azure AI Search, Vertex AI Search, AWS Bedrock Knowledge Bases, Pinecone Assistant |

**Pour les représentations vectorielles** : Text-embedding-3-large d’OpenAI constitue le choix par défaut le plus performant pour des utilisations polyvalentes. **Voyage AI** offre les meilleurs résultats dans les benchmarks indépendants pour de nombreux domaines. **Cohere Embed**, grâce à ses capacités multilingues, représente la solution idéale pour le contenu mondial. **BGE-M3** est quant à lui l’option basée sur des poids ouverts la plus performante.

**Pour les stockeurs vectoriels** : **Pinecone** pour une simplicité de gestion à grande échelle. **Qdrant** pour une solution auto-hébergée offrant des performances exceptionnelles. **pgvector** lorsque le volume de données est modeste et que vous utilisez déjà Postgres — la réponse « ne pas acheter de base de données vectorielle pour l’instant » est souvent la plus judicieuse. **OpenSearch** lorsque vous avez besoin d’une solution hybride vectorielle et lexicale sur une plateforme éprouvée.

**Pour le réclassement** : Cohere Rerank constitue en pratique la solution par défaut. Son intégration dans un système RAG basique améliore généralement de manière significative la qualité des réponses, avec un effort d’ingénierie minimal.

**Pour les RAG gérés** : AWS Bedrock Knowledge Bases et Azure AI Search constituent des options fiables en environnement de production lorsque l’équipe privilégie la simplicité d’exploitation à la qualité maximale. Ils offrent des performances inférieures à celles d’une stack personnalisée et correctement optimisée pour les cas d’usage les plus complexes.

## Mon point de vue

> *Pour le RAG, je combine par défaut recherche vectorielle et BM25, puis je reclasse les résultats avec Cohere ou BGE. Je reformule la requête à l’entrée et je confie les recherches complexes à un agent. Pour les vecteurs, j’utilise souvent text-embedding-3-large d’OpenAI ou Voyage AI. En dessous de quelques millions de documents, la simplicité de Postgres avec pgvector justifie généralement le léger compromis sur les performances. Si les réponses déçoivent, je commence par lire les passages renvoyés. Une personne pourrait-elle répondre à la question à partir de ces seuls extraits ? Si ce n’est pas le cas, je corrige la recherche et le classement avant de changer de modèle.*
>
> *— Yoann*

## Pour aller plus loin

- [Bases vectorielles et choix des représentations](/fr/concepts/vector-stores-embedding-strategy)
- [La mémoire des agents IA](/fr/concepts/memory-in-agents)
- [Ajustement fin, RAG ou appel d’outil ?](/fr/concepts/fine-tuning-vs-rag-vs-tool-use)
- [Évaluer les agents IA](/fr/concepts/agent-evaluation-frameworks)

## Références

- *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks* — Lewis et al., original RAG paper
- Anthropic — *Contextual Retrieval*
- La documentation de LlamaIndex sur RAG avancé
