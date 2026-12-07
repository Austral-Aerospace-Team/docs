import DefaultTheme from 'vitepress/theme'
import VisorPresentacion from './VisorPresentacion.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('VisorPresentacion', VisorPresentacion)
  }
}
