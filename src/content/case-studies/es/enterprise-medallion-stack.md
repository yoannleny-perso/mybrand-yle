---
title: "Arquitectura de medallón para un grupo internacional"
slug: "enterprise-medallion-stack"
client: "Tres regiones comparten un lakehouse con arquitectura de medallón. Su capa semántica ofrece las mismas métricas a los analistas, a los modelos predictivos y a los agentes de IA."
sector: "Grupo internacional"
yearStart: 2024
yearEnd: 2025
metrics:
  - {"value": "+13 M USD", "label": "de impacto en los ingresos"}
  - {"value": "9 meses", "label": "hasta recuperar la inversión"}
  - {"value": "0", "label": "discrepancias entre métricas"}
relatedConcepts:
  - "medallion-architecture"
  - "semantic-layer"
  - "open-table-formats"
  - "multi-region-data-architectures"
---

## El problema

Tres regiones, tres almacenes de datos y tres cifras de ingresos distintas. Los primeros veinte minutos de cada revisión trimestral se iban en cuadrar las cifras antes de poder analizarlas. Los equipos de aprendizaje automático volvían a preparar las mismas variables a partir de extractos en bruto porque no se fiaban de los datos posteriores. Los primeros pilotos con agentes de IA amenazaban con multiplicar el problema. Ante tres fuentes contradictorias, un modelo de lenguaje puede dar respuestas equivocadas con absoluta seguridad.

La empresa necesitaba una fuente común y un contrato que especificara cómo utilizar los datos.

## La arquitectura

Desplegamos un único lakehouse con arquitectura de medallón y formatos de tabla abiertos para dar servicio a las tres regiones.

**Bronce** conserva los datos originales de cada región sin modificarlos, junto con los metadatos de captura. **Plata** unifica las entidades. Las tres regiones comparten un modelo de cliente y otro de pedido. Los contratos regulan los cambios de esquema para que los procesos existentes sigan funcionando. **Oro** ofrece conjuntos de datos para el análisis, variables para los modelos predictivos y, desde el primer día, vistas que los agentes pueden consultar.

La pieza decisiva fue la **capa semántica** que colocamos sobre la capa de oro. Cada indicador de dirección tiene una única definición, un historial de versiones, un responsable y documentación sobre el origen de los datos. Los paneles de control, los cuadernos de análisis y los agentes calculan los ingresos trimestrales con la misma fórmula. Así eliminamos de raíz una fuente de discrepancias.

Elegimos qué replicar según la capa. Los datos armonizados de plata se replican en las tres regiones. Los datos en bruto de bronce se quedan en su región de origen por razones de residencia y coste. Solo usamos consultas federadas cuando lo exige la normativa.

## Cómo se organiza el trabajo

Un equipo central coordinó el proyecto con un responsable de datos por región. Cada tabla de plata tiene un responsable, un acuerdo de nivel de servicio y un procedimiento para retirarla. Para cambiar una métrica seguimos un proceso similar al de revisión de código. El área responsable compara la propuesta con las versiones anteriores y aprueba el cambio. Estas prácticas permitieron que la plataforma siguiera funcionando al entrar en su segundo año.

## Los resultados

El impacto atribuido al proyecto superó los 13 millones de dólares en ingresos, sobre todo gracias a decisiones de precios y combinación de productos que antes eran inviables por las discrepancias regionales. La inversión se recuperó en nueve meses.

Al partir de la capa de plata, los equipos pasaron de tardar semanas a tardar días en preparar las variables de los modelos. Los agentes que llegaron después, incluidos los asistentes que elaboran informes para la dirección, consultan los mismos datos de la capa de oro que los paneles de control. Esa fue la condición para autorizar su paso a producción.

## Qué haría de otra manera

Empezaría por la capa semántica en el primer mes. La dejamos para el séptimo porque la veíamos como el toque final de la arquitectura de medallón. Sin embargo, es la parte que utiliza la dirección. Durante seis meses, en vez de contar que la plataforma avanzaba, podríamos haber mostrado que las cifras por fin coincidían.

## Conceptos relacionados

- [Arquitectura de medallón](/es/concepts/medallion-architecture)
- [La capa semántica](/es/concepts/semantic-layer)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)
- [Arquitecturas de datos en varias regiones](/es/concepts/multi-region-data-architectures)
