---
tipo: iteracion
estado: publicado
---

# Próximo cohete — base modular

**Objetivo:** desarrollar el cohete para LASC y probarlo primero en DACE, la competencia de ACEMA. Después de LASC, si los resultados acompañan, el equipo evaluará participar en IREC. Ver [competencias y reglamentos](../../competencias/competencias.md).

**Meta interna:** alcanzar aproximadamente **1 a 1,5 km** de altura. No es una tolerancia de aceptación ni una exigencia tomada de un reglamento.

**Criterio de arquitectura acordado por electrónica:** empezar con una base pequeña que funcione de punta a punta. Agrupar las funciones relativamente independientes en módulos fáciles de ensamblar, intercambiar y mejorar. Así, una mejora posterior puede reemplazar un módulo sin obligar a rehacer toda la electrónica.

**Orden de trabajo:** primero, detectar el apogeo con altímetro y acelerómetro y comprobar que esa función se cumple (FR-1, FR-2 y NFR-5). El criterio de aprobación todavía está pendiente. Después se evaluarán el almacenamiento de datos y la telemetría. La división CORE/DATA, los sensores duplicados y el relevo entre ESP de la versión anterior quedan sujetos a reevaluación. Si se decide usar un filtro de Kalman, será el último paso.

Los [requisitos internos de electrónica](requisitos-electronica.md) distinguen funciones necesarias, condiciones de diseño y mejoras deseables. Las funciones todavía no definen cuántas placas habrá ni qué componente se usará.

## Módulos necesarios para la primera versión

| Módulo funcional | Qué aporta |
| --- | --- |
| [Sensado](electronica/modulos/mod-001-sensado.md) | Lecturas de altura y aceleración; informa si están disponibles. |
| [Control](electronica/modulos/mod-002-control.md) | Interpreta las lecturas e informa el estado de detección. |
| [Alimentación](electronica/modulos/mod-003-alimentacion.md) | Energía para sensado y control. |

Son tres responsabilidades, no una decisión de fabricar tres placas. La [capacidad de ensayo en tierra](requisitos-electronica.md#ensayo-en-tierra) es necesaria desde la primera versión y atraviesa los módulos.

## Organización actual de Electrónica para investigar

**Hecho de organización (sesión de trabajo del departamento):** Electrónica se dividió en cuatro responsables de investigación por módulo conceptual, para debatir propuestas. Esta división sirve para repartir la investigación; no reemplaza los tres módulos funcionales de arriba ni decide placas ni componentes.

| Responsable | Módulo conceptual | Dónde se registra |
| --- | --- | --- |
| Facu | Acelerómetro | [MOD-001 — Sensado](electronica/modulos/mod-001-sensado.md) |
| Mateo (Mate) | Altímetro (barómetro) | [MOD-001 — Sensado](electronica/modulos/mod-001-sensado.md) |
| Flor | Controlador | [MOD-002 — Control](electronica/modulos/mod-002-control.md) |
| Cuchu | Alimentación | [MOD-003 — Alimentación](electronica/modulos/mod-003-alimentacion.md) |

El altímetro y el acelerómetro siguen siendo funciones de Sensado. Control y Alimentación conservan sus notas.

## Decisiones por evaluar

**Propuesta para FR-1:** empezar con un solo método de detección de apogeo —la tendencia de altura del altímetro barométrico— y probarlo antes de sumar otros. Para una etapa posterior, el enfoque multi-método previsto **no es lógica AND** (unanimidad): una falla en un sensor vetaría el disparo y bajaría la confiabilidad. La propuesta a discutir es una **votación ponderada con umbral**: declarar el apogeo cuando se alcance una cierta cantidad de OK según pesos calibrados. El altímetro y el acelerómetro son los sensores previstos; el giroscopio es solo una posibilidad. Varios métodos no implican necesariamente varias placas ni mediciones independientes. Queda por definir cómo se verificará cada método, los pesos y el umbral. La propuesta se refiere a declarar el apogeo; la interfaz con recuperación sigue pendiente (FR-3). El detalle está en [propuestas de apogeo](propuestas-apogeo.md).

**Propuesta de trabajo de Electrónica:** armar, validar y testear el circuito en la mesa, y trabajar el montaje mecánico en paralelo. El diseño final de la PCB queda para cuando otros departamentos congelen las medidas (`NFR-4`) y la interfaz con Recuperación (`FR-3`). Ver [requisitos internos](requisitos-electronica.md).

**Antecedente:** [primer lanzamiento](../primer-lanzamiento.md). La hipótesis de la falla de ese vuelo sigue pendiente de confirmación formal.

**Puertos estáticos (propuesta):** el barómetro necesita venteo hacia el exterior. Ver [puertos estáticos](puertos-estaticos.md). Las medidas finales dependen de `NFR-4`.

**Presentación para la reunión de Electrónica:** [selección y uso del altímetro](../../presentaciones/altimetro-seleccion-uso.md).

**Próxima reunión de electrónica:** [comparar las propuestas y elegir el primer método de detección de apogeo](propuestas-apogeo.md); en la misma línea, revisar la [selección y el uso del altímetro](../../presentaciones/altimetro-seleccion-uso.md).
