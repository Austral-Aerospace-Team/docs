---
tipo: modulo
categoria: Electrónica
estado: publicado
---

# MOD-002 — Control

**Responsabilidad:** recibir las lecturas de [Sensado](mod-001-sensado.md) e informar el estado de la detección de apogeo. Responde a [FR-1](../../requisitos-electronica.md).

| Componente abstracto | Para qué se necesita |
| --- | --- |
| Unidad de procesamiento | Lee los datos disponibles y comunica el resultado para que pueda observarse en banco. |
| Método de detección (software) | Interpreta las lecturas. Se puede evaluar o reemplazar el método sin cambiar la responsabilidad del módulo. |

**Pendientes:** [elegir un primer método](../../propuestas-apogeo.md) y acordar qué aviso produce y cómo se observa su instante en banco. El alcance termina al informar el evento: la interfaz con el equipo de recuperación queda pendiente según FR-3.
