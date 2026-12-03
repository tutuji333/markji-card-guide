import DefaultTheme from 'vitepress/theme'
import CardPreview from './CardPreview.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CardPreview', CardPreview)
  }
}
