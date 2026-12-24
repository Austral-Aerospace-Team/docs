---
tipo: presupuesto
categoria: Electrónica
estado: borrador
---

# Presupuesto de electrónica — base modular

Estructura para cargar los costos reales de los componentes elegidos y candidatos del [próximo cohete](resumen.md). **Todavía no hay costos verificados:** todos los valores están `Por confirmar`.

**Qué no va acá:** este repo es público. Cargá solo precios publicados por proveedores; los montos de sponsors y los presupuestos internos no se suben. Ver la [guía de colaboración](../../guias/colaboracion.md#este-repo-es-publico).

## Cómo cargar un costo

- Anotá el precio unitario con su moneda, el enlace al proveedor y la fecha de consulta.
- Aclará si incluye envío e impuestos.
- Los precios de las presentaciones de [microcontrolador](../../presentaciones/opciones-microcontrolador.md), [altímetro](../../presentaciones/altimetro-seleccion-uso.md) y [acelerómetro](../../presentaciones/seleccion-acelerometro.md) son orientativos: verificalos antes de pasarlos a la tabla.

## Componentes

| Función | Componente | Situación | Cantidad | Precio unitario | Fuente y fecha |
| --- | --- | --- | --- | --- | --- |
| [Controlador](electronica/selecciones/sel-003-controlador.md) | ESP32 | Candidato | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| Controlador | ESP32-S3 | Candidato | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| Controlador | XIAO ESP32-S3 | Candidato | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| [Altímetro](electronica/selecciones/sel-001-altimetro.md) | BMP390 | Elegido | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| Altímetro | BMP388 | Plan B | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| [Acelerómetro](electronica/selecciones/sel-002-acelerometro.md) | MPU6050 | Opción para pruebas | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| Acelerómetro | LSM6DSO32 | Alternativa | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| [Alimentación](electronica/modulos/mod-003-alimentacion.md) | AA alcalinas, LiFePO4, alcalinas de 9 V o LiPo | Sin definir, en investigación | `Por confirmar` | `Por confirmar` | `Por confirmar` |
| Otros (placa, conectores, montaje) | Sin definir | `Por confirmar` | `Por confirmar` | `Por confirmar` | `Por confirmar` |

**Total:** `Por confirmar`. Se calcula cuando haya un componente elegido por función; no hay que sumar todas las filas, porque varias son alternativas entre sí.

## Pendientes

- Definir quién mantiene esta nota.
- Definir dónde se registran el monto disponible y los gastos internos, que no pueden ir en este repo.
- Definir cuántas unidades se compran de cada componente, contando repuestos.
- Cotizar las tres opciones de [controlador](electronica/selecciones/sel-003-controlador.md): el costo es una de las restricciones que definen la elección.
- Separar en filas las opciones de alimentación cuando avance su [investigación](electronica/modulos/mod-003-alimentacion.md).
