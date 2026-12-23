---
tipo: modulo
categoria: Electrónica
estado: publicado
---

# MOD-001 — Sensado

**Responsabilidad:** entregar a [Control](mod-002-control.md) las lecturas de los sensores e indicar cuándo una lectura no está disponible. Responde a [FR-2](../../requisitos-electronica.md).

| Componente abstracto | Para qué se necesita |
| --- | --- |
| Altímetro | Aporta la lectura de altura que usa la [propuesta A: tendencia de altura](../../propuestas-apogeo.md). En esta iteración se investiga como altímetro barométrico. |
| Acelerómetro | Aporta la lectura de aceleración prevista en FR-2. Puede observarse en tierra aunque el primer método de detección use solo altura. |

## Investigación actual

**Hecho de organización:** para debatir propuestas, Electrónica asignó la investigación de estas funciones así:

- **Mateo (Mate):** altímetro (barómetro).
- **Facu:** acelerómetro.

Siguen siendo dos funciones del mismo módulo de Sensado. No implica dos placas ni una selección concreta.

**Propuesta de punto de partida:** usar un único sensor simple, el altímetro barométrico, antes de sumar métodos físicamente no correlacionados. Las alternativas de sensor, el uso en el cohete y lo que Electrónica propone decidir están en la [presentación del altímetro](../../../../presentaciones/altimetro-seleccion-uso.md). Todavía no hay una selección registrada: la elección de modelo concreto viene después de comparar en la mesa.

El barómetro necesita que la bahía vea la presión exterior. Los [puertos estáticos](../../puertos-estaticos.md) son un requisito físico de esa lectura; las medidas finales dependen de `NFR-4`.

**Pendiente:** acordar con Control cómo identificar cada lectura, su instante y su disponibilidad. El giroscopio queda como opción a reevaluar. Facu y Mateo siguen la investigación de cada función; falta registrar qué modelo se compara en tierra.
