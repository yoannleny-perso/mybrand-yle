---
title: "La capa semántica"
slug: "semantic-layer"
cluster: "data-architecture"
depth: "intermediate"
definition: "La capa semántica centraliza las definiciones de las métricas para que paneles, analistas y agentes de IA utilicen el mismo cálculo."
readingTime: 10
lastReviewed: "2026-03-15"
---

## En qué consiste

La capa semántica es el lugar donde se define una sola vez la lógica empresarial: qué significa *ingresos*, qué significa *tasa de abandono* y qué significa *cliente activo*, para que luego sea utilizada por todas las herramientas posteriores. Se encuentra entre el almacén de datos físico o el lakehouse y los sistemas que extraen información de él: paneles de control de BI, almacenes de características de ML, soluciones de análisis integrado y, cada vez más, agentes de IA.

Cuando se implementa correctamente, la capa semántica convierte el almacén de datos en una API para la empresa. Si no se implementa adecuadamente, o si se omite por completo, cada herramienta que lo utiliza se ve obligada a redefinir las métricas en su propio lenguaje, lo que trae consecuencias predecibles.

## Por qué importa

Tres cosas fallan cuando no existe una capa semántica:

1. **Deriva de las métricas.** El mismo KPI se define de tres maneras distintas en tres herramientas diferentes. La conciliación de datos se convierte en una tarea periódica que se realiza cada trimestre.
2. **Fallas en la gobernanza.** La seguridad a nivel de fila, el enmascaramiento de columnas y las políticas de acceso deben implementarse nuevamente en cada consumidor.
3. **Alucinaciones de la IA a nivel de métricas.** Cuando los LLM y los agentes consultan directamente el almacén de datos, inventan definiciones de métricas que parecen plausibles pero no se ajustan a los objetivos empresariales.

El tercer problema es el que ha aumentado la urgencia. En un mundo donde solo existen soluciones de BI, era posible hacer frente a la deriva de las métricas editando las definiciones en una herramienta adicional. Pero en un mundo agéntico, la capa semántica se convierte en el *contrato* que impide que los agénticos proporcionen a los ejecutivos cifras erróneas de forma involuntaria.

## Cómo funciona

La capa semántica expresa tres elementos en el código:

- **Entidades y dimensiones**: el cliente, el pedido, el contrato; sus atributos y la forma en que se relacionan entre sí.
- **Métricas**: mediciones definidas como expresiones basadas en entidades, que incluyen una agregación explícita, un nivel de detalle temporal y filtros.
- **Permisos**: quién puede ver qué, a nivel de fila, columna y métrica.

Por lo general, estas definiciones se expresan en un archivo YAML o DSL, están bajo control de versiones, han sido revisadas por pares y sometidas a pruebas mediante integración continua. La capa semántica compila estas definiciones en consultas según sea necesario: así, cuando la herramienta que las utiliza solicita `monthly_recurring_revenue`, la capa devuelve una consulta SQL que respeta la definición canónica y los permisos del usuario que realiza la solicitud.

Para su uso en inteligencia artificial, la capa semántica también ofrece una capa de metadatos: descripciones en lenguaje natural, sinónimos y patrones de consulta conocidos, lo que permite a los modelos de lenguaje grande determinar qué métrica utilizar sin necesidad de crear una nueva.

### Tres patrones de despliegue

| Patrón | Ubicación de la capa | Ventajas | Desventajas |
|---|---|---|---|
| **Nativo de BI** | Dentro de la herramienta de BI (LookML, modelo semántico de Power BI) | Fácil adopción | Vinculado a la herramienta; difícil de usar para usuarios que no son de BI |
| **Sin interfaz gráfica** | Servicio independiente (Cube, dbt Semantic Layer, AtScale) | Agnóstico a herramientas y compatible con IA | Requiere más infraestructura para funcionar |
| **Nativo del almacén de datos** | Dentro del almacén de datos (Vistas semánticas de Snowflake, métricas del Unity Catalog de Databricks) | Plataforma única | Menos maduro y vinculado al proveedor |

El patrón headless está ganando terreno en 2026 gracias al consumo agéntico, pero el patrón nativo del almacén de datos se está cerrando rápidamente.

## Comparativa de soluciones

| Aspecto | LookML (Looker) | dbt Semantic Layer | Cube | AtScale | Snowflake Semantic Views |
|---|---|---|---|---|---|
| **Arquitectura** | Nativo para BI | Sin interfaz frontal sobre dbt | Sin interfaz frontal | Sin interfaz frontal | Nativo del almacén de datos |
| **Lenguaje de definición** | LookML (formato YAML propietario) | YAML en los modelos de dbt | YAML / Esquemas en JS | Compatible con XMLA | SQL + metadatos |
| **Amigable con IA/agentes** | Limitado a través de la API | Sí: Metric API + GraphQL | Muy bueno: REST + GraphQL + MCP | Muy bueno: XMLA, REST | En mejora |
| **Gobernanza** | RLS en Looker | Hereda las funcionalidades de dbt y el almacén | RLS configurable | Solución empresarial madura | Nativo de Snowflake |
| **Mejor para** | Organizaciones centradas en Looker | Organizaciones centradas en dbt | Escenarios con agentes y múltiples consumidores | Cubos de BI empresariales (sustituto de TM1) | Uso exclusivo en Snowflake, casos simples |

**LookML.** La capa semántica moderna por excelencia. Funciona de manera excelente dentro de Looker, pero con menos eficacia fuera de él. Aunque existe una API, no constituye una interfaz agéntico de primera categoría. Si ya has estandarizado tu infraestructura en Looker, lo más práctico es mantener LookML como fuente de verdad e integrar a otros consumidores a través de la API. En mis proyectos, reemplazarla rara vez ha dado buenos resultados.

**Capa semántica de dbt.** La elección natural para las organizaciones que ya utilizan dbt, que son la mayoría. Las definiciones se encuentran junto a los modelos que generan los datos, el control de versiones es automático, y el lenguaje Metric Flow se ha vuelto bastante expresivo. La optimización del rendimiento y el coste en el lado de las consultas aún está en desarrollo.

**Cube.** La implementación más limpia y sin interfaz gráfica para un consumo agéntico. Su API ofrece soporte para REST, GraphQL, SQL y MCP, lo que permite a los agentes realizar consultas a la capa con la misma precisión que lo haría una herramienta de BI. Actualmente es mi opción predilecta para crear capas semánticas orientadas a la IA desde cero.

**AtScale.** De nivel empresarial y compatible con XMLA: la solución ideal cuando la organización necesita eliminar los cubos SSAS o TM1 sin tener que volver a capacitar al personal de análisis. Potente, pero maduro.

**Vistas semánticas de Snowflake.** Los equipos que ya utilizan Snowflake pueden definir métricas y relaciones directamente en la base de datos. Prueba cómo cada herramienta de informes consulta esas definiciones antes de optar por este enfoque.

## Mi experiencia

> *Para mí, la capa semántica importa más que la elección del almacén o la herramienta de BI. Es el contrato que mantiene la coherencia de los indicadores cuando la IA empieza a consultarlos. Prefiero Cube cuando varias aplicaciones y agentes comparten los datos, dbt Semantic Layer si dbt ya es la pieza central y Snowflake Semantic Views para un equipo pequeño que trabaja exclusivamente en Snowflake.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Arquitectura de medallón](/es/concepts/medallion-architecture)
- [Contratos de datos](/es/concepts/data-contracts)
- [Componentes de una plataforma de inteligencia empresarial](/es/concepts/modern-bi-stack)

## Referencias

- *Building a Headless BI Layer* — Maxime Beauchemin
- *Documentación de la capa semántica de dbt* — getdbt.com
- *Cube documentation* — cube.dev/docs
