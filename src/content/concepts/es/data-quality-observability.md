---
title: "Calidad y observabilidad de los datos"
slug: "data-quality-observability"
cluster: "data-engineering"
depth: "core"
definition: "Las pruebas de calidad comprueban reglas conocidas. La observabilidad permite detectar cambios inesperados y rastrear su origen."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La calidad de los datos es la disciplina encargada de detectar datos defectuosos: valores nulos donde no deberían estar, duplicados, desviaciones en el esquema, distribuciones que de repente parecen incorrectas y violaciones en cuanto a su actualidad. La observabilidad representa una versión más amplia de este concepto: consiste en conocer en todo momento el estado de tu plataforma de datos, incluyendo qué flujos de datos se ejecutaron, qué resultados generaron, quién los está utilizando y si existe algo que parezca anómalo.

Estas dos prácticas han convergido. Una solución moderna de calidad de los datos incluye verificaciones programadas (esta columna nunca debe ser nula), detección de anomalías (el recuento de filas suele estar en 1M ± 5 %, mientras que hoy en día es de 200K), y linaje de datos (cuando algo falla, qué elementos dependen de él).

## Por qué importa

Los problemas de calidad de los datos casi siempre son detectados por el consumidor, y no por el productor. Un director financiero se da cuenta de que una cifra en la presentación no coincide con la que aparece en el correo enviado ayer. El coste en sí no es el problema, sino el déficit de confianza que surge a raíz de ello.

Un verdadero estrato de observabilidad cambia quién detecta los problemas y cuándo. Los productores identifican los problemas antes que los consumidores. Los flujos de datos fallan de manera evidente, no en silencio. De esta forma, el negocio cuenta con una expectativa de actualidad con la que puede planificar sus acciones.

La verdad: la mayoría de los programas de calidad de los datos fracasan no porque las herramientas sean deficientes, sino porque nadie se hace responsable de los avisos. Un muro de colores rojos en un panel de control de Monte Carlo que nadie lee es peor que no tener panel de control alguno.

## Cómo funciona

Tres capas, más o menos en orden de inversión.

Afirmaciones: reglas explícitas — la columna X es única, la columna Y nunca es nula, y la tabla Z siempre cuenta con entre 100K y 500K filas al día. dbt tests, Great Expectations, Soda y Elementary sirven para expresar esto. Son económicos, rápidos y detectan los problemas más evidentes.

Detección de anomalías: método estadístico o basado en IA para identificar cambios, como un aumento inesperado en el número de filas, tasas inusuales de valores nulos o una alteración en la distribución numérica. Herramientas como Monte Carlo, Bigeye y Anomalo se especializan en esta tarea. Permiten detectar situaciones que las afirmaciones tradicionales no pueden identificar, aunque con el coste de falsos positivos que requieren análisis adicional.

Análisis de linaje de datos e impacto: cuando una tabla de origen sufre un problema, el sistema te indica con precisión qué panel de control, modelos y consumidores finales se ven afectados. Esto permite transformar la respuesta ante incidentes de un enfoque basado en la investigación exhaustiva a uno orientado a la priorización inmediata.

La versión avanzada combina los tres elementos anteriores, con rotaciones de turno y un proceso claro de escalada de problemas. La tecnología no es el límite; el modelo operativo sí lo es.

## Comparativa de soluciones

| Herramienta | Ideal para | Puntos fuertes | Puntos débiles |
|---|---|---|---|
| **dbt tests + Elementary** | Equipos centrados en dbt, bajo costo | Es nativo de dbt; las verificaciones son gratuitas, y Elementary añade detección de anomalías | Está limitado a lo que puede ver dbt |
| **Great Expectations** | Equipos con enfoque en Python, verificaciones personalizadas | Código abierto, muy expresivo, se integra con la mayoría de herramientas | Requiere muchos recursos operativos y carece de una interfaz gráfica adecuada |
| **Soda** | Verificaciones entre fuentes distintas con configuración basada en código | Dirigido por YAML, soporta múltiples fuentes, ideal para equipos de gobernanza | La detección de anomalías no se basa tanto en inteligencia artificial |
| **Monte Carlo** | Observabilidad empresarial, amplio alcance | Detección de anomalías mediante inteligencia artificial, seguimiento de lineage y flujos de trabajo para incidentes | Precio elevado; puede generar demasiados avisos si no se ajusta adecuadamente |
| **Bigeye** | Observabilidad centrada en la detección de anomalías | Excelente capacidad de detección de anomalías y buena interfaz gráfica | Tiene un ecosistema más pequeño que Monte Carlo |
| **Anomalo** | Enfoque basado en inteligencia artificial centrado en Snowflake / Databricks | Detección sofisticada y baja tasa de falsos positivos | Está orientado principalmente a Snowflake y Databricks |

**dbt tests + Elementary** es donde inicio a cada equipo. Es gratuito, nativo y detecta el 70 % de los problemas. Si no estás en este nivel básico, ninguna herramienta de pago podrá ayudarte.

**Monte Carlo** es la opción dominante a nivel empresarial y la elección más adecuada para organizaciones que cuentan con unas 50 tablas críticas y flujos de datos que abarcan múltiples fuentes. Vale la pena invertir en él cuando el coste de un solo incidente no resuelto supera el coste anual del licenciamiento, algo que ocurre en la mayoría de las empresas con ingresos superiores a 1 mil millones de dólares.

**Anomalo** es mi elección cuando los datos se procesan en gran medida con Snowflake o Databricks y el equipo da prioridad a bajas tasas de falsos positivos sobre la amplitud de los análisis.

**Soda** es una excelente opción para organizaciones orientadas a la gobernanza que buscan afirmaciones en formato de código con soporte de primera clase para múltiples fuentes, especialmente en industrias reguladas.

## Mi experiencia

> *Empiezo con las pruebas de dbt y Elementary. Mido la antigüedad de los datos de cada tabla disponible para los usuarios, fijo un nivel de servicio para cada recurso crítico y organizo los turnos de guardia. Sobre todo, publico el nombre de quien se hará cargo de las incidencias y las correcciones de cada tabla crítica. Comprar Monte Carlo antes de repartir esas responsabilidades supone pagar más por ver las mismas alertas en rojo. Una vez organizado el trabajo, una herramienta especializada puede ahorrar mucho tiempo.*
>
> *— Yoann*

## Para seguir leyendo

- [Contratos de datos](/es/concepts/data-contracts)
- [Niveles de madurez de DataOps](/es/concepts/dataops-maturity)
- [Los datos como producto](/es/concepts/data-as-a-product)
- [Detección de anomalías y previsión](/es/concepts/anomaly-detection-forecasting)

## Referencias

- Documentación de Monte Carlo
- Open source básico
- Documentación de Great Expectations
