---
tipo: modulo
categoria: Electrónica
estado: publicado
---

# MOD-001 — Sensado

**Responsabilidad:** entregar a [Control](mod-002-control.md) las lecturas de los sensores e indicar cuándo una lectura no está disponible. Responde a [FR-2](../../requisitos-electronica.md).

| Componente abstracto | Para qué se necesita |
| --- | --- |
| Altímetro | Aporta la lectura de altura que usa la [propuesta A: tendencia de altura](../../propuestas-apogeo.md). |
| Acelerómetro | Aporta la lectura de aceleración prevista en FR-2. Puede observarse en banco aunque el primer método de detección use solo altura. |

**Pendiente:** acordar con Control cómo identificar cada lectura, su instante y su disponibilidad. La elección de modelos concretos viene después. El giroscopio queda como opción a reevaluar.
