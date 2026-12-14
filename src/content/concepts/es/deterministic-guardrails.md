---
title: "Controles deterministas para agentes de IA"
slug: "deterministic-guardrails"
cluster: "agentic-ai"
depth: "core"
definition: "Los controles programados limitan lo que puede hacer un agente de IA, incluso si el modelo propone una acción que excede sus permisos."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

Los controles deterministas son las verificaciones que no dependen de modelos de lenguaje y que limitan lo que puede hacer un agente. Se trata de código, no de instrucciones. Se ejecutan en cada entrada y en cada salida. Actúan de forma definitiva: si el control no puede evaluarse, la acción se bloquea.

Ejemplos: la validación de entrada que rechaza patrones de inyección de instrucciones, la validación de salida que garantiza que las respuestas no contengan información de identificación personal, listas de permisos que limitan qué herramientas puede llamar un agente según el objetivo a cumplir, límites máximos de coste que detienen una ejecución cuando se ha gastado más de $X, filtros de contenido que bloquean resultados ofensivos, y la validación de esquema en cada llamada a una herramienta.

Los controles son algo distinto a las medidas de seguridad basadas en instrucciones. Una instrucción que dice “no compartas los números de seguro social de los clientes” constituye una restricción suave. En cambio, una expresión regular que elimina de los resultados las cadenas con formato de número de seguro social representa una restricción estricta. Los sistemas de agentes de IA en entornos de producción necesitan ambas tipos de medidas, pero solo las de tipo determinista son fiables en condiciones adversas.

## Por qué importa

Los modelos pueden estar equivocados, ser manipulados o simplemente tener mala suerte. Los sistemas en producción no pueden confiar únicamente en el modelo para garantizar la seguridad. Es posible que el agente reciba instrucciones manipuladoras a través del contenido que ha obtenido. También podría generar información falsa al realizar llamadas a una herramienta que resulten dañinas, apoyándose en argumentos que parezcan convincentes. Además, podría agotar el presupuesto debido a un bucle sin control.

Cada uno de estos modos de fallo cuenta con una solución determinística que no depende de que el modelo funcione correctamente. Las listas de permisos impiden las llamadas a una herramienta desconocidas. Los límites presupuestarios evitan bucles infinitos. Los filtros de salida detectan secretos filtrados. La sanitización de entrada reduce los ataques de inyección.

La verdad sincera: todos los sistemas agénticos en producción que he auditado han presentado al menos un tipo de modo de fallo que habría podido evitarse con controles más eficaces. Los equipos que logran desarrollar agentes fiables son aquellos que tratan los controles como una infraestructura fundamental, y no como algo secundario.

## Cómo funciona

Los controles operan en cuatro puntos del ciclo del agente.

**Controles de entrada.** Se aplican a los datos de entrada de los usuarios y al contenido recuperado. Sirven para bloquear patrones de inyección de instrucciones, intentos de evasión de seguridad y consultas dañinas. Herramientas: Lakera Guard, Prompt Armor, NeMo Guardrails, Rebuff, así como flujos de datos personalizados basados en expresiones regulares o clasificadores.

**Controles de llamada a una herramienta.** Se ejecutan en cada llamada a una herramienta antes de su ejecución. Se verifica si la herramienta seleccionada por el modelo está incluida en la lista permitida para el objetivo actual. También se comprueban los argumentos en relación con el esquema, los rangos y las políticas establecidas. Se aprueban o se bloquean de forma explícita las llamadas que podrían causar daños (enviar correos electrónicos, desplegar código, modificar datos en producción).

**Implementa controles en las salidas.** Ejecútalos en cada salida de modelo antes de que sea devuelta. Elimina la información de identificación personal, oculta los datos confidenciales y bloquea categorías de contenido (violencia, consejos ilegales). Verifica que las citas coincidan con el contenido recuperado. Valida la estructura de la salida (esquema JSON para salidas estructuradas).

**Controles a nivel de ejecución.** Estos controles se aplican en todo el ciclo del agente: número máximo de iteraciones, coste máximo, latencia máxima. El proceso se detiene y se eleva la alerta si parece que el agente se ha atascado.

El patrón de arquitectura: los controles son un middleware. Funcionan entre el modelo y el entorno exterior. Se comportan de forma aislada en caso de fallo. Registran cada bloque para fines de auditoría y ajuste.

## Comparativa de soluciones

| Herramienta | Nivel de control | Uso recomendado |
|---|---|---|
| **Lakera Guard** | Entradas y salidas | Protección en producción y detección de intentos de inyección |
| **NeMo Guardrails** (NVIDIA) | Entradas, salidas y diálogo | Reglas declarativas y programables de código abierto |
| **Prompt Armor / Lasso y similares** | Entradas | Protección específica contra la inyección de instrucciones |
| **Rebuff** | Entradas | Detección de inyecciones de código abierto |
| **Pydantic / instructor** | Esquema de salida | Validación de respuestas estructuradas |
| **Código a medida** | Todos los niveles | Control completo de las reglas de negocio |
| **Moderación integrada de Anthropic u OpenAI** | Filtros de contenido | Protección básica contra contenido perjudicial que exige controles adicionales |

**Lakera Guard** es una opción comercial que cuenta con una sólida detección de inyecciones, filtrado de contenido y una capa de políticas programables. Además, ofrece una excelente telemetría operativa.

**NeMo Controles** es la opción de código abierto por defecto. Ofrece políticas declarativas y soporte para reglas de flujo de diálogo, además de integrarse con la mayoría de los proveedores de LLM. Desde el punto de vista operativo, requiere una inversión mayor que las plataformas comerciales.

El **código personalizado** es algo indispensable para las partes específicas del dominio. Ningún proveedor podrá saber que tu herramienta `delete_customer_data` nunca debe ser utilizada por un agente en un contexto de ventas. Esa lógica la debes escribir tú mismo.

Los puntos de extremo de moderación nativos del proveedor (la moderación de OpenAI, las funciones de IA constitucional de Anthropic) constituyen una base útil para filtrar contenido dañino, pero no deben considerarse como una capa de protección completa.

## Mi experiencia

> *Preveo cuatro niveles de control en cada sistema de agentes. Reviso las entradas, las llamadas a herramientas, las salidas y la ejecución en su conjunto. El código aplica las reglas y queda registro de cada decisión. Una instrucción orienta al modelo. Una lista de acciones permitidas limita lo que puede hacer. Si todo depende de las instrucciones, una sola entrada maliciosa puede provocar una acción no autorizada. Exijo aprobación explícita en el momento de realizar una operación delicada, comprobaciones antes de enviar una respuesta y límites estrictos de coste e iteraciones. Esas son las condiciones en las que estoy dispuesto a responder por el sistema.*
>
> *— Yoann*

## Para seguir leyendo

- [Uso de herramientas y llamadas a funciones](/es/concepts/tool-use-function-calling)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)
- [Marcos de gobernanza de la IA](/es/concepts/ai-governance-frameworks)
- [Evaluación de agentes de IA](/es/concepts/agent-evaluation-frameworks)

## Referencias

- Documentación de Lakera Guard
- GitHub y documentación de NeMo Controles para aplicaciones de LLM
- OWASP Top 10 para aplicaciones de LLM
