---
title: "Presupuestos de coste y latencia para la IA"
slug: "cost-latency-budgeting"
cluster: "agentic-ai"
depth: "core"
definition: "Un presupuesto de coste y latencia fija cuánto se puede gastar en cada tarea de IA y cuánto puede esperar el usuario."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

El presupuestado de coste y latencia consiste en diseñar sistemas de IA dentro de límites claros —coste por ejecución, latencia por paso y presupuesto mensual total— en lugar de crear primero el sistema y descubrir el coste posteriormente. Incluye la selección de modelos, la gestión de contexto, el caché, el procesamiento por lotes, además de las decisiones arquitectónicas que permiten que dichos límites se mantengan incluso ante un tráfico inesperado.

En los sistemas deterministas, el costo y la latencia son predecibles. En los sistemas de agentes de IA, en cambio, no lo son. Un mismo objetivo puede dar lugar a cinco o cincuenta llamadas a una herramienta, dependiendo del contexto y de las circunstancias específicas. Sin una planificación presupuestaria clara, la variación en el costo por ejecución puede llegar a ser de 100 veces, la latencia en ciertos casos puede extenderse a varios minutos, y la factura mensual puede sorprender incluso al equipo más cuidadoso.

## Por qué importa

A gran escala, el coste y la latencia pueden poner fin a un proyecto de IA. Si la mediana del tiempo de respuesta es de 8 segundos, los usuarios acabarán abandonando la función. Dentro de la empresa, un sistema de agentes cuyo coste mensual se duplica cada trimestre acabará perdiendo su financiación.

Los equipos que desarrollan sistemas de IA sostenibles consideran el coste y la latencia como limitaciones en el diseño desde el primer día, y no como elementos que se dejarán para optimizar más adelante. Las decisiones arquitectónicas tomadas temprano (elección del modelo, estrategia de contexto, diseño de caché) tienen un efecto acumulativo positivo. En cambio, las decisiones tomadas tarde son difíciles de revertir.

La versión estratégica: la economía de la IA por unidad determina qué casos de uso son viables. Un caso de uso cuyo coste es de 0,02 dólares por consulta puede implementarse ampliamente; uno cuyo coste asciende a 2,00 dólares por consulta constituye una función exclusiva para directivos. Las decisiones arquitectónicas marcan la diferencia.

## Cómo funciona

El coste se desglosa en llamadas al modelo (tokens × precio por token), llamadas a una herramienta (a veces de pago, a menudo gratuitas pero con un coste adicional por latencia), procesos de recuperación y representación vectorial (con precios por llamada o soluciones de autohospedaje), e infraestructura (almacenes vectoriales, entorno de ejecución de agentes y sistemas de observabilidad).

La latencia se descompone en el tiempo que tarda el modelo en generar el primer token (TTFT), el tiempo de generación (los tokens de salida divididos entre los tokens por segundo), la latencia de ejecución de las herramientas, la latencia de recuperación de datos y la sobrecarga de orquestación.

Comienzo con seis decisiones de diseño.

**Enrutamiento de modelos.** Elige el modelo menos costoso que supere las pruebas de calidad en cada paso. Un modelo pequeño puede clasificar las preguntas recibidas con precisión, mientras que uno más grande es capaz de manejar razonamientos complejos.

**Gestión de contextos.** Los contextos extensos son costosos y lentos. La truncación agresiva, la resumen de pasos anteriores y el uso de un estado estructurado en lugar de registros de conversación permiten reducir tanto el coste como la latencia. El agente no debe llevar los resultados de las herramientas de ayer al razonamiento de hoy.

**Caché.** El caché de prefijos de instrucción (soportado por la mayoría de las API más importantes) reduce el coste y la latencia en solicitudes que utilizan los mismos prefijos repetidamente. El caché de respuestas semánticas permite capturar consultas prácticamente idénticas. En ambos casos se trata de cambios de configuración, no de rediseños.

**Procesamiento por lotes.** En el caso de tareas que pueden esperar, compara el coste de un job de procesamiento por lotes con el coste de atender cada solicitud de inmediato. Verifica cuánto tiempo tarda el proveedor en devolver un resultado.

**Procesamiento en tiempo real.** En los sistemas orientados al usuario, lo que ellos perciben como latencia es, en realidad, el procesamiento en tiempo real de los tokens, y no el tiempo total de generación. Al diseñar sistemas pensando en este tipo de procesamiento, la velocidad percibida cambia, incluso cuando la cantidad total de tokens permanece igual.

**Límites estrictos.** Número máximo de tokens por solicitud, número máximo de iteraciones por ejecución del agente y monto máximo por ejecución. Al alcanzarse estos límites, se detiene la ejecución para evitar bucles infinitos.

## Comparativa de soluciones

Compara los modelos en las mismas tareas y verifica las tarifas actuales antes de estimar el gasto mensual.

| Nivel | Modelos | Caso de uso |
|---|---|---|
| **Razonamiento de vanguardia** | Claude Opus, GPT, Gemini Pro | Razonamiento complejo, decisiones de agente avanzadas |
| **Generalidad avanzada** | Claude Sonnet, GPT mini, Gemini Pro | La mayoría de las tareas en entornos de producción |
| **Baja latencia** | Claude Haiku, GPT nano, Gemini Flash | Enrutamiento, clasificación, extracción estructurada |
| **Pesos abiertos** | Llama, Qwen, Mistral | Uso en servidores propios, entornos regulados, con restricciones de costo |

Para determinar si el enfoque basado en enrutamiento es rentable, debes medir el coste total de una ejecución exitosa. Incluye los reintentos y las llamadas que se derivan a un modelo más potente.

Para el caso de autohospedaje, debes tener en cuenta la capacidad ociosa, así como el tiempo necesario para el mantenimiento y la ingeniería. Compara este total con el de una API gestionada, tanto en condiciones de tráfico típico como en picos de uso.

## Mi experiencia

> *Antes de escribir código, documento el coste y la latencia admisibles por ejecución y cómo los voy a respetar mediante la selección de modelos, la gestión del contexto y la caché. Desde el primer día observo la distribución de costes, el percentil 99 y las ejecuciones que se disparan. Dentro de un mismo agente, un modelo rápido puede decidir el siguiente paso. Reservo el más potente para las tareas difíciles. En una decisión de enrutamiento sencilla, la diferencia de coste es real y la mejora de calidad suele ser pequeña. De ese presupuesto depende que podamos prestar el servicio a gran escala.*
>
> *— Yoann*

## Para seguir leyendo

- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)
- [Optimización de costes de las plataformas de datos](/es/concepts/cost-optimization)
- [Evaluación de agentes de IA](/es/concepts/agent-evaluation-frameworks)
- [Orquestación de varios agentes de IA](/es/concepts/multi-agent-orchestration)

## Referencias

- Anthropic: documentación sobre el caché de instrucciones
- OpenAI: documentación de la API de procesamiento por lotes
- Páginas de precios de los proveedores
