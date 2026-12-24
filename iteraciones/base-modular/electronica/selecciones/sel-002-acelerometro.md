---
tipo: seleccion
categoria: Electrónica
estado: publicado
revision: en-revision
---

# SEL-002 — Acelerómetro: opciones para pruebas

Registra con qué acelerómetro propone probar Electrónica y cuál es la alternativa. **La selección sigue abierta:** depende de la validación en tierra y no hay un acelerómetro aprobado para el vuelo.

- **Módulo y función abstracta:** [MOD-001 — Sensado](../modulos/mod-001-sensado.md), función *Acelerómetro*. Responde a [FR-2](../../requisitos-electronica.md).
- **Opción barata para pruebas:** **MPU6050**.
- **Alternativa, si no se usa el MPU6050:** **LSM6DSO32**.
- **Referencia técnica:** [guía del MPU6050](https://learn.adafruit.com/mpu6050-6-dof-accelerometer-and-gyro) (Adafruit) y [ficha del LSM6DSO32](https://www.st.com/resource/en/datasheet/lsm6dso32.pdf) (STMicroelectronics).
- **Justificación y alternativas:** los criterios, el ranking y los demás modelos se conservan en la [presentación de selección de acelerómetro](../../../../presentaciones/seleccion-acelerometro.md).

**Límite a tener en cuenta:** esa presentación descarta el rango de ±16 g para el vuelo porque podría saturar. Es el rango máximo del MPU6050, que ahí se propone solo para arrancar en la mesa.

## Pendientes

- Validar en tierra el sensor que se use, según [NFR-5](../../requisitos-electronica.md#ensayo-en-tierra). Todavía no hay resultados ni criterio de aprobación.
- Estimar el pico de aceleración con las simulaciones de OpenRocket (`Por confirmar`).
- Cerrar la selección para el vuelo y registrar el motivo.
- Cargar los costos reales en el [presupuesto](../../presupuesto.md).
