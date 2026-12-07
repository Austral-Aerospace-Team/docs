import { readFileSync } from 'node:fs'
import { resolve, dirname, relative } from 'node:path'
import { defineConfig } from 'vitepress'

const fuente = resolve('web/.generado')
const menu = JSON.parse(readFileSync(resolve(fuente, 'paginas.json'), 'utf8'))
const paginas = menu.flatMap(grupo => grupo.items)
// Las vistas previas (WhatsApp, etc.) necesitan la URL absoluta de la imagen; Vercel la expone al compilar.
const sitio = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ''
const publicas = new Set(['index.md', ...paginas.map(({ link }) => link.slice(1) + '.md')])

export default defineConfig({
  lang: 'es-AR',
  title: 'Austral Aerospace Team',
  description: 'Documentación del equipo universitario de cohetería amateur.',
  srcDir: '.generado',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/icono.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/icono.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Austral Aerospace Team' }],
    ['meta', { property: 'og:image', content: `${sitio}/compartir.jpg` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  transformHead: ({ pageData, siteData }) => [
    ['meta', { property: 'og:title', content: pageData.title || siteData.title }],
    ['meta', { property: 'og:description', content: pageData.description || siteData.description }],
    ...(sitio ? [['meta', { property: 'og:url', content: `${sitio}/${pageData.relativePath.replace(/(index)?\.md$/, '')}` }]] : [])
  ],
  themeConfig: {
    nav: [{ text: 'Inicio', link: '/' }],
    sidebar: menu,
    search: { provider: 'local' }
  },
  markdown: {
    config(md) {
      md.core.ruler.push('diapositivas', state => {
        if (!state.env.relativePath?.startsWith('notas/presentaciones/')) return
        const partes = [[]]
        for (const token of state.tokens) {
          if (token.type === 'hr' && token.level === 0) partes.push([])
          else partes.at(-1).push(token)
        }
        const slides = partes.filter(parte => parte.length)
        if (!slides.length) return
        const html = contenido => Object.assign(new state.Token('html_block', '', 0), { content: contenido })
        state.tokens = [
          html(`<VisorPresentacion :total="${slides.length}" v-slot="{ actual }">\n`),
          ...slides.flatMap((parte, i) => [
            html(`<section v-show="actual === null || actual === ${i}">\n`),
            ...parte,
            html('</section>\n')
          ]),
          html('</VisorPresentacion>\n')
        ]
      })
      // El lector conserva el texto de la nota aunque el destino solo exista en Obsidian.
      md.core.ruler.after('inline', 'enlaces-publicados', state => {
        for (const token of state.tokens) {
          let ocultar = false
          for (const hijo of token.children ?? []) {
            if (hijo.type === 'link_open') {
              const href = hijo.attrGet('href')
              if (!href || /^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(href)) continue
              const ruta = decodeURIComponent(href.split(/[?#]/)[0])
              const destino = ruta.startsWith('/') ? resolve(fuente, '.' + ruta) : resolve(dirname(state.env.realPath ?? state.env.path), ruta)
              ocultar = !publicas.has(relative(fuente, destino))
              if (ocultar) {
                hijo.tag = 'span'
                hijo.attrs = null
                hijo.type = 'span_open'
              }
            } else if (hijo.type === 'link_close' && ocultar) {
              hijo.tag = 'span'
              hijo.type = 'span_close'
              ocultar = false
            }
          }
        }
      })
    }
  }
})
