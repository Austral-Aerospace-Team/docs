---
tipo: seleccion
categoria: Electrónica
estado: publicado
revision: en-revision
---

# SEL-003 — Controlador: tres opciones en evaluación

Registra las tres placas a las que Electrónica redujo la elección del controlador y qué restricción lleva a cada una. **Todavía no hay una elegida.**

- **Módulo y función abstracta:** [MOD-002 — Control](../modulos/mod-002-control.md), función *Unidad de procesamiento*. Responde a [FR-1](../../requisitos-electronica.md).

| Si se confirma que… | Opción |
| --- | --- |
| Hay que ir por lo económico | **ESP32** |
| Sobra espacio y peso | **ESP32-S3** |
| Falta espacio | **XIAO ESP32-S3** |

- **Referencia técnica:** [ESP32](https://www.espressif.com/en/products/socs/esp32) y [ESP32-S3](https://www.espressif.com/en/products/socs/esp32-s3) (Espressif); [XIAO ESP32-S3](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/) (Seeed Studio).
- **Alternativas que quedaron fuera de la lista corta:** Arduino Nano ESP32, ESP32-C3 SuperMini y Arduino Nano 33 BLE Sense Rev2. La comparación se conserva en la [presentación de opciones de microcontrolador](../../../../presentaciones/opciones-microcontrolador.md).

## Pendientes

- Elegir la placa definitiva cuando se conozcan el espacio disponible ([NFR-4](../../requisitos-electronica.md)), el peso admitido y el [presupuesto](../../presupuesto.md). Los tres datos están `Por confirmar`.
- Acordar qué restricción tiene prioridad si se confirma más de una.
