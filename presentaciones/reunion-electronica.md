---
tipo: presentacion
area: Electrónica
estado: publicado
---

# Detección de apogeo: ¿por dónde empezamos?

Reunión de electrónica · Próximo cohete (base modular)

Lo miramos juntos y salimos con una primera decisión.

---

## Para qué nos juntamos

- Repasar qué le pedimos a la electrónica en esta iteración.
- Mirar juntos tres formas de detectar el apogeo.
- Elegir **una** para probar primero y acordar cómo vamos a saber si funciona.

No traemos una respuesta armada: las propuestas están para discutirlas, cambiarlas o descartarlas.

---

## De dónde venimos

En el [primer lanzamiento](../iteraciones/primer-lanzamiento.md):

- Había dos placas, **CORE** y **DATA**, con altímetro y acelerómetro cada una.
- Se había pensado un filtro de Kalman y un relevo entre placas si CORE fallaba.
- **No llegamos a probar la electrónica antes del vuelo.** El paracaídas no se abrió; la causa sigue sin confirmar.

> Esta vez queremos algo chico que podamos probar de punta a punta antes de sumar complejidad.

---

## Cómo está organizado este repo

- **Competencias:** qué pide cada edición (DACE → LASC → IREC).
- **Iteraciones:** qué decidimos para cada cohete y qué sigue abierto.
- **Electrónica:** el recorrido **requisito → módulo → selección → circuito**.

Escribimos en Obsidian; las notas con `estado: publicado` aparecen en esta web. Esta presentación también es una nota. [Guía de primeros pasos](../guias/primeros-pasos.md).

---

## Qué tiene que hacer la electrónica primero

- **FR-1:** detectar el apogeo, el punto más alto del vuelo.
- **FR-2:** leer un altímetro y un acelerómetro para esa detección.
- **Fuera de esta etapa:** telemetría, almacenamiento, redundancia y Kalman (si lo usamos, va al final).
- **Recuperación es de otro equipo.** Falta que nos digan qué necesitan de nosotros.

[Requisitos de electrónica](../iteraciones/base-modular/requisitos-electronica.md)

---

## Tres módulos: responsabilidades, no placas

| Módulo | Qué hace | Qué tiene adentro (abstracto) |
| --- | --- | --- |
| [Sensado](../iteraciones/base-modular/electronica/modulos/mod-001-sensado.md) | Entrega lecturas e indica si están disponibles | Altímetro, acelerómetro |
| [Control](../iteraciones/base-modular/electronica/modulos/mod-002-control.md) | Interpreta las lecturas e informa la detección | Procesador, método de detección |
| [Alimentación](../iteraciones/base-modular/electronica/modulos/mod-003-alimentacion.md) | Da energía a los otros dos | Fuente y distribución |

Pueden terminar en una placa, en tres o en otra combinación. Eso todavía no está decidido.

---

## Qué queremos poder ver en el banco de pruebas

Para cada ensayo:

1. **Qué leyó** el sistema.
2. **Cuándo** lo leyó.
3. **Cuándo avisó** que detectó el apogeo.

Así podemos distinguir una mala lectura de una mala decisión. No hace falta microSD ni antena en vuelo para esto.

---

## Tres propuestas para detectar el apogeo

- **A · Tendencia de altura**
- **B · Estimación con acelerómetro**
- **C · Altura con contraste de aceleración**

Ninguna está elegida. En las próximas diapositivas vemos cada una.

---

## A · Tendencia de altura

**Idea:** el altímetro mide altura. Mientras el cohete sube, la altura crece; después del apogeo, baja. Detectamos el cambio de subir a bajar.

### Qué aporta
- Mide directamente lo que define el apogeo.
- Fácil de revisar: en un gráfico se ve por qué se disparó.

### Qué puede salir mal
- Un pico aislado de ruido puede parecer el máximo.
- Cerca de la cima la altura cambia poco, y el cambio se confunde con el ruido.

### Para discutir
- ¿Cuánto tiene que bajar, o durante cuántas muestras, para que lo creamos?

---

## B · Estimación con acelerómetro

**Idea:** usar la aceleración para estimar la velocidad vertical. El apogeo es el momento en que esa velocidad pasa de positiva a negativa.

### Qué aporta
- Usa una señal físicamente distinta de la altura.

### Qué puede salir mal
- El acelerómetro no mide velocidad: hay que acumular (integrar) sus lecturas, y cualquier error también se acumula.
- No mide la gravedad como una aceleración más: en reposo marca 1 g y en vuelo libre, casi 0. Para estimar la velocidad hay que tenerlo en cuenta y conocer la orientación del cohete.

### Para discutir
- ¿Lo usamos para decidir o, por ahora, solo para registrar y comparar?

---

## C · Altura con contraste de aceleración

**Idea:** la altura decide (como en A) y la aceleración sirve para revisar si la decisión tiene sentido.

### Qué aporta
- Permite estudiar los casos en que los sensores no coinciden.

### Qué puede salir mal
- Más complejidad. Si los registros no están sincronizados, pueden parecer contradictorios aunque describan el mismo vuelo.
- Usa los mismos datos que A y B: no sería un tercer voto independiente si después votamos por mayoría.

### Para discutir
- ¿Qué haríamos si altura y aceleración no coinciden?

---

## Las tres juntas

| | A · Altura | B · Acelerómetro | C · Altura + contraste |
| --- | --- | --- | --- |
| Sensor principal | Altímetro | Acelerómetro | Altímetro |
| Fácil de interpretar | Sí | Menos | Intermedio |
| Riesgo principal | Ruido cerca del máximo | Error acumulado y orientación | Complejidad y sincronización |
| Necesita lo otro para probarse | No | No | Sí, A y B |

Propuesta para debatir: **empezar por A** y registrar las dos señales, para evaluar B o C más adelante con los mismos datos.

---

## Cómo podríamos probarlas sin volar

- Simular un vuelo en [OpenRocket](https://openrocket.info/) y exportar la altura con su apogeo conocido.
- Pasar por el método el registro completo y copias modificadas:
  - con un **pico aislado** de ruido;
  - con un **hueco** de datos cerca del máximo;
  - que **termina mientras todavía sube**: ahí no debería declarar apogeo.
- Anotar si el aviso fue anticipado, tardío, repetido u omitido.

Una simulación compara métodos; no demuestra que la electrónica real funcione.

---

## Preguntas que no sabemos responder todavía

- ¿Qué anticipación o demora del aviso sería aceptable?
- ¿Qué necesita el equipo de recuperación: una señal, un pulso, otra cosa?
- ¿Hace falta el giroscopio? ¿Qué duda resolvería?
- ¿PCB o placa perforada? ¿Hay sponsor?

Si alguien sabe algo de esto, o conoce a alguien que sepa, es un buen momento para decirlo.

---

## Con qué salimos de la reunión

1. **Un método** para la primera evaluación y por qué lo elegimos.
2. **Un criterio de aprobación:** qué resultados darían el ensayo por bueno.
3. **Responsables:** quién prepara los registros y quién revisa los resultados.

Lo anotamos en la [iteración actual](../iteraciones/base-modular/resumen.md) y en las [propuestas de apogeo](../iteraciones/base-modular/propuestas-apogeo.md).
