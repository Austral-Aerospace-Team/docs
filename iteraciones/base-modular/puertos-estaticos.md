---
tipo: propuesta
categoria: Electrónica
estado: publicado
revision: en-revision
---

# Puertos estáticos para el altímetro barométrico

El altímetro barométrico estima altura a partir de la presión del aire. Si la bahía de electrónica no se ventila hacia el exterior, el sensor lee la presión encerrada y la altura deja de ser usable para detectar el apogeo. Esta nota registra los **requisitos físicos propuestos** para esos puertos. Las medidas finales dependen de `NFR-4` y de lo que defina Estructura; ver [requisitos internos](requisitos-electronica.md).

**Origen:** propuesta del departamento de Electrónica para el [próximo cohete](resumen.md). No es una decisión de Estructura ni un resultado de ensayo.

## Área de venteo

**Propuesta (regla de orden de magnitud):** unos **20 mm²** de área total de venteo por cada litro de volumen libre interno de la bahía.

Si hay `n` agujeros iguales, el diámetro de cada uno se estima así:

`d ≈ sqrt(4 · (20 · V_litros) / (π · n))`

con `d` en milímetros. El volumen libre real no es el cilindro exterior: hay que descontar placas, batería y soportes cuando existan las medidas.

### Ejemplos de orden de magnitud

Estos ejemplos **no son las medidas del cohete**. Sirven solo para ver el orden de magnitud. Quedan sujetos a las medidas finales de `NFR-4`. El volumen se aproximó como el de un cilindro de bahía, sin descontar el espacio ocupado.

| Bahía de ejemplo | Volumen geométrico aproximado | Área total (~20 mm²/L) | Con 4 agujeros, diámetro orientativo |
| --- | --- | --- | --- |
| Chica, Ø54 × 150 mm | ~0,34 L | ~7 mm² | 4 × 1,5–2 mm |
| Mediana, Ø75 × 200 mm | ~0,88 L | ~18 mm² | 4 × 2,5–3 mm |
| Grande, Ø100 × 250 mm | ~2,0 L | ~39 mm² | 4 × 3,5–4 mm |

El mínimo práctico propuesto para cada agujero es de unos **1,5–2 mm**, aunque la cuenta pida menos: un orificio más chico se tapa con facilidad y es más difícil de perforar limpio.

## Ubicación y terminación

**Propuesta:**

- **3 o 4 agujeros simétricos**, a 120° o a 90°, para que un flujo lateral no cargue un solo puerto.
- Ubicarlos **4 a 5 diámetros por debajo de la base de la ojiva**, lejos de perturbaciones (ojiva, rugosidades, protuberancias, juntas).
- Perforación **limpia, sin rebabas**: una rebaba cambia el flujo local y ensucia la lectura.
- **Mamparos sellados** respecto del compartimento de recuperación, para que los gases o la presión de ese compartimento no entren a la bahía del barómetro.
- **Proteger el sensor MEMS de la luz solar directa.** Varios barómetros MEMS, entre ellos BMP388 y BMP390, son sensibles a la luz; Bosch pide evitar fuentes de luz fuerte sobre el chip. Ver las fichas enlazadas desde [SEL-001 — Altímetro](electronica/selecciones/sel-001-altimetro.md).

## Relación con otros requisitos

- [FR-2](requisitos-electronica.md): sin puertos adecuados, la lectura de altura no representa el vuelo.
- [NFR-4](requisitos-electronica.md): faltan las medidas de la bahía; hasta entonces, cualquier diámetro es un ejemplo.
- [MOD-001 — Sensado](electronica/modulos/mod-001-sensado.md): el altímetro es la función que consume esta presión. El sensor elegido es el BMP390 ([SEL-001](electronica/selecciones/sel-001-altimetro.md)).

## Pendientes

- **Hablar con Pomi (jefe del equipo)** para coordinar y aprobar los orificios en el fuselaje del cohete. El altímetro barométrico los necesita para medir bien. Quién lo habla y cuándo: `Por confirmar`. Todavía no hay aprobación.
- Medidas finales de la bahía (`NFR-4`) y volumen libre real.
- Quién perfora y sella: Electrónica propone el requisito; Estructura define el fuselaje. Falta el acuerdo.
- Confirmar con Estructura la posición respecto de la ojiva y de otras discontinuidades del tubo.
