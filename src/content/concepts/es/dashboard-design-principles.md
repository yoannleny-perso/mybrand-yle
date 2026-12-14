---
title: "Principios de diseño de paneles de control"
slug: "dashboard-design-principles"
cluster: "bi-analytics"
depth: "core"
definition: "Un panel útil muestra el resultado, la comparación que le da sentido y el detalle necesario para actuar."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

El diseño de panel de control es la disciplina que permite transmitir una historia basada en datos de manera que ayude a tomar decisiones. Incluye la selección de métricas, la jerarquía de la disposición, la elección del tipo de gráfico, el uso de colores y la moderación en la presentación de la información.

También es allí donde la mayoría de los equipos de datos invierten insuficientemente. Los esfuerzos de ingeniería se destinan al flujo de datos, al modelado y a la semántica. El panel de control se arma al final, con ocho gráficos en la pantalla, tres de ellos mostrando los mismos datos en formatos diferentes, sin una respuesta clara a la pregunta: “¿Qué debo hacer con esto?”.

El panel de control es el punto donde el trabajo del equipo de datos se conecta con el resto de la empresa. Realmente vale la pena invertir en él.

## Por qué importa

Un panel de control que nadie abre no tiene ningún valor, independientemente de la calidad del flujo de datos. Uno que sí se abre pero no se comprende es aún peor: lleva a tomar decisiones erróneas con total convicción.

Tres señales de que un panel de control está fallando: tiene más de 15 métricas en una sola pantalla, el gráfico más visible es el más bonito y no el más importante, y nadie puede explicar con claridad qué acción permite tomar. Juntos, estos tres factores describen a la mayoría de los paneles de control empresariales.

Un buen diseño de panel de control genera confianza. La confianza permite el reuso. El reuso potencia aún más el poder de influencia del equipo.

## Cómo funciona

Principios que influyen de forma acumulativa, en un orden aproximado según su impacto.

**Una pregunta por panel de control.** Cada panel de control debe responder a una pregunta específica —“¿Cómo va el ritmo de ventas este trimestre?”— y únicamente a esa pregunta. Los paneles de control que intentan responder a cinco preguntas no logran abordar bien ninguna de ellas.

**Jerarquía por tamaño y posición.** La cifra más importante se coloca en la esquina superior izquierda y es la de mayor tamaño. Las métricas auxiliares son más pequeñas. Los detalles de diagnóstico se encuentran más abajo. El propio diseño debe transmitir la prioridad antes de que el usuario lea cualquier texto.

**Limitar los tipos de gráficos.** En el 90 % de los casos me bastan las barras, las líneas y las cifras destacadas. Prescindo de los gráficos circulares, los medidores, los gráficos radiales y las vistas en 3D. Elijo siempre el formato más fácil de leer.

**Conteo deliberado de métricas.** Un panel de control con 30 métricas no es más completo; es ilegible. Cinco métricas esenciales acompañadas de uno o dos gráficos de diagnóstico son casi siempre mejores que 15 métricas compitiendo por llamar la atención.

**Parámetros de referencia claros.** Un número por sí solo no significa nada. “$2.4M” no me dice nada. “$2.4M, +12 % interanual, en camino de cumplir con los planes” sí me da una idea clara de la situación. Cada número debe tener un punto de comparación.

**Explicar qué significa el gráfico.** Una nota breve facilita la interpretación. Por ejemplo, «La migración de Acme explica el aumento de las bajas en el tercer trimestre» le da al lector la causa del cambio.

**Títulos claros.** “Revenue” es un sustantivo. “El revenue está un 6 % por debajo del plan” es un hallazgo. Utiliza los hallazgos como títulos cuando la información sea estable.

## Comparativa de soluciones

Estos principios son independientes de la herramienta, pero sus funcionalidades varían.

| Herramienta | Ventaja de diseño | Aspecto que conviene vigilar |
|---|---|---|
| **Tableau** | Gráficos de alta calidad y control detallado | Evitar el exceso de tipos de gráficos |
| **Power BI** | Tipografías de Microsoft y coherencia visual | Conviene crear un tema adaptado a la marca |
| **Looker** | Criterios comunes con LookML y plantillas reutilizables | Menos flexibilidad visual |
| **Hex** | Combina cuaderno y panel para explicar resultados | Menos adecuado para paneles corporativos permanentes |
| **Lightdash** | Integración nativa con dbt y diseños predefinidos | Funciones aún limitadas, en expansión |
| **Metabase** | Configuración inicial sencilla | Pocas opciones de personalización |

La herramienta importa menos que la disciplina. He visto panel de control de Power BI poco atractivos que ayudaron a tomar decisiones mejores que los de Tableau, muy bien diseñados, porque los de Power BI respondían a una pregunta concreta, mientras que los de Tableau intentaban hacerlo todo.

## Mi experiencia

> *Diseño cada panel con criterio editorial. Parto de una pregunta y cinco indicadores clave. El tamaño guía la mirada, cada cifra tiene una referencia y las notas explican el resultado. Uso pocos tipos de gráficos. La mejora más eficaz que he hecho fue quitar elementos. Al pasar de 30 indicadores a 8, el uso de un panel se triplicó. El otro recurso es el título. Si enuncia la conclusión, quien dirige la empresa ve primero la respuesta y puede comprobarla en el gráfico. Diseño el panel para esa forma de leer.*
>
> *— Yoann*

## Para seguir leyendo

- [Diseño de métricas para la dirección](/es/concepts/executive-metric-design)
- [Analítica de autoservicio](/es/concepts/self-service-analytics)
- [La capa semántica](/es/concepts/semantic-layer)
- [Componentes de una plataforma de inteligencia empresarial](/es/concepts/modern-bi-stack)

## Referencias

- Edward Tufte — *The Visual Display of Quantitative Information*
- Cole Nussbaumer Knaflic — *Storytelling with Data*
- Stephen Few — *Information Dashboard Design*
