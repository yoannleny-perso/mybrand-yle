---
title: "Orquestación de varios agentes de IA"
slug: "multi-agent-orchestration"
cluster: "agentic-ai"
depth: "core"
definition: "La orquestación reparte una tarea entre varios agentes especializados y reúne sus resultados."
readingTime: "10 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La orquestación multiagente consiste en utilizar más de un agente impulsado por modelos de lenguaje grande para alcanzar un mismo objetivo. Cada agente tiene una función especializada, una instrucción y un conjunto de herramientas específicas. Se coordinan a través de alguna estructura: un coordinador envía órdenes a los trabajadores, los pares intercambian mensajes, o bien un grafo de estado regula las transiciones.

Los patrones más comunes son: orquestador-trabajador (un coordinador descompone la tarea y la asigna a especialistas), colaboración entre pares (los agentes se comunican entre sí para llegar a una respuesta conjunta), basado en grafos (una máquina de estados dirige el flujo entre los agentes según ciertas condiciones) y flujo de datos (agentes especializados que actúan de forma secuencial).

La elección entre sistemas de un solo agente y sistemas de múltiples agentes es la decisión arquitectónica más importante en esta categoría. Los sistemas de múltiples agentes son más costosos, más lentos y más difíciles de comprender que los de un solo agente. Son la opción adecuada cuando el problema realmente se beneficia de la descomposición.

## Por qué importa

Las arquitecturas multiagente permiten llevar a cabo tareas que los agentes individuales no pueden realizar adecuadamente. Las labores que abarcan múltiples dominios, requieren investigaciones paralelas o involucran especializaciones verdaderamente distintas se benefician de la descomposición. Una tarea de investigación que necesita búsqueda de documentos, análisis de datos y síntesis realmente se ve favorecida por tres agentes con tres conjuntos de herramientas distintas: cada uno especializado y con un contexto bien definido.

La trampa: la mayoría de los sistemas “multiagente” en producción son, en realidad, problemas de un solo agente que han sido sobrediseñados. Que tres agentes discutan dentro de ventanas de contexto costosas sobre un problema que un solo agente podría haber resuelto es un patrón de fallo muy común. El coste adicional de incluir agentes adicionales —la latencia, los tokens y la complejidad en la coordinación— es elevado. El beneficio solo se materializa cuando la descomposición es realmente útil.

Aquí es donde los arquitectos senior ganan su salario. Saber cuándo el enfoque multiagente es útil y cuándo perjudicial requiere un juicio basado en la experiencia en producción.

## Cómo funciona

**Orquestador-trabajador.** Un agente coordinador recibe el objetivo, lo descompone en subtareas y las envía cada una a un agente especializado. A continuación, el coordinador integra los resultados. Este es el patrón adecuado cuando las subtareas son independientes y lo suficientemente complejas como para requerir un contexto dedicado. Es significativamente más difícil redactar la instrucción del coordinador que la de un agente individual, ya que debe considerar aspectos como la descomposición, el paralelismo y la integración.

**Colaboración entre pares.** Varios agentes intercambian mensajes, a menudo con roles distintos (analista, crítico, sintetizador). Cada iteración mejora la respuesta. Este enfoque es ideal cuando el trabajo se beneficia de una crítica explícita. El coste aumenta rápidamente, ya que cada “ronda” multiplica la cantidad de tokens.

**Máquina de estados gráfica.** Un grafo de estados define las transiciones entre los agentes. El estado es explícito y persistente. El motor de ejecución del grafo —LangGraph, Temporal— se encarga del enrutamiento, los reintentos y la durabilidad. Es el patrón adecuado cuando el sistema es crítico para la operación y requiere múltiples rutas además de capacidades de observabilidad.

**Flujo de datos.** Los agentes especializados se ejecutan de forma secuencial, transformando cada uno el resultado del anterior. Se asemeja más a un flujo de trabajo en cadena que a un sistema verdaderamente multiagente, pero resulta útil cuando las etapas están bien definidas.

Las preocupaciones transversales:

**Protocolo de comunicación.** ¿Cómo transfieren la información los agentes? Los mensajes de texto libre son flexibles, pero pueden generar pérdidas de datos. Las transferencias estructuradas (objetos tipados) son más claras, pero son más rígidas. La mayoría de los sistemas en producción optan por transferencias estructuradas con anotaciones de texto libre.

**Terminación.** ¿Cuándo deja de funcionar el sistema? El tiempo, las iteraciones, el límite de coste y la señal explícita de finalización son factores importantes. Sin condiciones de terminación claras, los sistemas multiagente entrañan costes excesivos debido a bucles infinitos.

**Gestión del coste.** El contexto de cada agente aumenta con cada paso que da. Los enfoques multiagente ingenuos agotan rápidamente el presupuesto de contexto disponible. La poda activa de contexto, la resumen entre pasos de trabajo y los presupuestos de tokens por agente son elementos indispensables en entornos de producción.

**Depuración.** Cuando algo falla, ¿qué agente lo causó? La capacidad de observabilidad a nivel de trazas (una traza por objetivo, con subperíodos por agente) es algo indispensable en entornos de producción.

## Comparativa de soluciones

| Framework | Fuerza del patrón | Ideal para |
|---|---|---|
| **LangGraph** | Máquina de estados gráfica | Sistemas multiagente en producción que requieren durabilidad y capacidades de observabilidad |
| **CrewAI** | Orquestador-trabajador, basado en roles | Prototipado rápido y modelos mentales de fácil comprensión |
| **AutoGen** (Microsoft) | Colaboración entre pares, conversacional | Investigación y análisis de patrones de conversación multiagente |
| **OpenAI Agents SDK** | Agente único + transferencias de control | Patrones multiagente sencillos vinculados a OpenAI |
| **Anthropic / MCP-native** | Agente único + abundantes herramientas; patrón de orquestación a través de código de aplicación | Sistemas multiagente con muchas herramientas, respaldados por Claude |
| **Temporal + LLM** | Gráficos + flujos de trabajo duraderos | Sistemas multiagente de larga duración que incluyen funcionalidades de reproducción y resistencia |

**LangGraph** es mi punto de partida para flujos de trabajo multiagente en producción. El modelo de máquina de estados basado en grafos maneja de manera más eficaz los aspectos cruciales en entornos reales —estado explícito, durabilidad, semántica de **reintento** y capacidades de observabilidad— que las alternativas existentes. La curva de aprendizaje es pronunciada, pero realmente vale la pena.

**CrewAI** es la solución ideal para prototipar ideas basadas en múltiples agentes de forma rápida. Los agentes basados en roles, con valores por defecto razonables, te permiten crear una demostración en poco tiempo. Yo considero los prototipos de CrewAI como una fase de exploración; para entornos de producción, suelo volver a desarrollarlos con LangGraph.

**AutoGen** es la opción más adecuada para patrones de conversación multiagente con enfoque en la investigación. Las integraciones centradas en Microsoft resultan útiles si tu stack es Azure.

**Temporal** junto con las actividades de LLM representa el patrón más interesante de los recientes desarrollos. Si tu sistema multiagente funciona durante largos períodos de tiempo (horas, días), es resistente a las fallas de los trabajadores y cuenta con pasos en los que interviene un humano, Temporal gestiona las primitivas de flujo de trabajo de manera más eficaz que los frameworks específicos para agentes.

## Mi experiencia

> *Empiezo con un único agente. Añado otros si hay tareas independientes que pueden ejecutarse en paralelo con un ahorro de tiempo apreciable, si los especialistas necesitan herramientas demasiado distintas para compartir un contexto o si conviene que otro agente revise el trabajo. En los demás casos suelen bastar algunas herramientas adicionales o una cadena de instrucciones. Cuando hacen falta varios agentes, suelo usar LangGraph en producción y CrewAI para los prototipos. Para mí, un buen diseño es el que cumple el objetivo con la menor complejidad posible.*
>
> *— Yoann*

## Para seguir leyendo

- [Patrones de arquitectura para agentes de IA](/es/concepts/agentic-ai-architecture-patterns)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)
- [Presupuestos de coste y latencia para la IA](/es/concepts/cost-latency-budgeting)
- [¿Qué es un agente de IA?](/es/concepts/what-is-an-agent-really)

## Referencias

- Documentación de LangGraph para múltiples agentes
- Biblioteca de patrones de AutoGen
- Serie de artículos del blog sobre flujos de trabajo de IA temporal
