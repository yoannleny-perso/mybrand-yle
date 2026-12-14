---
title: "Optimización de costes de las plataformas de datos"
slug: "cost-optimization"
cluster: "data-engineering"
depth: "core"
definition: "Para reducir costes, empieza por localizar tareas repetidas, capacidad de cálculo ociosa y datos almacenados que nadie utiliza."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La optimización del coste es lo que diferencia una plataforma de datos sostenible de un slide ejecutivo que indica un “aumento del coste de datos del 80 % interanual”. No se trata de eliminar funcionalidades ni de ejecutar menos consultas. Se trata de lograr los mismos resultados con un coste significativamente menor, mediante una planificación cuidadosa del flujo de datos, la estructura del almacenamiento, la selección de recursos de cómputo y las buenas prácticas operativas.

La economía unitaria de cada almacén de datos moderno es sencilla: se paga por el almacenamiento (barato), por los recursos de cómputo (caros) y por la movilización de datos (que varía). La mayoría de los equipos gastan en exceso en recursos de cómputo porque sus flujos de datos son ineficientes, sus representaciones de datos son incorrectas y sus paneles de control se actualizan con mayor frecuencia de la que alguien los consulta.

## Por qué importa

Solo un trimestre de crecimiento no controlado puede duplicar la factura de Snowflake o Databricks. Con dos trimestres, el director financiero comienza a hacer preguntas a las que el equipo de datos no sabe responder. Y tras tres trimestres, la propia plataforma pasa a formar parte de la lista de objetivos para reducir costos.

Esto no es un problema del futuro. En las organizaciones con las que he trabajado, entre el 30 y el 50 % de los gastos en el almacén de datos pueden recuperarse sin perder valor empresarial alguno. Los ahorros provienen de unos pocos patrones recurrentes, y no de una rearquitectura drástica.

La optimización del coste también sirve para fortalecer la credibilidad. Un líder en gestión de datos que sabe explicar cómo se gastan los recursos, atribuirlos a cargas de trabajo específicas y reducirlos sin afectar negativamente a los procesos, gana el derecho a solicitar más inversión cuando realmente sea necesario.

## Cómo funciona

Los patrones que generan la mayor parte del ahorro, en un orden aproximado de impacto.

Almacenes de datos de tamaño inadecuado: Snowflake X-Large se utiliza para consultas que podrían completarse con un tamaño Small. Los clústeres de controladores de Databricks tienen un tamaño 4 veces mayor al necesario. La configuración de suspensión automática está establecida de forma demasiado permisiva. Existen herramientas en la plataforma para detectar estos problemas —el historial de consultas de Snowflake y la interfaz de cálculo de Databricks—, pero pocos equipos las utilizan.

Disciplina de materialización: vistas que deberían ser tablas, tablas que deberían ser incrementales, modelos incrementales que se reconstruyen desde cero cada noche porque la clave única es incorrecta. La mayoría de los proyectos dbt cuentan con entre el 5 y el 15 % de modelos que desperdician recursos de cómputo sin que se dé cuenta nadie.

Higiene del panel de control: actualizaciones programadas para aquellos paneles de control que nadie consulta, extracciones de tablas completas en las herramientas de BI, y ejecuciones repetidas cada 15 minutos de operaciones de unión costosas sin utilizar caché. Una revisión mensual de las 20 consultas recurrentes más costosas suele revelar dos o tres que se pueden eliminar por completo.

Estratificación del almacenamiento: en el almacén de datos que contiene datos con 18 meses de antigüedad y que nadie consulta después de 90 días, las políticas de almacenamiento en frío, el archivado de tablas y la eliminación de particiones permiten ahorrar dinero de verdad en Databricks y Snowflake.

Concurrencia e isolamiento: el análisis en producción, las consultas ad hoc de los analistas y el entrenamiento de modelos de ML se ejecutan todos en el mismo almacén de datos. Distribuir las cargas de trabajo entre almacenes de tamaño adecuado reduce los conflictos y permite que cada uno se escale de forma independiente.

## Comparativa de soluciones

Las herramientas nativas para gestionar costes han mejorado de manera significativa desde 2023.

| Plataforma | Herramientas nativas de gestión de costos | Proveedores externos destacados |
|---|---|---|
| **Snowflake** | Vistas de uso de la cuenta, monitores de recursos, historial de consultas | SELECT.dev, Bluesky, Capital One Slingshot |
| **Databricks** | Tablas del sistema (uso de facturación, historial de consultas), análisis de costes del clúster | Sync Computing, GradientFlow |
| **BigQuery** | Esquema de información, análisis del plan de consultas, Motor de BI | Por lo general, lo nativo es suficiente |
| **Nivel dbt** | Artefactos de dbt + seguimiento personalizado | Tableros de control de costes de Datafold, Y42, Coalesce.io |

**SELECT.dev** es la herramienta a la que recurro primero en Snowflake: permite identificar los patrones responsables del 80 % de los gastos recuperables con muy poca configuración. **Sync Computing** realiza una función similar para las cargas de trabajo de Databricks Spark, en particular en lo que respecta al ajuste automático de los clústeres.

Para los equipos centrados en dbt, las funciones de análisis de **coste** de **Datafold** y **Elementary** permiten atribuir los resultados a modelos específicos, que suelen ser el punto donde se toman las medidas necesarias.

## Mi experiencia

> *Encargo a una persona que revise cada mes las 20 consultas más costosas con sus respectivos responsables. Solo con esa práctica he ahorrado entre un 20 y un 30 % en cada plataforma que he dirigido. Una vez asentada la rutina, SELECT.dev o una herramienta equivalente puede amortizarse en un trimestre. Evito las campañas puntuales que recortan el gasto un 25 % para verlo volver al mismo nivel seis meses después. Alguien tiene que seguir revisando la factura.*
>
> *— Yoann*

## Para seguir leyendo

- [Componentes de una plataforma de datos moderna](/es/concepts/modern-data-stack)
- [Transformación de datos con dbt, SQLMesh o Coalesce](/es/concepts/data-transformation-with-dbt)
- [Niveles de madurez de DataOps](/es/concepts/dataops-maturity)
- [Presupuestos de coste y latencia para la IA](/es/concepts/cost-latency-budgeting)

## Referencias

- Documentación de uso de la cuenta de Snowflake
- Guía de tablas de sistema de Databricks
- Estudios de caso de SELECT.dev / Sync Computing
