---
title: "Patrones de arquitectura para agentes de IA"
slug: "agentic-ai-architecture-patterns"
cluster: "agentic-ai"
depth: "core"
definition: "La forma en que un modelo elige su próxima acción depende de cómo se conectan las herramientas, la memoria y los demás agentes."
readingTime: "11 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

No existe una única forma de construir un sistema agéntico. El mismo objetivo —“investigar por qué el panel de control muestra datos incorrectos”— puede lograrse mediante un único agéntico equipado con cinco herramientas, a través de un orquestador que envía tareas a subagentes especializados, con una máquina de estados basada en grafos, o bien con un flujo de trabajo que incluye pasos deterministas y una llamada a un LLM por cada nodo.

Cada uno de ellos representa un patrón. Estos patrones difieren en cuanto al coste, la latencia, la previsibilidad, la facilidad de depuración y el límite de sus capacidades. Elegir el adecuado es la decisión arquitectónica más importante en el diseño de sistemas agénticos, incluso más que la elección del modelo, el framework o el proveedor.

## Por qué importa

El mismo problema empresarial resuelto con el patrón incorrecto fracasa por razones predecibles.

Si utilizas un bucle de un solo agente para resolver un problema de coordinación entre múltiples dominios, obtendrás contextos excesivamente largos, ejecuciones costosas y decisiones erróneas. Si empleas un orquestador de múltiples agentes para una tarea lineal sencilla, pagarás 5 veces más en latencia y 10 veces más en coste, sin obtener ningún beneficio real. Y si optas por un flujo de trabajo determinista para un problema que realmente requiere decisiones en tiempo de ejecución, terminarás con un flujo de datos frágil que falla ante casos límite.

Estos patrones no son intercambiables. Saber cuál se adapta a cada problema es lo que distingue a los arquitectos agéntico senior de aquellos que eligen primero el framework.

## Patrones de diseño

Los cinco patrones más útiles en 2026, en orden de complejidad creciente aproximadamente.

**1. Encadenamiento de instrucciones (flujo de trabajo determinista con LLM).**
Se trata de un flujo de datos en el que cada paso consiste en una llamada a un LLM con una estructura de entrada/salida fija. No hay bucles ni autonomía alguna: el paso 1 extrae las entidades, el paso 2 las clasifica y el paso 3 genera el resultado final. Este enfoque es ideal cuando la estructura del proceso es conocida y estable, ya que resulta el más sencillo, económico y predecible. Sin embargo, no es la opción adecuada cuando se necesitan decisiones en tiempo real sobre qué hacer a continuación.

**2. Enrutamiento.**
Un LLM clasifica la entrada y la dirige a uno de varios procesadores especializados. “¿Se trata de una pregunta relacionada con facturación, una pregunta técnica o algo general?”, → se envía a la instrucción adecuada. Es una solución económica, útil y, con frecuencia, la respuesta correcta para el soporte y la recepción de consultas.

**3. Bucle de agente único con herramientas.**
Un LLM en un bucle junto a un conjunto de herramientas. El modelo decide qué herramienta utilizar a continuación en función del objetivo y del contexto acumulado. Es el patrón ideal para tareas cuyo camino es variable, pero cuyo trabajo cabe dentro del contexto de un único modelo: investigación, resolución de problemas y revisión de código.

**4. Orquestador-trabajador (multiagente).**
Un agente coordinador descompone la tarea y la asigna a agentes especializados. Cada especialista cuenta con su propio conjunto de herramientas e instrucción. El orquestador integra los resultados obtenidos. Este modelo es adecuado cuando las subtareas son lo suficientemente complejas como para requerir un contexto dedicado, cuando los especialistas disponen de conjuntos de herramientas muy diferentes, o cuando es importante el paralelismo. Implica un coste más elevado y una mayor complejidad en la coordinación.

**5. Máquina de estados basada en grafos.**
El comportamiento del agente se codifica como un grafo de estados y transiciones. Los nodos de LLM toman decisiones, mientras que los nodos deterministas se encargan de la estructura. Aquí es donde tienen cabida LangGraph y los flujos de trabajo de estilo Temporal. Este es el patrón adecuado cuando el sistema está realmente en producción: la observabilidad, la recuperación determinística, el estado duradero y las ramas paralelas pasan a ser elementos fundamentales.

## Cómo elegir un patrón

Un árbol de decisiones práctico:

- ¿Está fija la estructura de la tarea? → **Encadenamiento de instrucciones**.
- ¿La tarea consiste en enrutar solicitudes entrantes? → **Enrutamiento**.
- ¿La tarea cabe dentro del contexto de un único modelo, con pasos variables? → **Bucle de agente único**.
- ¿Las subtareas son grandes o realmente paralelas? → **Orquestador-trabajador**.
- ¿El sistema es crítico para la producción y requiere durabilidad y capacidades de observabilidad? → **Máquina de estados basada en grafos**.

El error más común es comenzar con el patrón más complejo. La mayoría de los sistemas en producción deberían empezar con cadenas de instrucciones o bucles de agente único, y pasar a utilizar patrones basados en orquestadores y trabajadores o en grafos únicamente cuando la versión más simple resulte insuficiente.

## Comparativa de soluciones

Cada uno de estos frameworks tiende a seguir patrones diferentes.

| Framework | Fuerza de los patrones nativos | Notas |
|---|---|---|
| **LangGraph** | Máquina de estados basada en grafos | La opción más potente para patrones basados en grafos; estado explícito, durabilidad y posibilidad de reproducir flujos |
| **CrewAI** | Orquestador-trabajador (basado en roles) | Fácil de implementar para sistemas multiagente; menos maduro para escenarios a gran escala en producción |
| **AutoGen** | Conversación multiagente | Buen marco de trabajo para investigación, con una sólida biblioteca de patrones |
| **OpenAI Agents SDK** | Agente único + transferencias de tarea | API limpia para ciclos de agente único con delegación de tareas |
| **Anthropic / MCP-native** | Agente único + herramientas a través de MCP | Muy eficaz para agentes únicos con un amplio conjunto de herramientas |
| **Temporal + LLM** | Flujos de trabajo duraderos basados en grafos | Inspirado en motores de flujos de trabajo de aplicaciones; excelente para procesos que duran mucho tiempo |

Para las nuevas implementaciones en 2026, mi recomendación por defecto es comenzar con el patrón más sencillo que sea adecuado y dejar que los resultados te lleven a adoptar uno más complejo. **LangGraph** cuando las máquinas de estado y la durabilidad sean realmente importantes. **OpenAI Agents SDK** o **los agentes basados en MCP de Anthropic** para un trabajo con un solo agente más ordenado y vinculado a un único proveedor. **CrewAI / AutoGen** para prototipar rápidamente ideas con múltiples agentes antes de pasar a la producción.

## Mi experiencia

> *Empiezo por el diseño más sencillo que resuelve el problema. He visto a tres agentes gastar tiempo y dinero discutiendo una tarea que uno solo podría haber resuelto. Mi progresión habitual va de una cadena de instrucciones al enrutamiento, luego al bucle de un agente, a la delegación de tareas por un orquestador y, por último, a una máquina de estados representada por un grafo. Solo avanzo si la experiencia en producción demuestra una limitación concreta. Para operaciones con reglas conocidas, como un cálculo, uso funciones de Python. Reservo el modelo de lenguaje para lo que puede variar.*
>
> *— Yoann*

## Para seguir leyendo

- [¿Qué es un agente de IA?](/es/concepts/what-is-an-agent-really)
- [Orquestación de varios agentes de IA](/es/concepts/multi-agent-orchestration)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)
- [Uso de herramientas y llamadas a funciones](/es/concepts/tool-use-function-calling)

## Referencias

- Anthropic — *Building effective agents*
- Documentación y biblioteca de patrones de LangGraph
- *Agentic Design Patterns* — practitioner essays
