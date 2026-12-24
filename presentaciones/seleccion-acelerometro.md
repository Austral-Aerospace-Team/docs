---
tipo: presentacion
area: Electrónica
estado: publicado
---

# Selección de acelerómetro

Reunión de electrónica · Próximo cohete (base modular)

Cómo pasamos de más de 30 sensores comerciales a una propuesta concreta para probar en la mesa.

**Resultado de la reunión:** MPU6050 como opción barata para pruebas; LSM6DSO32 como alternativa. La selección para el vuelo sigue abierta. Ver [SEL-002](../iteraciones/base-modular/electronica/selecciones/sel-002-acelerometro.md).

---

## ¿Qué es un acelerómetro?

<div class="dos-col">
<div>

- Imaginá una **masita sostenida por resortes** en los tres ejes (X, Y, Z) dentro del chip.
- No siente la gravedad como una fuerza aparte: siente **todo lo que la empuja**.
- **Quieto en la rampa:** el suelo sostiene el cohete y comprime el resorte → marca **`1 g`**.
- **En caída libre / apogeo:** todo cae junto y los resortes quedan centrados → marca **`0 g`**.

</div>
<div>

<img src="/presentaciones/acelerometro/masa-resortes.svg" alt="Esquema de un acelerómetro como una masita con resortes en X, Y y Z, marcando 1 g en reposo y 0 g en caída libre">

</div>
</div>

---

## Qué necesita nuestro cohete

- **Misión:** meta interna de **1 a 1,5 km** (primera prueba en DACE, objetivo principal LASC). Ver [resumen de la iteración](../iteraciones/base-modular/resumen.md).
- **Prioridad:** empezar con una base chica, modular y **probada de punta a punta en tierra** (`NFR-5`). Ver [requisitos de electrónica](../iteraciones/base-modular/requisitos-electronica.md).
- **Datos que todavía faltan (`Por confirmar`):** aún no hay simulaciones en OpenRocket para saber el pico exacto de aceleración.
- **Fabricación abierta (`Por confirmar`):** todavía no se definió si haremos **PCB** o **placa perforada** (depende de conseguir sponsor).

> Hoy no buscamos "el sensor con el mejor papel": buscamos el que mejor equilibra medición, pruebas en tierra y acceso real desde Argentina.

---

## Criterio 1 · Rango de medición (10%)

Se mide en **`±g`** (`1 g ≈ 9,81 m/s²`). Es el máximo que el sensor puede leer en cada sentido antes de clavarse en el tope.

<img src="/presentaciones/acelerometro/rangos-g.svg" alt="Comparación de rangos de acelerómetro: estándar ±2 a ±16 g, franja elegida ±24 a ±64 g, y ultra High-G ±200 a ±400 g">

- Sin simulaciones, descartamos **±16 g** (puede saturar en despegue + vibraciones) y **±200/400 g** (demasiada escala para esta altura).

---

## Criterio 2 · Calidad y ruido (17%)

No alcanza con medir: importa **qué tan limpia y repetible** es la señal.

<img src="/presentaciones/acelerometro/ruido-senal.svg" alt="Comparación entre señal con bajo ruido y señal con ruido alto más deriva térmica">

- **Resolución (`bits`):** qué tan chicos son los escalones digitales de cada lectura.
- **Ruido (`µg/√Hz`):** cuánto "tiembla" la lectura incluso con el cohete quieto.
- **Deriva térmica:** cuánto se corre el cero (`0 g`) cuando el chip cambia de temperatura entre la rampa al sol y el vuelo.

---

## Criterio 3 · Tipo de sensor (7%)

<div class="tres-col">
<div class="tarjeta">
<h3>3 ejes puro</h3>
<ul>
<li>Mide <strong>solo aceleración</strong> (X, Y, Z).</li>
<li>Cumple <code>FR-2</code> con mínima complejidad.</li>
<li>Límite: si el cohete se inclina, no sabe hacia dónde apunta.</li>
</ul>
</div>
<div class="tarjeta destacada">
<h3>6 ejes (IMU)</h3>
<ul>
<li>Suma <strong>giroscopio</strong> en el mismo chip y bus.</li>
<li>Permite saber si el cohete se inclina o gira a futuro.</li>
<li>Se puede empezar sin usarlo y ya queda listo sin cambiar placa.</li>
</ul>
</div>
<div class="tarjeta">
<h3>9 ejes (+ brújula)</h3>
<ul>
<li>Suma <strong>magnetómetro</strong> para apuntar al Norte.</li>
<li>Descartado: el rumbo no define el apogeo y el vuelo dura ~20 s.</li>
<li>Las baterías y metales cercanos lo distorsionan fácil.</li>
</ul>
</div>
</div>

---

## Criterio 4 · Frecuencia, filtrado y sync (17%)

Responde directo al ensayo obligatorio en tierra (`NFR-5`): saber **qué se leyó, cuándo se leyó y cuándo se avisó el apogeo**.

- **Frecuencia (`Hz`):** cuántas lecturas por segundo genera el sensor (para cohetería suelen bastar **100 a 500 Hz**).
- **Filtro interno (pasa-bajos):** limpia vibraciones muy rápidas del motor para que no aparezcan como oscilaciones falsas.
- **Memoria `FIFO`:** guarda muestras en cola para no perder datos si el microcontrolador está ocupado con el altímetro.
- **Pin `DRDY` (*Data Ready*):** avisa el instante exacto de cada medición nueva, clave para cruzar tiempos con el altímetro.

---

## Criterio 5 · Interfaz e integración modular (18%)

Los sensores digitales hablan por **`I2C`** (2 cables, fácil de compartir) o **`SPI`** (más rápido y robusto ante ruido). Pero hoy lo más decisivo es el **formato físico**:

<img src="/presentaciones/acelerometro/chip-vs-breakout.svg" alt="Comparación entre un chip suelto LGA/QFN de unos 3 mm sin patitas y un módulo breakout comercial con pines de 2,54 mm">

- Con la decisión PCB vs. placa perforada todavía abierta, un **breakout comercial** con pines y librerías maduras reduce mucho el riesgo de no llegar a probar antes de volar.

---

## Criterio 6 · Robustez mecánica y vibraciones (13%)

Un motor sólido sacude fuerte la electrónica y la apertura del paracaídas genera un tirón seco.

- **Aguante a choques:** casi todos los MEMS toleran entre **2.000 g y 20.000 g** por instantes muy breves sin romperse.
- **Vibraciones del motor:** algunos chips traen arquitectura especial (ej. sensores separados o rechazo mecánico) para evitar lecturas falsas mientras vibra.
- **Temperatura:** el estándar es **`-40 °C a +85 °C`** (y modelos industriales hasta `+105 / +125 °C`).
- **Montaje firme:** en el tubo apilable (`NFR-2`, `NFR-3`), cables sueltos o placas flojas amplifican errores.

---

## Criterio 7 · Precio, stock y ciclo de vida (18%)

La selección no mira 1 chip suelto, sino si el equipo puede **comprar y reponer** sensores reales desde Argentina.

- **Pensar en 2–3 unidades:** una para ensayos en tierra, una para vuelo y al menos una de repuesto.
- **Stock y aduana:** comparar envío y demoras frente al calendario previsto (DACE → LASC).
- **Evitar clones:** módulos genéricos muy baratos suelen traer chips remarcados con mucho más ruido.
- **Ciclo de vida:** descartar modelos **obsoletos / `EOL`** para no rediseñar la placa en la próxima iteración.

---

## Matriz de ponderación (5 evaluaciones)

Pesos acordados cruzando la votación de **Facu**, tres modelos independientes y el **Agente**:

| Criterio | Facu | Opus | G. Carbon | G. Neon | Agente | **Final** |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1. Rango (±24–64 g) | 10% | 12% | 10% | 10% | 10% | **10%** |
| 2. Calidad y ruido | 20% | 15% | 15% | 17% | 18% | **17%** |
| 3. Tipo (3 vs. 6 ejes) | 5% | 8% | 7% | 8% | 8% | **7%** |
| 4. Frecuencia y sync | 20% | 18% | 15% | 15% | 16% | **17%** |
| 5. Interfaz e integración | 10% | 20% | 22% | 20% | 18% | **18%** |
| 6. Robustez y vibración | 15% | 12% | 13% | 12% | 12% | **13%** |
| 7. Precio, stock y vida | 20% | 15% | 18% | 18% | 18% | **18%** |
| **Total** | **100%** | **100%** | **100%** | **100%** | **100%** | **100%** |

<p class="nota-chica">Los cuatro pesos más altos (70% del total) coinciden en priorizar integración, disponibilidad, calidad y sincronización.</p>

---

## Primer filtro: de 31 modelos a 9 finalistas

<img src="/presentaciones/acelerometro/embudo-filtro.svg" alt="Embudo de filtrado desde 31 modelos comerciales relevados hasta 9 finalistas activos">

- **Hallazgo clave:** casi todos los acelerómetros puros históricos en ±24–64 g (`KX134`, `LIS331HH`, `AIS3624DQ`) están **discontinuados (`EOL`)**.
- Por eso, **8 de los 9** candidatos activos de esta franja son **IMUs de 6 ejes** (y el restante es un industrial de 3 ejes).

---

## Ranking final (9 candidatos activos)

| # | Modelo | Rango | Ruido aprox. | Formato principal | Puntaje |
| ---: | --- | --- | --- | --- | ---: |
| **1** | **LSM6DSO32** | ±32 g | 120–220 µg/√Hz | Breakout Adafruit (~USD 12,5) | **86,6** (4,33/5) |
| **2** | **ICM-45686** | ±32 g | ~70 µg/√Hz | Módulos 3ros / Click | **85,6** (4,28/5) |
| **3** | **LSM6DSV320X** | ±16 + ±32–320 g | ~60–80 µg/√Hz* | Adaptador ST DIL24 (~USD 19) | **83,2** (4,16/5) |
| 4 | ICM-42686-P | ±32 g | ~70 µg/√Hz | Módulos 3ros escasos / IC | 79,4 (3,97/5) |
| 5 | IIM-42653 | ±32 g | ~70 µg/√Hz | Módulos UAV / eval | 78,4 (3,92/5) |
| 6 | BMI088 | ±24 g | 175–230 µg/√Hz | Breakout Grove (~USD 28) | 77,0 (3,85/5) |
| 7 | LSM6DSV32X | ±32 g | ~80 µg/√Hz | Kit eval ST (~USD 66) | 75,8 (3,79/5) |
| 8 | ICM-20649 | ±30 g | ~285 µg/√Hz | Breakout Adafruit (~USD 15) | 75,6 (3,78/5) |
| 9 | ADXL357 | ±40 g | ~80 µg/√Hz | Eval ADI (USD 100+) | 68,6 (3,43/5) |

<p class="nota-chica">Escala de 1 a 5 por criterio según rúbrica interna (20 a 100 puntos). *En LSM6DSV320X el bajo ruido corresponde al canal ±16 g.</p>

---

## El Top 3 cara a cara

<div class="tres-col">
<div class="tarjeta destacada">
<h3>1. LSM6DSO32 · 86,6</h3>
<img src="/presentaciones/acelerometro/lsm6dso32-adafruit.jpg" alt="Foto del breakout Adafruit LSM6DSO32">
<ul>
<li><strong>±32 g</strong> · 9 KB FIFO · ~USD 38 (×3)</li>
<li><strong>Fuerte:</strong> breakout oficial listo con pines y librerías maduras.</li>
<li><strong>Flojo:</strong> más ruido que los otros dos (120–220 µg/√Hz).</li>
</ul>
</div>
<div class="tarjeta">
<h3>2. ICM-45686 · 85,6</h3>
<img src="/presentaciones/acelerometro/icm45686-modulo.jpg" alt="Ilustración de referencia de un módulo breakout ICM-45686">
<ul>
<li><strong>±32 g</strong> · ~70 µg/√Hz · 8 KB FIFO</li>
<li><strong>Fuerte:</strong> el más limpio y resistente a vibración/choque (20.000 g).</li>
<li><strong>Flojo:</strong> sin Adafruit/SparkFun (solo 3ros USD 15–25 o Click USD 35–49).</li>
</ul>
</div>
<div class="tarjeta">
<h3>3. LSM6DSV320X · 83,2</h3>
<img src="/presentaciones/acelerometro/lsm6dsv320x-steval.jpg" alt="Ilustración de referencia del adaptador DIL24 STEVAL-MKI251A para LSM6DSV320X">
<ul>
<li><strong>Doble canal:</strong> ±16 g + ±32–320 g</li>
<li><strong>Fuerte:</strong> fino en apogeo y enorme margen en despegue (~USD 57 ×3).</li>
<li><strong>Flojo:</strong> adaptador DIL24 sin regulador (3,3 V estricto) y driver más técnico.</li>
</ul>
</div>
</div>

<p class="nota-chica">Foto LSM6DSO32: Adafruit (CC BY-SA). Imágenes ICM-45686 y LSM6DSV320X: ilustraciones técnicas de referencia.</p>

---

## Disponibilidad real y estrategia de compra

- **Realidad en Argentina:** casi ninguno de los sensores del segmento medio-alto (**±24–64 g**) se consigue con stock local rápido para empezar a desarrollar (en MercadoLibre predominan módulos de ±16 g o envíos internacionales caros).
- **Para arrancar rápido en la mesa:** usar un **`MPU-6050`** (económico y con stock inmediato en el país) para probar lecturas, timestamps e interfaz (`NFR-5`) sin frenar el desarrollo; gracias a la arquitectura modular (`MOD-001`), luego se reemplaza el bloque de sensado.
- **Para el vuelo definitivo:** cuando el equipo defina los 4 componentes esenciales (**microcontrolador, altímetro, acelerómetro y baterías**), hacer **un único pedido consolidado** a un distribuidor internacional como **DigiKey** (ej. breakout [`Adafruit 4692` · `1528-4692-ND`](https://www.digikey.com/en/products/detail/adafruit-industries-llc/4692/13250946), **USD 12,50** con pines incluidos) o vía importador local para repartir el costo de envío y traer 2–3 unidades.

> De esta forma avanzamos hoy en la mesa sin pagar sobreprecios locales ni frenar el cronograma esperando aduana.

---

## Propuesta de decisión y próximos pasos

Dos caminos según lo que confirme el equipo sobre fabricación:

- **Propuesta A · Placa perforada / prototipo rápido:** elegir **`LSM6DSO32`** (breakout Adafruit ~USD 12,50 c/u) para arrancar pruebas en la mesa cuanto antes. *(Alternativa si se busca doble rango: `LSM6DSV320X` con adaptador DIL24.)*
- **Propuesta B · PCB propia ensamblada (PCBA con sponsor):** elegir **`ICM-45686`** (o `LSM6DSV320X`), ya que el chip suelto ronda USD 5–9 y ofrece ~3× menos ruido y mejor inmunidad a vibraciones.

### Para cerrar en la reunión

- [ ] Confirmar si arrancamos el desarrollo inicial en la mesa con **`MPU-6050`** mientras se cierran los demás componentes.
- [ ] Confirmar **placa perforada vs. PCB ensamblada** y presupuesto para 2–3 unidades.
- [ ] Coordinar el **pedido conjunto a DigiKey** (u otro distribuidor / importador local) una vez definidos microcontrolador, altímetro, acelerómetro y baterías.
- [ ] Validar el pico `g` estimado cuando estén las simulaciones de OpenRocket (`Por confirmar`).
- [ ] Registrar la selección elegida y vincularla desde [MOD-001 — Sensado](../iteraciones/base-modular/electronica/modulos/mod-001-sensado.md).
