---
tipo: presentacion
area: Electrónica
estado: publicado
fecha: 2026-12-23
---

# Altímetro: qué sensor miramos y cómo usarlo

Reunión de electrónica · Próximo cohete (base modular)

Punto de partida para FR-1 y FR-2: un barómetro que podamos probar en banco.

---

## Para qué nos juntamos

- Ubicar el rol del altímetro en esta iteración.
- Comparar sensores barométricos razonables, y descartar los que no sirven para apogeo.
- Ver cómo se usa en el cohete: algoritmo, puertos estáticos y montaje.
- Salir con una propuesta de compra o comparación en banco, y con pedidos concretos a Estructura y Recuperación.

Las alternativas están para discutirlas. Todavía no hay una selección aprobada.

---

## Contexto: qué le pedimos al altímetro

- **MOD-001 (Sensado):** entregar lecturas de altura e indicar si están disponibles.
- **FR-2:** leer un altímetro y un acelerómetro.
- **FR-1:** detectar el apogeo. La [propuesta A](../iteraciones/base-modular/propuestas-apogeo.md) usa la tendencia de altura.
- **Meta interna:** unos 1 a 1,5 km. No es un requisito de reglamento.

El altímetro barométrico es el **punto de partida**: un solo sensor simple, antes de sumar métodos físicamente no correlacionados.

[MOD-001](../iteraciones/base-modular/electronica/modulos/mod-001-sensado.md) · [Requisitos](../iteraciones/base-modular/requisitos-electronica.md)

---

## Por qué empezar por un barómetro

- El apogeo se define por altura. El barómetro mide la variable que nos importa.
- En un gráfico se ve por qué se declaró el evento.
- No hace falta, para el primer ensayo, integrar aceleración ni conocer la orientación.

Más adelante se pueden sumar otros métodos. Eso no cambia el primer paso: que **un** canal de altura funcione y se pueda revisar.

---

## BMP390 y BMP388 (Bosch): por qué sí

- Alta resolución y bajo ruido, si se configura el sobremuestreo con criterio.
- Interfaz I²C y SPI. Bajo consumo.
- Hay soporte amplio y fichas oficiales.

Datos de ficha, para ubicar el orden de magnitud (no son un criterio de aceptación):

- Encapsulado LGA de 2,0 × 2,0 × 0,75 mm.
- BMP390: ruido RMS típico 0,02 Pa en el modo de menor ancho de banda.
- BMP388: ruido RMS típico 0,03 Pa en ese mismo tipo de modo.

[Ficha BMP390](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp390-ds002.pdf) · [Ficha BMP388](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp388-ds001.pdf)

---

## BMP390 y BMP388: cuidados

- El encapsulado es diminuto: para banco, conviene un **breakout**, no soldar el LGA a mano el primer día.
- El chip es sensible a la luz. Hay que protegerlo de luz fuerte o directa.
- El orificio del sensor no debe recibir líquidos, flux ni un soplido sucio.
- El stock local está `Por confirmar`. No asumimos disponibilidad.

Son candidatos fuertes para comparar en banco. No están elegidos.

---

## MS5611 (TE Connectivity): por qué sí

- Es un estándar muy usado en altímetros y variómetros.
- ADC ΔΣ de 24 bit. I²C y SPI.
- La ficha declara resolución de altura del orden de 10 cm y buena estabilidad de largo plazo.

[Ficha MS5611-01BA03](https://www.te.com/commerce/DocumentDelivery/DDEController?Action=showdoc&DocId=Data+Sheet%7FMS5611-01BA03%7FB3%7Fpdf%7FEnglish%7FENG_DS_MS5611-01BA03_B3.pdf%7FCAT-BLPS0036)

---

## MS5611: por qué no, o con cuidado

- Suele ser más caro que un BMP388/390 en breakout. El precio local está `Por confirmar`: no lo inventamos acá.
- Hay módulos clonados o falsificados. Conviene comprar a un proveedor trazable y contrastar la lectura con otro sensor.
- La presión no sale lista: hay que aplicar la compensación de temperatura, incluida la de **segundo orden** que describe la ficha.

Sigue siendo un candidato serio si conseguimos un módulo genuino.

---

## DPS310 / DPS368 y LPS22HH

Alternativas modernas si BMP388/390 o MS5611 no aparecen en plaza.

**Infineon DPS310 / DPS368**
- A favor: 24 bit, I²C y SPI, bajo consumo, FIFO.
- En contra / cuidado: el DPS310 está discontinuado; Infineon indica el **DPS368** como reemplazo. Encapsulado chico: otra vez, breakout para banco.

**ST LPS22HH**
- A favor: 24 bit, I²C, I3C y SPI, FIFO, ficha de producción vigente.
- En contra / cuidado: encapsulado HLGA de 2 × 2 mm; hay que verificar stock y un breakout usable.

[DPS368](https://www.infineon.com/part/DPS368) · [LPS22HH](https://www.st.com/en/mems-and-sensors/lps22hh.html)

---

## BMP280: solo respaldo

El BMP280 **no** es la primera opción.

- Tiene más ruido y menos resolución útil que BMP388/390 o un MS5611 bien compensado. En ultra alta resolución, la ficha da 1,3 Pa RMS a ancho de banda completo.
- Bosch lo discontinuó; no está recomendado para diseños nuevos.

Conviene solo como respaldo económico o para pruebas iniciales en banco, si no hay stock de BMP388/390 o MS5611.

[Ficha BMP280](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp280-ds001.pdf)

---

## Qué no usar para detectar el apogeo

- **BMP180 / BMP085:** generación obsoleta. Bosch discontinuó el BMP180. Es más lento y más ruidoso que los sensores actuales.
- **GPS como sensor de apogeo:** tasa de refresco baja, puede perder el lock con aceleración y vibración, y la altura relativa es pobre. Sirve para localizar el cohete después del vuelo, no para disparar el paracaídas.
- **Ultrasonido, LIDAR o ToF:** alcance de pocos metros. No cubren 1 a 1,5 km.
- **Acelerómetro solo**, con doble integración y sin orientación ni giroscopio: el error se acumula y un vuelo inclinado agrava la estimación. El acelerómetro se lee (FR-2); no reemplaza al altímetro en el primer método.

---

## Cómo usarlo: máquina de estados

Propuesta para el canal barométrico. Los números son de partida para ensayar.

1. **`PAD`:** tomar `P0` y detectar el despegue por umbral de altura o de aceleración.
2. **`BOOST / LOCKOUT`:** no disparar durante el quemado del motor más un margen. Cubre también el tramo transónico si alguna vez aplicara.
3. **`COAST`:** mediana de 3–5 muestras + promedio móvil o EMA, a ~25–50 Hz. Guardar `h_max`. Declarar apogeo tras `N` muestras bajando (ej. 200–400 ms) y una caída `Δh` de ~2–3 m.
4. **`APOGEE`:** pulso de disparo fijo, cuando Recuperación defina la interfaz (FR-3).

Detalle en [propuestas de apogeo](../iteraciones/base-modular/propuestas-apogeo.md).

---

## Por qué un poco tarde es más seguro que temprano

- Disparar en el ascenso, a alta velocidad, es el error grave.
- Un retardo de ~0,5–1 s después del apogeo implica `v = g · t ≈ 5–10 m/s`, manejable para recuperación.
- No declarar nunca el apogeo deja el cohete en caída balística.

Por eso hay lockout en el ascenso, y por eso se pide evidencia de descenso (`N` muestras y `Δh`) antes de avisar.

---

## Respaldo en OR

El principal y el respaldo se combinan en **OR**: alcanza con que uno dispare. No es una votación unánime.

- **Nivel 1 (DACE, mismo micro):** timer con el tiempo de apogeo de OpenRocket + margen. Cubre falla de barómetro o de puerto estático. No cubre falla de micro ni de batería.
- **Nivel 2 (LASC / IREC):** dos canales independientes (batería, barómetro y disparo separados; por ejemplo placa propia + altímetro COTS). El secundario espera **+1 a +2 s**.

El nivel 2 no es requisito de la primera prueba en banco, salvo que lo decidamos.

---

## Más adelante: varios métodos, sin unanimidad

Cuando sumemos métodos no correlacionados, la propuesta **no** es lógica AND.

Si todos tienen que decir que sí, un sensor fallado veta el disparo y baja la confiabilidad.

La propuesta es **votación ponderada con umbral**: una cierta cantidad de OK, según pesos calibrados. Pesos y umbral: `Por confirmar`.

---

## Puertos estáticos: sin agujeros, el barómetro lee basura

El sensor mide la presión de **su** bahía. Si esa bahía está cerrada, la altura no sigue al vuelo.

Regla de orden de magnitud: ~**20 mm²** de venteo por litro de volumen libre interno.

`d ≈ sqrt(4 · (20 · V_litros) / (π · n))`

`d` en mm, `n` = cantidad de agujeros iguales. El volumen libre real espera las medidas de `NFR-4`.

[Nota de puertos estáticos](../iteraciones/base-modular/puertos-estaticos.md)

---

## Ejemplos de orden de magnitud

**No son las medidas del cohete.** Cilindros de ejemplo, sin descontar placas ni batería. Sujetos a `NFR-4`.

| Bahía de ejemplo | 4 agujeros, diámetro orientativo |
| --- | --- |
| Chica, Ø54 × 150 mm | 4 × 1,5–2 mm |
| Mediana, Ø75 × 200 mm | 4 × 2,5–3 mm |
| Grande, Ø100 × 250 mm | 4 × 3,5–4 mm |

Mínimo práctico propuesto: ~1,5–2 mm por agujero, aunque la cuenta pida menos.

---

## Cuatro reglas físicas de los puertos

1. **3 o 4 agujeros simétricos**, a 120° o a 90°.
2. **4 a 5 diámetros debajo de la base de la ojiva**, lejos de perturbaciones.
3. Perforación **limpia, sin rebabas**.
4. Bahía **sellada** respecto del compartimento de recuperación, y **sin luz directa** al chip MEMS.

Esto hay que pedírselo a Estructura. Electrónica no fabrica el fuselaje.

---

## Montaje: nada de protoboard en vuelo

Regla dura (`NFR-3`):

- Todo soldado. Sin protoboard ni jumpers sueltos.
- Conectores con traba.
- Batería sujeta mecánicamente.
- Prueba de sacudida, vibración y continuidad antes de volar.

Estrategia de trabajo: primero banco; montaje mecánico en paralelo; PCB final cuando existan `NFR-4` y `FR-3`. Mientras tanto, ir cerrando el esquemático (por ejemplo KiCad).

---

## Cómo probarlo antes de volar (`NFR-5`)

Todavía no hay resultados. Propuesta de ensayos:

1. Pasar por el método una traza de OpenRocket con apogeo conocido.
2. Cambiar la presión en banco (jeringa o cámara) o subir en ascensor o escaleras, y ver que la altura se mueve.
3. Sacudir y golpear el conjunto montado; verificar continuidad.

En cada ensayo: qué leyó, cuándo lo leyó y cuándo avisó apogeo.

Una simulación compara métodos. No demuestra que la electrónica real funcione.

---

## Propuesta para decidir hoy

1. **Primer método:** tendencia de altura con un barómetro (propuesta A).
2. **Sensores a comparar en banco:** un breakout BMP390 o BMP388, y un MS5611 de origen trazable. Si no hay stock, LPS22HH o DPS368. BMP280 solo si no queda otra, y solo para banco.
3. **Algoritmo de partida:** `PAD` → `BOOST / LOCKOUT` → `COAST` → `APOGEE`, con los umbrales de ejemplo para ensayar, no para congelar.
4. **Respaldo:** discutir el timer de nivel 1 para DACE. Dejar el nivel 2 para cuando hablemos de LASC o IREC.

Nada de esto queda vigente hasta que el equipo lo confirme.

---

## Qué pedirles a Estructura y a Recuperación

**Propuesta:** enviar un contrato mínimo de interfaz, para no quedar bloqueados.

- **Estructura:** medidas de la bahía (`NFR-4`), fijación de placas y batería, y puertos estáticos (área, 3–4 agujeros, posición, sin rebabas, mamparo sellado, sin luz directa al sensor).
- **Recuperación:** qué necesitan para el disparo (`FR-3`): tipo de señal, duración, niveles. Hasta entonces, el pulso de `APOGEE` queda `Por confirmar`.

---

## Con qué salimos de la reunión

1. Qué sensores compramos o pedimos prestados para banco.
2. Si arrancamos por la propuesta A con la máquina de estados de hoy.
3. Quién redacta el contrato mínimo para Estructura y Recuperación.
4. Dónde lo anotamos: [resumen de la iteración](../iteraciones/base-modular/resumen.md), [propuestas de apogeo](../iteraciones/base-modular/propuestas-apogeo.md) y [MOD-001](../iteraciones/base-modular/electronica/modulos/mod-001-sensado.md).

La selección concreta del sensor se registra después, cuando haya una opción comparada. No antes.
