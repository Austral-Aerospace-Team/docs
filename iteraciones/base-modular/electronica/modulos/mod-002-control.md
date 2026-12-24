---
tipo: modulo
categoria: Electrónica
estado: publicado
---

# MOD-002 — Control

**Responsabilidad:** recibir las lecturas de [Sensado](mod-001-sensado.md) e informar el estado de la detección de apogeo. Responde a [FR-1](../../requisitos-electronica.md).

| Componente abstracto | Para qué se necesita |
| --- | --- |
| Unidad de procesamiento | Lee los datos disponibles y comunica el resultado para que pueda observarse en la mesa. |
| Método de detección (software) | Interpreta las lecturas. Se puede evaluar o reemplazar el método sin cambiar la responsabilidad del módulo. |

## Investigación actual

**Hecho de organización:** Flor es responsable de investigación del controlador, para debatir propuestas. No implica un microcontrolador ya elegido.

**Propuesta de arquitectura del canal barométrico:** una máquina de estados `PAD` → `BOOST / LOCKOUT` → `COAST` → `APOGEE`, con un respaldo independiente en OR. El detalle, la asimetría del timing y los dos niveles de respaldo están en [propuestas de apogeo](../../propuestas-apogeo.md). Esa arquitectura es una propuesta para discutir; no es una decisión vigente.

**Pendientes:** [elegir un primer método](../../propuestas-apogeo.md) y acordar qué aviso produce y cómo se observa su instante en tierra. El alcance termina al informar el evento: la interfaz con el equipo de recuperación queda pendiente según FR-3. Flor sigue la investigación del controlador.
