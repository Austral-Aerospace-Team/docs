---
tipo: propuesta
categoria: Electrónica
estado: publicado
revision: en-revision
---

# Apogeo: ¿qué método evaluamos primero?

**Decisión pendiente para la próxima reunión de electrónica:** elegir un primer método para evaluar [FR-1 y FR-2](requisitos-electronica.md). La función termina en informar que se detectó el apogeo; la interfaz con recuperación se definirá con ese equipo.

| Propuesta | ¿En qué se basa? | Qué aporta | Qué puede salir mal |
| --- | --- | --- | --- |
| A. Tendencia de altura | Usar el altímetro para reconocer el paso de ascenso a descenso. | Mide directamente la variable que define el apogeo. Es fácil explicar en un gráfico por qué se marcó un evento. | Un pico aislado puede parecer el punto más alto. Cerca de una cima plana cuesta distinguir el cambio del ruido. |
| B. Estimación inercial | Usar el historial del acelerómetro para estimar cómo cambia la velocidad vertical. | Permite investigar una señal físicamente distinta de la altura. | El acelerómetro no mide velocidad. Una lectura de aceleración nula no identifica el apogeo; la orientación y los errores acumulados complican la estimación. |
| C. Altura con contraste inercial | Tomar la altura como indicio principal y comparar la interpretación con el registro de aceleración. | Permite estudiar desacuerdos concretos entre sensores. | Agrega complejidad; si los registros no están sincronizados, pueden parecer contradictorios aunque describan el mismo movimiento. Comparte datos con A y B: no sería un tercer voto independiente. |

**Recomendación para discutir:** empezar con **A**, conservando ambas señales en los ensayos para poder evaluar B o C sobre el mismo caso. El punto de partida propuesto es un único sensor simple: el **altímetro barométrico**. Recién después se sumarían métodos físicamente no correlacionados. Esto no requiere decidir hoy una placa DATA ni incorporar almacenamiento de vuelo. El giroscopio mide giro, no altura: antes de incluirlo habría que mostrar qué duda sobre orientación resolvería. Kalman queda como último paso opcional.

La [presentación de selección y uso del altímetro](../../presentaciones/altimetro-seleccion-uso.md) reúne las alternativas de sensor y el uso práctico en el cohete. El sensor ya está elegido: BMP390, con BMP388 como plan B ([SEL-001](electronica/selecciones/sel-001-altimetro.md)). El método de detección sigue pendiente.

## Enfoque multi-método: votación ponderada, no unanimidad

**Propuesta para una etapa posterior** (no es una decisión vigente): cuando haya más de un método, declarar el apogeo con **votación ponderada con umbral**. Cada método aporta un OK con un peso calibrado; el disparo ocurre cuando la suma alcanza el umbral acordado.

Ese enfoque **no es lógica AND** (unanimidad). Pedir que todos los métodos coincidan reduce la confiabilidad: una falla en un solo sensor veta el disparo, aunque los demás indiquen apogeo.

Todavía no están definidos los pesos, el umbral ni qué fallas comparte cada método. Varios métodos no implican necesariamente varias placas ni mediciones independientes. C, por ejemplo, comparte datos con A y B: no sería un voto independiente.

## Asimetría del timing

**Hecho de física del vuelo, para usar como criterio de discusión:** el error de timing no es simétrico.

- Disparar **demasiado temprano**, durante el ascenso a alta velocidad, es peor que un pequeño retardo después del apogeo.
- Un retardo de aproximadamente **0,5 a 1 s** después del apogeo implica una velocidad vertical aproximada `v = g · t ≈ 5 a 10 m/s`, manejable para recuperación. El valor exacto depende de la trayectoria; es un orden de magnitud, no un resultado de ensayo.
- Un **falso negativo total** (nunca declarar apogeo) produce caída balística.

Por eso la propuesta de detección acepta declarar el apogeo un poco después del máximo, y bloquea el disparo durante el ascenso.

## Arquitectura recomendada para el canal barométrico

**Propuesta** para el primer método (tendencia de altura). Los números son ejemplos de partida para ensayar; no son umbrales aprobados.

Máquina de estados en cuatro etapas:

1. **`PAD`:** tomar la referencia de presión `P0` y detectar el despegue por umbral de altura o de aceleración.
2. **`BOOST / LOCKOUT`:** bloquear el disparo durante el tiempo de quemado del motor más un margen. Ese bloqueo también cubre el tramo transónico si alguna vez aplicara a este cohete. El tiempo de quemado de esta iteración está `Por confirmar`.
3. **`COAST`:** filtrar con mediana de 3 a 5 muestras y un promedio móvil o EMA, a unos 25–50 Hz. Mantener `h_max`. Declarar apogeo recién después de `N` muestras consecutivas en descenso (ejemplo: 200–400 ms) y de una caída mínima `Δh` de unos 2–3 m por debajo de `h_max`.
4. **`APOGEE`:** emitir un pulso de disparo fijo, según la interfaz que defina Recuperación (`FR-3`, todavía pendiente).

El filtro de mediana en vuelo usa solo muestras ya leídas. La documentación de SciPy citada más abajo describe un filtro centrado, útil para revisar un registro terminado.

### Respaldo independiente en OR

**Propuesta:** el canal principal y el respaldo se combinan en **OR**: cualquiera de los dos puede disparar. Hay dos niveles posibles; ninguno está elegido.

| Nivel | Qué es | Qué cubre | Límite |
| --- | --- | --- | --- |
| 1 · Timer en el mismo micro | Timer de respaldo basado en el tiempo de apogeo de OpenRocket más un margen. Rápido y económico; pensado para DACE. | Protege contra falla del barómetro o del puerto estático. | No protege contra falla del micro ni de la batería. |
| 2 · Dos canales independientes | Dos canales físicamente independientes en paralelo: batería, barómetro y disparo separados (por ejemplo, placa propia más un altímetro COTS). El secundario va demorado **+1 a +2 s**. Pensado como redundancia real para LASC o IREC. | Cubre también fallas de un micro o de una batería, si cada canal es de verdad independiente. | Más masa, más interfaz y más trabajo de integración. El modelo COTS no está elegido. |

El nivel 1 no reemplaza al nivel 2. El nivel 2 no forma parte de la primera versión mínima, salvo que el equipo lo decida.

## Cómo comparar sin confundir estimación y detección

En un registro terminado podemos mirar el futuro y señalar la muestra más alta. En el momento del vuelo ese dato todavía no existe. Conviene anotar **dos tiempos distintos**: cuándo estuvo el máximo según la referencia y cuándo hubo evidencia suficiente para declararlo.

- Usar una traza simulada con apogeo conocido y conservar su referencia sin modificar. [OpenRocket](https://openrocket.info/) permite graficar y exportar resultados. Una simulación sirve para comparar métodos, pero no demuestra que la electrónica real funcione.
- Comparar sobre el mismo registro completo, una copia con un pico aislado y otra con un hueco alrededor del máximo. Incluir también un registro que termina mientras todavía asciende: ahí la respuesta esperada es «no hay evidencia de apogeo».
- Para cada caso, anotar si hubo aviso anticipado, omitido o repetido, la diferencia temporal respecto de la referencia y si la evidencia fue insuficiente. No inventar un instante exacto si la referencia solo permite marcar un intervalo.
- Distinguir un aviso un poco tardío (aceptable dentro del criterio que se acuerde) de un aviso durante el ascenso o de un aviso omitido.

**Fuentes para interpretar los gráficos:** la documentación de [NumPy sobre el máximo de una serie](https://numpy.org/doc/stable/reference/generated/numpy.argmax.html) aclara que, si varias muestras empatan, se devuelve la primera. La de [SciPy sobre el filtro de mediana](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.median_filter.html) muestra que por defecto se usan muestras a ambos lados: útil para revisar datos ya registrados, pero incluye información futura. Ninguna de estas operaciones constituye por sí sola una validación en vuelo.

## Para cerrar la reunión

- [ ] Elegir **un** método para la primera evaluación y registrar por qué.
- [ ] Acordar qué anticipación o demora sería aceptable y qué casos impedirían dar el ensayo por aprobado. Tener en cuenta la asimetría: un disparo temprano en ascenso es peor que un retardo corto después del apogeo.
- [ ] Asignar quién prepara los registros y quién revisa los resultados. Si más adelante se propone votación ponderada, documentar primero qué fallas comparten los métodos, los pesos y el umbral. No usar unanimidad (AND) como criterio de disparo.
- [ ] Decidir si el timer de respaldo (nivel 1) entra en la primera versión de prueba en la mesa.
