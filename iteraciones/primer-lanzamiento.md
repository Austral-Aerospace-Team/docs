---
estado: publicado
---

# Primer lanzamiento

**Fuente:** relatos del equipo de electrónica. Fecha y competencia por confirmar.

## Lo reportado

- Había dos placas. **CORE** tenía un altímetro y un acelerómetro para detectar el apogeo. **DATA** tenía su propio altímetro y acelerómetro, además de microSD y antena.
- El equipo había implementado un filtro de Kalman por software y previsto redundancia de ESP: la intención era que DATA tomara el control si fallaba CORE.
- Según el equipo, no se llegó a probar la electrónica antes del lanzamiento. No quedó verificado que la detección ni el relevo entre placas funcionaran.
- El cohete cayó y el paracaídas no se abrió.

## Hipótesis principal del equipo

**Hipótesis (causa probable a confirmar):** el departamento de Electrónica considera que la falla de apertura del paracaídas se debió al montaje mecánico armado el mismo día, sin una etapa de testeo previa, y que eso provocó que la electrónica se desconectara en el despegue.

Esta hipótesis **sigue pendiente de confirmación formal**. No hay registros, fotos ni testimonios cruzados que la demuestren. No es una causa demostrada ni una decisión del equipo.

## Lo que falta saber

- Qué registros, fotos o testimonios quedaron del lanzamiento.
- Qué ocurrió antes de la caída y qué conclusiones permiten sacar esos registros.
- Si la hipótesis del montaje del mismo día y la desconexión en el despegue se puede confirmar o descartar con esa evidencia.

La causa sigue por confirmar.

**Aprendizaje para la [siguiente iteración](base-modular/resumen.md):** el equipo considera que pudo haber sobredimensionado la solución antes de probar la función principal. Es un motivo para revisar el alcance, no una causa demostrada de la falla. La hipótesis del montaje sin ensayo previo refuerza, como propuesta de trabajo, armar y probar el circuito en la mesa antes de volar; ver [requisitos internos de electrónica](base-modular/requisitos-electronica.md).
