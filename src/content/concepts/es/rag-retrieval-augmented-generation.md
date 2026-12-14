---
title: "Generación aumentada por recuperación (RAG)"
slug: "rag-retrieval-augmented-generation"
cluster: "agentic-ai"
depth: "core"
definition: "La generación aumentada por recuperación (RAG) selecciona fragmentos pertinentes de documentos para fundamentar la respuesta de un modelo de lenguaje."
readingTime: "10 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La generación mejorada por recuperación de información es un patrón que consiste en enriquecer el contexto de un LLM en el momento de la consulta con documentos relevantes extraídos de un almacenamiento externo. El usuario hace una pregunta; el sistema recupera los N fragmentos más relevantes de un almacén de documentos. Dichos fragmentos se incluyen en el contexto del modelo junto con la pregunta. El modelo responde utilizando tanto su entrenamiento como el contenido recuperado.

Este es el patrón predominante para fundamentar las respuestas de los LLM en contenido propietario: documentación interna, registros de clientes, manuales de productos, bases de conocimiento y contratos. El modelo no necesita ser reentrenado con ese contenido; las partes relevantes se obtienen en tiempo de ejecución.

Esta categoría ha madurado con gran rapidez. El enfoque ingenuo de 2023 (dividir el texto en fragmentos, realizar embeddings, recuperar los K resultados más relevantes y pasarlos a una instrucción) ha sido en gran medida reemplazado por métodos híbridos de recuperación de información, reclasificación, recuperación agéntico, así como por enfoques basados en el uso de herramientas que consultan directamente bases de datos estructuradas.

## Por qué importa

RAG es la forma en que las organizaciones utilizan los LLM con datos que el modelo nunca ha visto: documentación interna, contexto del cliente, especificaciones del producto y literatura de investigación. Sin mecanismos de recuperación de información, el modelo o bien fabrica contenido que suena creíble o bien se niega a responder. Cuando la recuperación se realiza adecuadamente, el modelo se convierte en un lector competente del contenido real de la organización.

La evaluación honesta: la mayoría de las implementaciones empresariales de RAG no cumplen con los resultados que muestran las demostraciones de los proveedores. Los problemas más comunes son predecibles: la estrategia de fragmentación es incorrecta, la recuperación no incluye el contenido relevante, el modelo ignora o contradice lo recuperado, o las citaciones faltan o son falsas. El camino desde la demostración hasta la producción consiste principalmente en corregir estos problemas de manera sistemática.

La presión estratégica: la calidad de la recuperación de información es el factor limitante en la mayoría de los casos de uso de IA en las empresas. Aunque unos modelos mejores ayudan, una mejora del 10 % en la relevancia de la recuperación de datos supera con creces a una mejora del 10 % en las capacidades del modelo para la mayoría de los sistemas RAG en producción.

## Cómo funciona

El flujo básico:

1. **Ingestión.** Los documentos se dividen en fragmentos (típicamente de 200 a 1000 tokens por fragmento), se representan vectorialmente mediante un modelo de representación vectorial y se almacenan en un índice vectorial junto con los metadatos.

2. **Consulta.** La pregunta del usuario se procesa con el mismo modelo, y el índice devuelve los bloques más similares entre los K más relevantes.

3. **Generación.** Los fragmentos recuperados, junto con la pregunta original, se envían al LLM. Se le indica al modelo que responda utilizando únicamente el contenido recuperado y que cite sus fuentes.

Los patrones que diferencian al RAG de producción del RAG de demostración:

**Recuperación híbrida.** La similitud vectorial pura no detecta coincidencias con palabras clave en términos específicos (nombres de productos, códigos de error, ID). Combinar la recuperación vectorial con BM25 o búsquedas de texto completo genera resultados significativamente mejores en la mayoría de los contenidos empresariales.

**Reclasificación.** Los resultados Top-K obtenidos en la recuperación inicial pasan por un reclasificador basado en codificador cruzado (Cohere Rerank, BGE-reranker) que los reordena según su relevancia real. Es más económico que ejecutar el modelo de lenguaje grande en fragmentos de mala calidad.

**Estrategia de fragmentación.** La fragmentación ingenua de tamaño fijo destruye la estructura del documento. Estrategias mejores: fragmentar en límites semánticos (párrafos, secciones), conservar los metadatos (título, fuente, fecha) y mantener las relaciones padre-hijo en los documentos jerárquicos.

**Reescritura de consultas.** La pregunta del usuario puede no coincidir con la redacción del documento. La reescritura de consultas (HyDE, descomposición de consultas, expansión de múltiples consultas) mejora el recuerdo.

**Disciplina de citación.** La instrucción debe indicarle al modelo que cite las fuentes, y la aplicación debe verificar que existan citaciones en el contenido recuperado. Sin esta verificación, los modelos citan fuentes con nombres plausibles pero fabricadas.

**Recuperación agéntico.** En lugar de realizar una sola recuperación de datos, un agéntico decide qué información obtener, la lee, evalúa si se necesita más contenido y vuelve a buscarlo. Aunque implica un coste más elevado, ofrece una calidad mucho mayor en las consultas complejas.

## Comparativa de soluciones

La pila RAG cuenta con múltiples capas; cada una tiene su propio panorama de proveedores.

| Capa | Herramientas |
|---|---|
| **Modelos de embedding** | OpenAI text-embedding-3, Cohere Embed, Voyage AI, BGE-M3 (abierto) |
| **Almacenes de vectores** | Pinecone, Weaviate, Qdrant, Chroma, pgvector, OpenSearch, Vespa |
| **Orquestación de recuperación** | LangChain, LlamaIndex, Haystack, personalizado |
| **Reclasificación** | Cohere Rerank, BGE-reranker, Voyage AI Rerank |
| **Frameworks** | LangChain, LlamaIndex, personalizado mediante API de modelos directas |
| **RAG gestionado** | Azure AI Search, Vertex AI Search, AWS Bedrock Knowledge Bases, Pinecone Assistant |

**En cuanto a las representaciones vectoriales**: text-embedding-3-large de OpenAI es la opción por defecto más potente para usos generales. **Voyage AI** obtiene los mejores resultados en pruebas independientes para numerosos dominios. **Cohere Embed**, gracias a sus capacidades multilingües, es la solución ideal para contenido global. **BGE-M3** es la opción con pesos abiertos más eficaz.

**Para almacenes vectoriales**: **Pinecone** si buscas simplicidad en la gestión a gran escala. **Qdrant** si prefieres una solución autohospedada con un rendimiento excepcional. **pgvector** cuando el volumen de datos es moderado y ya utilizas Postgres; en muchos casos, la respuesta “aún no compres una base de datos vectorial” es la más acertada. **OpenSearch** si necesitas una plataforma probada que combine funcionalidades vectoriales y léxicas.

**Para el reclasificado**: Cohere Rerank es, de facto, la opción por defecto. Su incorporación a un sistema RAG sencillo suele mejorar significativamente la calidad de las respuestas con un esfuerzo de ingeniería mínimo.

**Para RAG gestionado**: AWS Bedrock Knowledge Bases y Azure AI Search son opciones viables en entornos de producción cuando el equipo da prioridad a la simplicidad operativa sobre la máxima calidad. Sin embargo, su rendimiento es inferior al de una solución personalizada bien ajustada para los casos de uso más complejos.

## Mi experiencia

> *Para RAG suelo combinar búsqueda vectorial y BM25, y reordenar los resultados con Cohere o BGE. Reformulo la consulta inicial y recurro a un agente para las preguntas complejas. Para generar los vectores, suelo usar text-embedding-3-large de OpenAI o Voyage AI. Con menos de unos pocos millones de documentos, la sencillez de Postgres con pgvector suele compensar la pequeña pérdida de rendimiento. Cuando la respuesta decepciona, leo los fragmentos recuperados. ¿Podría alguien responder a la pregunta solo con esos textos? Si la respuesta es negativa, mejoro la búsqueda y el orden de los resultados antes de cambiar de modelo.*
>
> *— Yoann*

## Para seguir leyendo

- [Bases vectoriales y elección de representaciones](/es/concepts/vector-stores-embedding-strategy)
- [Memoria de los agentes de IA](/es/concepts/memory-in-agents)
- [¿Ajuste fino, RAG o uso de herramientas?](/es/concepts/fine-tuning-vs-rag-vs-tool-use)
- [Evaluación de agentes de IA](/es/concepts/agent-evaluation-frameworks)

## Referencias

- *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks* — Lewis et al., original RAG paper
- Anthropic — *Contextual Retrieval*
- Documentación de LlamaIndex sobre RAG avanzado
