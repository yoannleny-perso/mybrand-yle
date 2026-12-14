---
title: "Dimensiones de cambio lento"
slug: "slowly-changing-dimensions"
cluster: "data-architecture"
depth: "intermediate"
definition: "Una dimensión de cambio lento determina cómo afectan los cambios de cliente, producto o ubicación a los informes históricos."
readingTime: 7
lastReviewed: "2026-03-15"
---

## En qué consiste

SCD es el vocabulario de modelado utilizado para responder a una pregunta clave: *cuando cambia un atributo de una dimensión, ¿qué debe recordar el almacén de datos?* La respuesta determina si los informes históricos se mantienen correctos o se reescriben silenciosamente.

Los siete tipos canónicos:

- **Tipo 0** — nunca se modifica. El valor original es el válido.
- **Tipo 1** — se sobrescribe. Solo se mantiene el valor actual. La historia se pierde.
- **Tipo 2** — se agrega una nueva fila con fechas de entrada en vigor y de finalización. Se conserva toda la historia.
- **Tipo 3** — se agrega una columna con el valor anterior. La historia es limitada.
- **Tipo 4** — se separan los datos actuales y los históricos en tablas distintas.
- **Tipo 6** — combinación de 1, 2 y 3 (el “híbrido”).
- **Tipo 7** — se utilizan dos claves sustitutas distintas para los datos actuales y los históricos.

En la práctica, casi todas las implementaciones utilizan alguna combinación de Tipo 1 y Tipo 2.

## Por qué importa

Una mala elección del tipo de SCD puede falsear el histórico sin que nadie se dé cuenta. Supongamos que un cliente pasa de la región EMEA a APAC. Con el tipo 1, todos sus pedidos anteriores se reasignan a APAC. De repente, las ventas de EMEA del tercer trimestre caen sin motivo aparente. Los auditores lo detectarán.

La elección adecuada depende de la *pregunta de consulta*. Si siempre necesitas la información “según la realidad actual”, el Tipo 1 es perfecto. Si, en cambio, necesitas los datos “según el momento en que ocurrió el evento”, entonces necesitas el Tipo 2.

## Cómo funciona

El tipo 2 es el trabajo principal. El patrón:

```
| customer_sk | customer_id | region | valid_from   | valid_to     | is_current |
|-------------|-------------|--------|--------------|--------------|------------|
| 1           | C-100       | EMEA   | 2023-01-01   | 2024-06-30   | false      |
| 2           | C-100       | APAC   | 2024-07-01   | 9999-12-31   | true       |
```

Las tablas de hechos se unen mediante la clave sustituta (`customer_sk`), lo que significa que cada fila de hecho está vinculada al estado de la dimensión en el momento en que ocurre el evento.

## Comparativa de soluciones

| Enfoque | Instantáneas de dbt | MERGE de Delta Lake / MERGE de Snowflake | SQL personalizado |
|---|---|---|---|
| **Forma** | Característica declarativa de dbt | DML imperativo | Implementación manual |
| **Uso recomendado** | La mayoría de las arquitecturas modernas | Control directo en el motor | Casos especiales |

**Instantáneas de dbt.** Es la opción predeterminada. Gestionan el tipo 2 con unas pocas líneas de YAML. Se integran de forma óptima con el resto de dbt.

**MERGE nativo.** Cuando necesitas un control preciso del rendimiento —por ejemplo, en dimensiones muy grandes donde el enfoque por defecto de dbt es demasiado lento—, recurrir a las instrucciones MERGE nativas en Snowflake o Databricks es la opción adecuada.

## Mi experiencia

> *Elijo el tipo 2 cuando puede importar la fidelidad del histórico y el tipo 1 en los demás casos. Reservo el tipo 4 para historiales tan grandes que separarlos de la tabla actual acelera de verdad las consultas. Conocer los siete tipos ayuda a hablar del diseño. En la práctica utilizo sobre todo dos.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Esquemas en estrella, copo de nieve y constelación](/es/concepts/star-snowflake-galaxy-schemas)
- [Modelado con Data Vault](/es/concepts/data-vault-modeling)
- [Captura de cambios en los datos (CDC)](/es/concepts/cdc-change-data-capture)
