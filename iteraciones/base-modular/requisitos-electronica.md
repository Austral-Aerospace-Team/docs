---
tipo: requisitos-internos
categoria: Electrónica
estado: publicado
---

# Requisitos internos de electrónica — base modular

**Origen:** lista definida por el departamento de electrónica para el [próximo cohete](resumen.md). Los identificadores conservan el orden de la lista original. Cuando se confirme el reglamento aplicable, enlazar cada cláusula con el requisito que afecte.

## FR — Qué debe hacer el sistema

| ID | Función necesaria |
| --- | --- |
| FR-1 | Detectar el apogeo (el punto más alto del vuelo). Es la primera prioridad del sistema de control. |
| FR-2 | Obtener lecturas de un altímetro y un acelerómetro para la detección de apogeo. |
| FR-3 | Recuperación está a cargo de otro equipo. Queda pendiente que ese equipo indique qué necesita de electrónica; recién entonces se definirá si corresponde una función electrónica y cuál. |
| FR-4 | Alimentar la electrónica del cohete. |

El altímetro previsto para FR-2 es, en esta etapa, un **barómetro**: se eligió el BMP390 ([SEL-001](electronica/selecciones/sel-001-altimetro.md)). Esa lectura exige [puertos estáticos](puertos-estaticos.md) hacia el exterior. La selección del acelerómetro sigue abierta ([SEL-002](electronica/selecciones/sel-002-acelerometro.md)). La detección de FR-1 se discute en [propuestas de apogeo](propuestas-apogeo.md).

## NFR — Qué condiciones debe cumplir

| ID    | Condición                                                                                                                                                                                    |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-1 | La arquitectura debe ser modular.                                                                                                                                                            |
| NFR-2 | Las placas deben poder ponerse y sacarse de un tubo, donde quedan apiladas una encima de otra con separación entre ellas. El tubo con las placas se instala como conjunto dentro del cohete. |
| NFR-3 | El montaje debe ser fácil, seguro y robusto.                                                                                                                                                 |
| NFR-4 | La distribución de la electrónica debe entrar en el espacio disponible. Faltan las medidas.                                                                                                  |
| NFR-5 | Probar el sistema de punta a punta en distintos entornos. Falta definir los entornos y los criterios de aprobación; todavía no hay resultados registrados.                                   |
| NFR-6 | Mantener versionado. Falta definir qué elementos se versionan juntos.                                                                                                                        |

### Ensayo en tierra

Como parte de **NFR-5**, en una misma prueba el equipo debe poder observar **qué leyó el sistema, cuándo lo leyó y cuándo Control informó el apogeo** (o si no hubo aviso). Así se puede distinguir un problema en la lectura de uno en la interpretación. Queda por acordar cómo se van a observar esos datos y qué resultado se considerará aprobado.

Es una capacidad de ensayo: no exige una cuarta placa, una microSD, una antena ni almacenamiento de datos en vuelo.

**Propuesta de ensayos para el altímetro**, todavía sin resultados:

- Reproducir una traza de altura de OpenRocket, o un perfil equivalente, y ver cuándo el método declara apogeo.
- Provocar un cambio de presión en la mesa (jeringa o cámara, o un ascenso real en ascensor o escaleras) y comprobar que la altura se mueve en el sentido esperado.
- Sacudir y golpear el conjunto ya montado, y verificar continuidad de alimentación, sensores y disparo.

Ninguno de estos ensayos reemplaza el criterio de aprobación, que sigue pendiente.

## Estrategia de trabajo acordada

**Acuerdo de trabajo del departamento de Electrónica** (sesión de trabajo; no congela placa ni componente):

1. Primero armar, validar y testear el circuito en la mesa.
2. Trabajar el montaje mecánico en paralelo.
3. Dejar el diseño final de la PCB para cuando los otros departamentos congelen las dimensiones (`NFR-4`) y la interfaz con Recuperación (`FR-3`).

**Buena práctica propuesta:** ir cerrando el esquemático (por ejemplo en KiCad) en paralelo, para acelerar el layout cuando existan las medidas.

**Regla dura de montaje (NFR-3), para cualquier vuelo:** nunca volar protoboard ni jumpers sueltos. Todo soldado; conectores con traba; batería sujeta mecánicamente; pruebas de sacudida, vibración y continuidad antes de volar. El [primer lanzamiento](../primer-lanzamiento.md) deja como hipótesis, todavía sin confirmar, que un montaje sin ensayo previo pudo desconectar la electrónica en el despegue.

## Contrato mínimo de interfaz

**Propuesta:** Electrónica define y envía un **contrato mínimo de interfaz** a Estructura y a Recuperación, para destrabar el diseño sin quedar bloqueados a la espera de `NFR-4` y `FR-3`.

Ese contrato todavía no está escrito. Como mínimo, la propuesta es pedir:

- A **Estructura:** volumen disponible, forma de fijación, y puertos estáticos según [esta nota](puertos-estaticos.md).
- A **Recuperación:** qué señal o pulso necesitan para el disparo (`FR-3`), duración y niveles eléctricos cuando los conozcan.

Hasta que ese contrato exista y los otros departamentos respondan, las medidas y la interfaz siguen `Por confirmar`.

## Puertos estáticos

El barómetro necesita ver la presión exterior. La propuesta de área de venteo, cantidad y ubicación de agujeros, sellado y protección contra la luz está en [puertos estáticos](puertos-estaticos.md). Cualquier diámetro de ejemplo es un orden de magnitud sujeto a las medidas finales de `NFR-4`.

## Mejoras deseables

- Telecomunicación y/o almacenamiento de datos.
- Redundancia en sistemas críticos.
- Bahía de montaje de placas.
- Mayor robustez de la fuente de alimentación.
- Protección del sistema frente a picos y ruido eléctrico.

El [respaldo de apogeo en dos niveles](propuestas-apogeo.md#respaldo-independiente-en-or) es una propuesta aparte: el nivel 1 (timer) puede discutirse pronto; el nivel 2 (canales independientes) apunta a LASC o IREC.

## Decisiones pendientes

- **Fabricación:** ¿placa de circuito impreso (PCB) o placa perforada? Falta confirmar si hay un patrocinador para la fabricación. Mientras tanto, el esquemático puede avanzarse; el layout final espera `NFR-4` y `FR-3`.
- **Reglamento:** ¿a qué edición y categoría se presentará esta iteración? Revisar las [fuentes de las competencias](../../competencias/competencias.md) antes de fijar requisitos externos.
- **Interfaz:** redactar y enviar el contrato mínimo a Estructura y Recuperación.
- **Puertos estáticos:** [hablar con Pomi](puertos-estaticos.md#pendientes), jefe del equipo, para coordinar y aprobar los orificios en el fuselaje. Acordar con Estructura el detalle cuando existan las medidas.
- **Controlador:** elegir entre ESP32, ESP32-S3 y XIAO ESP32-S3 según presupuesto, espacio y peso (`NFR-4`). Ver [SEL-003](electronica/selecciones/sel-003-controlador.md).
- **Acelerómetro:** validar en tierra y cerrar la selección para el vuelo. Ver [SEL-002](electronica/selecciones/sel-002-acelerometro.md).
- **Alimentación:** investigar a fondo las opciones debatidas. Ver [MOD-003](electronica/modulos/mod-003-alimentacion.md#pendientes).
- **Presupuesto:** cargar costos verificados en el [borrador de presupuesto](presupuesto.md).
