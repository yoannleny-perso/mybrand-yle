---
title: "¿Mejorar las instrucciones o la arquitectura?"
slug: "prompt-engineering-vs-architecture"
cluster: "agentic-ai"
depth: "intermediate"
definition: "Una instrucción orienta la respuesta del modelo. La arquitectura determina qué información recibe y qué acciones puede realizar."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La instrucción de prompts es la técnica mediante la cual se logra que un modelo genere el resultado deseado al estructurar la entrada: mensajes del sistema, definición del rol, ejemplos, especificaciones de formato y marcos que guían el razonamiento.

La arquitectura es el sistema que rodea al modelo: herramientas, memoria, mecanismos de recuperación de datos, controles, procesos de evaluación y sistemas de orquestación. Son las decisiones tomadas antes de redactar cualquier instrucción las que definen la estructura del sistema en el que se ejecutan dichas instrucciones.

Ambos son importantes. La suposición predominante en 2023 era que la calidad de la instrucción era el cuello de botella. La lección principal para 2026 es que la arquitectura lo es. Una instrucción excelente dentro de una arquitectura deficiente genera un sistema deficiente. Una instrucción funcional dentro de una arquitectura sólida produce un sistema fiable.

## Por qué importa

La mayoría de los equipos con los que trabajo han invertido en exceso en instrucciones y poco en la arquitectura adecuada. El equipo cuenta con 50 variantes de instrucciones ajustadas cuidadosamente bajo control de versiones. Sin embargo, disponen de una definición de herramientas poco específica, no tienen sistema de reclasificación de resultados, ni límites de memoria por usuario, ni herramientas de evaluación, y únicamente un panel de control de observabilidad.

La rentabilidad marginal de iterar las instrucciones más allá de cierto punto es baja. En cambio, la rentabilidad marginal de invertir en la arquitectura del sistema —herramientas mejores, mecanismos de recuperación más eficaces, memoria más potente y sistemas de evaluación más precisos— es alta y duradera.

La versión estratégica: las mejoras arquitectónicas sobreviven a las actualizaciones de modelos. Las instrucciones, en cambio, a menudo no lo hacen. Un equipo que ha reestructurado sus procesos basándose en trucos específicos para las instrucciones debe volver a hacerlo con cada nuevo modelo. En cambio, un equipo que ha invertido en herramientas sólidas, sistemas de recuperación de información y métodos de evaluación puede cambiar de modelo con relativamente poca interrupción en sus operaciones.

## Cómo funciona

Las tareas en las que las instrucciones son especialmente útiles son:
- Definir el rol y la actitud del modelo
- Especificar el formato de salida (esquema JSON, campos estructurados, patrones de citación)
- Proporcionar ejemplos dentro del propio contexto para requisitos de estilo o formato específicos
- Utilizar estructuras de razonamiento por pasos para tareas que requieren un alto nivel de deducción lógica

Las tareas que las instrucciones no pueden resolver adecuadamente son:
- Compensar la falta de herramientas adecuadas (el modelo puede describir una acción, pero no ejecutarla).
- Compensar una mala recuperación de información (ninguna instrucción logra encontrar los fragmentos de datos que no fueron revelados).
- Compensar la falta de memoria (el agente olvida cada ejecución).
- Garantizar la seguridad frente a entradas adversarias (las instrucciones son de carácter consultivo; los controles son los que aseguran el cumplimiento de las normas).
- Lograr un comportamiento fiable a gran escala (las instrucciones presentan variabilidad; la arquitectura establece límites claros).

Las decisiones arquitectónicas que se suman entre sí:

**Diseño de herramientas.** Herramientas específicas, compactas y bien definidas mejoran significativamente cada instrucción que las utiliza.

**Calidad de la recuperación de información.** Un contenido mejor indexado y dividido en fragmentos más adecuados hace que cada instrucción que lo utiliza sea más breve y precisa.

**E/S estructurada.** Los esquemas JSON, las transferencias de datos con tipos definidos entre agentes y las salidas validadas reducen la variabilidad de manera más fiable que las instrucciones a nivel de prompt.

**Herramienta de evaluación.** Una forma reproducible de medir si los cambios mejoran o empeoran la calidad; sin ella, la iteración de instrucciones no es más que una suposición.

## Mi experiencia

> *Primero trabajo la arquitectura y después las instrucciones. He visto a varios equipos dedicar cinco veces más esfuerzo a las instrucciones que a las herramientas, la recuperación y las evaluaciones. Sus sistemas eran frágiles, difíciles de depurar y empeoraban con cada actualización del modelo. Si las excepciones ocupan dos páginas, busco qué parte puedo trasladar al código. Los sistemas más fiables que veo suelen tener instrucciones sencillas y una infraestructura muy cuidada.*
>
> *— Yoann*

## Para seguir leyendo

- [Patrones de arquitectura para agentes de IA](/es/concepts/agentic-ai-architecture-patterns)
- [Uso de herramientas y llamadas a funciones](/es/concepts/tool-use-function-calling)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)
- [Evaluación de agentes de IA](/es/concepts/agent-evaluation-frameworks)

## Referencias

- Anthropic: Guía de ingeniería de instrucciones
- OpenAI: Mejores prácticas en ingeniería de instrucciones
- *The Prompt Report* — academic survey of prompting techniques
