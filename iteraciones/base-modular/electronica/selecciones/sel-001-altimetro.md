---
tipo: seleccion
categoria: Electrónica
estado: publicado
revision: en-revision
---

# SEL-001 — Altímetro: BMP390

Registra el altímetro barométrico que eligió el departamento de Electrónica en su reunión y qué se usa si no se consigue. Es la lectura de altura de la que depende la [propuesta A de detección de apogeo](../../propuestas-apogeo.md).

- **Módulo y función abstracta:** [MOD-001 — Sensado](../modulos/mod-001-sensado.md), función *Altímetro*. Responde a [FR-2](../../requisitos-electronica.md).
- **Componente elegido:** **BMP390**.
- **Plan B, si no se consigue:** **BMP388**.
- **Referencia técnica:** fichas de Bosch Sensortec del [BMP390](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp390-ds002.pdf) y del [BMP388](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp388-ds001.pdf).
- **Alternativas consideradas:** MS5611, DPS368, BMP280 y BMP180. La comparación se conserva en la [presentación del altímetro](../../../../presentaciones/altimetro-seleccion-uso.md).
- **Motivo de la elección:** `Por confirmar`; falta registrar qué argumento cerró la decisión en la reunión.

Elegir el sensor no equivale a haberlo validado: todavía no hay resultados de ensayo.

## Pendientes

- Confirmar stock y proveedor del BMP390. Si no se consigue, pasar al BMP388 y registrarlo acá.
- Hacer los [ensayos en tierra propuestos](../../requisitos-electronica.md#ensayo-en-tierra) y acordar su criterio de aprobación.
- Resolver los [puertos estáticos](../../puertos-estaticos.md#pendientes): sin ellos, la lectura de altura no representa el vuelo.
- Cargar el costo real en el [presupuesto](../../presupuesto.md).
