---
title: "Una capa semántica para la IA"
slug: "ai-ready-semantic-layer"
client: "Cuatro sistemas de IA consultan un catálogo común de 47 métricas cuyas definiciones validaron Finanzas y las áreas de negocio."
sector: "Empresa mediana"
yearStart: 2024
yearEnd: 2024
metrics:
  - {"value": "0", "label": "discrepancias de definición en producción"}
  - {"value": "47", "label": "métricas unificadas"}
  - {"value": "4", "label": "sistemas de IA conectados"}
relatedConcepts:
  - "semantic-layer"
  - "executive-metric-design"
  - "data-contracts"
  - "tool-use-function-calling"
---

## El problema

Durante tres semanas, el asistente interno de IA fue todo un éxito. Hasta que el director financiero vio que la tasa de bajas que daba el asistente no coincidía con la presentada al consejo. El asistente había elegido una interpretación razonable de una pregunta ambigua. Había encontrado tres definiciones de la tasa de bajas en cuatro tablas.

La primera reacción fue retocar las instrucciones. Pero ¿cómo pedirle al modelo que aplicara una definición que la empresa nunca había concretado?

## La arquitectura

Diseñamos una capa semántica para que las máquinas pudieran consultarla directamente y los equipos también pudieran utilizarla.

Unificamos 47 métricas. Cada una tiene nombre, responsable, definición en código con control de versiones, nivel de detalle y filtros explícitos. Añadimos un **contrato legible por las máquinas** que especifica cuándo se aplica la métrica, qué dimensiones admite y cómo se usa, con ejemplos correctos e incorrectos. Los modelos de lenguaje consultan la capa a través de herramientas. El modelo elige *qué métrica usar*. El contrato fija *qué significa*.

Cuatro sistemas dejaron de acceder directamente a las tablas y empezaron a consultar la capa semántica. Eran el asistente de informes, dos copilotos internos y un generador de resúmenes periódicos. Cada cambio activa una batería de varios cientos de preguntas sobre las métricas. Comparamos las respuestas con las definiciones aprobadas para detectar regresiones.

## Cómo se organiza el trabajo

Cada área pasó a responder de sus métricas. Finanzas, por ejemplo, se hizo cargo de los indicadores financieros. Al revisar un cambio, el área responsable ve las diferencias respecto a la definición anterior y la lista de paneles y herramientas de IA afectados. Gestionamos la capa como una API y aplicamos las reglas del versionado semántico.

## Los resultados

Desde el lanzamiento no se ha registrado ninguna discrepancia en la definición de los indicadores en producción. Los modelos siguen siendo los mismos. Lo que eliminamos fue la posibilidad de que eligieran otra fórmula.

El uso del asistente se recuperó en el trimestre posterior al relanzamiento. Recuperar la confianza perdida por una sola tasa de bajas equivocada llevó más tiempo. La capa también pasó a ser la guía de incorporación de los nuevos analistas. Era el único lugar donde las definiciones escritas coincidían exactamente con los cálculos.

## Qué haría de otra manera

Organizaría los talleres de definición antes de escribir la primera línea de código y reservaría el doble de tiempo para ellos. El trabajo de fondo fue conseguir que Finanzas, Ventas y Producto se pusieran de acuerdo en 47 definiciones. La capa semántica recoge ese acuerdo. También controlaría las versiones de las descripciones en lenguaje natural con el mismo rigor que las del SQL. Una frase ambigua puede confundir al modelo tanto como una fórmula errónea.

## Conceptos relacionados

- [La capa semántica](/es/concepts/semantic-layer)
- [Diseño de métricas para la dirección](/es/concepts/executive-metric-design)
- [Contratos de datos](/es/concepts/data-contracts)
- [Uso de herramientas y llamadas a funciones](/es/concepts/tool-use-function-calling)
