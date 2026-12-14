---
title: "Detección de anomalías y previsión"
slug: "anomaly-detection-forecasting"
cluster: "bi-analytics"
depth: "intermediate"
definition: "La previsión estima lo que podría ocurrir. La detección de anomalías identifica los valores que se apartan del comportamiento esperado."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La detección de anomalías identifica movimientos en las métricas que se salen de lo esperado: una caída repentina en las conversiones, un aumento brusco en los tickets de soporte o una línea plana donde debería haber crecimiento. La previsión, por su parte, permite estimar dónde es probable que se sitúe una métrica basándose en patrones históricos, factores estacionales y variables conocidas.

Ambas son disciplinas estadísticas consolidadas (ARIMA, Prophet, suavizado exponencial, bosques de aislamiento, enfoques de aprendizaje profundo) y cada vez más se integran en las plataformas de BI y de observabilidad.

El verdadero desafío rara vez radica en el modelo en sí. Se trata de la calibración: detectar cambios reales sin abrumar al equipo con falsos positivos, y generar pronósticos lo suficientemente fiables como para planificar a partir de ellos, sin ser excesivamente precisos hasta el punto de engañar.

## Por qué importa

Tres problemas reales que resuelven estas técnicas.

**Detectando lo inesperado.** Una caída del 2 % en las tasas de conversión que dura tres días puede representar un coste de seis cifras si no se detecta a tiempo. La detección de anomalías en las métricas adecuadas permite identificarlo ya el lunes por la mañana, y no solo durante la revisión de fin de mes.

**Mejorando las previsiones.** Las previsiones trimestrales generadas con hojas de cálculo suelen basarse en el último trimestre más un factor de optimismo. Las previsiones potenciadas por IA, en cambio, fundamentan la proyección en la estacionalidad y las tendencias, incluyendo intervalos de confianza explícitos.

**Operacionalizando la vigilancia.** Cada métrica que supervisas es una métrica que proteges. La detección automática permite escalar la “vigilancia” más allá de lo que un equipo puede hacer manualmente, especialmente cuando se trata de docenas o cientos de métricas a nivel de segmento.

El riesgo está en los falsos positivos. Si un sistema lanza tres avisos por semana y solo acierta dos veces al mes, el equipo deja de hacerle caso. En un trimestre, las alertas se silencian y el sistema pierde toda utilidad.

## Cómo funciona

Métodos de detección de anomalías, en orden aproximado de complejidad:

**Basado en umbrales.** Reglas estáticas: “se emite una alerta si los ingresos diarios bajan por debajo de $X”. Son económicas, frágiles y útiles para casos simples.

**Líneas de referencia estadísticas.** Z-score en comparación con la media móvil, rangos de percentil y umbrales ajustados estacionalmente. Son ideales para métricas estables con una seasonality predecible.

**Descomposición de series temporales.** Descomponer en tendencia + estacionalidad + residual; generar alertas cuando el residual esté fuera de la varianza esperada. Prophet, STL.

**Basado en ML.** Bosques de aislamiento, autoencóderes, aprendizaje profundo. Muy eficaces para el monitoreo de alta cardinalidad; son más difíciles de explicar.

Los métodos de pronóstico siguen una progresión similar:

**Líneas de base ingenuas.** Último valor, Último valor × tasa de crecimiento. Sorprendentemente difíciles de superar a corto plazo.

**Modelos estadísticos.** ARIMA, suavizado exponencial, Prophet. Son ideales para pronósticos a medio plazo con una marcada estacionalidad.

**Modelos de ML.** XGBoost con características con retraso y aprendizaje profundo. Son útiles cuando muchos factores (campañas, clima, días festivos) influyen en la métrica.

**Modelos causales.** Series temporales estructurales bayesianas, controles sintéticos. La opción ideal cuando necesitas atribuir los cambios a intervenciones específicas.

## Comparativa de soluciones

| Herramienta | Método | Uso recomendado |
|---|---|---|
| **Anomalo** | Detección de anomalías mediante aprendizaje automático en el almacén | Supervisión de la calidad en producción |
| **Monte Carlo** | Reglas, aprendizaje automático y linaje | Observabilidad empresarial |
| **Bigeye** | Detección estadística de anomalías | Equipos de operaciones de tamaño medio |
| **Prophet (Meta, código abierto)** | Biblioteca de previsión de series temporales | Previsiones a medida en Python |
| **Pyro / NumPyro** | Previsión bayesiana | Modelado causal a medida |
| **Funciones integradas de BI** | Narraciones inteligentes de Power BI, detección de anomalías de Tableau y previsiones de Looker | Puesta en marcha a menor coste |

Para la detección de anomalías en la calidad de los datos (cuentas de filas, distribuciones, frescura): **Anomalo** o **Monte Carlo** si el presupuesto lo permite; **Elementary** + **pruebas dbt** como línea de base abierta.

Para la previsión de métricas empresariales: **Prophet** es la opción ideal en la mayoría de los casos, ya que es rápido, fácil de interpretar y funciona bien con métricas mensuales y semanales que presentan una clara estacionalidad. **XGBoost con características diferidas** es la mejor opción cuando existen muchos factores que influyen en los resultados. Para cuestiones causales de gran importancia, se puede recurrir a modelos bayesianos personalizados.

## Mi experiencia

> *Empiezo con métodos estadísticos sencillos y fáciles de explicar para unos pocos indicadores de dirección y de operaciones. Ajusto los umbrales para reducir las falsas alarmas, aunque se escape alguna desviación menor. Para las previsiones a medio plazo suelo elegir Prophet. Recurro al aprendizaje automático o a métodos bayesianos cuando la pregunta lo justifica. Si aplicamos un detector a todas las métricas del almacén, el equipo puede silenciar las alertas en menos de un mes. Prefiero reservar su atención para las señales que importan.*
>
> *— Yoann*

## Para seguir leyendo

- [Calidad y observabilidad de los datos](/es/concepts/data-quality-observability)
- [Inteligencia de decisiones](/es/concepts/decision-intelligence)
- [Diseño de métricas para la dirección](/es/concepts/executive-metric-design)

## Referencias

- Documentación de Prophet (Meta)
- Resúmenes de los productos Anomalo / Monte Carlo
- *Forecasting: Principles and Practice* — Hyndman & Athanasopoulos
