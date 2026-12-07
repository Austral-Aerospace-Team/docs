# Colaboración

## Dónde escribir

- **Reglamento y requisito:** en la edición correspondiente de [Competencias](../competencias/competencias.md). Citá la fuente oficial, su versión y la sección; si el equipo agrega un requisito propio, marcá ese origen.
- **Módulo, selección y circuito:** dentro de `iteraciones/<nombre>/electronica/`, en `modulos/`, `selecciones/` y `circuitos/`, respectivamente. Anotá las funciones abstractas en el módulo. Creá la nota de la selección cuando haya una opción concreta que registrar.
- **Decisión de una iteración:** en `iteraciones/<nombre>/decisiones/`. Dejá en la nota técnica el resumen que hace falta para leerla y enlazá la decisión para ver el contexto y las alternativas.

Usá las [plantillas](plantillas.md) para arrancar. El nombre del archivo va en minúsculas, sin tildes y separado por guiones: `req-001-entrega-del-informe.md`, por ejemplo. Usá `req`, `mod`, `sel`, `cir` y `dec` según el tipo; el número solo tiene que ser único para ese tipo dentro de la edición o iteración. La ruta completa distingue notas de distintas versiones.

## Cómo escribir

- Empezá por dos líneas que expliquen qué registra la nota y por qué importa. Mantené los datos en su nota de origen; enlazá esa nota si necesitás referirte a ellos.
- La convención es `borrador` → `en-revision` → `vigente`. `vigente` indica que el equipo lo revisó y lo usa como referencia. Si algo se reemplaza, marcá `reemplazado` y enlazá la nota nueva.
- Usá `Por confirmar` para lo que todavía no se sabe. En **Pendientes**, anotá la pregunta y quién la está siguiendo si ya hay alguien. Una propuesta no cuenta como decisión aprobada; un método de verificación tampoco cuenta como resultado.

## Cómo trabajar en paralelo

1. Antes de editar, avisá qué nota o módulo vas a tomar. Indicá quién coordina cada módulo en su nota.
2. Trabajá en una rama por tema. Si cambia una interfaz (lo que un módulo recibe o entrega), avisá a quienes editan los módulos relacionados.
3. Abrí un pull request (PR) con qué cambió y por qué. Pedile revisión a otra persona del equipo, especialmente si el cambio afecta requisitos compartidos o interfaces.
4. Enlazá cada nota nueva desde su nota padre. Si cambiás un nombre o movés un archivo, actualizá los enlaces que apuntaban ahí y comprobá que se puedan abrir.

Si trabajás con un agente de IA, las instrucciones para editar la bóveda están en [AGENTS.md](../AGENTS.md).
