import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { preparar } from './preparar.mjs'

test('solo publica notas autorizadas y retira las que vuelven a borrador', t => {
  const repo = mkdtempSync(join(tmpdir(), 'aat-notas-'))
  t.after(() => rmSync(repo, { recursive: true, force: true }))
  const salida = join(repo, 'web', '.generado')
  mkdirSync(join(repo, 'guias'))
  const nota = join(repo, 'guias', 'alta.md')
  writeFileSync(nota, '---\nestado: "publicado"\n---\n# Alta\n')
  writeFileSync(join(repo, 'guias', 'interna.md'), '---\nestado: vigente\n---\n# Interna\n')
  writeFileSync(join(repo, 'README.md'), '# Ejemplo\n\n```yaml\nestado: publicado\n```\n')
  preparar(repo, salida)
  assert.deepEqual(readdirSync(join(salida, 'notas', 'guias')), ['alta.md'])
  assert.deepEqual(readdirSync(join(salida, 'notas')), ['guias'])
  writeFileSync(nota, '---\nestado: borrador\n---\n# Alta\n')
  preparar(repo, salida)
  assert.deepEqual(readdirSync(join(salida, 'notas')), [])
})

test('agrupa la portada y el menú por carpeta, salvo categoría explícita', t => {
  const repo = mkdtempSync(join(tmpdir(), 'aat-categorias-'))
  t.after(() => rmSync(repo, { recursive: true, force: true }))
  for (const carpeta of ['iteraciones', 'presentaciones']) mkdirSync(join(repo, carpeta))
  writeFileSync(join(repo, 'iteraciones/sensado.md'), '---\nestado: publicado\ncategoria: Electrónica\n---\n# Sensado\n')
  writeFileSync(join(repo, 'presentaciones/equipo.md'), '---\nestado: publicado\narea: Electrónica\nfecha: 2026-12-07\n---\n# Equipo\n')
  const salida = join(repo, 'web/.generado')
  preparar(repo, salida)
  assert.equal(readFileSync(join(salida, 'notas/presentaciones/equipo.md'), 'utf8'), '---\n{"area":"Electrónica","fecha":"2026-12-07"}\n---\n# Equipo\n')
  const menu = JSON.parse(readFileSync(join(salida, 'paginas.json')))
  assert.deepEqual(menu.map(({ text, items }) => [text, items?.[0].link]), [
    ['Electrónica', '/notas/iteraciones/sensado'],
    ['Presentaciones', '/notas/presentaciones/equipo']
  ])
  const portada = readFileSync(join(salida, 'index.md'), 'utf8')
  assert.match(portada, /## Electrónica\n+[-] \[Sensado\]/)
  assert.match(portada, /## Presentaciones\n+[-] \[Equipo\]/)
})

test('copia las imágenes de una carpeta con notas publicadas', t => {
  const repo = mkdtempSync(join(tmpdir(), 'aat-imagenes-'))
  t.after(() => rmSync(repo, { recursive: true, force: true }))
  mkdirSync(join(repo, 'presentaciones', 'img'), { recursive: true })
  mkdirSync(join(repo, 'guias'))
  writeFileSync(join(repo, 'presentaciones/charla.md'), '---\nestado: publicado\n---\n# Charla\n\n![Sensor](img/sensor.jpg)\n')
  writeFileSync(join(repo, 'presentaciones/img/sensor.jpg'), 'foto')
  writeFileSync(join(repo, 'guias/interna.md'), '---\nestado: borrador\n---\n# Interna\n')
  writeFileSync(join(repo, 'guias/oculta.png'), 'no')
  const salida = join(repo, 'web/.generado')
  preparar(repo, salida)
  assert.equal(readFileSync(join(salida, 'notas/presentaciones/img/sensor.jpg'), 'utf8'), 'foto')
  assert.equal(existsSync(join(salida, 'notas/guias/oculta.png')), false)
})
