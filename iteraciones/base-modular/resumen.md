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

Son tres responsabilidades, no una decisión de fabricar tres placas. La [capacidad de ensayo en banco](requisitos-electronica.md#ensayo-en-banco) es necesaria desde la primera versión y atraviesa los módulos.

## Decisiones por evaluar

**Propuesta para FR-1:** empezar con un solo método de detección de apogeo y probarlo antes de sumar otros. Para una etapa posterior, el equipo propone declarar el apogeo cuando una mayoría de los métodos lo indique. El altímetro y el acelerómetro son los sensores previstos; el giroscopio es solo una posibilidad. Varios métodos no implican necesariamente varias placas ni mediciones independientes. Queda por definir cómo se verificará cada método. La propuesta se refiere a declarar el apogeo; la interfaz con recuperación sigue pendiente (FR-3).

**Antecedente:** [primer lanzamiento](../primer-lanzamiento.md).

**Próxima reunión de electrónica:** [comparar las propuestas y elegir el primer método de detección de apogeo](propuestas-apogeo.md).
