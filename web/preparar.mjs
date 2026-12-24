import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join } from 'node:path'
import { parse } from 'yaml'

const categorias = new Map([
  ['guias', 'Guías'],
  ['competencias', 'Competencias'],
  ['iteraciones', 'Iteraciones'],
  ['electronica', 'Electrónica'],
  ['presentaciones', 'Presentaciones']
])

const imagenes = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'])

function* archivos(dir, carpeta = '') {
  for (const entrada of readdirSync(join(dir, carpeta), { withFileTypes: true })) {
    if (entrada.name.startsWith('.') || entrada.name === 'node_modules') continue
    const ruta = join(carpeta, entrada.name)
    if (entrada.isDirectory() && ruta !== 'web') yield* archivos(dir, ruta)
    if (entrada.isFile() && ruta.endsWith('.md')) yield ruta
  }
}

function* recursos(dir, carpeta = '') {
  for (const entrada of readdirSync(join(dir, carpeta), { withFileTypes: true })) {
    if (entrada.name.startsWith('.') || entrada.name === 'node_modules') continue
    const ruta = join(carpeta, entrada.name)
    if (entrada.isDirectory() && ruta !== 'web') yield* recursos(dir, ruta)
    if (entrada.isFile() && imagenes.has(extname(entrada.name).toLowerCase())) yield ruta
  }
}

export function preparar(repo, salida) {
  rmSync(salida, { recursive: true, force: true })
  mkdirSync(join(salida, 'notas'), { recursive: true })
  // VitePress sirve los estáticos desde srcDir/public, que se regenera en cada build.
  if (existsSync(join(repo, 'web/public'))) cpSync(join(repo, 'web/public'), join(salida, 'public'), { recursive: true })
  const grupos = new Map()
  const carpetasPublicadas = new Set()
  for (const ruta of archivos(repo)) {
    const nota = readFileSync(join(repo, ruta), 'utf8')
    const cabecera = nota.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$(?:\n|$)/m)
    if (!cabecera || cabecera.index !== 0) continue
    const propiedades = parse(cabecera[1])
    if (propiedades?.estado !== 'publicado') continue
    const cuerpo = nota.slice(cabecera[0].length)
    const archivo = join(salida, 'notas', ruta)
    mkdirSync(dirname(archivo), { recursive: true })
    // Solo pasan a la web las propiedades que muestra la plantilla de presentaciones.
    const visibles = Object.fromEntries(['area', 'fecha'].filter(k => propiedades[k] != null).map(k => [k, String(propiedades[k])]))
    writeFileSync(archivo, Object.keys(visibles).length ? `---\n${JSON.stringify(visibles)}\n---\n${cuerpo}` : cuerpo)
    carpetasPublicadas.add(ruta.includes('/') ? ruta.split('/')[0] : '')
    const titulo = cuerpo.match(/^# (.+)$/m)?.[1].trim() || basename(ruta, '.md')
    const carpeta = ruta.includes('/') ? ruta.split('/')[0] : 'guias'
    const categoria = propiedades.categoria?.trim() || categorias.get(carpeta) || carpeta
    if (!grupos.has(categoria)) grupos.set(categoria, [])
    grupos.get(categoria).push({ text: titulo, link: `/notas/${ruta.slice(0, -3)}` })
  }
  // Las imágenes relativas de una nota publicada tienen que viajar con ella:
  // Obsidian las abre al lado del Markdown y VitePress solo ve web/.generado.
  for (const ruta of recursos(repo)) {
    const carpeta = ruta.includes('/') ? ruta.split('/')[0] : ''
    if (!carpetasPublicadas.has(carpeta)) continue
    const destino = join(salida, 'notas', ruta)
    mkdirSync(dirname(destino), { recursive: true })
    cpSync(join(repo, ruta), destino)
  }

  const menu = []
  const inicio = ['# Austral Aerospace Team', '', 'Documentación del equipo universitario de cohetería amateur.', '']
  for (const categoria of new Set([...categorias.values(), ...grupos.keys()])) {
    if (!grupos.has(categoria)) continue
    const items = grupos.get(categoria).sort((a, b) => a.text.localeCompare(b.text, 'es'))
    menu.push({ text: categoria, collapsed: false, items })
    inicio.push(`## ${categoria}`, '')
    for (const { text, link } of items) {
      const etiqueta = text.replace(/[\\[\]]/g, '\\$&')
      inicio.push(`- [${etiqueta}](<${encodeURI(link)}.md>)`)
    }
    inicio.push('')
  }
  if (!menu.length) inicio.push('Todavía no hay notas publicadas.')
  writeFileSync(join(salida, 'paginas.json'), JSON.stringify(menu))
  writeFileSync(join(salida, 'index.md'), inicio.join('\n') + '\n')
}

if (import.meta.main) preparar(process.cwd(), 'web/.generado')
