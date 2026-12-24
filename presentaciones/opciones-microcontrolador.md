---
tipo: presentacion
area: Electrónica
estado: publicado
---

ELECTRÓNICA

# ¿Qué cerebrito le ponemos a la nave?

Seis opciones, con sus pros, sus contras y cuánto cuestan

**Resultado de la reunión:** quedaron tres, ESP32, ESP32-S3 y XIAO ESP32-S3. Falta elegir. Ver [SEL-003](../iteraciones/base-modular/electronica/selecciones/sel-003-controlador.md).

---

<p class="nota-chica"><strong>QUÉ TIENE QUE HACER</strong></p>

## Lo que el controlador tiene que lograr

<div class="tres-col">
<div class="tarjeta">
<h3>Sentir</h3>
<p>Darse cuenta si la nave sube, cae o da vueltas.</p>
</div>
<div class="tarjeta">
<h3>Guardar</h3>
<p>Anotar todo lo que pasa durante el vuelo.</p>
</div>
<div class="tarjeta">
<h3>Actuar</h3>
<p>Abrir el paracaídas en el momento justo del apogeo</p>
</div>
</div>

---

<p class="nota-chica"><strong>Opción 1 · la que ya conocemos</strong></p>

## ESP32

Precio: $17.000 aprox · Ideal si el WiFi es lo más importante y el presupuesto es ajustado

Una placa con WiFi y Bluetooth que ya la usamos en la facultad.

<div class="tres-col">
<div class="tarjeta">
<h3>Datos técnicos</h3>
<ul>
<li>Velocidad: 240 MHz, con dos núcleos</li>
<li>Memoria de trabajo: 520 KB, y 4 MB para el programa</li>
<li>24 pines para conectar cosas</li>
<li>Tiene interfaz para tarjeta SD por dentro</li>
<li>WiFi y Bluetooth 4.2 (clásico y BLE)</li>
<li>Medidas: 4,8 x 2,5 cm; funciona con 3,3 V</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo bueno para la nave</h3>
<ul>
<li>Podemos ver los datos desde el celu por WiFi, antes de lanzar</li>
<li>Es barata: armar un segundo modulo no es un gasto grande</li>
<li>Todos la conocen: cualquiera del equipo puede trabajarla</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo malo para la nave</h3>
<ul>
<li>Es la más grande de la lista: ocupa lugar adentro del cohete</li>
<li>El WiFi gasta mucha batería: hay que apagarlo antes de despegar</li>
<li>Sus salidas pueden activarse solas al prenderse: hay que cuidar el circuito del paracaídas</li>
</ul>
</div>
</div>

---

<p class="nota-chica"><strong>Opción 2 · la hermana mejorada</strong></p>

## ESP32-S3

Precio: $23.000 aprox · Ideal si queremos más memoria y lugar para conectar cosas

Como el ESP32, pero con más memoria y mucho más lugar para conectar cosas.

<div class="tres-col">
<div class="tarjeta">
<h3>Datos técnicos</h3>
<ul>
<li>Velocidad: 240 MHz, con dos núcleos</li>
<li>Memoria de trabajo: 512 KB, más 8 MB extra</li>
<li>Espacio para el programa: 16 MB</li>
<li>45 pines para conectar cosas: la cantidad más alta de la lista</li>
<li>WiFi b/g/n y Bluetooth 5 (BLE)</li>
<li>Buses para sensores y tarjetas: 2 I2C, 4 SPI y 3 UART</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo bueno para la nave</h3>
<ul>
<li>Hay lugar de sobra para sensores, tarjeta de memoria y paracaídas</li>
<li>Puede guardar vuelos largos sin quedarse sin espacio</li>
<li>Se programa casi igual que el ESP32</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo malo para la nave</h3>
<ul>
<li>No tiene Bluetooth clásico: no conecta con cosas viejas, pero el WiFi sirve igual para ver datos</li>
<li>Sigue siendo bastante grande: ocupa lugar adentro del cohete</li>
<li>Cuesta casi $6.000 más que el ESP32</li>
</ul>
</div>
</div>

---

<p class="nota-chica"><strong>Opción 3 · la oficial</strong></p>

## Arduino Nano ESP32

Precio: $40.000 aprox · Ideal si queremos Arduino oficial con WiFi

Una placa oficial de Arduino, con WiFi y Bluetooth, del tamaño de un Nano.

<div class="tres-col">
<div class="tarjeta">
<h3>Datos técnicos</h3>
<ul>
<li>Velocidad: 240 MHz, con dos núcleos (chip ESP32-S3)</li>
<li>Memoria de trabajo: 512 KB</li>
<li>14 pines digitales y 8 analógicos para leer sensores</li>
<li>Buses I2C, SPI, UART e I2S</li>
<li>Se alimenta por USB-C o por VIN de 6 a 21 V</li>
<li>Medidas: 4,5 x 1,8 cm; funciona con 3,3 V</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo bueno para la nave</h3>
<ul>
<li>Es oficial de Arduino: hay más documentación si algo falla</li>
<li>Tiene más pines que la XIAO: más lugar para conectar cosas</li>
<li>Permite ver los datos en internet con Arduino IoT Cloud</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo malo para la nave</h3>
<ul>
<li>Al igual que las anteriores, no trae sensores incluidos: hay que comprarlos aparte</li>
<li>Es más grande que la XIAO y cuesta casi lo mismo</li>
<li>Sus pines funcionan a 3,3 V: no le conectes nada de 5 V</li>
</ul>
</div>
</div>

---

<p class="nota-chica"><strong>Opción 4 · la chiquita</strong></p>

## Seeed XIAO ESP32-S3

Precio: $40.000 aprox · Ideal si queremos la potencia del S3 en el menor espacio posible

El mismo cerebro que el ESP32-S3, en una placa del tamaño de un dedo pulgar.

<div class="tres-col">
<div class="tarjeta">
<h3>Datos técnicos</h3>
<ul>
<li>Velocidad: 240 MHz, con dos núcleos</li>
<li>Memoria: 512 KB de trabajo, 8 MB extra y 8 MB para el programa</li>
<li>11 pines: 1 bus I2C, 1 SPI y 1 UART</li>
<li>WiFi 2.4 GHz y Bluetooth 5 (BLE)</li>
<li>Conector IPEX (U.FL) para antena externa, que no viene incluida</li>
<li>Medidas: 2,1 x 1,75 cm; funciona con 3,3 V</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo bueno para la nave</h3>
<ul>
<li>Entra en cualquier hueco de la nave: menos espacio y menos peso</li>
<li>Si el WiFi llega débil desde el campo, se puede mejorar con una antena</li>
<li>Tiene la potencia del ESP32-S3 en un tamaño chico</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo malo para la nave</h3>
<ul>
<li>Tiene justo lo necesario para sensor, tarjeta y paracaídas: no sobra nada</li>
<li>No trae la antena ni sensores: hay que comprarlos aparte</li>
<li>Cuesta casi lo mismo que el Nano ESP32, pero tiene menos pines</li>
</ul>
</div>
</div>

---

<p class="nota-chica"><strong>Opción 5 · la más barata</strong></p>

## ESP32-C3 SuperMini

Precio: $8.000 aprox · Ideal si queremos lo más barato y chico, para guardar datos simples

La placa más chica y barata de la lista, con WiFi y Bluetooth.

<div class="tres-col">
<div class="tarjeta">
<h3>Datos técnicos</h3>
<ul>
<li>Velocidad: 160 MHz, con un solo núcleo</li>
<li>Memoria de trabajo: 400 KB, y 4 MB para el programa</li>
<li>16 pines, 5 de ellos pueden leer señales analógicas</li>
<li>WiFi b/g/n y Bluetooth 5 (BLE)</li>
<li>USB-C con chip CH340 para programarla</li>
<li>Funciona con 3,3 V; se alimenta por USB de 5 V</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo bueno para la nave</h3>
<ul>
<li>Es la más barata: podemos tener una de repuesto sin preocuparnos</li>
<li>Es chiquita y liviana: entra en cualquier lado</li>
<li>Tiene WiFi al igual que las vistas antes, para ver datos desde el celular</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo malo para la nave</h3>
<ul>
<li>Es la más lenta y tiene menos memoria: cálculos complicados en vuelo pueden no alcanzar</li>
<li>Tiene pocos pines: con sensores, memoria y paracaídas puede faltar lugar</li>
<li>En Windows a veces pide instalar un driver (el chip CH340) para programarla</li>
</ul>
</div>
</div>

---

<p class="nota-chica"><strong>Opción 6 · la que ya trae sensores</strong></p>

## Arduino Nano 33 BLE Sense Rev2

Precio: $120.000 aprox · Ideal si queremos menos piezas sueltas

Una placa de Arduino que ya trae sensores adentro: altura, movimiento, temperatura y más.

<div class="tres-col">
<div class="tarjeta">
<h3>Datos técnicos</h3>
<ul>
<li>Velocidad: 64 MHz</li>
<li>Memoria de trabajo: 256 KB, y 1 MB para el programa</li>
<li>Sensores: movimiento de 9 ejes, altura, temperatura, humedad, micrófono, luz y gestos</li>
<li>Bluetooth 5 (BLE), sin WiFi</li>
<li>14 pines digitales y 8 analógicos</li>
<li>Medidas: 4,5 x 1,8 cm, pesa unos 5 g; funciona con 3,3 V</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo bueno para la nave</h3>
<ul>
<li>No hay que comprar ni conectar sensores: menos cables, menos cosas que fallen</li>
<li>Ya mide altura y movimiento, lo que necesitamos para saber cuándo abrir el paracaídas</li>
<li>Es de Arduino oficial y simple de usar</li>
</ul>
</div>
<div class="tarjeta">
<h3>Lo malo para la nave</h3>
<ul>
<li>No tiene WiFi: para ver datos antes del vuelo tendríamos que usar Bluetooth</li>
<li>No guarda datos: hay que agregar una tarjeta de memoria</li>
<li>Su sensor de movimiento llega solo a 16 g: en un cohete de potencia alta puede no alcanzar</li>
</ul>
</div>
</div>

---

## COMPARACIÓN TÉCNICA

| Dato | ESP32 | ESP32-S3 | Nano ESP32 | XIAO ESP32-S3 | ESP32-C3 | Nano 33 BLE |
| --- | --- | --- | --- | --- | --- | --- |
| Precio (mercado libre) | $16.990 | $22.871 | $39.300 | $37.500 | $7.919 | $119.200 |
| Velocidad | 240 MHz, 2 núcleos | 240 MHz, 2 núcleos | 240 MHz, 2 núcleos | 240 MHz, 2 núcleos | 160 MHz, 1 núcleo | 64 MHz |
| Memoria de trabajo | 520 KB | 512 KB | 512 KB | 512 KB | 400 KB | 256 KB |
| Memoria extra | No | 8 MB | - | 8 MB | No | No |
| Espacio para el programa | 4 MB | 16 MB | 8 MB | 8 MB | 4 MB | 1 MB |
| Pines para conectar | 24 | 45 | 14 digitales +<br>8 analógicos | 11 | 16 | 14 digitales +<br>8 analógicos |
| WiFi | Sí (b/g/n) | Sí (b/g/n) | Sí | Sí | Sí (b/g/n) | No |
| Bluetooth | Clásico + BLE 4.2 | BLE 5 | BLE 5 | BLE 5 | BLE 5 | BLE 5 |
| Sensores incluidos | No | No | No | No | No | Sí |
| Tamaño | Grande<br>(4,8 x 2,5 cm) | Grande | Mediano<br>(4,5 x 1,8 cm) | Chico<br>(2,1 x 1,75 cm) | Chico | Mediano<br>(4,5 x 1,8 cm) |
| Es de Arduino | No | No | Sí | No | No | Sí |

---

<p class="nota-chica"><strong>COMPARACIÓN PARA LA NAVE</strong></p>

## Qué nos conviene en el vuelo

| Criterio | ESP32 | ESP32-S3 | Nano ESP32 | XIAO ESP32-S3 | ESP32-C3 | Nano 33 BLE |
| --- | --- | --- | --- | --- | --- | --- |
| Entra fácil en el cohete | No (grande) | No (grande) | Sí | Sí | Sí | Sí |
| Ver datos desde el celu | Sí, por WiFi | Sí, por WiFi | Sí, por WiFi | Sí, por WiFi | Sí, por WiFi | Solo por Bluetooth |
| Mide altura y movimiento | No | No | No | No | No | Sí |
| Lugar para sensor, tarjeta y paracaídas | Sí | Sí | Sí | Justo | Justo | Sí, pero sin tarjeta |
| Guarda datos en tarjeta SD | Con módulo | Con módulo | Con módulo | Con módulo | Con módulo | Con módulo |
| Lo conocemos de la facultad | Sí | Parcial | No | No | No | No |
| Documentación oficial de Arduino | No | No | Sí | No | No | Sí |
| Cómo se alimenta | USB, 5V | USB, 5V | USB-C, o VIN de 6 a 21V | USB, 5V | USB, 5V (máx. 5,5V) | USB, 5V, o VIN hasta 21V |
| Voltaje de sus pines | 3,3 V | 3,3 V | 3,3 V | 3,3 V | 3,3 V | 3,3 V |
| Gasto de batería (aprox.) | Alto (WiFi) | Alto (WiFi) | Alto (WiFi) | Alto (WiFi) | Medio (WiFi) | Bajo (Bluetooth BLE) |

---

<p class="nota-chica"><strong>RECOMENDACIÓN</strong></p>

## ¿Cuál elegimos?

<div class="tres-col">
<div class="tarjeta">
<h3>Lo más barato</h3>
<p><strong>ESP32-C3 SuperMini · $7.919</strong></p>
<p>o el ESP32 si queremos WiFi cómodo · $16.990</p>
</div>
<div class="tarjeta">
<h3>Lo más chico con potencia</h3>
<p><strong>XIAO ESP32-S3 · $37.500</strong></p>
</div>
<div class="tarjeta">
<h3>Menos cables y sensores ya puestos</h3>
<p><strong>Nano 33 BLE Sense Rev2 · $119.200</strong></p>
</div>
</div>

Con las placas que tienen WiFi, el sensor de altura, el de movimiento y la tarjeta de memoria se compran aparte. Sumen todo antes de comparar precios.

---

<p class="nota-chica"><strong>SOBRE EL NANO 33</strong></p>

## ¿Qué tenemos que saber antes de elegirlo?

<div class="tres-col">
<div class="tarjeta">
<h3>¿Se programa?</h3>
<ul>
<li>Sí, con el mismo programa de Arduino que ya conocemos</li>
</ul>
</div>
<div class="tarjeta">
<h3>¿Sirven nuestras piezas?</h3>
<ul>
<li>Sí, la mayoría se conecta igual</li>
<li>Algunas cosas hechas solo para ESP32 (como el WiFi) no andan</li>
</ul>
</div>
<div class="tarjeta">
<h3>Cuidado con</h3>
<ul>
<li>Trabaja con 3,3 V: no conectarle nada de 5 V</li>
</ul>
</div>
</div>
