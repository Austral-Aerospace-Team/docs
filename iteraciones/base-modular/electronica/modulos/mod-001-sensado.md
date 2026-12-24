---
tipo: modulo
categoria: Electrónica
estado: publicado
---

# MOD-001 — Sensado

**Responsabilidad:** entregar a [Control](mod-002-control.md) las lecturas de los sensores e indicar cuándo una lectura no está disponible. Responde a [FR-2](../../requisitos-electronica.md).

| Componente abstracto | Para qué se necesita |
| --- | --- |
| Altímetro | Aporta la lectura de altura que usa la [propuesta A: tendencia de altura](../../propuestas-apogeo.md). En esta iteración es barométrico. Selección: [SEL-001 — BMP390](../selecciones/sel-001-altimetro.md). |
| Acelerómetro | Aporta la lectura de aceleración prevista en FR-2. Puede observarse en tierra aunque el primer método de detección use solo altura. Selección abierta: [SEL-002](../selecciones/sel-002-acelerometro.md). |

## Investigación actual

**Hecho de organización:** para debatir propuestas, Electrónica asignó la investigación de estas funciones así:

- **Mateo (Mate):** altímetro (barómetro).
- **Facu:** acelerómetro.

Siguen siendo dos funciones del mismo módulo de Sensado. No implica dos placas.

**Propuesta de punto de partida:** usar un único sensor simple, el altímetro barométrico, antes de sumar métodos físicamente no correlacionados. Las alternativas de sensor y el uso en el cohete están en la [presentación del altímetro](../../../../presentaciones/altimetro-seleccion-uso.md).

## Conclusiones de la reunión de Electrónica

- **Altímetro (decisión):** se eligió el **BMP390**. Si no se consigue, el plan B es el **BMP388**. Ver [SEL-001](../selecciones/sel-001-altimetro.md).
- **Acelerómetro (abierto):** el **MPU6050** es la opción barata para pruebas y el **LSM6DSO32**, la alternativa. Falta la validación en tierra; no hay una selección final para el vuelo. Ver [SEL-002](../selecciones/sel-002-acelerometro.md).

Todavía no hay resultados de ensayo de ninguno de los dos sensores.

## Puertos estáticos

El barómetro necesita que la bahía vea la presión exterior. Los [puertos estáticos](../../puertos-estaticos.md) son un requisito físico de esa lectura; las medidas finales dependen de `NFR-4`. Falta [hablarlo con Pomi](../../puertos-estaticos.md#pendientes), jefe del equipo.

## Pendientes

- Acordar con Control cómo identificar cada lectura, su instante y su disponibilidad.
- Conseguir los sensores y validarlos en tierra ([NFR-5](../../requisitos-electronica.md#ensayo-en-tierra)). Facu y Mateo siguen la investigación de cada función.
- Reevaluar si hace falta el giroscopio.
