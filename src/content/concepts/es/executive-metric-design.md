---
title: "Diseño de métricas para la dirección"
slug: "executive-metric-design"
cluster: "bi-analytics"
depth: "intermediate"
definition: "Una métrica para la dirección debe tener una definición precisa, un responsable y una decisión en la que pueda influir."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

Las métricas ejecutivas son ese pequeño conjunto de cifras que el CEO, el CFO, la junta directiva y el comité operativo utilizan para gestionar el negocio. Son diferentes de las métricas operativas que los gestores de producto y los líderes de equipo emplean a diario.

Las métricas ejecutivas comparten tres características: se relacionan directamente con un objetivo estratégico, son lo suficientemente estables como para ser monitoreadas a lo largo del tiempo y tienen una definición clara y sin ambigüedades. Un KPI que signifique tres cosas diferentes para tres vicepresidentes distintos no es una métrica ejecutiva; es, más bien, un tema para discutir en las reuniones.

El diseño de métricas ejecutivas consiste en seleccionar, definir y poner en práctica este conjunto de indicadores. Se trata de una de las acciones más impactantes que puede llevar a cabo un líder senior en el área de datos.

## Por qué importa

La mayoría de los debates a nivel directivo sobre datos no giran en torno a las cifras, sino a su definición. “Ingresos” puede referirse a los registrados, a los facturados, a los reconocidos o a los netos de reembolsos. “Cliente activo” puede significar aquel que ha iniciado sesión, que ha realizado transacciones o que paga. Cuando la definición es ambigua, cada reunión comienza con procesos de conciliación en lugar de tomar decisiones.

Un conjunto de métricas ejecutivas bien diseñado elimina este problema. Cada ejecutivo ve los mismos números. Cada panel de control muestra la misma definición. Cada revisión trimestral parte de la misma línea de referencia. La conversación pasa de “¿qué significa esto?” a “¿qué deberíamos hacer?”.

Aquí es también donde el liderazgo en datos gana credibilidad ante la alta dirección. Un líder de datos que asiste a una reunión del consejo con cifras cuestionables recibe menos invitaciones a dichas reuniones. En cambio, aquel que presenta métricas claras, bien fundamentadas y comparables vuelve a ser invitado.

## Cómo funciona

La estructura que uso es, más o menos, en este orden.

**Asocia las métricas a los objetivos.** Cada métrica de nivel ejecutivo debe servir para respaldar un objetivo estratégico concreto. Si una métrica no cumple con esto, se trata de una métrica operativa y no ejecutiva; entonces, debes eliminarla del conjunto de métricas de nivel ejecutivo.

**Define cada métrica en un único párrafo.** Utiliza un lenguaje sencillo y comprensible. Indica de forma clara qué elementos se incluyen y cuáles se excluyen. Menciona la frecuencia de actualización, la fuente de información fiable, el responsable de su gestión y que dicha métrica está versionada en el catálogo.

**Desarrolla el cálculo en la capa semántica.** Una sola vez. Se utilizará en todas partes: ni en hojas de cálculo, ni en fórmulas de PowerPoint, ni en la lógica local de herramientas de BI. La capa semántica es la fuente de verdad para dicho cálculo.

**Limita el conjunto de métricas clave.** De cinco a diez métricas para toda la empresa. De tres a cinco por unidad de negocio. Un cuadro de mando con 40 métricas no aporta más información; resulta imposible de leer.

**Asocia cada métrica con un punto de referencia.** Puede ser el período anterior o el grupo de competidores. Un número sin punto de referencia no sirve de nada.

**Define el proceso de gestión de cambios.** Las métricas cambian: se añaden nuevas y las antiguas quedan obsoletas. Es necesario contar con un proceso claro: revisión trimestral, propuesta formal y aprobación específica. De lo contrario, el conjunto de métricas se desvía.

## Comparativa de soluciones

Las herramientas que lo permiten son productos de capa semántica y de catálogo.

| Herramienta | Función |
|---|---|
| **Cube / dbt Semantic Layer** | Fuente de cálculo fiable y precisa |
| **Atlan / Unity Catalog** | Catálogo de métricas que incluye definiciones y responsables |
| **Looker (LookML)** | Solución que combina aspectos semánticos y de gobernanza para organizaciones que utilizan Looker |
| **Modelos semánticos de Power BI** | Equivalente para entornos centrados en Microsoft |

Para las organizaciones que no cuentan con una capa semántica, la solución práctica alternativa es utilizar una capa de proyectos dbt bien estructurada (`marts/finance/`, `marts/exec/`), con un modelo dedicado a cada métrica ejecutiva. Dicha capa está a cargo del equipo de ingeniería analítica y se expone a las herramientas de BI como fuente de verdad única. Aunque no es la opción más elegante, sí resulta funcional.

## Mi experiencia

> *Elegir los indicadores de dirección es una de las tareas más políticas de mi trabajo. Cada equipo tiene motivos para preferir la definición que mejor le deja. Preparo una propuesta escrita con un párrafo por indicador, su responsable, la fuente de referencia y la frecuencia de actualización. Pido la aprobación expresa de la dirección general, Finanzas y cada responsable de negocio. Después publico el conjunto en el catálogo. Más de una vez he encontrado más de 60 métricas repartidas en presentaciones, cuatro versiones de los ingresos recurrentes anuales y ningún responsable. Un trimestre de trabajo puede ahorrar años de discusiones en el consejo.*
>
> *— Yoann*

## Para seguir leyendo

- [Principios de diseño de paneles de control](/es/concepts/dashboard-design-principles)
- [La capa semántica](/es/concepts/semantic-layer)
- [Inteligencia de decisiones](/es/concepts/decision-intelligence)
- [Los datos como producto](/es/concepts/data-as-a-product)

## Referencias

- Andy Grove — *High Output Management*
- John Doerr — *Measure What Matters*
