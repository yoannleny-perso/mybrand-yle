---
title: "Uso de herramientas y llamadas a funciones"
slug: "tool-use-function-calling"
cluster: "agentic-ai"
depth: "core"
definition: "Un modelo puede solicitar una llamada a una función con parámetros estructurados. La aplicación decide si la ejecuta y devuelve el resultado."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

El uso de herramientas es el mecanismo mediante el cual un LLM emite una llamada estructurada a una función externa. En lugar de devolver texto libre, el modelo devuelve un objeto JSON que indica el nombre de la herramienta y sus argumentos. El entorno de ejecución procesa la herramienta y devuelve el resultado. A continuación, el modelo continúa trabajando con ese resultado en el contexto actual.

Esto es lo que convierte a un generador de texto en algo capaz de actuar. Sin herramientas, un LLM solo puede describir qué haría. Con herramientas, puede hacerlo realmente: consultar un almacén de datos, llamar a una API, escribir un archivo o enviar un mensaje.

Los principales proveedores de modelos han adoptado patrones similares. OpenAI los denomina funciones y, actualmente, también herramientas. Anthropic los llama simplemente herramientas. Google, por su parte, los considera funciones o extensiones. Mecánicamente, son todos iguales: un esquema estructurado que describe cada herramienta, el modelo decide cuándo y cómo llamarlas, el entorno de ejecución lleva a cabo la acción y, finalmente, se devuelve el resultado.

## Por qué importa

El uso de herramientas constituye la base fundamental de los sistemas de agentes de IA. Cada patrón arquitectónico —de agente único, de orquestador y trabajadores, o de máquina de estados gráfica— es, en última instancia, una combinación de llamadas a una herramienta y pasos de razonamiento. La calidad de las herramientas determina las capacidades máximas del agente.

Esto significa que el diseño de herramientas es la habilidad más subestimada en la ingeniería agéntico. La mayoría de los fallos de los agentes que diagnostico se deben a herramientas inadecuadas, y no a modelos defectuosos. Herramientas que hacen demasiado, descripciones vagas de las mismas y resultados excesivamente detallados: cada uno de estos factores empeora el rendimiento del agente más que el simple reemplazo de un modelo.

Por otro lado: un conjunto reducido de herramientas bien diseñadas puede convertir a un modelo mediocre en un agente capaz. Invertir en la calidad de las herramientas rinde frutos en cada actualización de modelo, en cada migración de framework y en cada cambio arquitectónico.

## Cómo funciona

Cada herramienta consta de tres elementos: un nombre, una descripción y un esquema JSON para los argumentos. El modelo recibe todas las herramientas disponibles como parte de su contexto. Cuando decide llamar a una de ellas, emite una solicitud estructurada. El entorno de ejecución la valida contra el esquema, la ejecuta y devuelve el resultado.

Los patrones que diferencian las buenas herramientas de las malas:

**Responsabilidad única.** Una herramienta se encarga de una sola tarea. `query_warehouse` ejecuta una consulta SQL, mientras que `format_results_for_user` se encarga de mostrar los resultados. No existen herramientas que hagan ambas cosas. Los modelos razonan mejor con herramientas que tienen un alcance limitado.

**Autodescriptivo.** La descripción de la herramienta es la única guía que tiene el modelo para saber cuándo utilizarla. Las descripciones vagas (“obtener datos”) no funcionan. Las descripciones específicas (“consultar el almacén de datos de producción con SQL de análisis de solo lectura; devuelve hasta 1000 filas”) sí son efectivas.

**Entradas restringidas.** Utiliza enums, rangos y campos obligatorios de forma proactiva. Las cadenas de texto sin formato concreto invitan al modelo a generar argumentos plausibles, pero erróneos. Las entradas con control estricto de tipos eliminan por completo ciertas categorías de errores.

**Salidas compactas.** Las salidas de las herramientas se incorporan al contexto del modelo y consumen tokens durante el resto del proceso. Una herramienta que devuelve 50K tokens en formato JSON cuando 500 serían suficientes representa una carga adicional para cada decisión posterior. Trunca, resume o pagina los resultados a nivel de la herramienta.

**Idempotentes y seguros por defecto.** Las herramientas que modifican el estado deben ser explícitas y estar sujetas a restricciones. Las herramientas de solo lectura deben seguir siéndolo. Las herramientas peligrosas (enviar correo electrónico, crear ticket, desplegar código) requieren pasos de autorización explícitos dentro del ciclo del agente, y no solo en la implementación de la herramienta.

## Comparativa de soluciones

| Proveedor | Formato de la herramienta | Destacado |
|---|---|---|
| **Anthropic (Claude)** | Parámetro `tools`, esquema JSON | Razonamiento sólido en el uso de herramientas; llamadas paralelas a múltiples herramientas; soporte nativo para MCP |
| **OpenAI** | `tools` (sustituye a `functions` obsoleto); esquema JSON | Maduro, ampliamente adoptado, con excelente soporte para transmisión en tiempo real |
| **Google (Gemini)** | Declaraciones de funciones | Pruebe llamadas de múltiples pasos con sus propios ejemplos |
| **Modelos de código abierto (Llama, Qwen, Mistral)** | Específico del proveedor o basado en plantillas | La calidad varía; el trabajo de agencia serio sigue prefiriendo a los modelos de vanguardia |
| **MCP (Model Context Protocol)** | Protocolo estándar para servidores de herramientas | Estándar en crecimiento para definiciones de herramientas portátiles entre modelos y frameworks |

Por lo general, inicio con **Claude** para flujos de trabajo que involucran varias herramientas. Para compararlo con GPT o Gemini, ejecuto las mismas solicitudes en cada modelo y reviso la selección de herramientas, la validez de los argumentos y la cantidad de llamadas innecesarias.

**MCP** representa el avance más importante en la estandarización de herramientas. Al definir las herramientas como servidores MCP, se logra que sean portables entre Claude, y cada vez más también entre otros clientes y frameworks. Las nuevas implementaciones de herramientas deberían usar por defecto el formato MCP, a menos que haya una razón específica para no hacerlo.

## Mi experiencia

> *Dedico más tiempo al diseño de herramientas que a cualquier otra parte del agente. Cada herramienta debe tener una sola función, una descripción con ejemplos, entradas restringidas, una salida breve y una clasificación de riesgo que distinga lectura, escritura y acciones sensibles. Las trato como productos de la plataforma, con responsable, pruebas, versiones y un proceso de retirada. Empiezo con unas pocas herramientas bien diseñadas, compruebo que el agente sepa utilizarlas y amplío el conjunto poco a poco. Si le ofrecemos cincuenta desde el primer día y se equivoca la mitad de las veces, conviene revisar el diseño antes de culpar al modelo.*
>
> *— Yoann*

## Para seguir leyendo

- [¿Qué es un agente de IA?](/es/concepts/what-is-an-agent-really)
- [El protocolo MCP (Model Context Protocol)](/es/concepts/mcp-model-context-protocol)
- [Patrones de arquitectura para agentes de IA](/es/concepts/agentic-ai-architecture-patterns)
- [Controles deterministas para agentes de IA](/es/concepts/deterministic-guardrails)

## Referencias

- Anthropic: documentación de uso de la herramienta
- OpenAI: guía para llamar a las funciones
- Especificación MCP
