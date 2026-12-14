---
title: "Memoria de los agentes de IA"
slug: "memory-in-agents"
cluster: "agentic-ai"
depth: "core"
definition: "La memoria de un agente determina qué información sigue disponible durante una tarea, entre sesiones o dentro de un grupo autorizado."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La memoria en los agentes se divide en tres capas distintas. La memoria de trabajo es aquella que cabe dentro de la ventana de contexto del modelo durante una sola ejecución, acumulando resultados de herramientas, razonamientos intermedios y observaciones recientes. La memoria a largo plazo persiste entre ejecuciones: conversaciones previas resumidas, preferencias del usuario aprendidas y registros episódicos del comportamiento pasado. La memoria compartida, por su parte, contiene conocimientos a disposición de varios agentes: el corpus de documentos, las definiciones de métrica y los datos organizativos.

Estas capas cumplen funciones distintas y presentan modos de fallo diferentes. Tratarlas como una sola entidad —“la memoria del agéntico”— es el error arquitectónico más frecuente en el diseño de sistemas agénticos.

## Por qué importa

La calidad de la memoria de un agente determina los límites de lo que puede hacer. Un agente sin memoria de trabajo es un modelo de un solo paso. Un agente sin memoria a largo plazo no puede mejorar. Un agente sin memoria compartida no puede adaptarse a la realidad organizacional.

Lo mismo ocurre al revés. Una memoria de trabajo sobrecargada agota el presupuesto y deteriora la capacidad de razonamiento. La memoria a largo plazo incontrolada almacena cosas que debería olvidar: preferencias obsoletas, datos desactualizados y declaraciones contradictorias de los usuarios. Una memoria compartida mal alineada hace que la información se filtre entre usuarios, contextos o dominios diferentes.

La memoria es también el punto donde surgen la mayoría de las preocupaciones relacionadas con la normativa y la privacidad. ¿Qué recuerda el agente sobre un usuario? ¿Dónde se almacena? ¿Quién puede acceder a él? ¿Cómo se elimina? Estas son preguntas operativas que deben responderse antes del despliegue.

## Cómo funciona

**Memoria de trabajo.** La ventana de contexto del modelo durante una ejecución. Alberga el objetivo, la instrucción del sistema, las definiciones de las herramientas, los resultados acumulados de estas y el razonamiento intermedio. Está limitada por el límite de contexto del modelo (de 200K a 2M tokens, según el modelo). Estrategias: resumen agresivo del contenido más antiguo, uso de un estado estructurado en lugar de registros de conversación, y truncación estratégica que preserve el objetivo y los pasos recientes.

**Memoria a largo plazo.** Permanece intacta entre ejecuciones. Patrones de implementación:
- *Resúmenes de conversaciones*: al final de cada ejecución, se extraen los hechos clave para crear un resumen que se utilice en la siguiente ejecución.
- *Almacén vectorial de interacciones anteriores*: se pueden consultar las ejecuciones pasadas mediante similitud semántica con la tarea actual.
- *Perfil de usuario estructurado*: nombre, preferencias e historial, almacenados como datos estructurados.
- *Memoria episódica*: registros completos de las ejecuciones anteriores, accesibles cuando sean relevantes.

**Memoria compartida.** Conocimiento al que tienen acceso varios agentes: por lo general, RAG sobre contenido organizacional, pero también acceso a la capa semántica para obtener métricas, descripciones de herramientas y documentos de políticas. Es distinto a la memoria a largo plazo por usuario.

Los principios que separan la memoria de producción de la memoria de demostración:

**Olvidar es tan importante como recordar.** Un usuario cambió sus preferencias el mes pasado; el agente no debe actuar según las preferencias antiguas. El deterioro, la sustitución y la eliminación explícita deben planificarse desde el principio.

**La memoria no es una memoria de trabajo infinita.** Incluir “todo lo que sabemos sobre este usuario” en cada instrucción es costoso y perjudica la capacidad de razonamiento. La disciplina adecuada consiste en realizar una recuperación selectiva: obtener únicamente la información relevante para la tarea actual.

**La fuga de memoria constituye un límite de seguridad.** La memoria del usuario A no debe hacerse visible en la sesión del usuario B. Esto requiere un aislamiento por usuario en la capa de almacenamiento, además de registros de auditoría para el acceso entre usuarios (administradores, soporte técnico).

**La memoria tiene un contrato de privacidad.** Debe quedar claro qué se almacena, por cuánto tiempo, dónde y cómo eliminarlo. Las solicitudes de eliminación al estilo del GDPR son algo práctico, no teórico.

## Comparativa de soluciones

| Herramienta / patrón | Capa | Notas |
|---|---|---|
| **Estado de LangGraph** | Memoria de trabajo | Estado explícito con funcionalidad de creación de puntos de control |
| **MemGPT / Letta** | A largo plazo + de trabajo | Gestión jerárquica de la memoria |
| **Mem0** | Memoria a largo plazo por usuario | Capa de memoria diseñada específicamente para ello |
| **Pinecone / Qdrant / pgvector** | Episódico a largo plazo | Almacén vectorial de interacciones anteriores |
| **Hilos de OpenAI Assistants** | De trabajo + con alcance por hilo | Funcionalidad integrada pero restringida por el proveedor |
| **Funciones de memoria de Anthropic (Claude.ai, Projects)** | A largo plazo dentro del producto | Cada vez más prioritarias |
| **Postgres personalizado + resumen** | Todas las capas | Sencillo, robusto; a menudo la solución adecuada |

La elección depende de la etapa. Para prototipos, generalmente basta con el estado de LangGraph junto con una tabla de resumen sencilla. En el caso de sistemas en producción para varios usuarios, **Mem0** o una capa de memoria personalizada sobre Postgres suelen ser la solución adecuada: las bibliotecas de memoria diseñadas específicamente para este fin gestionan mejor los aspectos relacionados con la privacidad, la degradación y la sustitución que si se desarrollan soluciones propias.

## Mi experiencia

> *Sigo tres reglas. Primero separo la memoria de trabajo de la memoria a largo plazo. Tienen ciclos de vida, fallos y riesgos de privacidad distintos. Después decido qué olvidar antes de elegir qué guardar. Prefiero borrar la información por defecto para evitar que un agente siga aplicando una preferencia de hace un año. Por último, aíslo los datos de cada usuario. He auditado sistemas donde las instrucciones mezclaban el contexto de una persona con la sesión de otra. Es un fallo inadmisible. Mem0, Letta y MemGPT merecen el esfuerzo de integración. Incluirlo todo en las instrucciones suele fallar al pasar a producción.*
>
> *— Yoann*

## Para seguir leyendo

- [Generación aumentada por recuperación (RAG)](/es/concepts/rag-retrieval-augmented-generation)
- [Bases vectoriales y elección de representaciones](/es/concepts/vector-stores-embedding-strategy)
- [Marcos de gobernanza de la IA](/es/concepts/ai-governance-frameworks)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)

## Referencias

- Artículo de MemGPT / Letta
- Documentación de Mem0
- *Long-term Memory for AI Agents* — practitioner essays
