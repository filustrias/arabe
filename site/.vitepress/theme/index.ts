import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './fontes.css'
import './estilo.css'

import BarraPagina from './BarraPagina.vue'
import Cabecalho from './Cabecalho.vue'
import Coberto from './Coberto.vue'
import GradeAulas from './GradeAulas.vue'
import GradeLicoes from './GradeLicoes.vue'
import GradeResumos from './GradeResumos.vue'
import Inicio from './Inicio.vue'
import Leitura from './Leitura.vue'
import Verbos from './Verbos.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'nav-bar-content-after': () => h(Leitura) }),
  enhanceApp({ app }) {
    // Guarda o site no aparelho para abrir sem internet (só no site publicado, não no «npm run dev»).
    if (!import.meta.env.SSR && import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
    }
    for (const [nome, c] of Object.entries({ BarraPagina, Cabecalho, Coberto, GradeAulas, GradeLicoes, GradeResumos, Inicio, Verbos })) {
      app.component(nome, c)
    }
  }
} satisfies Theme
