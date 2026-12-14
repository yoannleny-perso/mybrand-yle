---
title: "¿Ajuste fino, RAG o uso de herramientas?"
slug: "fine-tuning-vs-rag-vs-tool-use"
cluster: "agentic-ai"
depth: "core"
definition: "Un modelo puede aprender de ejemplos, buscar información cuando la necesita o usar una herramienta para actuar. La tarea determina qué enfoque conviene."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

Tres patrones para hacer que un LLM funcione bien ante un problema específico. No son mutuamente excluyentes: los sistemas en producción suelen utilizar combinaciones de ellos, pero cada uno se adapta a un tipo de problema distinto.

El **ajuste fino** modifica los pesos del modelo utilizando ejemplos del comportamiento deseado. El modelo aprende patrones que antes no tenía: estilo de salida, lenguaje del dominio, cumplimiento de formatos y clasificación.

**RAG (retrieval-augmented generation)** agrega contenido relevante al contexto del modelo en tiempo de ejecución. El modelo no aprendió ese contenido; lo lee para cada consulta. Acceso a conocimientos, preguntas y respuestas sobre documentos, respuestas basadas en datos reales.

El **uso de herramientas** permite que el modelo realice acciones a través de llamadas a funciones estructuradas. El modelo decide qué hacer; la herramienta se encarga de ejecutarlo. Consultas a bases de datos, llamadas a API, operaciones con archivos y control de sistemas posteriores.

La elección entre ellos es una de las preguntas arquitectónicas más comunes en la ingeniería de IA, y la respuesta suele ser “dos de los tres”; sin embargo, saber cuáles son esos dos y en qué proporción es la verdadera habilidad.

## Por qué importa

Un valor predeterminado incorrecto genera modos de fallo predecibles.

El ajuste fino cuando lo que realmente hace falta es RAG: el equipo pasa semanas generando datos de entrenamiento, ejecuta un proceso costoso de entrenamiento y, al final, obtiene un modelo que solo conoce el contenido de ayer. Cada vez que cambian los conocimientos subyacentes, es necesario volver a entrenarlo. Es una solución operativamente frágil.

RAG al realizar el fine-tuning no sirve de nada: el equipo recupera una y otra vez las mismas instrucciones, pagando tokens por contenido que debería haberse integrado directamente en el modelo. La calidad es mediocre porque se utilizó el enfoque de recuperación incorrecto.

Uso de herramientas cuando RAG sería suficiente: el equipo crea una herramienta `search_documents` que el modelo utiliza en cada consulta, aunque una capa RAG adecuadamente implementada habría generado mejores resultados con una arquitectura más sencilla.

La versión estratégica: tomar la decisión correcta desde el principio permite ahorrar un coste de reconstrucción considerable. La mayoría de los equipos optan por una de las tres opciones (a menudo la que probaron primero) e intentan adaptar los problemas a ella a la fuerza.

## Cómo elegir

El árbol de decisiones que uso:

**El modelo ya sabe lo suficiente; el problema está en el estilo, el formato o el comportamiento.**
→ **Fine-tuning** si el estilo es consistente, tu formato no es estándar, o el comportamiento debe ser fiable. El fine-tuning es excelente para lograr que “siempre genere JSON con esta estructura exacta”, “responda con este tono” o “clasifique en estas categorías con esta calibración”.

**El problema es el acceso a contenido específico con el que el modelo no fue entrenado.**
→ **RAG**. Documentos internos, información reciente, datos específicos de clientes, cualquier cosa que cambie con el tiempo. El modelo utiliza su entrenamiento para leer y razonar; el contenido, en cambio, proviene de la recuperación de información. La mayoría de los casos de uso de IA en empresas se enmarcan en este escenario.

**El problema requiere actuar sobre el mundo real o extraer datos estructurados de los sistemas.**
→ **Uso de herramientas**: consultas a bases de datos, llamadas a API, operaciones con archivos; en resumen, cualquier situación en la que la respuesta dependa del estado actual de un sistema externo. RAG no es adecuado, ya que la respuesta no se encuentra en documentos, sino en una fila de base de datos, en una respuesta de API o en una acción que aún no se ha llevado a cabo.

**El problema es una combinación de lo anterior.**
→ **Combínalos.** La mayoría de los sistemas en producción lo hacen. Se utilizan herramientas para las acciones y los datos estructurados, RAG para el conocimiento no estructurado, y ajustes finos para definir el tono del modelo y garantizar la fiabilidad de sus resultados. Un agente de soporte al cliente podría emplear los tres: herramientas para buscar tickets, RAG para la documentación de productos, y ajustes finos para el tono y la estructura de las respuestas.

## En la práctica

**El ajuste fino** en 2026 se basa principalmente en técnicas de ajuste eficiente en términos de parámetros, como LoRA, en lugar de un ajuste fino completo. Se generan entre 100 y 10,000 ejemplos de entrada → salida deseada, se ejecuta el entrenamiento (gestionado por el proveedor o en servidores propios) y se obtiene una variante del modelo. El coste varía desde cientos hasta miles, dependiendo del tamaño del modelo. La calidad del modelo depende casi en su totalidad de la calidad de los datos; datos de mala calidad generan un modelo peor que uno que no haya sido ajustado en absoluto.

**RAG** consulta un índice en tiempo de ejecución, devuelve fragmentos relevantes, los incluye en la instrucción junto con indicaciones de citación, y el modelo responde. La calidad depende en gran medida de los procesos de recuperación de información (fragmentación, representación vectorial, reclasificación, recuperación híbrida) y no tanto del modelo en sí. Consulta la entrada dedicada a RAG para obtener más detalles.

El **uso de herramientas** permite que las funciones tipadas estén disponibles para el modelo; este emite llamadas estructuradas, el entorno de ejecución las procesa y los resultados vuelven al contexto del modelo. La calidad depende del diseño de la herramienta: alcance limitado, descripciones precisas, entradas restringidas y salidas compactas. Consulta la sección sobre el uso de herramientas para obtener más detalles.

## Comparativa de soluciones

| Capacidad | Ubicación |
|---|---|
| **Afinación de API** | Afinación en OpenAI, Anthropic a través de socios, Cohere, Mistral, y soluciones autohospedadas en Hugging Face |
| **Infraestructura RAG** | Almacenes vectoriales + modelos de incrustación + frameworks de recuperación de información (LangChain, LlamaIndex, Haystack) |
| **Uso de herramientas / llamadas a funciones** | Disponible de forma nativa en todas las principales API de modelos; MCP para definiciones de herramientas portátiles |

La importancia del ajuste fino ha disminuido a medida que los modelos de vanguardia han ganado mayor capacidad para seguir instrucciones. Cada vez son menos los casos en los que este enfoque supera a la combinación de instrucciones + RAG. Sigue siendo relevante para garantizar la fiabilidad de los resultados estructurados en grandes volúmenes, lograr un tono o estilo especializado, realizar clasificaciones con un nivel de confianza calibrado, y abordar razonamientos específicos de un dominio cuando los ejemplos proporcionados no son suficientes.

## Mi experiencia

> *Primero considero las herramientas, después la generación aumentada por recuperación (RAG) y por último el ajuste fino. En la mayoría de los proyectos, el modelo necesita actuar en nuestros sistemas o leer nuestros documentos. Los casos que exigen cambiar su comportamiento mediante entrenamiento son menos frecuentes de lo que sugieren las demostraciones. Empiezo por mejorar las herramientas y la recuperación y luego mido las carencias. El ajuste fino rara vez resuelve lo que queda pendiente. En producción suelo combinar un modelo avanzado, herramientas para acciones y consultas estructuradas, y RAG para los documentos. Reservo el ajuste fino para tareas concretas de formato o clasificación.*
>
> *— Yoann*

## Para seguir leyendo

- [Generación aumentada por recuperación (RAG)](/es/concepts/rag-retrieval-augmented-generation)
- [Uso de herramientas y llamadas a funciones](/es/concepts/tool-use-function-calling)
- [Bases vectoriales y elección de representaciones](/es/concepts/vector-stores-embedding-strategy)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)

## Referencias

- Guía de ajuste fino de OpenAI
- Anthropic: cuándo realizar el ajuste fino (ensayo)
- *Patterns for Building LLM-based Systems* — Eugene Yan
