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

**Recomendación para discutir:** empezar con **A**, conservando ambas señales en los ensayos para poder evaluar B o C sobre el mismo caso. Esto no requiere decidir hoy una placa DATA ni incorporar almacenamiento de vuelo. El giroscopio mide giro, no altura: antes de incluirlo habría que mostrar qué duda sobre orientación resolvería. Kalman queda como último paso opcional.

## Cómo comparar sin confundir estimación y detección

En un registro terminado podemos mirar el futuro y señalar la muestra más alta. En el momento del vuelo ese dato todavía no existe. Conviene anotar **dos tiempos distintos**: cuándo estuvo el máximo según la referencia y cuándo hubo evidencia suficiente para declararlo.

- Usar una traza simulada con apogeo conocido y conservar su referencia sin modificar. [OpenRocket](https://openrocket.info/) permite graficar y exportar resultados. Una simulación sirve para comparar métodos, pero no demuestra que la electrónica real funcione.
- Comparar sobre el mismo registro completo, una copia con un pico aislado y otra con un hueco alrededor del máximo. Incluir también un registro que termina mientras todavía asciende: ahí la respuesta esperada es «no hay evidencia de apogeo».
- Para cada caso, anotar si hubo aviso anticipado, omitido o repetido, la diferencia temporal respecto de la referencia y si la evidencia fue insuficiente. No inventar un instante exacto si la referencia solo permite marcar un intervalo.

**Fuentes para interpretar los gráficos:** la documentación de [NumPy sobre el máximo de una serie](https://numpy.org/doc/stable/reference/generated/numpy.argmax.html) aclara que, si varias muestras empatan, se devuelve la primera. La de [SciPy sobre el filtro de mediana](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.median_filter.html) muestra que por defecto se usan muestras a ambos lados: útil para revisar datos ya registrados, pero incluye información futura. Ninguna de estas operaciones constituye por sí sola una validación en vuelo.

## Para cerrar la reunión

- [ ] Elegir **un** método para la primera evaluación y registrar por qué.
- [ ] Acordar qué anticipación o demora sería aceptable y qué casos impedirían dar el ensayo por aprobado.
- [ ] Asignar quién prepara los registros y quién revisa los resultados. Si más adelante se propone una mayoría, documentar primero qué fallas comparten los métodos.
