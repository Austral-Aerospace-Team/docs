---
estado: publicado
---

# Colaboración

## Este repo es público

Cualquier persona puede leer todo el repositorio en GitHub, incluidas las notas sin `estado: publicado` y el historial de cambios. Borrar algo después no lo saca del historial.

No subas:

- contraseñas, tokens, claves de API ni archivos de configuración con credenciales;
- datos personales: teléfonos, correos, documentos, direcciones ni datos médicos;
- acuerdos o montos con sponsors, presupuestos internos o información que un tercero compartió con el equipo en confianza;
- documentos de competencias o proveedores cuya difusión no esté permitida. Enlazá la fuente oficial en lugar de copiarla.

Si tenés dudas, preguntá antes de subirlo. Si algo sensible ya se subió, avisá enseguida: además de borrarlo, hay que cambiar la credencial o pedir que se limpie el historial.

## Dónde escribir

- **Reglamento y requisito:** en la edición correspondiente de [Competencias](../competencias/competencias.md). Citá la fuente oficial, su versión y la sección; si el equipo agrega un requisito propio, marcá ese origen.
- **Módulo, selección y circuito:** dentro de `iteraciones/<nombre>/electronica/`, en `modulos/`, `selecciones/` y `circuitos/`, respectivamente. Anotá las funciones abstractas en el módulo. Creá la nota de la selección cuando haya una opción concreta que registrar.
- **Decisión de una iteración:** en `iteraciones/<nombre>/decisiones/`. Dejá en la nota técnica el resumen que hace falta para leerla y enlazá la decisión para ver el contexto y las alternativas.

Usá las [plantillas](plantillas.md) para arrancar. El nombre del archivo va en minúsculas, sin tildes y separado por guiones: `req-001-entrega-del-informe.md`, por ejemplo. Usá `req`, `mod`, `sel`, `cir` y `dec` según el tipo; el número solo tiene que ser único para ese tipo dentro de la edición o iteración. La ruta completa distingue notas de distintas versiones.

## Cómo escribir

- Empezá por dos líneas que expliquen qué registra la nota y por qué importa. Mantené los datos en su nota de origen; enlazá esa nota si necesitás referirte a ellos.
- La convención es `borrador` → `en-revision` → `vigente`. `vigente` indica que el equipo lo revisó y lo usa como referencia. Si algo se reemplaza, marcá `reemplazado` y enlazá la nota nueva.
- Usá `Por confirmar` para lo que todavía no se sabe. En **Pendientes**, anotá la pregunta y quién la está siguiendo si ya hay alguien. Una propuesta no cuenta como decisión aprobada; un método de verificación tampoco cuenta como resultado.

## Publicar en la web

Cuando el equipo quiera compartir una nota públicamente, cambiá su propiedad `estado` a `publicado`. Si todavía no tiene propiedades, agregá este bloque al principio del archivo:

```yaml
---
estado: publicado
---
```

Conservá las demás propiedades que ya tenga la nota. En el próximo despliegue aparecerá en la web; cualquier otro estado (incluido `vigente`) o la falta de estado la deja afuera. Para retirarla del sitio actual, cambiá el estado y volvé a desplegar. Un enlace a otra nota no la publica: en la web se muestra su texto sin enlace hasta que esa nota también sea pública. El mapa Canvas queda para Obsidian.

La portada y el menú agrupan las notas por carpeta. Para que una nota aparezca en otra sección sin moverla, agregá por ejemplo `categoria: Electrónica` junto a `estado`.

## Presentaciones

Creá un Markdown en `presentaciones/`, con la misma propiedad `estado: publicado`. Poné un título `#` en la primera diapositiva y un título `##` en las siguientes. Separalas con una línea `---`, dejando una línea en blanco antes y después. Podés usar listas y enlaces a notas del equipo como en cualquier otra página.

La plantilla muestra el logo, el área, la fecha y el número de diapositiva. Indicá el área con `area: Electrónica`. Si agregás `fecha: AAAA-MM-DD`, se muestra esa fecha; si no, aparece la del día en que se presenta. El logo completo de la portada está en `web/.vitepress/theme/logo.png` y el emblema del encabezado, en `emblema.png` dentro de esa misma carpeta.

En la web, abrí la presentación y elegí **Presentar**. Avanzá o retrocedé con las flechas o los botones; **Esc** o **Salir** vuelve a la lectura. Tenés un [ejemplo para la reunión de electrónica](../presentaciones/reunion-electronica.md) y la presentación de [selección y uso del altímetro](../presentaciones/altimetro-seleccion-uso.md).

## Cómo trabajar en paralelo

1. Antes de editar, avisá qué nota o módulo vas a tomar. Indicá quién coordina cada módulo en su nota.
2. Trabajá en una rama por tema. Si cambia una interfaz (lo que un módulo recibe o entrega), avisá a quienes editan los módulos relacionados.
3. Abrí un pull request (PR) con qué cambió y por qué. Pedile revisión a otra persona del equipo, especialmente si el cambio afecta requisitos compartidos o interfaces.
4. Enlazá cada nota nueva desde su nota padre. Si cambiás un nombre o movés un archivo, actualizá los enlaces que apuntaban ahí y comprobá que se puedan abrir.

Si trabajás con un agente de IA, las instrucciones para editar la bóveda están en [AGENTS.md](../AGENTS.md).
