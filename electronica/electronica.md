---
estado: publicado
---

# Electrónica

Cada integrante puede seguir una parte distinta del trabajo y volver al mismo reglamento de referencia. Este es el recorrido desde la regla hasta el circuito:

| Paso | Pregunta | Nota que lo registra |
| --- | --- | --- |
| 1. Fuente y requisito | ¿Qué exige esta edición y cómo se comprueba que se cumple? | [Competencia](../plantillas/competencia.md) y [requisito](../plantillas/requisito.md) |
| 2. Módulo y funciones | ¿Qué tiene que hacer este bloque? ¿Qué funciones lo componen y qué intercambia con otros bloques? | [Módulo](../plantillas/modulo.md) |
| 3. Selección concreta | ¿Con qué componente se implementa esa función y por qué se eligió? | [Selección](../plantillas/seleccion.md) |
| 4. Circuito | ¿Dónde está el esquema de esta revisión y qué evidencia hay de su verificación? | [Circuito](../plantillas/circuito.md) |

Un **módulo** agrupa funciones relacionadas. Un **componente abstracto** describe una función dentro del módulo, sin nombre comercial: por ejemplo, «indicador de estado». Una **selección concreta** registra qué pieza implementa esa función. Un módulo puede responder a varios requisitos y un requisito puede necesitar varios módulos.

Los requisitos viven en [Competencias](../competencias/competencias.md). Las notas de módulos, selecciones y circuitos viven dentro de la [iteración](../iteraciones/iteraciones.md) donde se usan. Si una elección necesita guardar su contexto y sus alternativas, enlazá una [decisión](../plantillas/decision.md).

## Iteración actual: base modular

| Módulo | Selección | Estado |
| --- | --- | --- |
| [Sensado](../iteraciones/base-modular/electronica/modulos/mod-001-sensado.md) | [SEL-001 — Altímetro](../iteraciones/base-modular/electronica/selecciones/sel-001-altimetro.md) | Elegido: BMP390 |
| [Sensado](../iteraciones/base-modular/electronica/modulos/mod-001-sensado.md) | [SEL-002 — Acelerómetro](../iteraciones/base-modular/electronica/selecciones/sel-002-acelerometro.md) | Abierto a validación en tierra |
| [Control](../iteraciones/base-modular/electronica/modulos/mod-002-control.md) | [SEL-003 — Controlador](../iteraciones/base-modular/electronica/selecciones/sel-003-controlador.md) | Tres opciones en evaluación |
| [Alimentación](../iteraciones/base-modular/electronica/modulos/mod-003-alimentacion.md) | Sin nota de selección | Sin definir |

Los costos se van a cargar en el [presupuesto](../iteraciones/base-modular/presupuesto.md), todavía en borrador.
