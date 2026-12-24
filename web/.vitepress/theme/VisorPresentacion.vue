<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { useData } from 'vitepress'
import emblema from './emblema.png'
import logo from './logo.png'

const props = defineProps({ total: { type: Number, required: true } })
const { frontmatter, page } = useData()
const dialogo = ref(null)
const actual = ref(null)
let pantallaPropia = false

// Sin `fecha` en la nota, se muestra el día en que se presenta.
const fecha = computed(() => {
  const valor = frontmatter.value.fecha
  const dia = valor ? new Date(`${valor}T00:00`) : new Date()
  return dia.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })
})

function abrir() {
  actual.value = 0
  if (!dialogo.value.open) dialogo.value.showModal()
  const pedir = dialogo.value.requestFullscreen || dialogo.value.webkitRequestFullscreen
  if (!document.fullscreenElement && !document.webkitFullscreenElement && pedir) {
    pantallaPropia = true
    Promise.resolve(pedir.call(dialogo.value)).catch(() => { pantallaPropia = false })
  }
}

function salir() {
  actual.value = null
  const salirFs = document.exitFullscreen || document.webkitExitFullscreen
  if (pantallaPropia && (document.fullscreenElement || document.webkitFullscreenElement) && salirFs) {
    Promise.resolve(salirFs.call(document)).catch(() => {})
  }
  pantallaPropia = false
}

function avanzar(delta) {
  actual.value = Math.max(0, Math.min(props.total - 1, actual.value + delta))
  dialogo.value.querySelector('article').scrollTop = 0
}

onBeforeUnmount(() => {
  if (dialogo.value?.open) salir()
})
</script>

<template>
  <button class="iniciar" type="button" @click="abrir">▶ Presentar</button>
  <div v-if="actual === null" class="lectura">
    <slot :actual="null" />
  </div>
  <dialog ref="dialogo" aria-label="Modo presentación" @close="salir"
    @keydown.left.prevent="avanzar(-1)" @keydown.right.prevent="avanzar(1)"
    @keydown.space.prevent="avanzar(1)" @keydown.esc.prevent="dialogo.close()">
    <template v-if="actual !== null">
      <div class="diapo" :class="{ portada: actual === 0 }">
        <header>
          <img :src="emblema" alt="">
          <span class="equipo">Austral Aerospace Team</span>
          <span v-if="frontmatter.area" class="area">{{ frontmatter.area }}</span>
          <time>{{ fecha }}</time>
        </header>
        <img v-if="actual === 0" class="logo-portada" :src="logo" alt="Logo de Austral Aerospace Team">
        <article @click="$event.target.closest('a') && dialogo.close()">
          <slot :actual="actual" />
        </article>
        <footer>
          <span>{{ page.title }}</span>
          <span class="numero" aria-live="polite">{{ actual + 1 }} / {{ total }}</span>
        </footer>
      </div>
      <nav class="controles" aria-label="Diapositivas">
        <button type="button" :disabled="actual === 0" @click="avanzar(-1)">← Anterior</button>
        <button type="button" :disabled="actual === total - 1" @click="avanzar(1)">Siguiente →</button>
        <button type="button" @click="dialogo.close()">Salir</button>
      </nav>
    </template>
  </dialog>
</template>

<style scoped>
button { padding: .35rem .8rem; border: 1px solid var(--vp-c-divider); border-radius: .4rem; }
button:disabled { opacity: .4; }
.iniciar { margin-bottom: 1.25rem; color: var(--vp-c-brand-1); font-weight: 600; }

/* Lectura: cada diapositiva como una tarjeta numerada. */
.lectura { counter-reset: diapo; }
.lectura :deep(section) {
  counter-increment: diapo; position: relative; margin: 0 0 1.5rem; padding: 1.75rem 1.75rem 1rem;
  border: 1px solid var(--vp-c-divider); border-top: 4px solid #6fa3d8; border-radius: .6rem;
}
.lectura :deep(section)::before {
  content: counter(diapo); position: absolute; top: .5rem; right: .9rem;
  font-size: .8rem; color: var(--vp-c-text-3);
}
.lectura :deep(section h1), .lectura :deep(section h2) { margin-top: 0; padding-top: 0; border: 0; }
.lectura :deep(img) { display: block; max-width: 100%; max-height: 360px; width: auto; height: auto; margin: .85rem auto; border-radius: .5rem; }
.lectura :deep(.dos-col) { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; align-items: center; margin: .75rem 0; }
.lectura :deep(.tres-col) { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; align-items: stretch; margin: .75rem 0; }
.lectura :deep(.tarjeta) { border: 1px solid var(--vp-c-divider); border-radius: .6rem; padding: 1rem; background: var(--vp-c-bg-soft); font-size: .92em; }
.lectura :deep(.tarjeta.destacada) { border-color: #e0a526; border-width: 2px; }
.lectura :deep(.tarjeta h3) { margin-top: 0; margin-bottom: .5rem; }
.lectura :deep(.tres-col img) { max-height: 180px; }
.lectura :deep(.nota-chica) { font-size: .82em; color: var(--vp-c-text-2); margin-top: .75rem; }

/* Presentación: lienzo 16:9 con colores propios, independiente del tema del sitio. */
dialog[open],
dialog:fullscreen {
  position: fixed; inset: 0; width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;
  padding: 0; border: 0; background: #05090f; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: .5rem;
}
dialog::backdrop { background: #05090f; }
.diapo {
  --fondo: #0c1a2e; --texto: #e8edf5; --tenue: #8fa0b8; --acento: #6fa3d8; --sol: #e0a526;
  container-type: size; aspect-ratio: 16 / 9; width: min(100vw, calc((100vh - 3rem) * 16 / 9));
  display: flex; flex-direction: column; background: var(--fondo); color: var(--texto);
  border-top: .6cqh solid var(--acento);
  background-image: radial-gradient(circle at 100% 0, rgb(111 163 216 / .16), transparent 45%);
}
header, footer { display: flex; align-items: center; gap: 1.4cqw; padding: 0 4cqw; font-size: 1.5cqw; color: var(--tenue); }
header { height: 9cqh; border-bottom: 1px solid rgb(255 255 255 / .08); }
header img { height: 6.4cqh; padding: .4cqh; border-radius: 50%; background: #eef1f4; }
.equipo { color: var(--texto); font-weight: 600; letter-spacing: .02em; }
.area { padding: .2em .7em; border-radius: 99px; background: var(--acento); color: var(--fondo); font-weight: 700; }
time { margin-left: auto; }
footer { height: 7cqh; justify-content: space-between; }
.numero { color: var(--texto); font-variant-numeric: tabular-nums; font-weight: 600; }

article { flex: 1; overflow: auto; padding: 3cqh 6cqw; font-size: 2.1cqw; line-height: 1.45; }
article :deep(h1), article :deep(h2) {
  margin: 0 0 3cqh; padding: 0; border: 0; color: var(--texto); font-size: 3.6cqw; line-height: 1.15;
}
article :deep(h3) { margin: 2cqh 0 .5cqh; color: var(--sol); font-size: 1.15em; }
/* Las diapositivas con subsecciones (cada propuesta) tienen más texto. */
article:has(section:not([style*="none"]) h3) { font-size: 1.7cqw; }
article:has(section:not([style*="none"]) h3) :deep(li) { margin: .4cqh 0; }
article :deep(p), article :deep(li) { margin: 1cqh 0; }
article :deep(strong) { color: #fff; }
article :deep(a) { color: var(--acento); }
article :deep(code) { background: rgb(255 255 255 / .1); color: var(--texto); }
article :deep(table) { display: table; width: 100%; font-size: .8em; border-collapse: collapse; }
article :deep(.header-anchor) { display: none; }
article :deep(p) { line-height: 1.45; }
article :deep(tr) { background: transparent !important; border: 0; }
article :deep(th), article :deep(td) { padding: .5em .7em; border: 1px solid rgb(255 255 255 / .12); background: transparent; color: var(--texto); }
article :deep(th) { background: rgb(111 163 216 / .18); }
article :deep(blockquote) { margin: 2cqh 0; padding: .3em 1em; border-left: .4cqw solid var(--acento); color: var(--tenue); }
article :deep(img) { display: block; max-width: 100%; max-height: 44cqh; width: auto; height: auto; margin: 1.2cqh auto; border-radius: .7cqw; }
article :deep(.dos-col) { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5cqw; align-items: center; }
article :deep(.dos-col img) { max-height: 52cqh; margin: 0 auto; }
article :deep(.tres-col) { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.8cqw; align-items: stretch; }
article :deep(.tarjeta) { background: rgb(255 255 255 / .04); border: 1px solid rgb(255 255 255 / .12); border-radius: .8cqw; padding: 1.4cqh 1.4cqw; font-size: .82em; }
article :deep(.tarjeta.destacada) { border-color: var(--sol); background: rgb(224 165 38 / .08); }
article :deep(.tarjeta h3) { margin: 0 0 1cqh; font-size: 1.1em; }
article :deep(.tarjeta ul) { margin: .8cqh 0 0; padding-left: 1.2em; }
article :deep(.tarjeta li) { margin: .5cqh 0; line-height: 1.3; }
article :deep(.tres-col img) { max-height: 24cqh; margin: .8cqh auto; }
article :deep(.nota-chica) { font-size: .72em; color: var(--tenue); margin-top: 1cqh; }
/* Imágenes Markdown: fotos en tablas y diagramas SVG sin ancho propio. */
article :deep(table img) { max-height: 24cqh; margin: 0 auto; }
article :deep(p > img[src$=".svg"]), article :deep(p > img[src^="data:image/svg"]) { width: 100%; max-height: 40cqh; object-fit: contain; }

.diapo { position: relative; }
.portada article { display: flex; flex-direction: column; justify-content: center; padding-right: 36cqw; }
.logo-portada { position: absolute; right: 6cqw; top: 50%; translate: 0 -50%; width: 28cqw; border-radius: 1.2cqw; box-shadow: 0 1cqw 4cqw rgb(0 0 0 / .4); }
.portada article :deep(h1) { font-size: 5.2cqw; }
.portada article :deep(p) { color: var(--tenue); font-size: 1.15em; }

.controles { display: flex; gap: .5rem; }
.controles button { color: #e8edf5; border-color: #2a3547; background: #111b2c; font-size: .85rem; }
</style>
