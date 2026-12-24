---
estado: publicado
---

# Austral Aerospace Team

Documentación del equipo universitario de cohetería amateur: qué pide cada competencia, qué estamos trabajando y por qué tomamos cada decisión.

## Empezá acá

- **Para recorrer el mapa:** en Obsidian, elegí **Abrir carpeta como bóveda**, seleccioná la raíz de este repo y abrí [Mapa.canvas](Mapa.canvas). También podés abrir la vista de gráfico para explorar los enlaces entre notas a medida que crezca la bóveda.
- **Si recién te sumás:** leé la [guía de primeros pasos](guias/primeros-pasos.md). Incluye un ejemplo de cómo seguir un requisito aunque todavía no conozcas electrónica.
- **Si vas a escribir:** seguí la [guía de colaboración](guias/colaboracion.md) y elegí una [plantilla](guias/plantillas.md).

## Mapa de notas

| Si buscás… | Abrí… |
| --- | --- |
| Ediciones, fuentes oficiales y requisitos, incluso de competencias de simulación | [Competencias](competencias/competencias.md) |
| El alcance, las decisiones y la evidencia de cada versión | [Iteraciones](iteraciones/iteraciones.md) |
| Cómo pasar de un requisito a un circuito | [Electrónica](electronica/electronica.md) |
| Diapositivas de las reuniones de Electrónica | [Electrónica: qué vamos a probar primero](presentaciones/reunion-electronica.md) · [Selección de acelerómetro](presentaciones/seleccion-acelerometro.md) · [Selección y uso del altímetro](presentaciones/altimetro-seleccion-uso.md) · [Opciones de microcontrolador](presentaciones/opciones-microcontrolador.md) |

Las notas usan Markdown y enlaces relativos: también podés recorrerlas desde GitHub o un editor de texto.

## Web del equipo

Para publicar una nota, poné `estado: publicado` en sus propiedades de Obsidian. La [guía de colaboración](guias/colaboracion.md#publicar-en-la-web) incluye un ejemplo. La portada, el menú y el buscador se generan con esas notas.

- **Vista previa local:** con Bun, ejecutá `bun install --frozen-lockfile`, `bun run build` y `bun run preview`. Abrí la dirección que aparece en la terminal. Repetí el build después de editar las notas.
- **Vercel:** importá este repositorio y dejá la raíz del proyecto en `.`. `vercel.json` configura la instalación con Bun, la compilación y la carpeta de salida. Cada push a la rama de producción vuelve a generar el sitio.
- **Repo público:** todo lo que se sube a este repositorio se puede leer en GitHub, aunque la nota no tenga `estado: publicado`. Ese estado solo elige qué notas muestra la web. No subas información sensible; ver la [guía de colaboración](guias/colaboracion.md#este-repo-es-publico).
